# HalfSPACE: assessment, structure and roadmap

Written 16 December 2026. Three words are used strictly throughout:

- **Verified**: built, and seen working in a test or a browser.
- **Built**: in the code, not fully checked.
- **Proposed**: not started.

## 1. Where the platform stands

Nothing below is live yet. halfspeace.space still shows the version from about nine months ago.

### Working (verified)

| Part | State |
| --- | --- |
| 3D universe explorer | Earth to the observable universe, from real catalogues. 20 automated tests. |
| Earth and Moon journey | The first complete guided journey, in English and Arabic. 10 tests. |
| Tonight's Sky, calendar, full Moons | Computed for any listed city. 9 tests against published dates. |
| Games | Daily puzzle, Gravity Shot, light-speed ride. |
| Tools | Orbit, redshift, time dilation, age, weight, birthday Moon. |
| Questions | 32, in both languages, with sources. |
| Search basics | Own title, description and address per page; sitemap; language links. |

### Weak, and honest about it

| Problem | Why it matters |
| --- | --- |
| **None of the 61 main topic pages shows a source.** | The plan makes scientific trust part of the product. Wrong statements were found on about 20 of them; more are likely. |
| **One stock photo is used 143 times**, under captions such as "Pulsars". | A wrong picture teaches something wrong. |
| Topic pages are text with nothing to do. | They are the pages people will find from search, and they lead nowhere. |
| About 50 older pages overlap or are unfinished (several "labs", "experiences" and "journeys"). | Visitors meet three versions of the same idea. They are hidden from search, not yet merged. |
| Progress is kept by about 40 separate pieces of code. | Saved discoveries can't follow a visitor from one part to another. |
| No measurement. | Search Console and visitor numbers have not been recorded, so growth can't be shown. |
| Invented news was shown as real on `/live`, `/missions`, `/today` and most `/space` pages. | Replaced on 16 December 2026 with sourced entries and computed sky events. The entries in `lib/liveUniverse.ts` need checking every month or two. |
| About 100 encyclopedia articles and 120 “weird” facts have not been checked against sources. | The articles are kept out of search until they are. |
| Next.js 14 is an old major version. | Plan the upgrade after launch. |

## 2. The shared structure

Everything new should be made of the same five parts, so that each can be used from the others.

| Part | What it is | Where it lives |
| --- | --- | --- |
| **Object** | A planet, moon, star, galaxy or mission, with its data and source | `lib/explorer/catalog.ts` today; to become the single list (proposed) |
| **Activity** | Something to control, with an understandable result | Pure calculation in `lib/`, with tests; its screen in `components/` |
| **Journey** | A question, then steps: guess, try, see why, design, share | `data/journeys/` (verified) |
| **Question** | A short answer, the explanation and sources | `data/questions.ts` (verified) |
| **Source** | Named and linked wherever a fact or number is shown | With each journey step and question; missing on topic pages |

A journey step gives the idea, the explanation, and the equations with their limits. The visitor picks the depth once,
and it is remembered. That is the Discover, Explore, Understand, Investigate ladder from the vision.

Rules for every activity: it says what is simplified; its numbers are tested against an exact solution or a published
value; it works by keyboard and by touch; its text is readable without the graphics; it exists in English and Arabic.

**Adding a journey** takes one data file and, if it needs something new to do, one activity. Pages, progress, sitemap,
language versions and links follow. See `data/journeys/types.ts`.

## 3. Roadmap

Each stage is finished when its criteria are met, not on a date.

### Stage A: go live (next)

Depends on: the build slot.

- The complete build passes; every page loads; no broken links; start-up crash confirmed gone.
- Graph Studio checked inside HalfSpace OS in normal Chrome.
- Test link checked on a phone, then published.
- Baseline recorded in `GROWTH-BASELINE.md`.

### Stage B: three journeys that show the whole idea

1. **Land on the Moon.** Verified.
2. **Understanding orbits.** Proposed. Reuses the orbit calculator and Gravity Shot. Done when a visitor can throw a
   ball into orbit, change an orbit, predict the result, and share it.
3. **Our place in the universe.** Proposed. Reuses the 3D explorer and the light-speed ride. Done when a visitor can go
   from the Solar System to the galaxy and say how the distances compare.

### Stage C: trust

Depends on: nothing; can run beside B.

- Every topic page has sources and a date checked. Start with the 20 most visited, then the rest.
- Every repeated or wrong picture replaced with a correct, credited one from NASA or ESA.
- Each topic page gets one thing to do and a way into a journey.

### Stage D: one memory

- One store for progress, saved discoveries and creations, replacing the separate ones.
- A "Your discoveries" page. No account needed.

### Stage E: make things

Depends on: D, for saving.

- **Planet and star system builder**, with its model limits stated. Done when a system can be built, run, saved and
  opened by someone else from a link.
