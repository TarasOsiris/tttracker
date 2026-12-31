#!/usr/bin/env python3
"""Compose the store screenshots from the raw captures and captions.json.

Input:  build/screenshots/android/<language>/*.png and build/screenshots/iphone/<language>/*.png
Output: build/store-screenshots/{play,appstore}/<store locale>/<n>_<frame>.jpg

Needs Google Chrome and ImageMagick.
Usage: build.py [--store play|appstore] [--locales en-US,de-DE]
"""
import argparse
import html
import json
import shutil
import subprocess
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
FONTS = ROOT / "androidApp/src/main/res/font"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
FRAMES = [
    ("score", "09-liveScore"),
    ("stats", "03-analytics"),
    ("opponents", "06-opponents"),
    ("journal", "10-journal"),
    ("calendar", "05-calendar"),
]
STORES = {
    "play": {"raw": "android", "size": (1080, 2160), "metadata": "play"},
    "appstore": {"raw": "iphone", "size": (1284, 2778), "metadata": "ios"},
}
# Store locales whose captions or captures do not follow from the language part of the name.
CAPTIONS = {"es-MX": "es-MX", "es-419": "es-MX", "es-US": "es-MX", "pt-PT": "pt-PT", "zh-Hans": "zh-CN",
            "zh-Hant": "zh-TW", "zh-CN": "zh-CN", "zh-TW": "zh-TW", "zh-HK": "zh-TW"}
CAPTURES = {"es-MX": "es", "pt-PT": "pt"}


def page(locale: str, store: dict) -> str:
    width, height = store["size"]
    language = CAPTIONS.get(locale, locale.split("-")[0])
    raw = ROOT / "build/screenshots" / store["raw"] / CAPTURES.get(language, language)
    texts = json.loads((HERE / "captions.json").read_text())[language]
    frames = ""
    for key, shot in FRAMES:
        image = raw / f"{shot}.png"
        if not image.exists():
            raise SystemExit(f"missing capture: {image}")
        text = html.escape(texts[key]).replace("\n", "<br>")
        frames += f'<section><h1><span>{text}</span></h1><img src="{image.as_uri()}"></section>'
    direction = "rtl" if language == "ar" else "ltr"
    return f"""<!doctype html><html lang="{language}"><meta charset="utf-8"><style>
@font-face {{ font-family: M; src: url("{(FONTS / 'montserrat_bold.ttf').as_uri()}"); }}
* {{ margin: 0; box-sizing: border-box; }}
body {{ display: flex; width: {width * len(FRAMES)}px; height: {height}px; overflow: hidden; }}
section {{ position: relative; width: {width}px; height: {height}px; overflow: hidden; text-align: center;
	background: radial-gradient(circle at 50% 62%, #3d8bff 0, #1a6fea 45%, #1159cc 100%); }}
h1 {{ direction: {direction}; height: {height * 0.19:.0f}px; padding: {height * 0.025:.0f}px {width * 0.07:.0f}px 0;
	display: flex; align-items: center; justify-content: center; color: #fff; text-wrap: balance;
	font: 700 {width * 0.083:.0f}px/1.2 M, "SF Pro Rounded", system-ui, sans-serif; word-break: keep-all; }}
h1:lang(ja) {{ word-break: auto-phrase; }}
img {{ width: {width * 0.84:.0f}px; border: {width * 0.013:.0f}px solid #0b0d12; border-radius: {width * 0.1:.0f}px;
	box-shadow: 0 {width * 0.02:.0f}px {width * 0.07:.0f}px #0006; }}
</style><body>{frames}</body></html>"""


def render(name: str, locale: str) -> str:
    store = STORES[name]
    width, height = store["size"]
    out = ROOT / "build/store-screenshots" / name / locale
    out.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as folder:
        source, sheet = Path(folder) / "page.html", Path(folder) / "sheet.png"
        source.write_text(page(locale, store))
        subprocess.run([CHROME, "--headless=new", "--hide-scrollbars", "--allow-file-access-from-files",
                        "--force-device-scale-factor=1", f"--user-data-dir={folder}/profile",
                        f"--window-size={width * len(FRAMES)},{height}", f"--screenshot={sheet}", source.as_uri()],
                       check=True, capture_output=True, timeout=120)
        subprocess.run(["magick", str(sheet), "-crop", f"{width}x{height}", "+repage", "-alpha", "off",
                        "-quality", "92", f"{folder}/%d.jpg"], check=True)
        parts = sorted(Path(folder).glob("[0-9].jpg"))
        if len(parts) != len(FRAMES):
            raise SystemExit(f"{name}/{locale}: rendered {len(parts)} frames")
        for index, (key, _) in enumerate(FRAMES):
            shutil.copy(parts[index], out / f"{index + 1}_{key}.jpg")
    return f"{name}/{locale}"


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter,
                                     allow_abbrev=False)
    parser.add_argument("--store", choices=STORES, help="one store only")
    parser.add_argument("--locales", help="comma-separated store locales")
    options = parser.parse_args()
    requested = options.locales.split(",") if options.locales else None
    jobs = []
    for name in [options.store] if options.store else STORES:
        folder = HERE.parent / STORES[name]["metadata"]
        locales = sorted(path.name for path in folder.iterdir() if path.is_dir())
        jobs += [(name, locale) for locale in locales if requested is None or locale in requested]
    unknown = set(requested or []) - {locale for _, locale in jobs}
    if unknown:
        raise SystemExit(f"no store has the locale: {sorted(unknown)}")
    with ThreadPoolExecutor(4) as pool:
        for done in pool.map(lambda job: render(*job), jobs):
            print(done)


if __name__ == "__main__":
    main()
