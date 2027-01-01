import assert from "node:assert/strict";
import fs from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { createServerClient } from "@supabase/ssr";
import { unstable_startWorker } from "wrangler";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const user = { id: "fixture-user", email: "fixture@example.test" };
let worker;
let origin;
let cookie;
let outage = false;
const mock = createServer((request, response) => {
  response.setHeader("Content-Type", "application/json");
  if (outage) {
    response.writeHead(503).end(JSON.stringify({ msg: "Unavailable" }));
  } else if (request.url.startsWith("/auth/v1/token")) {
    response.end(
      JSON.stringify({
        access_token: "fixture-access",
        refresh_token: "fixture-refresh",
        token_type: "bearer",
        expires_in: 3600,
        user,
      }),
    );
  } else if (
    request.url === "/auth/v1/user" &&
    request.headers.authorization === "Bearer fixture-access"
  ) {
    response.end(JSON.stringify(user));
  } else {
    response.writeHead(401).end(JSON.stringify({ msg: "Invalid session" }));
  }
});

before(async () => {
  assert.ok(
    fs.existsSync(path.join(projectRoot, ".open-next", "worker.js")),
    "Run npm run build:cloudflare before the Worker smoke tests.",
  );
  await new Promise((resolve) => mock.listen(0, "127.0.0.1", resolve));
  const supabaseUrl = `http://127.0.0.1:${mock.address().port}`;
  const jar = new Map();
  const client = createServerClient(supabaseUrl, "fixture-key", {
    cookies: {
      getAll: () => Array.from(jar, ([name, value]) => ({ name, value })),
      setAll: (cookies) =>
        cookies.forEach(({ name, value }) => jar.set(name, value)),
    },
  });
  const { error } = await client.auth.signInWithPassword({
    email: user.email,
    password: "fixture-password",
  });
  assert.equal(error, null);
  cookie = Array.from(jar, ([name, value]) => `${name}=${value}`).join("; ");
  worker = await unstable_startWorker({
    config: path.join(projectRoot, "wrangler.jsonc"),
    envFiles: [],
    sendMetrics: false,
    bindings: {
      SUPABASE_URL: { type: "plain_text", value: supabaseUrl },
      SUPABASE_PUBLISHABLE_KEY: { type: "plain_text", value: "fixture-key" },
    },
    build: { custom: { command: "" } },
    dev: {
      remote: false,
      persist: false,
      watch: false,
      inspector: false,
      logLevel: "error",
      server: { hostname: "127.0.0.1", port: 0 },
    },
  });
  origin = await worker.url;
});

after(async () => {
  if (worker) await worker.dispose();
  mock.closeAllConnections();
  if (mock.listening) await new Promise((resolve) => mock.close(resolve));
});

const request = (pathname, authenticated = false) =>
  fetch(new URL(pathname, origin), {
    redirect: "manual",
    headers: authenticated ? { Cookie: cookie } : {},
    signal: AbortSignal.timeout(30000),
  });

test("Worker serves sign-in with its private boundary files", async () => {
  const response = await request("/login");
  assert.equal(response.status, 200);
  const body = await response.text();
  assert.match(body, /Illustrative map of Uttar Pradesh district boundaries/);
  assert.match(body, /Sign in/);
  assert.doesNotMatch(body, /data-next-error|Internal Server Error/);
});

test("Worker handles the sign-in server action and issues a usable session cookie", async () => {
  const page = await request("/login");
  const body = await page.text();
  const form = new FormData();
  for (const [input] of body.matchAll(/<input\b[^>]*>/g)) {
    const name = input.match(/\bname="([^"]*)"/)?.[1];
    if (!name?.startsWith("$ACTION")) continue;
    const value = input.match(/\bvalue="([^"]*)"/)?.[1] ?? "";
    form.append(
      name,
      value
        .replaceAll("&quot;", '"')
        .replaceAll("&#x27;", "'")
        .replaceAll("&amp;", "&"),
    );
  }
  assert.ok(
    [...form.keys()].length,
    "The sign-in action descriptor is missing.",
  );
  form.set("email", user.email);
  form.set("password", "fixture-password");
  const response = await fetch(new URL("/login", origin), {
    method: "POST",
    body: form,
    headers: { Origin: origin.origin },
    redirect: "manual",
    signal: AbortSignal.timeout(30000),
  });
  assert.equal(response.status, 303);
  assert.equal(
    new URL(response.headers.get("location"), origin).pathname,
    "/district-wise-gaps",
  );
  await response.body?.cancel();
  const sessionCookie = response.headers
    .getSetCookie()
    .map((value) => value.split(";")[0])
    .join("; ");
  assert.ok(sessionCookie);
  const dashboard = await fetch(new URL("/district-wise-gaps", origin), {
    headers: { Cookie: sessionCookie },
    redirect: "manual",
    signal: AbortSignal.timeout(30000),
  });
  assert.equal(dashboard.status, 200);
  await dashboard.body?.cancel();
});

test("Worker protects pages, exports and private data-module paths", async () => {
  for (const pathname of [
    "/district-wise-gaps",
    "/finance",
    "/api/factsheet-csv?area=dist-agra",
    "/worker-data/data/generated/dashboard/manifest.json.gz",
  ]) {
    const response = await request(pathname);
    await response.body?.cancel();
    assert.equal(response.status, 307, pathname);
    assert.equal(
      new URL(response.headers.get("location"), origin).pathname,
      "/login",
    );
    assert.match(response.headers.get("cache-control"), /private.*no-store/);
  }
});

test("authenticated Worker pages render verified data without filesystem failures", async () => {
  for (const [pathname, label] of [
    ["/district-wise-gaps", "District-wise Gaps"],
    ["/district-ranking", "District Ranking"],
    ["/udise-plus", "UDISE"],
    ["/finance", "Finance"],
  ]) {
    const response = await request(pathname, true);
    assert.equal(response.status, 200, pathname);
    const body = await response.text();
    assert.ok(body.includes(label), pathname);
    assert.doesNotMatch(
      body,
      /data-next-error|Internal Server Error/,
      pathname,
    );
  }
});

test("Worker CSV export reads private partitions and retains the disclaimer", async () => {
  const response = await request("/api/factsheet-csv?area=dist-agra", true);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /text\/csv/);
  assert.match(response.headers.get("cache-control"), /private.*no-store/);
  const body = await response.text();
  assert.match(body, /"geography","indicator_id","indicator"/);
  assert.match(body, /"Agra"/);
  assert.match(body, /not an official Government of Uttar Pradesh website/);
});

test("Worker fails closed during authentication outages", async () => {
  outage = true;
  try {
    const response = await request("/finance", true);
    assert.equal(response.status, 503);
    assert.equal(
      await response.text(),
      "Authentication is temporarily unavailable.",
    );
  } finally {
    outage = false;
  }
});

test("Worker serves static assets without requiring a session", async () => {
  const response = await request("/apple-touch-icon.png");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /image\/png/);
  await response.body?.cancel();
});
