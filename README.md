# sessionlens

**Live:** <https://yqecea.github.io/sessionlens/>

A browser-only agent trace and token-cost debugger for Claude Code, Codex CLI, and Hermes transcripts. Paste a `.jsonl` file and get a navigable timeline with per-turn token usage, editable cost estimates, and anomaly flags. Nothing is uploaded: parsing and analysis run client-side.

![demo: loading a sample transcript and navigating the timeline](docs/screenshots/demo.gif)

## Problem

Agent logs bury the two things that matter most: where the tokens went and where the run went sideways. Session transcripts are large JSONL files, and raw grep does not show cost, cache behavior, or retry patterns.

## What's inside

- **Per-turn token chart** plus a cumulative line, so spikes are visible at a glance.
- **Editable per-model cost table** (input, output, cache read, cache write rates).
- **Anomaly flags** pinned to the exact turn: retry loops, cold-cache turns, token spikes above the session median, context-window pressure.
- **Keyboard-driven detail pane** for every event (`j` / `k`, `/` filter, `?` help, `Escape`).
- **Sample transcripts** for all three formats under [`public/samples/`](public/samples/): `claude-code.sample.jsonl`, `codex.sample.jsonl`, `hermes.sample.jsonl`.
- **Visible parse-failure count** in the header, so malformed lines are not dropped silently.

Supported inputs:

- Claude Code session `.jsonl` exports
- Codex CLI rollout `.jsonl` logs
- Hermes agent trace `.jsonl`
- any line-delimited file the parser can coerce

## Run locally

Requirements: Node.js 20+ and pnpm 9 (`packageManager` is pinned to `pnpm@9.15.0`).

```bash
pnpm install
pnpm dev          # Next.js dev server
pnpm test         # Vitest unit tests for parsers and analysis
pnpm build        # static export into out/
pnpm test:e2e     # Playwright: interaction, axe accessibility, console-error gates
pnpm screenshots  # regenerate docs/screenshots/*
```

## Status

- `v0.1.0` — working static app, deployed at <https://yqecea.github.io/sessionlens/>.
- GitHub Actions CI and Pages deploy were green on the last pushed commit (`3d76561`, 2026-11-29).
- The e2e suite asserts zero serious/critical axe violations and zero console/page errors on the main view.
- Scope: local transcript analysis only. There is no backend, account system, or upload endpoint.

## Links

- Live app: <https://yqecea.github.io/sessionlens/>
- Sample transcripts: [`public/samples/`](public/samples/)
- Screenshots: [`docs/screenshots/`](docs/screenshots/)
- License: [MIT](LICENSE)
