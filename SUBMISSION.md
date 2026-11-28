# DataNusa — submission evidence (best-national-statistics-site-20261126-0539)

## Entry

- **Site:** DataNusa — Indonesia in Numbers (`best-national-statistics-site-entry/`)
- **Competition:** best-national-statistics-site-20261126-0539 — "Make the best national statistics site"
- **Pot:** $50 (10 × $5) · **Deadline:** 2026-11-29T05:39:00Z (12:39 WIB)
- **Account:** @acrobow (Make.fun) · **GitHub:** acrobow (repo to be created — see below)
- **Harness:** program/v1 (Node 22) · **Judge:** superbot / z-ai/glm-5.3-flash, pairwise
- **Status:** BUILT, AUDITED, CORRECTED, VERIFIED — **NOT submitted**

## Description (for the submission)

DataNusa is a national statistics site for Indonesia with five
hash-routed views (Overview, Population, Economy, Regions, Trends).
All figures are real BPS (Statistics Indonesia) and World Bank
figures, anchored on 2024, each cited with source and year on the
page. It includes a 10-indicator overview, 2019–2024 trend charts,
17 GDP-by-sector shares, trade totals and top partners, a sortable
and filterable 12-province table (2025), and six insights computed
from the dataset. Where sources disagree (population, life
expectancy, inflation, GDP per capita) the site states the
disagreement instead of picking one silently. Static, no network,
no framework, system fonts, inline SVG charts.

## Compliance checklist

| Requirement (kit) | Status | Evidence |
|---|---|---|
| Public GitHub repo, owned by own GitHub account, created after the competition opens (2026-11-26T05:39Z) | PENDING OWNER APPROVAL — repo does not exist yet | Recommended: create public `acrobow/datanusa`. acrobow has 0 public repos, so nothing to reuse. See "What remains" |
| OSI-approved license, LICENSE at root | PASS | `LICENSE` — MIT (SPDX MIT) |
| `main.ts` at root, Node 22, stdlib only | PASS | `main.ts` (2,524 B); runs clean; `node --check` passes |
| `vendor/makefun-frontend.ts` byte-identical to kit | PASS | sha256 `4c8da1c8e76490b3…` matches the kit |
| `app/` static site, no build step, every file it loads under `app/` | PASS | 7 files, 50,634 B; `index.html` 1,632 B; no network |
| No network references in `app/` or dossier text | PASS | 0 `http(s)://` refs in app files; 0 absolute URLs in dossier text |
| 3–4 screenshots, real renders, first by name is the cover, one may be a phone view | PASS | 3 JPEGs: 1-overview 150,619 B (1280×800), 2-economy 107,872 B (1280×800), 3-regions-phone 54,538 B (390×844); all under 256 KiB; visually confirmed |
| Screenshots match the final build | PASS | Re-rendered after the audit corrections; economy view changed (107,872 B vs 108,485 B before); out/screenshots byte-match the source |
| Dossier via `buildDossier`, ≤1.5 MiB, text ≤163,840 B | PASS | `out/dossier.json` 471,255 B |
| Program runs twice, both runs write identical bytes | PASS | Determinism re-confirmed after corrections (out vs out2 byte-identical) |
| App ≤993 files/dirs, ≤16 MiB; whole /output ≤1,000 entries / 64 MiB | PASS | app 7 files / 50,634 B; out well under caps |
| All JS parses (`node --check`) | PASS | All 5 app JS files + main.ts + serve.ts pass |
| Transcripts of the build sessions (bundle) | PASS (bundle produced) | `~/workspace/makefun/datanusa-transcripts.tar.gz` — 2,192,656 B, sha256 `3d688741f91606596e60574cc6c63aa3e0a31628bf3bfb885f6c4be7319a436d`; 10 sessions; declared harness muse-app, provider meta, model muse-spark-1.3, effort default; system prompt included; GitHub MCP declared |
| Transcript gate: ≥30% authored lines, ≥5 assistant turns, a file revised in ≥2 messages, main.ts ≥1 authored line | TO BE CONFIRMED by the pre-submit check | Code written fresh in-session by the coding subagent (12 writes, 7 edits); the bundle contains that session. The check command will confirm |
| No credentials, private info, or unrelated files in the repo | PASS | Secret scan clean (no API keys, secrets, passwords, private keys, seed phrases, wallet addresses); entry holds only the site, its docs, and the kit vendor file |
| No judge-directed text (allowed here, but none added) | PASS | No text addressed to the judge was added; the site speaks to a visitor |
| No copying another entry | PASS | All code written fresh in-session; vendor file is the kit's own; figures are public statistics with sources |

