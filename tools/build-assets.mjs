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
      k: "PROPRIETARY MODELS",
      v: "TabNamer-75M · Tofazzol v3",
      s: "75.2M scratch · 1.7B local",
    },
    {
      k: "OPEN WEIGHTS (HF)",
      v: "Tofazzol-v2.1 · Tab-Namer-77M",
      s: "1.5B Apache 2.0 · 77M SFT",
    },
    {
      k: "EMPIRICAL RESEARCH",
      v: "17+ Published Studies",
      s: "Sealed reserves · swap evals",
    },
    {
      k: "SYSTEMS & UPSTREAM",
      v: "Apple MLX · Local GB10 Lab",
      s: "ONNX wf16 · Rust · Triton",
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
    "MD Ishtiaque Hossain — Applied AI Researcher and ML Systems Engineer",
    "Designs, pretrains, and post-trains compact neural specialists (6.9M to 1.7B parameters) from scratch and open weights, evaluated on leak-firewalled executed benchmarks and deployed on-device in production software."
  )}
  <defs>
    ${baseStyle()}
    ${dotGridDef("dots", C.gridDot, 16, 0.9, 0.55)}
    <linearGradient id="accent-line" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${C.blue}"/>
      <stop offset="55%" stop-color="${C.emerald}"/>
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
  ${txt("APPLIED AI RESEARCH  ·  POST-TRAINING & ON-DEVICE INFERENCE", 48, 38, 10.5, {
    mono: true,
    weight: 600,
    fill: C.blue,
    ls: "0.07em",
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
    "Designs, pretrains, and post-trains compact neural specialists (6.9M–1.7B) from scratch and open weights —",
    32,
    113,
    14,
    { weight: 400, fill: C.secondary }
  )}
  ${txt(
    "evaluated on leak-firewalled, execution-grounded benchmarks and shipped end-to-end in local production software.",
    32,
    134,
    14,
    { weight: 400, fill: C.secondary }
  )}

  <line x1="32" y1="156" x2="${W - 32}" y2="156" stroke="${C.divider}" stroke-width="1"/>
  ${strip}
</svg>`;
}

// ================================================================ MODELS OVERVIEW
function barRow(x, y, label, valText, pct, maxBarW, { track, fill, ink, muted, highlight = false }) {
  const labelW = 152;
  const barX = x + labelW;
  const barW = Math.max(4, Math.round((pct / 100) * maxBarW));
  return `${txt(label, x, y + 9, 10.5, { weight: highlight ? 600 : 400, fill: highlight ? ink : muted })}
  <rect x="${barX}" y="${y}" width="${maxBarW}" height="10" rx="3" fill="${track}"/>
  <rect x="${barX}" y="${y}" width="${barW}" height="10" rx="3" fill="${fill}"/>
  ${txt(valText, barX + maxBarW + 10, y + 9, 10.5, {
    mono: true,
    weight: highlight ? 600 : 500,
    fill: highlight ? ink : muted,
  })}`;
}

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
  // 50% parity marker on blind H2H bars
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
  ${badge("PROPRIETARY · PORKICODER 3.0", lEnd, 27.5, { bg: C.blueSoft, border: C.blueBorder, fg: C.blue })}
  ${txt("TabNamer-75M", lx, 58, 20, { weight: 700, fill: C.ink, ls: "-0.02em" })}
  ${txt("75.22M · random init", lEnd, 57, 11, { mono: true, weight: 500, fill: C.muted, anchor: "end" })}
  ${txt("Asymmetric 10E/4D RoPE + SwiGLU · UL2 -> SFT -> SWA -> Gentle DPO", lx, 78, 11.5, { fill: C.secondary })}
  <line x1="${lx}" y1="92" x2="${lEnd}" y2="92" stroke="${C.divider}"/>
  ${leftBars}
  <line x1="${lx}" y1="286" x2="${lEnd}" y2="286" stroke="${C.divider}"/>
  ${leftFoot}
  <line x1="${lx}" y1="339" x2="${lEnd}" y2="339" stroke="${C.divider}"/>
  ${txt("Open-weight predecessor: porkr/porkicoder-tab-namer-77m (HF)", lx, 355, 9.5, { mono: true, fill: C.dim })}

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
        "Asymmetric RoPE + SwiGLU graphs",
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
        "Position-swapped blind judging",
        "SHA-256 & 12-gram leak firewalls",
        "Sealed confirmation holdouts",
        "Session-clustered bootstrap CIs",
      ],
    },
    {
      idx: "03",
      title: "INFERENCE & KERNELS",
      accent: C.blue,
      items: [
        "Apple MLX (upstream contributor)",
        "ONNX Runtime (wf16 / INT8 parity)",
        "PyTorch · torch.compile · Triton",
        "vLLM & speculative decoding",
        "Trie-constrained beam decoding",
      ],
    },
    {
      idx: "04",
      title: "SYSTEMS & AGENTS",
      accent: C.emerald,
      items: [
        "Rust · macOS XPC sandbox",
        "TypeScript · Node.js · Electron",
        "Parallel multi-agent loops",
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
  writeSvg(path.join(OUT_DIR, `models-overview${suffix}`), modelsOverview(theme));
  writeSvg(path.join(OUT_DIR, `stack-matrix${suffix}`), stackMatrix(theme));
}
