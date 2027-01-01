import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { gunzipSync, gzipSync } from "node:zlib";
import ts from "typescript";
import { prepareWorkerData } from "./prepare_worker_data.mjs";
import { verifyPublication } from "./verify_dashboard_publication.mjs";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const root = fileURLToPath(
  new URL("../data/generated/dashboard/", import.meta.url),
);
const manifestBytes = fs.readFileSync(path.join(root, "manifest.json"));
const manifest = JSON.parse(manifestBytes);
const { outputText } = ts.transpileModule(
  fs.readFileSync(
    new URL("../src/lib/project-data.ts", import.meta.url),
    "utf8",
  ),
  { compilerOptions: { module: ts.ModuleKind.ESNext } },
);
const { readProjectData } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
);

function fixture(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "udise-deployment-"));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  fs.writeFileSync(path.join(directory, "manifest.json"), manifestBytes);
  return directory;
}

test("the default build packages a Worker only on Cloudflare Workers Builds", (t) => {
  const npm = path.join(fixture(t), "npm-cli.cjs");
  fs.writeFileSync(npm, "console.log(process.argv.slice(2).join(' '));");
  const build = fileURLToPath(new URL("./build.mjs", import.meta.url));
  const env = { ...process.env, CI: "true", npm_execpath: npm };
  delete env.WORKERS_CI;

  assert.equal(
    execFileSync(process.execPath, [build], { env, encoding: "utf8" }).trim(),
    "run build:next",
  );
  assert.equal(
    execFileSync(process.execPath, [build], {
      env: { ...env, WORKERS_CI: "1" },
      encoding: "utf8",
    }).trim(),
    "run build:cloudflare",
  );
});

test("committed publication verifies without Python, workbooks or staging", () => {
  assert.equal(
    verifyPublication(),
    manifest.tables.reduce(
      (total, table) => total + table.observation_count,
      0,
    ),
  );
});

test("missing partition blocks deployment", (t) => {
  assert.throws(() => verifyPublication(fixture(t)), { code: "ENOENT" });
});

test("changed partition bytes block deployment", (t) => {
  const directory = fixture(t);
  fs.writeFileSync(path.join(directory, manifest.tables[0].file), "{}\n");
  assert.throws(() => verifyPublication(directory), /integrity check failed/);
});

test("duplicate table IDs cannot replace missing tables", (t) => {
  const directory = fixture(t);
  const duplicate = JSON.parse(manifestBytes);
  duplicate.tables[1] = duplicate.tables[0];
  fs.writeFileSync(
    path.join(directory, "manifest.json"),
    JSON.stringify(duplicate),
  );
  assert.throws(
    () => verifyPublication(directory),
    /Invalid dashboard manifest/,
  );
});

test("Worker modules preserve every published byte and include runtime map inputs", (t) => {
  const directory = fixture(t);
  const result = prepareWorkerData(directory);
  const files = fs
    .readdirSync(directory, { recursive: true })
    .filter((file) => file.endsWith(".gz"));
  assert.equal(files.length, manifest.tables.length + 6);
  assert.equal(result.files, files.length);
  for (const file of files) {
    assert.deepEqual(
      gunzipSync(fs.readFileSync(path.join(directory, file))),
      fs.readFileSync(path.join(projectRoot, file.slice(0, -3))),
      file,
    );
  }
});

test("runtime data reads local files or private modules without a missing-file fallback", (t) => {
  const directory = fixture(t);
  const originalBundle = process.env.DASHBOARD_DATA_BUNDLE;
  const segments = ["generated", "dashboard", "manifest.json"];
  try {
    delete process.env.DASHBOARD_DATA_BUNDLE;
    assert.equal(readProjectData(...segments), manifestBytes.toString("utf8"));
    process.env.DASHBOARD_DATA_BUNDLE = directory;
    assert.throws(() => readProjectData(...segments), { code: "ENOENT" });
    const destination = `${path.join(directory, ...segments)}.gz`;
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, gzipSync(manifestBytes));
    assert.equal(readProjectData(...segments), manifestBytes.toString("utf8"));
    fs.writeFileSync(destination, "invalid gzip");
    assert.throws(() => readProjectData(...segments), { code: "Z_DATA_ERROR" });
  } finally {
    if (originalBundle === undefined) delete process.env.DASHBOARD_DATA_BUNDLE;
    else process.env.DASHBOARD_DATA_BUNDLE = originalBundle;
  }
});
