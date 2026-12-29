#!/usr/bin/env python3
"""检查第04至06次课PPT中的UML视觉资产是否发生回退。"""

from pathlib import Path
from zipfile import ZipFile
import argparse
import re

EXPECTED = {
    "04": {"slides": 32, "media": 4, "version": "v0.3", "positions": [(8, "UML用例图"), (9, "UML活动图"), (10, "UML时序图"), (11, "UML领域类图")]},
    "05": {"slides": 32, "media": 4, "version": "v0.4", "positions": [(6, "UML用例图"), (7, "UML活动图"), (8, "UML时序图"), (9, "UML领域类图")]},
    "06": {"slides": 33, "media": 5, "version": "v1.0", "positions": [(4, "UML用例图"), (7, "UML活动图"), (16, "需求追溯模型"), (28, "规则变更影响模型"), (32, "GitHub迭代证据模型")]},
}

def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("lesson", choices=EXPECTED)
    parser.add_argument("pptx", type=Path)
    args = parser.parse_args()
    exp = EXPECTED[args.lesson]
    with ZipFile(args.pptx) as archive:
        names = archive.namelist()
        slides = [name for name in names if re.fullmatch(r"ppt/slides/slide\d+\.xml", name)]
        media = [name for name in names if name.startswith("ppt/media/")]
        xml = "\n".join(archive.read(name).decode("utf-8", "ignore") for name in names if name.endswith((".xml", ".rels")))
        slide_xml = {}
        for name in slides:
            number = int(re.search(r"\d+", name).group())
            note_name = f"ppt/notesSlides/notesSlide{number}.xml"
            slide_xml[number] = archive.read(name).decode("utf-8", "ignore")
            if note_name in names:
                slide_xml[number] += archive.read(note_name).decode("utf-8", "ignore")
    errors = []
    if len(slides) != exp["slides"]:
        errors.append(f"页数应为{exp['slides']}，实际为{len(slides)}")
    if len(media) < exp["media"]:
        errors.append(f"媒体文件至少{exp['media']}个，实际为{len(media)}")
    if exp["version"] not in xml:
        errors.append(f"缺少版本标识{exp['version']}")
    for position, name in exp["positions"]:
        if name not in slide_xml.get(position, ""):
            errors.append(f"第{position}页缺少视觉资产：{name}")
    if errors:
        raise SystemExit("UML_ASSET_CHECK FAIL\n" + "\n".join(errors))
    print(f"UML_ASSET_CHECK PASS lesson={args.lesson} slides={len(slides)} media={len(media)}")

if __name__ == "__main__":
    main()
