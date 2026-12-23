import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { after, before, test } from "node:test";
import { pathToFileURL } from "node:url";
import { createServerClient } from "@supabase/ssr";
import { NextRequest } from "next/server.js";
import ts from "typescript";

const read = (file) =>
  readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const moduleUrl = (source) => {
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext },
  });
  return `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`;
};
const require = createRequire(import.meta.url);
const serverUrl = pathToFileURL(require.resolve("next/server")).href;
const ssrUrl = pathToFileURL(require.resolve("@supabase/ssr")).href;
const authFetchUrl = moduleUrl(read("src/lib/auth-fetch.ts"));
const { authFetch } = await import(authFetchUrl);
const { default: nextConfig } = await import(moduleUrl(read("next.config.ts")));
const { createActionClient } = await import(
  moduleUrl(
    read("src/lib/supabase.ts")
      .replace('"@supabase/ssr"', JSON.stringify(ssrUrl))
      .replace(
        'import { cookies } from "next/headers";',
        "const cookies = async () => globalThis.authTestCookieStore;",
      )
      .replace('"@/lib/auth-fetch"', JSON.stringify(authFetchUrl)),
  )
);
const { proxy } = await import(
  moduleUrl(
    read("src/proxy.ts")
      .replace('"next/server"', JSON.stringify(serverUrl))
      .replace('"@supabase/ssr"', JSON.stringify(ssrUrl))
      .replace('"@/lib/auth-fetch"', JSON.stringify(authFetchUrl))
      .replace(
        'import { supabaseConfig } from "@/lib/supabase";',
        "const supabaseConfig = () => ({ url: process.env.SUPABASE_URL, key: process.env.SUPABASE_PUBLISHABLE_KEY });",
      ),
  )
);
const { INACTIVITY_TIMEOUT_MS, inactivityTimeRemaining } = await import(
  moduleUrl(read("src/lib/inactivity.ts"))
);
const { default: IndexPage } = await import(
  moduleUrl(
    read("src/app/page.tsx").replace(
      'import { redirect } from "next/navigation";',
      "const redirect = (path) => { throw new Error(`redirect:${path}`); };",
    ),
  )
);
const { default: LegacyEquityPlanning } = await import(
  moduleUrl(
    read("src/app/equity-planning/page.tsx").replace(
      'import { redirect } from "next/navigation";',
      "const redirect = (path) => { throw new Error(`redirect:${path}`); };",
    ),
  )
);
const { signIn, signOut } = await import(
  moduleUrl(
    read("src/app/login/actions.ts")
      .replace(
        'import { redirect } from "next/navigation";',
        "const redirect = (path) => { throw new Error(`redirect:${path}`); };",
      )
      .replace(
        'import { createActionClient } from "@/lib/supabase";',
        "const createActionClient = async () => globalThis.authTestClient;",
      ),
  )
);
const originalUrl = process.env.SUPABASE_URL;
const originalKey = process.env.SUPABASE_PUBLISHABLE_KEY;
let outage = false;
let expireNextLogin = false;
let stallAuthentication = false;
const user = { id: "fixture-user", email: "fixture@example.test" };
test("legacy equity URL preserves query parameters when redirecting", async () => {
  await assert.rejects(
    LegacyEquityPlanning({
      searchParams: Promise.resolve({
        district: "dist-agra",
        topic: ["schools", "teachers"],
      }),
    }),
    /redirect:\/district-wise-gaps\?district=dist-agra&topic=schools&topic=teachers$/,
  );
  await assert.rejects(
    LegacyEquityPlanning({ searchParams: Promise.resolve({}) }),
    /redirect:\/district-wise-gaps$/,
  );
});
test("legacy indicator URL redirects to district ranking", async () => {
  const redirect = (await nextConfig.redirects()).find(
    ({ source }) => source === "/indicator-wise",
  );
  assert.equal(redirect?.destination, "/district-ranking");
  assert.equal(redirect?.permanent, false);
});
const mock = createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json");
  if (outage) {
    res.writeHead(503).end(JSON.stringify({ msg: "Unavailable" }));
    return;
  }
  if (
    stallAuthentication &&
    (req.url.startsWith("/auth/v1/token") || req.url === "/auth/v1/user")
  ) {
    return;
  }
  if (req.url.startsWith("/auth/v1/token")) {
    let body = "";
    for await (const chunk of req) body += chunk;
    const data = JSON.parse(body);
    if (
      data.refresh_token !== "fixture-refresh" &&
      (data.email !== user.email || data.password !== "fixture-password")
    ) {
      res.writeHead(400).end(JSON.stringify({ msg: "Invalid credentials" }));
      return;
    }
    const expiresIn = expireNextLogin ? 1 : 3600;
    expireNextLogin = false;
    res.end(
      JSON.stringify({
        access_token: "fixture-access",
        refresh_token: "fixture-refresh",
        token_type: "bearer",
        expires_in: expiresIn,
        user,
      }),
    );
    return;
  }
  if (
    req.url === "/auth/v1/user" &&
    req.headers.authorization === "Bearer fixture-access"
  ) {
    res.end(JSON.stringify(user));
    return;
  }
  if (req.url.startsWith("/auth/v1/logout")) {
    res.writeHead(204).end();
    return;
  }
  res.writeHead(401).end(JSON.stringify({ msg: "Invalid session" }));
});

