// Page renderers for DataNusa — one function per hash route. Each page
// shows its figures with source and year, and nothing else is invented.

import { DATA } from './data.js';
import {
  ageTotal, formatMillions, formatNumber, growthAboveFive, popGrowthPct,
  popIncrease, povertyFall, sectorTaxShare, sectorTotalTrue, top5ExportShare,
  topSector, tradeSurplusCheck, unemploymentFall, urbanChange, westJavaShare,
} from './store.js';
import { hbarChart, lineChart, sparkline } from './charts.js';

function sourceLine(source) {
  return `<p class="src">Source: ${source}</p>`;
}

function kpiCard(item) {
  return (
    `<article class="kpi"><p class="kpi-label">${item.label}</p>` +
    `<p class="kpi-value">${item.display}</p>` +
    `<p class="kpi-src">${item.source}</p>` +
    (item.note ? `<p class="kpi-note">${item.note}</p>` : '') +
    `</article>`
  );
}

function sourcesSection() {
  const items = DATA.sourceNotes.map((n) => `<li>${n}</li>`).join('');
  return (
    `<section class="card sources"><h2>Sources &amp; notes</h2>` +
    `<p>Anchor year is 2024 unless a figure says otherwise. BPS is Statistics Indonesia; WB is the World Bank.</p>` +
    `<ol>${items}</ol></section>`
  );
}

// ---- Overview ----------------------------------------------------------
export function renderOverview() {
  const cards = DATA.overview.map(kpiCard).join('');
  const bonus = DATA.bonus
    .map((b) => `<li><strong>${b.display}</strong> — ${b.label} <span class="src-inline">(${b.source})</span></li>`)
    .join('');
  const topRegions = DATA.largestProvinces.slice(0, 5)
    .map((p) => `<tr><td>${p.name}</td><td class="num">${formatNumber(p.pop)}</td></tr>`)
    .join('');
  const note2025 = DATA.note2025
    .map((n) => `<li><strong>${n.display}</strong> — ${n.label} <span class="src-inline">(${n.source})</span></li>`)
    .join('');
  return `
  <section class="hero">
    <h1>Indonesia in numbers</h1>
    <p class="lede">The country at a glance: 281.6 million people, a US$1,396.3 billion economy, and a poverty rate at its lowest in the series. Every figure below carries its source and year.</p>
    <p class="hero-meta">Anchor year 2024 &middot; Sources: BPS (Statistics Indonesia) and the World Bank &middot; Updated November 2026</p>
  </section>
  <section class="kpi-grid" aria-label="Key indicators, 2024">${cards}</section>
  <section class="card-row">
    <article class="card">
      <h2>Population is still growing</h2>
      <p class="big-stat">${formatMillions(popIncrease)} more people</p>
      <p>World Bank population rose from 272.5 million in 2019 to 283.5 million in 2024 — up ${popGrowthPct}% in five years.</p>
      ${sparkline(DATA.populationTrend, '#a6192e')}
      ${sourceLine('World Bank, SP.POP.TOTL, 2019–2024')}
      <p><a href="#/population">Population &amp; demographics &rarr;</a></p>
    </article>
    <article class="card">
      <h2>Growth held above 5%</h2>
      <p class="big-stat">${growthAboveFive.map((g) => g.year).join(', ')}: over 5% each year</p>
      <p>Real GDP grew 5.31% in 2022, 5.05% in 2023 and 5.03% in 2024, after the 2.07% contraction of 2020.</p>
      ${sparkline(DATA.gdpGrowth, '#1f4e79')}
      ${sourceLine('BPS, 2019–2024')}
      <p><a href="#/economy">Economy &rarr;</a></p>
    </article>
    <article class="card">
      <h2>Poverty fell from its 2020 peak</h2>
      <p class="big-stat">Down ${povertyFall} points since 2020</p>
      <p>The poverty rate fell from 10.19% in September 2020 to 8.57% in September 2024, and unemployment fell ${unemploymentFall} points over the same span.</p>
      ${sparkline(DATA.poverty, '#2e7d32')}
      ${sourceLine('BPS Susenas, September 2019–2024')}
      <p><a href="#/trends">Trends &amp; comparisons &rarr;</a></p>
    </article>
  </section>
  <section class="card-row">
    <article class="card">
      <h2>Also in 2024</h2>
      <ul class="plain-list">${bonus}</ul>
      <p>Manufacturing is the largest sector of the economy at ${topSector.pct}% of GDP, and the urban share reached 58.8% — up ${urbanChange} points since 2015.</p>
    </article>
    <article class="card">
      <h2>Largest provinces</h2>
      <table class="mini-table">
        <thead><tr><th>Province</th><th class="num">Population</th></tr></thead>
        <tbody>${topRegions}</tbody>
      </table>
      ${sourceLine('BPS, mid-2025')}
      <p>West Java alone holds ${westJavaShare}% of the country&rsquo;s people. <a href="#/regions">All 12 provinces &rarr;</a></p>
    </article>
    <article class="card note-2025">
      <h2>2025, in brief</h2>
      <p class="src">Clearly labelled — these figures are not mixed into any 2024 chart.</p>
      <ul class="plain-list">${note2025}</ul>
    </article>
  </section>
  ${sourcesSection()}`;
}

