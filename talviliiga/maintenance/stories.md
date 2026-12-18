# talviliiga: user stories

Written by tutkija, a maintainer that runs on a language model. It reads the code and uses a running copy; it never changes
code. Made from `knowledge.json`: do not edit by hand. Last run 2026-12-17 16:19 UTC at commit 7415e390, model qwen4.

A model acted as each person: it planned the errand before it saw a page, did it in a browser at phone size, said what it
had reached, and only then heard what the story promises. The steps were written down by code. How it felt is the view of a
model, not of a real user. To correct, add or remove stories edit `stories.json`.

| story | role | wants | known from | reached | like the story | ease | steps planned / done | findings |
|---|---|---|---|---|---|---|---|---|
| U1 | Parent | I want to check when my child's team plays next and on which field, so that I know what time to leave home and where to go at the hall. | a document | partly | partly | 2/5 | 5 / 20 | M26 |
| U2 | Parent | I want to see where our field is at the arena before the game, so that we don't wander around the hall looking for the right pitch. | the code | partly | partly | 2/5 | 4 / 16 |  |
| U3 | Parent | I want my family's teams to be right there when I open the page, so that I don't have to search for the team name every time. | the code | yes | yes | 3/5 | 4 / 34 | M38, M39 |
| U4 | Parent | I want to see when the whole next tournament round takes place at our arena, so that I can plan which weekend we go to the hall. | a document | yes | yes | 4/5 | 4 / 2 |  |
| U5 | Parent | I want to know which team runs the kiosk at the next tournament day, so that we can support them or buy something. | the code | not tried |  |  |  |  |
| U6 | Parent | I want to drop a team from my front page, for example when my younger child's team season is over. | the code | not tried |  |  |  |  |
| U7 | Parent | I want to look back at how a past tournament day went, so that I can see the earlier games of the season. | the code | not tried |  |  |  |  |
| U8 | Parent | I want to know whether next week's tournament schedule is out yet, so that I don't keep checking the page for games that aren't published. | the code | not tried |  |  |  |  |
| U9 | Parent | I want to reach my team's schedule even when someone shared a wrong or outdated link, so that I still end up with the right page. | the code | not tried |  |  |  |  |
| U10 | Coach / team leader | I want one page that tells me when all our age groups play on the next tournament day, so that I know when to be at the hall and when the day is finally over. | the code | not tried |  |  |  |  |
| U11 | Coach / team leader | I want to keep the whole base team on my front page, not just one age group, so that I see our club's day at a glance each time I open the site. | the code | not tried |  |  |  |  |
| U12 | Site owner / admin | I want to check that the schedule shown to parents is actually current, so that I know parents aren't looking at stale information. | a document | yes | yes | 4/5 | 5 / 2 | M28 |
| U13 | Site owner / admin | I want to pull in the newest schedule right away, for example the morning a new round of games is published, instead of waiting for the automatic refresh. | a document | partly | yes | 5/5 | 4 / 2 | M32 |
| U14 | Site owner / admin | I want to see when the parsers had trouble with the source data, so that I can fix the sheet or the scraper before parents see wrong schedules. | a document | yes | yes | 5/5 | 4 / 0 | M33 |
| U15 | Site owner / admin | I want to see whether the tool is actually being used, especially on tournament days, so that I know it earns its keep. | the code | not tried |  |  |  |  |
| U16 | Site owner / admin | I want to know when a refresh goes wrong, so that I don't mistake a failing source for unchanged data. | a document | yes | yes | 5/5 | 5 / 1 | M34 |

## Walks

### U1. I want to check when my child's team plays next and on which field, so that I know what time to leave home and where to go at the hall.

Parent, 2026-12-17, 7415e390; 20 steps on 8 pages, went back 1 times, wrote an address 11 times, 3 did not work

