import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import postcss from "postcss";
import ts from "typescript";

const read = (file) =>
  fs.readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const publication = JSON.parse(read("src/data/generated/finance.json"));
const moduleUrl = (source, fileName = "test.ts") => {
  const { outputText } = ts.transpileModule(source, {
    fileName,
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      jsx: ts.JsxEmit.React,
      target: ts.ScriptTarget.ES2022,
    },
  });
  return `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`;
};
const financeUrl = moduleUrl(read("src/lib/finance.ts"));
const reactUrl = pathToFileURL(createRequire(import.meta.url).resolve("react"));
const lucideUrl = pathToFileURL(
  createRequire(import.meta.url).resolve("lucide-react"),
).href;
const noticeUrl = moduleUrl(
  `import React from ${JSON.stringify(reactUrl.href)};\n` +
    read("src/components/finance-notice.tsx").replace(
      '"lucide-react"',
      JSON.stringify(lucideUrl),
    ),
  "test.tsx",
);
const cardIconUrl = moduleUrl(
  read("src/components/finance-card-icon.ts").replace(
    '"lucide-react"',
    JSON.stringify(lucideUrl),
  ),
);
const {
  financeCell,
  financeDisplayText,
  financeReportForPeriod,
  formatFinanceCell,
} = await import(financeUrl);
const tablesUrl = moduleUrl(
  `import React from ${JSON.stringify(reactUrl.href)};\n` +
    read("src/components/finance-source-table.tsx")
      .replace('"react"', JSON.stringify(reactUrl.href))
      .replace(
        'import { Button } from "@/components/ui/button";',
        'const Button = ({ variant, size, ...props }) => <button type="button" {...props} />;',
      )
      .replace('"@/lib/finance"', JSON.stringify(financeUrl))
      .replace('"@/components/finance-notice"', JSON.stringify(noticeUrl))
      .replace('"@/components/finance-card-icon"', JSON.stringify(cardIconUrl))
      .replace('"lucide-react"', JSON.stringify(lucideUrl)),
  "test.tsx",
);
const {
  FinanceSheetContent,
  FinanceLinkage,
  financeExpansionSelection,
  financeToggleExpanded,
} = await import(tablesUrl);
const comparisonUrl = moduleUrl(
  `import React from ${JSON.stringify(reactUrl.href)};\n` +
    read("src/components/finance-comparison.tsx")
      .replace('"@/lib/finance"', JSON.stringify(financeUrl))
      .replace('"@/components/finance-notice"', JSON.stringify(noticeUrl))
      .replace('"@/components/finance-card-icon"', JSON.stringify(cardIconUrl))
      .replace('"lucide-react"', JSON.stringify(lucideUrl)),
  "test.tsx",
);
const { FinanceComparison } = await import(comparisonUrl);
const cell = (value, format = "General") => ({
  column: "A",
  value,
  format,
  formula: null,
});

test("Finance hero colours survive the panel cascade and the snapshot has five desktop columns", () => {
  const stylesheet = postcss.parse(read("src/app/styles/components.css"));
  const classes = new Set(["panel", "finance-hero"]);
  const candidates = stylesheet.nodes
    .filter((node) => node.type === "rule")
    .flatMap((rule) => rule.selectors.map((selector) => ({ rule, selector })))
    .filter(
      ({ selector }) =>
        /^\.[\w-]+(?:\.[\w-]+)*$/.test(selector) &&
        selector
          .slice(1)
          .split(".")
          .every((name) => classes.has(name)),
    )
    .sort(
      (a, b) => a.selector.split(".").length - b.selector.split(".").length,
    );
  const hero = {};
  for (const { rule } of candidates) {
    rule.walkDecls(({ prop, value }) => {
      hero[prop] = value;
    });
  }
  assert.equal(hero.background, "var(--palette-brand-900)");
  assert.equal(hero.color, "var(--palette-text-on-navy)");
  const grid = stylesheet.nodes.find(
    (node) => node.selector === ".finance-snapshot-grid",
  );
  assert.equal(
    grid.nodes.find(({ prop }) => prop === "grid-template-columns").value,
    "repeat(5, minmax(0, 1fr))",
  );
  for (const [breakpoint, columns] of [
    ["1199px", "repeat(3, minmax(0, 1fr))"],
    ["767px", "repeat(2, minmax(0, 1fr))"],
    ["479px", "minmax(0, 1fr)"],
  ]) {
    const media = stylesheet.nodes.find(
      (node) =>
        node.type === "atrule" && node.params === `(max-width: ${breakpoint})`,
    );
    const responsiveGrid = media.nodes.find(
      (node) => node.selector === ".finance-snapshot-grid",
    );
    assert.equal(
      responsiveGrid.nodes.find(({ prop }) => prop === "grid-template-columns")
        .value,
      columns,
    );
  }
});

