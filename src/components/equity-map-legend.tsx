import {
  equityIndicatorColours,
  type equityIndicatorMap,
} from "@/lib/equity-indicator-map";

export function AspirationalFlag({ x, y }: { x?: number; y?: number }) {
  return (
    <svg
      x={x}
      y={y}
      width={x === undefined ? 18 : 10}
      height={x === undefined ? 18 : 11}
      viewBox="0 0 14 14"
      className="equity-aspirational-flag"
      aria-hidden="true"
    >
      <path d="M2 13V1m0 1h9L9 5l2 3H2" />
    </svg>
  );
}

export function MapLegend({
  scale,
  showAspirational = false,
  redEndLabel = "Poor",
  redEndDescription,
  legendLabel = "District value legend",
  bands,
}: {
  scale: ReturnType<typeof equityIndicatorMap>;
  showAspirational?: boolean;
  redEndLabel?: string;
  redEndDescription?: string;
  legendLabel?: string;
  bands?: { label: string; colour: string }[];
}) {
  const sameValue = scale.minimum === scale.maximum;
  const hasVariation = scale.minimum !== null && !sameValue;
  const hasBandScale = scale.minimum !== null && bands !== undefined;
  const redEndText =
    redEndDescription ??
    "Red indicates the worse end of this indicator's reported values, not a composite severity score.";
  return (
    <div
      className="equity-map-legend"
      aria-label={legendLabel}
      title={
        hasVariation || hasBandScale
          ? `${redEndText} Boundaries are illustrative.`
          : "Boundaries are illustrative and not certified official."
      }
    >
      {scale.minimum !== null && bands ? (
        <div className="equity-map-scale">
          {bands.map(({ label, colour }) => (
            <span className="equity-map-legend-item" key={label}>
              <span
                className="equity-map-legend-swatch"
                style={{ backgroundColor: colour }}
                aria-hidden="true"
              />
              {label}
            </span>
          ))}
          <span>{redEndLabel}</span>
        </div>
      ) : scale.minimum !== null && scale.maximum !== null ? (
        <div className="equity-map-scale">
          {!sameValue && scale.worseWhen === "Lower" && (
            <span>{redEndLabel}</span>
          )}
          <span className="equity-map-scale-swatches" aria-hidden="true">
            {(sameValue ? [equityIndicatorColours[1]] : scale.colours).map(
              (colour) => (
                <span key={colour} style={{ backgroundColor: colour }} />
              ),
            )}
          </span>
          {sameValue ? (
            <span>All values equal</span>
          ) : (
            scale.worseWhen === "Higher" && <span>{redEndLabel}</span>
          )}
        </div>
      ) : null}
      {scale.missing > 0 && (
        <span className="equity-map-legend-item">
          <span className="equity-map-no-data" aria-hidden="true" />
          No data ({scale.missing})
        </span>
      )}
      {showAspirational && (
        <span
          className="equity-map-legend-item"
          title="Aspirational status follows UDISE+ 2025–26 source flags."
        >
          <AspirationalFlag />
          Aspirational district (UDISE+ 2025–26)
        </span>
      )}
      <span className="sr-only">
        {(hasVariation || hasBandScale) && `${redEndText} `}
        Boundaries are illustrative and not certified official.
      </span>
    </div>
  );
}