- The story promises: The parent picks their team from the search/dropdown and sees the next tournament day's game cards: time, opponent, location, field, game duration, and break lengths between games. (a document: README.md:3, views/index.ejs:120, views/index.ejs:169, src/app.ts:436)
- Got: From the front page: my child's team group (Tervarit 4v4, incl. P7 (2020) EP) has its next tournament day la 19.12.2026 at Kurikkahaantien halli (Kioski: Ajax), otteluohjelma published (20 peliä). But I could not get the actual match time, opponent, field number, or where the field is: the team selector dropdown lists teams but the options cannot be selected (not tappable, typing doesn't filter, select fails), and no tournament-day entry or team page is reachable by any link or URL I tried.
- Different: The story promises the parent picks their team from a dropdown and sees the team's game cards (time, opponent, field, duration, breaks) - in practice the dropdown could not be operated: options appeared after tapping but none were selectable, typing a team name into the field did not filter the list, and the selection tool failed with 'Element is not a <select> element'.
- Different: Instead of reaching game cards, I could only read the front page list of tournament days: for Tervarit 4v4 (including P7 (2020) EP) the next day is la 19.12.2026 at Kurikkahaantien halli with 'Otteluohjelma julkaistu (20 peliä)', but no time, opponent, field number or field location was reachable.
- Different: The story expects the parent to know their child's team name; the dropdown team names (e.g. 'Tervarit 20 - Punainen') do not match the team names used in the schedule list (e.g. 'P7 (2020) EP'), so a parent knowing only their child's team name would have to guess which dropdown entry is theirs.
- Different: No tournament-day entry, team page or link was tappable, and guessed URLs (/joukkue, /joukkueet, /pelit, /team, /teams, /ohjelma) all led to Not Found, so there was no workaround for the broken selector.
- Felt: The front page itself was easy to read: the next Tervarit 4v4 tournament day was obvious. But the whole errand hinged on the team dropdown, and it defeated me every way I tried - tap, type, choose. I never got a time or a field, so I cannot plan when to leave home. I don't trust the result enough to act on it.

| planned | done |
|---|---|
| 1. Call plan and open the app's first page (phone view).<br>2. Find my child's team (I only know the team name, e.g. a Tervarit Juniorit team) - look for a search or team list.<br>3. Open the team's schedule and find the next match: date/time, opponent, field.<br>4. Find out where the field is (which arena / map or field name) to plan travel and find it at the hall.<br>5. Finish the errand once I know time, opponent, field and location. | 1. opened /<br>2. chose "P7 (2020) EP" from "Valitse joukkue:": it did not work<br>3. tapped "Valitse joukkue:"<br>4. chose "Tervarit 20 - Punainen" from "Valitse joukkue:": it did not work<br>5. wrote "Tervarit 20 - Punainen" to "Valitse joukkue:" and pressed Enter<br>6. tapped "Valitse joukkue:"<br>7. opened /joukkue<br>8. went back<br>9. opened /team<br>10. opened /joukkueet<br>11. opened /teams<br>12. opened /joukkue/tervarit-20-punainen<br>13. opened /<br>14. tapped "Valitse joukkue:"<br>15. opened /?joukkue=Tervarit+20+-+Punainen<br>16. opened /ohjelma<br>17. opened /<br>18. tapped "Valitse joukkue:"<br>19. chose "Tervarit 20 - Punainen" from "Valitse joukkue:": it did not work<br>20. opened /joukkue/<br>21. opened /?joukkue=1 |

### U2. I want to see where our field is at the arena before the game, so that we don't wander around the hall looking for the right pitch.

Parent, 2026-12-17, 7415e390; 16 steps on 5 pages, wrote an address 4 times, 3 did not work

- The story promises: Game cards for known venues (Kempele Areena 1–4, Pörhö Areena 1A–2D) show the field-map image under the game. (the code: src/app.ts:254, views/index.ejs:188)
- Got: Tervarit 20 Punainen plays la 19.12.2026 at Kurikkahaantien halli (4v4, Tervarit): 13:30 Kenttä 2 vs Haupa P20 Vihreä, 14:00 Kenttä 1 vs Ajax P20 Keltainen, 15:00 Kenttä 2 vs OLS Hollanti 20. Field numbers and hall name are shown, but no address or info about where inside the hall the fields are.
- Different: The story promises field-map images under game cards for known venues; the game cards I saw showed only time, venue name, and field number (Kenttä 1/2), with no map image anywhere.
- Different: The venue is named 'Kurikkahaantien halli' on the game cards, not the Kempele/Pörhö Areena names with field IDs (1–4, 1A–2D) the story uses.
- Different: I could not select my team via the dropdown at all; I only found the team page by guessing the address /team/Tervarit%2020%20Punainen.
- Different: The dropdown lists 'Tervarit 20 - Punainen' (with a dash), but searching that name gives 'ei löytynyt' — the schedule data uses 'Tervarit 20 Punainen' without the dash.
- Felt: Getting the field numbers was easy once I was on the team page, but getting there took a lot of guessing: the dropdown wouldn't select, and the name in it didn't match the searchable name, so I typed addresses. I know the pitch number, but with no map I'd still wander the hall a bit — I don't trust the result fully for the errand.

