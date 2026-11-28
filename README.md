# DataNusa — Indonesia in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/acrobow/datanusa/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/acrobow/datanusa/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia, built for the Make.fun
competition [`best-national-statistics-site-20261126-0539`](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

Five views, each reached by a link, all figures real and cited with
source and year:

- **Overview** (`#/`): 10 key indicators for 2024 — population,
  GDP, GDP per capita, growth, inflation, unemployment, poverty,
  life expectancy, HDI — each with its source and year.
- **Population** (`#/population`): World Bank population trend
  2019–2024, age structure, urban share, the 10 largest provinces.
- **Economy** (`#/economy`): GDP growth and inflation charts,
  GDP by sector (17 shares), unemployment and poverty trends,
  trade totals and top partners.
- **Regions** (`#/regions`): a sortable, filterable, searchable
  table of 12 provinces — population, GRDP per capita, poverty,
  all for one year (2025), with the year and source stated.
- **Trends** (`#/trends`): five series (population, GDP growth,
  inflation, unemployment, poverty), 2019–2024, plus six insights
  computed from the dataset.

## Data sources

Every figure carries its source and year on the page. Anchor year
is 2024. Sources: **BPS (Statistics Indonesia)** and the
**World Bank**. Where sources disagree (population, life expectancy,
inflation, GDP per capita), the site says so instead of picking one
silently. 2025 figures are labelled as such; 2025 GRDP per capita
is marked very preliminary. See `BUILD.md` for the full figure list
and the independent audit that verified 122 figures against the
primary sources (119 matched, 3 corrected, 0 unverifiable).

## Run it

```sh
node serve.ts          # serves app/ at http://localhost:8080
```

Or open `app/index.html` directly in a browser. No network, no
build step, no framework — plain static files.

## Build the submission output

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and
`screenshots/` to `out/` and writes `out/dossier.json`. It runs
twice and both runs write identical bytes.

## Screenshots

`1-overview.jpg` (1280×800), `2-economy.jpg` (1280×800),
`3-regions-phone.jpg` (390×844) — real renders of this site's own
code, each under the 256 KiB cap.

## License

MIT. See `LICENSE`.