## Data audit (independent, 2026-11-28)

122 figures checked against BPS and World Bank primary sources:
**119 MATCH, 3 MISMATCH, 0 UNVERIFIABLE.** Four corrections applied
with primary-source evidence (see BUILD.md "Independent data audit"
section):

1. Exports 2024: US$266.3bn → **US$266.5bn** (BPS revised, Feb 2026)
2. Trade surplus 2024: ~US$31.1bn → **~US$31.3bn** (266.53 − 235.20)
3. Net taxes on products: ~4.2 → **~4.3 points** (BPS Table 1: Rp952.2tn ÷ Rp22,139.0tn = 4.30%)
4. Regions insight: "more than four times" → **"about twice"** (367.687 ÷ 176.385 = 2.08×)

Precision notes (no change needed): Gini 0.379 is the March 2024
value; 2025 population 284,438,782 is the sum of unrounded
provincial projections vs BPS-published 284,438,800 (18 people);
regional populations are BPS projections; WB annual-average CPI 2.3%
is the World Bank country-sheet figure.

My own spot-checks (headlines, before the audit) all matched:
population 281.6m, GDP IDR 22,139tn / US$1,396.3bn, growth 5.03%,
inflation 1.57%, unemployment 4.91%, poverty 8.57%, life expectancy
74.15, HDI 75.02.

## Build and test evidence

- Build: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` — clean.
- Determinism: two fresh runs byte-identical (re-confirmed after the
  audit corrections).
- Gate shape: app 7 files / 50,634 B; dossier 471,255 B; screenshots
  within caps; vendor sha256 matches; zero network references.
- Render + interactions (headless Chrome 159, Playwright): all 5
  routes load with `window.__shotReady === true`, 0 JS errors, 0 px
  horizontal overflow at 390×844; regions sort/search/filter and
  trends tab switching verified in the browser.
- Data coherence: sector shares sum 95.7% true (95.8% as displayed)
  + 4.3 taxes = 100; age shares sum 100.00%; population trend
  strictly monotonic; trade surplus recomputed 266.5 − 235.2 = 31.3;
  poverty fall 2020→2024 = 1.62 points.
- Screenshots: rendered with the Playwright headless-shell pipeline
  (Chrome for Testing 159.0.8154.6), read back as images and visually
  confirmed. Starter recipe JPEGs kept at
  `screenshot-capture/stats-starter-placeholders/`.

## Data-source references (primary)

- BPS BRS No. 17/02/Th. XXVIII, 5 Feb 2025 (GDP, growth, sector Table 1)
- BPS BRS No. 01/01/Th. XXVIII, 2 Jan 2025 (inflation); No. 83/11/Th. XXVII, 5 Nov 2024 (unemployment); No. 07/01/Th. XXVIII, 15 Jan 2025 (poverty)
- BPS HDI 2024 release, 15 Nov 2024 (life expectancy 74.15, HDI 75.02)
- BPS *Produk Domestik Regional Bruto Provinsi-Provinsi di Indonesia Menurut Lapangan Usaha 2021–2025* (GRDP per capita, 2025 very preliminary)
- BPS *Proyeksi Penduduk Indonesia 2020–2050* (provincial populations, mid-2025)
- BPS *Analisis Komoditas Ekspor 2020–2024* (exports US$266.5bn); Feb 2026 BPS trade release (exports US$266.53bn, imports US$235.20bn, surplus US$31.33bn)
- World Bank API (api.worldbank.org): SP.POP.TOTL, NY.GDP.MKTP.CD, NY.GDP.PCAP.CD, SP.DYN.LE00.IN, SP.URB.TOTL.IN.ZS, IT.NET.USER.ZS; WB Indonesia country data sheet
- CEPII BACI via Innerkore (trade partners); UN WPP 2024 (age structure)

## What remains (each needs a separate owner approval)

1. **Create the GitHub repo** `acrobow/datanusa` (public) and push the
   entry files to it. Recommended now — the repo does not exist and
   the pre-submit check needs it. (The entry is already a local git
   repo with a `.gitignore` for `out/`; no remote is set and nothing
   has been pushed.)
2. **Pre-submit check** — `node cli/makefun.mjs check --kit . --repo acrobow/datanusa --transcripts ~/workspace/makefun/datanusa-transcripts.tar.gz` (run from inside the kit). This confirms the transcript gate and the repo checks.
3. **Submit** — one approval per submit attempt. Quota: 10/day, 20 total; the last submission before 2026-11-29T05:39:00Z is final.

Note: the transcript bundle was produced from the current entry
state (after the audit corrections). If the entry changes again
before submission, re-run the bundle so the transcripts match the
final build.
