import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { test } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const source = fs.readFileSync(
  new URL("../src/lib/district-dialog-query.ts", import.meta.url),
  "utf8",
);
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext },
});
const { districtDialogHref } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
);
const mapSource = fs.readFileSync(
  new URL("../src/lib/equity-indicator-map.ts", import.meta.url),
  "utf8",
);
const mapJs = ts.transpileModule(mapSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext },
}).outputText;
const { districtMapOrangeColours } = await import(
  `data:text/javascript;base64,${Buffer.from(mapJs).toString("base64")}`
);
const reactUrl = pathToFileURL(createRequire(import.meta.url).resolve("react"));
const dialogSource = fs
  .readFileSync(
    new URL("../src/components/district-dialog-content.tsx", import.meta.url),
    "utf8",
  )
  .replace(
    'import { Factsheet } from "./factsheet";',
    `
    const Factsheet = ({ area, query, dashboardPath, dashboardParams }) =>
      React.createElement("div", { "data-area": area, "data-query": JSON.stringify(query),
        "data-path": dashboardPath, "data-params": JSON.stringify(dashboardParams) });
  `,
  )
  .replace(
    'import { DistrictDialog } from "./district-dialog";',
    `
    const DistrictDialog = ({ open, children }) =>
      React.createElement("div", { "data-open": String(open) }, children);
  `,
  )
  .replace(
    'import { districts } from "@/lib/dashboard-data";',
    `
    const districts = [{ district_id: "dist-agra" }, { district_id: "dist-lucknow" }];
  `,
  )
  .replace(
    'import { districtReportKeys } from "@/lib/district-dialog-query";',
    `const districtReportKeys = ["view", "topic", "table", "indicator", "area", "dimensions", "report", "period"];`,
  );
const dialogJs = ts.transpileModule(
  `import React from ${JSON.stringify(reactUrl.href)};\n${dialogSource}`,
  { compilerOptions: { module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.React } },
).outputText;
const { DistrictDialogContent } = await import(
  `data:text/javascript;base64,${Buffer.from(dialogJs).toString("base64")}`
);

test("opening and switching districts preserves dashboard parameters and clears report filters", () => {
  for (const path of ["/district-wise-gaps", "/district-ranking"]) {
    const href = districtDialogHref(
      path,
      "keep=yes&keep=again&district=dist-agra&view=indicators&topic=pgi&table=WB-UP-T1",
      "dist-lucknow",
    );
    const result = new URL(href, "https://example.test");
    assert.equal(result.pathname, path);
    assert.deepEqual(result.searchParams.getAll("keep"), ["yes", "again"]);
    assert.equal(result.searchParams.get("district"), "dist-lucknow");
    assert.equal(result.searchParams.has("view"), false);
    assert.equal(result.searchParams.has("topic"), false);
    assert.equal(result.searchParams.has("table"), false);
  }
});

test("closing removes dialog state without leaving an empty query", () => {
  assert.equal(
    districtDialogHref("/udise-plus", "district=dist-agra&view=indicators"),
    "/udise-plus",
  );
  assert.equal(
    districtDialogHref(
      "/udise-plus",
      "district=dist-agra&keep=yes&period=2025",
    ),
    "/udise-plus?keep=yes",
  );
});

test("valid district selection renders a factsheet with report and dashboard state separated", () => {
  const html = renderToStaticMarkup(
    React.createElement(DistrictDialogContent, {
      dashboardPath: "/udise-plus",
      query: {
        district: "dist-agra",
        view: "indicators",
        topic: "pgi",
        keep: ["one", "two"],
      },
    }),
  );
  assert.match(html, /data-open="true"/);
  assert.match(html, /data-area="dist-agra"/);
  assert.match(html, /&quot;topic&quot;:&quot;pgi&quot;/);
  assert.match(html, /&quot;keep&quot;,&quot;one&quot;/);
  assert.match(html, /&quot;keep&quot;,&quot;two&quot;/);
});

test("invalid or repeated district selections show an error instead of a factsheet", () => {
  for (const district of ["dist-unknown", ["dist-agra", "dist-lucknow"]]) {
    const html = renderToStaticMarkup(
      React.createElement(DistrictDialogContent, {
        dashboardPath: "/udise-plus",
        query: { district },
      }),
    );
    assert.match(html, /role="alert"/);
    assert.doesNotMatch(html, /data-area=/);
  }
});

test("orange map bins remain ordered and their district labels meet contrast requirements", () => {
  function luminance(hex) {
    const components = hex.match(/[0-9a-f]{2}/gi).map((part) => {
      const channel = parseInt(part, 16) / 255;
      return channel <= 0.04045
        ? channel / 12.92
        : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return (
      0.2126 * components[0] + 0.7152 * components[1] + 0.0722 * components[2]
    );
  }
  assert.equal(districtMapOrangeColours.length, 5);
  const luminances = districtMapOrangeColours.map(luminance);
  for (let index = 0; index < luminances.length; index++) {
    if (index > 0) assert.ok(luminances[index] < luminances[index - 1]);
    const label = luminance(index < 3 ? "#0f1e33" : "#ffffff");
    const ratio =
      (Math.max(label, luminances[index]) + 0.05) /
      (Math.min(label, luminances[index]) + 0.05);
    assert.ok(ratio >= 4.5, `bin ${index + 1} has contrast ${ratio}`);
  }
});
