// DataNusa dataset — Indonesia in Numbers.
// Every figure below is verified against its stated source. Anchor year is
// 2024 unless a figure says otherwise. Nothing here is estimated by us.
//   BPS  = Statistics Indonesia (Badan Pusat Statistik)
//   WB   = World Bank (World Development Indicators)
//   BACI = CEPII BACI reconciled trade shares (shares only — never mixed
//          with BPS customs totals)
//   UN WPP = United Nations World Population Prospects, via the World Bank

export const DATA = {
  country: 'Indonesia',
  anchorYear: 2024,
  updated: 'November 2026',

  // ---- Country at a glance, 2024 -------------------------------------
  overview: [
    { key: 'population', label: 'Population', value: 281603800, display: '281.6 million', source: 'BPS, mid-year 2024', note: 'World Bank / UN figure is 283.5 million — different method, see Sources & notes.' },
    { key: 'gdpIdr', label: 'GDP, nominal', value: 22139.0, display: 'IDR 22,139 trillion', source: 'BPS, 2024', note: '' },
    { key: 'gdpUsd', label: 'GDP, nominal (USD)', value: 1396.3, display: 'US$1,396.3 billion', source: 'World Bank, 2024', note: '' },
    { key: 'gdpPerCapita', label: 'GDP per capita', value: 4925, display: 'US$4,925', source: 'World Bank, 2024', note: '' },
    { key: 'growth', label: 'Real GDP growth', value: 5.03, display: '5.03%', source: 'BPS, 2024', note: '' },
    { key: 'inflation', label: 'Inflation (Dec, year on year)', value: 1.57, display: '1.57%', source: 'BPS, Dec 2024', note: 'World Bank annual-average CPI is 2.3% — a different concept.' },
    { key: 'unemployment', label: 'Unemployment', value: 4.91, display: '4.91% of labour force', source: 'BPS Sakernas, Aug 2024', note: '' },
    { key: 'poverty', label: 'Poverty rate', value: 8.57, display: '8.57% of population', source: 'BPS Susenas, Sep 2024', note: '' },
    { key: 'lifeExpectancy', label: 'Life expectancy', value: 74.15, display: '74.15 years', source: 'BPS, 2024', note: 'World Bank figure is 71.3 years — different method; BPS shown.' },
    { key: 'hdi', label: 'Human Development Index', value: 75.02, display: '75.02 (0–100)', source: 'BPS, 2024', note: '' },
  ],

  // ---- Bonus indicators, 2024 ----------------------------------------
  bonus: [
    { label: 'Gini ratio', display: '0.379', source: 'BPS, 2024' },
    { label: 'Internet users', display: '72.8% of population', source: 'World Bank / ITU, 2024' },
    { label: 'Literacy, ages 15+', display: '96.67%', source: 'BPS Susenas, 2024' },
  ],

  // ---- Population trend: ONE series, World Bank SP.POP.TOTL ----------
  // Do not mix with BPS years — BPS mid-year 2024 is 281,603,800.
  populationTrend: [
    { year: 2019, value: 272489381 },
    { year: 2020, value: 274814866 },
    { year: 2021, value: 276758053 },
    { year: 2022, value: 278830529 },
    { year: 2023, value: 281190067 },
    { year: 2024, value: 283487931 },
  ],

  // ---- Age structure, 2024 (UN WPP / World Bank) ----------------------
  ageStructure: [
    { group: '0–14 years', pct: 24.6 },
    { group: '15–64 years', pct: 68.11 },
    { group: '65+ years', pct: 7.29 },
  ],

  // ---- Urban share of population (World Bank) -------------------------
  urbanShare: [
    { year: 2015, pct: 53.2 },
    { year: 2024, pct: 58.8 },
  ],

  // ---- Largest provinces, BPS mid-2025 --------------------------------
  largestProvinces: [
    { name: 'West Java', pop: 50759000 },
    { name: 'East Java', pop: 42089300 },
    { name: 'Central Java', pop: 38233900 },
    { name: 'North Sumatra', pop: 15785800 },
    { name: 'Banten', pop: 12537400 },
    { name: 'Jakarta', pop: 10678000 },
    { name: 'South Sulawesi', pop: 9563100 },
    { name: 'Lampung', pop: 9522900 },
    { name: 'South Sumatra', pop: 8928500 },
    { name: 'Riau', pop: 6811200 },
  ],

  // ---- Real GDP growth, % (BPS) ---------------------------------------
  gdpGrowth: [
    { year: 2019, value: 5.02 },
    { year: 2020, value: -2.07 },
    { year: 2021, value: 3.70 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
  ],

  // ---- Inflation, December year on year, % (BPS) ----------------------
  inflation: [
    { year: 2019, value: 2.72 },
    { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 },
    { year: 2024, value: 1.57 },
  ],

  // ---- Unemployment, % of labour force, August (BPS Sakernas) ---------
  unemployment: [
    { year: 2019, value: 5.23 },
    { year: 2020, value: 7.07 },
    { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 },
    { year: 2023, value: 5.32 },
    { year: 2024, value: 4.91 },
  ],

  // ---- Poverty, % of population, September (BPS Susenas) --------------
  poverty: [
    { year: 2019, value: 9.22 },
    { year: 2020, value: 10.19 },
    { year: 2021, value: 9.71 },
    { year: 2022, value: 9.57 },
    { year: 2023, value: 9.36 },
    { year: 2024, value: 8.57 },
  ],

  // ---- GDP by sector, % of GDP, 2024 (BPS) ---------------------------
  // These sum to 95.8% as displayed (95.7% before rounding). The
  // remaining ~4.3 points are net taxes on products (BPS Table 1:
  // Rp952.2tn of Rp22,139.0tn = 4.30%). Shares are shown as published,
  // not forced to 100%.
  // True totals, 2024 (BPS Table 1): value added Rp21,186.8tn of
  // Rp22,139.0tn GDP = 95.70%; net taxes on products Rp952.2tn = 4.30%.
  sectorTotals: { valueAddedPct: 95.7, netTaxesPct: 4.3 },
  sectors: [
    { name: 'Manufacturing', pct: 19.0 },
    { name: 'Wholesale & retail trade', pct: 13.1 },
    { name: 'Agriculture, forestry & fishing', pct: 12.6 },
    { name: 'Construction', pct: 10.1 },
    { name: 'Mining & quarrying', pct: 9.2 },
    { name: 'Transportation & warehousing', pct: 6.1 },
    { name: 'Information & communication', pct: 4.3 },
    { name: 'Financial & insurance', pct: 4.2 },
    { name: 'Public administration', pct: 3.0 },
    { name: 'Education', pct: 2.8 },
    { name: 'Accommodation & food service', pct: 2.6 },
    { name: 'Real estate', pct: 2.4 },
    { name: 'Other services', pct: 2.1 },
    { name: 'Business services', pct: 1.9 },
    { name: 'Health & social work', pct: 1.3 },
    { name: 'Electricity & gas', pct: 1.0 },
    { name: 'Water supply', pct: 0.1 },
  ],

  // ---- Trade, 2024 (BPS customs totals, revised Feb 2026 release) -----
  trade: {
    exportsUsdBn: 266.5,
    importsUsdBn: 235.2,
    surplusUsdBn: 31.3,
    source: 'BPS customs, 2024',
  },

  // Partner tables are CEPII BACI reconciled SHARES. They are not BPS
  // customs values and must not be read as shares of the BPS totals above.
  exportPartners: [
    { country: 'China', share: 22.5, valueUsdBn: 68.0 },
    { country: 'United States', share: 9.8, valueUsdBn: 29.7 },
    { country: 'India', share: 8.1, valueUsdBn: 24.4 },
    { country: 'Japan', share: 7.4, valueUsdBn: 22.4 },
    { country: 'Singapore', share: 5.0, valueUsdBn: 15.1 },
  ],
  importPartners: [
    { country: 'China', share: 32.4, valueUsdBn: 75.0 },
    { country: 'Singapore', share: 9.0, valueUsdBn: 20.9 },
    { country: 'Japan', share: 6.2, valueUsdBn: 14.2 },
    { country: 'United States', share: 5.0, valueUsdBn: 11.7 },
    { country: 'Malaysia', share: 4.6, valueUsdBn: 10.8 },
  ],

  // ---- Regions: 12 provinces, all columns 2025 -----------------------
  // Population: BPS mid-2025. GRDP per capita: BPS 2025, very preliminary.
  // Poverty: BPS Susenas, March 2025. National poverty, March 2025: 8.47%.
  nationalPovertyMar2025: 8.47,
  regions: [
    { name: 'West Java', pop: 50759000, grdpPerCapitaM: 59.865, poverty: 7.02 },
    { name: 'East Java', pop: 42089300, grdpPerCapitaM: 80.856, poverty: 9.50 },
    { name: 'Central Java', pop: 38233900, grdpPerCapitaM: 50.824, poverty: 9.48 },
    { name: 'North Sumatra', pop: 15785800, grdpPerCapitaM: 78.310, poverty: 7.36 },
    { name: 'Banten', pop: 12537400, grdpPerCapitaM: 74.673, poverty: 5.63 },
    { name: 'Jakarta', pop: 10678000, grdpPerCapitaM: 367.687, poverty: 4.28 },
    { name: 'South Sulawesi', pop: 9563100, grdpPerCapitaM: 78.748, poverty: 7.60 },
    { name: 'Lampung', pop: 9522900, grdpPerCapitaM: 55.009, poverty: 10.00 },
    { name: 'South Sumatra', pop: 8928500, grdpPerCapitaM: 80.663, poverty: 10.15 },
    { name: 'Riau', pop: 6811200, grdpPerCapitaM: 176.385, poverty: 6.16 },
    { name: 'West Sumatra', pop: 5914300, grdpPerCapitaM: 59.549, poverty: 5.35 },
    { name: 'Bali', pop: 4461300, grdpPerCapitaM: 72.658, poverty: 3.72 },
  ],

  // ---- 2025 at a glance (clearly labelled, never mixed into 2024 charts)
  note2025: [
    { label: 'Population', display: '284,438,782', source: 'BPS, mid-2025' },
    { label: 'GDP, nominal', display: 'IDR 23,821.1 trillion', source: 'BPS, 2025' },
    { label: 'Real GDP growth', display: '5.11%', source: 'BPS, 2025' },
    { label: 'GDP per capita', display: 'US$5,083', source: 'BPS, 2025' },
    { label: 'Inflation (Dec, year on year)', display: '2.92%', source: 'BPS, Dec 2025' },
    { label: 'Unemployment', display: '4.85%', source: 'BPS Sakernas, Aug 2025' },
    { label: 'Poverty rate', display: '8.25%', source: 'BPS Susenas, Sep 2025' },
    { label: 'Life expectancy', display: '74.47 years', source: 'BPS, 2025' },
    { label: 'Human Development Index', display: '75.90 (0–100)', source: 'BPS, 2025' },
  ],

  // ---- Sources & notes, shown on the site -----------------------------
  sourceNotes: [
    'Population: BPS mid-year 2024 counts 281,603,800 people; the World Bank / UN series counts 283,487,931 for 2024. The two differ by method and coverage, so this site never mixes them in one chart — the trend chart is the World Bank series only.',
    'Life expectancy: BPS reports 74.15 years for 2024; the World Bank reports 71.3 years. Different methods — this site shows the BPS figure.',
    'GDP by sector: the 17 published sector shares sum to 95.7% of GDP (95.8% as displayed, because each share is rounded). The remaining ~4.3 percentage points are net taxes on products (BPS Table 1: Rp952.2 trillion of Rp22,139.0 trillion). Shares are shown as published, not forced to 100%.',
    'Trade partners: the partner tables use CEPII BACI reconciled shares and values. They are a different reconciliation from BPS customs totals (exports US$266.5bn, imports US$235.2bn) and must not be read as shares of those totals.',
    'Regions: GRDP per capita for 2025 is BPS data marked very preliminary. Poverty is BPS Susenas, March 2025; the national poverty rate that month was 8.47%.',
    'Inflation: the headline figure is the December year-on-year rate from BPS (1.57% in 2024). The World Bank annual-average CPI figure (2.3% in 2024) is a different concept.',
    'Age structure: UN World Population Prospects via the World Bank, 2024. The three shares sum to 100.00%.',
  ],
};