test("amounts, percentage fractions, points, ratios and raw markers retain their meaning", () => {
  assert.equal(formatFinanceCell(cell(1274632, "#,##0.00")), "12,74,632.00");
  assert.equal(formatFinanceCell(cell(0.7130332043693918, "0.0%")), "71.3%");
  assert.equal(formatFinanceCell(cell(21.61168, "0.0")), "21.6");
  assert.equal(formatFinanceCell(cell(-0.074, "\\+0.00;\\-0.00")), "-0.07");
  assert.equal(formatFinanceCell(cell(0.233, "\\+0.00;\\-0.00")), "+0.23");
  assert.equal(formatFinanceCell(cell(0, "#,##0.00")), "0.00");
  assert.equal(formatFinanceCell(cell(0.12421482956672524, "0.00")), "0.12");
  for (const marker of ["-", "NA", "na", "Not available", "*", "–"]) {
    assert.equal(formatFinanceCell(cell(marker)), marker);
  }
  for (const blank of [undefined, cell(null), cell("")]) {
    assert.equal(formatFinanceCell(blank), "Not available");
  }
});

test("Finance precedes UDISE+ in the shared navigation", async () => {
  const { primaryLinks } = await import(
    moduleUrl(
      read("src/components/nav-links.tsx")
        .replace(
          'import { usePathname, useRouter } from "next/navigation";',
          'const usePathname = () => "/finance"; const useRouter = () => ({ push() {} });',
        )
        .replace('"react"', JSON.stringify(reactUrl.href))
        .replace(
          '"lucide-react"',
          JSON.stringify(
            pathToFileURL(
              createRequire(import.meta.url).resolve("lucide-react"),
            ).href,
          ),
        ),
      "test.tsx",
    )
  );
  assert.deepEqual(
    primaryLinks.map(({ href }) => href),
    ["/district-wise-gaps", "/district-ranking", "/finance", "/udise-plus"],
  );
});

