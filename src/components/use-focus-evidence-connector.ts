import { useEffect, useRef, useState, type KeyboardEvent } from "react";

export type FocusEvidenceConnector = {
  path: string;
  width: number;
  height: number;
  labelX: number;
  labelY: number;
  stacked: boolean;
};

export function handleEvidenceScrollKeyDown(event: KeyboardEvent<HTMLElement>) {
  const current = event.currentTarget;
  const scrollTarget =
    getComputedStyle(current).overflowY === "visible"
      ? current.closest<HTMLElement>(".equity-focus-district-evidence")
      : current;
  if (
    !scrollTarget ||
    scrollTarget.scrollHeight <= scrollTarget.clientHeight ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey
  ) {
    return;
  }
  let nextScrollTop = scrollTarget.scrollTop;
  switch (event.key) {
    case "ArrowDown":
      nextScrollTop += 40;
      break;
    case "ArrowUp":
      nextScrollTop -= 40;
      break;
    case "PageDown":
      nextScrollTop += scrollTarget.clientHeight;
      break;
    case "PageUp":
      nextScrollTop -= scrollTarget.clientHeight;
      break;
    case "Home":
      nextScrollTop = 0;
      break;
    case "End":
      nextScrollTop = scrollTarget.scrollHeight;
      break;
    default:
      return;
  }
  event.preventDefault();
  event.stopPropagation();
  scrollTarget.scrollTop = nextScrollTop;
}

export function useFocusEvidenceConnector(
  selectedFocusDistrict: string | null,
) {
  const [focusEvidenceConnector, setFocusEvidenceConnector] =
    useState<FocusEvidenceConnector | null>(null);
  const focusMapLayout = useRef<HTMLDivElement>(null);
  const focusEvidence = useRef<HTMLElement>(null);

  useEffect(() => {
    const layout = focusMapLayout.current;
    const evidence = focusEvidence.current;
    const district = layout?.querySelector<SVGGElement>(
      '.equity-focus-map-district[aria-pressed="true"]',
    );
    const mapScroller = layout?.querySelector<HTMLElement>(
      ".equity-focus-map-scroll",
    );
    const heading = evidence?.querySelector<HTMLElement>("h5");
    const table = evidence?.querySelector<HTMLElement>(
      ".equity-focus-district-table",
    );
    if (
      !selectedFocusDistrict ||
      !layout ||
      !evidence ||
      !district ||
      !mapScroller ||
      !heading
    ) {
      setFocusEvidenceConnector(null);
      return;
    }

    const updateConnector = () => {
      const layoutBounds = layout.getBoundingClientRect();
      const districtBounds = district.getBoundingClientRect();
      const mapBounds = mapScroller.getBoundingClientRect();
      const evidenceBounds = evidence.getBoundingClientRect();
      const headingBounds = heading.getBoundingClientRect();
      const tableBounds = table?.getBoundingClientRect();
      const visibleLeft = Math.max(districtBounds.left, mapBounds.left);
      const visibleRight = Math.min(districtBounds.right, mapBounds.right);
      if (visibleLeft >= visibleRight) {
        setFocusEvidenceConnector(null);
        return;
      }
      const stacked = window.matchMedia("(max-width: 72rem)").matches;
      const startX = stacked
        ? (visibleLeft + visibleRight) / 2 - layoutBounds.left
        : visibleRight - layoutBounds.left;
      const startY = stacked
        ? districtBounds.bottom - layoutBounds.top
        : districtBounds.top + districtBounds.height / 2 - layoutBounds.top;
      const endX = stacked
        ? evidenceBounds.left + evidenceBounds.width / 2 - layoutBounds.left
        : evidenceBounds.left - layoutBounds.left - 2;
      const endY = stacked
        ? (tableBounds?.top ?? headingBounds.top) - layoutBounds.top - 6
        : headingBounds.bottom - layoutBounds.top + 12;
      const bend = Math.max(
        32,
        Math.min(180, Math.abs(stacked ? endY - startY : endX - startX) / 2),
      );
      const path = stacked
        ? `M ${startX - 3.5} ${startY} C ${startX - 3.5} ${startY + bend}, ${endX - 1} ${endY - bend}, ${endX - 1} ${endY - 10} L ${endX - 5} ${endY - 10} L ${endX} ${endY} L ${endX + 5} ${endY - 10} L ${endX + 1} ${endY - 10} C ${endX + 1} ${endY - bend}, ${startX + 3.5} ${startY + bend}, ${startX + 3.5} ${startY} Z`
        : `M ${startX} ${startY - 3.5} C ${startX + bend} ${startY - 3.5}, ${endX - bend} ${endY - 1}, ${endX - 10} ${endY - 1} L ${endX - 10} ${endY - 5} L ${endX} ${endY} L ${endX - 10} ${endY + 5} L ${endX - 10} ${endY + 1} C ${endX - bend} ${endY + 1}, ${startX + bend} ${startY + 3.5}, ${startX} ${startY + 3.5} Z`;
      setFocusEvidenceConnector({
        path,
        width: layoutBounds.width,
        height: layoutBounds.height,
        labelX: stacked ? endX : endX - 14,
        labelY: stacked ? evidenceBounds.top - layoutBounds.top + 2 : endY + 10,
        stacked,
      });
    };

    const resizeObserver = new ResizeObserver(updateConnector);
    resizeObserver.observe(layout);
    resizeObserver.observe(evidence);
    resizeObserver.observe(heading);
    if (table) resizeObserver.observe(table);
    mapScroller.addEventListener("scroll", updateConnector);
    window.addEventListener("resize", updateConnector);
    updateConnector();

    return () => {
      resizeObserver.disconnect();
      mapScroller.removeEventListener("scroll", updateConnector);
      window.removeEventListener("resize", updateConnector);
    };
  }, [selectedFocusDistrict]);

  return { focusMapLayout, focusEvidence, focusEvidenceConnector };
}
