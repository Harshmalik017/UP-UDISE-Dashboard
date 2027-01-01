import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { verifyPublication } from "./verify_dashboard_publication.mjs";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const dashboardRoot = path.join("data", "generated", "dashboard");

export function prepareWorkerData(
  outputRoot = path.join(projectRoot, ".open-next", "worker-data"),
) {
  verifyPublication();
  const manifest = JSON.parse(
    fs.readFileSync(
      path.join(projectRoot, dashboardRoot, "manifest.json"),
      "utf8",
    ),
  );
  const files = [
    ...[
      "manifest.json",
      ...manifest.tables.map((table) => table.file),
      manifest.factsheets_file,
      manifest.dictionary_file,
    ].map((file) => path.join(dashboardRoot, file)),
    path.join("data", "boundaries", "approval.json"),
    path.join("data", "boundaries", "up-districts.source.geojson"),
    path.join("data", "reports", "boundary-readiness.json"),
  ];
  let bytes = 0;
  for (const file of files) {
    const compressed = gzipSync(fs.readFileSync(path.join(projectRoot, file)), {
      level: 9,
    });
    const destination = path.join(outputRoot, `${file}.gz`);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, compressed);
    bytes += compressed.length;
  }
  verifyPublication();
  return { files: files.length, bytes };
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const result = prepareWorkerData();
  console.log(
    `Packaged ${result.files} verified runtime data files in ${result.bytes} bytes of private Worker modules.`,
  );
}
