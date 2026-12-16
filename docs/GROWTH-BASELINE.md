# Search baseline and growth plan

Baseline of the live site, crawled on 16 December 2026 before the new version was published. Run the same
crawl after publishing to compare.

| Measure | Live site, 16 Dec 2026 | Target after publishing |
| --- | --- | --- |
| Pages that load | 317 | - |
| Pages sharing one identical title | 300 | 0 |
| Pages with a canonical address | 0 | all |
| Linked pages that don't exist (404) | 95 | 0 |
| Pages with exactly one main heading | 292 of 317 | all |
| Pages whose HTML said only "Verifying data…" | 21 | 0 |
| sitemap.xml | missing (404); robots.txt pointed to example.com | every page meant for search |
| Arabic addresses whose text is in English | 41 | 0: all 41 are translated |
| Site's own structured data | said its address was example.com | halfspeace.space |
| Hidden keyword list on every page | about 14 kB | removed |
| Full copy at halfspeace.pages.dev | open to search engines | marked noindex |
| Names used for the site | HalfSPACE, Space Explorer, halfspeace | HalfSPACE, with halfspeace as a declared alternative |

What this does and doesn't show: each of these holds a site back, and all are fixed in the new version, but only
Search Console can say which mattered most. The domain has a Google verification record in its DNS, so it was
probably added to Search Console before.

## Not measured yet: needs the owner's accounts

Organic clicks, impressions, search queries and indexed pages come from Google Search Console; visitors,
returning visitors and time on site from an analytics tool. Neither was available when this was written.
Record them here **before** publishing, or within the first days, so later numbers have something to be
compared with.

| Measure | Value | Date |
| --- | --- | --- |
| Clicks from Google, last 28 days | | |
| Impressions, last 28 days | | |
| Indexed pages | | |
| Visitors, last 30 days (Cloudflare) | | |

## Stages

1. **Foundations (built, not published):** titles and descriptions for every page, canonical addresses,
   English and Arabic versions linked to each other, a correct sitemap, thin and internal pages kept out of
   search, broken links fixed.
2. **Games and answers (built, not published):** a daily challenge in English and Arabic, Gravity Shot, a ride at light
   speed, the Moon on your birthday, your age and weight on other planets, and 32 questions answered in both languages with sources.
3. **Reasons to come back (built, not published):** Tonight's Sky, the astronomy calendar with 18 event pages,
   full Moon dates, and three calculators with their own pages.
4. **After two to four weeks of Search Console data:** expand the articles that already appear in searches on
   pages 1 to 3 of Google, starting with the most impressions. Add sources to each.
5. **Then:** eclipse and shower pages for later years, Arabic versions of Tonight's Sky and the calendar, and
   reminders for events (needs accounts).

## Keeping it right

- New page: add its title and description to `data/pageMeta.ts`, then run `node scripts/apply-page-metadata.mjs`.
- The calendar is worked out when the site is built, so rebuild at least twice a year. Eclipses are listed up
  to December 2028 in `lib/sky/events.ts`.
- Tests: `npm run test:journeys`, `npm run test:sky`, `npm run test:play`, `npm run test:os`, `npm run test:explorer`.
