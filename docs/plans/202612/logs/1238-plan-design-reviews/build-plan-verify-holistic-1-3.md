Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4 (Group 1: Tasks 1–4; Group 2: Tasks 5–7; Group 3: Tasks 8–12; Group 4: Tasks 13–16)

## Integration Gaps

0 — None. Feature code is unchanged since attempt 2 (`git diff --stat 5640bbf69..HEAD` touches only `conventions.test.ts`, the new `scrub-secrets.test.ts`, dev's `.bkit/templates/scripts/ci/bkit-unit-budget.mjs` and run logs), so the cross-group checks recorded in `build-plan-verify-holistic-1-2.md` still hold. Re-confirmed in the code:

- **Shared stale-evidence rule (Tasks 4, 9, 16 ↔ Task 3):** `evaluateStaleRejectedChecks` is exported once from `review-findings.ts`, and `status.ts:366,392` floors through `reviewVerdict` with `criticalFloor: "CONCERNS"`.
- **Scrubbed keys (Task 15 ↔ Tasks 3, 6, 11):** `steps.ts:1782` scrubs `location` before ids and keys are built, and `review.ts:878` scrubs both keys on `EXIT_KEY_MISMATCH`, both through leaf `scrub-secrets.ts`.
- **Workflow quoting (Task 11 ↔ Task 6):** `bkit-plan.md:457` and `bkit-design.md:489,520` single-quote `--key`, `--why` and `--run`.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `PASS`, 0 gaps, covering Groups 1–2 only.
- `build-plan-verify-holistic-1-2.md`: `PASS`, 0 gaps, covering 4 of 4 groups. The holistic gate after it (`build-holistic-gate-1-2.md`) then failed 2 `conventions.test.ts` cases on `scrub-secrets.ts`. `build-plan-gaps-remediate-holistic-1-2-log.md` fixed both (a `HELPER_SOURCES` entry and a new `scrub-secrets.test.ts` with 5 tests), and its gate log shows `Test Files  204 passed (204)`.
- Group verifies: `build-plan-verify-1-1.md`, `-2-1`, `-3-2` and `-4-1` were `PASS`. `-3-1` was `CONCERNS` with 1 fixable Task 11 gap, fixed by `build-plan-gaps-remediate-3-1-log.md`.

## Notes

- **Diff coverage:** `tmp/bkit-diff-1238-plan-design-reviews.md` is partial diff coverage (10407 diff lines across 107 files, 20 largest shown). Files it cut were checked directly. The ceiling file was read with `git diff origin/dev...HEAD -- ':(glob)**/bkit-text-ceiling.json'`.
- **The one gap (Task 7):** `bash scripts/graphify/bkit-graphify.sh check-at HEAD` (the clean-checkout form that pre-push and CI run) exited 1 on `770f64e56`, and attempt 2 had it at exit 0 on `a8d61f520`. The only drifted line is the `shared/text.ts` import-time row (downstream files 254 → 255, tests 157 → 158). That matches one new test file reaching `shared/text.ts`: the remediation's `scrub-secrets.test.ts` (via `scrub-secrets.ts` → `../lib.js`). Neither the holistic gate nor the remediation step runs the graph check, which is why it slipped through. A graph refresh and a commit fix it.
- **Tasks satisfied (1–6, 8–16):** every `DONE WHEN` holds. All 36 `TEST FIRST` test names exist in their planned files (scripted name check, 0 missing), and all 36 `Derived Test Matrix` rows map to them. Challenge Tasks 8–16 name their test in `TEST FIRST` instead of `DONE WHEN`, which is the shape the engine writes for challenge tasks.
- **Checks run this attempt (1-minute load about 9–11):**
  - Batch 1 `pnpm bkit:test:file` (`conventions`, `scrub-secrets`, `review-findings`, `challenge`, `review`, `review.integration`, `summary`, `commands/workflow/status`, `cli-doc`): exit 0, `Test Files  9 passed (9)`, `Tests  456 passed (456)`.
  - Batch 2 `pnpm bkit:test:file` (`steps`, `workflow-shape`, `instructions`, `instructions-coverage`, `instructions-sources`, `prompt-notation`, `verdict-vocabulary`, `status-holes`, `owner-wait-rows`, `question-option-format`, `trackers`, `catalog-parity`, `ask-point-authority`): exit 0, `Test Files  13 passed (13)`, `Tests  1323 passed (1323)`.
  - `pnpm typecheck` exit 0. `pnpm bkit:check:dist` exit 0. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exit 0 with no output. `pnpm bkit:text:ceiling check` printed `ok — prompts 86042, workflows 58507`.
- **Word ceiling:** `scripts/gate/bkit-text-ceiling.json` raises `prompts` to 86042 and `workflows` to 58507, with `reason` changed to `#1238 plan and design reviews on shared findings engine`. A `reason` change is the owner's raise, so this is not a gap.
- **Documentation Updates:** `docs/data-schema.md`, `.bkit/core/.bkit/jsonl.md`, `docs/deployments.md`, `docs/testing.md`, `.bkit/core/.bkit/workflows.md` and `.bkit/core/.bkit/prompts.md` all carry the plan and design review content. `docs/decisions.jsonl` has both `1238-*` rows. `docs/capabilities.md` is the Task 7 gap above. `docs/observability.md` § `[bkit-review]` prefix documents the all-unmarked warning.
- **Decision record:** `build-decision-1-1.md` holds the owner's answer `#1238 Q1: A` (2026-12-17), not assumed.
- **Test-first audit:** none supplied as input this attempt, so step 8 had nothing to decide.
- **Dogfood (Task 7):** this verifier is not allowed to install, so it did not re-run the scratch-consumer dogfood. The recorded 5-host run in `build-plan-tasks-2-log.md` stands.
- **Working tree:** the modified `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md` belongs to another issue and was left alone.

## Identified Gaps Log

TASK 7: `docs/capabilities.md` drifts at HEAD 770f64e56 — `bash scripts/graphify/bkit-graphify.sh check-at HEAD` exits 1 ([graph] DRIFT: `.bkit/core/engine/shared/text.ts` Downstream files 254/157 committed vs 255/158 rebuilt) because remediation commit bbba06a90 added `.bkit/core/engine/commands/workflow/scrub-secrets.test.ts` (scrub-secrets.ts → ../lib.js → shared/text.ts) without refreshing the graph, so the DONE WHEN `pnpm bkit:graph:check` no longer succeeds; fix: `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`, then commit `docs/capabilities.md` (and `DETAILS.md` if it changes) — Fixable: true
