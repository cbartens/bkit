Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 48: Migration drops only git asks the tiers decide — `covered()` in `.bkit/core/engine/install/local-asks.ts` now uses `gitCovered` (lost-work subcommands, `--no-verify`, force pushes, pushes naming main/master or a tag); other git asks and all curl/wget asks move to `bkit.guard.production` (`.bkit/core/engine/install/local-asks.ts`)
DONE — TASK 49: Hard `control-file-write` deny for shell and Edit-tool writes under `<git-common>/bkit-outbox/manage/` and `guard/` — pattern added to `LIVE_FILE_PATTERNS` and `EDIT_LIVE_PATTERNS`, `controlFileWrite` in `classifyShell`, `editTier` hard tier for absolute paths, Hook Text entries and `docs/security.md` line (`.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/hooks/gateguard-engine.js`)

Files changed: `.bkit/core/engine/install/local-asks.ts`, `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/hooks/gateguard-engine.js`, `.bkit/instructions.md` (two Hook Text entries), `docs/security.md`.
Tests: `local-asks.test.ts` 8/8, `guardrails-tiers.integration.test.ts` 39/39, `guardrails-tiers.test.ts` 38/38, `gateguard-parity.integration.test.ts` 377/377. `pnpm bkit:lint:file` clean; `pnpm bkit:text:ceiling check` ok (prompts 79615, workflows 56709). guardrails-cursor tests and mirrors not run; mirrors need regeneration by the orchestrator.
