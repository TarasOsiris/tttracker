# TT Tracker website

Landing page and free training-plan pages for the TT Tracker app. React Router 7 (framework mode, prerendered static HTML), Tailwind CSS 4 and shadcn/ui.

- `npm run dev` — dev server
- `npm run build` — prerenders every route into `build/client`
- `npm run typecheck` / `npm run lint`
- `npm run preview` — serve the static build
- `npm test` — checks the calculations of the free tools
- `scripts/og-images.sh` — after a build, re-renders the per-language share cards in `public/og/` from the home hero

Copy lives in `app/content/` (`site.ts`, `drills.ts`, `changelog.ts`). Adding a drill there adds its page to the prerender list and `sitemap.xml` automatically. `/support` is localized; `/changelog` is English only and lists user-visible changes per app release, dated by the version bump.

The header shows the `library` navigation group (Equipment, Player profiles, Blog in `site.ts`) as direct links. The home page shows the top pro setups and the newest posts directly after the hero (`components/site/discover.tsx`).

## Blog

Posts live in `app/content/blog-posts.ts`, written in English. A translation goes in its language's list under the same slug; a language gets a post page, hreflang entry and sitemap entry only for posts really translated into it, and a blog index only when it has at least one (`blog.server.ts`). Other localized blog URLs 301 to the English page (nginx rule, and `serve.json` redirects written at build time). At build time the first mention of a player links to their `/players` profile when available, otherwise their `/equipment/pros` page, replacing a Wikipedia link to them.

## Small pictures

Cards and lists load small copies of the player, product and blog pictures. `scripts/small-images.sh` makes the missing copies in a `small/` folder next to the originals (`equipment-image.sh` runs it for its file). Commit the copies. The build fails if a player or product picture has no small copy; a blog card without one uses the full picture.

## Free tools

`/tools` and `/calendar` are English only. Code lives in `app/tools/`: `tools.ts` lists the tools, `engine/` holds the calculations without React (`npm test`), `widgets/` the interactive parts, `pages/` the pages with text, questions and sources. To add a tool, add it to `tools.ts`, write its page, add the page to `app/routes.ts` and give it a translated name in `discover.toolNames`.

- **State.** A tool saves its state in the browser. "Copy link" puts the state after `#`, which browsers do not send to a server. An inline script in `app/root.tsx` takes the state out of the address before analytics starts, and keeps it in the tab. It knows a state by its mark, `#s.`.
- **Embeds.** A tool with `embed` in `tools.ts` also has a page at `/embed/<slug>` for other sites: no menu, no cookies banner, no analytics, `noindex`. `nginx.conf` permits frames only there. The page sends its height to the parent, and the embed code sets the height of the frame.
- **Files.** `scripts/tool-files.mjs` makes the PDF score sheets (`public/tools/`) and the share images (`public/og/tools/`) from a build. Run it after a change to the sheets, a tool name or a tool hint.
- **Calendar.** `calendar.ts` holds the events, each with a source. When you change an event, set `calendarChecked` to the date of the check. People subscribe to `/calendar/table-tennis.ics`, so keep that address and the event ids. The list is a selection of main events, not a copy of the WTT database.

## Player profiles

Player profiles (`/players`, English only) covers the men's and women's singles top 10, and players who left the top 10. Each profile includes ranked form, a monthly singles history, filterable results and podium finishes, doubles partners, player comparisons, featured WTT footage, playing-style notes and linked practice plans.

`app/players/rankings.ts` owns the dated singles selection. `app/players/data/profiles.json` links each profile to its ITTF ID, monthly ranking source, previous weekly rank and available doubles individual rankings. Update both files together from the published ranking data. A player who leaves the top 10 stays in `rankings.ts`, below the top 10 and with the current rank: the profile and the head-to-head pages stay, and the head-to-head matrix shows only the current top 10. The build fails if a rank differs from the pro setups for the same publication date. The individual doubles ranks have their own date (`doublesRankingDate`). `men.ts` and `women.ts` hold sourced biographies and editorial analysis. `replays.ts` links official footage by event and player IDs.

Refresh match scores, entry ranks and medals with `python3 scripts/import-player-results.py /path/to/cache --download-through YYYY-MM-DD` from `website/`. The importer uses WTT’s public event archive, entry lists and medal tables. The Paris 2024 results book supplies dates for archived cards with empty start times. The generated ledger stores each match once and references participants by ITTF ID. The browser receives only the current player’s matches, related participants and the summaries needed for comparisons. The directory and profiles are prerendered and added to the sitemap.

`/players/head-to-head` is the top 10 matrix (`?tour=women` for the women). Each pair with a recorded meeting has a page at `/players/head-to-head/<id>-vs-<id>`, with the two ids in alphabetical order (`pairSlug` in `pairs.ts`). A pair with fewer than 3 meetings (`MIN_INDEXED`) has a page, but the page is `noindex` and is not in the sitemap. `react-router.config.ts` loads `pairs.server.ts`, so that file and its imports use relative paths only.

