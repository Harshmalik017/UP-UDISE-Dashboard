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
  financeTableSection,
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
const highlightedReportsMockUrl = moduleUrl(
  `import React from ${JSON.stringify(reactUrl.href)};
   export function FinanceHighlightedReports({ sheets }) {
     globalThis.financeHighlightedCapture = sheets;
     return React.createElement("section", { "aria-label": "Highlighted finance reports" });
   }`,
);
const componentDialogUrl = moduleUrl(
  `import React from ${JSON.stringify(reactUrl.href)};
   export function FinanceComponentDialog({ name, details }) {
     globalThis.financeDialogCaptures?.push({ name, details });
     return React.createElement("button", { "aria-label": \`View \${name} details\` }, "View");
   }`,
);
const subcomponentsDialogUrl = moduleUrl(
  `import React from ${JSON.stringify(reactUrl.href)};
   export function FinanceSubcomponentsDialog({ sheet }) {
     globalThis.financeSubcomponentsCapture = sheet;
     return React.createElement("button", null, "View sub-components");
   }`,
);
const dialogPrimitivesUrl = moduleUrl(
  `import React from ${JSON.stringify(reactUrl.href)};
   export const Dialog = {
     Root: ({ children }) => React.createElement(React.Fragment, null, children),
     Trigger: ({ render, children, ...props }) => React.cloneElement(render, props, children),
     Title: ({ children, ...props }) => React.createElement("h2", props, children),
   };`,
);
const dialogPopupUrl = moduleUrl(
  `import React from ${JSON.stringify(reactUrl.href)};
   export function AppDialogPopup({ children, ...props }) {
     return React.createElement("div", props, children);
   }`,
);
const dialogCloseUrl = moduleUrl(
  `import React from ${JSON.stringify(reactUrl.href)};
   export function DialogCloseButton() {
     return React.createElement("button", null, "Close");
   }`,
);
const highlightedReportsUrlFor = (popupUrl) =>
  moduleUrl(
    `import React from ${JSON.stringify(reactUrl.href)};\n` +
      read("src/components/finance-highlighted-reports.tsx")
        .replace('"@base-ui/react/dialog"', JSON.stringify(dialogPrimitivesUrl))
        .replace('"lucide-react"', JSON.stringify(lucideUrl))
        .replace('"@/components/app-dialog"', JSON.stringify(popupUrl))
        .replace(
          '"@/components/dialog-close-button"',
          JSON.stringify(dialogCloseUrl),
        )
        .replace(
          '"@/components/finance-source-table"',
          JSON.stringify(tablesUrl),
        )
        .replace(
          'import { Button } from "@/components/ui/button";',
          "const Button = ({ variant, size, ...props }) => <button {...props} />;",
        ),
    "test.tsx",
  );
