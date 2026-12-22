import unittest

from pipeline.build_equity_india_benchmarks import calculate, one_row, require_equal


class EquityIndiaBenchmarkTests(unittest.TestCase):
    def test_direct_and_difference_preserve_zero_and_signed_percentage_points(self):
        self.assertEqual(calculate([0]), 0)
        self.assertEqual(calculate([54, 64]), -10)
        self.assertEqual(calculate([59, 55]), 4)
        require_equal(93.8117134704321, 93.8117134704321, "reported precision")

    def test_missing_values_are_never_coerced_or_used_in_derived_gaps(self):
        for marker in (None, "", "-", "NA", "na", "*", "Not available", float("nan")):
            with self.subTest(marker=marker):
                with self.assertRaisesRegex(ValueError, "reported numeric"):
                    calculate([marker])
                with self.assertRaisesRegex(ValueError, "reported numeric"):
                    calculate([64, marker])
        with self.assertRaisesRegex(ValueError, "differs from snapshot"):
            require_equal(60, 64, "wrong benchmark")
        with self.assertRaisesRegex(ValueError, "differs from snapshot"):
            require_equal(0, None, "missing snapshot")

    def test_geography_row_selection_rejects_missing_and_ambiguous_matches(self):
        predicate = lambda row: row[0] == "India"
        self.assertEqual(one_row([("India", 60)], predicate, "national"), (1, ("India", 60)))
        for rows in ([], [("UP", 64)], [("India", 60), ("India", 64)]):
            with self.assertRaisesRegex(ValueError, "expected one row"):
                one_row(rows, predicate, "national")


if __name__ == "__main__":
    unittest.main()
