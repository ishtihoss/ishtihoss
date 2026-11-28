<!-- ishtihoss/ishtihoss · GitHub profile README -->
<!-- Static graphics (light + dark): `npm run build` -> tools/build-assets.mjs -> assets/*.svg -->
<!-- Live telemetry: .github/workflows/profile-graphics.yml -> tools/fetch-telemetry.mjs + tools/build-telemetry.mjs -> `output` branch -->

<div align="center">

<a href="https://ishti.dev">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/profile-header-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/profile-header-light.svg" />
    <img src="./assets/profile-header-dark.svg" alt="MD Ishtiaque Hossain — Applied AI Researcher and ML Systems Engineer in Vancouver. Designs, pretrains, and post-trains compact neural specialists (6.9M–1.7B) from scratch and open weights, evaluated on leak-firewalled executed benchmarks and shipped end-to-end in local production software." width="100%" />
  </picture>
</a>

<p>
  <a href="https://ishti.dev"><strong>ishti.dev</strong></a> &nbsp;&middot;&nbsp;
  <a href="https://porkicoder.com/research/"><strong>Research Library (17+ Studies)</strong></a> &nbsp;&middot;&nbsp;
  <a href="https://huggingface.co/porkr"><strong>Hugging Face (porkr)</strong></a> &nbsp;&middot;&nbsp;
  <a href="https://github.com/ml-explore/mlx/pulls?q=is%3Apr+author%3Aishtihoss"><strong>MLX Upstream PRs</strong></a> &nbsp;&middot;&nbsp;
  <a href="https://www.linkedin.com/in/ishtihoss/"><strong>LinkedIn</strong></a> &nbsp;&middot;&nbsp;
  <a href="https://x.com/hornswoggle567"><strong>X</strong></a>
</p>

</div>

I am an applied AI researcher and ML systems engineer based in Vancouver. I design, pretrain, and post-train compact task-specialized models (**6.9M to 1.7B parameters**), build leak-firewalled and execution-grounded evaluation harnesses, and ship the on-device inference engines and production applications around them end-to-end.

My work focuses on two coupled problems: **co-designing model architecture, tokenization, quantization, and post-training** for strict local latency and memory budgets, and **evaluating models honestly** when token cross-entropy, synthetic benchmarks, and single-pass LLM judges diverge from real-world execution. I also contribute numerical and optimizer fixes upstream to Apple's **[MLX](https://github.com/ml-explore/mlx)** framework.

---

## Recent Models &amp; On-Device Inference Systems

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/models-overview-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/models-overview-light.svg" />
  <img src="./assets/models-overview-dark.svg" alt="Recent shipped models: TabNamer-75M (75.22M from-scratch asymmetric 10E/4D RoPE+SwiGLU encoder-decoder in PorkiCoder 3.0; +38.6% active Transformer body vs FLAN-T5-small; 57.3% blind head-to-head decisive wins on cal-160 and 62.8% on user requests; 160/160 exact wf16 ONNX parity at 45.0 ms p50) and Tofazzol v3 (1.7B Qwen3-1.7B search planner in Shlexball 2.0; 968/986 Findbench 3.1 executed pass rate, 735/746 file search zero-shot vs Gemma 4 31B 733/746, 98/100 real Outlook exact, ~0.43 s local MLX latency)." width="100%" />
</picture>

### Proprietary Production Models (Shipped November 2026)

- **TabNamer-75M** *(Proprietary weights &middot; Shipped in [PorkiCoder 3.0](https://porkicoder.com) &middot; [Technical Report](https://porkicoder.com/research/tab-namer-75m-2026-11-27.html))*  
  Trained **100% from random initialization** (`external_weights_loaded: false`) under a strict sub-FLAN parameter cap (**75.22M** vs **76.96M**). Replaces `FLAN-T5-small`'s 6E/6D relative-bias graph and untied 32k SentencePiece table with an **asymmetric 10-encoder / 4-decoder RoPE + RMSNorm + SwiGLU** architecture and a tied 24,576 case-preserving BPE tokenizer — reallocating **+38.6% more parameters into the active Transformer body** (`61.07M` vs `44.06M`). Trained on a single NVIDIA GB10 workstation via **1.475B-token scratch UL2 denoising**, role-balanced multi-task SFT + UL2 replay on **48,243 SHA-256/prefix/session leak-firewalled traces**, **SWA checkpoint soup**, and **gentle NLL-tethered on-policy DPO**. Wins **57.3% of decisive blind position-swapped comparisons** against fine-tuned `FLAN-T5-small` on `cal-160` (**62.8%** on user requests) while trailing by 5.0 pp on standalone rare-noun usefulness (`72.5%` vs `77.5%`); the 180-case confirmation reserve remains sealed until both pre-registered gates pass. After diagnosing SwiGLU channel outliers breaking dynamic INT8 quantization (`148/160` parity), a dual-graph **weight-only FP16 (`wf16`) ONNX** export recovered **160/160 (100.0%) exact FP32 token parity** at **45.0 ms p50** on Apple Silicon CPU (**172.8 MB**, 80 MB smaller than FLAN-T5), jointly emitting `<title>`, `<intent>`, beam margin, and a `576-d` unit vector in one pass.

- **Tofazzol v3** *(Proprietary weights &middot; Shipped in [Shlexball 2.0](https://shlexball.com) &middot; [Executed Benchmarks](https://shlexball.com/#findbench))*  
  **1.7B on-device semantic search planner** (`Qwen3-1.7B` full SFT) running locally on Apple Silicon via MLX inside a hardened read-only macOS `XPC` sandbox with zero cloud uploads. Trained on tightened file (`v4`) and Outlook mail (`mail-v3`) contracts using a custom 3x-accelerated GB10 trainer (answer-only `lm_head`, FP32 master weights + BF16 compute, `torch.compile`). Selected strictly by **executed retrieval** against isolated filesystem and mailbox fixtures — never token cross-entropy. Reaches **968/986 (98.2%)** on Findbench 3.1 (**735/746 = 98.5%** across documents, filenames, and media with **zero** in-context demonstrations, alongside **733/746** for Gemma 4 31B and **731/746** for Gemini 3.8 Flash given 30 worked examples; **233/240 = 97.1%** on synthetic Outlook mail), **98/100 exact matches** (`89/100` complete exact) on held-back real Outlook caches, **49/50 (98.0%)** on end-to-end real-world tandem searches, and **634/634** on qualification at **~0.43 s/query** locally.

### Open-Weight Releases ([Hugging Face &middot; `porkr`](https://huggingface.co/porkr))

| Model | Params &amp; License | Summary &amp; Verification |
|:--|:--|:--|
| **[porkr/Tofazzol-v2.1-1.5B](https://huggingface.co/porkr/Tofazzol-v2.1-1.5B)** | `1.54B` &middot; Apache 2.0 | Five-stage continual SFT of `Qwen2.5-Coder-1.5B-Instruct` with frozen-reference KL regularization and literal-identity weighting. **735/746 (98.5%)** executed file search at ~1/20th Gemma 4 31B's parameter count; **80/100** exact on held-back real Outlook mail (up from `66/100` in v2). Includes MLX and Transformers runners. |
| **[porkr/porkicoder-tab-namer-77m](https://huggingface.co/porkr/porkicoder-tab-namer-77m)** | `76.96M` &middot; Apache 2.0 | Leak-checked Title-SFT `FLAN-T5-small` predecessor for local terminal tab naming. Averaged **7.28** vs Google base **3.12** (`+4.17`) on `n=500` blind tasks, and **7.59** / **7.55** across two sealed `n=1,000` holdouts. |

---

## Selected Empirical Research &amp; Mechanistic Notes

All **17+ published reports** keep negative results, claim boundaries, and superseded checkpoints public alongside positive findings: **[porkicoder.com/research](https://porkicoder.com/research/)**.

| Study | Focus | Core Empirical Finding |
|:--|:--|:--|
| **[TabNamer-75M: Local Semantic Engine from Scratch](https://porkicoder.com/research/tab-namer-75m-2026-11-27.html)** | Scratch architecture, UL2, DPO &amp; ONNX parity | Reallocating untied vocab tables into a 10E/4D RoPE+SwiGLU body (`+38.6%`) + gentle NLL-tethered DPO (`beta=0.3`) beat fine-tuned FLAN-T5 `57.3%` blind head-to-head with zero pretrained weights; aggressive DPO (`beta=2.0`) caused subword concatenation collapse. |
| **[Small Models, Narrow Tasks](https://porkicoder.com/research/tofazzol-small-model-narrow-task-specialization-2026-11-08.html)** | Specialization vs frontier scale | Replaying `3,944` saved completions across `986` executed cases under one frozen broker showed a zero-shot `1.5B` specialist matching 30-shot `Gemma 4 31B` (`735` vs `733/746`) on file search while trailing on broader mail schemas (`217` vs `240/240`). |
| **[Synthetic Email Gains &amp; Executed Retrieval](https://porkicoder.com/research/tofazzol-synthetic-email-gains-and-executed-retrieval-2026-11-08.html)** | Continual learning &amp; benchmark blind spots | Across `20` checkpoints, synthetic dev jumped `176/200 -> 199/200` while main executed mail stayed `217/240` (`+19 / -19` hidden case churn), and a historical `240/240` synthetic leader underperformed production on real work mail (`29/30` vs `30/30`). |
| **[Tab Namer 6.9M](https://porkicoder.com/research/tab-namer-6-9m.html) &amp; [18.59M Context Audit](https://porkicoder.com/research/tab-namer-task-context-2026-11-25.html)** | Constrained decoding &amp; dataset forensics | Zero-parameter byte-BPE prefix-trie source-word decoding lifted a `6.9M` scratch GPT (`91%` smaller than FLAN-T5) from `470/738` unrestricted to `645/738` useful (`+6.25 pp` vs FLAN-T5 on `n=1,200` under Gemma 4); archive provenance auditing exposed why uncontextualized assistant lists overstate single-turn scores. |
| **[KarenBench-50](https://porkicoder.com/research/karenbench.html)** | Multi-lab blind behavioral evaluation | `50` isolated scenarios across unsolicited scolding, rule-lawyering, and safety theater at matched medium reasoning effort, scored blind by a 3-lab cross-family judge panel with self-preference controls. |
| **Looped NVFP4 MoE Refusal Geometry &amp; Real-Trace SFT** | Mechanistic steering &amp; data deconfounding | Decomposed refusal writes across `48` recurrent visits of a 3x looped NVFP4 MoE reasoning model on GB10 — proving `90–95%` of refusal writes come from MoE experts rather than BF16 attention, and building a QR coding/negation-orthogonalized Triton projection (`0.000000` lexical cosine overlap) after catching a `0/600` negation-coding wipeout in embedding row editing. Separate study deconfounds loss masking and token-budget matching in deployed IDE trace SFT. |

---

## Upstream Open Source — Apple MLX

[![PRs to ml-explore/mlx](https://img.shields.io/github/issues-search?query=repo%3Aml-explore%2Fmlx%20author%3Aishtihoss%20type%3Apr&style=flat-square&label=ml-explore%2Fmlx%20PRs&labelColor=11161F&color=2563EB)](https://github.com/ml-explore/mlx/pulls?q=is%3Apr+author%3Aishtihoss)

Upstream patches to **[ml-explore/mlx](https://github.com/ml-explore/mlx)** across `mlx.nn` and `mlx.optimizers`, each verified against PyTorch and NumPy reference implementations:

- **`BatchNorm` unbiased running variance ([#3817](https://github.com/ml-explore/mlx/pull/3817), merged):** Separated training normalization variance from `ddof=1` `running_var` updates across 2D/3D/4D inputs so `eval()` statistics match PyTorch.
- **`Adafactor` >2D parameter factorization ([#3652](https://github.com/ml-explore/mlx/pull/3652), merged):** Replaced strictly 2D `matmul` second-moment reconstruction with broadcasting outer products for conv/stacked tensors (`< 4e-9` parity vs reference).
- **`nll_loss` non-default axis reduction ([#3651](https://github.com/ml-explore/mlx/pull/3651), merged):** Fixed hardcoded trailing-axis expand/squeeze that crashed or silently misreduced non-default `axis` inputs.
- **Additional merged &amp; submitted fixes:** `Upsample` singleton `align_corners` division-by-zero ([#3769](https://github.com/ml-explore/mlx/pull/3769)), `GroupNorm` / `InstanceNorm` rank and channel-divisibility validation ([#3653](https://github.com/ml-explore/mlx/pull/3653)), `ConvTranspose2d/3d` spatial kernel repr ([#3724](https://github.com/ml-explore/mlx/pull/3724)), `Bilinear` weight-dimension docs ([#3758](https://github.com/ml-explore/mlx/pull/3758)), and `MultiOptimizer` empty parameter-group handling ([#4570](https://github.com/ml-explore/mlx/pull/4570)).

---

## Production Systems (Designed, Built &amp; Operated End-to-End)

| System | Stack &amp; Runtime | Technical Summary |
|:--|:--|:--|
| **[PorkiCoder 3.0](https://porkicoder.com)** | `TypeScript/JS` &middot; `Electron` &middot; `ONNX Runtime` &middot; `MCP` | Multi-agent desktop coding environment that orchestrates parallel subagents, terminal sessions, and tool approvals. Runs `TabNamer-75M` (`wf16` ONNX) completely offline for semantic jump (`Cmd+Shift+K`), stuck-agent loop detection, cross-tab collision radar, and inline code explanations. |
| **[Shlexball 2.0](https://shlexball.com)** | `Rust` &middot; `Apple Silicon MLX` &middot; `macOS XPC Sandbox` | Independent native macOS search application for files, PDFs, Office documents, media metadata, and local Microsoft Outlook caches. Executes `Tofazzol v3` (`1.7B`) on-device inside an OS-enforced read-only sandbox with AEAD-authenticated model delivery. |
| **[Resumehog](https://resumehog.com)** | `Node.js` &middot; `PostgreSQL` &middot; `Structured LLM Pipelines` | Profitable role-calibrated resume tailoring platform that extracts hiring-rubric signals from job specifications and compiles layout-verified PDFs without keyword stuffing. |
| **[Hogmatix](https://hogmatix.com)** | `Web` &middot; `OAuth` &middot; `MCP Agent Tools` | Unified multi-account scheduling and publishing queue across X, YouTube, and TikTok, operable from both the web dashboard and programmatic MCP agent toolchains. |

---

## Technical Scope

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/stack-matrix-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/stack-matrix-light.svg" />
  <img src="./assets/stack-matrix-dark.svg" alt="Technical scope: Training and Alignment (Scratch UL2 denoising pretraining, Asymmetric RoPE + SwiGLU + RMSNorm, On-policy DPO / SimPO and SWA soups, KL-regularized continual SFT, Custom BPE and activation steering), Evaluation Science (Executed sandbox test harnesses, Position-swapped blind judging, SHA-256 and 12-gram leak firewalls, Sealed confirmation holdout sets, Session-clustered bootstrap CIs), Inference and Kernels (Apple MLX upstream contributor, ONNX Runtime wf16 / INT8 parity, PyTorch / torch.compile / Triton, vLLM and speculative decoding, Trie-constrained beam decoding), Systems and Agents (Rust and macOS XPC read-only sandbox, TypeScript / Node.js / Electron, Parallel multi-agent orchestration, Model Context Protocol MCP, NVIDIA GB10 / Linux / PostgreSQL)." width="100%" />
</picture>

---

## Contribution Telemetry

<!-- Regenerated twice daily by .github/workflows/profile-graphics.yml from the GitHub GraphQL API. -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ishtihoss/ishtihoss/output/telemetry-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/ishtihoss/ishtihoss/output/telemetry-light.svg" />
  <img src="https://raw.githubusercontent.com/ishtihoss/ishtihoss/output/telemetry.svg" alt="GitHub contribution telemetry: total contributions, rolling 52-week total, current and longest streak, and 52-week contribution calendar." width="100%" />
</picture>
