#!/usr/bin/env node
// Renders the live contribution telemetry panel (totals, streaks, 52-week grid)
// from the JSON produced by tools/fetch-telemetry.mjs.
//
// Uses literal hex SVG attributes (compatible with every SVG 1.1 renderer) plus
// optional prefers-color-scheme CSS class overrides on telemetry.svg, and emits
// explicit telemetry-dark.svg and telemetry-light.svg siblings in dist/.
//
//   node tools/build-telemetry.mjs dist/telemetry.json dist/telemetry.svg

import fs from "node:fs";
import path from "node:path";
import { FONT_MONO, FONT_SANS, THEMES, esc, head, writeSvg } from "./lib.mjs";

const [, , inPath = "dist/telemetry.json", outPath = "dist/telemetry.svg"] = process.argv;
const d = JSON.parse(fs.readFileSync(inPath, "utf8"));

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmtFull = (iso) => {
  if (!iso) return "—";
  const [y, m, day] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${day}, ${y}`;
};
const fmtMonthYear = (iso) => {
  if (!iso) return "—";
  const [y, m] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
};
const fmtShort = (iso) => {
  if (!iso) return "—";
  const [, m, day] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${day}`;
};
const num = (n) => Number(n || 0).toLocaleString("en-US");

function paletteCssRules(T) {
  return `
      .t-card { fill: ${T.card}; stroke: ${T.border}; }
      .t-div { stroke: ${T.divider}; }
      .t-ink { fill: ${T.ink}; }
      .t-muted { fill: ${T.muted}; }
      .t-dim { fill: ${T.dim}; }
      .t-accent { fill: ${T.blue}; }
      .t-emerald { fill: ${T.emerald}; }
      .t-h0 { fill: ${T.heat0}; }
      .t-h1 { fill: ${T.heat1}; }
      .t-h2 { fill: ${T.heat2}; }
      .t-h3 { fill: ${T.heat3}; }
      .t-h4 { fill: ${T.heat4}; }`;
}