before(async () => {
  await new Promise((resolve) => mock.listen(0, "127.0.0.1", resolve));
  process.env.SUPABASE_URL = `http://127.0.0.1:${mock.address().port}`;
  process.env.SUPABASE_PUBLISHABLE_KEY = "fixture-key";
});
after(async () => {
  if (originalUrl === undefined) delete process.env.SUPABASE_URL;
  else process.env.SUPABASE_URL = originalUrl;
  if (originalKey === undefined) delete process.env.SUPABASE_PUBLISHABLE_KEY;
  else process.env.SUPABASE_PUBLISHABLE_KEY = originalKey;
  await new Promise((resolve) => mock.close(resolve));
});

function createFixtureClient() {
  const jar = new Map();
  const client = createServerClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_PUBLISHABLE_KEY,
    {
      global: { fetch: authFetch },
      cookies: {
        getAll: () => Array.from(jar, ([name, value]) => ({ name, value })),
        setAll: (cookies) =>
          cookies.forEach(({ name, value }) => jar.set(name, value)),
      },
    },
  );
  return { client, jar };
}

async function loginCookies() {
  const { client, jar } = createFixtureClient();
  const { error } = await client.auth.signInWithPassword({
    email: user.email,
    password: "fixture-password",
  });
  assert.equal(error, null);
  return Array.from(jar, ([name, value]) => `${name}=${value}`).join("; ");
}

test("unauthenticated dashboard and factsheet requests redirect to login", async () => {
  for (const path of [
    "/",
    "/udise-plus",
    "/equity-planning",
    "/districts/dist-agra/dialog?x=1",
  ]) {
    const result = await proxy(new NextRequest(`http://localhost:3000${path}`));
    assert.equal(result.status, 307);
    const location = new URL(result.headers.get("location"));
    assert.equal(location.pathname, "/login");
    assert.equal(location.search, "");
    assert.match(result.headers.get("cache-control"), /no-store/);
  }
  assert.equal(
    (await proxy(new NextRequest("http://localhost:3000/login"))).status,
    200,
  );
});

test("sign-in reports invalid credentials and sign-out clears the session", async () => {
  const { client } = createFixtureClient();
  globalThis.authTestClient = client;
  try {
    const form = new FormData();
    form.set("email", user.email);
    form.set("password", "wrong");
    form.set("next", "/districts/dist-agra");
    assert.match(await signIn("", form), /check your email and password/i);
    form.set("password", "fixture-password");
    await assert.rejects(signIn("", form), /redirect:\/district-wise-gaps$/);
    form.set("next", "https://example.test");
    await assert.rejects(signIn("", form), /redirect:\/district-wise-gaps$/);
    form.delete("next");
    await assert.rejects(signIn("", form), /redirect:\/district-wise-gaps$/);
    assert.equal((await client.auth.getUser()).data.user.id, user.id);
    await assert.rejects(signOut(), /redirect:\/login/);
    assert.equal((await client.auth.getUser()).data.user, null);
  } finally {
    delete globalThis.authTestClient;
  }
});