| planned | done |
|---|---|
| 1. Call plan first (this step), then wait for the first page.<br>2. Pick my team's name from whatever list/search the page offers.<br>3. Find today's (or next) game for the team and read the field name and location info.<br>4. If the field location isn't shown, look for a fields/paikat page or map info. | 1. opened /team/Tervarit P10 (2017)<br>2. chose "Tervarit P10 (2017)" from "Valitse joukkue:": it did not work<br>3. tapped "Valitse joukkue:"<br>4. chose "Tervarit 20 - Punainen" from "Valitse joukkue:": it did not work<br>5. tapped "Valitse joukkue:"<br>6. wrote "Tervarit 20 - Punainen" to "Valitse joukkue:"<br>7. wrote "Tervarit 20 - Punainen" to "Valitse joukkue:" and pressed Enter<br>8. opened /team/Tervarit%2020%20-%20Punainen<br>9. tapped "Valitse joukkue:"<br>10. chose "Tervarit 20 - Punainen" from "Valitse joukkue:": it did not work<br>11. wrote "Punainen" to "Valitse joukkue:"<br>12. wrote "Punainen" to "Valitse joukkue:" and pressed Enter<br>13. opened /team/Tervarit%2020<br>14. wrote "Tervarit 20 - Punainen" to "Valitse joukkue:"<br>15. tapped "Valitse joukkue:"<br>16. opened /team/OLS%20Hollanti%2020<br>17. opened /team/Tervarit%2020%20Punainen |

### U3. I want my family's teams to be right there when I open the page, so that I don't have to search for the team name every time.

Parent, 2026-12-17, 7415e390; 34 steps on 12 pages, wrote an address 13 times, 3 did not work

- The story promises: After pressing '☆ Muista etusivulle' on the team page, the team appears in the 'Omat joukkueet' box on the front page with its next game day, location and first game time, and the button shows '★ Etusivulla'. (the code: views/index.ejs:149, public/js/favs.js:10, src/app.ts:485)
- Got: Etusivulla on nyt "Omat joukkueet" -osaus ihan ylimpänä: Tervarit 20 (la 19.12.2026, Kurikkahaantien halli; Punainen 13:30, Valkoinen 14:30, Musta 15:30) ja OLS Hollanti 20 ("Ei pelejä seuraavana turnauspäivänä"). Joukkuetallennus toimii ☆-painikkeella joukkuesivulla ("★ Etusivulla"), ja tallennetut joukkueet näkyvät ilman hakua following open.
- Different: Luvattu 'Omat joukkueet' -laatikko ja ☆/★-painike toimivat niin kuin luvattiin Tervarit 20 -joukkueelle: etusivulle tuli pelipäivä, paikka ja ensimmäisen pelin aika (Punainen 13:30, la 19.12., Kurikkahaantien halli), ja painike näytti '★ Etusivulla'.
- Different: OLS Hollanti 20 -joukkueen kortti sanoi silti 'Ei pelejä seuraavana turnauspäivänä', vaikka joukkueen sivulla oli kolme peliä la 19.12.2026 — yhteensopimattomuutta luvaukseen ('seuraava pelipäivä näkyy tässä').
- Different: Joukkueen näytetty nimi ('Tervarit 20 - Punainen') ei ole sama kuin sisäinen sivun nimi ('Tervarit 20 Punainen'): näytetyllä nimellä kirjoitettu osoite antoi 'Joukkuetta ei löytynyt' -virheen.
- Felt: Ittä tyytyväinen: tähti-juttu löytyi vinkistä ja toimii — perheen joukkueet ovat etusivulla ihan ensimmäisenä, ei tarvitse hakua. Mutta tie oli raskas: pudotusvalikkoa en saanut toimimaan ja joukkuesivulle pääsin vain arvailemalla osoitetta, koska näytetty nimi ei ollut sama kuin sivun nimi. OLS-kortin 'ei pelejä' -viesti sai muttlemaan: menenköhän siltä osin hallille vai en.

