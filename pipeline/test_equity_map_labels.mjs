import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import ts from "typescript";

const { outputText } = ts.transpileModule(
  fs.readFileSync(
    new URL("../src/lib/equity-map-labels.ts", import.meta.url),
    "utf8",
  ),
  { compilerOptions: { module: ts.ModuleKind.ESNext } },
);
const { equityMapLabels } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
);

function district(id, x, y, name = `District ${id}`) {
  return { id: String(id), name, path: "", label: { x, y } };
}

function assertNoOverlap(labels) {
  for (let index = 0; index < labels.length; index++) {
    const current = labels[index];
    for (const other of labels.slice(index + 1)) {
      assert.ok(
        Math.abs(current.x - other.x) >= (current.width + other.width) / 2 ||
          Math.abs(current.y - other.y) >= (current.height + other.height) / 2,
        `${current.id} overlaps ${other.id}`,
      );
    }
  }
}

test("clustered bottom-ten labels use both above and below callouts without overlap", () => {
  const districts = Array.from({ length: 10 }, (_, index) =>
    district(index, 240 + index, 235 + index, "Ambedkar Nagar"),
  );
  const labels = equityMapLabels(districts);
  assert.equal(labels.length, 10);
  assert.equal(labels.filter((label) => label.y < label.anchorY).length, 5);
  assert.equal(labels.filter((label) => label.y > label.anchorY).length, 5);
  assertNoOverlap(labels);
  for (const label of labels) {
    assert.ok(label.x - label.width / 2 >= 0);
    assert.ok(label.x + label.width / 2 <= 510);
    assert.ok(label.y - label.height / 2 >= 0);
    assert.ok(label.y + label.height / 2 <= 490);
  }
});

test("dense parameter rails retain all 55 district names without overlaps or clipping", () => {
  const districts = Array.from({ length: 55 }, (_, index) =>
    district(index, 100 + (index % 10) * 30, 50 + index * 6),
  );
  districts[0].name = "Gautam Buddha Nagar";
  const labels = equityMapLabels(districts, true);
  assert.equal(new Set(labels.map(({ id }) => id)).size, 55);
  assertNoOverlap(labels);
  for (const label of labels) {
    assert.deepEqual(label.lines, [
      districts.find(({ id }) => id === label.id).name,
    ]);
    const left = label.textAnchor === "end";
    assert.ok(
      left ? label.x - label.width >= -150 : label.x + label.width <= 660,
    );
    assert.ok(label.y >= -20 && label.y <= 510);
  }
});

test("empty and single-district parameters remain valid", () => {
  assert.deepEqual(equityMapLabels([], true), []);
  const [label] = equityMapLabels([district("one", 200, 200)], true);
  assert.equal(label.y, 245);
  assert.equal(label.anchorY, 200);
});

test("all 120 published lists and 13 parameter maps keep every label in bounds", async () => {
  const registry = JSON.parse(
    fs.readFileSync(
      new URL("../src/data/generated/district-registry.json", import.meta.url),
      "utf8",
    ),
  );
  const boundarySource = fs
    .readFileSync(
      new URL("../src/lib/boundary-data.ts", import.meta.url),
      "utf8",
    )
    .replace('import { cache } from "react";', "const cache = (fn) => fn;")
    .replace(
      'import { districts } from "./dashboard-data";',
      `const districts = ${JSON.stringify(registry.districts)};`,
    );
  const boundaryModule = ts.transpileModule(boundarySource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, esModuleInterop: true },
  });
  const { loadApprovedDistrictMap } = await import(
    `data:text/javascript;base64,${Buffer.from(boundaryModule.outputText).toString("base64")}`
  );
  const map = loadApprovedDistrictMap();
  assert.equal(map.length, 75);
  const discoveryLabels = equityMapLabels(map, true);
  assert.equal(new Set(discoveryLabels.map(({ id }) => id)).size, 75);
  assertNoOverlap(discoveryLabels);
  for (const label of discoveryLabels) {
    assert.ok(
      label.textAnchor === "end"
        ? label.x - label.width - 12 >= -150
        : label.x + label.width + 12 <= 660,
      `Full district label and aspirational marker: ${label.id}`,
    );
    assert.ok(label.y - label.height / 2 >= -20);
    assert.ok(label.y + label.height / 2 <= 510);
  }
  const publication = JSON.parse(
    fs.readFileSync(
      new URL("../src/data/generated/equity-bottom-ten.json", import.meta.url),
      "utf8",
    ),
  );
  for (const indicator of publication.indicators) {
    const ids = new Set(
      indicator.districts.map(({ district_id }) => district_id),
    );
    const labels = equityMapLabels(map.filter(({ id }) => ids.has(id)));
    assert.equal(labels.length, 10, indicator.code);
    assertNoOverlap(labels);
    assert.ok(
      labels.some((label) => label.y < label.anchorY),
      indicator.code,
    );
    assert.ok(
      labels.some((label) => label.y > label.anchorY),
      indicator.code,
    );
    for (const label of labels) {
      assert.ok(label.x - label.width / 2 >= 0, indicator.code);
      assert.ok(label.x + label.width / 2 <= 510, indicator.code);
      assert.ok(label.y - label.height / 2 >= 0, indicator.code);
      assert.ok(label.y + label.height / 2 <= 490, indicator.code);
    }
  }
  for (const parameter of publication.parameters) {
    const ids = new Set(
      publication.indicators
        .filter((indicator) => indicator.parameter === parameter)
        .flatMap((indicator) =>
          indicator.districts.map(({ district_id }) => district_id),
        ),
    );
    const labels = equityMapLabels(
      map.filter(({ id }) => ids.has(id)),
      true,
    );
    assert.equal(labels.length, ids.size, parameter);
    assertNoOverlap(labels);
    for (const label of labels) {
      assert.ok(
        label.textAnchor === "end"
          ? label.x - label.width >= -150
          : label.x + label.width <= 660,
        parameter,
      );
    }
  }
});
