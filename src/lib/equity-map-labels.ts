import type { MapDistrict } from "./dashboard-types";

export function equityMapLabels(districts: MapDistrict[], dense = false) {
  const sorted = [...districts].sort(
    (a, b) => a.label.y - b.label.y || a.label.x - b.label.x,
  );
  const placed: {
    id: string;
    x: number;
    y: number;
    anchorX: number;
    anchorY: number;
    lines: string[];
    width: number;
    height: number;
    textAnchor: "middle" | "start" | "end";
  }[] = [];

  if (dense) {
    // Keep dense names in two ordered rails, outside the district geometry.
    const byX = [...sorted].sort((a, b) => a.label.x - b.label.x);
    const leftIds = new Set(
      byX.slice(0, Math.ceil(byX.length / 2)).map(({ id }) => id),
    );
    for (const left of [true, false]) {
      const side = sorted.filter(({ id }) => leftIds.has(id) === left);
      side.forEach((district, index) => {
        placed.push({
          id: district.id,
          x: left ? -10 : 520,
          y: side.length === 1 ? 245 : 8 + (index * 474) / (side.length - 1),
          anchorX: district.label.x,
          anchorY: district.label.y,
          lines: [district.name],
          width: district.name.length * 6.2,
          height: 12,
          textAnchor: left ? "end" : "start",
        });
      });
    }
    return placed;
  }

  sorted.forEach((district, index) => {
    const lines =
      district.name.length > 11 ? district.name.split(" ") : [district.name];
    const width = Math.max(...lines.map((word) => word.length)) * 5.8 + 6;
    const height = lines.length * 10 + 4;
    const above = index < Math.ceil(sorted.length / 2);
    const candidates = [];
    for (let offsetY = 22; offsetY <= 486; offsetY += 16) {
      const y = district.label.y + (above ? -offsetY : offsetY);
      if (y < height / 2 + 4 || y > 486 - height / 2) continue;
      for (let x = width / 2 + 4; x <= 506 - width / 2; x += 12) {
        candidates.push({ x, y });
      }
    }
    candidates.sort(
      (a, b) =>
        (a.x - district.label.x) ** 2 +
        (a.y - district.label.y) ** 2 -
        ((b.x - district.label.x) ** 2 + (b.y - district.label.y) ** 2),
    );
    const position = candidates.find(
      ({ x, y }) =>
        !placed.some(
          (other) =>
            Math.abs(x - other.x) < (width + other.width) / 2 + 4 &&
            Math.abs(y - other.y) < (height + other.height) / 2 + 4,
        ),
    );
    if (!position)
      throw new Error(`Cannot place equity map label for ${district.name}.`);
    placed.push({
      id: district.id,
      ...position,
      anchorX: district.label.x,
      anchorY: district.label.y,
      lines,
      width,
      height,
      textAnchor: "middle",
    });
  });
  return placed;
}
