# Store pages for the next release

These files are not live. They describe **Live Score**, which is in the app code on this branch and not in the stores.
Do not apply them before a version with Live Score is in the store or in review. `../PLAN-2027-Q1.md` gives the reasons.

| Folder | What | Where |
|---|---|---|
| `ios/<locale>/description.txt` | Full text with Live Score | 28 locales |
| `ios/<locale>/promotionalText.txt` | Live Score announcement | 28 locales |
| `ios/<locale>/subtitle.txt`, `keywords.txt` | Scoreboard words | en-US, de-DE, es-ES, es-MX, it, pt-BR, ja, ko, zh-Hans, tr |
| `play/<locale>/` | Short and full description with Live Score | 33 locales |
| `screenshots/` | Five new frames, captions in 24 languages | All locales. See "Screenshots" |

The app name and the Google Play title do not change: they hold the #1 ranks.

**Control markets.** en-GB, en-AU, en-CA, fr-FR and fr-CA keep their subtitle and keywords. Compare them with the
changed locales six weeks after the release. Locales without keyword data keep their search fields too.

## Before you use them

| Check on the release day | Action |
|---|---|
| "table tennis scoreboard" is in the US top 20 already | Use `--skip en-US:subtitle --skip en-US:keywords` |
| "tracker", "log" or "journal" (US) fell out of the top 10 since December 31 | Find the reason first. Skip the en-US search fields |
| A subtitle or keyword field changed in the last six weeks | Skip that locale |
| The release has no Live Score on one platform | Do not apply the texts of that platform |

## How to use them

App Store, when the new version is editable:

    python3 marketing/aso/next-release/apply.py --version <version id>             # shows the changes only
    python3 marketing/aso/next-release/apply.py --version <version id> --confirm

Google Play, when the new version is live:

    gplay metadata apply --package xyz.tleskiv.tt --dir marketing/aso/next-release/play --dry-run
    gplay metadata apply --package xyz.tleskiv.tt --dir marketing/aso/next-release/play --confirm

After the release, move the texts into `fastlane/`, delete this folder and add an entry to `../LOG.md`.

To go back, use `../baseline-2026-12-31/`. For the subtitle and keywords, wait six weeks before you go back, except if
"tracker", "log" and "journal" all leave the top 20 in the US.

## Screenshots

`screenshots/en-US/` holds the finished English set for both stores. `screenshots/build.py` makes the same five frames
for all store locales (33 for Google Play, 28 for the App Store) from the raw captures and `captions.json`:

| Frame | Screen | Replaces in the live set |
|---|---|---|
| 1 | Live Score | "Track your table tennis training sessions!", a list with "No sessions" |
| 2 | Win rate | The third image |
| 3 | Opponents. The records are part of Pro, so the caption does not promise them | The sixth image |
| 4 | Sessions with match results | "Add matches played", an empty form |
| 5 | Month view | The fifth image |

Keep the live images "dark theme" and "settings" at the end. The iPad images do not change.

Take new captures on the release day, because the app can change before that:

    tools/screenshots/capture_android.sh
    tools/screenshots/capture_ios.sh iphone
    python3 marketing/aso/next-release/screenshots/build.py     # writes build/store-screenshots/

Upload the images by hand or with `asc` and `gplay`. `apply.py` does not upload images.

## What's New (English)

> Live Score: keep the score of a match point by point. The app shows who serves, you can undo any point, and the match
> goes into your journal with the score of every game.
> The session list now shows your match results.
> Fixed: sessions could appear one day early in the Americas.
