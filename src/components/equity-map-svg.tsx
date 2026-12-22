import { AspirationalFlag } from "@/components/equity-map-legend";
import type { MapDistrict } from "@/lib/dashboard-types";

export function MapLabels({
  districts,
  aspirational,
  isDark,
}: {
  districts: MapDistrict[];
  aspirational?: Set<string>;
  isDark?: (districtId: string) => boolean;
}) {
  return (
    <g className="equity-on-map-labels" aria-hidden="true">
      {districts.map((district) => {
        const label = district.name;
        const words = label.split(" ");
        const split = Math.ceil(words.length / 2);
        const lines =
          label.length > 10 && words.length > 1
            ? [words.slice(0, split).join(" "), words.slice(split).join(" ")]
            : [label];
        return (
          <g
            key={district.id}
            data-district-id={district.id}
            data-tone={isDark?.(district.id) ? "dark" : undefined}
          >
            <text textAnchor="middle" dominantBaseline="central">
              {lines.map((line, index) => (
                <tspan
                  key={index}
                  x={district.label.x}
                  y={district.label.y + (index - (lines.length - 1) / 2) * 5}
                  textLength={line.length > 10 ? 22 : undefined}
                  lengthAdjust="spacingAndGlyphs"
                >
                  {line}
                </tspan>
              ))}
            </text>
            {aspirational?.has(district.id) && (
              <AspirationalFlag
                x={district.label.x - 5}
                y={district.label.y - (lines.length - 1) * 2 - 13}
              />
            )}
          </g>
        );
      })}
    </g>
  );
}

export function MapValueTooltip({
  district,
  value,
  aspirational = false,
}: {
  district: MapDistrict | undefined;
  value: string;
  aspirational?: boolean;
}) {
  if (!district) return null;
  const x = Math.max(2, Math.min(425, district.label.x + 5));
  const y = Math.max(2, Math.min(470, district.label.y - 20));
  const text = `${district.name}: ${value}`;
  return (
    <g
      className="equity-map-value-tooltip"
      transform={`translate(${x} ${y})`}
      aria-hidden="true"
    >
      <rect width="83" height={aspirational ? 18 : 12} rx="3" />
      <text
        x="3"
        y="6"
        dominantBaseline="central"
        textLength={text.length > 30 ? 77 : undefined}
        lengthAdjust="spacingAndGlyphs"
      >
        {text}
      </text>
      {aspirational && (
        <text x="3" y="13" className="equity-tooltip-aspirational">
          Aspirational district
        </text>
      )}
    </g>
  );
}
