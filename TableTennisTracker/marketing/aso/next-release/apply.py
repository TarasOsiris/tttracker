#!/usr/bin/env python3
"""Compare the texts in this folder with an App Store version, and write them with --confirm.

    python3 marketing/aso/next-release/apply.py --version <version id>             # show the changes only
    python3 marketing/aso/next-release/apply.py --version <version id> --confirm   # write them

Subtitles belong to the app, all other fields to the version. Google Play has its own command: read README.md first.
"""
import argparse, json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

HERE = Path(__file__).parent
APP = "6758044383"
LIMITS = {"description": 4000, "keywords": 100, "subtitle": 30, "promotionalText": 170}
FLAGS = {"promotionalText": "promotional-text"}


def asc(*args):
    done = subprocess.run(["asc", *args], capture_output=True, text=True, timeout=120)
    if done.returncode:
        raise RuntimeError(done.stderr.strip()[:300])
    return done.stdout


def current(*args):
    data = json.loads(asc("localizations", "list", *args, "--paginate", "--output", "json"))["data"]
    return {item["attributes"]["locale"]: item["attributes"] for item in data}


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter,
                                     allow_abbrev=False)
    parser.add_argument("--version", required=True, help="App Store version id")
    parser.add_argument("--confirm", action="store_true", help="write the changes")
    parser.add_argument("--skip", action="append", default=[], metavar="LOCALE:FIELD", help="leave a field out, e.g. en-US:subtitle")
    options = parser.parse_args()

    texts = {(path.parent.name, path.stem): path.read_text().strip() for path in sorted(HERE.glob("ios/*/*.txt"))}
    too_long = [key for key, text in texts.items() if len(text) > LIMITS[key[1]]]
    if too_long:
        sys.exit(f"Too long: {too_long}")

    unknown = [skip for skip in options.skip if tuple(skip.split(":")) not in texts]
    if unknown:
        sys.exit(f"--skip does not match a prepared text: {unknown}")

    versions = json.loads(asc("versions", "list", "--app", APP, "--paginate", "--output", "json"))["data"]
    if options.version not in [item["id"] for item in versions]:
        sys.exit(f"{options.version} is not a version of app {APP}")
    version = current("--version", options.version)
    app_info = current("--app", APP, "--type", "app-info")
    changes = []
    for (locale, field), text in texts.items():
        if f"{locale}:{field}" in options.skip:
            continue
        stored = (app_info if field == "subtitle" else version).get(locale)
        if stored is None:
            sys.exit(f"The version has no locale {locale}")
        if (stored.get(field) or "").strip() != text:
            changes.append((locale, field, text))
            print(f"{locale:8} {field:15} {stored.get(field)!r} -> {text!r}" if field != "description"
                  else f"{locale:8} {field:15} {len(stored.get(field) or '')} -> {len(text)} characters")
    print(f"{len(changes)} changes in {len({locale for locale, _, _ in changes})} locales")
    if not options.confirm:
        print("Nothing was written. Add --confirm to write.")
        return

    def write(change):
        locale, field, text = change
        target = ["--app", APP, "--type", "app-info"] if field == "subtitle" else ["--version", options.version]
        try:
            asc("localizations", "update", *target, "--locale", locale, f"--{FLAGS.get(field, field)}", text)
        except (RuntimeError, subprocess.TimeoutExpired) as error:
            return f"FAILED {locale} {field}: {error}"

    with ThreadPoolExecutor(4) as pool:
        failures = [result for result in pool.map(write, changes) if result]
    print("\n".join(failures) or f"{len(changes)} changes written")
    sys.exit(bool(failures))


if __name__ == "__main__":
    main()
