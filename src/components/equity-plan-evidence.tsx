import {
  equityParameters,
  equityThemeIcons,
} from "@/components/equity-theme-icons";

export function EquityIntroduction({ sources }: { sources: string[] }) {
  const midpoint = Math.ceil(equityParameters.length / 2);
  const themeRows = [
    equityParameters.slice(0, midpoint),
    equityParameters.slice(midpoint),
  ];
  const renderThemes = (themes: typeof equityParameters) =>
    themes.map(({ displayTitle, icon }) => {
      const Icon = equityThemeIcons[icon];
      return (
        <li key={icon} className={`equity-theme-${icon}`}>
          <Icon size={20} aria-hidden="true" />
          {displayTitle}
        </li>
      );
    });

  return (
    <>
      <div className="equity-hero-intro">
        <h1>Equity-focused Evidence Based Planning</h1>
        <p>
          Evidence-based Equity Gaps for Education Planning in Uttar Pradesh
        </p>
        <div
          className="source-pills login-source-pills"
          aria-label="Data sources"
        >
          {sources.map((source) => (
            <span className="source-pill" key={source}>
              {source}
            </span>
          ))}
        </div>
      </div>
      <div
        className="equity-hero-theme-carousel"
        role="group"
        aria-label="Equity planning themes"
      >
        {themeRows.map((themes, rowIndex) => (
          <div className="equity-hero-theme-row" key={rowIndex}>
            <ul
              className="equity-hero-themes"
              aria-label={`Equity planning themes row ${rowIndex + 1}`}
            >
              {renderThemes(themes)}
            </ul>
            <ul className="equity-hero-themes" aria-hidden="true">
              {renderThemes(themes)}
            </ul>
          </div>
        ))}
      </div>
      <p className="equity-hero-exclusion">
        <em>
          * 128 total; 8 limited-coverage ST indicators excluded from state-wide
          indicators.
        </em>
      </p>
    </>
  );
}
