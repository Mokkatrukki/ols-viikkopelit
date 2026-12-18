# talviliiga: waiting for a judgement

28 findings and 0 suspicions that only a small model has looked at. For each one look at the source, and at the
running application when it is about use. Then write down what you found:

```sh
node ~/paja/tutkija/src/run.ts <this project> --judge M12 true medium "<what you looked at and what it showed>"
```

- `true`: it is so, and worth a change. `false`: it is not so, or it has no effect. `intended`: a document, a comment or the owner has decided it; name the place. `unsure`: only the owner or a user can tell.
- The severity is yours. high: wrong data, a way in, or a person does not get what they came for. medium: it disturbs often, or will break. low: the rest.
- The same fault twice: judge the better one, and the other `false` with "the same as M12".
- The whole finding with its steps is in `findings.md`. Do not trust a proposal before you have thought it through.

## Findings

### M6. Dockerfile comment names data/games.json, but the app stores data/tervarit.json and data/ols.json

docs, docs; Dockerfile:12, src/app.ts:105, src/app.ts:107

The comment says games.json, a file the code never reads or writes; the cached data is data/tervarit.json and data/ols.json.

### M8. pdfjs-dist 5.7.284 is inside the vulnerable range of GHSA-hq66-cqwq-w95j (high: arbitrary JavaScript execution on malicious PDF) while the app parses third-party PDFs

library, security; package.json:14, src/ols.ts:365

Installed 5.7.284 sits inside >=5.6.83 <6.2.108; the declared range ^5.4.394 cannot be fixed by `bun audit fix` (the fix is in a major version), so the vulnerable version stays installed.

### M14. pdfjs-dist caret range ^5.4.394 admits any 5.x release, so a fresh install without the lockfile silently pulls vulnerable versions

library, libraries; package.json:14, bun.lock:53, Dockerfile:6

The caret range allows any 5.x minor/patch; without the lockfile the resolved version changes on its own and currently lands inside the vulnerable range. With the committed lockfile (used by the Dockerfile) the build is pinned, so this only affects lockfile-less installs.

### M20. Favourites beyond the first 10 are silently invisible and cannot be removed through the UI

bug, part; public/js/favs.js:30, src/app.ts:601, public/js/favs.js:31-47

Names 11+ never appear in the box, yet stay in localStorage; the × button exists only on rendered rows, so the user has no way to see or remove them short of clearing localStorage manually.

### M19. Favourites box stays completely blank when /api/favorites fails; the final .catch swallows the error

bug, part; public/js/favs.js:31, public/js/favs.js:53, views/index.ejs:119

The catch handler is empty, so the favourites area silently renders as an empty div; the user sees nothing and gets no feedback that loading failed.

### M5. README claims skipped duplicate schedule blocks are listed on /admin, but the parser never records a warning for them

docs, docs; README.md:18, src/parser.ts:261, src/parser.ts:231

Duplicate copies of a day are silently dropped: no warning is created for them, so the README's claim that "skipped blocks with games are listed on /admin" is false for the duplicate case (true only for the out-of-season case, which is also one of the known issues about this code area).

### M28. A failed refresh shows a raw Node.js error instead of a human-readable message

confusing, walk; src/app.ts:209, src/fetcher.ts:19, views/admin.ejs:110

Virhe: TypeError: getaddrinfo EAI_AGAIN docs.google.com · Virhe: TypeError: getaddrinfo EAI_AGAIN ols.fi

### M32. The fetch error is shown as raw developer jargon instead of a human explanation

confusing, walk; src/app.ts:209, src/app.ts:595, views/admin.ejs:110

Virhe: TypeError: getaddrinfo EAI_AGAIN docs.google.com · Virhe: TypeError: getaddrinfo EAI_AGAIN ols.fi

### M34. Refresh errors are shown as raw internal exception text (TypeError: getaddrinfo EAI_AGAIN ...) which a volunteer admin may not parse easily.

confusing, walk; src/app.ts:209, src/app.ts:595-597, views/admin.ejs:108-112

Virhe: TypeError: getaddrinfo EAI_AGAIN docs.google.com · Virhe: TypeError: getaddrinfo EAI_AGAIN ols.fi