test("finance cards retain source values, hide printed checks and highlight notes and issues", () => {
  const identityPatterns = [
    /^activity\b/i,
    /^district$/i,
    /^issue$/i,
    /^sub.?component$/i,
    /^major component$/i,
    /^component$/i,
    /^scheme$/i,
    /^head$/i,
    /^equity parameter$/i,
    /^parameter$/i,
    /^description$/i,
  ];
  for (const sheet of publication.sheets) {
    const markup = renderToStaticMarkup(
      React.createElement(FinanceSheetContent, { sheet }),
    );
    assert.doesNotMatch(markup, /<table\b|table-scroll finance-table-scroll/);
    assert.ok(markup.includes("finance-record-grid"));
    assert.doesNotMatch(
      markup,
      /\bPAB(?:26)?_|Equity_PAB_Linkage|\bR\d{2}_[A-Za-z_]+/,
    );
    assert.doesNotMatch(
      markup,
      /finance-column-letter|finance-table-count|finance-source-ref|Source row|source row|header row|Source column/,
    );
    assert.doesNotMatch(markup, /finance-source-note/);
    for (const row of sheet.rows.filter(({ number }) => number > 2)) {
      const headerTable = sheet.tables.find(
        ({ header }) => header === row.number,
      );
      const table =
        headerTable ??
        sheet.tables.find(
          ({ header, end }) => row.number > header && row.number <= end,
        );
      const header = table
        ? sheet.rows.find(({ number }) => number === table.header)
        : undefined;
      const isHeaderRow = Boolean(headerTable);
      const columns = header?.cells.map(({ column }) => column) ?? [];
      const identityColumn = isHeaderRow
        ? undefined
        : (identityPatterns
            .map((pattern) =>
              columns.find((column) => {
                const value = header?.cells.find(
                  (entry) => entry.column === column,
                )?.value;
                return typeof value === "string" && pattern.test(value);
              }),
            )
            .find(Boolean) ?? columns[0]);
      const identityValue = row.cells.find(
        (entry) => entry.column === identityColumn,
      )?.value;
      const diagnosticRow =
        !isHeaderRow &&
        typeof identityValue === "string" &&
        /^(?:Printed\b|Difference\b)/i.test(identityValue.trim());
      for (const entry of row.cells) {
        const heading = isHeaderRow
          ? entry.value
          : header?.cells.find((candidate) => candidate.column === entry.column)
              ?.value;
        const diagnosticColumn =
          typeof heading === "string" &&
          /^(?:Printed\b|Check\b|Formula check\b)/i.test(heading.trim());
        const hiddenPrintedCroreNote =
          sheet.name === "PAB26_Overview" &&
          [16, 17].includes(row.number) &&
          entry.column === "D";
        if (diagnosticRow || diagnosticColumn || hiddenPrintedCroreNote)
          continue;
        const value = renderToStaticMarkup(
          React.createElement(
            React.Fragment,
            null,
            typeof entry.value === "string"
              ? financeDisplayText(
                  formatFinanceCell(entry)
                    .trimStart()
                    .replace(/^(?:Note|Reading):\s*/i, ""),
                )
              : formatFinanceCell(entry),
          ),
        );
        assert.ok(
          markup.includes(value),
          `Missing value from ${sheet.name}!${entry.column}${row.number}`,
        );
        assert.ok(
          !markup.includes(`${sheet.name}!${entry.column}${row.number}`),
        );
      }
    }
  }
  const overview = publication.sheets.find(
    ({ name }) => name === "PAB_Overview",
  );
  const overviewMarkup = renderToStaticMarkup(
    React.createElement(FinanceSheetContent, { sheet: overview }),
  );
  assert.ok(overviewMarkup.includes("Fresh approval"));
  assert.ok(overviewMarkup.includes("Fresh non-recurring"));
  assert.ok(overviewMarkup.includes("Fresh recurring"));
  assert.ok(overviewMarkup.includes("Total fresh"));
  assert.ok(overviewMarkup.includes("Earlier spill-over"));
  assert.ok(overviewMarkup.includes("Approved total, including spill-over"));
  assert.ok(overviewMarkup.includes("Expenditure and utilisation to date."));
  assert.ok(
    overviewMarkup.includes(
      "Surrender and spill-over make up the unspent share.",
    ),
  );
  assert.ok(overviewMarkup.includes("finance-record-card--elementary"));
  assert.ok(overviewMarkup.includes("finance-record-card--secondary"));
  assert.ok(overviewMarkup.includes("finance-record-card--teacher"));
  assert.match(
    overviewMarkup,
    /class="finance-record-note"><dt class="sr-only">Note<\/dt><dd><div class="finance-notice/,
  );
  assert.doesNotMatch(
    overviewMarkup,
    /Printed grand total|Check \(difference\)|Formula check/,
  );
  const currentOverview = publication.sheets.find(
    ({ name }) => name === "PAB26_Overview",
  );
  const currentOverviewMarkup = renderToStaticMarkup(
    React.createElement(FinanceSheetContent, { sheet: currentOverview }),
  );
  assert.ok(currentOverviewMarkup.includes("finance-notice--issue"));
  assert.ok(
    currentOverviewMarkup.includes(
      "Reported spending and its share of approval.",
    ),
  );
  assert.ok(
    currentOverviewMarkup.includes(
      "Cancellations, actual spill-over and the unspent share of approval.",
    ),
  );
  const keyIssues = publication.sheets.find(
    ({ name }) => name === "PAB26_Key_Issues",
  );
  const issueMarkup = renderToStaticMarkup(
    React.createElement(FinanceSheetContent, { sheet: keyIssues }),
  );
  assert.ok(issueMarkup.includes("finance-record-card--issue"));
  assert.ok(issueMarkup.includes("finance-record-title--issue"));
  assert.ok(issueMarkup.includes("<svg"));
});

test("standalone printed-crore notes are omitted without hiding amounts or substantive notes", () => {
  const sheet = publication.sheets.find(
    ({ name }) => name === "PAB26_Overview",
  );
  const markup = renderToStaticMarkup(
    React.createElement(FinanceSheetContent, { sheet }),
  );
  assert.doesNotMatch(markup, /Printed as Rs (?:4,748\.03|3,165\.35) crore/i);
  assert.ok(markup.includes("4,74,803.00"));
  assert.ok(markup.includes("3,16,535.00"));
  assert.ok(markup.includes("Rs lakh"));
  assert.ok(markup.includes("Unspent funds already with the State"));
  assert.ok(markup.includes("finance-notice--issue"));

  const fixture = {
    name: "test",
    group: "2026-27",
    label: "Notes",
    tables: [{ header: 3, end: 10 }],
    rows: [
      {
        number: 3,
        cells: [
          cell("Description"),
          { ...cell("Amount (Rs lakh)"), column: "B" },
          { ...cell("Other"), column: "C" },
          { ...cell("Note"), column: "D" },
        ],
      },
      ...Array.from({ length: 7 }, (_, index) => ({
        number: index + 4,
        cells: [
          cell(`Item ${index}`),
          { ...cell(100 + index), column: "B" },
          { ...cell("details"), column: "C" },
          {
            ...cell(
              index === 1
                ? "Printed as Rs 2 crore; discrepancy remains"
                : "Printed as Rs 1 crore",
            ),
            column: "D",
          },
        ],
      })),
    ],
  };
  const fixtureMarkup = renderToStaticMarkup(
    React.createElement(FinanceSheetContent, { sheet: fixture }),
  );
  assert.doesNotMatch(fixtureMarkup, /Printed as Rs 1 crore/);
  assert.ok(
    fixtureMarkup.includes("Printed as Rs 2 crore; discrepancy remains"),
  );
  assert.ok(fixtureMarkup.includes("100"));
});

