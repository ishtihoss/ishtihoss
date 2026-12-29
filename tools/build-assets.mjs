#!/usr/bin/env node
// Generates the static profile README graphics (assets/*.svg) in both dark and
// light editorial palettes for GitHub <picture> color-scheme switching.
//
//   npm run build -> node tools/build-assets.mjs -> assets/*.svg

import path from "node:path";
import { THEMES, badge, baseStyle, dotGridDef, esc, head, here, txt, writeSvg } from "./lib.mjs";

const OUT_DIR = process.env.OUT_DIR || path.join(here, "..", "assets");

// ================================================================ MASTHEAD
function hero(C) {
  const W = 960, H = 244;
  const cells = [
    {
      k: "BLACKWELL SYSTEMS",
      v: "238.7 GB/s · 0.01 ms Swap",
      s: "sm_121a FP8 · NVFP4 QAT · PorkiPi",
    },
    {
      k: "PURE-SCRATCH MODELS",
      v: "8Lang-401M · TabNamer-75M",
      s: "129M active MoE · 10E/4D dense",
    },
    {
      k: "OPEN WEIGHTS & PAPERS",
      v: "7 HF Repos · 2 Papers",
      s: "Apache 2.0 · WP-2026-12 / 12B",
    },
    {
      k: "SHIPPED & UPSTREAM",
      v: "PorkiCoder · Shlexball · MLX",
      s: "Forge Analytics & Systems Inc.",
    },
  ];

  const colX = [32, 260, 488, 716];
  let strip = "";
  cells.forEach((c, i) => {
    const x = colX[i];
    if (i > 0) {
      strip += `<line x1="${x - 14}" y1="170" x2="${x - 14}" y2="224" stroke="${C.divider}" stroke-width="1"/>`;
    }
    strip += txt(c.k, x, 180, 9.5, { mono: true, weight: 600, fill: C.muted, ls: "0.06em" });
    strip += txt(c.v, x, 201, 12.5, { weight: 600, fill: C.ink, ls: "-0.01em" });
    strip += txt(c.s, x, 219, 10, { mono: true, fill: C.dim });
  });

  return `${head(
    W,
    H,
    "MD Ishtiaque Hossain - Founder, Forge Analytics & Systems Inc.",
    "Builds local-first AI developer tools, Blackwell sm_121a FP8/NVFP4 kernels, and scratch-trained compact models (6.9M to 1.7B parameters), evaluated on leak-firewalled executed benchmarks and deployed in production software."
  )}
  <defs>
    ${baseStyle()}
    ${dotGridDef("dots", C.gridDot, 16, 0.9, 0.55)}
    <linearGradient id="accent-line" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${C.emerald}"/>
      <stop offset="55%" stop-color="${C.blue}"/>
      <stop offset="100%" stop-color="${C.blue}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="dots-fade" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset="45%" stop-color="#FFFFFF" stop-opacity="0.65"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="1"/>
    </linearGradient>
    <mask id="dots-mask">
      <rect x="620" y="2" width="338" height="154" fill="url(#dots-fade)"/>
    </mask>
  </defs>

  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="12" fill="${C.card}" stroke="${C.border}" stroke-width="1"/>
  <rect x="620" y="2" width="338" height="154" rx="11" fill="url(#dots)" mask="url(#dots-mask)"/>
  <path d="M 28 1.5 H 380" stroke="url(#accent-line)" stroke-width="2" stroke-linecap="round"/>

  <!-- Eyebrow -->
  <circle cx="37" cy="34" r="3.5" fill="${C.emerald}"/>
  ${txt("FOUNDER, FORGE ANALYTICS & SYSTEMS INC.  ·  AI SYSTEMS & BLACKWELL", 48, 38, 10.5, {
    mono: true,
    weight: 600,
    fill: C.blue,
    ls: "0.06em",
  })}
  ${txt("VANCOUVER, BC  ·  ISHTI.DEV", W - 32, 38, 10.5, {
    mono: true,
    weight: 500,
    fill: C.muted,
    anchor: "end",
    ls: "0.05em",
  })}

  <!-- Name -->
  ${txt("MD Ishtiaque Hossain", 32, 82, 31, { weight: 700, fill: C.ink, ls: "-0.025em" })}

  <!-- Thesis -->
  ${txt(
    "Builds local-first AI developer tools, Blackwell sm_121a FP8/NVFP4 kernels, and scratch-trained models (6.9M-1.7B),",
    32,
    113,
    14,
    { weight: 400, fill: C.secondary }
  )}
  ${txt(
    "evaluated on leak-firewalled, execution-grounded benchmarks and shipped end-to-end in production software.",
    32,
    134,
    14,
    { weight: 400, fill: C.secondary }
  )}

  <line x1="32" y1="156" x2="${W - 32}" y2="156" stroke="${C.divider}" stroke-width="1"/>
  ${strip}
</svg>`;
}

