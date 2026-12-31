# Live store state on 2026-12-31

This folder is the safety copy of both store pages before the Q1 2027 work. Do not edit it.

- `ios/<locale>/`: all text of App Store version 1.3.17 (28 locales).
- `play/<locale>/`: title, short and full description, and video link on Google Play (33 locales).
- `play-images.json`: the list of live Play graphics. `ios-en-US-screenshots.json`: the list of App Store screenshots.

To put the old Play text back, run this in `TableTennisTracker/`:

    gplay metadata apply --dir marketing/aso/baseline-2026-12-31/play --dry-run
    gplay metadata apply --dir marketing/aso/baseline-2026-12-31/play --confirm

To put one old promotional text back:

    asc localizations update --version <version id> --locale <locale> --promotional-text "<text>"