test("source notes appear as warning pills while section headings and numeric markers remain", () => {
  const sheet = {
    name: "test",
    group: "2026-27",
    label: "Test report",
    tables: [{ header: 3, end: 4 }],
    rows: [
      {
        number: 3,
        cells: [cell("Description"), { ...cell("Amount"), column: "B" }],
      },
      {
        number: 4,
        cells: [
          cell("Note: retained table entry"),
          { ...cell(123), column: "B" },
        ],
      },
      { number: 5, cells: [cell(" Note: removed commentary")] },
      { number: 6, cells: [cell("Reading: removed commentary")] },
      { number: 7, cells: [cell("Derived figures")] },
      {
        number: 8,
        cells: [
          cell("Per-child spend (Rs)"),
          { ...cell(0), column: "B" },
          { ...cell("NA"), column: "C" },
        ],
      },
    ],
  };
  const markup = renderToStaticMarkup(
    React.createElement(FinanceSheetContent, { sheet }),
  );
  assert.ok(markup.includes("finance-notice--note"));
  assert.ok(markup.includes("retained table entry"));
  assert.ok(markup.includes("123"));
  assert.ok(
    markup.includes('<h4 class="finance-section-heading">Derived figures</h4>'),
  );
  assert.ok(markup.includes("Per-child spend (Rs)"));
  assert.ok(markup.includes(">0</p>"));
  assert.ok(markup.includes(">NA</p>"));
  assert.ok(markup.includes("removed commentary"));
  assert.doesNotMatch(markup, /<div>Note:|<div>Reading:|finance-source-note/);
});

test("incomplete performance headings remain ungrouped without inventing fields", () => {
  const sheet = {
    name: "test",
    group: "2025-26",
    label: "Incomplete report",
    tables: [{ header: 3, end: 4 }],
    rows: [
      {
        number: 3,
        cells: [
          cell("Scheme"),
          { ...cell("Approved 2024-25"), column: "B" },
          { ...cell("Expenditure till date (PAB)"), column: "C" },
        ],
      },
      {
        number: 4,
        cells: [
          cell("Elementary"),
          { ...cell(100), column: "B" },
          { ...cell(null), column: "C" },
        ],
      },
    ],
  };
  const markup = renderToStaticMarkup(
    React.createElement(FinanceSheetContent, { sheet }),
  );
  assert.ok(markup.includes("Not available"));
  assert.ok(markup.includes("Approved 2024-25"));
  assert.doesNotMatch(markup, /finance-record-amount-group|Utilisation %/);
});

test("major component cards group complete R, NR and total headings without inventing missing fields", () => {
  for (const [name, group] of [
    ["PAB_Components", "Approved 2024-25"],
    ["PAB26_Components", "2025-26 approved"],
  ]) {
    const sheet = publication.sheets.find((entry) => entry.name === name);
    const markup = renderToStaticMarkup(
      React.createElement(FinanceSheetContent, { sheet }),
    );
    assert.doesNotMatch(markup, /Major component: /);
    assert.ok(markup.includes("lucide-heart-handshake"));
    const grouped = [
      ...markup.matchAll(
        /<section class="finance-record-amount-group">[\s\S]*?<\/section>/g,
      ),
    ].find(([section]) => section.includes(`${group}</h5>`))?.[0];
    assert.ok(grouped, `Missing ${group} group`);
    assert.match(grouped, / R<\/dt>/i);
    assert.match(grouped, / NR<\/dt>/i);
    assert.match(grouped, / total<\/dt>/i);
    assert.ok(markup.includes("finance-record-amount-group--single"));
  }
  const sheet = {
    name: "PAB_Components",
    group: "2025-26",
    label: "Incomplete component",
    tables: [{ header: 3, end: 4 }],
    rows: [
      {
        number: 3,
        cells: [
          cell("Major component"),
          { ...cell("Approved 2024-25 R"), column: "B" },
          { ...cell("Approved 2024-25 NR"), column: "C" },
        ],
      },
      {
        number: 4,
        cells: [
          cell("Access"),
          { ...cell(100), column: "B" },
          { ...cell(null), column: "C" },
        ],
      },
    ],
  };
  const markup = renderToStaticMarkup(
    React.createElement(FinanceSheetContent, { sheet }),
  );
  assert.ok(markup.includes("Not available"));
  assert.ok(markup.includes("Approved 2024-25 NR"));
  assert.doesNotMatch(markup, /Approved 2024-25 Total/);
});