test("verified sessions pass; invalid or forged sessions do not", async () => {
  const cookie = await loginCookies();
  const valid = await proxy(
    new NextRequest("http://localhost:3000/", { headers: { cookie } }),
  );
  assert.equal(valid.status, 200);
  assert.match(valid.headers.get("cache-control"), /no-store/);
  assert.throws(() => IndexPage(), /redirect:\/udise-plus/);
  const forged = cookie.replace(/=base64-[^;]+/, "=invalid");
  assert.equal(
    (
      await proxy(
        new NextRequest("http://localhost:3000/udise-plus", {
          headers: { cookie: forged },
        }),
      )
    ).status,
    307,
  );
});

test("expired sessions refresh cookies and authentication outages fail closed", async () => {
  expireNextLogin = true;
  const cookie = await loginCookies();
  const refreshed = await proxy(
    new NextRequest("http://localhost:3000/udise-plus", {
      headers: { cookie },
    }),
  );
  assert.equal(refreshed.status, 200);
  assert.ok(refreshed.cookies.getAll().length > 0);
  assert.match(refreshed.headers.get("cache-control"), /no-store/);
  outage = true;
  try {
    const result = await proxy(
      new NextRequest("http://localhost:3000/udise-plus", {
        headers: { cookie: await loginCookiesFrom(refreshed) },
      }),
    );
    assert.equal(result.status, 503);
  } finally {
    outage = false;
  }
});

test(
  "stalled authentication times out and can be retried",
  { timeout: 20000 },
  async () => {
    const cookie = await loginCookies();
    const jar = new Map();
    globalThis.authTestCookieStore = {
      getAll: () => Array.from(jar, ([name, value]) => ({ name, value })),
      set: (name, value) => jar.set(name, value),
    };
    globalThis.authTestClient = await createActionClient();
    const form = new FormData();
    form.set("email", user.email);
    form.set("password", "fixture-password");
    stallAuthentication = true;
    const started = Date.now();
    try {
      const [message, response] = await Promise.all([
        signIn("", form),
        proxy(
          new NextRequest("http://localhost:3000/district-wise-gaps", {
            headers: { cookie },
          }),
        ),
      ]);
      assert.match(message, /took too long.*try again/i);
      assert.equal(response.status, 503);
      assert.equal(jar.size, 0);
      assert.ok(Date.now() - started < 15000);
      stallAuthentication = false;
      await assert.rejects(signIn("", form), /redirect:\/district-wise-gaps$/);
      assert.ok(jar.size > 0);
    } finally {
      stallAuthentication = false;
      delete globalThis.authTestClient;
      delete globalThis.authTestCookieStore;
    }
  },
);

test("authentication fetch preserves an existing cancellation signal", async () => {
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(
    authFetch(`${process.env.SUPABASE_URL}/auth/v1/user`, {
      signal: controller.signal,
    }),
    { name: "AbortError" },
  );
});

function loginCookiesFrom(response) {
  return response.cookies
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join("; ");
}

test("inactivity sign-out begins after one hour", () => {
  const lastActivityAt = 1000;
  assert.equal(INACTIVITY_TIMEOUT_MS, 60 * 60 * 1000);
  assert.equal(
    inactivityTimeRemaining(lastActivityAt, lastActivityAt + 3599999),
    1,
  );
  assert.equal(
    inactivityTimeRemaining(lastActivityAt, lastActivityAt + 3600000),
    0,
  );
  assert.equal(
    inactivityTimeRemaining(lastActivityAt, lastActivityAt + 3600001),
    0,
  );
});
