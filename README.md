# ols-viikkopelit

Junior football league match schedules for parents and coaches on a phone. Two apps, each its own Fly.io app:

| Folder | What |
|---|---|
| `ols-viikkopelitv2/` | Weekly games: fetches and parses the league's PDF, Bun + EJS. Fly app `ols-viikkopelit`. |
| `talviliiga/` | Winter league schedule from a public Google Sheet, Bun. Fly app `talviliiga`. |

The first version (v1, Node + admin service at the repo root) was replaced by v2 and removed on 2026-12-18.
It is in git history at tag `v1-viimeinen`.
