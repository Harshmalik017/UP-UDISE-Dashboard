import unittest

from pipeline.build_district_registry import (
    CANONICAL_MATCH,
    SOURCE_HASHES,
    WB_UP,
    _build_registry,
    _district_id,
)
from pipeline.source_loader import SourceLoadError


def _fixture_payload(labels):
    return {
        "source": {
            "file": WB_UP.name,
            "sha256": SOURCE_HASHES[WB_UP],
            "sheet": "Tab-1",
        },
        "state": {"district": "Uttar Pradesh"},
        "districts": [{"district": label} for label in labels],
    }


def _fixture_aliases(labels):
    return [
        {
            "district_id": _district_id(label),
            "canonical_label": label,
            "match_type": CANONICAL_MATCH,
        }
        for label in labels
    ]


class DistrictRegistryTests(unittest.TestCase):
    def test_builds_unique_internal_ids_for_75_tab1_districts(self):
        labels = [f"District {index:02}" for index in range(75)]
        result = _build_registry(_fixture_payload(labels), _fixture_aliases(labels))

        self.assertEqual(result["district_count"], 75)
        self.assertEqual(len(result["districts"]), 75)
        self.assertEqual(len({row["district_id"] for row in result["districts"]}), 75)
        self.assertNotIn("Uttar Pradesh", {row["canonical_label"] for row in result["districts"]})
        self.assertTrue(all(
            not {"lgd_code", "udise_code", "lgd_id", "udise_id"}.intersection(row)
            for row in result["districts"]
        ))

    def test_rejects_id_collisions_and_mismatched_canonical_aliases(self):
        labels = ["New Town", "New-Town"] + [f"District {index:02}" for index in range(73)]
        with self.assertRaises(SourceLoadError):
            _build_registry(_fixture_payload(labels), _fixture_aliases(labels))

        labels = [f"District {index:02}" for index in range(75)]
        aliases = _fixture_aliases(labels)
        aliases[0]["district_id"] = "dist-wrong-id"
        with self.assertRaises(SourceLoadError):
            _build_registry(_fixture_payload(labels), aliases)

    def test_rejects_wrong_source_provenance(self):
        labels = [f"District {index:02}" for index in range(75)]
        payload = _fixture_payload(labels)
        payload["source"]["sheet"] = "Tab-2"

        with self.assertRaises(SourceLoadError):
            _build_registry(payload, _fixture_aliases(labels))


if __name__ == "__main__":
    unittest.main()