## Pricing and analytics

The home page's Pricing section and the FAQ describe TT Tracker Pro from the app's own Pro benefit strings; no price is shown, since it varies by store country. The home page's app schema adds the App Store rating (fetched at build time) once the listing has at least 5 ratings. Google Analytics runs in Consent Mode v2: denied by default in the EEA, the UK and Switzerland, with a banner for visitors in a European time zone and "Cookie settings" in the footer.

## Deploy

Production is the `Dockerfile` (static build served by nginx with `nginx.conf`: caching, gzip, security headers, redirects) behind Cloudflare. `nixpacks.toml` (`npx serve` with `public/serve.json`) mirrors the headers and redirects but isn't used in production. `404.html` is the prerendered `/404` page without its scripts, so it works without JavaScript.

## Localization

English is served at `/`, other languages at `/{code}` (`es`, `de`, `fr`, `pt`, `ja`, `zh`, `zh-tw`, `ko`, `it`, `uk`, `tr`, `id`, `hi`, `ar`): 15 of the 22 languages the apps ship. Czech, Dutch, Malay, Polish, Swedish, Thai and Vietnamese are in the apps and store listings but not on the site yet. All copy lives in `app/i18n/locales/{code}.ts`, typed by `app/i18n/types.ts`. Arabic renders right-to-left (`localeInfo[l].dir`), so layout uses logical classes (`ms-`, `ps-`, `start-`, `text-start`) and directional icons flip with `rtl:rotate-180`. Page titles and descriptions follow each store listing's name, subtitle and keywords (`TableTennisTracker/fastlane/metadata`). Translations are loaded only in build-time loaders (`messages.server.ts`), so each page ships just its own language. The build fails if a locale's drills drift from the English structure.

## Serve encyclopedia

`/serves`, `/motions`, `/spins`, `/rules`, `/quiz` and `/about` are the table tennis serve encyclopedia migrated from the former TT Serves site (same paths, so the old domain 301-redirects 1:1). Code lives in `app/serves/`: normalized data in `data/`, UI dictionaries and per-language data overlays in `i18n/`. `store.server.ts` applies a locale's overlay at build time and `routes/serves-layout.tsx` hands it to the pages through `ServesProvider`. The build fails if a serves dictionary is missing a key or a data overlay is missing a field English has.

## Equipment encyclopedia

`/equipment/...` (English only, like the blog): blade and rubber explorers, item and brand pages, a compare page, pro player setups, guides and a glossary. Code lives in `app/equipment/`: types in `models.ts`, one data file per brand in `data/brands/`, players in `data/players-*.ts`, guides and glossary in `data/guide*.ts`. `store.server.ts` hands each page only what it renders.

Images live in `public/equipment/`: product photos come from each maker's own product page (`photos/`, credited "© Brand" with the source page), brand logos from the brand's site or Wikimedia Commons (`brands/`), and player photos from freely licensed Wikimedia Commons or Openverse files, or otherwise the official World Table Tennis profile headshot (`players/`, credited to the author and licence, or "© World Table Tennis"). Add one with `scripts/equipment-image.sh <url> <path under public/>` (needs ffmpeg and cwebp). A product without a photo shows an illustration drawn from its specs (`illustrations.ts`, prerendered as `/equipment/img/{blades,rubbers}/<id>.svg`); deleting a photo file and its `photo` field falls back to it.

Accuracy rules, enforced by `validate.ts` at build time (a violation fails `npm run build`):
- Every item, player slot and guide cites sources; every fact cites one of its item's sources. Unknown values are `null` and show as "—".
- Manufacturer ratings are stored verbatim on the brand's own scale and never compared across brands.
- Sponge hardness keeps the scale the maker prints (`esn`, `japanese`, `chinese`, or `unstated`). Cross-brand filtering uses the approximate bands in `hardness.ts`, explained on the hardness guide; change both together.
- Links to equipment pages in prose must point at pages that exist.

Comparison articles (`/equipment/compare/<slug>`) cover two blades or two rubbers (`kind: "rubber"`), one file for each pair in `data/versus/`; `BRIEF.md` there tells you how to write one. The page adds the spec table, the pros who use each product and, for rubbers, a note that says whether the two hardness numbers are on the same scale. The articles are linked automatically from the compare page, the pages of both products and the setup pages of the pros who use them.

The title and description of a pro setup page come from the setup and the date of the last check (`pageTitle` and `pageDescription` in `PlayerDetail.tsx`), so they change with the data.

`/equipment/pro-match` compares the visitor's hand, grip, blade and rubber types with each tracked player. The answers live in the URL. The hub list of equipment changes shows only switches that agree with the current setup of the player, because sources sometimes disagree.

Pro setups are refreshed weekly by the `pro-setups-update` skill (`.claude/skills/pro-setups-update/SKILL.md`), run by a scheduled routine that pushes to `master`.
