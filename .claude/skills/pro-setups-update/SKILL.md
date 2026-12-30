---
name: pro-setups-update
description: Weekly refresh of the pro player rankings and equipment setups on the website's equipment encyclopedia, with sources, then push to master. Used by the scheduled pro-setups routine.
---

Run from `website/`. Player data is in `app/equipment/data/players-men.ts`, `players-women.ts` and `players-notable.ts` (types in `app/equipment/models.ts`); the catalog is one
file per brand in `app/equipment/data/brands/`. `npm run build` runs `app/equipment/validate.ts`, which fails on a slot
without a source, an unknown catalog id or a bad date. Use today's date for every `accessed`, `asOf` and `lastVerified`
you write.

## The rule: never mislead
A wrong setup is worse than an old one. Change data only on evidence you read in this session. If sources disagree or
you're unsure, keep the current value and say so in the commit body. Never remove data without a source showing it's wrong.

## 1. Rankings
- Fetch the current ITTF/WTT senior world ranking. worldtabletennis.com/rankings renders its table with JavaScript, so a
  plain fetch shows nothing: load the page's JS bundle, find the ranking API request it makes (and the public API key it
  sends), and call that API directly. If that fails, use ittf.com or a reliable mirror and say which in the source label. Track the top 25 men's singles and top 25 women's singles.
- Update each tracked player's `ranking` ({ position, date: the ranking's publication date, source }).
- A new player in the top 25: add them (step 2 for their setup). A player who left the top 25: set `ranking: null`
  (they move to "Other notable players"); never delete a player, so their page URL keeps working.

- Then update the player profiles from the same list, so that the ranks agree on all pages:
  - `app/players/rankings.ts`: `date`, `week`, `checked`, `sources`, and the rank and points of each listed player: the whole
    top 10 in ranking order, then the profiled players below it.
  - `app/players/data/profiles.json`: `previousRank`, and the `monthly` entry of the current month (keep the last 12 months).
    Update `doubles` and `doublesRankingDate` only from a published individual doubles list.
  - A player who leaves the top 10 stays in the list, below the top 10. Never delete a profile: its page and its head-to-head pages must keep working.
  - A new top 10 player needs a profile in `men.ts` or `women.ts` with sources, and an entry in `profiles.json`.
    Then run the import (see "Player profiles" in `README.md`). If you
    cannot do this in the session, do not change `rankings.ts` or `profiles.json`, and say so in the commit body.

## 2. Setups
For each player, search for equipment news since their slot `asOf` dates: sponsor announcements and sponsor team pages
(Butterfly, DHS, Stiga, Xiom, Nittaku, Tibhar, Andro, Victas, Joola...), the player's own posts, interviews, and
reputable equipment coverage. Match photos alone are not enough to change a slot (at most `unverified`).
- Change a slot only with a source newer than its current `asOf`. Append the switch to `history`
  ({ date, precision, slot, from, fromItemId, to, toItemId, confidence, note, source }; see `SetupChange` in models.ts).
  The player page shows it as a dated timeline with product pictures, so: `precision` "month"/"year" when the source
  doesn't give the day (date then `YYYY-MM-01`/`YYYY-01-01`), catalog ids only for the exact retail item, and a short
  `note` with the context ("Switched sponsor from X to Y"). Then set the new slot's `source`, `asOf` and `confidence`:
  - `confirmed`: the player, their sponsor/federation, or an official WTT/ITTF source states it.
  - `reported`: a reputable equipment site, interview or news outlet reports it.
  - `unverified`: only seen in photos/footage. Use sparingly.
  - If no source names the item, start `name` with "Not publicly" (for example "Not publicly confirmed"). The website
    then shows no confidence mark for that slot.
- Non-retail gear (national/provincial rubbers, custom or relabelled blades, special editions not on sale) goes in
  `variant`, with `itemId` pointing at the closest retail catalog item only if the source names that product; else `itemId: null`.
- Re-checking a slot with no change: update `lastVerified` on the player only. Don't bump `asOf` unless a new source confirms it.

## 2b. One new player page each week
People search for "<player> equipment", so each run adds one or two well-known players who have no page to `players-notable.ts`.
- Choose players that people search for: world and Olympic medalists, national number ones, players in the news. Candidates:
  Chen Meng (sources disagree in December 2026: check again), Liu Shiwen, Xu Xin, Zhang Jike, Jun Mizutani, Mattias Falck, Kanak Jha,
  Lily Zhang, Sharath Kamal, Hend Zaza, Dina Meshref, Marcos Freitas, Kristian Karlsson.
- All rules of step 2 apply. A page needs at least one slot with a real source. If no source names an item, write "Not publicly
  confirmed". If you find nothing solid, add nobody.

## 3. New catalog items
If a pro switches to a retail blade or rubber that isn't in the catalog, add it to the brand's file under
`app/equipment/data/brands/` following the doc comments in `models.ts`: values only from the maker's own page (retailers
only for gaps), unknown fields `null`, ratings verbatim with the brand's labels, hardness with the scale the maker uses
(`unstated` if unclear), `sources` and `lastVerified`. Don't add products from memory.

## 4. Photos
New players: add a photo with `scripts/equipment-image.sh "<image-url>" equipment/players/<id>.webp 600`, preferring a
freely licensed one (Wikimedia Commons or Openverse; CC BY / CC BY-SA / CC0 / PD only, clearly the player; `sourceUrl` the
file page, `credit` "<Author>, <licence>"), and otherwise the official headshot from the player's World Table Tennis
profile (`sourceUrl` the profile page, `credit` "© World Table Tennis"). Look at the image before using it. New catalog items may
get a `photo` from the maker's own product page the same way (`equipment/photos/<blades|rubbers>/<id>.webp`, credit
"© <Brand>"); without one the site shows a spec-drawn illustration. The script also makes the small copy in the `small/`
folder that cards load; commit both files. If the script's tools (ffmpeg, cwebp) aren't
installed, skip photos rather than installing system packages.

## 5. Verify and publish
- `npm run typecheck && npm run lint && npm run build`. Fix any validation error properly (never by deleting a source).
- Skip the commit if nothing changed.
- Commit "Weekly pro setups update (YYYY-MM-DD)". In the body, list each changed player and slot (old → new) with its
  source URL, ranking changes in one line, and anything left unchanged because sources conflicted.
- Push straight to `master`: `git fetch origin master && git rebase origin/master && git push origin HEAD:master`.
  Do not open a PR.
