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
const {
  financeCell,
  financeDisplayText,
  financeReportForPeriod,
  formatFinanceCell,
} = await import(financeUrl);
const tablesUrl = moduleUrl(
  `import React from ${JSON.stringify(reactUrl.href)};\n` +
    read("src/components/finance-source-table.tsx")
      .replace('"@/lib/finance"', JSON.stringify(financeUrl))
      .replace('"@/components/finance-notice"', JSON.stringify(noticeUrl))
      .replace('"lucide-react"', JSON.stringify(lucideUrl)),
  "test.tsx",
);
const { FinanceSheetContent, FinanceLinkage } = await import(tablesUrl);
const comparisonUrl = moduleUrl(
  `import React from ${JSON.stringify(reactUrl.href)};\n` +
    read("src/components/finance-comparison.tsx")
      .replace('"@/lib/finance"', JSON.stringify(financeUrl))
      .replace('"@/components/finance-notice"', JSON.stringify(noticeUrl)),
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
        if (diagnosticRow || diagnosticColumn) continue;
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
  assert.ok(markup.includes("2025-26 fresh approval (Rs lakh)"));
  assert.ok(markup.includes("2026-27 recommended (Rs lakh)"));
  assert.ok(markup.includes("spill-over and are not compared here"));
  assert.ok(markup.includes("activity lists differ"));
  assert.ok(markup.includes("View equity activities for both years"));
  assert.equal((markup.match(/<tbody>/g) ?? []).length, 3);
  assert.equal((markup.match(/<tr/g) ?? []).length, 91);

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

test("Finance uses compact period/report navigation without the removed paragraphs, counts or search", async () => {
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
  assert.equal((markup.match(/class="finance-total-row"/g) ?? []).length, 2);
  assert.ok(markup.includes('aria-label="Financial periods"'));
  assert.ok(markup.includes('aria-label="2026-27 reports"'));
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
    assert.equal((report.match(/aria-pressed=/g) ?? []).length, count);
    assert.equal((report.match(/aria-pressed="true"/g) ?? []).length, 2);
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
