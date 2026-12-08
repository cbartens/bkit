Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6 (Groups 1–6, Tasks 1–13)

## Integration Gaps

1 — Group 3 (`TASK 7`) ↔ Group 5 (`TASK 10`) ADR drift in `docs/decisions.jsonl`:

- **Group 3 (`TASK 7`) ↔ Group 5 (`TASK 10`):** `docs/decisions.jsonl:806` (row `guardrail-tiers-parsed-on-script-hosts-globs-on-permission-tables`, `updates: 3`, appended in Group 3 `TASK 7`) states in its `rationale` that `"opencode's lease key stays last with the value \`ask\`, so a plain \`git push --force\` still ends on deny"` (and retains `"its ask rows for \`--no-verify\` sit after the \`git push --force-with-lease*\` allow"`). Group 5 (`TASK 10`) moved `"git push --force-with-lease*": "ask"` out of last place in `.bkit/shared/.opencode/opencode.json` (and `.opencode/opencode.json` / `.bkit/instructions.md`) to immediately after `"git push --force*"` / `"git push -f*"` and ahead of the `--no-verify` ask rows and all anywhere-force deny rows so combined force-push flags (`--force-with-lease --force`, `-f`, `+refspec`, `-vf`) stay denied. Leaving the `#1019` ADR claiming the lease key stays last contradicts the shipped config and Group 6's integration tests (`opencode.integration.test.ts:567-570, 612-615`). Fixable in the holistic fix round by appending an updated row (`bkit ledgers append`) for `guardrail-tiers-parsed-on-script-hosts-globs-on-permission-tables` whose rationale reflects the post-TASK-10 placement.

All other cross-group contracts align:

- **Group 1 ↔ Group 2 (pre-push hints vs widened ask tier):** `.bkit/templates/.husky/pre-push` and `.husky/pre-push` recommend `pnpm bkit branches push --mode=feature`, which triggers neither ask nor deny on any host.
- **Group 2 ↔ Group 3 ↔ Group 4 ↔ Group 5 (Codex hold-once, `cwd`-scoped retry key, driver migration & takeover):** Group 5 (`TASK 11`) updated `decideShell` inside the managed block of `.bkit/core/.codex/hooks/bkit-guardrails.cjs:86` (and `.codex/hooks/bkit-guardrails.cjs:2637`) to include `ctx && ctx.cwd ? ctx.cwd : ""` in the `adviseOnceDelivery` signature without changing the driver below `// bkit:end`, so `TASK 6`'s `RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `TASK 9`'s taken-over migration test, and `TASK 4`'s parity/all-hosts verdict adapters remain consistent.
- **Group 2 ↔ Group 5 ↔ Group 6 (OpenCode key placement, legacy merge, mirrors, instruction index & takeover tests):** `.bkit/shared/.opencode/opencode.json:74-105`, `.opencode/opencode.json:155-186`, `.bkit/instructions.md:9880-9911`, and Group 6's taken-over `opencode.integration.test.ts` tests (`TASK 12`, `TASK 13`) together with `TASK 10`'s combined-flag deny test agree on exact key order and legacy `"allow"` → `"ask"` merge reconciliation.

## Previously Attempted

`docs/plans/202611/logs/1019-git-rules-shell/build-plan-verify-holistic-1-1.md` (Holistic attempt 1, `Verdict: PASS` for Groups 1–4 / Tasks 1–9 before Challenge Round 1 added Group 5 Tasks 10–11 and takeover Group 6 Tasks 12–13). Per-group verification reports reviewed: `build-plan-verify-5-1.md`, `build-plan-verify-6-1.md` (plus `build-plan-tasks-5-log.md`, `build-plan-tasks-6-log.md`, and Groups 1–4 summaries in `build-plan-verify-holistic-1-1.md`).

## Notes

