import unittest

from pipeline.validate_color_contrast import (
    CSS_PATH,
    contrast_ratio,
    evaluate_palette,
    parse_palette,
)


class ColorContrastTests(unittest.TestCase):
    def test_black_and_white_ratio_is_twenty_one(self):
        self.assertAlmostEqual(contrast_ratio("#000000", "#FFFFFF"), 21.0)

    def test_project_palette_passes_all_required_pairs(self):
        tokens = parse_palette(CSS_PATH.read_text(encoding="utf-8"))
        checks = evaluate_palette(tokens)
        self.assertTrue(checks)
        self.assertTrue(all(check["passed"] for check in checks))

    def test_fails_when_focus_ring_does_not_contrast_with_navy(self):
        tokens = parse_palette(CSS_PATH.read_text(encoding="utf-8"))
        tokens["focus-ring"] = "#B45309"
        checks = evaluate_palette(tokens)
        navy_focus_check = next(
            check
            for check in checks
            if check["foreground"] == "focus-ring"
            and check["background"] == "navy"
        )
        self.assertFalse(navy_focus_check["passed"])


if __name__ == "__main__":
    unittest.main()
