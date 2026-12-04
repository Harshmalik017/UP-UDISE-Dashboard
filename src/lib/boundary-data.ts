import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { cache } from "react";
import { districts } from "./dashboard-data";
import type { MapDistrict } from "./dashboard-types";

type Geometry =
  | { type: "Polygon"; coordinates: number[][][] }
  | { type: "MultiPolygon"; coordinates: number[][][][] };

const gates = [
  "licence_notice",
  "vintage_limitation",
  "source_crs",
  "district_crosswalk",
  "renderer",
] as const;
const candidateHash =
  "95B1A375392C7E013598DC22676CDBB3E42647F353C6CCC597CE89976D81DC33";

export const loadApprovedDistrictMap = cache((): MapDistrict[] | null => {
  const root = process.cwd();
  const approval: {
    schema_version: number;
    candidate_sha256: string;
    decision_reference: string | null;
    usage_scope: string;
    approvals: Record<(typeof gates)[number], boolean>;
  } = JSON.parse(
    fs.readFileSync(
      path.join(root, "data", "boundaries", "approval.json"),
      "utf8",
    ),
  );
  if (
    approval.schema_version !== 1 ||
    approval.candidate_sha256 !== candidateHash ||
    approval.usage_scope !== "local_illustrative_only" ||
    !approval.approvals ||
    gates.some((gate) => typeof approval.approvals[gate] !== "boolean")
  ) {
    throw new Error("Boundary approval record is invalid.");
  }
  if (gates.some((gate) => !approval.approvals[gate])) return null;
  if (
    typeof approval.decision_reference !== "string" ||
    !approval.decision_reference.trim()
  ) {
    throw new Error(
      "Approved boundaries require a documented decision reference.",
    );
  }
  const report: {
    candidate_sha256: string;
    feature_count: number;
    invalid_geometries: unknown[];
    overlaps: unknown[];
    overlap_analysis: string;
    missing_canonical_ids: string[];
    duplicate_canonical_ids: string[];
    rings: {
      closed: boolean;
      minimum_positions: boolean;
      longitude_latitude_range: boolean;
    }[];
    joins: { source_label: string; district_id: string | null }[];
  } = JSON.parse(
    fs.readFileSync(
      path.join(root, "data", "reports", "boundary-readiness.json"),
      "utf8",
    ),
  );
  if (
    report.candidate_sha256 !== candidateHash ||
    report.feature_count !== 75 ||
    report.invalid_geometries.length ||
    report.overlaps.length ||
    !report.overlap_analysis.startsWith("completed;") ||
    report.missing_canonical_ids.length ||
    report.duplicate_canonical_ids.length ||
    !report.rings.length ||
    report.rings.some(
      (ring) =>
        !ring.closed ||
        !ring.minimum_positions ||
        !ring.longitude_latitude_range,
    )
  ) {
    throw new Error("Boundary diagnostics do not permit map rendering.");
  }
  const contents = fs.readFileSync(
    path.join(root, "data", "boundaries", "up-districts.source.geojson"),
    "utf8",
  );
  if (
    createHash("sha256")
      .update(contents, "utf8")
      .digest("hex")
      .toUpperCase() !== candidateHash
  ) {
    throw new Error("Boundary candidate integrity check failed.");
  }
  const source: {
    type: string;
    features: { properties: { dtname: string }; geometry: Geometry }[];
  } = JSON.parse(contents);
  if (source.type !== "FeatureCollection" || source.features.length !== 75) {
    throw new Error("Boundary source must contain exactly 75 districts.");
  }
  const names = new Map(
    districts.map((district) => [
      district.district_id,
      district.canonical_label,
    ]),
  );
  const joins = new Map(
    report.joins.map((join) => [join.source_label, join.district_id]),
  );
  const matched = new Set<string>();
  const polygonSets = source.features.map((feature) => {
    if (
      feature.geometry.type !== "Polygon" &&
      feature.geometry.type !== "MultiPolygon"
    ) {
      throw new Error("Unsupported district geometry.");
    }
    return feature.geometry.type === "Polygon"
      ? [feature.geometry.coordinates]
      : feature.geometry.coordinates;
  });
  const points = polygonSets.flat(3);
  const minX = Math.min(...points.map((point) => point[0]));
  const maxY = Math.max(...points.map((point) => point[1]));
  const spanX = Math.max(...points.map((point) => point[0])) - minX;
  const spanY = maxY - Math.min(...points.map((point) => point[1]));
  const scale = Math.min(490 / spanX, 470 / spanY);
  const offsetX = (510 - spanX * scale) / 2;
  const offsetY = (490 - spanY * scale) / 2;
  const project = (point: number[]) => ({
    x: offsetX + (point[0] - minX) * scale,
    y: offsetY + (maxY - point[1]) * scale,
  });
  return source.features.map((feature, index) => {
    const id = joins.get(feature.properties.dtname);
    if (!id || !names.has(id) || matched.has(id))
      throw new Error("District map join is missing, duplicated or unknown.");
    matched.add(id);
    const outerRing = [...polygonSets[index]]
      .sort((a, b) => b[0].length - a[0].length)[0][0]
      .slice(0, -1);
    const label = project([
      outerRing.reduce((sum, point) => sum + point[0], 0) / outerRing.length,
      outerRing.reduce((sum, point) => sum + point[1], 0) / outerRing.length,
    ]);
    return {
      id,
      name: names.get(id)!,
      label,
      path: polygonSets[index]
        .map((polygon) =>
          polygon
            .map(
              (ring) =>
                ring
                  .map((point, position) => {
                    const projected = project(point);
                    return `${position ? "L" : "M"}${projected.x.toFixed(2)},${projected.y.toFixed(2)}`;
                  })
                  .join(" ") + " Z",
            )
            .join(" "),
        )
        .join(" "),
    };
  });
});
