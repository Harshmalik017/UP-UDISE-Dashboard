import json
import unittest

from pipeline.build_tab1_partitions import TAB1_INPUT, _build_partitions, build_partitions
from pipeline.source_integrity import SOURCE_HASHES, WB_UP, run_with_source_integrity
from pipeline.source_loader import SourceLoadError


def _district_labels():
    return [f"District {index:02}" for index in range(75)]


def _fixture_payload(labels=None):
    labels = labels or _district_labels()
    return {
        "source": {
            "file": WB_UP.name,
            "sha256": SOURCE_HASHES[WB_UP],
            "sheet": "Tab-1",
            "title": "Tab-1 verified title",
        },
        "levels": ["Primary", "Upper Primary", "Secondary", "Higher Secondary"],
        "state": {"state": "Uttar Pradesh", "district": "Uttar Pradesh"},
        "districts": [
            {"state": "Uttar Pradesh", "district": label}
            for label in labels
        ],
        "reconciliation": "Source-backed reconciliation passed.",
    }


def _fixture_registry(labels=None):
    labels = labels or _district_labels()
    return {
        "source": {
            "file": WB_UP.name,
            "sha256": SOURCE_HASHES[WB_UP],
            "sheet": "Tab-1",
        },
        "district_count": 75,
        "districts": [
            {"district_id": f"dist-district-{index:02}", "canonical_label": label}
            for index, label in enumerate(labels)
        ],
    }


class Tab1PartitionTests(unittest.TestCase):
    def test_live_partitions_preserve_verified_tab1_values(self):
        source_payload = json.loads(TAB1_INPUT.read_text(encoding="utf-8"))
        partitions = run_with_source_integrity(SOURCE_HASHES, build_partitions)

        self.assertEqual(partitions["state"]["observations"], [source_payload["state"]])
        self.assertEqual(partitions["district"]["observations"], source_payload["districts"])
        self.assertTrue(all(
            row["state"] == "Uttar Pradesh"
            for row in partitions["state"]["observations"] + partitions["district"]["observations"]
        ))

    def test_partitions_only_verified_up_state_and_district_rows(self):
        partitions = _build_partitions(_fixture_payload(), _fixture_registry())

        self.assertEqual(partitions["state"]["domain"], "school-profile")
        self.assertEqual(partitions["state"]["source_period"], "2025-26")
        self.assertEqual(partitions["state"]["grain"], "state")
        self.assertEqual(len(partitions["state"]["observations"]), 1)
        self.assertEqual(partitions["state"]["observations"][0]["district"], "Uttar Pradesh")
        self.assertEqual(partitions["district"]["grain"], "district")
        self.assertEqual(len(partitions["district"]["observations"]), 75)
        self.assertTrue(all(
            row["state"] == "Uttar Pradesh"
            for row in partitions["district"]["observations"]
        ))
        self.assertEqual(
            partitions["district"]["source_hashes"],
            {path.name: digest for path, digest in SOURCE_HASHES.items()},
        )

    def test_rejects_india_or_other_state_rows(self):
        payload = _fixture_payload()
        payload["districts"][0]["state"] = "India"

        with self.assertRaises(SourceLoadError):
            _build_partitions(payload, _fixture_registry())

    def test_rejects_registry_mismatch(self):
        payload = _fixture_payload()
        registry = _fixture_registry()
        registry["districts"][0]["canonical_label"] = "Not a canonical district"

        with self.assertRaises(SourceLoadError):
            _build_partitions(payload, registry)

    def test_rejects_wrong_source_provenance(self):
        payload = _fixture_payload()
        payload["source"]["sheet"] = "Tab-2"

        with self.assertRaises(SourceLoadError):
            _build_partitions(payload, _fixture_registry())


if __name__ == "__main__":
    unittest.main()
