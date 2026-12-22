import hashlib
from collections.abc import Callable, Mapping
from pathlib import Path
from typing import TypeVar


ROOT = Path(__file__).resolve().parent.parent
WB_IN = ROOT / "memory-bank" / "Tables_Education_Indicators_India_States_2025-26_16_Nov_2026.xlsx"
WB_UP = ROOT / "memory-bank" / "Uttar Pradesh_Districts_Education_Indicators_16_Nov_2026.xlsx"
SOURCE_HASHES = {
    WB_IN: "7E96D51E8853F76210CCD854164F5A4C14E87025BE8E0EF24FD7B4CAD095780F",
    WB_UP: "BE88959F7131B8AA76E9F21E7D25A1862DBF36252138289283743AA767206722",
}

Result = TypeVar("Result")


class SourceIntegrityError(RuntimeError):
    pass


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1 << 20), b""):
            digest.update(chunk)
    return digest.hexdigest().upper()


def verify_source_hashes(sources: Mapping[Path, str]) -> dict[Path, str]:
    actual_hashes = {}
    mismatches = []
    for path, expected in sources.items():
        try:
            actual = sha256(path)
        except OSError as error:
            mismatches.append(f"{path.name}: unable to read source ({error})")
            continue
        actual_hashes[path] = actual
        if actual != expected:
            mismatches.append(f"{path.name}: expected {expected}, found {actual}")
    if mismatches:
        raise SourceIntegrityError("; ".join(mismatches))
    return actual_hashes


def run_with_source_integrity(sources: Mapping[Path, str], action: Callable[[], Result]) -> Result:
    before = verify_source_hashes(sources)
    try:
        result = action()
    finally:
        after = verify_source_hashes(sources)
        if after != before:
            raise SourceIntegrityError("Source workbooks changed during pipeline processing.")
    return result
