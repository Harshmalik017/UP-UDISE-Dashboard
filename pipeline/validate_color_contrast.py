import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
CSS_PATH = ROOT / "src" / "app" / "styles" / "tokens.css"
REPORT_PATH = ROOT / "data" / "reports" / "accessibility-color-contrast.json"
TOKEN_PATTERN = re.compile(r"--palette-([a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;")
PAIR_REQUIREMENTS = (
    ("text-primary", "canvas", 4.5),
    ("text-primary", "surface", 4.5),
    ("text-primary", "surface-cream", 4.5),
    ("text-primary", "surface-tint-blue", 4.5),
    ("text-primary", "surface-tint-teal", 4.5),
    ("text-primary", "brand-50", 4.5),
    ("text-secondary", "canvas", 4.5),
    ("text-secondary", "surface", 4.5),
    ("text-secondary", "surface-cream", 4.5),
    ("text-secondary", "surface-tint-blue", 4.5),
    ("text-secondary", "surface-tint-teal", 4.5),
    ("text-secondary", "brand-50", 4.5),
    ("text-on-navy", "navy", 4.5),
    ("text-on-navy", "navy-deep", 4.5),
    ("text-on-action", "action-primary", 4.5),
    ("text-on-action", "action-primary-hover", 4.5),
    ("text-on-action", "status-error", 4.5),
    ("text-on-action", "accent-orange", 4.5),
    ("action-primary", "canvas", 4.5),
    ("action-primary", "surface", 4.5),
    ("action-primary", "brand-50", 4.5),
    ("action-primary", "surface-cream", 4.5),
    ("action-primary", "surface-tint-blue", 4.5),
    ("action-primary", "surface-tint-teal", 4.5),
    ("accent-teal", "canvas", 4.5),
    ("accent-teal", "surface", 4.5),
    ("border-control", "canvas", 3.0),
    ("border-control", "surface", 3.0),
    ("focus-ring", "canvas", 3.0),
    ("focus-ring", "surface", 3.0),
    ("focus-ring", "surface-cream", 3.0),
    ("focus-ring", "surface-tint-blue", 3.0),
    ("focus-ring", "surface-tint-teal", 3.0),
    ("focus-ring", "navy", 3.0),
    ("focus-ring", "navy-deep", 3.0),
    ("status-success", "canvas", 4.5),
    ("status-success", "surface", 4.5),
    ("status-warning", "canvas", 4.5),
    ("status-warning", "surface", 4.5),
    ("status-warning", "amber-tint", 4.5),
    ("status-error", "canvas", 4.5),
    ("status-error", "surface", 4.5),
    ("status-error", "danger-wash", 4.5),
    ("state-no-data", "canvas", 4.5),
    ("state-no-data", "surface", 4.5),
    ("state-unsupported", "canvas", 4.5),
    ("state-unsupported", "surface", 4.5),
    ("chart-1", "surface", 3.0),
    ("chart-2", "surface", 3.0),
    ("chart-3", "surface", 3.0),
    ("chart-4", "surface", 3.0),
    ("chart-5", "surface", 3.0),
    ("chart-6", "surface", 3.0),
    ("brand-950", "brand-100", 4.5),
    ("brand-900", "brand-100", 4.5),
    ("brand-900", "brand-50", 4.5),
    ("brand-900", "surface-cream", 4.5),
    ("brand-900", "surface-tint-blue", 4.5),
    ("brand-900", "surface-tint-teal", 4.5),
    ("brand-800", "brand-50", 4.5),
    ("brand-900", "brand-200", 4.5),
    ("text-on-navy", "brand-900", 4.5),
    ("text-on-navy", "brand-950", 4.5),
    ("text-on-navy", "brand-700", 4.5),
    ("text-on-action", "brand-700", 4.5),
    ("text-on-action", "brand-800", 4.5),
    ("text-on-action", "danger-strong", 4.5),
    ("danger-strong", "danger-tint", 4.5),
)


def parse_palette(css_text: str) -> dict[str, str]:
    return {
        name: color.upper()
        for name, color in TOKEN_PATTERN.findall(css_text)
    }


def relative_luminance(color: str) -> float:
    channels = [int(color[index:index + 2], 16) / 255 for index in (1, 3, 5)]
    linear = [
        channel / 12.92
        if channel <= 0.04045
        else ((channel + 0.055) / 1.055) ** 2.4
        for channel in channels
    ]
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]


def contrast_ratio(foreground: str, background: str) -> float:
    foreground_luminance = relative_luminance(foreground)
    background_luminance = relative_luminance(background)
    lighter = max(foreground_luminance, background_luminance)
    darker = min(foreground_luminance, background_luminance)
    return (lighter + 0.05) / (darker + 0.05)


def evaluate_palette(tokens: dict[str, str]) -> list[dict[str, object]]:
    checks = []
    for foreground, background, minimum in PAIR_REQUIREMENTS:
        if foreground not in tokens or background not in tokens:
            raise ValueError(f"Missing palette token: {foreground} or {background}")
        ratio = contrast_ratio(tokens[foreground], tokens[background])
        checks.append({
            "foreground": foreground,
            "background": background,
            "ratio": round(ratio, 2),
            "minimum": minimum,
            "passed": ratio >= minimum,
        })
    return checks


def main() -> int:
    tokens = parse_palette(CSS_PATH.read_text(encoding="utf-8"))
    checks = evaluate_palette(tokens)
    failures = [check for check in checks if not check["passed"]]
    report = {
        "status": "passed" if not failures else "failed",
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "source": "src/app/styles/tokens.css",
        "standard": "WCAG 2.2 AA contrast minimums",
        "checks": checks,
        "failures": failures,
    }
    REPORT_PATH.parent.mkdir(parents=True, exist_ok=True)
    REPORT_PATH.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(f"Checked {len(checks)} token pairs; failures: {len(failures)}.")
    print(f"Report: {REPORT_PATH.relative_to(ROOT)}")
    if failures:
        for failure in failures:
            print(
                f"FAIL {failure['foreground']} on {failure['background']}: "
                f"{failure['ratio']}:1 < {failure['minimum']}:1"
            )
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
