Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Judged against `build-diff-2-1.md`, `build-brief-2-1.md` (identical to `build-brief-2-2.md`; its `Deviations` only names the run), the step logs, `build-tests-green-2-1.md` and the `Reword` notes in `build-plan-current.md`. No `build-decision-*` record and no earlier group 2 verify or remediation log exists.
- Test runs (this verify, 2026-12-08): `pnpm test` on `guardrails-parity.integration.test.ts`, `guardrails-tiers.test.ts`, `readguard-parity.integration.test.ts`, `guardrails-cursor.integration.test.ts`, `guardrails-tiers.integration.test.ts`, `status.test.ts`, `runs.test.ts`, `index.integration.test.ts`, `instructions-coverage.test.ts`, `agent-text-ceiling.test.ts`, `tests.test.ts`, `steps.test.ts`: 12 files, 1696 tests passed. `tests-base.integration.test.ts`: 1 failed, 53 passed (the Task 9 planned test, "expected 'unknown' not to be 'unknown'" at line 2427). `pnpm bkit:text:ceiling check`: "ok — prompts 79385, workflows 56697". `pnpm tsx .bkit/core/engine/cli.ts check`: exit 0, no drift line. `pnpm bkit:graph:check`: exit 1, DRIFT on `docs/capabilities.md`. `pnpm build`, the upgrade and `pnpm bkit:gate:static` were not run (no builds in this step); the tasks log reports `bkit:gate:changed` 10681 passed, 1 failed (the same Task 9 test).
- TASK 6: every `DONE WHEN` search prints nothing (known-hit control: `lexShell` found in `shell-lex.js`); the `$'don\'t'`, `pnpm --filter @scope/pkg publish`, `bash -c "git push --force origin $BRANCH"` and "the $$ special parameter before a quote ..." cases are present and pass. `stripCommandPrefix` is unchanged; the restored `env -S` lookup reads `-S` from the prefix it already returns, and the `env -S` / `/usr/bin/env -S` rows pass.
- TASK 7: `rg -n 'gitEnv|tmpdirValue|shred' .bkit/core/hooks` prints nothing; the kept test keeps its title (it never named `export`); `docs/security.md` line 276 and the CHANGELOG line name the parts.
- TASK 8: all named searches and tests pass, `validRun` names no `full_name` / `html_url` (the other `full_name` hits in `runs.ts` are the kept `gh` path fork checks), `bkit-ship.md:706` (Step 10) and its `.bkit/instructions.md` entry name none of the four fields, `dist/` carries none of the removed strings. Not ticked only for the nested-worktree matrix gap.
- TASK 9: every search and named test passes except its first `TEST FIRST` test. The tasks log's BLOCKED line diagnoses it as a fixture mismatch: with no `defaultReport` the diagnostic runner reruns the real file and reports classname `tests/a.test.ts`, not the sealed `SuiteA`; the producer helper at `tests-base.integration.test.ts:369-375` reads that way. The code step also dropped `message` and `detail` from `sameCaseExact` (the per-report failure match now compares name, state, classname and file), a change the task block does not list; the planned same-size test rewrites the failure message, so it needs it. `.bkit/core/.bkit/workflows.md` line 45 already reads "verifies its bound `localEvidence` capture" and "missing or changed captures", so re-read only matches `build-plan-current.md`.
- Test-first audit `delete-still-referenced` for `manifestMatchesReceipt`: all hits (`rg -l` over the repo) are under `docs/plans/` (archived 1052 logs and diffs, this run's plan and logs), text records of the old code, not a use of the symbol; no gap. `.bkit/core/engine` and `dist` hold no reference.
- Taken over: Task 10 `.bkit/core/engine/commands/workflow/tests.test.ts` "a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task" (rewritten by the owner-directed TASK 11 takeover, `f8ea41280`). It passes and checks the unapproved baseline the TASK 5 / TASK 11 matrix row names; Task 10 has no test of its own, so no gap.
- Unproven: none. Updated tests section: none. Already landed: none. `Enforced: true`.
- Documentation Updates rows for this group: `docs/data-schema.md`, `docs/testing.md`, `docs/observability.md`, `docs/security.md` line 276, `.bkit/instructions.md` and `CHANGELOG.md` are done; `docs/capabilities.md` is not (TASK 10 gap). `docs/testing.md` now drops "symlinks" from the rejected list although a link at an output path is still refused through "regular"; this is accurate, not a gap. The `docs/knowledge.jsonl` row is a utility-agent follow-up, not a runbook task. No new error path, so `docs/observability.md` logging needs nothing.

## Identified Gaps Log

Gap count: 3
TASK 9: `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown` — not-green — Fixable: true
TASK 8: Derived Test Matrix row "`bkit status invocation` still refuses a status file outside the checkout or inside a nested worktree (kept check)" has no nested-worktree test: `.bkit/core/engine/commands/workflow/status.test.ts` holds only "refuses to issue an invocation into a status file outside the issuing checkout", no test in the engine refuses a status file inside a worktree nested under the checkout (none at base `8b2fe46ae` either), while Task 8 rewrote `resolvesInside`, which carries that rejection — Fixable: true
TASK 10: `pnpm bkit:graph:check` fails with graphify installed: "[graph] DRIFT: docs/capabilities.md is not what this tree produces" (tests-base 39 -> 37 symbols, commands 2199 -> 2197, tests-base -> junit edge 34 -> 32, from Task 9's deletions); `docs/capabilities.md` was not refreshed. `pnpm bkit:gate:static` also cannot pass until the Task 9 test above goes green — Fixable: true
