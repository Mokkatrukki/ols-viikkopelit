# ols-viikkopelit

Junioriliigan otteluohjelmat vanhemmille ja valmentajille puhelimella. Yksi repo (GitHub `Mokkatrukki/ols-viikkopelit`),
kolme sovellusta, kukin Fly.io:ssa:

| Kansio | Mitä | Tutkija |
|---|---|---|
| juuri (`src/`, `admin_app/`, `parser-service/`) | v1: viikkopelien PDF:t, katselija + admin-mikropalvelu (Node) | ei |
| `ols-viikkopelitv2/` | v2: Bun + EJS, PDF:n haku ja jäsennys (`fetch`, `parse`) | ei vielä |
| `talviliiga/` | talviliigan ohjelma julkisesta Google Sheetistä (Bun) | `talviliiga/maintenance/` |

Lue kunkin sovelluksen README ennen muutosta. `fly deploy` vain käyttäjän pyynnöstä.

<!-- tehdas:alku -->
## Pajan tehdas

Tämä projekti (`ols-viikkopelit`) kuuluu pajan tehtaaseen. Ennen työtä lue `~/paja/tehdas/AGENTS.md`: työn kierros,
yhteiset opit (`~/paja/tehdas/opit/`) ja työnkulut. Työn lopuksi kirjaa oppi, joka koskisi muitakin projekteja:
`tehdas oppi <alue> "<oppi>" --lahde ols-viikkopelit`. Projektin oma ohje voittaa ristiriidassa.
<!-- tehdas:loppu -->
