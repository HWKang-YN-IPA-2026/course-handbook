#!/usr/bin/env python3
"""Check local Markdown links and generated artifacts in formal course directories."""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path
from urllib.parse import unquote


LINK = re.compile(r"\[[^\]]*\]\(([^)]+)\)")
SKIP_PREFIXES = ("http://", "https://", "mailto:", "#")
BAD_DIRS = {"target", ".idea", "__pycache__"}
BAD_FILES = {".DS_Store"}
BAD_SUFFIXES = {".class", ".jar", ".pyc"}


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("roots", nargs="+", type=Path, help="Formal practice and lesson directories")
    return parser.parse_args()


def audit_links(roots: list[Path]) -> list[str]:
    errors: list[str] = []
    for root in roots:
        for source in root.rglob("*.md"):
            text = source.read_text(encoding="utf-8", errors="replace")
            for raw in LINK.findall(text):
                target = raw.strip()
                if not target or target.startswith(SKIP_PREFIXES):
                    continue
                target = unquote(target.split("#", 1)[0].strip())
                if target and not (source.parent / target).resolve().exists():
                    errors.append(f"BROKEN_LINK {source} -> {raw}")
    return errors


def audit_generated(roots: list[Path]) -> list[str]:
    errors: list[str] = []
    for root in roots:
        for path in root.rglob("*"):
            if path.is_dir() and path.name in BAD_DIRS:
                errors.append(f"GENERATED_DIR {path}")
            elif path.is_file() and (
                path.name in BAD_FILES or path.suffix.lower() in BAD_SUFFIXES
            ):
                errors.append(f"GENERATED_FILE {path}")
    return errors


def main() -> int:
    args = parse_args()
    missing = [str(root) for root in args.roots if not root.is_dir()]
    if missing:
        for root in missing:
            print(f"MISSING_ROOT {root}")
        return 2

    errors = audit_links(args.roots) + audit_generated(args.roots)
    for error in errors:
        print(error)
    if errors:
        print(f"AUDIT_FAIL issues={len(errors)}")
        return 1

    md_count = sum(1 for root in args.roots for _ in root.rglob("*.md"))
    print(f"AUDIT_PASS roots={len(args.roots)} markdown={md_count}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
