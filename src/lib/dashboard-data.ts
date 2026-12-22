import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { memoizeByKey, once } from "./memo";
import districtRegistry from "@/data/generated/district-registry.json";
import type {
  Binding,
  Manifest,
  Observation,
  Partition,
  ReportRow,
} from "./dashboard-types";
import { dimensionLabel } from "./catalogue";

const root = path.join(process.cwd(), "data", "generated", "dashboard");
export const districts = districtRegistry.districts;
export const areaNames: Record<string, string> = Object.fromEntries([
  ["up", "Uttar Pradesh"],
  ...districts.map((district) => [
    district.district_id,
    district.canonical_label,
  ]),
]);

export const loadManifest = once((): Manifest => {
  const manifest: Manifest = JSON.parse(
    fs.readFileSync(path.join(root, "manifest.json"), "utf8"),
  );
  if (manifest.schema_version !== 1 || manifest.tables.length !== 104) {
    throw new Error(
      "Generated data manifest is invalid. Run npm run data:build.",
    );
  }
  return manifest;
});

const PARTITION_CACHE_LIMIT = 128;

export const loadPartition = memoizeByKey((tableId: string): Partition => {
  const info = loadManifest().tables.find(
    (table) => table.table_id === tableId,
  );
  if (
    !info ||
    info.file !== `${info.table_id}.${info.sha256}.json` ||
    !/^WB-(UP|IN)-T\d+[A-Z]?$/.test(tableId) ||
    !/^[a-f0-9]{64}$/.test(info.sha256)
  ) {
    throw new Error(
      "The requested data partition is not in the approved manifest.",
    );
  }
  const contents = fs.readFileSync(path.join(root, info.file), "utf8");
  if (
    createHash("sha256").update(contents, "utf8").digest("hex") !== info.sha256
  ) {
    throw new Error(
      `Partition integrity check failed for ${tableId}. Run npm run data:build.`,
    );
  }
  const partition: Partition = JSON.parse(contents);
  if (
    partition.table_id !== tableId ||
    partition.observations.length !== info.observation_count
  ) {
    throw new Error(`Invalid partition contract for ${tableId}.`);
  }
  return partition;
}, PARTITION_CACHE_LIMIT);

export const loadHighlights = once(
  (): {
    areas: Record<
      string,
      {
        domain: string;
        table_id: string;
        binding: Binding;
        observation: Observation;
      }[]
    >;
  } => {
    const manifest = loadManifest();
    if (
      manifest.factsheets_file !==
        `factsheets.${manifest.factsheets_sha256}.json` ||
      !/^[a-f0-9]{64}$/.test(manifest.factsheets_sha256)
    )
      throw new Error("Invalid factsheet manifest entry.");
    const contents = fs.readFileSync(
      path.join(root, manifest.factsheets_file),
      "utf8",
    );
    if (
      createHash("sha256").update(contents, "utf8").digest("hex") !==
      manifest.factsheets_sha256
    ) {
      throw new Error(
        "Factsheet integrity check failed. Run npm run data:build.",
      );
    }
    return JSON.parse(contents);
  },
);

export const loadDictionary = once((): Binding[] => {
  const manifest = loadManifest();
  if (
    manifest.dictionary_file !==
      `dictionary.${manifest.dictionary_sha256}.json` ||
    !/^[a-f0-9]{64}$/.test(manifest.dictionary_sha256)
  )
    throw new Error("Invalid dictionary manifest entry.");
  const contents = fs.readFileSync(
    path.join(root, manifest.dictionary_file),
    "utf8",
  );
  if (
    createHash("sha256").update(contents, "utf8").digest("hex") !==
    manifest.dictionary_sha256
  ) {
    throw new Error("Indicator dictionary integrity check failed.");
  }
  return JSON.parse(contents);
});

export function reportRows(
  records: Observation[],
  partition: Partition,
): ReportRow[] {
  const bindings = new Map(
    partition.bindings.map((binding) => [binding.binding_key, binding]),
  );
  return records.map((record) => {
    const binding = bindings.get(record.provenance.binding_key);
    if (!binding)
      throw new Error(`Missing binding for ${record.provenance.binding_key}.`);
    const sourceHash = Object.entries(loadManifest().source_hashes).find(
      ([file]) =>
        record.provenance.workbook_code === "WB-UP"
          ? file.startsWith("Uttar Pradesh_")
          : file.startsWith("Tables_"),
    )?.[1];
    if (!sourceHash)
      throw new Error(
        `Missing source hash for ${record.provenance.workbook_code}.`,
      );
    return {
      geography: areaNames[record.geography.id],
      indicator_id: record.indicator_id,
      indicator: binding.header_path,
      period: record.source_period,
      dimensions: dimensionLabel(record.dimensions),
      value: record.value,
      status: record.value_status,
      unit: record.unit,
      unit_status: record.unit_status,
      value_type: binding.value_type,
      source_sha256: sourceHash,
      source: `${record.provenance.workbook_code} ${record.provenance.sheet}!${record.provenance.cell} (${record.provenance.binding_key})`,
    };
  });
}
