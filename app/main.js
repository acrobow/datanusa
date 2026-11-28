// DataNusa router and controls — hash routes for the five pages, plus the
// working controls: the regions table (sort, filter, search) and the trends
// series tabs. Renders, then marks the page ready for screenshots.

import { DATA } from './data.js';
import {
  renderEconomy,
  renderOverview,
  renderPopulation,
  renderRegions,
  renderTrends,
  regionsTableRows,
  trendChartHtml,
} from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('header nav a')];

const routes = {
  '/': renderOverview,
  '/population': renderPopulation,
  '/economy': renderEconomy,
  '/regions': renderRegions,
  '/trends': renderTrends,
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  return routes[hash] ? hash : '/';
}

// ---- Regions table state ----------------------------------------------
let regionSortKey = 'pop';
let regionSortDir = -1;
let regionFilter = 'all';
let regionQuery = '';

function regionFiltered() {
  let rows = [...DATA.regions];
  if (regionFilter === 'low') rows = rows.filter((r) => r.poverty < 6);
  if (regionFilter === 'mid') rows = rows.filter((r) => r.poverty >= 6 && r.poverty <= 9);
  if (regionFilter === 'high') rows = rows.filter((r) => r.poverty > 9);
  if (regionQuery) {
    const q = regionQuery.toLowerCase();
    rows = rows.filter((r) => r.name.toLowerCase().includes(q));
  }
  const key = regionSortKey;
  rows.sort((a, b) => {
    const av = key === 'name' ? a.name : key === 'grdp' ? a.grdpPerCapitaM : a[key];
    const bv = key === 'name' ? b.name : key === 'grdp' ? b.grdpPerCapitaM : b[key];
    if (av < bv) return -1 * regionSortDir;
    if (av > bv) return 1 * regionSortDir;
    return 0;
  });
  return rows;
}

function paintRegions() {
  const body = document.getElementById('regions-body');
  const count = document.getElementById('regions-count');
  if (!body) return;
  const rows = regionFiltered();
  body.innerHTML = rows.length
    ? regionsTableRows(rows)
    : '<tr><td colspan="4">No province matches that search.</td></tr>';
  if (count) count.textContent = `Showing ${rows.length} of ${DATA.regions.length} provinces.`;
  document.querySelectorAll('.sort-btn').forEach((btn) => {
    const active = btn.dataset.sort === regionSortKey;
    btn.textContent = btn.textContent.replace(/ [▲▼]$/, '');
    if (active) btn.textContent += regionSortDir === 1 ? ' ▲' : ' ▼';
  });
}

function wireRegions() {
  regionSortKey = 'pop';
  regionSortDir = -1;
  regionFilter = 'all';
  regionQuery = '';
  const search = document.getElementById('region-search');
  if (search) {
    search.addEventListener('input', () => {
      regionQuery = search.value.trim();
      paintRegions();
    });
  }
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      regionFilter = chip.dataset.filter;
      paintRegions();
    });
  });
  document.querySelectorAll('.sort-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      if (regionSortKey === key) {
        regionSortDir = -regionSortDir;
      } else {
        regionSortKey = key;
        regionSortDir = key === 'name' ? 1 : -1;
      }
      paintRegions();
    });
  });
  paintRegions();
}

// ---- Trends tabs --------------------------------------------------------
function wireTrends() {
  document.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const panel = document.getElementById('trend-panel');
      if (panel) panel.innerHTML = trendChartHtml(tab.dataset.series);
    });
  });
}

// ---- Router -------------------------------------------------------------
function render() {
  const route = currentRoute();
  const view = routes[route];
  app.innerHTML = view();
  navLinks.forEach((a) => {
    const target = a.getAttribute('href').replace(/^#/, '') || '/';
    a.classList.toggle('is-active', target === route);
    if (target === route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (route === '/regions') wireRegions();
  if (route === '/trends') wireTrends();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
