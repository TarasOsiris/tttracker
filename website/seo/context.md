# SEO context

Site: https://ttapp.smashyapps.com/
Product: Ping Pong & Table Tennis Log â Training journal & match stats
Buyer: Table tennis players keeping a training diary and match log.
Conversion: App download (intended action; attribution not verified)
Ship mode: validate, commit and push the current tracked branch, per owner instruction.
Baseline: 2026-11-23; source commit before this run: 62ffdddd2ce93325e67fea4bbef7501a99a7add6.

## Verified sources

- Homepage title/description: https://ttapp.smashyapps.com/ (fetched 2026-11-23); raw observations in reports/2026-11-23-crawl.json.
- Description observed: Free table tennis training journal for iPhone and Android. Log sessions in seconds, record matches and opponents, and see your progress with heatmaps andâ¦
- Implementation and product facts: app/content/site.ts; app/content/drills.ts; app/equipment; ../TableTennisTracker.
- Pricing source to recheck before any price claim: https://ttapp.smashyapps.com/pricing (only if a pricing route exists). No price is inferred from a download button, structured-data offer, or another platform.
- Framework and checks: package.json and build scripts in this repository; Ktor/Gradle for the ranking bot.
- Route/canonical/sitemap discovery: live sitemap.xml, robots.txt, and crawl report.

## Competitors

Candidate set: https://trainoro.com,https://spinsight.com. Sources: existing comparison pages where present and search discovery on 2026-11-23. A snapshot is evidence of sitemap content, not of search rankings. Validate competitor positioning before writing comparisons.

## Measurement limits

Search Console is connected (since 2026-11-29) through a service account with full access to the property `sc-domain:ttapp.smashyapps.com`. Use the `gsc` CLI at ~/.local/bin/gsc (`gsc --help`): `gsc query` for clicks, impressions, CTR and positions, `gsc inspect` / `gsc inspect-sitemap` for URL Inspection (index status, canonical, rich results), `gsc sitemaps` for sitemap errors. URL Inspection has a daily quota per property, so inspect samples rather than the whole sitemap repeatedly. Analytics conversion reports and keyword metrics (volume, difficulty) are still not connected: signups and conversions are unknown. AI assistants/AI SEO Tracker are not connected: no AI-answer measurements were performed. Crawl response times are a single observation, not Core Web Vitals.