// ---- Population --------------------------------------------------------
export function renderPopulation() {
  const ageBars = hbarChart(
    DATA.ageStructure.map((a) => ({ label: a.group, value: a.pct, display: a.pct.toFixed(2) + '%' })),
    { color: '#1f4e79' },
  );
  const urbanBars = hbarChart(
    DATA.urbanShare.map((u) => ({ label: String(u.year), value: u.pct, display: u.pct.toFixed(1) + '%' })),
    { color: '#a6192e' },
  );
  const provinces = DATA.largestProvinces
    .map((p, i) => `<tr><td>${i + 1}</td><td>${p.name}</td><td class="num">${formatNumber(p.pop)}</td></tr>`)
    .join('');
  return `
  <section class="page-head">
    <h1>Population &amp; demographics</h1>
    <p class="lede">Indonesia&rsquo;s population keeps growing, is mostly of working age, and is steadily more urban.</p>
  </section>
  <section class="card">
    <h2>Population trend, 2019–2024</h2>
    <p>World Bank population: 272.5 million in 2019 to 283.5 million in 2024. This is one series — the World Bank&rsquo;s — so the years are comparable. The BPS mid-year 2024 count (281.6 million) is a different method and is not plotted here.</p>
    ${lineChart(DATA.populationTrend, { color: '#a6192e', format: (v) => (v / 1000000).toFixed(0) + 'm' })}
    ${sourceLine('World Bank, SP.POP.TOTL, 2019–2024')}
  </section>
  <section class="card-row">
    <article class="card">
      <h2>Age structure, 2024</h2>
      <p>Two in three Indonesians are of working age (15–64). The three shares sum to ${ageTotal.toFixed(2)}%.</p>
      ${ageBars}
      ${sourceLine('UN World Population Prospects via the World Bank, 2024')}
    </article>
    <article class="card">
      <h2>Urban share of population</h2>
      <p>The urban share rose ${urbanChange} percentage points in nine years — from just over half the population to nearly three in five.</p>
      ${urbanBars}
      ${sourceLine('World Bank, 2015 and 2024')}
    </article>
  </section>
  <section class="card">
    <h2>Largest provinces</h2>
    <p>West Java (50.8 million) leads East Java (42.1 million) and Central Java (38.2 million). Together the top three hold over 130 million people.</p>
    <table class="data-table">
      <thead><tr><th>#</th><th>Province</th><th class="num">Population</th></tr></thead>
      <tbody>${provinces}</tbody>
    </table>
    ${sourceLine('BPS, mid-2025')}
  </section>
  ${sourcesSection()}`;
}