test("expansion selection tracks mixed and hidden record states", () => {
  const ids = Array.from({ length: 15 }, (_, index) => index);
  let expanded = new Set();
  assert.deepEqual(financeExpansionSelection(ids, expanded), {
    allExpanded: false,
    allCollapsed: true,
  });
  expanded = financeToggleExpanded(expanded, 14, true);
  assert.deepEqual(financeExpansionSelection(ids, expanded), {
    allExpanded: false,
    allCollapsed: false,
  });
  expanded = new Set(ids);
  assert.deepEqual(financeExpansionSelection(ids, expanded), {
    allExpanded: true,
    allCollapsed: false,
  });
  expanded = financeToggleExpanded(expanded, 0, false);
  assert.deepEqual(financeExpansionSelection(ids, expanded), {
    allExpanded: false,
    allCollapsed: false,
  });
  expanded = new Set();
  assert.deepEqual(financeExpansionSelection(ids, expanded), {
    allExpanded: false,
    allCollapsed: true,
  });
});

test("supplementary cards retain unlabelled source figures, denominators and spill-over measures", () => {
  for (const name of [
    "PAB_Equity_Lines",
    "PAB26_Equity_Lines",
    "PAB_Spillover_Key",
  ]) {
    const sheet = publication.sheets.find((entry) => entry.name === name);
    const markup = renderToStaticMarkup(
      React.createElement(FinanceSheetContent, { sheet }),
    );
    assert.ok(markup.includes("finance-supplementary-values"));
    if (name === "PAB_Equity_Lines") {
      assert.ok(markup.includes("<h4>Source figure</h4>"));
      assert.ok(markup.includes("Denominator: 330,155 CwSN"));
    }
    if (name === "PAB_Spillover_Key") {
      assert.ok(markup.includes("% of total surrender"));
      assert.ok(markup.includes("% of total spill-over"));
    }
  }
});

test("embedded references become readable report labels without changing indicator codes or amounts", () => {
  const displayed = financeDisplayText(
    "PAB_Overview!E8; PAB26_Overview!G37; PAB26_District_Alloc; R13_Teachers; Equity_PAB_Linkage; Rs 53,270.13; A2; T3 (B row 23), row 16",
  );
  assert.equal(
    displayed,
    "2025-26 Overview; 2026-27 Overview; 2026-27 District allocations; Teachers; Equity and finance linkage; Rs 53,270.13; A2; T3",
  );
});

test("cell bindings preserve exact figures and surface missing data", () => {
  const sheet = publication.sheets.find(({ name }) => name === "PAB_Overview");
  assert.equal(financeCell(sheet, "F8").value, 1274632);
  assert.throws(
    () => financeCell(sheet, "F999"),
    /Missing finance source cell/,
  );
  assert.throws(
    () => financeCell(sheet, "invalid"),
    /Invalid finance cell address/,
  );
  assert.equal(financeCell(sheet, "G8").value, 1274632.99);
});

test("period switching retains the same report when available and handles unavailable counterparts explicitly", () => {
  const current = publication.sheets.find(
    ({ name }) => name === "PAB26_Components",
  );
  assert.equal(
    financeReportForPeriod(publication.sheets, current, "2025-26").name,
    "PAB_Components",
  );
  assert.equal(
    financeReportForPeriod(publication.sheets, current, "Equity linkage").name,
    "Equity_PAB_Linkage",
  );
  const district = publication.sheets.find(
    ({ name }) => name === "PAB26_District_Alloc",
  );
  assert.equal(
    financeReportForPeriod(publication.sheets, district, "2025-26").name,
    "PAB_Overview",
  );
  assert.throws(
    () => financeReportForPeriod(publication.sheets, current, "Unknown"),
    /Unknown finance period/,
  );
});