- **Mission planner**, reusing the orbit and landing calculations.

### Stage F: learn together

- Teacher notes and a printable sheet for each journey.
- Expeditions: several journeys joined by one theme.
- Challenges tied to events in the calendar.

### Stage G: final stage, as agreed

- AI guide that answers only from reviewed pages, and names them.
- Accounts, so that saved work follows a visitor between devices. Never required to explore.

Merging or retiring the 50 overlapping pages happens along the way: each one goes when something better covers it.

## 4. What will show that it works

From a recorded baseline, not from hope:

- Visits from search, and pages that appear in results.
- Share of visitors who come back within 7 and 28 days.
- Share who finish a journey they start, and the step where others leave.
- How often results and creations are shared and opened.

The last two need privacy-friendly event counting, which is **proposed** and needs the owner's choice of service.

Being the most visited space education site in the world is the ambition. The honest first milestone is smaller: to be
found at all for a few hundred real questions, and to see visitors return.

## Record: 23 December 2026

The owner widened the brief: rebuild HalfSPACE into a full exploration platform, one writer in this folder
(the redesign session handed its uncommitted work over and stopped). The live site stays untouched until the owner says so.

**Safety.** All uncommitted work as of this date is saved at git ref `refs/backup/working-2026-12-23`.
It is on no branch. To get a file back: `git checkout refs/backup/working-2026-12-23 -- <path>`.

**Built and seen working in a browser, with tests**

| Part | State |
| --- | --- |
| Mysteries | 24, up from 18: black hole information, slow radio pulses, Tabby's Star, comet 3I/ATLAS, age of Saturn's rings, Earth's water. Four languages, each with hypotheses, timeline and sources. |
| Starlight detective (`/play/spectrum`) | Match spectral lines to elements, then measure a galaxy's redshift and distance. English and Arabic. |
| A day on another world (`/day-on-another-world`) | Eight worlds, Sun drawn to relative size, day length, gravity. Four languages. Numbers come from `lib/science/worlds.ts`. |
| Translation audit | `npm run audit:translations`. Counts pages, not the text inside them. |

**Measured: pages present per language** (230 English pages): Arabic 60%, Spanish 53.5%, Chinese 53.5%.
The largest gap is the 59 older `/space/*` pages, then the games (11 missing in Spanish and Chinese) and tools (7).

**Known and not done**

- The six new mysteries reuse pictures already in the project, with captions that say what is really shown. Fitting pictures need downloading from NASA and ESA.
- The games' page frame (`ExperienceFrame`) takes English and Arabic only. Spanish and Chinese games need it widened first.
- `lib/science/worlds.ts` is the start of one table of values for every page. The planet pages still carry their own copies.
- A dev server started from another folder serves pages with no Tailwind styles. Start it from the project folder.

**Next, in order of value**

1. Homepage and visual identity (brief P2).
2. Make the 3D explorer the way into every object page (P3, P4).
3. Games and tools in Spanish and Chinese (P7).
4. More signature pieces: What If, the journey of a photon, the universe in other wavelengths.

## Record: 23 December 2026, evening

**Homepage and identity.** The first screen is now the real sky over the visitor's city: the Yale Bright
Star Catalogue placed with `lib/sky/astro.ts`, the Moon and planets computed for the minute, the horizon
drawn as one warm line with the hidden half below it. Drag or use the buttons to turn. The city comes from
the time zone, or from the one chosen on the sky pages; nothing is asked for. Code: `components/home/HorizonHero.tsx`,
`lib/sky/horizonView.ts`, tests in `tests/horizon.test.ts`.

Identity: Fraunces for headlines (`font-display`), IBM Plex Sans Arabic for Arabic, a warm starlight accent
(`text-starlight`). The fonts are loaded without adjusted local fallbacks, because those (Arial, Times New
Roman) hold Arabic letters and were being used for Arabic text ahead of the Arabic typeface.

**What if? (`/what-if`, four languages).** Move Earth, move the Moon, squeeze things into black holes.
Every number is calculated in `lib/science/whatIf.ts` and checked in `tests/what-if.test.ts` against
known values (Mars and Jupiter years, the Roche limit, the Sun's 2.95 km Schwarzschild radius).

**Publishing.** The site is the Cloudflare Pages project `halfspeace`, uploaded directly (no Git link),
production branch `halfspeace`. Build with `npm run build:cloudflare` through the heavy-job lock, then
`wrangler pages deploy dist-cloudflare --project-name halfspeace --branch halfspeace`. Every earlier
deployment stays listed in the Cloudflare dashboard and can be rolled back to.

**Still open**

- City names on the homepage are English outside Arabic (`cityName` knows two languages).
- `SkyWindow` on the Arabic homepage shows compass directions in English.
- The 3D explorer as the way into object pages; games in Spanish and Chinese; pictures for the six new mysteries.
