import {
  equityParameters,
  equityThemeIcons,
} from "@/components/equity-theme-icons";

type District = { district_id: string; canonical_label: string };

const priorityDistricts = [
  ["Bahraich", 53, true],
  ["Siddharthnagar", 49, true],
  ["Pilibhit", 46, false],
  ["Balrampur", 45, true],
  ["Kannauj", 39, false],
  ["Kheri", 38, false],
  ["Sitapur", 38, false],
  ["Banda", 36, false],
  ["Shrawasti", 32, true],
  ["Amethi", 31, false],
  ["Bara Banki", 31, false],
  ["Sonbhadra", 30, true],
  ["Budaun", 29, false],
  ["Farrukhabad", 28, false],
  ["Chitrakoot", 27, true],
] as const;

export function EquityIntroduction() {
  return (
    <header className="panel equity-page-hero">
      <div className="equity-hero-intro">
        <p className="equity-hero-label">Equity planning</p>
        <h1 id="equity-top" tabIndex={-1}>
          Education equity gaps in Uttar Pradesh
        </h1>
        <p>
          Explore education gaps across Uttar Pradesh through 13 equity
          parameters covering 120 indicators.
        </p>
      </div>
      <ul className="equity-hero-themes" aria-label="13 equity parameters">
        {equityParameters.map(({ title, icon }) => {
          const Icon = equityThemeIcons[icon];
          return (
            <li key={icon} className={`equity-theme-${icon}`}>
              <Icon size={20} aria-hidden="true" />
              {title}
            </li>
          );
        })}
      </ul>
      <p className="equity-hero-exclusion">
        <em>
          * 128 total; 120 shown. 8 limited-coverage ST indicators excluded.
        </em>
      </p>
    </header>
  );
}

export function EquityPriorityEvidence({
  districts,
}: {
  districts: District[];
}) {
  return (
    <section
      className="panel stack equity-headed-panel"
      aria-labelledby="equity-priority-title"
    >
      <div className="equity-priority-heading equity-card-heading">
        <h3 id="equity-priority-title">
          Districts most often in the bottom ten
        </h3>
        <span
          className="equity-priority-basis"
          title="Each district's count is the number of bottom-ten indicator lists it appears in, out of 120."
        >
          Bottom-ten count / 120
        </span>
      </div>
      <div className="stack equity-priority-groups">
        {[false, true].map((aspirational) => (
          <article
            className="stack equity-priority-group"
            key={String(aspirational)}
          >
            {aspirational && <h4>Aspirational districts</h4>}
            <ul
              className="equity-priority-pills"
              aria-label={
                aspirational
                  ? "Aspirational priority districts"
                  : "Other priority districts"
              }
            >
              {priorityDistricts
                .filter(
                  ([, , isAspirational]) => isAspirational === aspirational,
                )
                .map(([name, count]) => {
                  const district = districts.find(
                    ({ canonical_label }) => canonical_label === name,
                  );
                  if (!district)
                    throw new Error(`Unknown priority district: ${name}`);
                  return (
                    <li key={name}>
                      <strong>{district.canonical_label}</strong>
                      <span
                        className="equity-priority-count"
                        aria-label={`${count} of 120 indicator lists`}
                      >
                        {count} / 120
                      </span>
                    </li>
                  );
                })}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