// ================================================================ SHARED BAR ROW
function barRow(x, y, label, valText, pct, maxBarW, {
  labelW = 152,
  track,
  fill,
  ink,
  muted,
  highlight = false,
}) {
  const barX = x + labelW;
  const barW = Math.max(3, Math.round((pct / 100) * maxBarW));
  return `${txt(label, x, y + 9, 10.5, { weight: highlight ? 600 : 400, fill: highlight ? ink : muted })}
  <rect x="${barX}" y="${y}" width="${maxBarW}" height="10" rx="3" fill="${track}"/>
  <rect x="${barX}" y="${y}" width="${barW}" height="10" rx="3" fill="${fill}"/>
  ${txt(valText, barX + maxBarW + 10, y + 9, 10.5, {
    mono: true,
    weight: highlight ? 600 : 500,
    fill: highlight ? ink : muted,
  })}`;
}

// ================================================================ CODEEXPLAINER-8LANG SPOTLIGHT
function codeExplainerSpotlight(C) {
  const W = 960, H = 414;
  const pad = 28;
  const lx = pad;
  const rx = 496;
  const labelW = 156;
  const maxBarW = 152;

  // Explicit Legend Strip — every bar fill and reference line in the figure has a matching swatch
  let legend = "";
  const legY = 109;
  // Swatch 1: Emerald -> CodeExplainer-8Lang (Raw Scratch)
  legend += `<rect x="${lx}" y="${legY}" width="11" height="11" rx="2.5" fill="${C.emerald}"/>`;
  legend += txt("CodeExplainer-8Lang (129M active, scratch)", lx + 17, legY + 9.5, 10.2, { weight: 600, fill: C.ink });

  // Swatch 2: Blue -> Confidence-Gated Hybrid (App)
  legend += `<rect x="278" y="${legY}" width="11" height="11" rx="2.5" fill="${C.blue}"/>`;
  legend += txt("8Lang + Confidence Gate (shipped app)", 295, legY + 9.5, 10.2, { weight: 600, fill: C.ink });

  // Swatch 3: Muted Slate -> Pretrained / Uncompacted Baselines
  legend += `<rect x="526" y="${legY}" width="11" height="11" rx="2.5" fill="${C.barMuted}"/>`;
  legend += txt("Pretrained / Naive Export Baselines", 543, legY + 9.5, 10.2, { weight: 500, fill: C.secondary });

  // Swatch 4: Dashed Emerald Line -> 120 ms IDE Hover Budget
  legend += `<line x1="756" y1="${legY + 5.5}" x2="772" y2="${legY + 5.5}" stroke="${C.emerald}" stroke-width="2" stroke-dasharray="3 2"/>`;
  legend += txt("120 ms IDE hover budget", 778, legY + 9.5, 10.2, { weight: 500, fill: C.secondary });

  // Left Panel: Blind External Benchmark on cal-100 (Gemini Carbon Simultaneous Pool)
  let leftBars = "";
  leftBars += txt("2–3 WORD DOMAIN BADGE ACCURACY (BLIND CAL-100, N=100)", lx, 149, 9.8, {
    mono: true,
    weight: 600,
    fill: C.muted,
    ls: "0.03em",
  });
  leftBars += barRow(lx, 159, "CodeExplainer-8Lang (0-shot)", "76/100 (76%)", 76, maxBarW, {
    labelW,
    track: C.barTrack,
    fill: C.emerald,
    ink: C.ink,
    muted: C.muted,
    highlight: true,
  });
  leftBars += barRow(lx, 177, "Qwen2.5-Coder-1.5B (2-shot)", "71/100 (71%)", 71, maxBarW, {
    labelW,
    track: C.barTrack,
    fill: C.barMuted,
    ink: C.ink,
    muted: C.muted,
  });
  leftBars += barRow(lx, 195, "Qwen2.5-Coder-0.5B (2-shot)", "60/100 (60%)", 60, maxBarW, {
    labelW,
    track: C.barTrack,
    fill: C.barMuted,
    ink: C.ink,
    muted: C.muted,
  });
  leftBars += barRow(lx, 213, "SmolLM2-135M (2-shot)", "20/100 (20%)", 20, maxBarW, {
    labelW,
    track: C.barTrack,
    fill: C.barMuted,
    ink: C.ink,
    muted: C.muted,
  });

  leftBars += txt("FACTUALLY TRUE HOVER CARDS (0 HALLUCINATIONS, CAL-100)", lx, 247, 9.8, {
    mono: true,
    weight: 600,
    fill: C.muted,
    ls: "0.03em",
  });
  leftBars += barRow(lx, 257, "8Lang + Confidence Gate", "95/100 (5 err)", 95, maxBarW, {
    labelW,
    track: C.barTrack,
    fill: C.blue,
    ink: C.ink,
    muted: C.muted,
    highlight: true,
  });
  leftBars += barRow(lx, 275, "Qwen2.5-Coder-1.5B (1.54B)", "76/100 (24 err)", 76, maxBarW, {
    labelW,
    track: C.barTrack,
    fill: C.barMuted,
    ink: C.ink,
    muted: C.muted,
  });
  leftBars += barRow(lx, 293, "Qwen2.5-Coder-0.5B (494M)", "66/100 (34 err)", 66, maxBarW, {
    labelW,
    track: C.barTrack,
    fill: C.barMuted,
    ink: C.ink,
    muted: C.muted,
  });
  leftBars += barRow(lx, 311, "CodeExplainer-8Lang (Raw)", "64/100 (ties 0.5B)", 64, maxBarW, {
    labelW,
    track: C.barTrack,
    fill: C.emerald,
    ink: C.ink,
    muted: C.muted,
    highlight: true,
  });

  // Right Panel: 2-Thread Apple Silicon CPU Latency & Deduplicated ONNX Footprint
  let rightBars = "";
  rightBars += txt("APPLE SILICON CPU LATENCY (2 THREADS, P50 — LOWER FASTER)", rx, 149, 9.8, {
    mono: true,
    weight: 600,
    fill: C.muted,
    ls: "0.03em",
  });
  rightBars += barRow(rx, 159, "CodeExplainer-8Lang (Raw)", "94.3 ms (1.0x)", (94.3 / 2400) * 100, maxBarW, {
    labelW,
    track: C.barTrack,
    fill: C.emerald,
    ink: C.ink,
    muted: C.muted,
    highlight: true,
  });
  rightBars += barRow(rx, 177, "8Lang + Confidence Gate", "107.0 ms (1.1x)", (107.0 / 2400) * 100, maxBarW, {
    labelW,
    track: C.barTrack,
    fill: C.blue,
    ink: C.ink,
    muted: C.muted,
    highlight: true,
  });
  rightBars += barRow(rx, 195, "SmolLM2-135M (30L dense)", "574.5 ms (6.1x)", (574.5 / 2400) * 100, maxBarW, {
    labelW,
    track: C.barTrack,
    fill: C.barMuted,
    ink: C.ink,
    muted: C.muted,
  });
  rightBars += barRow(rx, 213, "Qwen2.5-Coder-0.5B (24L)", "766.8 ms (8.1x)", (766.8 / 2400) * 100, maxBarW, {
    labelW,
    track: C.barTrack,
    fill: C.barMuted,
    ink: C.ink,
    muted: C.muted,
  });
  rightBars += barRow(rx, 231, "Qwen2.5-Coder-1.5B (28L)", "2,254 ms (23.9x)", (2254.1 / 2400) * 100, maxBarW, {
    labelW,
    track: C.barTrack,
    fill: C.barMuted,
    ink: C.ink,
    muted: C.muted,
  });

  // 120 ms IDE hover budget dashed reference line across the 5 latency tracks
  const budgetX = rx + labelW + Math.round((120 / 2400) * maxBarW);
  rightBars += `<line x1="${budgetX}" y1="156" x2="${budgetX}" y2="244" stroke="${C.emerald}" stroke-width="1.5" stroke-dasharray="3 2"/>`;

  rightBars += txt("ON-DEVICE BUNDLE COMPACTION (DEDUP FP16 TRUNK + INT8 FFN)", rx, 265, 9.8, {
    mono: true,
    weight: 600,
    fill: C.muted,
    ls: "0.03em",
  });
  rightBars += barRow(rx, 275, "8Lang (1 Active Lang RAM)", "209.0 MiB", (209.0 / 2400) * 100, maxBarW, {
    labelW,
    track: C.barTrack,
    fill: C.emerald,
    ink: C.ink,
    muted: C.muted,
    highlight: true,
  });
  rightBars += barRow(rx, 293, "8Lang (All 8 Langs Disk)", "645.7 MiB (-70%)", (645.7 / 2400) * 100, maxBarW, {
    labelW,
    track: C.barTrack,
    fill: C.emerald,
    ink: C.ink,
    muted: C.muted,
    highlight: true,
  });
  rightBars += barRow(rx, 311, "Naive 16-File wf16 Export", "2,190.2 MiB", (2190.2 / 2400) * 100, maxBarW, {
    labelW,
    track: C.barTrack,
    fill: C.barMuted,
    ink: C.ink,
    muted: C.muted,
  });

  // Footer 4-stat summary strip
  const stats = [
    { v: "76 / 100 Badges", l: "Beats 12x-larger Qwen-1.5B (71/100)" },
    { v: "94.3 ms CPU p50", l: "8.1x–23.9x faster than Qwen-0.5B/1.5B" },
    { v: "645.7 MiB ONNX", l: "-70.4% bundle · 209.0 MiB active RAM" },
    { v: "Apache 2.0 Open", l: "huggingface.co/porkr/CodeExplainer-8Lang" },
  ];
  const statX = [28, 258, 488, 718];
  let foot = "";
  stats.forEach((s, i) => {
    const sx = statX[i];
    if (i > 0) foot += `<line x1="${sx - 14}" y1="348" x2="${sx - 14}" y2="394" stroke="${C.divider}"/>`;
    foot += txt(s.v, sx, 367, 13.5, { mono: true, weight: 700, fill: i === 0 ? C.emerald : C.ink });
    foot += txt(s.l, sx, 386, 10, { fill: C.muted });
  });

  return `${head(
    W,
    H,
    "CodeExplainer-8Lang: 401.5M Pure-Scratch 8-Language Sparse MoE for Offline Code Explanation",
    "Blind cal-100 benchmark and 2-thread Apple Silicon CPU latency comparison of CodeExplainer-8Lang (401.5M total, 129.0M active, trained 100% from random initialization, Apache-2.0) against Qwen2.5-Coder-1.5B, Qwen2.5-Coder-0.5B, and SmolLM2-135M."
  )}
  <defs>${baseStyle()}</defs>

  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="12" fill="${C.card}" stroke="${C.border}" stroke-width="1"/>
  ${txt("PURE-SCRATCH 8-LANGUAGE SPARSE MOE  ·  DEC 2026  ·  $0 CLOUD API SPEND", lx, 31, 9.5, {
    mono: true,
    weight: 600,
    fill: C.emerald,
    ls: "0.06em",
  })}
  ${badge("APACHE 2.0 · HF + PORKICODER", W - pad, 27.5, { bg: C.emeraldSoft, border: C.emeraldBorder, fg: C.emerald })}

  ${txt("CodeExplainer-8Lang", lx, 58, 21, { weight: 700, fill: C.ink, ls: "-0.02em" })}
  ${txt("401.5M total · 129.0M active · random init", W - pad, 57, 11, {
    mono: true,
    weight: 500,
    fill: C.muted,
    anchor: "end",
  })}
  ${txt(
    "Asymmetric 14E/6D Top-1 Language MoE + Space-Normalized Copy-Pointer · ~7.7B scratch tokens on local GB10 · 0% BPE splices",
    lx,
    78,
    11.4,
    { fill: C.secondary }
  )}

  <line x1="${lx}" y1="94" x2="${W - pad}" y2="94" stroke="${C.divider}"/>
  ${legend}
  <line x1="${lx}" y1="130" x2="${W - pad}" y2="130" stroke="${C.divider}"/>

  ${leftBars}
  <line x1="476" y1="140" x2="476" y2="328" stroke="${C.divider}"/>
  ${rightBars}

  <line x1="${lx}" y1="338" x2="${W - pad}" y2="338" stroke="${C.divider}"/>
  ${foot}
</svg>`;
}

