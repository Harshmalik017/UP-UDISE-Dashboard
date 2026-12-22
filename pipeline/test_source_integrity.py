import hashlib
import tempfile
import unittest
from pathlib import Path

from pipeline.source_integrity import (
    SourceIntegrityError,
    run_with_source_integrity,
    verify_source_hashes,
)


class VerifySourceHashesTests(unittest.TestCase):
    def test_accepts_matching_hash(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "source.xlsx"
            path.write_bytes(b"immutable source")
            expected = hashlib.sha256(path.read_bytes()).hexdigest().upper()

            self.assertEqual(verify_source_hashes({path: expected}), {path: expected})

    def test_rejects_mismatched_hash_with_expected_and_actual(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "source.xlsx"
            path.write_bytes(b"changed source")

            with self.assertRaisesRegex(SourceIntegrityError, "source.xlsx: expected 0000, found"):
                verify_source_hashes({path: "0000"})

    def test_reports_missing_source(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "missing.xlsx"

            with self.assertRaisesRegex(SourceIntegrityError, "missing.xlsx: unable to read source"):
                verify_source_hashes({path: "0000"})

    def test_checks_hashes_after_action(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "source.xlsx"
            path.write_bytes(b"original source")
            expected = hashlib.sha256(path.read_bytes()).hexdigest().upper()

            def change_source():
                path.write_bytes(b"changed source")

            with self.assertRaisesRegex(SourceIntegrityError, "source.xlsx: expected"):
                run_with_source_integrity({path: expected}, change_source)


if __name__ == "__main__":
    unittest.main()
