# Store page log

Each change to the store pages: what changed, the data behind it, the baseline, and what was left undone. Newest first.
Add an entry for each change of a name, subtitle, keyword field, title, description or screenshot set. Add a short
"Result" note when it is measured.

The live text is in `fastlane/metadata/<locale>/` (App Store) and `fastlane/play-metadata/<locale>/` (Google Play).

## Where the data comes from

| Source | What it gives | Notes |
|---|---|---|
| Astro (Mac app) | App Store popularity, difficulty and rank for each keyword | Popularity 5 is the lowest value and means "almost none" |
| Pumf | Ranks on both stores, trends | Pumf and Astro disagree on the same day. Read them as a range |
| App Store Connect reports | Impressions, page views, downloads by source | Requested on 2026-12-31: ongoing `a17f768a-f6b7-482a-9fbe-8832cc4e9dd9`, snapshot `59354d2c-6bfe-4777-8057-b4c0890a8152` |
| PostHog (project 737934) | First use, paywall, rating prompt | Debug builds send nothing. Paywall data starts on 2026-11-15 |
| RevenueCat | Purchases and new customers | Does not record price changes |

---

## 2026-12-31: version 1.4.0 with Live Score, new Google Play price

### The release

| Where | What |
|---|---|
| App Store, version 1.4.0 (32) | All texts of `next-release/ios` in 28 locales, 7 new iPhone images for each locale, release notes. State: waiting for review |
| Google Play, version code 32 | The release for all users, with release notes in 33 languages. Live since December 31, 21:49 (Kyiv) |
| Google Play texts | Short and full description with Live Score in 33 languages. Live, 0 differences to `fastlane/play-metadata/` |

- **Google Play phone screenshots, published:** 7 images in each of the 33 locales: score, stats, opponents, journal, calendar, dark
  theme, settings. Count, order and checksum are correct in each locale. The old images are on the Mac mini, in
  `~/Documents/table-tennis-tracker-store-backup/1.4.0`.
- All texts are now in `fastlane/`. The App Store texts there are the texts of version 1.4.0, which waits for review. The
  screenshot script is in `screenshots/`. The folder `next-release/` is deleted.
- The iPad images did not change.

### Live now: Google Play price of Pro

| Market | Price |
|---|---|
| High income | US $6.99, EUR 6.99, GBP 5.99 |
| Middle | about $3.99 |
| Low | about $1.99 |

- 174 regions, and each price is equal or lower than before. The state before and after is in `price-2026-12-31/`.
- The App Store price did not change ($20.0 in the US).
- **Baseline and check:** compare the Android purchases in RevenueCat with the eight weeks before December 31.

**Check on 2027-01-14 and 2027-02-11.** Result: to do.

## 2026-12-31: Google Play texts and App Store promotional text

### Live now

| Where | What | Why |
|---|---|---|
| Google Play, 31 locales | Short and full description | The old text promised game-by-game scores, a wrong duration range and "data stays on your device". The new text says what the app does today |
| App Store, 26 locales | Promotional text | It spoke only of iCloud sync. The new text says what the app is for, and that Pro is one payment |

- **Control:** fr-FR and fr-CA have no change on both stores.
- Not changed: app name, subtitle, keywords, Google Play title, all images.
- Read back from both stores after the change: all fields are equal to the files.
- The old text and the commands to restore it are in `baseline-2026-12-31/`.

**Baseline** (Android installs, November 15 to December 24, PostHog): 439 in total, FR 34. Google Play ranks: US table tennis 6,
tracker 7, training 4, log 1, scoreboard 19; GB 11, 10, 4, 1, 20; DE 7, 1, 2, 1, 25; IN 6, 7, 3, 1, none.

**Check on 2027-01-14.** Result: to do.

### Prepared, not live

`next-release/`: subtitle and keywords for 10 locales, descriptions for all, promotional text, Google Play texts, and new
screenshots. They describe Live Score and must wait for the release.

### Left undone

- The live images stay. Better ones need the match results in the list and Live Score, which are not in the stores.
- No product page test and no price change.