| planned | done |
|---|---|
| 1. Open the app and see what the first page shows (probably a schedule list or a search).<br>2. Try to find my family's teams (e.g. Tervarit Juniorit team and OLS team). Look for a way to favorite/save teams so they show first next time.<br>3. If there is a way to mark favorite teams, set it up (e.g. 'Tervarit 1' and 'OLS 2').<br>4. Reopen / reload the page to check whether my teams are right there without searching. | 1. opened /team/Tervarit P10 (2017)<br>2. chose "Tervarit P10 (2017)" from "Valitse joukkue:": it did not work<br>3. tapped "Valitse joukkue:"<br>4. chose "Tervarit 20 - Punainen" from "Valitse joukkue:": it did not work<br>5. wrote "Tervarit 20 - Punainen" to "Valitse joukkue:" and pressed Enter<br>6. tapped "Valitse joukkue:"<br>7. opened /team/Tervarit%2020%20-%20Punainen<br>8. tapped "Valitse joukkue:"<br>9. opened /<br>10. tapped "Valitse joukkue:"<br>11. opened /team/Tervarit%2020<br>12. tapped "Valitse joukkue:"<br>13. wrote "Punainen" to "Valitse joukkue:"<br>14. wrote "Punainen " to "Valitse joukkue:" and pressed Enter<br>15. opened /team/Punainen<br>16. opened /team/Tervarit%2020%20%E2%80%93%20Punainen<br>17. wrote "Tervarit 20 - Punainen" to "Valitse joukkue:"<br>18. tapped "Valitse joukkue:"<br>19. wrote "" to "Valitse joukkue:"<br>20. chose "Tervarit 20 - Punainen" from "Valitse joukkue:": it did not work<br>21. wrote "Tervarit 20 - Punainen" to "Valitse joukkue:" and pressed Enter<br>22. tapped "Valitse joukkue:"<br>23. wrote "" to "Valitse joukkue:"<br>24. wrote "Punainen" to "Valitse joukkue:" and pressed Enter<br>25. opened /team/Tervarit%2020%20%E2%80%91%20Punainen<br>26. opened /team/Tervarit_20_-_Punainen<br>27. opened /<br>28. tapped "Valitse joukkue:"<br>29. opened /team/tervarit%2020%20-%20punainen<br>30. opened /team/Tervarit%C2%A020%C2%A0-%C2%A0Punainen<br>31. opened /team/Tervarit%2020%20Punainen<br>32. tapped "☆ Muista etusivulle"<br>33. opened /team/OLS%20Hollanti%2020<br>34. tapped "☆ Muista etusivulle"<br>35. opened / |

### U4. I want to see when the whole next tournament round takes place at our arena, so that I can plan which weekend we go to the hall.

Parent, 2026-12-17, 7415e390; 2 steps on 1 pages, 1 did not work

- The story promises: The front page lists upcoming tournament days as cards: date, organizer (Tervarit/OLS), game format, location, kiosk team, series, and whether the schedule is published or still coming. (a document: views/index.ejs:212, src/app.ts:371)
- Got: Front page "Tulevat turnauspäivät" lists every upcoming tournament day with date, club, format, arena and kiosk. Next round at Kempele Areena: la 9.1.2027 (Tervarit 5v5) and su 10.1.2027 (P10 5v5); next at Pörhö Areena: la 16.1.2027 (OLS). The very next tournament day (19.12.2026) is at Kurikkahaantien halli. Match times not yet published for the January rounds ("Otteluohjelma julkaistaan myöhemmin").
- Different: The app doesn't group tournament days into 'rounds' or offer an arena filter — I had to scan the date cards myself and pick out the Kempele Areena / Pörhö Areena entries.
- Different: For the January rounds at Kempele Areena only the date is shown (9.1. and 10.1.2027); the actual match times say 'Otteluohjelma julkaistaan myöhemmin', so I could plan the weekend but not the hour.
- Different: The very next tournament day (19.12.2026) is at Kurikkahaantien halli, not 'our' arena; the page doesn't flag which entries are at Kempele/Pörhö, so a parent could easily misread the first card as the relevant one.
- Felt: Easy overall: the front page listed exactly what I needed — dates, arenas, formats — without any tapping. I hesitated briefly because the first card (19.12) is at a different hall than ours, and there is no arena filter, but the arena name on every card made it clear. The team dropdown seemed unresponsive, though I didn't need it. I trust the result.

| planned | done |
|---|---|
| 1. Look at the first page of the talviliiga schedule app as a parent opening it on my phone<br>2. Find a way to see the whole next tournament round at our arena (Kempele Areena or Pörhö Areena), not just one team<br>3. Read off when the round takes place (dates/times) and which fields are used<br>4. Report what I found or where I got stuck | 1. opened /<br>2. tapped "Valitse joukkue:"<br>3. chose "Tervarit 20 - Musta" from "Valitse joukkue:": it did not work |

