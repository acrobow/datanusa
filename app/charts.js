// Inline SVG charts for DataNusa — no library, no network. Two chart
// types cover the whole site: a line chart for year series and horizontal
// bars for shares and rankings. Both scale to their container.

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / (count - 1);
  const ticks = [];
  for (let i = 0; i < count; i++) ticks.push(min + step * i);
  return ticks;
}

// Line chart. points: [{year, value}]. valueLabel formats a point value.
export function lineChart(points, options) {
  const width = 640;
  const height = 260;
  const padL = 58;
  const padR = 14;
  const padT = 18;
  const padB = 30;
  const values = points.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  const span = max - min || 1;
  min = min - span * 0.15;
  max = max + span * 0.15;
  const color = (options && options.color) || '#a6192e';
  const format = (options && options.format) || ((v) => String(v));
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const x = (i) => padL + (innerW * i) / (points.length - 1);
  const y = (v) => padT + innerH * (1 - (v - min) / (max - min));
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const ticks = niceTicks(min, max, 4);
  const grid = ticks
    .map(
      (t) =>
        `<line x1="${padL}" y1="${y(t).toFixed(1)}" x2="${width - padR}" y2="${y(t).toFixed(1)}" stroke="#e7dfd3" stroke-width="1"/>` +
        `<text x="${padL - 8}" y="${(y(t) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#6b7280">${format(t)}</text>`,
    )
    .join('');
  const dots = points
    .map(
      (p, i) =>
        `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4" fill="${color}" stroke="#fff" stroke-width="1.5"/>` +
        `<text x="${x(i).toFixed(1)}" y="${(y(p.value) - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#1f2937">${format(p.value)}</text>`,
    )
    .join('');
  const years = points
    .map((p) => `<text x="${x(points.indexOf(p)).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#6b7280">${p.year}</text>`)
    .join('');
  return (
    `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Line chart, ${points[0].year} to ${points[points.length - 1].year}">` +
    grid +
    `<path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` +
    dots +
    years +
    `</svg>`
  );
}

// Horizontal bars. items: [{label, value, display}]. value is the bar
// length; display is the text shown at the end of the bar.
export function hbarChart(items, options) {
  const max = Math.max(...items.map((i) => i.value));
  const color = (options && options.color) || '#a6192e';
  const rows = items
    .map((item) => {
      const pct = Math.max(2, (item.value / max) * 100);
      const display = item.display !== undefined ? item.display : String(item.value);
      return (
        `<div class="bar-row">` +
        `<span class="bar-label">${item.label}</span>` +
        `<span class="bar-track"><span class="bar-fill" style="width:${pct.toFixed(1)}%;background:${color}"></span></span>` +
        `<span class="bar-value">${display}</span>` +
        `</div>`
      );
    })
    .join('');
  return `<div class="hbar-chart">${rows}</div>`;
}

// Small sparkline for the overview page. points: [{year, value}].
export function sparkline(points, color) {
  const width = 220;
  const height = 56;
  const values = points.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const x = (i) => 4 + ((width - 8) * i) / (points.length - 1);
  const y = (v) => 4 + (height - 10) * (1 - (v - min) / span);
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  return (
    `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Trend, ${points[0].year} to ${points[points.length - 1].year}">` +
    `<path d="${line}" fill="none" stroke="${color || '#a6192e'}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>` +
    `<circle cx="${x(points.length - 1).toFixed(1)}" cy="${y(values[values.length - 1]).toFixed(1)}" r="3.5" fill="${color || '#a6192e'}"/>` +
    `</svg>`
  );
}
