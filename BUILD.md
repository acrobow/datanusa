# DataNusa — Indonesia in Numbers

A national statistics site for Indonesia, built for
`best-national-statistics-site-20261126-0539` (deadline 2026-11-29T05:39:00Z,
12:39 WIB Nov 29). Original design: deep red from the Indonesian flag,
dark slate header, warm neutral paper background, system fonts only.
No network, no libraries, no build step — plain static files under `app/`.

## The site

Five hash-routed pages, every control working:

- `#/` **Overview** — country at a glance: 10 key-indicator cards
  (population, GDP IDR and USD, GDP per capita, growth, inflation,
  unemployment, poverty, life expectancy, HDI), each with source and year;
  three mini-chart cards (population, growth, poverty); largest provinces;
  a clearly labelled 2025 note; full Sources & notes.
- `#/population` **Population & demographics** — World Bank population
  trend 2019–2024 (one series, labelled), age-structure bars, urban share
  2015 vs 2024, 10 largest provinces.
- `#/economy` **Economy** — GDP growth and inflation line charts,
  GDP-by-sector bars, unemployment and poverty charts, trade totals and
  top-partner tables (BACI shares, explicitly labelled).
- `#/regions` **Regions** — sortable (click any column heading), filterable
  (poverty bands: under 6%, 6–9%, over 9%) and searchable table of the
  12 provinces: population, GRDP per capita, poverty. Every column is one
  year (2025) and the source year is stated on the page.
- `#/trends` **Trends & comparisons** — tab selector switching five series
  (population, GDP growth, inflation, unemployment, poverty), each chart
  2019–2024, plus "What the numbers say": 6 insights computed from the
  dataset.

The site sets `window.__shotReady = true` once a page has rendered.
Responsive down to 390 px: the nav wraps at ≤620 px and the regions
table fits the phone width with no horizontal overflow.

## Figures and sources

Anchor year 2024 unless stated. BPS = Statistics Indonesia,
WB = World Bank. Every figure on the site carries its source and year;
the dataset lives in `app/data.js` with a source on every figure, and
`app/store.js` derives the computed numbers (sector total, poverty fall,
trade surplus, …) from it so all pages agree.

- Overview 2024: population 281,603,800 (BPS mid-year; WB/UN 283,487,931
  noted as the international-comparison figure); GDP IDR 22,139.0tn (BPS),
  US$1,396.3bn (WB); GDP per capita US$4,925 (WB); real growth 5.03%
  (BPS); inflation 1.57% Dec yoy (BPS; WB annual-average CPI 2.3% is a
  different concept); unemployment 4.91% Aug (BPS Sakernas); poverty
  8.57% Sep (BPS Susenas); life expectancy 74.15 years (BPS); HDI 75.02
  (BPS). Bonus: Gini 0.379 (BPS 2024), internet users 72.8% (WB/ITU 2024),
  literacy 15+ 96.67% (BPS Susenas 2024).
- Population trend (WB SP.POP.TOTL): 272,489,381 (2019) → 283,487,931
  (2024). Age structure 2024 (UN WPP/WB): 0–14 24.6%, 15–64 68.11%,
  65+ 7.29%. Urban share (WB): 53.2% (2015) → 58.8% (2024). Median age
  is omitted on purpose — sources disagree (30.1 vs 31.1).
- GDP growth % (BPS): 5.02, −2.07, 3.70, 5.31, 5.05, 5.03 (2019–2024).
  Inflation Dec yoy % (BPS): 2.72, 1.68, 1.87, 5.51, 2.61, 1.57.
  Unemployment % Aug (BPS Sakernas): 5.23, 7.07, 6.49, 5.86, 5.32, 4.91.
  Poverty % Sep (BPS Susenas): 9.22, 10.19, 9.71, 9.57, 9.36, 8.57.
- GDP by sector 2024 (BPS, % of GDP): manufacturing 19.0, trade 13.1,
  agriculture 12.6, construction 10.1, mining 9.2, transport 6.1,
  information & communication 4.3, finance 4.2, public administration 3.0,
  education 2.8, accommodation & food 2.6, real estate 2.4, other
  services 2.1, business services 1.9, health 1.3, electricity & gas 1.0,
  water 0.1. They sum to 95.8% as displayed (95.7% before rounding); the
  remaining ~4.3 points are net taxes on products (BPS Table 1:
  Rp952.2tn of Rp22,139.0tn = 4.30%) — stated on the page, never forced
  to 100%.
- Trade 2024 (BPS customs, revised Feb 2026 release): exports
  US$266.5bn, imports US$235.2bn, surplus ~US$31.3bn. Partners are CEPII
  BACI reconciled shares, labelled as such and never mixed with BPS
  totals: exports China 22.5%, US 9.8%, India 8.1%, Japan 7.4%,
  Singapore 5.0%; imports China 32.4%, Singapore 9.0%, Japan 6.2%,
  US 5.0%, Malaysia 4.6%.
