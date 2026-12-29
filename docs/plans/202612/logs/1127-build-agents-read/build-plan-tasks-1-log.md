Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log
BLOCKED — TASK 1: whole-file verification ordering — summary.test.ts includes TASK 2 recorded-red ship Pruned Skills case; continuing TASK 2 under build orchestrator instruction before rerunning both tasks
DONE — TASK 1: Hand per-group SKILL.md paths through context brief and report given vs read skills — CLI sync and 285 tests across context.test.ts, summary.test.ts, skills.test.ts and cli-doc.test.ts pass (.bkit/core/engine/commands/workflow/context.ts)
DONE — TASK 2: Add skills recommend and prune outcome reports — CLI sync and 285 affected tests pass; resume preserves pruned recommendations (.bkit/core/engine/commands/workflow/skills.ts)
BLOCKED — TASK 4: test `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md` — extracts only steps finish keys but expects all 12 canonical lifecycle keys; ship-start-workflow, ship-close-workflow and ship-worktree-setup use other existing commands, outside this task
DONE — TASK 3: Update build skill mapping and file-read prompts — all five named test files passed, including unchanged all-host read-contract test; instruction check exits 0 and original word ceilings pass (.bkit/core/prompts/bkit-build-install-skills.md)
BLOCKED — TASK 4: preserve workflow ceiling — Step 6 restored verbatim under manager direction; concise Step 7 plus Build mapping changes yield 58530 words against baseline and cap 58512, a gap of 18 words; no other text offsets or ceiling changes authorized
BLOCKED — TASK 4: final workflow ceiling — source frozen with meaningful warnings, reasons and finish error propagation; baseline 58512, resulting 58541, cap 58512, gap 29 words (.bkit/core/workflows/bkit-ship.md)
BLOCKED — bkit:generate: Vitest tests lock exited before readiness (75); render tests gave up after 1200s waiting for tests
BLOCKED — TASK 5: regenerate mirrors and close failure ledger — final generation exits 0 with 309 render tests and two reviewed snapshots; first generation lock failure remains recorded; failure row kept TRIAGED pending full verification under build orchestrator instruction, and graph refresh changes three symbol-count lines in docs/capabilities.md and DETAILS.md
BLOCKED — TASK 4: required changed check exits 1 — related 420 tests pass; named tests report 32 failed, 10163 passed and 10 skipped across 8 failed and 142 passed files; format, prose and product/test types pass; legacy summary-count ternary replaced with equivalent lookup preserving two ship calls and one for other phases; no heavy rerun under scheduling hold
BLOCKED — TASK 4: final verification — equivalent legacy lookup passes single-file lint (exit 0); changed check completed exit 1 and is not retried under scheduling hold; known failing paths include .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts, .bkit/core/engine/audits/workflows/ship-invariants.test.ts and .bkit/core/engine/commands/workflow/tracker.test.ts; full stdout was truncated, so remaining failed file paths are unconfirmed
