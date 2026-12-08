Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Tell a scratch path from a repo path — editRepoRelative helper shared by editTier, new isScratchPath; 48 guardrails-tiers tests pass (.bkit/core/hooks/gateguard-engine.js)
DONE — TASK 2: Skip every checklist for a scratch path on all five hosts — prepareAdvice returns null for a scratch path; 385 gateguard-parity tests pass; Codex patch test passes because the block names app-real.ts and not scratch-only.md (.bkit/core/hooks/gateguard-engine.js)
DONE — TASK 3: Leave scratch targets out of the shell-edit evidence — scratchTarget check in addEvidenceTarget after the unresolved-directory uncertainty (.bkit/core/hooks/guardrails-shell.js)
DONE — TASK 4: Document which paths get no checklist — providers.md (2 table rows, 1 bullet) and prompts.md (1 row) (.bkit/core/.bkit/providers.md, .bkit/core/.bkit/prompts.md)
DONE — TASK 5: Re-render mirrors and prove in a fresh consumer — upgrade run, bkit check exit 0, dogfood test 39 pass, fresh install prints nothing for tmp/notes.md and "New file" for src/notes.ts
