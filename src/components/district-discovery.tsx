import { DistrictJump } from "@/components/district-jump";
import { districts } from "@/lib/dashboard-data";
import type { MapDistrict } from "@/lib/dashboard-types";
import { districtProfile } from "@/lib/district-profile";
import { equityMapLabels } from "@/lib/equity-map-labels";

export function DistrictDiscovery({ map }: { map: MapDistrict[] | null }) {
  const aspirationalIds = new Set(
    districts
      .filter(({ district_id }) => districtProfile(district_id).aspirational)
      .map(({ district_id }) => district_id),
  );
  const labels = new Map(
    equityMapLabels(map ?? [], true).map((label) => [label.id, label]),
  );

  return (
    <section
      id="districts"
      className="panel stack equity-headed-panel district-discovery"
      aria-labelledby="district-discovery-title"
    >
      <h2 id="district-discovery-title" className="equity-card-heading">
        Explore Uttar Pradesh districts
      </h2>
      <p>
        Select a district or its label to open its equity factsheet across all
        13 parameters and 120 indicators.
      </p>
      <ul className="district-map-legend" aria-label="District map legend">
        <li>
          <span className="district-map-swatch is-aspirational" />
          Aspirational district ({aspirationalIds.size})
        </li>
        <li>
          <span className="district-map-swatch" />
          Other district ({districts.length - aspirationalIds.size})
        </li>
      </ul>
      {map ? (
        <div
          className="district-discovery-scroll"
          role="region"
          aria-label="Labeled district map; scroll horizontally on smaller screens or use the district selector below"
          tabIndex={0}
        >
          <svg
            viewBox="-150 -20 810 530"
            className="district-discovery-map"
            role="group"
            aria-label="Uttar Pradesh: 75 linked districts. Aspirational districts have an orange fill."
          >
            {map.map((district) => {
              const label = labels.get(district.id)!;
              const aspirational = aspirationalIds.has(district.id);
              const description = `${district.name} — ${aspirational ? "Aspirational district" : "Not an aspirational district"} — open factsheet`;
              return (
                <a
                  key={district.id}
                  href={`/districts/${district.id}`}
                  className={`district-map-link${aspirational ? " is-aspirational" : ""}`}
                  aria-label={description}
                >
                  <title>{description}</title>
                  <path d={district.path} fillRule="evenodd" />
                  <line
                    x1={label.anchorX}
                    y1={label.anchorY}
                    x2={label.x}
                    y2={label.y}
                    aria-hidden="true"
                  />
                  <text
                    x={label.x}
                    y={label.y}
                    textAnchor={label.textAnchor}
                    dominantBaseline="central"
                    aria-hidden="true"
                  >
                    {district.name}
                    {aspirational ? " *" : ""}
                  </text>
                </a>
              );
            })}
          </svg>
        </div>
      ) : (
        <p className="notice">
          The district map is unavailable. Use the district selector below.
        </p>
      )}
      <p className="muted">
        * Aspirational status follows the UDISE+ 2025–26 source flags.
        Boundaries are illustrative, not certified official boundaries.
      </p>
      <DistrictJump districts={districts} />
    </section>
  );
}