// ---- Economy -----------------------------------------------------------
export function renderEconomy() {
  const sectorBars = hbarChart(
    DATA.sectors.map((s) => ({ label: s.name, value: s.pct, display: s.pct.toFixed(1) + '%' })),
    { color: '#a6192e' },
  );
  const exportRows = DATA.exportPartners
    .map((p) => `<tr><td>${p.country}</td><td class="num">${p.share.toFixed(1)}%</td><td class="num">US$${p.valueUsdBn.toFixed(1)}bn</td></tr>`)
    .join('');
  const importRows = DATA.importPartners
    .map((p) => `<tr><td>${p.country}</td><td class="num">${p.share.toFixed(1)}%</td><td class="num">US$${p.valueUsdBn.toFixed(1)}bn</td></tr>`)
    .join('');
  return `
  <section class="page-head">
    <h1>Economy</h1>
    <p class="lede">A US$1,396.3 billion economy in 2024 (World Bank), growing 5.03% in real terms (BPS), with manufacturing as its largest sector.</p>
  </section>
  <section class="card-row">
    <article class="card">
      <h2>Real GDP growth, 2019–2024</h2>
      <p>The 2020 contraction (−2.07%) is the only fall in the series; growth has been above 5% in every year since 2022.</p>
      ${lineChart(DATA.gdpGrowth, { color: '#1f4e79', format: (v) => v.toFixed(1) + '%' })}
      ${sourceLine('BPS, 2019–2024')}
    </article>
    <article class="card">
      <h2>Inflation, December year on year</h2>
      <p>Inflation spiked to 5.51% in December 2022, then fell to 1.57% by December 2024 — the lowest December reading in the series.</p>
      ${lineChart(DATA.inflation, { color: '#a6192e', format: (v) => v.toFixed(2) + '%' })}
      ${sourceLine('BPS, December 2019–2024')}
    </article>
  </section>
  <section class="card">
    <h2>GDP by sector, 2024</h2>
    <p>Manufacturing (19.0%) leads wholesale &amp; retail trade (13.1%) and agriculture, forestry &amp; fishing (12.6%). The shares sum to ${sectorTotalTrue.toFixed(1)}% of GDP — the remaining ${sectorTaxShare.toFixed(1)} points are net taxes on products, which is why they do not add to 100%.</p>
    ${sectorBars}
    ${sourceLine('BPS, 2024, % of GDP')}
  </section>
  <section class="card-row">
    <article class="card">
      <h2>Unemployment, August</h2>
      <p>Unemployment peaked at 7.07% in August 2020 and has fallen every year since, to 4.91% in August 2024.</p>
      ${lineChart(DATA.unemployment, { color: '#6d28d9', format: (v) => v.toFixed(2) + '%' })}
      ${sourceLine('BPS Sakernas, August 2019–2024')}
    </article>
    <article class="card">
      <h2>Poverty rate, September</h2>
      <p>Poverty peaked at 10.19% in September 2020 and fell to 8.57% by September 2024 — the lowest in the series.</p>
      ${lineChart(DATA.poverty, { color: '#2e7d32', format: (v) => v.toFixed(2) + '%' })}
      ${sourceLine('BPS Susenas, September 2019–2024')}
    </article>
  </section>
  <section class="card">
    <h2>Trade, 2024</h2>
    <div class="trade-stats">
      <div><p class="kpi-label">Exports</p><p class="big-stat">US$${DATA.trade.exportsUsdBn.toFixed(1)}bn</p></div>
      <div><p class="kpi-label">Imports</p><p class="big-stat">US$${DATA.trade.importsUsdBn.toFixed(1)}bn</p></div>
      <div><p class="kpi-label">Goods surplus</p><p class="big-stat">US$${tradeSurplusCheck.toFixed(1)}bn</p></div>
    </div>
    ${sourceLine('BPS customs, 2024 — surplus recomputed from exports minus imports')}
  </section>
  <section class="card-row">
    <article class="card">
      <h2>Top export destinations</h2>
      <p class="src">CEPII BACI reconciled shares — not shares of the BPS customs total above.</p>
      <table class="data-table">
        <thead><tr><th>Destination</th><th class="num">Share</th><th class="num">Value</th></tr></thead>
        <tbody>${exportRows}</tbody>
      </table>
      <p>The top five destinations cover ${top5ExportShare}% of BACI exports; China alone takes 22.5%.</p>
    </article>
    <article class="card">
      <h2>Top import origins</h2>
      <p class="src">CEPII BACI reconciled shares — not shares of the BPS customs total above.</p>
      <table class="data-table">
        <thead><tr><th>Origin</th><th class="num">Share</th><th class="num">Value</th></tr></thead>
        <tbody>${importRows}</tbody>
      </table>
      <p>China supplies 32.4% of BACI imports — nearly a third, and more than the next four origins combined.</p>
    </article>
  </section>
  ${sourcesSection()}`;
}

