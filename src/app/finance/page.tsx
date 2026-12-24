import { Building2, History, IndianRupee, Receipt, Wallet } from "lucide-react";
import { FinanceComparison } from "@/components/finance-comparison";
import { FinanceExplorer } from "@/components/finance-explorer";
import { FinanceNotice } from "@/components/finance-notice";
import {
  financeCell,
  formatFinanceCell,
  type FinanceSheet,
} from "@/lib/finance";
import { loadFinance } from "@/lib/finance-data";

export const metadata = { title: "Finance | UP Education" };

function FinanceSnapshot({
  current,
  previous,
}: {
  current: FinanceSheet;
  previous: FinanceSheet;
}) {
  const metrics = [
    {
      title: "Approved outlay",
      Icon: IndianRupee,
      unit: "Rs lakh",
      current: ["F9", "2026-27 · including spill-over"],
      previous: ["F8", "2025-26 · sum of scheme rows"],
    },
    {
      title: "Fresh approval",
      Icon: Wallet,
      unit: "Rs lakh",
      current: ["E9", "2026-27"],
      previous: ["E8", "2025-26"],
    },
    {
      title: "Opening balance",
      Icon: Building2,
      unit: "Rs lakh",
      current: ["B15", "1 April 2026"],
      previous: ["B14", "1 April 2025"],
    },
    {
      title: "Expenditure & utilisation",
      Icon: Receipt,
      unit: "Rs lakh",
      current: ["G27", "2025-26 · PRABANDH till date"],
      previous: ["C23", "2024-25 · PAB till date"],
      utilisation: {
        current: ["J27", "2025-26 · utilisation including spill-over"],
        previous: ["D23", "2024-25 · reported utilisation"],
      },
    },
    {
      title: "Spill-over",
      Icon: History,
      unit: "Rs lakh",
      current: ["G37", "2026-27 · after cancellations"],
      previous: ["B8", "2025-26 · Section II"],
    },
  ];
  return (
    <section className="stack" aria-labelledby="finance-snapshot-heading">
      <h2 id="finance-snapshot-heading" className="section-title">
        Financial snapshot
      </h2>
      <div className="finance-snapshot-grid">
        {metrics.map(
          ({
            title,
            Icon,
            unit,
            utilisation,
            current: [currentAddress, currentLabel],
            previous: [previousAddress, previousLabel],
          }) => (
            <section
              className="panel finance-metric"
              key={title}
              aria-label={title}
            >
              <header className="finance-metric-heading">
                <span className="finance-metric-icon">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
              </header>
              <dl>
                <div className="finance-metric-current">
                  <dt>{currentLabel}</dt>
                  <dd>
                    {formatFinanceCell(financeCell(current, currentAddress))}
                    {unit && <small>{unit}</small>}
                  </dd>
                  {utilisation && (
                    <>
                      <dt className="finance-metric-utilisation-label">
                        {utilisation.current[1]}
                      </dt>
                      <dd className="finance-metric-utilisation">
                        {formatFinanceCell(
                          financeCell(current, utilisation.current[0]),
                        )}
                      </dd>
                    </>
                  )}
                </div>
                <div className="finance-metric-previous">
                  <dt>{previousLabel}</dt>
                  <dd>
                    {formatFinanceCell(financeCell(previous, previousAddress))}
                    {unit && <small>{unit}</small>}
                  </dd>
                  {utilisation && (
                    <>
                      <dt className="finance-metric-utilisation-label">
                        {utilisation.previous[1]}
                      </dt>
                      <dd className="finance-metric-utilisation">
                        {formatFinanceCell(
                          financeCell(previous, utilisation.previous[0]),
                        )}
                      </dd>
                    </>
                  )}
                </div>
              </dl>
            </section>
          ),
        )}
      </div>
    </section>
  );
}

function FinanceSourceIssues() {
  return (
    <section
      className="finance-source-issues"
      aria-label="Important source discrepancies"
    >
      <FinanceNotice variant="issue" title="Differences in the 2025-26 source">
        The overview&apos;s scheme rows differ from its stated total by Rs 0.99
        lakh. The two source sections also differ in spill-over totals by Rs 11
        lakh.
      </FinanceNotice>
    </section>
  );
}

export default function FinancePage() {
  const publication = loadFinance();
  const previous = publication.sheets.find(
    ({ name }) => name === "PAB_Overview",
  );
  const current = publication.sheets.find(
    ({ name }) => name === "PAB26_Overview",
  );
  if (!previous || !current)
    throw new Error("Missing Finance budget overview.");
  return (
    <div className="stack finance-page">
      <header className="panel finance-hero">
        <div className="finance-hero-title">
          <span className="finance-hero-icon">
            <IndianRupee size={30} aria-hidden="true" />
          </span>
          <div>
            <p>Samagra Shiksha · Uttar Pradesh</p>
            <h1>Finance</h1>
          </div>
        </div>
        <span className="finance-hero-period">PAB 2025-26 &amp; 2026-27</span>
      </header>
      <FinanceSourceIssues />
      <FinanceSnapshot current={current} previous={previous} />
      <FinanceComparison sheets={publication.sheets} />
      <FinanceExplorer sheets={publication.sheets} />
    </div>
  );
}
