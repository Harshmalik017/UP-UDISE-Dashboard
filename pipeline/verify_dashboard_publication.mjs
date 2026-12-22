import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const publicationRoot = fileURLToPath(
  new URL("../data/generated/dashboard/", import.meta.url),
);

export function verifyPublication(root = publicationRoot) {
  const manifest = JSON.parse(
    fs.readFileSync(path.join(root, "manifest.json"), "utf8"),
  );
  if (
    manifest.schema_version !== 1 ||
    !Array.isArray(manifest.tables) ||
    manifest.tables.length !== 104 ||
    new Set(manifest.tables.map((table) => table.table_id)).size !== 104
  ) {
    throw new Error(
      "Invalid dashboard manifest. Run npm run data:build locally.",
    );
  }

  function readVerified(name, file, hash) {
    if (!/^[a-f0-9]{64}$/.test(hash) || file !== `${name}.${hash}.json`) {
      throw new Error(`Invalid publication entry: ${name}.`);
    }
    const contents = fs.readFileSync(path.join(root, file));
    if (createHash("sha256").update(contents).digest("hex") !== hash) {
      throw new Error(`Publication integrity check failed: ${file}.`);
    }
    return { contents, payload: JSON.parse(contents.toString("utf8")) };
  }

  let observations = 0;
  for (const table of manifest.tables) {
    if (!/^WB-(UP|IN)-T\d+[A-Z]?$/.test(table.table_id)) {
      throw new Error(`Invalid table ID: ${table.table_id}.`);
    }
    const { contents, payload } = readVerified(
      table.table_id,
      table.file,
      table.sha256,
    );
    if (
      contents.length !== table.bytes ||
      payload.table_id !== table.table_id ||
      !Array.isArray(payload.observations) ||
      payload.observations.length !== table.observation_count ||
      !Array.isArray(payload.bindings) ||
      payload.bindings.length !== table.binding_count
    ) {
      throw new Error(`Invalid partition contract: ${table.table_id}.`);
    }
    observations += payload.observations.length;
  }
  for (const name of ["factsheets", "dictionary"]) {
    readVerified(name, manifest[`${name}_file`], manifest[`${name}_sha256`]);
  }
  return observations;
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  console.log(
    `Verified ${verifyPublication()} committed observations across 104 partitions, factsheets and dictionary. Source regeneration remains a separate local gate.`,
  );
}