// ---- Regions -----------------------------------------------------------
// The table body is re-rendered by main.js when the visitor sorts, filters
// or searches, so the rows live in their own function.
export function regionsTableRows(rows) {
  return rows
    .map(
      (r) =>
        `<tr><td>${r.name}</td><td class="num">${formatNumber(r.pop)}</td>` +
        `<td class="num"><span class="cur">IDR </span>${r.grdpPerCapitaM.toFixed(3)}m</td>` +
        `<td class="num">${r.poverty.toFixed(2)}%</td></tr>`,
    )
    .join('');
}

export function renderRegions() {
  return `
  <section class="page-head">
    <h1>Regions</h1>
    <p class="lede">Twelve provinces, one year for every column: population is BPS mid-2025, GRDP per capita is BPS 2025 (very preliminary), and poverty is BPS Susenas, March 2025. National poverty that month was ${DATA.nationalPovertyMar2025}%.</p>
  </section>
  <section class="card">
    <h2>Provinces compared</h2>
    <div class="table-tools">
      <label class="search-label">Search <input id="region-search" type="search" placeholder="Type a province name…" aria-label="Search provinces"></label>
      <div class="filter-group" role="group" aria-label="Filter by poverty rate">
        <button type="button" class="chip is-active" data-filter="all">All 12</button>
        <button type="button" class="chip" data-filter="low">Poverty under 6%</button>
        <button type="button" class="chip" data-filter="mid">Poverty 6–9%</button>
        <button type="button" class="chip" data-filter="high">Poverty over 9%</button>
      </div>
      <p class="tool-hint">Click a column heading to sort. Click again to reverse.</p>
    </div>
    <div class="table-scroll">
      <table class="data-table sortable">
        <thead><tr>
          <th><button type="button" class="sort-btn" data-sort="name">Province</button></th>
          <th class="num"><button type="button" class="sort-btn" data-sort="pop">Population, 2025</button></th>
          <th class="num"><button type="button" class="sort-btn" data-sort="grdp">GRDP per capita (IDR m), 2025</button></th>
          <th class="num"><button type="button" class="sort-btn" data-sort="poverty">Poverty %</button></th>
        </tr></thead>
        <tbody id="regions-body">${regionsTableRows(DATA.regions)}</tbody>
      </table>
    </div>
    <p id="regions-count" class="src">Showing 12 of 12 provinces.</p>
    <p>Jakarta&rsquo;s GRDP per capita (IDR 367.687 million) is about twice the next province in the table, Riau (IDR 176.385 million) — the capital&rsquo;s economy is an outlier. Bali has the lowest poverty in the table at 3.72%; South Sumatra the highest at 10.15%.</p>
    ${sourceLine('Population: BPS mid-2025. GRDP per capita: BPS 2025, very preliminary. Poverty: BPS Susenas, March 2025.')}
  </section>
  ${sourcesSection()}`;
}