test("district allocation cards keep rank workings expandable and separate", () => {
  const sheet = publication.sheets.find(
    ({ name }) => name === "PAB26_District_Alloc",
  );
  const markup = renderToStaticMarkup(
    React.createElement(FinanceSheetContent, { sheet }),
  );
  const primary = markup.slice(
    0,
    markup.indexOf('<details class="finance-table-details">'),
  );
  assert.ok(primary.includes("New double-section secondary schools"));
  assert.ok(primary.includes("Agra"));
  assert.ok(primary.includes("Varanasi"));
  assert.doesNotMatch(primary, /rank rate|rank need/);
  assert.ok(
    markup.includes("<summary>District ranking calculations</summary>"),
  );
  assert.ok(markup.includes("rank rate SEC_NEWSCHOOL"));
  assert.equal((markup.match(/class="finance-record-grid/g) ?? []).length, 3);
  assert.doesNotMatch(markup, /<table\b/);
});

test("all 16 linkage chains expose the full findings, groups, districts, signals and recommendations", () => {
  const sheet = publication.sheets.find(
    ({ name }) => name === "Equity_PAB_Linkage",
  );
  const markup = renderToStaticMarkup(
    React.createElement(FinanceLinkage, { sheet }),
  );
  assert.doesNotMatch(
    markup,
    /\bPAB(?:26)?_|Equity_PAB_Linkage|\bR\d{2}_[A-Za-z_]+|source row/,
  );
  assert.equal((markup.match(/<details/g) ?? []).length, 16);
  assert.equal((markup.match(/<dt>/g) ?? []).length, 16 * 7);
  assert.ok(markup.includes("Teacher preparation for inclusive education"));
  assert.ok(markup.includes("Planning, fund flow and equity targeting"));
});

test("year comparisons align common categories and preserve differing source bases", () => {
  const markup = renderToStaticMarkup(
    React.createElement(FinanceComparison, { sheets: publication.sheets }),
  );
  assert.ok(markup.includes("Fresh budget by education level"));
  assert.ok(markup.includes("Recommended budget by major component"));
  assert.ok(markup.includes("2025-26 (Rs lakh)"));
  assert.ok(markup.includes("2026-27 (Rs lakh)"));
  assert.doesNotMatch(
    markup,
    /<dt>202[56]-2[67] (?:fresh approval|recommended)/,
  );
  assert.ok(markup.includes("include spill-over and are not compared"));
  assert.doesNotMatch(markup, /aria-label="Note: Fresh approval"/);
  assert.ok(markup.includes("activity lists differ"));
  assert.ok(markup.includes("View equity activities for both years"));
  assert.doesNotMatch(markup, /<table\b/);
  assert.equal(
    (
      markup.match(
        /class="finance-comparison-item(?: finance-comparison-item--total)?"/g,
      ) ?? []
    ).length,
    88,
  );
  const yearCards = [
    ...markup.matchAll(
      /<dl class="finance-comparison-years">([\s\S]*?)<\/dl>/g,
    ),
  ];
  assert.equal(yearCards.length, 16);
  for (const [, card] of yearCards) {
    assert.equal(
      (card.match(/class="finance-comparison-year"/g) ?? []).length,
      2,
    );
    assert.match(card, /2025-26 \(Rs lakh\)/);
    assert.match(card, /2026-27 \(Rs lakh\)/);
  }
  assert.equal((markup.match(/<h4><svg/g) ?? []).length, 88);
  assert.match(markup, /finance-comparison-card--fresh/);
  assert.match(markup, /finance-comparison-card--recommended/);
  const stylesheet = postcss.parse(read("src/app/styles/components.css"));
  for (const [selector, expected] of [
    [".finance-comparison-card--fresh", "var(--palette-surface-tint-blue)"],
    [
      ".finance-comparison-card--recommended",
      "var(--palette-surface-tint-teal)",
    ],
  ]) {
    const rule = stylesheet.nodes.find((node) => node.selector === selector);
    assert.equal(
      rule.nodes.find(({ prop }) => prop === "background").value,
      expected,
    );
  }

  const previousBudget = publication.sheets.find(
    ({ name }) => name === "PAB_Overview",
  );
  const currentBudget = publication.sheets.find(
    ({ name }) => name === "PAB26_Overview",
  );
  const previousComponents = publication.sheets.find(
    ({ name }) => name === "PAB_Components",
  );
  const currentComponents = publication.sheets.find(
    ({ name }) => name === "PAB26_Components",
  );
  assert.ok(
    markup.includes(formatFinanceCell(financeCell(previousBudget, "E5"))),
  );
  assert.ok(
    markup.includes(formatFinanceCell(financeCell(currentBudget, "E6"))),
  );
  assert.ok(
    markup.includes(formatFinanceCell(financeCell(previousComponents, "P5"))),
  );
  assert.ok(
    markup.includes(formatFinanceCell(financeCell(currentComponents, "Q5"))),
  );
  assert.ok(markup.includes("Not available"));
});

test("recommended comparison pills show source changes and handle unavailable or mismatched bases", () => {
  const markup = renderToStaticMarkup(
    React.createElement(FinanceComparison, { sheets: publication.sheets }),
  );
  const cards = [
    ...markup.matchAll(
      /<article class="finance-comparison-item[^"]*">[\s\S]*?<\/article>/g,
    ),
  ].map(([card]) => card);
  const cardWith = (items, title) =>
    items.find((card) => card.includes(`${title}</h4>`));
  assert.match(
    cardWith(cards, "Access &amp; Retention"),
    /finance-comparison-change--increase[^]*Increase 43\.9%/,
  );
  assert.match(
    cardWith(cards, "Financial Support for Teachers"),
    /finance-comparison-change--decrease[^]*Decrease -6\.7%/,
  );
  assert.equal(
    (markup.match(/class="finance-comparison-change /g) ?? []).length,
    12,
  );

  const sheets = structuredClone(publication.sheets);
  const sheet = sheets.find(({ name }) => name === "PAB26_Components");
  const row = (number) => sheet.rows.find((entry) => entry.number === number);
  const value = (number, column) =>
    row(number).cells.find((entry) => entry.column === column);
  value(5, "U").value = 0;
  value(6, "U").value = null;
  value(7, "U").value = "-";
  value(8, "T").value += 1;
  row(9).cells = row(9).cells.filter((entry) => entry.column !== "U");
  const changedMarkup = renderToStaticMarkup(
    React.createElement(FinanceComparison, { sheets }),
  );
  const changedCards = [
    ...changedMarkup.matchAll(
      /<article class="finance-comparison-item[^"]*">[\s\S]*?<\/article>/g,
    ),
  ].map(([card]) => card);
  assert.match(
    cardWith(changedCards, "Access &amp; Retention"),
    /finance-comparison-change--unchanged[^]*No change 0\.0%/,
  );
  assert.match(
    cardWith(changedCards, "Financial Support for Teachers"),
    /finance-comparison-change--unavailable[^]*Change Not available/,
  );
  assert.match(
    cardWith(changedCards, "Gender &amp; Equity"),
    /finance-comparison-change--unavailable[^]*Change -/,
  );
  assert.match(
    cardWith(changedCards, "Inclusive Education"),
    /Change unavailable: comparison basis differs/,
  );
  assert.match(
    cardWith(changedCards, "Monitoring of the Scheme"),
    /Change Not available/,
  );
});

test("Finance links to its main sections and keeps period and report choices explicit", async () => {
  const explorerSource =
    `import React from ${JSON.stringify(reactUrl.href)};\n` +
    read("src/components/finance-explorer.tsx")
      .replace('"react"', JSON.stringify(reactUrl.href))
      .replace('"@/lib/finance"', JSON.stringify(financeUrl))
      .replace('"@/components/finance-source-table"', JSON.stringify(tablesUrl))
      .replace('"@/components/finance-notice"', JSON.stringify(noticeUrl))
      .replace(
        '"lucide-react"',
        JSON.stringify(
          pathToFileURL(createRequire(import.meta.url).resolve("lucide-react"))
            .href,
        ),
      )
      .replace(
        'import { Button } from "@/components/ui/button";',
        'const Button = ({ variant, ...props }) => React.createElement("button", props);',
      );
  const explorerUrl = moduleUrl(explorerSource, "test.tsx");
  const pageUrl = moduleUrl(
    `import React from ${JSON.stringify(reactUrl.href)};\n` +
      read("src/app/finance/page.tsx")
        .replace('"@/lib/finance"', JSON.stringify(financeUrl))
        .replace(
          '"@/components/finance-comparison"',
          JSON.stringify(comparisonUrl),
        )
        .replace('"@/components/finance-explorer"', JSON.stringify(explorerUrl))
        .replace('"@/components/finance-notice"', JSON.stringify(noticeUrl))
        .replace(
          '"lucide-react"',
          JSON.stringify(
            pathToFileURL(
              createRequire(import.meta.url).resolve("lucide-react"),
            ).href,
          ),
        )
        .replace(
          'import { loadFinance } from "@/lib/finance-data";',
          `const loadFinance = () => (${JSON.stringify(publication)});`,
        ),
    "test.tsx",
  );
  const { default: FinancePage } = await import(pageUrl);
  const markup = renderToStaticMarkup(React.createElement(FinancePage));
  assert.doesNotMatch(
    markup,
    /Read the figures with their source context|Source and financial caveats/,
  );
  assert.doesNotMatch(
    markup,
    /\bPAB(?:26)?_|Equity_PAB_Linkage|finance-column-letter|source row|header row|cell references/,
  );
  assert.doesNotMatch(
    markup,
    /finance-search|finance-source-ref|finance-table-count|finance-provenance|finance-report-source|type="search"|Source colour references|Tables scroll vertically|Search filters|Workbook provenance and completeness|Source and definitions|SHA-256/,
  );
  assert.doesNotMatch(
    markup,
    /finance-source-note|Amounts in Rs lakh unless stated/,
  );
  assert.ok(markup.includes("finance-notice--issue"));
  assert.ok(markup.includes("Differences in the 2025-26 source"));
  assert.ok(markup.includes("0.99 lakh"));
  assert.ok(markup.includes("11 lakh"));
  assert.ok(markup.includes("finance-notice--note"));
  assert.doesNotMatch(
    markup,
    /Printed grand total|Check \(difference\)|Formula check/,
  );
  assert.ok(
    markup.includes(
      '<span class="finance-hero-period">PAB 2025-26 &amp; 2026-27</span>',
    ),
  );
  assert.equal((markup.match(/aria-pressed=/g) ?? []).length, 10);
  assert.equal((markup.match(/aria-pressed="true"/g) ?? []).length, 2);
  assert.equal(
    (markup.match(/finance-comparison-item--total/g) ?? []).length,
    2,
  );
  assert.doesNotMatch(markup, /finance-view-tabs/);
  const sectionLinks = markup.match(
    /<nav[^>]*aria-label="On this page">(.+?)<\/nav>/,
  )?.[1];
  assert.ok(sectionLinks);
  for (const id of [
    "finance-snapshot-heading",
    "finance-comparison-heading",
    "finance-details-heading",
  ]) {
    assert.ok(sectionLinks.includes(`href="#${id}"`));
    assert.match(markup, new RegExp(`<h2 id="${id}"[^>]*tabindex="-1"`));
  }
  assert.ok(
    markup.indexOf('id="finance-comparison-heading"') <
      markup.indexOf('class="panel stack finance-explorer"'),
  );
  assert.ok(markup.includes('aria-label="Financial periods"'));
  assert.ok(markup.includes('aria-label="2026-27 reports"'));
  assert.match(
    markup,
    /1\. Choose a period or equity linkage.*?aria-label="Financial periods".*?2\. Choose a report.*?class="finance-report-button"/,
  );
  assert.match(markup, /class="finance-report-heading" aria-live="polite"/);
  assert.match(markup, /id="finance-sheet-heading"><svg[^>]*lucide-chart/);
  assert.ok(markup.includes("lucide-layers"));
  assert.ok(markup.includes("lucide-map-pin"));
  assert.ok(markup.includes("District allocations and targeting"));
  assert.equal((markup.match(/class="panel finance-metric"/g) ?? []).length, 5);
  assert.equal(
    (markup.match(/class="finance-metric-current"/g) ?? []).length,
    5,
  );
  assert.equal(
    (markup.match(/class="finance-metric-previous"/g) ?? []).length,
    5,
  );
  const snapshot = markup.slice(
    markup.indexOf('class="finance-snapshot-grid"'),
    markup.indexOf('class="panel stack finance-explorer"'),
  );
  assert.ok(snapshot.includes('aria-label="Expenditure &amp; utilisation"'));
  assert.match(snapshot, /Newly approved budget, excluding spill-over\./);
  assert.match(snapshot, /Budget carried forward for work approved earlier\./);
  for (const [sheetName, addresses] of [
    ["PAB26_Overview", ["F9", "E9", "B15", "G27", "J27", "G37"]],
    ["PAB_Overview", ["F8", "E8", "B14", "C23", "D23", "B8"]],
  ]) {
    const sheet = publication.sheets.find(({ name }) => name === sheetName);
    for (const address of addresses) {
      assert.ok(
        snapshot.includes(formatFinanceCell(financeCell(sheet, address))),
        `Missing snapshot value: ${sheetName}!${address}`,
      );
    }
  }
  assert.ok(markup.includes("2026-27 · after cancellations"));
  assert.ok(markup.includes("Compare available years"));
  assert.ok(markup.includes("2025-26 · Section II"));
  assert.ok(markup.includes("2025-26 · PRABANDH till date"));
  assert.ok(markup.includes("2024-25 · PAB till date"));
  assert.ok(markup.includes("71.3%"));
  assert.ok(markup.includes("71.7%"));
  assert.ok(markup.includes("12,10,454.13"));
  assert.ok(markup.includes("12,74,632.00"));
  for (const [name, group, count] of [
    ["PAB_Overview", "2025-26", 7],
    ["PAB26_District_Alloc", "2026-27", 10],
    ["Equity_PAB_Linkage", "Equity linkage", 4],
  ]) {
    const { FinanceExplorer } = await import(
      moduleUrl(
        explorerSource.replace(
          'useState("PAB26_Overview")',
          `useState(${JSON.stringify(name)})`,
        ),
        "test.tsx",
      )
    );
    const report = renderToStaticMarkup(
      React.createElement(FinanceExplorer, { sheets: publication.sheets }),
    );
    assert.ok(report.includes(`aria-label="${group} reports"`));
    const switches = (report.match(/aria-label="Record expansion"/g) ?? [])
      .length;
    assert.equal(
      (report.match(/aria-pressed=/g) ?? []).length,
      count + switches * 2,
    );
    assert.equal(
      (report.match(/aria-pressed="true"/g) ?? []).length,
      2 + switches,
    );
    assert.doesNotMatch(
      report,
      /finance-search|finance-source-ref|finance-table-count/,
    );
    if (name === "PAB26_District_Alloc") {
      assert.ok(report.includes("finance-notice--note"));
      assert.ok(
        report.includes("not funding amounts assigned to each district"),
      );
    }
  }
});