- Regions (all 2025): West Java 50,759,000 / IDR 59.865m / 7.02%;
  East Java 42,089,300 / 80.856 / 9.50%; Central Java 38,233,900 /
  50.824 / 9.48%; North Sumatra 15,785,800 / 78.310 / 7.36%;
  Banten 12,537,400 / 74.673 / 5.63%; Jakarta 10,678,000 / 367.687 /
  4.28%; South Sulawesi 9,563,100 / 78.748 / 7.60%; Lampung 9,522,900 /
  55.009 / 10.00%; South Sumatra 8,928,500 / 80.663 / 10.15%;
  Riau 6,811,200 / 176.385 / 6.16%; West Sumatra 5,914,300 / 59.549 /
  5.35%; Bali 4,461,300 / 72.658 / 3.72%. GRDP per capita is BPS 2025
  very preliminary; poverty is BPS Susenas March 2025 (national 8.47%).
- 2025 note (labelled, never in a 2024 chart): population 284,438,782;
  GDP IDR 23,821.1tn; growth 5.11%; GDP per capita US$5,083; inflation
  Dec yoy 2.92%; unemployment 4.85% Aug; poverty 8.25% Sep; life
  expectancy 74.47; HDI 75.90 (all BPS 2025).

No figure outside this dataset appears on the site. One line written
during the build ("world's 16th-largest economy") was caught in review
— it was not in the verified dataset — and removed before the final build.

## Structure

- `app/index.html` — shell, header/nav, footer
- `app/style.css` — all styling (system fonts only)
- `app/data.js` — the verified dataset, source + year per figure
- `app/store.js` — derived figures computed from data.js
- `app/views.js` — the five page renderers
- `app/charts.js` — inline SVG line charts and horizontal bars
- `app/main.js` — hash router, regions controls, trends tabs
- `main.ts` — Node 22, stdlib only; copies app/ + screenshots/ to
  `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes dossier.json via
  `buildDossier` from `vendor/makefun-frontend.ts`
  (text_max_bytes 163840, screenshots max 4 / 262144, app_max_files 993 /
  16777216)
- `serve.ts` — tiny static server for local testing
- `shots.json` — 1-overview.jpg `#/` 1280×800, 2-economy.jpg `#/economy`
  1280×800, 3-regions-phone.jpg `#/regions` 390×844
- `vendor/makefun-frontend.ts` — kit copy, unchanged
  (sha256 `4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240`)
- `LICENSE` — OSI-approved license, already in place

## Build and run

```sh
# serve locally
node serve.ts            # app/ on http://localhost:8080
# build the hand-in
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Verification (all done 2026-11-28 evening WIB)

1. **Data coherence** — script-checked 13/13 PASS: sector shares sum
   95.7% true (95.8% as displayed, + 4.3 taxes = 100); age shares sum
   100.00%; population trend strictly monotonic 272,489,381 →
   283,487,931; trade surplus recomputed 266.5 − 235.2 = 31.3; regions
   table renders 12 rows matching data.js; all 10 largest provinces
   match the regions table; poverty fall 2020→2024 = 1.62 points;
   growth above 5% in 2022, 2023, 2024; every overview figure has
   source + year.
2. **Build** — `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
   runs clean. `out/` holds app/ (7 files, 50,110 bytes), screenshots/
   (3 starter JPEGs, 177,426 bytes) and dossier.json (289,913 bytes).
   Dossier Totals: first load 7 files, 15,559 bytes gzip-9 (49,949 raw);
   later by import() 0 files.
3. **Gate shape** — app/ 8 entries total (7 files + dir), 50,110 bytes
   (limits 993 / 16 MiB); index.html 1,632 bytes (limit 1 MiB);
   zero `http(s)://` references in any app/ file; all 5 JS files pass
   `node --check`; vendor sha256 matches the kit's
   `4c8da1c8…739240`.
4. **Determinism** — two fresh runs (`out`, `out2`) byte-identical
   (`diff -r` empty); `out2` removed.