const highlightedReportsUrl = highlightedReportsUrlFor(dialogPopupUrl);
const closedPopupUrl = moduleUrl(
  `export function AppDialogPopup() { return null; }`,
);
const highlightedReportsClosedUrl = highlightedReportsUrlFor(closedPopupUrl);
const snapshotDialogUrl = moduleUrl(
  `import React from ${JSON.stringify(reactUrl.href)};\n` +
    read("src/components/finance-snapshot-dialog.tsx")
      .replace('"react"', JSON.stringify(reactUrl.href))
      .replace('"@base-ui/react/dialog"', JSON.stringify(dialogPrimitivesUrl))
      .replace('"lucide-react"', JSON.stringify(lucideUrl))
      .replace('"@/components/app-dialog"', JSON.stringify(dialogPopupUrl))
      .replace(
        '"@/components/dialog-close-button"',
        JSON.stringify(dialogCloseUrl),
      )
      .replace(
        'import { Button } from "@/components/ui/button";',
        "const Button = ({ variant, size, ...props }) => <button {...props} />;",
      )
      .replace('"@/components/finance-source-table"', JSON.stringify(tablesUrl))
      .replace('"@/lib/finance"', JSON.stringify(financeUrl)),
  "test.tsx",
);
const snapshotDialogMockUrl = moduleUrl(
  `import React from ${JSON.stringify(reactUrl.href)};
   export function FinanceSnapshotDialog(props) {
     globalThis.financeSnapshotCaptures?.push(props);
     return React.createElement("button", { "aria-label": \`View more: \${props.title}\` }, "View more");
   }`,
);
const comparisonUrl = moduleUrl(
  `import React from ${JSON.stringify(reactUrl.href)};\n` +
    read("src/components/finance-comparison.tsx")
      .replace('"@/lib/finance"', JSON.stringify(financeUrl))
      .replace('"@/components/finance-notice"', JSON.stringify(noticeUrl))
      .replace('"@/components/finance-card-icon"', JSON.stringify(cardIconUrl))
      .replace(
        '"@/components/finance-component-dialog"',
        JSON.stringify(componentDialogUrl),
      )
      .replace(
        '"@/components/finance-subcomponents-dialog"',
        JSON.stringify(subcomponentsDialogUrl),
      )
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
  const action = stylesheet.nodes.find(
    (node) => node.selector === ".finance-metric > .finance-snapshot-action",
  );
  assert.equal(
    action.nodes.find(({ prop }) => prop === "align-self").value,
    "center",
  );
  assert.equal(
    action.nodes.find(({ prop }) => prop === "margin-top").value,
    "auto",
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
    if (sheet.name === "PAB26_SubComponents") {
      assert.equal((markup.match(/<table\b/g) ?? []).length, 2);
    } else {
      assert.doesNotMatch(markup, /<table\b|table-scroll finance-table-scroll/);
      assert.ok(markup.includes("finance-record-grid"));
    }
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
        const visibleSubcomponentColumns =
          sheet.name === "PAB26_SubComponents" &&
          table?.header === sheet.tables[0].header
            ? ["B", "E", "H", "J"]
            : sheet.name === "PAB26_SubComponents" &&
                table?.header === sheet.tables[1].header
              ? ["B", "E", "H"]
              : undefined;
        const hiddenSubcomponentField =
          Boolean(visibleSubcomponentColumns) &&
          !visibleSubcomponentColumns.includes(entry.column);
        if (
          diagnosticRow ||
          diagnosticColumn ||
          hiddenPrintedCroreNote ||
          hiddenSubcomponentField
        )
          continue;
        const sourceText =
          typeof entry.value === "string"
            ? formatFinanceCell(entry)
                .trimStart()
                .replace(/^(?:Note|Reading):\s*/i, "")
            : formatFinanceCell(entry);
        const renderedText =
          sheet.name === "PAB26_SubComponents" &&
          entry.column === "A" &&
          [4, 55].includes(row.number)
            ? sourceText.replace(/\s+\(Annexure III, pp\.[^)]*\)$/, "")
            : sourceText;
        const value = renderToStaticMarkup(
          React.createElement(
            React.Fragment,
            null,
            typeof entry.value === "string"
              ? financeDisplayText(renderedText)
              : renderedText,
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

test("sub-component table headings omit the repeated prefix without changing other headings", () => {
  const subComponents = publication.sheets.find(
    ({ name }) => name === "PAB26_SubComponents",
  );
  const markup = renderToStaticMarkup(
    React.createElement(FinanceSheetContent, { sheet: subComponents }),
  );
  assert.doesNotMatch(markup, /Sub-component: /i);
  assert.match(markup, /Academic support through BRC\/URC\/CRC/);
  assert.match(markup, /finance-subcomponents-table__row--total/);

  const districts = publication.sheets.find(
    ({ name }) => name === "PAB26_District_Alloc",
  );
  const districtMarkup = renderToStaticMarkup(
    React.createElement(FinanceSheetContent, { sheet: districts }),
  );
  assert.match(districtMarkup, /District: Agra/);
});

test("2025-26 sub-component table shows only approved total, expenditure total and unspent", () => {
  const sheet = structuredClone(
    publication.sheets.find(({ name }) => name === "PAB26_SubComponents"),
  );
  const original = structuredClone(sheet);
  const markup = renderToStaticMarkup(
    React.createElement(FinanceSheetContent, { sheet }),
  );
  assert.deepEqual(sheet, original);
  const nextSection = markup.indexOf("B. 2026-27: proposed");
  assert.notEqual(nextSection, -1);
  const firstSection = markup.slice(0, nextSection);
  assert.match(
    firstSection,
    /class="finance-section-heading">A\. 2025-26: approval \(incl\. spill-over\) and expenditure till date<\/h4>/,
  );
  const expected = [
    "Sub-component",
    "Approved total",
    "Expenditure total",
    "Unspent (approved − expenditure)",
  ];
  assert.deepEqual(
    [
      ...new Set(
        [...firstSection.matchAll(/<th scope="col">([^<]+)<\/th>/g)].map(
          (match) => match[1],
        ),
      ),
    ],
    expected,
  );
  assert.doesNotMatch(
    firstSection,
    /finance-record-card|finance-record-switch/,
  );
  const firstRow = firstSection.match(
    /<tr[^>]*>[\s\S]*?<th scope="row">Academic support through BRC\/URC\/CRC<\/th>[\s\S]*?<\/tr>/,
  )?.[0];
  assert.ok(firstRow);
  for (const address of ["E6", "H6", "J6"])
    assert.ok(
      firstRow.includes(formatFinanceCell(financeCell(sheet, address))),
    );
  const next = markup.slice(nextSection);
  assert.match(
    next,
    /<th scope="col">Sub-component<\/th><th scope="col">Proposed total<\/th><th scope="col">Recommended total<\/th>/,
  );
  assert.doesNotMatch(next, /<th scope="col">Proposed R<\/th>/);
  assert.doesNotMatch(next, /finance-record-switch/);

  sheet.rows
    .find(({ number }) => number === 6)
    .cells.find(({ column }) => column === "E").value = null;
  const missing = renderToStaticMarkup(
    React.createElement(FinanceSheetContent, { sheet }),
  );
  assert.match(missing, /<td[^>]*>Not available<\/td>/);

  sheet.rows
    .find(({ number }) => number === 5)
    .cells.find(({ column }) => column === "E").value = "Unexpected heading";
  assert.throws(
    () =>
      renderToStaticMarkup(React.createElement(FinanceSheetContent, { sheet })),
    /Missing sub-component heading: Approved total/,
  );
});

test("2026-27 sub-components use a table with source total headings", () => {
  const sheet = publication.sheets.find(
    ({ name }) => name === "PAB26_SubComponents",
  );
  const markup = renderToStaticMarkup(
    React.createElement(FinanceSheetContent, { sheet }),
  );
  const secondSection = markup.slice(markup.indexOf("B. 2026-27: proposed"));
  assert.match(
    secondSection,
    /B\. 2026-27: proposed by State and recommended by DoSEL<\/h4>/,
  );
  assert.match(secondSection, /2026-27 sub-component amounts \(Rs lakh\)/);
  assert.match(
    secondSection,
    /<th scope="col">Sub-component<\/th><th scope="col">Proposed total<\/th><th scope="col">Recommended total<\/th>/,
  );
  assert.doesNotMatch(secondSection, /finance-record-card/);
  assert.doesNotMatch(
    secondSection,
    /<th scope="col">Approved total<\/th>|<th scope="col">Expenditure total<\/th>/,
  );
});

test("sub-component table rows with all-zero totals are highlighted without treating missing values as zero", () => {
  const source = publication.sheets.find(
    ({ name }) => name === "PAB26_SubComponents",
  );
  for (const { headerNumber, rowNumber, headings, title } of [
    {
      headerNumber: 5,
      rowNumber: 6,
      headings: [
        "Approved total",
        "Expenditure total",
        "Unspent (approved − expenditure)",
      ],
      title: "Academic support through BRC/URC/CRC",
    },
    {
      headerNumber: 56,
      rowNumber: 57,
      headings: ["Proposed total", "Recommended total"],
      title: "Academic support through BRC/URC/CRC",
    },
  ]) {
    const sheet = structuredClone(source);
    const header = sheet.rows.find(({ number }) => number === headerNumber);
    const row = sheet.rows.find(({ number }) => number === rowNumber);
    assert.ok(header);
    assert.ok(row);
    for (const heading of headings) {
      const column = header.cells.find(
        (cell) => cell.value === heading,
      )?.column;
      assert.ok(column);
      row.cells.find((cell) => cell.column === column).value = 0;
    }
    let markup = renderToStaticMarkup(
      React.createElement(FinanceSheetContent, { sheet }),
    );
    const record = markup
      .match(
        /<tr class="[^"]*finance-subcomponents-table__row--zero[^"]*"[\s\S]*?<\/tr>/g,
      )
      ?.find((candidate) => candidate.includes(title));
    assert.ok(record);
    assert.match(record, /finance-subcomponents-table__row--zero/);

    const missingHeading = headings[0];
    const missingColumn = header.cells.find(
      (cell) => cell.value === missingHeading,
    )?.column;
    row.cells.find((cell) => cell.column === missingColumn).value = null;
    markup = renderToStaticMarkup(
      React.createElement(FinanceSheetContent, { sheet }),
    );
    const section = markup.slice(
      markup.indexOf(headerNumber === 5 ? "A. 2025-26:" : "B. 2026-27:"),
    );
    const missingRecord = section
      .match(/<tr(?: class="[^"]*")?[^>]*>[\s\S]*?<\/tr>/g)
      ?.find((candidate) => candidate.includes(title));
    assert.ok(missingRecord);
    assert.doesNotMatch(
      missingRecord,
      /finance-subcomponents-table__row--zero/,
    );
  }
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

test("component view actions retain both periods and source markers", () => {
  const sheets = structuredClone(publication.sheets);
  const previous = sheets.find(({ name }) => name === "PAB_Components");
  const current = sheets.find(({ name }) => name === "PAB26_Components");
  previous.rows
    .find(({ number }) => number === 5)
    .cells.find(({ column }) => column === "H").value = "-";
  globalThis.financeDialogCaptures = [];
  try {
    const markup = renderToStaticMarkup(
      React.createElement(FinanceComparison, { sheets }),
    );
    assert.equal(
      (markup.match(/aria-label="View .*? details"/g) ?? []).length,
      11,
    );
    assert.equal(
      (markup.match(/<th scope="col">Action<\/th>/g) ?? []).length,
      2,
    );
    const access = globalThis.financeDialogCaptures.find(
      ({ name }) => name === "Access & Retention",
    );
    assert.deepEqual(
      access.details.map(({ period }) => period),
      ["2025-26", "2026-27"],
    );
    assert.equal(
      access.details[0].fields.find(({ label }) => label === "Utilisation R %")
        .value,
      "-",
    );
    assert.ok(
      access.details[0].fields.some(
        ({ value }) => value === formatFinanceCell(financeCell(previous, "P5")),
      ),
    );
    assert.ok(
      access.details[1].fields.some(
        ({ value }) => value === formatFinanceCell(financeCell(current, "Q5")),
      ),
    );
    assert.ok(access.details.every(({ notes }) => notes.length > 0));
    assert.ok(
      globalThis.financeDialogCaptures.every(({ name }) => name !== "Total"),
    );
  } finally {
    delete globalThis.financeDialogCaptures;
  }
});

test("report picker excludes reports shown elsewhere", async () => {
  const explorerSource =
    `import React from ${JSON.stringify(reactUrl.href)};\n` +
    read("src/components/finance-explorer.tsx")
      .replace('"react"', JSON.stringify(reactUrl.href))
      .replace('"@/lib/finance"', JSON.stringify(financeUrl))
      .replace('"@/components/finance-source-table"', JSON.stringify(tablesUrl))
      .replace('"@/components/finance-notice"', JSON.stringify(noticeUrl))
      .replace('"lucide-react"', JSON.stringify(lucideUrl))
      .replace(
        'import { Button } from "@/components/ui/button";',
        'const Button = ({ variant, ...props }) => React.createElement("button", props);',
      );
  for (const name of ["PAB26_District_Alloc", "Equity_PAB_Linkage"]) {
    const { FinanceExplorer } = await import(
      moduleUrl(
        explorerSource.replace(
          'useState("PAB26_District_Alloc")',
          `useState(${JSON.stringify(name)})`,
        ),
        "test.tsx",
      )
    );
    const markup = renderToStaticMarkup(
      React.createElement(FinanceExplorer, { sheets: publication.sheets }),
    );
    assert.doesNotMatch(markup, /<span>Major components<\/span>/);
    assert.doesNotMatch(markup, /<span>Sub-components<\/span>/);
    assert.doesNotMatch(markup, /Budget overview/);
    assert.doesNotMatch(markup, /<span>Equity activity lines<\/span>/);
    assert.doesNotMatch(markup, /<span>Progress on earlier works<\/span>/);
    assert.doesNotMatch(markup, /<span>Spill-over and surrender<\/span>/);
    assert.doesNotMatch(markup, /<span>Key issues and directions<\/span>/);
    assert.doesNotMatch(markup, /aria-label="2025-26 reports"/);
    if (name === "Equity_PAB_Linkage")
      assert.match(markup, /<span>Equity findings and planning<\/span>/);
  }
});

test("snapshot worksheet slices retain only their category section and source period", () => {
  const expected = [
    ["PAB_Overview", 0, "A. Approved outlay 2025-26"],
    ["PAB_Overview", 1, "B. Funds position 2025-26"],
    ["PAB_Overview", 2, "C. 2024-25 performance by scheme"],
    ["PAB_Overview", 3, "D. Spill-over sheet 2024-25"],
    ["PAB26_Overview", 0, "A. Approved outlay 2026-27"],
    ["PAB26_Overview", 1, "B. Financing of the 2026-27 approval"],
    ["PAB26_Overview", 2, "C. 2025-26 performance by scheme"],
    ["PAB26_Overview", 3, "D. Spill-over into 2026-27: dashboard"],
  ];
  for (const [name, tableIndex, heading] of expected) {
    const sheet = publication.sheets.find((entry) => entry.name === name);
    const section = financeTableSection(sheet, tableIndex);
    assert.equal(section.tables.length, 1);
    assert.equal(section.tables[0].header, sheet.tables[tableIndex].header);
    assert.ok(
      section.rows.some((row) =>
        String(row.cells[0]?.value ?? "").startsWith(heading),
      ),
    );
    assert.ok(
      section.rows.every(
        ({ number }) =>
          number <=
          (sheet.tables[tableIndex + 1]
            ? sheet.tables[tableIndex + 1].header - 1
            : sheet.rows.at(-1).number),
      ),
    );
    if (tableIndex === 3) {
      assert.ok(
        section.rows.some((row) => row.number === sheet.rows.at(-1).number),
        `Missing final source note for ${name}`,
      );
    }
    assert.ok(
      section.rows.every(
        (row) =>
          !sheet.tables.some(
            (table, index) =>
              index !== tableIndex &&
              row.number >= table.header &&
              row.number <= table.end,
          ),
      ),
    );
  }
  assert.throws(
    () =>
      financeTableSection(
        publication.sheets.find((entry) => entry.name === "PAB_Overview"),
        99,
      ),
    /Missing finance table/,
  );
});

test("snapshot detail dialogs show two report periods and only the selected source section", async () => {
  const { FinanceSnapshotDialog } = await import(snapshotDialogUrl);
  const previous = publication.sheets.find(
    ({ name }) => name === "PAB_Overview",
  );
  const current = publication.sheets.find(
    ({ name }) => name === "PAB26_Overview",
  );
  const markup = renderToStaticMarkup(
    React.createElement(FinanceSnapshotDialog, {
      title: "Opening balance",
      details: [
        { sheet: financeTableSection(previous, 1) },
        { sheet: financeTableSection(current, 1) },
      ],
    }),
  );
  assert.ok(markup.includes('aria-label="View more: Opening balance"'));
  assert.match(
    markup,
    /class="finance-snapshot-action"[^>]*aria-label="View more: Opening balance"/,
  );
  assert.match(markup, /View more<svg[^>]*lucide-arrow-right/);
  assert.ok(markup.includes('aria-label="Opening balance periods"'));
  assert.match(markup, /aria-pressed="false"[^>]*>2025-26/);
  assert.match(markup, /aria-pressed="true"[^>]*>2026-27/);
  assert.ok(markup.includes('class="stack finance-report-body"'));
  assert.ok(markup.includes("B. Financing of the 2026-27 approval"));
  assert.doesNotMatch(markup, /2024-25 performance by scheme/);
});

test("highlighted finance year dialogs retain their own source tables and supplementary details", async () => {
  const { FinanceHighlightedReports } = await import(highlightedReportsUrl);
  const { FinanceHighlightedReports: ClosedReports } = await import(
    highlightedReportsClosedUrl
  );
  const names = [
    "PAB_Equity_Lines",
    "PAB26_Equity_Lines",
    "PAB_Spillover_Key",
    "PAB26_Spillover_Progress",
    "PAB26_Key_Issues",
  ];
  const sheets = publication.sheets.filter(({ name }) => names.includes(name));
  const markup = renderToStaticMarkup(
    React.createElement(FinanceHighlightedReports, { sheets }),
  );
  assert.ok(
    markup.indexOf("finance-equity-activities-heading") <
      markup.indexOf("finance-progress-heading"),
  );
  assert.equal((markup.match(/class="finance-report-table"/g) ?? []).length, 5);
  assert.equal((markup.match(/Show all records/g) ?? []).length, 5);
  assert.match(markup, /finance-highlighted-card--issue/);
  const closed = renderToStaticMarkup(
    React.createElement(ClosedReports, { sheets }),
  );
  assert.doesNotMatch(
    closed,
    /finance-report-table|finance-supplementary-values|works sanctioned for girls/,
  );
  assert.match(
    closed,
    /2025-26 shows spill-over and surrender; the reports use different bases/,
  );
  for (const sheet of sheets) {
    const trigger = `aria-label="View ${sheet.label}, ${sheet.group}"`;
    const start = markup.indexOf(trigger);
    assert.notEqual(start, -1, `Missing year button: ${sheet.name}`);
    const end = markup.indexOf('aria-label="View ', start + trigger.length);
    const dialog = markup.slice(start, end === -1 ? undefined : end);
    assert.ok(dialog.includes(`${sheet.group} ${sheet.label}`));
    assert.ok(dialog.includes(`${sheet.label} · ${sheet.group}</h2>`));
    if (sheet.name === "PAB26_Key_Issues") {
      assert.doesNotMatch(dialog, /details, 2026-27/);
    } else {
      assert.ok(
        dialog.includes(`aria-label="${sheet.label} details, ${sheet.group}"`),
      );
    }
    const header = sheet.rows.find(
      ({ number }) => number === sheet.tables[0].header,
    );
    const first = sheet.rows.find(
      ({ number }) => number === sheet.tables[0].header + 1,
    );
    for (const source of [header, first]) {
      for (const cell of source.cells) {
        if (
          source === header &&
          typeof cell.value === "string" &&
          /^Check\b/i.test(cell.value)
        )
          continue;
        if (
          source === first &&
          /^Check\b/i.test(
            String(
              header.cells.find(({ column }) => column === cell.column)?.value,
            ),
          )
        )
          continue;
        const value = renderToStaticMarkup(
          React.createElement(React.Fragment, null, formatFinanceCell(cell)),
        );
        assert.ok(
          dialog.includes(value),
          `Missing ${sheet.name}: ${cell.column}`,
        );
      }
    }
    for (const row of sheet.rows.filter(
      ({ number }) => number > sheet.tables[0].end,
    )) {
      for (const cell of row.cells) {
        const value = renderToStaticMarkup(
          React.createElement(
            React.Fragment,
            null,
            formatFinanceCell(cell).replace(/^Reading:\s*/i, ""),
          ),
        );
        assert.ok(
          dialog.includes(value),
          `Missing dialog value ${sheet.name}:${row.number}${cell.column}`,
        );
      }
    }
  }
  assert.match(markup, /Total of lines shown/);
  assert.doesNotMatch(markup, /Check: approved/);
  assert.throws(
    () =>
      renderToStaticMarkup(
        React.createElement(FinanceHighlightedReports, {
          sheets: sheets.filter(({ name }) => name !== "PAB_Equity_Lines"),
        }),
      ),
    /Missing finance worksheet: PAB_Equity_Lines/,
  );
});

test("comparison opens both sub-component sections without a major-component filter", async () => {
  const sheet = publication.sheets.find(
    ({ name }) => name === "PAB26_SubComponents",
  );
  try {
    const markup = renderToStaticMarkup(
      React.createElement(FinanceComparison, { sheets: publication.sheets }),
    );
    assert.equal((markup.match(/View sub-components/g) ?? []).length, 1);
    assert.equal(globalThis.financeSubcomponentsCapture, sheet);
  } finally {
    delete globalThis.financeSubcomponentsCapture;
  }
  const source =
    `import React from ${JSON.stringify(reactUrl.href)};\n` +
    read("src/components/finance-subcomponents-dialog.tsx")
      .replace(
        'import { Dialog } from "@base-ui/react/dialog";',
        `const Dialog = {
          Root: ({ children }) => <div>{children}</div>,
          Trigger: ({ render, children, ...props }) => React.cloneElement(render, props, children),
          Title: ({ children }) => <h2>{children}</h2>,
          Description: ({ children }) => <p>{children}</p>,
        };`,
      )
      .replace(
        'import { AppDialogPopup } from "@/components/app-dialog";',
        'const AppDialogPopup = ({ children }) => <div role="dialog">{children}</div>;',
      )
      .replace(
        'import { DialogCloseButton } from "@/components/dialog-close-button";',
        "const DialogCloseButton = () => <button>Close</button>;",
      )
      .replace('"@/components/finance-source-table"', JSON.stringify(tablesUrl))
      .replace(
        'import { Button } from "@/components/ui/button";',
        "const Button = ({ variant, size, ...props }) => <button {...props} />;",
      );
  const { FinanceSubcomponentsDialog } = await import(
    moduleUrl(source, "test.tsx")
  );
  const markup = renderToStaticMarkup(
    React.createElement(FinanceSubcomponentsDialog, { sheet }),
  );
  const report = renderToStaticMarkup(
    React.createElement(FinanceSheetContent, { sheet }),
  );
  assert.doesNotMatch(
    markup,
    /Not filtered by major component|Reporting bases differ/i,
  );
  assert.doesNotMatch(markup, /Annexure III, pp\./);
  assert.ok(markup.includes(report));
  assert.match(markup, /2025-26: approval/);
  assert.match(markup, /2026-27: proposed/);
  assert.match(markup, /Show all records/);
});

test("component dialog groups measures and preserves standalone values and source notes", async () => {
  const source =
    `import React from ${JSON.stringify(reactUrl.href)};\n` +
    read("src/components/finance-component-dialog.tsx")
      .replace(
        'import { Dialog } from "@base-ui/react/dialog";',
        `const Dialog = {
          Root: ({ children }) => <div>{children}</div>,
          Trigger: ({ render, children, ...props }) => React.cloneElement(render, props, children),
          Title: ({ children }) => <h2>{children}</h2>,
          Description: ({ children }) => <p>{children}</p>,
        };`,
      )
      .replace(
        'import { AppDialogPopup } from "@/components/app-dialog";',
        'const AppDialogPopup = ({ children }) => <div role="dialog">{children}</div>;',
      )
      .replace(
        'import { DialogCloseButton } from "@/components/dialog-close-button";',
        "const DialogCloseButton = () => <button>Close</button>;",
      )
      .replace(
        'import { Button } from "@/components/ui/button";',
        "const Button = ({ variant, size, ...props }) => <button {...props} />;",
      );
  const { FinanceComponentDialog } = await import(
    moduleUrl(source, "test.tsx")
  );
  const markup = renderToStaticMarkup(
    React.createElement(FinanceComponentDialog, {
      name: "Access & Retention",
      details: [
        {
          period: "2025-26",
          fields: [
            { label: "Approved 2024-25 R", value: "-" },
            { label: "Approved 2024-25 NR", value: "10" },
            { label: "Exp. 2024-25 R", value: "3" },
            { label: "Utilisation R %", value: "4%" },
            { label: "Proposed 2025-26 R", value: "5" },
            { label: "Recommended 2025-26 R", value: "6" },
            { label: "Earlier only", value: "NA" },
            { label: "Share of 2025-26 recommended %", value: "4%" },
          ],
          notes: ["Earlier source note"],
        },
        {
          period: "2026-27",
          fields: [
            { label: "2025-26 approved R", value: "94,760.37" },
            { label: "2025-26 approved total", value: "12" },
            { label: "Current only", value: "Not available" },
            { label: "Share of 2026-27 recommended %", value: "5%" },
          ],
          notes: ["Current source note"],
        },
      ],
    }),
  );
  assert.match(markup, /aria-label="View Access &amp; Retention details"/);
  assert.equal((markup.match(/<table>/g) ?? []).length, 5);
  assert.equal((markup.match(/<thead class="sr-only">/g) ?? []).length, 5);
  assert.deepEqual(
    [...markup.matchAll(/<th scope="rowgroup" colSpan="4">([^<]+)<\/th>/g)].map(
      (match) => match[1],
    ),
    [
      "Recommended",
      "Proposed",
      "Approved",
      "Expenditure",
      "Utilisation Percentage",
    ],
  );
  const tables = markup.split("</table>").slice(0, 5);
  for (const [index, label] of [
    "Recommended",
    "Proposed",
    "Approved",
    "Expenditure",
    "Utilisation Percentage",
  ].entries()) {
    assert.match(tables[index], new RegExp(`colSpan="4">${label}</th>`));
    assert.equal((tables[index].match(/scope="rowgroup"/g) ?? []).length, 1);
  }
  assert.match(
    markup,
    /<th scope="col">Recurring<\/th><th scope="col">Non-recurring<\/th><th scope="col">Total<\/th>/,
  );
  assert.match(markup, /<th scope="rowgroup" colSpan="4">Approved<\/th>/);
  assert.match(
    markup,
    /<th scope="row">2025-26 report<\/th><td><span>Approved 2024-25 Recurring<\/span><strong>-<\/strong><\/td><td><span>Approved 2024-25 Non-recurring<\/span><strong>10<\/strong><\/td><td><span>Not reported<\/span><\/td>/,
  );
  assert.match(
    markup,
    /<th scope="row">2026-27 report<\/th><td><span>2025-26 approved Recurring<\/span><strong>94,760\.37<\/strong><\/td><td><span>Not reported<\/span><\/td><td><span>2025-26 approved total<\/span><strong>12<\/strong><\/td>/,
  );
  const cards = markup.slice(
    markup.indexOf('class="finance-component-dialog-singles"'),
  );
  assert.match(cards, /Reports without a matching measure are omitted/);
  assert.doesNotMatch(cards, /Not reported/);
  assert.match(
    cards,
    /<h3>Earlier only<\/h3><dl><div><dt>2025-26 report<\/dt><dd><strong>NA<\/strong><\/dd><\/div><\/dl>/,
  );
  assert.match(
    cards,
    /<h3>Current only<\/h3><dl><div><dt>2026-27 report<\/dt><dd><strong>Not available<\/strong><\/dd><\/div><\/dl>/,
  );
  assert.match(
    cards,
    /<h3>Share of recommended %<\/h3>[\s\S]*<span>Share of 2025-26 recommended %<\/span><strong>4%<\/strong>[\s\S]*<span>Share of 2026-27 recommended %<\/span><strong>5%<\/strong>/,
  );
  assert.match(markup, /Earlier source note/);
  assert.match(markup, /Current source note/);
  const approvedOnly = renderToStaticMarkup(
    React.createElement(FinanceComponentDialog, {
      name: "Partial",
      details: [
        {
          period: "2025-26",
          fields: [{ label: "Approved 2024-25 R", value: "-" }],
          notes: [],
        },
      ],
    }),
  );
  assert.equal((approvedOnly.match(/<table>/g) ?? []).length, 1);
  assert.doesNotMatch(approvedOnly, /colSpan="4">Recommended<\/th>/);

  globalThis.financeDialogCaptures = [];
  try {
    renderToStaticMarkup(
      React.createElement(FinanceComparison, { sheets: publication.sheets }),
    );
    for (const capture of globalThis.financeDialogCaptures) {
      const actual = renderToStaticMarkup(
        React.createElement(FinanceComponentDialog, capture),
      );
      for (const { fields, notes } of capture.details) {
        for (const field of fields) {
          const label = field.label.replace(/\b(?:NR|R)\b/g, (part) =>
            part === "NR" ? "Non-recurring" : "Recurring",
          );
          assert.ok(
            ["span", "h3"].some((tag) =>
              actual.includes(
                renderToStaticMarkup(React.createElement(tag, null, label)),
              ),
            ),
            `Missing ${capture.name}: ${label}`,
          );
          assert.ok(
            actual.includes(
              renderToStaticMarkup(
                React.createElement(
                  "strong",
                  field.title ? { title: field.title } : null,
                  field.value,
                ),
              ),
            ),
            `Missing value for ${capture.name}: ${label}`,
          );
        }
        for (const note of notes)
          assert.ok(
            actual.includes(
              note
                .replaceAll("&", "&amp;")
                .replaceAll(">", "&gt;")
                .replaceAll("<", "&lt;"),
            ),
          );
      }
    }
  } finally {
    delete globalThis.financeDialogCaptures;
  }
});

test("comparison omits equity activities while source reports retain them", () => {
  const markup = renderToStaticMarkup(
    React.createElement(FinanceComparison, { sheets: publication.sheets }),
  );
  assert.doesNotMatch(
    markup,
    /View equity activities for both years|Equity activity lists|Equity area:/,
  );
  const sheet = publication.sheets.find(
    ({ name }) => name === "PAB26_Equity_Lines",
  );
  const firstActivity = sheet.rows.find(
    ({ number }) =>
      number > sheet.tables[0].header && number <= sheet.tables[0].end,
  );
  const report = renderToStaticMarkup(
    React.createElement(FinanceSheetContent, { sheet }),
  );
  assert.ok(
    report.includes(
      formatFinanceCell(
        firstActivity.cells.find(({ column }) => column === "C"),
      ),
    ),
  );
});

test("comparison heading omits the guidance notice while retaining the fresh budget basis", () => {
  const markup = renderToStaticMarkup(
    React.createElement(FinanceComparison, { sheets: publication.sheets }),
  );
  assert.match(markup, /Budget by education level<\/h3>/);
  assert.doesNotMatch(markup, /Fresh budget by education level<\/h3>/);
  assert.doesNotMatch(markup, /aria-label="Note: How to compare"/);
  assert.doesNotMatch(markup, /aria-label="Note: Equity activity lists"/);
  assert.match(markup, /Fresh approval excluding spill-over\./);
  assert.match(markup, /<dt>2025-26 \(Rs lakh\)<\/dt>/);
  assert.match(markup, /<dt>2026-27 \(Rs lakh\)<\/dt>/);
  assert.doesNotMatch(markup, /<dt>202[56]-2[67] total fresh/);
});

test("year comparisons align common categories and preserve differing source bases", () => {
  const markup = renderToStaticMarkup(
    React.createElement(FinanceComparison, { sheets: publication.sheets }),
  );
  assert.ok(markup.includes("Budget by education level"));
  assert.ok(markup.includes("Recommended budget by major component"));
  assert.ok(markup.includes("2025-26 (Rs lakh)"));
  assert.ok(markup.includes("2026-27 (Rs lakh)"));
  const recommendedStart = markup.indexOf(
    'aria-label="Recommended budget by major component',
  );
  assert.notEqual(recommendedStart, -1);
  assert.doesNotMatch(
    markup.slice(recommendedStart),
    /finance-comparison-item--total/,
  );
  assert.doesNotMatch(
    markup,
    /<dt>202[56]-2[67] (?:fresh approval|recommended)/,
  );
  assert.doesNotMatch(markup, /aria-label="Note: Fresh approval"/);
  assert.doesNotMatch(markup, /View equity activities for both years/);
  assert.doesNotMatch(
    markup,
    /finance-comparison-intro|finance-comparison-card-copy|aria-label="Note: (?:Recommended totals|Spill-over)"/,
  );
  assert.doesNotMatch(markup, /aria-label="Note: How to compare"/);
  assert.doesNotMatch(markup, /aria-label="Note: Equity activity lists"/);
  assert.equal((markup.match(/<table\b/g) ?? []).length, 2);
  const yearCards = [
    ...markup.matchAll(
      /<dl class="finance-comparison-years">([\s\S]*?)<\/dl>/g,
    ),
  ];
  assert.equal(yearCards.length, 4);
  for (const [, card] of yearCards) {
    assert.equal(
      (card.match(/class="finance-comparison-year"/g) ?? []).length,
      2,
    );
    assert.match(card, /2025-26(?: total fresh)? \(Rs lakh\)/);
    assert.match(card, /2026-27(?: total fresh)? \(Rs lakh\)/);
  }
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
});

test("recommended comparison pills show source changes and handle unavailable or mismatched bases", () => {
  const markup = renderToStaticMarkup(
    React.createElement(FinanceComparison, { sheets: publication.sheets }),
  );
  const rows = (html) =>
    [...html.matchAll(/<tr><th scope="row">[\s\S]*?<\/tr>/g)].map(
      ([row]) => row,
    );
  const rowWith = (items, title) =>
    items.find((row) => row.includes(`${title}</th>`));
  assert.match(
    rowWith(rows(markup), "Access &amp; Retention"),
    /finance-comparison-change-text--increase[^]*lucide-arrow-up[^]*43\.9%/,
  );
  assert.match(
    rowWith(rows(markup), "Financial Support for Teachers"),
    /finance-comparison-change-text--decrease[^]*lucide-arrow-down[^]*-6\.7%/,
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
  const changedRows = rows(changedMarkup);
  assert.match(
    rowWith(changedRows, "Access &amp; Retention"),
    /finance-comparison-change-text--unchanged[^]*No change/,
  );
  assert.match(
    rowWith(changedRows, "Financial Support for Teachers"),
    /finance-comparison-change-text--unavailable[^]*Change unavailable/,
  );
  assert.match(
    rowWith(changedRows, "Gender &amp; Equity"),
    /finance-comparison-change-text--unavailable[^]*Change unavailable/,
  );
  assert.match(
    rowWith(changedRows, "Inclusive Education"),
    /finance-comparison-change-text--unavailable[^]*Comparison basis differs/,
  );
  assert.match(
    rowWith(changedRows, "Monitoring of the Scheme"),
    /finance-comparison-change-text--unavailable[^]*Change unavailable/,
  );
});

test("Finance keeps its main sections and period and report choices explicit", async () => {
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
        .replace(
          '"@/components/finance-highlighted-reports"',
          JSON.stringify(highlightedReportsMockUrl),
        )
        .replace(
          '"@/components/finance-snapshot-dialog"',
          JSON.stringify(snapshotDialogMockUrl),
        )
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
  globalThis.financeSnapshotCaptures = [];
  const markup = renderToStaticMarkup(React.createElement(FinancePage));
  const snapshotDetails = [...globalThis.financeSnapshotCaptures];
  delete globalThis.financeSnapshotCaptures;
  assert.deepEqual(
    globalThis.financeHighlightedCapture.map(({ name }) => name),
    [
      "PAB_Equity_Lines",
      "PAB_Spillover_Key",
      "PAB26_Equity_Lines",
      "PAB26_Spillover_Progress",
      "PAB26_Key_Issues",
    ],
  );
  delete globalThis.financeHighlightedCapture;
  assert.doesNotMatch(
    markup,
    /finance-orientation|finance-snapshot-intro|finance-explorer-intro|finance-report-context/,
  );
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
  assert.equal((markup.match(/aria-pressed=/g) ?? []).length, 9);
  assert.equal((markup.match(/aria-pressed="true"/g) ?? []).length, 5);
  assert.equal(
    (markup.match(/finance-comparison-item--total/g) ?? []).length,
    1,
  );
  assert.doesNotMatch(markup, /finance-view-tabs/);
  assert.doesNotMatch(
    markup,
    /finance-section-links|aria-label="On this page"/,
  );
  for (const id of [
    "finance-snapshot-heading",
    "finance-comparison-heading",
    "finance-details-heading",
  ]) {
    assert.match(markup, new RegExp(`<h2 id="${id}"[^>]*tabindex="-1"`));
  }
  assert.ok(
    markup.indexOf('id="finance-comparison-heading"') <
      markup.indexOf('aria-label="Highlighted finance reports"'),
  );
  assert.ok(
    markup.indexOf('aria-label="Highlighted finance reports"') <
      markup.indexOf('class="panel stack finance-explorer"'),
  );
  assert.ok(markup.includes('aria-label="Financial periods"'));
  assert.ok(markup.includes('aria-label="2026-27 reports"'));
  assert.match(
    markup,
    /1\. Choose a period or equity linkage.*?aria-label="Financial periods".*?2\. Choose a report.*?class="finance-report-button"/,
  );
  assert.match(markup, /class="finance-report-heading" aria-live="polite"/);
  assert.match(markup, /id="finance-sheet-heading"><svg[^>]*lucide-map-pin/);
  assert.ok(markup.includes("lucide-layers"));
  assert.ok(markup.includes("lucide-map-pin"));
  assert.ok(markup.includes("District allocations and targeting"));
  assert.equal((markup.match(/class="panel finance-metric"/g) ?? []).length, 5);
  assert.equal(
    (markup.match(/class="finance-metric-header"/g) ?? []).length,
    5,
  );
  assert.equal(
    (markup.match(/class="finance-metric-period"/g) ?? []).length,
    10,
  );
  assert.doesNotMatch(
    markup,
    /finance-metric-era|>Latest<\/dt>|>Earlier<\/dt>/,
  );
  assert.equal((markup.match(/aria-label="View more:/g) ?? []).length, 5);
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
  assert.equal(snapshotDetails.length, 5);
  assert.deepEqual(
    snapshotDetails.map(({ title, details }) => [
      title,
      ...details.map(({ sheet }) => sheet.tables[0].header),
    ]),
    [
      ["Approved outlay", 4, 5],
      ["Fresh approval", 4, 5],
      ["Opening balance", 11, 14],
      ["Expenditure & utilisation", 19, 23],
      ["Spill-over", 26, 33],
    ],
  );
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
  assert.match(
    snapshot,
    /finance-metric-period">2026-27<\/dt><dt>after cancellations/,
  );
  assert.ok(markup.includes("Compare available years"));
  assert.match(snapshot, /finance-metric-period">2025-26<\/dt><dt>Section II/);
  assert.match(
    snapshot,
    /finance-metric-period">2025-26<\/dt><dt>PRABANDH till date/,
  );
  assert.match(
    snapshot,
    /finance-metric-period">2024-25<\/dt><dt>PAB till date/,
  );
  assert.match(snapshot, /finance-metric-period">1 April 2026<\/dt>/);
  assert.match(snapshot, /finance-metric-period">1 April 2025<\/dt>/);
  assert.ok(markup.includes("71.3%"));
  assert.ok(markup.includes("71.7%"));
  assert.ok(markup.includes("12,10,454.13"));
  assert.ok(markup.includes("12,74,632.00"));
  assert.doesNotMatch(markup, /Budget overview/);
  for (const [name, group, count] of [
    ["PAB26_District_Alloc", "2026-27", 3],
    ["Equity_PAB_Linkage", "Equity linkage", 3],
  ]) {
    const { FinanceExplorer } = await import(
      moduleUrl(
        explorerSource.replace(
          'useState("PAB26_District_Alloc")',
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