### M4. stats.json is never pruned, so the file the /admin chart reads grows without bound while the chart only ever reads 30 days

structure, part; src/app.ts:241, src/app.ts:231, src/app.ts:536

stats.json accumulates every day since first boot indefinitely; data/stats.json in this copy shows the shape ({"dailyVisits":{"2026-12-16":7},"dailyUnique":{"2026-12-16":["1d32ee43-..."]}}) with no trimming logic in the code that writes it.

### M11. shortDate is injected into every rendered template but no template uses it

structure, structure; src/app.ts:30, src/app.ts:388, views/index.ejs:1

shortDate ("14.11.") is dead code kept alive by being passed to every render call; it misleads readers into thinking some page shows a year-less date.

### M13. The "team name minus base-team prefix" suffix is computed by the same expression in three places (twice in app.ts, once inside a template)

structure, structure; src/app.ts:463, src/app.ts:474, views/index.ejs:128

Three copies of the same slicing rule; if the grouping ever produces a prefix that is not a literal string prefix of the subteam name (e.g. different whitespace or a merged prefix), the dropdown, the team page breadcrumb and the portal card would disagree.

### M38. Etusivun 'Omat joukkueet' -kortissa OLS Hollanti 20 lukee 'Ei pelejä seuraavana turnauspäivänä', vaikka joukkueen sivulla on pelejä la 19.12.2026.

bug, walk; src/app.ts:485, src/app.ts:470, src/app.ts:65

Kortti sanoi, että joukkueella ei ole pelejä seuraavana turnauspäivänä, vaikka joukkuesivu listasi kolme peliä samana lauantaina.

### M16. /api/favorites matches base-team names by exact case-sensitive string, so an existing base team written with different case returns found:false while single teams match case-insensitively

bug, part; src/app.ts:486, src/app.ts:498

Base-team favourites only match by exact === string; any case difference or old spelling silently becomes found:false, while single-team favourites tolerate the same differences.

### M22. favoriteSummary infers "published" from whether the team has games instead of the day's gamesPublished flag, so a team registered for a published day with no games shows "Otteluohjelma julkaistaan myöhemmin" in the favou...

bug, followup; src/app.ts:506, src/app.ts:495, src/app.ts:334

published is derived from games.length (src/app.ts:495, 506), so "team has no games on a published day" is rendered as "Otteluohjelma julkaistaan myöhemmin" — a factually wrong message that contradicts the team page for the same team and day.

### M23. Visitor IP addresses are written to the server log on every request and are not needed by anything in the application

security, privacy; src/app.ts:592, src/app.ts:593

Every request (except /health, /images/, /css/, /js/, /favicon.ico) writes the client's IP address plus method and path to stdout, where the deployment platform keeps it indefinitely with no retention limit.

### M3. /admin and /api/refresh are unauthenticated, and /api/refresh accepts GET so any third-party page can trigger the full fetch pipeline

security, part; src/app.ts:595, src/app.ts:599, views/admin.ejs:41

Both routes are fully public. GET /admin returns the whole dashboard including visitor counts and internal parser warnings, and GET /api/refresh runs a complete re-fetch of both sources (2.3–3.3 s of measured work each time, unbounded in rate). The "Hae nyt" button in views/admin.ejs:41 uses POST only, so the GET acceptance in the router is not needed by the UI at all.

### M15. A malformed hb_sid cookie (invalid percent-encoding) makes decodeURIComponent throw, so every HTML page returns 500

bug, part; src/app.ts:608, src/app.ts:627

The URIError escapes the route handling and the client receives HTTP 500 for every HTML page instead of the schedule.

### M7. Invalid percent-encoding in /team/ or /base-team/ paths throws URIError and returns 500 instead of the 404 team-not-found page

bug, security; src/app.ts:616, src/app.ts:617, src/app.ts:608

decodeURIComponent throws URIError inside the fetch handler; the server's error() handler returns a bare 500 "Internal Server Error" and logs "Unhandled server error" (observed: GET /team/%E0%A4%A → 500).