// ================================================================ MODELS OVERVIEW (NOV 2026 PAIR)
function modelsOverview(C) {
  const W = 960, H = 368;
  const cardW = 472;
  const gap = 16;
  const L = 1;
  const R = L + cardW + gap; // 489
  const pad = 24;
  const maxBarW = 154;

  // Left card: TabNamer-75M
  const lx = L + pad;
  const lEnd = L + cardW - pad;

  let leftBars = "";
  leftBars += txt("Active Transformer Body (under 77M parameter ceiling)", lx, 114, 10, {
    mono: true,
    weight: 600,
    fill: C.muted,
    ls: "0.03em",
  });
  leftBars += barRow(lx, 123, "TabNamer-75M (10E/4D)", "61.1M (+38.6%)", (61.07 / 68) * 100, maxBarW, {
    track: C.barTrack,
    fill: C.blue,
    ink: C.ink,
    muted: C.muted,
    highlight: true,
  });
  leftBars += barRow(lx, 141, "FLAN-T5-small (6E/6D)", "44.1M", (44.06 / 68) * 100, maxBarW, {
    track: C.barTrack,
    fill: C.barMuted,
    ink: C.ink,
    muted: C.muted,
  });

  leftBars += txt("Blind Position-Swapped Win % vs Fine-Tuned FLAN (cal-160)", lx, 175, 10, {
    mono: true,
    weight: 600,
    fill: C.muted,
    ls: "0.03em",
  });
  leftBars += barRow(lx, 184, "User requests (n=80)", "62.8% (27-16)", 62.8, maxBarW, {
    track: C.barTrack,
    fill: C.blue,
    ink: C.ink,
    muted: C.muted,
    highlight: true,
  });
  leftBars += barRow(lx, 202, "All messages (n=160)", "57.3% (47-35)", 57.3, maxBarW, {
    track: C.barTrack,
    fill: C.blue,
    ink: C.ink,
    muted: C.muted,
    highlight: true,
  });
  const fiftyX = lx + 152 + Math.round(0.5 * maxBarW);
  leftBars += `<line x1="${fiftyX}" y1="181" x2="${fiftyX}" y2="215" stroke="${C.borderStrong}" stroke-width="1" stroke-dasharray="2 2"/>`;

  leftBars += txt("ONNX Export Exact Token Parity vs PyTorch FP32 (cal-160)", lx, 236, 10, {
    mono: true,
    weight: 600,
    fill: C.muted,
    ls: "0.03em",
  });
  leftBars += barRow(lx, 245, "Weight-only FP16 (wf16)", "160/160 (100%)", 100, maxBarW, {
    track: C.barTrack,
    fill: C.emerald,
    ink: C.ink,
    muted: C.muted,
    highlight: true,
  });
  leftBars += barRow(lx, 263, "Dynamic INT8 (SwiGLU)", "148/160 (92.5%)", 92.5, maxBarW, {
    track: C.barTrack,
    fill: C.barMuted,
    ink: C.ink,
    muted: C.muted,
  });

  const lStats = [
    { v: "45.0 ms", l: "Apple Silicon p50" },
    { v: "172.8 MB", l: "-80 MB vs FLAN-T5" },
    { v: "4-in-1 pass", l: "title · intent · 576d" },
  ];
  let leftFoot = "";
  lStats.forEach((s, i) => {
    const sx = lx + i * 144;
    if (i > 0) leftFoot += `<line x1="${sx - 12}" y1="296" x2="${sx - 12}" y2="330" stroke="${C.divider}"/>`;
    leftFoot += txt(s.v, sx, 311, 13.5, { mono: true, weight: 700, fill: C.ink });
    leftFoot += txt(s.l, sx, 327, 10, { fill: C.muted });
  });

  // Right card: Tofazzol v3
  const rx = R + pad;
  const rEnd = R + cardW - pad;

  let rightBars = "";
  rightBars += txt("Findbench 3.1 File, Doc & Media Executed Pass Rate (746)", rx, 114, 10, {
    mono: true,
    weight: 600,
    fill: C.muted,
    ls: "0.03em",
  });
  rightBars += barRow(rx, 123, "Tofazzol v3 (0-shot Mac)", "98.5% (735/746)", 98.5, maxBarW, {
    track: C.barTrack,
    fill: C.emerald,
    ink: C.ink,
    muted: C.muted,
    highlight: true,
  });
  rightBars += barRow(rx, 141, "Gemma 4 31B (30-shot)", "98.3% (733/746)", 98.3, maxBarW, {
    track: C.barTrack,
    fill: C.barMuted,
    ink: C.ink,
    muted: C.muted,
  });
  rightBars += barRow(rx, 159, "Gemini 3.8 Flash (30-shot)", "98.0% (731/746)", 98.0, maxBarW, {
    track: C.barTrack,
    fill: C.barMuted,
    ink: C.ink,
    muted: C.muted,
  });

  rightBars += txt("Outlook Mail Executed Retrieval (v3 vs Open-Weight v2.1)", rx, 191, 10, {
    mono: true,
    weight: 600,
    fill: C.muted,
    ls: "0.03em",
  });
  rightBars += barRow(rx, 200, "Tofazzol v3 (240 synth)", "97.1% (233/240)", 97.1, maxBarW, {
    track: C.barTrack,
    fill: C.emerald,
    ink: C.ink,
    muted: C.muted,
    highlight: true,
  });
  rightBars += barRow(rx, 218, "Tofazzol v2.1 (240 synth)", "90.4% (217/240)", 90.4, maxBarW, {
    track: C.barTrack,
    fill: C.barMuted,
    ink: C.ink,
    muted: C.muted,
  });

  rightBars += txt("Real Mailbox & End-to-End Real-World Suites (Tofazzol v3)", rx, 250, 10, {
    mono: true,
    weight: 600,
    fill: C.muted,
    ls: "0.03em",
  });
  rightBars += barRow(rx, 259, "Held-back real Outlook", "98/100 exact", 98.0, maxBarW, {
    track: C.barTrack,
    fill: C.blue,
    ink: C.ink,
    muted: C.muted,
    highlight: true,
  });

  const rStats = [
    { v: "968 / 986", l: "98.2% Findbench 3.1" },
    { v: "49 / 50", l: "98.0% E2E real-world" },
    { v: "~0.43 s", l: "Local MLX latency" },
  ];
  let rightFoot = "";
  rStats.forEach((s, i) => {
    const sx = rx + i * 144;
    if (i > 0) rightFoot += `<line x1="${sx - 12}" y1="296" x2="${sx - 12}" y2="330" stroke="${C.divider}"/>`;
    rightFoot += txt(s.v, sx, 311, 13.5, { mono: true, weight: 700, fill: C.ink });
    rightFoot += txt(s.l, sx, 327, 10, { fill: C.muted });
  });

  return `${head(
    W,
    H,
    "Recent Shipped Models: TabNamer-75M and Tofazzol v3",
    "Side-by-side architecture and benchmark comparison of TabNamer-75M (75.2M from-scratch asymmetric encoder-decoder in PorkiCoder 3.0) and Tofazzol v3 (1.7B executed search specialist in Shlexball 2.0)."
  )}
  <defs>${baseStyle()}</defs>

  <!-- Left Card: TabNamer-75M -->
  <rect x="${L}" y="1" width="${cardW - 1}" height="${H - 2}" rx="12" fill="${C.card}" stroke="${C.border}" stroke-width="1"/>
  ${txt("FROM-SCRATCH MODEL  ·  NOV 2026", lx, 31, 9.5, { mono: true, weight: 600, fill: C.blue, ls: "0.06em" })}
  ${badge("APACHE 2.0 · PORKICODER 3.0", lEnd, 27.5, { bg: C.blueSoft, border: C.blueBorder, fg: C.blue })}
  ${txt("TabNamer-75M", lx, 58, 20, { weight: 700, fill: C.ink, ls: "-0.02em" })}
  ${txt("75.22M · random init", lEnd, 57, 11, { mono: true, weight: 500, fill: C.muted, anchor: "end" })}
  ${txt("Asymmetric 10E/4D RoPE + SwiGLU · UL2 -> SFT -> SWA -> Gentle DPO", lx, 78, 11.5, { fill: C.secondary })}
  <line x1="${lx}" y1="92" x2="${lEnd}" y2="92" stroke="${C.divider}"/>
  ${leftBars}
  <line x1="${lx}" y1="286" x2="${lEnd}" y2="286" stroke="${C.divider}"/>
  ${leftFoot}
  <line x1="${lx}" y1="339" x2="${lEnd}" y2="339" stroke="${C.divider}"/>
  ${txt("Open weights: porkr/TabNamer-75M & porkicoder-tab-namer-77m (HF)", lx, 355, 9.5, { mono: true, fill: C.dim })}

  <!-- Right Card: Tofazzol v3 -->
  <rect x="${R}" y="1" width="${cardW - 2}" height="${H - 2}" rx="12" fill="${C.card}" stroke="${C.border}" stroke-width="1"/>
  ${txt("SEMANTIC SEARCH PLANNER  ·  NOV 2026", rx, 31, 9.5, { mono: true, weight: 600, fill: C.emerald, ls: "0.06em" })}
  ${badge("PROPRIETARY · SHLEXBALL 2.0", rEnd - 1, 27.5, { bg: C.emeraldSoft, border: C.emeraldBorder, fg: C.emerald })}
  ${txt("Tofazzol v3", rx, 58, 20, { weight: 700, fill: C.ink, ls: "-0.02em" })}
  ${txt("1.7B · Qwen3-1.7B SFT", rEnd - 1, 57, 11, { mono: true, weight: 500, fill: C.muted, anchor: "end" })}
  ${txt("Zero-shot local planner for files & Outlook · scored by real execution", rx, 78, 11.5, { fill: C.secondary })}
  <line x1="${rx}" y1="92" x2="${rEnd - 1}" y2="92" stroke="${C.divider}"/>
  ${rightBars}
  <line x1="${rx}" y1="286" x2="${rEnd - 1}" y2="286" stroke="${C.divider}"/>
  ${rightFoot}
  <line x1="${rx}" y1="339" x2="${rEnd - 1}" y2="339" stroke="${C.divider}"/>
  ${txt("Open-weight predecessor: porkr/Tofazzol-v2.1-1.5B (Apache 2.0)", rx, 355, 9.5, { mono: true, fill: C.dim })}
</svg>`;
}