function renderTelemetry(mode = "adaptive") {
  const W = 960, H = 286;
  const base = mode === "light" ? THEMES.light : THEMES.dark;
  const mediaOverride =
    mode === "adaptive"
      ? `@media (prefers-color-scheme: light) { ${paletteCssRules(THEMES.light)} }`
      : "";

  const stamp = d.generatedAt ? d.generatedAt.replace("T", " ").slice(0, 16) + " UTC" : "LIVE";

  // Top 3 stat columns
  const stats = [
    {
      v: num(d.total),
      k: "TOTAL CONTRIBUTIONS",
      s: `${fmtMonthYear(d.firstDate)} – Present`,
      accent: false,
    },
    {
      v: num(d.yearTotal),
      k: "LAST 52 WEEKS",
      s: "Rolling 12-month commits, PRs & issues",
      accent: false,
    },
    {
      v: `${num(d.current.length)}d`,
      k: "CURRENT STREAK",
      s: d.current.length
        ? `${fmtShort(d.current.start)} – ${fmtShort(d.current.end)}  ·  Longest: ${num(d.longest.length)}d`
        : `Longest streak: ${num(d.longest.length)} days (${fmtFull(d.longest.start)})`,
      accent: true,
    },
  ];

  const colX = [32, 344, 656];
  let statSvg = "";
  stats.forEach((s, i) => {
    const x = colX[i];
    if (i > 0) {
      statSvg += `<line class="t-div" x1="${x - 20}" y1="58" x2="${x - 20}" y2="114" stroke="${base.divider}" stroke-width="1"/>`;
    }
    statSvg += `<text class="mono t-muted" x="${x}" y="68" font-size="9.5" font-weight="600" fill="${base.muted}" letter-spacing="0.06em">${esc(s.k)}</text>`;
    statSvg += `<text class="sans tnum ${s.accent ? "t-accent" : "t-ink"}" x="${x}" y="95" font-size="24" font-weight="700" fill="${s.accent ? base.blue : base.ink}" letter-spacing="-0.02em">${esc(s.v)}</text>`;
    statSvg += `<text class="mono t-dim" x="${x}" y="112" font-size="10.5" fill="${base.dim}">${esc(s.s)}</text>`;
  });

  // 53-week x 7-day heatmap
  const heats = [base.heat0, base.heat1, base.heat2, base.heat3, base.heat4];
  const cell = 13, gap = 3, step = cell + gap; // 53*16 - 3 = 845px
  const gx = 83, gy = 148;
  let grid = "";
  d.weeks.forEach((week, wi) => {
    week.forEach((day, di) => {
      if (!day) return;
      const x = gx + wi * step;
      const y = gy + di * step;
      const lvl = Math.max(0, Math.min(4, day.l || 0));
      grid += `<rect class="t-h${lvl}" x="${x}" y="${y}" width="${cell}" height="${cell}" rx="2.5" fill="${heats[lvl]}"/>`;
    });
  });

  // Day-of-week labels
  const dayLabels = [
    { idx: 1, label: "Mon" },
    { idx: 3, label: "Wed" },
    { idx: 5, label: "Fri" },
  ];
  let dowSvg = "";
  for (const dl of dayLabels) {
    dowSvg += `<text class="mono t-dim" x="32" y="${gy + dl.idx * step + 10}" font-size="9.5" fill="${base.dim}">${dl.label}</text>`;
  }

  // Month labels along top of heatmap
  let months = "";
  let lastM = null;
  let lastLabelX = -100;
  d.weeks.forEach((week, wi) => {
    const first = week.find(Boolean);
    if (!first) return;
    const m = Number(first.d.slice(5, 7));
    if (m !== lastM) {
      const mx = gx + wi * step;
      if (mx - lastLabelX >= 28) {
        months += `<text class="mono t-dim" x="${mx}" y="${gy - 7}" font-size="9.5" fill="${base.dim}">${MONTHS[m - 1]}</text>`;
        lastLabelX = mx;
      }
      lastM = m;
    }
  });

  // Legend at bottom right
  const legY = gy + 7 * step + 7; // 267
  const legStartX = W - 32 - (5 * step - gap) - 36;
  let legend = `<text class="mono t-dim" x="${legStartX - 8}" y="${legY + 9.5}" font-size="9.5" fill="${base.dim}" text-anchor="end">Less</text>`;
  for (let l = 0; l <= 4; l++) {
    legend += `<rect class="t-h${l}" x="${legStartX + l * step}" y="${legY}" width="${cell - 1}" height="${cell - 1}" rx="2.5" fill="${heats[l]}"/>`;
  }
  legend += `<text class="mono t-dim" x="${W - 32}" y="${legY + 9.5}" font-size="9.5" fill="${base.dim}" text-anchor="end">More</text>`;

  return `${head(
    W,
    H,
    "GitHub Contribution Activity",
    `${num(d.total)} total contributions since ${fmtFull(d.firstDate)}. ${num(d.yearTotal)} contributions in the last 52 weeks. Current streak ${d.current.length} days, longest streak ${d.longest.length} days.`
  )}
  <style>
    .sans { font-family: ${FONT_SANS}; }
    .mono { font-family: ${FONT_MONO}; font-variant-numeric: tabular-nums; }
    .tnum { font-variant-numeric: tabular-nums; }
    ${mediaOverride}
  </style>

  <rect class="t-card" x="1" y="1" width="${W - 2}" height="${H - 2}" rx="12" fill="${base.card}" stroke="${base.border}" stroke-width="1"/>

  <!-- Header -->
  <circle class="t-emerald" cx="37" cy="27" r="3" fill="${base.emerald}"/>
  <text class="mono t-ink" x="47" y="30.5" font-size="10" font-weight="600" fill="${base.ink}" letter-spacing="0.06em">CONTRIBUTION TELEMETRY</text>
  <text class="mono t-muted" x="206" y="30.5" font-size="10" fill="${base.muted}">·  GitHub GraphQL (public + private commits)</text>
  <text class="mono t-dim" x="${W - 32}" y="30.5" font-size="9.5" fill="${base.dim}" text-anchor="end">Synced ${esc(stamp)}</text>

  <line class="t-div" x1="32" y1="44" x2="${W - 32}" y2="44" stroke="${base.divider}" stroke-width="1"/>
  ${statSvg}
  <line class="t-div" x1="32" y1="126" x2="${W - 32}" y2="126" stroke="${base.divider}" stroke-width="1"/>

  ${months}
  ${dowSvg}
  ${grid}
  <text class="mono t-dim" x="32" y="${legY + 9.5}" font-size="9.5" fill="${base.dim}">52-week contribution calendar (America/Vancouver)</text>
  ${legend}
</svg>`;
}

writeSvg(outPath, renderTelemetry("adaptive"));

if (path.basename(outPath) === "telemetry.svg") {
  const dir = path.dirname(outPath);
  writeSvg(path.join(dir, "telemetry-dark.svg"), renderTelemetry("dark"));
  writeSvg(path.join(dir, "telemetry-light.svg"), renderTelemetry("light"));
}