### M17. pickPdfs bypasses the season-day filter entirely when the page parse yields zero game days, letting last season's PDFs be parsed and served

bug, part; src/ols.ts:161, src/ols.ts:359, src/app.ts:197

With empty page.days the season filter is skipped: last season's linked PDFs and any Talviliiga PDFs in the previous/current/next month uploads directories are kept, parsed and served, overwriting good saved data. The app-level guard only covers empty series, not empty days.

### M21. OLS PDF team names that carry a birth year never match registrations written without one: registered teams (KKP Sininen, FC Kiimu/KiimU Leopardit) get false "not registered" warnings on /admin and their games end up unde...

bug, followup; src/ols.ts:202, src/ols.ts:206, src/ols.ts:219

Both dates warn that these registered teams were not found among the registered teams, and parents looking up the registered name "KKP Sininen" see a team with no games at all because every game is filed under "KKP 2019 Sininen".

### M2. OLS PDF team matching: a team whose name carries no birth year cannot fall back to the global matcher when the game's age group is set by the opponent's name, producing false "not registered" warnings for teams that are ...

bug, part; src/ols.ts:323, src/ols.ts:326, data/ols.json:3363

The 2026-12-05 warning lists 15 unmatched teams including "KKP T9", which is registered; the maintainer sees a false data-health alarm on /admin, and any year-less PDF short name that differs from the registered name would keep the short form in the published games.

### M12. OlsPage.hours is parsed from the OLS page and covered by a test, but nothing in the application ever uses it

structure, structure; src/ols.ts:58, src/ols.ts:75, src/ols.test.ts:12

The game-day opening hours ("9.00–19.00") are extracted with a regex and locked in by a test, but no page, JSON output or log ever shows them — the test passes while the product never uses the value.

### M9. parser.ts detects schedule blocks and games twice: parseScheduleSheet and staleWarnings implement the same detection with different rules

structure, structure; src/parser.ts:217, src/parser.ts:307, src/parser.ts:309

Two implementations that can already disagree: staleWarnings counts time/team patterns anywhere in the row (including the series tables on the right that parseScheduleSheet never parses), and it reports the date row (row0 + 1) while parseScheduleSheet reports the block start (block.startRow + 1) for the same skip. Any change to how games are recognised must be made twice or the /admin warnings drift from the games ac...

### M1. Duplicate-date schedule blocks are dropped silently; no warning is recorded even though the code comment claims the reason was reported

bug, part; src/parser.ts:260, src/parser.ts:231, src/parser.ts:309

The duplicate block's games are discarded with no warning in data.warnings. If the later copy differs from the first (e.g. a corrected field or time re-pasted below), the users keep seeing the first copy's schedule and the admin dashboard shows nothing wrong. The comment "reason already reported when the block was opened" is false: for stale blocks the reason comes from a separate pass, and for duplicates no reason i...

### M33. OLS PDF sources don't show when they were last refreshed, only how many games were parsed

idea, walk; views/admin.ejs:61, src/ols.ts:17, src/ols.ts:362

The PDFs (Talviliiga211126a.pdf, Talviliiga051226b.pdf) are listed with game counts only

### M26. Dropdown team names do not match the team names used in the schedule ('Tervarit 20 - Punainen' vs 'P7 (2020) EP'), so a parent who knows only their child's team name cannot tell which option is theirs.

confusing, walk; views/index.ejs:127, views/index.ejs:129, src/app.ts:65

The selector lists club-level names like 'Tervarit 20 - Musta/Punainen/Valkoinen' that appear nowhere else on the page.

### M39. Joukkueen näytetty nimi ('Tervarit 20 - Punainen') ja sivun/osoitteen nimi ('Tervarit 20 Punainen') eivät täsmää, joten näytetyllä nimellä haettu sivu báo 'ei löytynyt'.

confusing, walk; views/index.ejs:129, views/index.ejs:252, src/app.ts:438

Useat eri muodoissa kirjoitetut nimet (viivalla, ilman, eri tavyillä) tuottivat 'Joukkuetta ... ei löytynyt' -virheen; onnistuin vain arvaamalla ilmielävän sisäisen nimen.

## Suspicions

None.
