# Agent 2 content schemas

Agent 1 owns templates, routing, and loaders. Agent 2 owns prose, translations, and verified sources.
Fill the JSON files below. Templates hide empty optional sections rather than inventing text.

All language maps use `en`, `ar`, `es`, `zh`.

## Mystery entries

Live source today: `data/mysteries.ts`. Overlay file for new fields: `data/content/mysteries-extra.json`.

Each mystery needs:

- `question`, `shortAnswer` (`answer` in the current TypeScript file)
- `known`, `open`
- `hypotheses` (leading hypotheses)
- `solve` (“how we might solve it”)
- `timeline`: `{ date, text }` milestones
- `visual.badge`: `Photograph` | `Data plot/map` | `Simulation` | `Artist's illustration`
- `credit`, `sources`, `relatedIds`, `status`: `debate` | `narrowing` | `longstanding`

Picture kinds already in the TypeScript file map as:

| Current `picture.kind` | Badge |
| --- | --- |
| `photo`, `enhanced` | Photograph |
| `map` | Data plot/map |
| `simulation` | Simulation |
| `illustration` | Artist's illustration |

## Mission cards — `data/content/missions.json`

Type: `MissionCard` in `data/content/types.ts`.

| Field | Contract |
| --- | --- |
| `agency` | Short agency name, kept as a Latin token (`NASA`, `ESA`) |
| `status` | `planned` \| `active` \| `completed` |
| `launchDate` | ISO date or `null` |
| `launchLabel` | Four-language label |
| `nextMilestoneDate` | ISO-8601 timestamp for live countdowns, or `null` |
| `nextMilestoneLabel` | Four-language label shown when the countdown is hidden |
| `keyTargets` | Four-language string lists |
| `officialUrl` | Source URL for the mission |
| `name`, `summary` | Four-language copy |

Leave `nextMilestoneDate` null when a day is not verified. The countdown tile then shows the label only.

## Sky events — `data/content/sky-events.json`

Type: `SkyEventEntry` in `data/content/types.ts`.

| Field | Contract |
| --- | --- |
| `slug` | Matches `/sky/[slug]` and the English calendar slug |
| `dateUtc` | ISO-8601 UTC instant |
| `eventType` | `eclipse` \| `meteors` \| `moon` \| `planet` \| `season` \| `other` |
| `title` | Four-language name |
| `bestViewingRegions` | Four-language viewing regions |
| `visibilityNote` | Four-language guide note |
| `safetyNote` | Required four-language note for solar eclipses; otherwise `null` |
| `sourceUrl` | Primary source |

Computed calendar events in `lib/sky/events.ts` still drive `/calendar`. This file is the Agent 2 overlay for `/sky`, including 2027 eclipse guides.

## Atlas — `data/content/atlas.json`

Optional extras. The `/atlas` list also reads reviewed reference pages in `data/reference`.

## Glossary — `data/content/glossary.json`

Type: `GlossaryTerm` in `data/content/types.ts`.

`term`, `definition`, `aliases` (matched for hover tooltips), `sources`.
The loader also appends reviewed `data/reference` titles and summaries, so a reference page can explain itself inline.
Tooltips open on the same page; they do not navigate away.

## Quizzes — `data/content/quizzes.json`

Type: `QuizPack` in `data/content/types.ts`.

Each pack lists exactly three existing question slugs from `data/questions.ts`.
Optional `mysterySlug` attaches the pack to that mystery page as an inline check.
Optional `playHref` names the matching play or lab route.
The instinct widget uses those questions’ own short answers as options.

## Timeline — `data/content/timeline.json`

Dated entries with a source URL. No unsourced history.

## Snapshots written by scripts (not Agent 2 prose)

- `public/data/today.json` from `scripts/fetch-today.mjs`
- `public/data/exoplanets.json` from `scripts/fetch-exoplanets.mjs`
