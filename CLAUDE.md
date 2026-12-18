# ols-viikkopelit

Junioriliigan otteluohjelmat vanhemmille ja valmentajille puhelimella. Yksi repo (GitHub `Mokkatrukki/ols-viikkopelit`),
kaksi sovellusta, kukin Fly.io:ssa:

| Kansio | Mitä | Tutkija |
|---|---|---|
| `ols-viikkopelitv2/` | v2, nykyinen: Bun + EJS, PDF:n haku ja jäsennys (`fetch`, `parse`) | `ols-viikkopelitv2/maintenance/` |
| `talviliiga/` | talviliigan ohjelma julkisesta Google Sheetistä (Bun) | `talviliiga/maintenance/` |

Vanha v1 (juuressa) poistettiin 2026-12-18, historia tagissa `v1-viimeinen`.
Lue kunkin sovelluksen README ennen muutosta. `fly deploy` vain käyttäjän pyynnöstä.

<!-- tehdas:alku -->
## Pajan tehdas

Tämä projekti (`ols-viikkopelit`) kuuluu pajan tehtaaseen. Ennen työtä lue `~/paja/tehdas/AGENTS.md`: työn kierros,
yhteiset opit (`~/paja/tehdas/opit/`) ja työnkulut. Työn lopuksi kirjaa oppi, joka koskisi muitakin projekteja:
`tehdas oppi <alue> "<oppi>" --lahde ols-viikkopelit`. Projektin oma ohje voittaa ristiriidassa.
<!-- tehdas:loppu -->