// ================================================================ STACK MATRIX
function stackMatrix(C) {
  const W = 960, H = 208;
  const cols = [
    {
      idx: "01",
      title: "TRAINING & ALIGNMENT",
      accent: C.blue,
      items: [
        "Scratch UL2 denoising pretraining",
        "Asymmetric RoPE + SwiGLU & MoE",
        "On-policy DPO / SimPO & SWA soups",
        "KL-regularized continual SFT",
        "Custom BPE & activation steering",
      ],
    },
    {
      idx: "02",
      title: "EVALUATION SCIENCE",
      accent: C.emerald,
      items: [
        "Executed sandbox test harnesses",
        "Blind multi-model pool judging",
        "SHA-256 & n-gram leak firewalls",
        "Sealed confirmation holdouts",
        "Session-clustered bootstrap CIs",
      ],
    },
    {
      idx: "03",
      title: "INFERENCE & KERNELS",
      accent: C.blue,
      items: [
        "CUDA C++20 · Blackwell sm_121a FP8",
        "NVFP4 QAT · 32-node DFlash-2 verify",
        "KV-fork zero-pause compaction",
        "ONNX dedup FP16 + INT8 compaction",
        "Apple MLX (upstream contributor)",
      ],
    },
    {
      idx: "04",
      title: "SYSTEMS & AGENTS",
      accent: C.emerald,
      items: [
        "PorkiPi · PorkiCoder 3.0 · Shlexball",
        "Rust · macOS XPC read-only sandbox",
        "TypeScript · Node.js · Electron",
        "Model Context Protocol (MCP)",
        "NVIDIA GB10 · Linux · Postgres",
      ],
    },
  ];

  const colW = (W - 2) / 4;
  let body = "";
  cols.forEach((col, i) => {
    const x0 = 1 + i * colW;
    const tx = x0 + 20;
    if (i > 0) {
      body += `<line x1="${x0}" y1="20" x2="${x0}" y2="${H - 20}" stroke="${C.divider}" stroke-width="1"/>`;
    }
    body += txt(`${col.idx} · ${col.title}`, tx, 34, 10, {
      mono: true,
      weight: 600,
      fill: col.accent,
      ls: "0.06em",
    });
    body += `<line x1="${tx}" y1="46" x2="${x0 + colW - 20}" y2="46" stroke="${C.divider}" stroke-width="1"/>`;
    col.items.forEach((item, j) => {
      const iy = 72 + j * 28;
      body += `<circle cx="${tx + 3}" cy="${iy - 4}" r="2" fill="${col.accent}" opacity="0.85"/>`;
      body += txt(item, tx + 13, iy, 11.2, { weight: 400, fill: C.secondary });
    });
  });

  return `${head(
    W,
    H,
    "Technical Scope across Training, Evaluation, Inference, and Systems",
    "Four-column technical overview: Training and Alignment, Evaluation Science, Inference and Kernels, and Systems and Agents."
  )}
  <defs>${baseStyle()}</defs>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="12" fill="${C.card}" stroke="${C.border}" stroke-width="1"/>
  ${body}
</svg>`;
}

// ================================================================ WRITE ALL
for (const theme of Object.values(THEMES)) {
  const suffix = `-${theme.name}.svg`;
  writeSvg(path.join(OUT_DIR, `profile-header${suffix}`), hero(theme));
  writeSvg(path.join(OUT_DIR, `code-explainer-8lang${suffix}`), codeExplainerSpotlight(theme));
  writeSvg(path.join(OUT_DIR, `models-overview${suffix}`), modelsOverview(theme));
  writeSvg(path.join(OUT_DIR, `stack-matrix${suffix}`), stackMatrix(theme));
}
