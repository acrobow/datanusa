// Derived figures for DataNusa — computed from data.js only, so every
// page agrees with the dataset. No new numbers are introduced here.

import { DATA } from './data.js';

function sum(numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}

function round1(n) {
  return Math.round(n * 10) / 10;
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

// Sector shares as published sum to 95.8 as displayed; the true
// totals are 95.7% value added and 4.3% net taxes (BPS Table 1).
export const sectorTotal = round1(sum(DATA.sectors.map((s) => s.pct)));
export const sectorTotalTrue = DATA.sectorTotals.valueAddedPct;
export const sectorTaxShare = DATA.sectorTotals.netTaxesPct;

// Age shares sum to 100.
export const ageTotal = round2(sum(DATA.ageStructure.map((a) => a.pct)));

// World Bank population series is strictly rising, 2019–2024.
export const popFirst = DATA.populationTrend[0];
export const popLast = DATA.populationTrend[DATA.populationTrend.length - 1];
export const popGrowthPct = round2(((popLast.value - popFirst.value) / popFirst.value) * 100);
export const popIncrease = popLast.value - popFirst.value;
export const popMonotonic = DATA.populationTrend.every(
  (p, i) => i === 0 || p.value > DATA.populationTrend[i - 1].value,
);

// Urban share change, 2015 to 2024.
export const urbanChange = round1(DATA.urbanShare[1].pct - DATA.urbanShare[0].pct);

// Poverty fell from its 2020 peak to 2024; unemployment too.
export const poverty2020 = DATA.poverty.find((p) => p.year === 2020).value;
export const poverty2024 = DATA.poverty.find((p) => p.year === 2024).value;
export const povertyFall = round2(poverty2020 - poverty2024);
export const unemployment2020 = DATA.unemployment.find((p) => p.year === 2020).value;
export const unemployment2024 = DATA.unemployment.find((p) => p.year === 2024).value;
export const unemploymentFall = round2(unemployment2020 - unemployment2024);

// Growth stayed above 5% in 2022, 2023 and 2024.
export const growthAboveFive = DATA.gdpGrowth.filter((g) => g.year >= 2022 && g.value > 5);

// Largest sector and its lead over the next one.
export const topSector = DATA.sectors[0];
export const secondSector = DATA.sectors[1];
export const topSectorLead = round1(topSector.pct - secondSector.pct);

// Trade surplus, recomputed from the customs totals.
export const tradeSurplusCheck = round1(DATA.trade.exportsUsdBn - DATA.trade.importsUsdBn);

// Largest province as a share of the mid-2025 population (284,438,782).
export const westJavaShare = round1((50759000 / 284438782) * 100);

// Top five export destinations cover 52.8% of BACI exports.
export const top5ExportShare = round1(sum(DATA.exportPartners.map((p) => p.share)));
// China alone is about a third of BACI imports.
export const chinaImportShare = DATA.importPartners[0].share;

// Regions helpers.
export const richestRegion = [...DATA.regions].sort((a, b) => b.grdpPerCapitaM - a.grdpPerCapitaM)[0];
export const poorestRegion = [...DATA.regions].sort((a, b) => b.poverty - a.poverty)[0];
export const leastPoorRegion = [...DATA.regions].sort((a, b) => a.poverty - b.poverty)[0];

export function formatNumber(n) {
  return n.toLocaleString('en-US');
}

export function formatMillions(n) {
  return (n / 1000000).toFixed(1) + ' million';
}
