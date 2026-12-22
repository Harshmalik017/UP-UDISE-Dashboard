import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import ts from "typescript";

const source = fs.readFileSync(
  new URL("../src/lib/equity-comparison.ts", import.meta.url),
  "utf8",
);
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext },
});
const { compareEquityValues, rankEquityDistricts } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
);

test("bottom-ten ordering honors indicator direction, ties, and reported zeros", () => {
  const districts = [
    { district_id: "b", canonical_label: "Bahraich" },
    { district_id: "a", canonical_label: "Agra" },
    { district_id: "c", canonical_label: "Chitrakoot" },
    { district_id: "d", canonical_label: "Deoria" },
  ];
  const rows = [
    { geography: { id: "b" }, value: 0, value_status: "observed" },
    { geography: { id: "a" }, value: 0, value_status: "observed" },
    { geography: { id: "c" }, value: 3, value_status: "observed" },
    { geography: { id: "d" }, value: "-", value_status: "unresolved_marker" },
  ];
  assert.deepEqual(
    rankEquityDistricts(districts, rows, "low").map(
      ({ district_id, value }) => [district_id, value],
    ),
    [
      ["a", 0],
      ["b", 0],
      ["c", 3],
      ["d", null],
    ],
  );
  assert.deepEqual(
    rankEquityDistricts(districts, rows, "high").map(
      ({ district_id }) => district_id,
    ),
    ["c", "a", "b", "d"],
  );
});

const district = {
  geography: { type: "district", id: "dist-bahraich" },
  source_period: "2025-26",
  value: 0,
  value_status: "observed",
  unit: "percent",
};
const reference = {
  ...district,
  geography: { type: "state", id: "up" },
  value: 25,
};

test("zero remains a reported outcome and differences use percentage points", () => {
  assert.deepEqual(compareEquityValues(district, reference), {
    status: "reported",
    difference: -25,
    unit: "percent",
  });
  assert.equal(
    compareEquityValues({ ...district, value: 30 }, reference).difference,
    5,
  );
  assert.equal(
    compareEquityValues({ ...district, value: 25 }, reference).difference,
    0,
  );
});

test("missing and raw-marker districts never inherit the UP value", () => {
  for (const row of [
    undefined,
    { ...district, value: "-", value_status: "unresolved_marker" },
    { ...district, value: null },
    { ...district, value: Number.NaN },
  ]) {
    const result = compareEquityValues(row, reference);
    assert.equal(result.status, "unavailable");
    assert.match(result.reason, /district value/i);
  }
});

test("incompatible periods, units and geographies block numeric gaps", () => {
  for (const row of [
    { ...reference, source_period: "2024-25" },
    { ...reference, unit: "count" },
    { ...reference, geography: { type: "state", id: "india" } },
    { ...reference, geography: district.geography },
  ]) {
    assert.match(compareEquityValues(district, row).reason, /does not match/);
  }
});

test("PGI remains categorical without a statewide grade or numeric gap", () => {
  const result = compareEquityValues(
    { ...district, value: "Akanshi-1", value_status: "categorical_grade" },
    undefined,
  );
  assert.equal(result.status, "unavailable");
  assert.match(result.reason, /categories/);
});

test("unavailable UP references are explained rather than replaced with zero", () => {
  for (const row of [
    undefined,
    { ...reference, value: "*", value_status: "unresolved_marker" },
  ]) {
    assert.match(
      compareEquityValues(district, row).reason,
      /No numeric UP reference/,
    );
  }
});