- **Diff coverage:** `tmp/bkit-diff-1019-git-rules-shell.md` (`partial: false`, 44 files) reviewed alongside direct file reads of `.bkit/shared/.opencode/opencode.json`, `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/engine/install/modules/opencode.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`, and `docs/decisions.jsonl`.
- **Fast non-lock checks run here (no `tests.lock` held):**
  - `pnpm bkit:check:dist` — exit 0.
  - `pnpm -s bkit:text:ceiling check` — exit 0 (`[bkit:text:ceiling] ok — prompts 79619, workflows 56706`).
  - `BKIT_ENGINE_JOURNAL=off node dist/cli.js check` — exit 0 (`0 write(s) would occur.`, no mirror drift).
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` — exit 0 (no drift).
  - `git grep -n "PROHIBITED list"` across `.bkit/core/hooks`, `.bkit/core/.codex`, `.claude/hooks`, `.codex/hooks`, `.cursor/hooks`, `.opencode/plugin`, `.agents/plugins/bkit/hooks` — zero matches (corroborated with known-hit `git grep` on `Git, CI & Merges` hitting `.bkit/core/hooks/gateguard-engine.js:429`).
- **Task summary (Tasks 1–13 satisfied against their individual `DONE WHEN` criteria):**
  - **Tasks 1–9 (Groups 1–4):** All remain satisfied as verified in `build-plan-verify-holistic-1-1.md`, with TASK 2's two OpenCode key-order tests cleanly taken over by Group 6 (`TASK 12`, `TASK 13`) and TASK 6's unedited-driver test taken over by Group 4 (`TASK 9`).
  - **TASK 10 (Group 5):** `"git push --force-with-lease*": "ask"` sits immediately after `"git push --force*"` / `"git push -f*"` and before all anywhere-force deny rows in `.bkit/shared/.opencode/opencode.json:74-105`, `.opencode/opencode.json:155-186`, and `.bkit/instructions.md:9880-9911`; `force-push flags combined with --force-with-lease stay denied in permission.bash` landed in `opencode.integration.test.ts:618-662` (`build-plan-verify-5-1.md`).
  - **TASK 11 (Group 5):** `decideShell` in `.bkit/core/.codex/hooks/bkit-guardrails.cjs:86` and `.codex/hooks/bkit-guardrails.cjs:2637` uses `JSON.stringify([v.tier, ctx && ctx.cwd ? ctx.cwd : "", c])`; `holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex` landed in `guardrails-parity.integration.test.ts:665-680` (`build-plan-verify-5-1.md`).
  - **TASK 12 & TASK 13 (Group 6):** Taken-over OpenCode integration tests in `opencode.integration.test.ts:563-616` preserve all `PUSH_VERDICTS` and legacy-merge checks while verifying the TASK 10 placement immediately after `"git push -f*"` and ahead of anywhere-force deny rows (`build-plan-verify-6-1.md`).
- **Decision records (`bkit decisions answers`):**
  - `docs/plans/202611/logs/1019-git-rules-shell/build-decision-1-1.md`: `q=1`, `Task 2`, `Accept` (`by: owner`, `assumed: false` from CLI; record body explicitly notes it is the orchestrator's answer under the owner's away rule — `assumed, not the owner's acceptance`). Accepts the Group 2 Task 2 global-option commit/grep edge-case gap; no gap logged here.
  - `docs/plans/202611/logs/1019-git-rules-shell/build-decision-1-2.md`: authorised the Group 3 remediation round leading to takeover TASK 9 (waives no gap).
- **Test-first audit notes from per-group reports (no gaps):**
  - **Unproven (Group 2):** 4 Task 2 and 1 Task 4 `index.integration.test.ts` tests with escaped backticks in their names (`build-plan-verify-2-1.md`, `.bkit/friction.jsonl` `1019-plan-test-names-with-escaped-backticks-read-as-missing`).
  - **Already landed (Group 2):** 2 Task 4 `guardrails-parity.integration.test.ts` tests pinning existing force-push deny and `.env` advisory behaviour.
  - **Taken over (Groups 4 & 6):** Task 9 (`write.test.ts`), Task 12 and Task 13 (`opencode.integration.test.ts`), all judged satisfied against `DONE WHEN` and `Derived Test Matrix`.
- **Mandatory checks:** All 29 `Derived Test Matrix` rows map to implemented `DONE WHEN` / `TEST FIRST` tests; `.agents/docs.md` requires no new row; `docs/observability.md` does not apply; 1 cross-group ADR drift gap in `docs/decisions.jsonl` logged below.

## Identified Gaps Log

INTEGRATION: Group 3 (TASK 7) docs/decisions.jsonl:806 row guardrail-tiers-parsed-on-script-hosts-globs-on-permission-tables still claims opencode's lease key stays last with value ask (and --no-verify sits after lease allow), contradicting Group 5 (TASK 10) moving "git push --force-with-lease*": "ask" right after "git push -f*" and ahead of the anywhere-force deny rows in .bkit/shared/.opencode/opencode.json — Fixable: true