### U12. I want to check that the schedule shown to parents is actually current, so that I know parents aren't looking at stale information.

Site owner / admin, 2026-12-17, 7415e390; 2 steps on 2 pages, 1 browser errors

- The story promises: The admin page shows the last-updated time, per-source update times and game counts (Tervarit sheet and OLS), plus the total games, series, teams and season. (a document: README.md:18, views/admin.ejs:45, src/app.ts:534)
- Got: On /admin I saw: per-source last-refresh times (Tervarit Google Sheet and OLS, both 5.12.2026 16.06), overall status (season, series/teams, games), parser notices including skipped blocks ("ohitettu") and unknown teams, a "Hae nyt" button to force an immediate refresh (it ran but reported raw network errors and timestamps stayed unchanged), visitor stats (today 7 visits / 2 unique, plus a 30-day bar chart), and links to all sources and PDFs. The public page also shows "Päivitetty 5.12.2026 klo 16.06.45" so parents see the same freshness stamp.
- Different: The story promised the admin could force an immediate refresh; the button exists and runs, but in my session it returned raw network errors (getaddrinfo EAI_AGAIN for docs.google.com and ols.fi) and the timestamps stayed at 5.12.2026, so I could not confirm a successful refresh.
- Different: The story mentions parser warnings and skipped blocks; both were there, but they appear merged in one 'Parserin huomiot' list rather than as separate sections.
- Different: The story mentions a visitor count; there were two visitor views (today's count/unique, and a 30-day bar chart), which the chart only showed data for one day (2026-12-17).
- Felt: The admin page delivered almost everything at a glance: freshness per source, warnings, skipped rows, stats, and a refresh button. The one stumble was the refresh failing with a raw developer-level error I couldn't interpret, which left me unsure whether it was a temporary glitch or a real problem. Otherwise I trusted the page and found my answer quickly.

| planned | done |
|---|---|
| 1. Look at the main page to understand what's shown to parents, then find a way to reach /admin (probably a link in the footer or I'll navigate to it).<br>2. On /admin, look for data freshness info per source (last refreshed timestamps), parser warnings, skipped blocks.<br>3. Try to force an immediate refresh (a button or form) and see what happens.<br>4. Look for visitor count display.<br>5. Collect findings and compare with the story's promises. | 1. opened /admin<br>2. tapped "Hae nyt" (browser error)<br>3. tapped "← Takaisin" |

### U13. I want to pull in the newest schedule right away, for example the morning a new round of games is published, instead of waiting for the automatic refresh.

Site owner / admin, 2026-12-17, 7415e390; 2 steps on 1 pages, 2 browser errors

- The story promises: Pressing 'Hae nyt' fetches the Google Sheet and the OLS page/PDFs immediately and reports what came in (game and day counts per source) or an error. (a document: README.md:24, views/admin.ejs:41, src/app.ts:595)
- Got: The /admin page has everything expected: a "Hae nyt" (Fetch now) button, per-source last-refresh times (Tervarit Google Sheet and OLS), parser warnings and skipped blocks, and visitor stats. Pressing "Hae nyt" triggers an immediate fetch, but it fails with "Virhe: TypeError: getaddrinfo EAI_AGAIN docs.google.com" and the same for ols.fi; the data timestamps stay at 5.12.2026.
- Different: The immediate fetch itself did not succeed: both sources failed with a network error, so no new game counts or updated timestamps came in — only the error path of the promise was exercised.
- Different: The error shown is raw Node.js text ('TypeError: getaddrinfo EAI_AGAIN docs.google.com') rather than a plain-language message about which source failed and why.
- Felt: The admin page had everything I came for, right where expected: the fetch button, per-source last-refresh times, parser warnings and visitor counts. Pressing 'Hae nyt' felt instant and honest — it told me plainly that the fetch failed. I only hesitated over the jargon error text; as the site runner I could read it, but it took a beat to understand it meant the server couldn't reach the internet.

| planned | done |
|---|---|
| 1. Look at the main page and find the admin area (/admin)<br>2. Open /admin and look for refresh controls, last-refresh timestamps per source, parser warnings, visitor stats<br>3. Force an immediate refresh and check the result (new timestamp, warnings)<br>4. Note anything confusing or broken along the way | 1. opened /admin<br>2. tapped "Hae nyt" (browser error)<br>3. tapped "Hae nyt" (browser error) |