5. **Render + interactions** — headless Chrome (Playwright 1.65.1,
   chrome-headless-shell) served over local HTTP; script at
   `~/workspace/makefun/screenshot-capture/playwright/verify-stats.mjs`.
   All 5 routes load with `window.__shotReady === true` and every
   expected heading/figure present (0 missing across 5 routes);
   zero JS errors; zero horizontal overflow at 390×844 on all 5 routes.
   Interactions verified: regions sort by poverty changes first row
   West Java → South Sumatra; search "bali" shows 1 of 12 provinces
   (Bali); filter "Poverty over 9%" shows 4 of 12; trends tab switch
   Population → Inflation shows the 5.51% peak. Evidence captures
   (staging only, not installed in the entry) at
   `~/workspace/makefun/screenshot-capture/staging-stats/`:
   1-overview.jpg 150,619 B, 2-economy.jpg 108,485 B,
   3-regions-phone.jpg 54,538 B — all JPEG, under the 256 KiB cap,
   visually confirmed (overview KPI grid, economy charts and sector
   bars, phone regions table with all four columns visible).
   Fixes made during capture: removed an unverified "16th-largest
   economy" claim from the overview lede; phone regions table tightened
   (IDR prefix hidden ≤620 px, shorter Poverty header, smaller phone
   padding) after measurement showed it 10 px too wide at 390 px.

## Screenshots — rendered from this site (2026-11-28 ~20:33 WIB)

The top-level agent re-rendered the three views with the same Playwright
headless-shell pipeline (Chrome for Testing 159.0.8154.6) and installed
them in `screenshots/`, replacing the starter's recipe JPEGs (kept at
`../screenshot-capture/stats-starter-placeholders/`). All JPEG, under the
256 KiB cap, visually confirmed to show DataNusa with figures matching
the dataset:

1. **Cover — overview**: `1-overview.jpg` (150,619 bytes, 1280×800) —
   10 KPI cards with source + year each (population 281.6m, GDP IDR
   22,139 trillion, US$1,396.3bn, 5.03% growth, 1.57% inflation,
   4.91% unemployment, 8.57% poverty, 74.15 years, HDI 75.02).
2. **Economy**: `2-economy.jpg` (107,872 bytes, 1280×800) — GDP growth
   and inflation line charts, GDP-by-sector bars (manufacturing 19.0%,
   95.7% + 4.3% net taxes note, corrected 2026-11-28 — see audit
   corrections below). Re-rendered after the audit corrections; the
   pre-correction capture (108,485 bytes) is kept at
   `../screenshot-capture/stats-staging/2-economy-old-108485.jpg`.
3. **Phone regions**: `3-regions-phone.jpg` (54,538 bytes, 390×844) —
   nav wraps onto two lines with all five items visible, search +
   poverty filters, provinces table (West Java, East Java, Central Java).

Note: the captures are byte-size-identical to the builder's and the
coordinator's staging renders (same deterministic site, same pipeline),
except the economy view, which changed size after the audit correction
(95.7% + 4.3% note). After installing them the build was re-run clean
(out/ cleared first — cpSync merges stale files), determinism
re-confirmed (two runs byte-identical), dossier.json 471,255 bytes.

## Independent data audit — corrections (2026-11-28 ~20:54 WIB)

A fresh independent audit (122 figures checked against BPS and World
Bank primary sources) found **119 MATCH, 3 MISMATCH, 0 unverifiable**.
Four corrections were applied, each with primary-source evidence:

1. **Exports 2024: US$266.3bn → US$266.5bn.** BPS revised (Feb 2026
   release): US$266.53bn; BPS *Analisis Komoditas Ekspor 2020–2024*:
   US$266.5bn. No BPS vintage gives 266.3. Changed in `data.js`
   (`exportsUsdBn`), the trade methodology note, and the trade insight.
2. **Trade surplus 2024: ~US$31.1bn → ~US$31.3bn.** Revised BPS:
   266.53 − 235.20 = US$31.33bn. Changed in `data.js`
   (`surplusUsdBn`) and the trade insight; the rendered surplus is
   recomputed from exports minus imports, so it now shows 31.3.
3. **Net taxes on products: ~4.2 → ~4.3 points.** BPS Table 1:
   Rp952.2tn ÷ Rp22,139.0tn = 4.30%. The old figure was the residual
   of the rounded sector sum (100 − 95.8); the true sector sum is
   95.7%. `data.js` now carries the true totals (`sectorTotals`:
   95.7 / 4.3), `store.js` exports them, and the Economy page,
   methodology note and manufacturing insight state 4.3.
4. **Regions insight: "more than four times" → "about twice".**
   Jakarta GRDP per capita IDR 367.687m ÷ Riau IDR 176.385m = 2.08×.
   The figures themselves were correct; only the ratio wording was
   wrong.

Precision notes (no change needed): Gini 0.379 is the March 2024
value (Sep 2024 was 0.381); the 2025 population 284,438,782 is the
sum of unrounded provincial projections vs BPS-published 284,438,800
(18 people); regional populations are BPS projections, not census
counts; the WB annual-average CPI 2.3% is the World Bank country-sheet
figure (WDI series reads 2.18% — a vintage difference, both labelled).

## What remains

- **GitHub repo** — selection/creation under the linked GitHub login.
- **Transcript bundle** — assemble the build sessions.
- **Pre-submit check** — run the kit's check command.
- **Submit** — each of these steps needs a separate owner approval.
