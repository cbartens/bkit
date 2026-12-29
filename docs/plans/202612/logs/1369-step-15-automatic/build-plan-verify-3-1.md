Verdict: CONCERNS
Failures: 6
Fixable: true
Tasks: 6, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Test-first audit (`build-tests-green-3-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (all 13 Group 3 planned tests recorded red then passed; no taken-over, unproven, loosened, or already-landed entries).
- **Word ceiling (`scripts/gate/bkit-text-ceiling.json`):** Owner-approved Q196 A raise committed at `3e9e74851` updated both ceilings and `reason` strings (`prompts` `86744` → `87838`, `workflows` `58587` → `58820`), and `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` passed (60/60) — no gap.
- **Task 6 (satisfied):** `.bkit/core/prompts/bkit-build-test-proof.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/pipeline.md`, and all 9 named test suites plus `agent-wording.test.ts` pass (`models-table-parity.test.ts`, `model-presets-parity.test.ts`, `shipped-docs-refs.test.ts`, `prompt-notation.test.ts`, `verdict-vocabulary.test.ts`, `agent-wording.test.ts`, `models.test.ts`, `hosts.test.ts`, `claude.test.ts`, `check.integration.test.ts` 43/43).
- **Task 8 (satisfied):** `summary.ts` renders the side-by-side `## Test Proofs` table from active-run `test-proof` rows and omits it on clean builds; `summary.test.ts` passed (147/147).
- **Task 7 (2 fixable gaps):** `render/trackers.test.ts` fails on `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` indentation drift after Prettier formatted `bkit-build.md`, and `bkit-build.md` Step 15 places `steps finish --step=build-test-proof` outside `**If** NEEDS_PROOF_REVIEW = true:` (will fail with `EXIT_ARTIFACT` or double-log on `needsReview: false` resume short-circuit). `telemetry-workflow-writers.test.ts`, `untrusted-fence.test.ts`, `workflow-shape.test.ts`, and `status-holes.test.ts` passed.
- **Task 9 (2 fixable gaps):** `telemetry.ts` (329/329) and `run-facts.ts` (144/144) plus `docs/observability.md` / `docs/data-schema.md` / `.bkit/core/.bkit/jsonl.md` match, but `stats.ts` never renders `f.testProof` in `bkit stats` output / `.bkit/stats.md`, and `analysis.ts` `runFigureLines()` omits `reviewerErrors`, `hashDriftRefusals`, and `managerVerifiedClosures` (9 of 12 counters displayed).
- **Task 10 (2 fixable gaps):** `bkit-harvest.test.mjs` (89/89), `instructions.test.ts` (150/150), `instructions-sources.test.ts` (28/28), `pnpm bkit:check:dist`, `pnpm bkit:lint:prose` (0 errors), and `pnpm bkit:graph:check` (`docs/capabilities.md matches a rebuild at 3e9e74851`) passed, but `instructions-coverage.test.ts` fails on `.bkit/core/prompts/bkit-build-test-proof.md:60` vs `.bkit/instructions.md` spacing drift and `node dist/cli.js check` exits 1 with 11 drifted mirror writes across all five hosts. After fixing Tasks 7, 9, and 10, rebuild `dist/`, format markdown first, refresh `bkit-build.none.txt`, sync `.bkit/instructions.md`, re-run `bkit upgrade` (`bkit check` exit 0), refresh graphify (`docs/capabilities.md` / `DETAILS.md`), and keep `scripts/gate/bkit-text-ceiling.json` untouched (word-neutral fixes).

## Identified Gaps Log
TASK 7: `.bkit/core/engine/render/trackers.test.ts` fails on snapshot mismatch for `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` (lines 1239 and 1265-1266 indentation drifted after Prettier formatted `.bkit/core/workflows/bkit-build.md`) — Fixable: true
TASK 7: `.bkit/core/workflows/bkit-build.md` Step 15 places `steps finish --step=build-test-proof` with required `--artifact` flags for `build-test-proof-{RUN}.md` and `build-unproven-evidence-{RUN}.md` outside `**If** NEEDS_PROOF_REVIEW = true:`, so a resume short-circuit (`needsReview: false`) fails with `EXIT_ARTIFACT` when those files are absent or writes a duplicate step-done row — Fixable: true
TASK 9: `.bkit/core/engine/commands/stats.ts` does not render `f.testProof` in `runFigureSections` / `renderStatsMarkdown`, so `outcome.build.testProof` counters are missing from `bkit stats` CLI output and `.bkit/stats.md` — Fixable: true
TASK 9: `.bkit/core/engine/commands/analysis.ts` `runFigureLines()` prints only 9 of the 12 `outcome.build.testProof` counters, omitting `reviewerErrors`, `hashDriftRefusals`, and `managerVerifiedClosures` required by Task 9 `DONE WHEN` — Fixable: true
TASK 10: `.bkit/core/engine/tools/instructions-coverage.test.ts` fails (`the repo > has no coverage findings`): `.bkit/core/prompts/bkit-build-test-proof.md:60` has `` `{file}`::`{testName}` `` after formatting while `.bkit/instructions.md` under `#### bkit-build-test-proof` lists `` `{file}` :: `{testName}` `` — Fixable: true
TASK 10: `node dist/cli.js check` exits 1 (`11 write(s) would occur — DRIFT DETECTED`) across all five host mirrors (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/` for `bkit-build` and `bkit-build-test-proof`, plus `.bkit/version`) because source markdown formatting changed after `bkit upgrade` ran — Fixable: true
