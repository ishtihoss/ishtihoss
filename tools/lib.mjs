// Shared helpers for the profile graphics generators: dual-theme palettes
// (light editorial paper + dark obsidian slate), crisp native SVG typography,
// precision layout primitives, and file output.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const here = path.dirname(fileURLToPath(import.meta.url));

export const THEMES = {
  dark: {
    name: "dark",
    canvas: "#0D1117",
    card: "#11161F",
    surface: "#161D29",
    surface2: "#1B2433",
    border: "#253041",
    borderStrong: "#334258",
    divider: "#1E2736",
    ink: "#F1F5F9",
    secondary: "#CBD5E1",
    muted: "#8B9BB0",
    dim: "#607086",
    blue: "#60A5FA",
    blueSoft: "#17253B",
    blueBorder: "#26436C",
    emerald: "#34D399",
    emeraldSoft: "#112924",
    emeraldBorder: "#1D4D40",
    violet: "#A78BFA",
    amber: "#FBBF24",
    barTrack: "#1A2332",
    barMuted: "#3B4B63",
    gridDot: "#2A374B",
    heat0: "#161C26",
    heat1: "#163354",
    heat2: "#1E4E82",
    heat3: "#2F74BA",
    heat4: "#60A5FA",
  },
  light: {
    name: "light",
    canvas: "#FFFFFF",
    card: "#F8FAFC",
    surface: "#FFFFFF",
    surface2: "#F1F5F9",
    border: "#E2E8F0",
    borderStrong: "#CBD5E1",
    divider: "#E2E8F0",
    ink: "#0F172A",
    secondary: "#334155",
    muted: "#5B6B82",
    dim: "#7C8BA1",
    blue: "#1D4ED8",
    blueSoft: "#EFF6FF",
    blueBorder: "#BFDBFE",
    emerald: "#047857",
    emeraldSoft: "#ECFDF5",
    emeraldBorder: "#A7F3D0",
    violet: "#6D28D9",
    amber: "#B45309",
    barTrack: "#E2E8F0",
    barMuted: "#94A3B8",
    gridDot: "#CBD5E1",
    heat0: "#EBEDF0",
    heat1: "#BFDBFE",
    heat2: "#60A5FA",
    heat3: "#2563EB",
    heat4: "#1E3A8A",
  },
};

export const FONT_SANS = `-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Helvetica, Arial, sans-serif`;
export const FONT_MONO = `ui-monospace, 'SFMono-Regular', 'SF Mono', 'JetBrains Mono', Menlo, Consolas, 'Liberation Mono', monospace`;

export function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function head(w, h, title, desc) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d">
  <title id="t">${esc(title)}</title>
  <desc id="d">${esc(desc)}</desc>`;
}

export function baseStyle() {
  return `<style>
    .sans { font-family: ${FONT_SANS}; }
    .mono { font-family: ${FONT_MONO}; font-variant-numeric: tabular-nums; }
    .tnum { font-variant-numeric: tabular-nums; }
  </style>`;
}

export function txt(text, x, y, size, {
  mono = false,
  weight = 400,
  fill = "#F1F5F9",
  anchor = "start",
  ls = 0,
  cls = "",
} = {}) {
  const familyCls = mono ? "mono" : "sans";
  const classes = cls ? `${familyCls} ${cls}` : familyCls;
  const lsAttr = ls ? ` letter-spacing="${ls}"` : "";
  const anchorAttr = anchor !== "start" ? ` text-anchor="${anchor}"` : "";
  const weightAttr = weight !== 400 ? ` font-weight="${weight}"` : "";
  return `<text class="${classes}" x="${x}" y="${y}" font-size="${size}"${weightAttr} fill="${fill}"${anchorAttr}${lsAttr}>${esc(text)}</text>`;
}

export function badge(label, rightX, centerY, { bg, border, fg }) {
  const padX = 10;
  const charW = 6.25;
  const w = Math.round(label.length * charW + padX * 2);
  const h = 21;
  const x = rightX - w;
  const y = centerY - h / 2;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${bg}" stroke="${border}" stroke-width="1"/>
  ${txt(label, x + w / 2, centerY + 3.5, 9, { mono: true, weight: 600, fill: fg, anchor: "middle", ls: "0.05em" })}`;
}

export function dotGridDef(id, color, spacing = 16, r = 0.85, opacity = 0.45) {
  return `<pattern id="${id}" width="${spacing}" height="${spacing}" patternUnits="userSpaceOnUse">
    <circle cx="${spacing / 2}" cy="${spacing / 2}" r="${r}" fill="${color}" fill-opacity="${opacity}"/>
  </pattern>`;
}

export function writeSvg(outPath, svg) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, svg.replace(/\n\s*\n/g, "\n") + "\n");
  console.log(`wrote ${path.relative(process.cwd(), outPath)} (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
}
