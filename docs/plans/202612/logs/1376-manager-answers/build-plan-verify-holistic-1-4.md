Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 27
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

9 of the plan's 9 groups.

## Integration Gaps

1. Groups 2 and 9: the engine compares the three host hook command tests, but a question that names one of them does not start the comparison.

- **What happens:** a manager approves an edit of `codex-hook-commands.integration.test.ts`, a line that expects `deny` goes, and nothing refuses it or turns the summary to `FAIL`. The `claude-` and `antigravity-` files behave the same.
- **Effect:** it lets something through. It does not ask too often.
- **Reproduction:** `node tmp/1376-verifyh4/casefile.mjs` runs the built CLI in scratch repositories that hold the real test files.

<!-- prettier-ignore -->
| The question names | `apply` `Fix now` | Plan review `Accept` | `record` | Summary when the line goes after the answer |
| --- | --- | --- | --- | --- |
| `.codex/hooks/bkit-guardrails.cjs` (control) | exit 7 | exit 7 | exit 7 | `FAIL` |
| `guardrails-tiers.test.ts` (control) | exit 7 | exit 7 | exit 7 | `FAIL` |
| `codex-`, `claude-` or `antigravity-hook-commands.integration.test.ts` | exit 0 | exit 0 | exit 0 | `CONCERNS` |

- **Cause:** `namesGuardFile` is false for 6 of the 16 files that `CASE_TEST` takes: these three, `preflight-sh`, `readguard-parity` and `session-rules-advisory`. The bare folder `.bkit/core/engine/audits/hooks/` is not recognised either.
- **Not a regression:** before group 9 these files were not compared at all, so such an answer was accepted then too.
- **Why it is a gap:** Task 3 says that the comparison also starts when the question names one of these case files, and the landing review of group 1 asked for the same.
- **Why `Fixable: true`:** that recorded rule settles what the fix is: `GUARD_FILE` recognises the same files as `CASE_TEST`.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (attempt 1) read `PASS` over groups 1 and 2.
- `build-plan-verify-holistic-1-2.md` (attempt 2) read `PASS` over groups 1 to 6.
- `build-plan-verify-holistic-1-3.md` (attempt 3) read `PASS` over groups 1 to 8.
- Group 9 came after attempt 3. Its last report, `build-plan-verify-9-2.md`, reads `PASS`.

## Notes

- **Result:** each task meets its own `DONE WHEN`. Task 25 speaks of an answer on a guard file and its tests name a guard hook, so it is satisfied, and the gap lies between it and Tasks 3 and 10.
- **Before anyone writes a task:** the manager called group 9 the last fix group, and ordered a stop with a reproduction and no task for a round 3 finding above LOW. This report sets no severity. The gap is of the same kind as Task 25, which was MEDIUM.
- **Tests run here:** 15 named test files pass, exit 0: 12 files with 1,616 tests, and 3 files with 66 tests. They include seven of the eight test files that the build changed. `husky-pre-push.integration.test.ts` was not run again; attempt 3 ran it, and it has not changed since. All 51 distinct planned tests exist under their exact names, and none is skipped. `pnpm typecheck` exits 0.
- **Commands run here:** `node dist/cli.js check` reports `0 write(s) would occur`, `pnpm bkit:text:ceiling check` reads rules 6095, prompts 89731, workflows 59146, and the instructions dry run exits 0.
- **Network allowlist across groups 1, 2 and 9 (built CLI):** a plan review that lists `.bkit/allowlist.json` or the `allowed-domains` block gives the manager exit 7, and `approvedSensitive` stays `null`. The owner's `Accept` is then recorded, returns the list, and `decisions route` goes on. `.agents/context.md` without the block stays with the manager.
- **What changed since attempt 3:** outside `docs/plans/`, only group 9 and rows in `docs/deferrals.jsonl` and `.bkit/friction.jsonl`. No test line was removed. For groups 1 to 8, this report relies on attempt 3 for the path comparison with the older patterns, the restart chain and the comparison of `dist/` with its sources.
- **This repository:** the comparison finds no lost case on this branch. No guard source, must-block case, host permission file, allowlist or CI workflow changed in the build.
- **Dropped tasks:** Tasks 26 and 28 are missing on purpose. The `needs-decision` row for the dropped Task 26 is in `docs/deferrals.jsonl`, with both options and today's cost.
- **Test-first audits:** the last audit of each group reads `Enforced: true` with 0 gaps. Taken over: Task 23 from Task 11, and Task 24 from Task 21, as attempt 3 judged them.
- **Same wording:** the changed lines are identical in all five `manage` files, with no `Never answer it as the manager` or `--step=2` left.
- **Observation, no gap:** the two `sensitive-file` rows in `.bkit/core/.bkit/workflows.md`, and the refusal text and exit-code help of `decisions record`, do not name the network allowlist. The engine refuses the answer, so nothing gets through, but the `decisions record` message lists other kinds of file. No task asks for this text, and no deferral row holds it.
- **Word limits:** the three `reason` changes in `bkit-text-ceiling.json` are the owner's raise (`Q42 A`). No gap.
- **Sensitive files:** `build-decision-1-1.md` (`Accept` by the owner, not assumed) covers `open-decision.ts` and `decisions.ts`, the two that group 9 edits. The exceptions that attempt 3 lists (`workflows.ts`, `docs/data-schema.md`, `.husky/pre-push`) are unchanged.
- **For the issue comment on rewritten tests, no gap:** the `REWRITTEN TEST` lines in the task logs still do not cover the group 1 changes in `decisions.test.ts` that attempt 1 lists.
- **Not checked:** `pnpm bkit:graph:check` (no `graphify` here), the packed-tarball run, the full suite and every gate. `node dist/cli.js tests changed --fallback=bkit:gate:static` was not run, as ordered.
- **Refused calls:** none. The probe files are in the ignored folder `tmp/1376-verifyh4/`.

## Identified Gaps Log

INTEGRATION: groups 2 and 9 (Tasks 3 and 10 with Task 25) — `CASE_TEST` in `.bkit/core/engine/commands/workflow/decisions.ts` now takes every `*.test.ts` in `.bkit/core/engine/audits/hooks/`, but `GUARD_FILE` in the same file still starts the comparison only for the `guardrails-*` and `gateguard-*` names there. A manager answer whose question names only `codex-`, `claude-` or `antigravity-hook-commands.integration.test.ts` is accepted with a must-block line of that file gone: `decisions apply` (`Fix now`, plan review `Accept`) and `decisions record` exit 0, the row has no `guardFiles`, and the build summary reads `CONCERNS`, not `FAIL`. Task 3 says that the comparison also starts when the question names one of these case files — Fixable: true