### U14. I want to see when the parsers had trouble with the source data, so that I can fix the sheet or the scraper before parents see wrong schedules.

Site owner / admin, 2026-12-17, 7415e390; 0 steps on 1 pages

- The story promises: The admin page lists parser warnings (skipped out-of-season or duplicate blocks, unmatched OLS team names) and per-day published game counts for every tournament day. (a document: README.md:18, README.md:51, views/admin.ejs:66)
- Got: The /admin page shows a "Parserin huomiot (6)" section: 4 Tervarit warnings about skipped rows (845, 401, 424, 446) with games dated outside the current season 2026-27, and 2 OLS warnings listing 12 and 15 teams not found in the registered teams (e.g., "FC KiimU Leopardit 2019" vs "FC Kiimu Leopardit 2019" – inconsistent names in the source). Also visible: last-refresh timestamps per source (Tervarit sheet and OLS 5.12.2026 klo 16.06, PDFs show only game counts), a "Hae nyt" button to force an immediate refresh, and today's visitor counts (9 loads / 4 unique).
- Different: The story mentions 'duplicate blocks' among skipped blocks, but the 6 warnings I saw were only out-of-season skips (4) and unmatched OLS team names (2) – possibly just because no duplicates exist in the current data
- Different: The OLS PDF sources (Talviliiga211126a.pdf, Talviliiga051226b.pdf) show game counts but no last-refresh timestamp, unlike the Google Sheet and ols.fi sources
- Felt: Very easy: the admin page opened directly on the parser warnings section I needed. The warnings are actionable – exact sheet row numbers for the skipped blocks, and team names that didn't match registrations, which immediately pointed me to name inconsistencies in the source. Everything I came to check (warnings, refresh times, force refresh, visits) was on one page.

| planned | done |
|---|---|
| 1. Plan the errand as the site admin<br>2. Open the site and find the /admin area (look for a link or navigate)<br>3. Open the admin page and look for parser warnings / skipped blocks and last-refresh info<br>4. Read the warnings and check if I can force a refresh and see visit counts | 1. opened /admin |

### U16. I want to know when a refresh goes wrong, so that I don't mistake a failing source for unchanged data.

Site owner / admin, 2026-12-17, 7415e390; 1 steps on 1 pages, 1 browser errors

- The story promises: A failed refresh reports an error status on the admin page (and the old data is kept rather than replaced), while the health endpoint /health still reports the game count. (a document: src/app.ts:187, src/app.ts:595, src/app.ts:589)
- Got: The /admin page answers the question. It shows: per-source last refresh times ("Päivitetty 5.12.2026 klo 16.06.45", Tervarit Google Sheet 202 peliä · 5.12. klo 16.06.45, OLS 285 peliä · 5.12. klo 16.06.46); parser warnings and skipped blocks ("Parserin huomiot (6)" listing skipped out-of-season rows and unmatched OLS teams); a "Hae nyt" button that forces an immediate fetch; and visitor counts (today 9 loads / 4 unique, plus a 30-day bar chart). When I forced a refresh, it failed (no network in this copy) and the page showed the errors right at the top — "Virhe: TypeError: getaddrinfo EAI_AGAIN docs.google.com · Virhe: ... ols.fi" — while the old timestamps stayed visible. So a failing refresh is clearly distinguished from unchanged data: the error line appears only on failure, and last-good timestamps remain shown.
- Different: The story also mentions a /health endpoint that keeps reporting the game count; I never saw a link to it on the admin page and my browsing tools were gone by the time I checked, so I could not verify that part.
- Different: The error message shown after a failed refresh is a raw internal error string ('TypeError: getaddrinfo EAI_AGAIN docs.google.com') rather than plain language like 'Yhteys lähteeseen ei saatu' — readable, but technical.
- Felt: Very easy. Everything I came to check was on the first page: per-source refresh times, parser notes, a force-refresh button, visitor stats. Pressing the button produced a clear error banner while the old timestamps stayed, which is exactly the reassurance I wanted — I won't mistake a failing source for unchanged data. I only hesitated on whether I should have checked /health too, but there was no pointer to it.

| planned | done |
|---|---|
| 1. Wait for the first page, look at what's offered (probably the public schedule view)<br>2. Navigate to /admin (via link or by looking for an admin area)<br>3. Look for per-source refresh status and any warnings/skipped blocks<br>4. Try to force an immediate refresh and see the result<br>5. Look for visitor stats | 1. opened /admin<br>2. tapped "Hae nyt" (browser error) |
