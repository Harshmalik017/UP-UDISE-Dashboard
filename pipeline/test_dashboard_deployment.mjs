import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { verifyPublication } from "./verify_dashboard_publication.mjs";

const root = fileURLToPath(
  new URL("../data/generated/dashboard/", import.meta.url),
);
const manifestBytes = fs.readFileSync(path.join(root, "manifest.json"));
const manifest = JSON.parse(manifestBytes);

function fixture(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "udise-deployment-"));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  fs.writeFileSync(path.join(directory, "manifest.json"), manifestBytes);
  return directory;
}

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
