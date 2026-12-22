import unittest

from pipeline.validate_observation_schema import (
    SAMPLE_SIZE,
    VALUE_TYPES,
    ObservationSchemaError,
    build_source_samples,
    validate_samples,
)


class ObservationSchemaTests(unittest.TestCase):
    def test_schema_accepts_100_source_backed_observations_per_value_type(self):
        samples = build_source_samples()
        summary = validate_samples(samples)

        self.assertEqual(summary["validated"], SAMPLE_SIZE * len(VALUE_TYPES))
        self.assertEqual(
            {value_type: len(samples[value_type]) for value_type in VALUE_TYPES},
            {value_type: SAMPLE_SIZE for value_type in VALUE_TYPES},
        )
        self.assertTrue(
            all(isinstance(sample["value"], str) for sample in samples["categorical"])
        )

    def test_schema_rejects_an_observation_missing_provenance(self):
        samples = build_source_samples()
        invalid = samples["count"][0].copy()
        invalid["provenance"] = {
            key: value
            for key, value in invalid["provenance"].items()
            if key != "cell"
        }
        invalid_samples = {value_type: [] for value_type in VALUE_TYPES}
        invalid_samples["count"].append(invalid)

        with self.assertRaises(ObservationSchemaError):
            validate_samples(invalid_samples)


if __name__ == "__main__":
    unittest.main()