// ---- Trends ------------------------------------------------------------
export const TREND_SERIES = {
  population: { title: 'Population', unit: 'people', source: 'World Bank, SP.POP.TOTL, 2019–2024', format: (v) => (v / 1000000).toFixed(1) + 'm', color: '#a6192e' },
  growth: { title: 'Real GDP growth', unit: '%', source: 'BPS, 2019–2024', format: (v) => v.toFixed(2) + '%', color: '#1f4e79' },
  inflation: { title: 'Inflation, December year on year', unit: '%', source: 'BPS, December 2019–2024', format: (v) => v.toFixed(2) + '%', color: '#a6192e' },
  unemployment: { title: 'Unemployment, August', unit: '% of labour force', source: 'BPS Sakernas, August 2019–2024', format: (v) => v.toFixed(2) + '%', color: '#6d28d9' },
  poverty: { title: 'Poverty rate, September', unit: '% of population', source: 'BPS Susenas, September 2019–2024', format: (v) => v.toFixed(2) + '%', color: '#2e7d32' },
};

export function trendChartHtml(key) {
  const series = TREND_SERIES[key];
  const points = key === 'population' ? DATA.populationTrend : DATA[key === 'growth' ? 'gdpGrowth' : key];
  const first = points[0];
  const last = points[points.length - 1];
  const change = key === 'population'
    ? `+${formatMillions(last.value - first.value)} (${popGrowthPct}%)`
    : `${last.value >= first.value ? '+' : ''}${(last.value - first.value).toFixed(2)} points`;
  return `
    <h2 id="trend-title">${series.title}</h2>
    <p>From <strong>${series.format(first.value)}</strong> in ${first.year} to <strong>${series.format(last.value)}</strong> in ${last.year} — a change of ${change}.</p>
    ${lineChart(points, { color: series.color, format: series.format })}
    ${sourceLine(series.source)}`;
}

export function renderTrends() {
  const tabs = Object.entries(TREND_SERIES)
    .map(([key, s], i) => `<button type="button" class="tab${i === 0 ? ' is-active' : ''}" data-series="${key}">${s.title}</button>`)
    .join('');
  return `
  <section class="page-head">
    <h1>Trends &amp; comparisons</h1>
    <p class="lede">Six years of Indonesia, side by side. Switch series below — every chart covers 2019–2024, and every figure carries its source.</p>
  </section>
  <section class="card">
    <div class="tab-row" role="tablist" aria-label="Choose a series">${tabs}</div>
    <div id="trend-panel">${trendChartHtml('population')}</div>
  </section>
  <section class="card">
    <h2>What the numbers say</h2>
    <ol class="insights">
      <li><strong>Poverty fell from its pandemic peak.</strong> The rate rose to 10.19% in September 2020, then fell every year after to 8.57% in September 2024 — down ${povertyFall} points from the peak. <span class="src-inline">(BPS Susenas)</span></li>
      <li><strong>Growth stayed above 5% for three straight years.</strong> Real GDP grew 5.31% in 2022, 5.05% in 2023 and 5.03% in 2024, after the −2.07% contraction of 2020. <span class="src-inline">(BPS)</span></li>
      <li><strong>Manufacturing is the engine.</strong> At 19.0% of GDP it is the largest sector, ahead of wholesale &amp; retail trade at 13.1% — and the sector shares leave about 4.3 points of net taxes on products. <span class="src-inline">(BPS, 2024)</span></li>
      <li><strong>Unemployment has fallen every year since 2020.</strong> From 7.07% in August 2020 to 4.91% in August 2024, a fall of ${unemploymentFall} points. <span class="src-inline">(BPS Sakernas)</span></li>
      <li><strong>Indonesia is becoming more urban.</strong> The urban share rose from 53.2% in 2015 to 58.8% in 2024, while the population grew by ${formatMillions(popIncrease)} over 2019–2024. <span class="src-inline">(World Bank)</span></li>
      <li><strong>Trade runs a surplus, and China dominates both sides of it.</strong> Goods exports of US$266.5bn against imports of US$235.2bn left a surplus of about US$31.3bn in 2024; China takes 22.5% of BACI exports and supplies 32.4% of BACI imports. <span class="src-inline">(BPS customs; CEPII BACI)</span></li>
    </ol>
  </section>
  ${sourcesSection()}`;
}
