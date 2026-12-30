Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 27
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

9 of the plan's 9 groups.

## Integration Gaps

0. The gap of attempt 4 is closed.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`, `-2.md` and `-3.md` (attempts 1 to 3) read `PASS`, over groups 1 to 2, 1 to 6 and 1 to 8.
- `build-plan-verify-holistic-1-4.md` (attempt 4) read `CONCERNS` with one gap: a question that names only a hook test did not start the comparison of "must be blocked" cases. `build-plan-gaps-remediate-holistic-1-4-log.md` logs the fix, commit `0ac8fdd51`.

## Notes

- **The fix holds (built CLI, own cases):** `node tmp/1376-verifyh5/matrix.mjs` ran five spellings: a test file name that no list knows, `codex-hook-commands.integration.test.ts` with its folder, the bare folder with and without its last slash, and `*.test.ts` in the folder.
  - A line removed, a line edited, the file deleted or the file renamed: `decisions apply` `Fix now`, plan review `Accept`, and `decisions record` (file in the question, or as `--artifact`) each exit 7 and write no answer row.
  - The same change made after the approval turns the summary from `CONCERNS` to `FAIL`.
  - An edit that only adds a line is accepted everywhere, and the summary stays `CONCERNS`.
  - `docs/testing.md` and `src/hooks/useThing.ts` do not start the comparison.
- **After a restart:** the summary still reads `FAIL` after `workflows start`, also when the question names only the bare folder, and returns to `CONCERNS` when the case is back. In this probe `workflows start` left the question file in place; the planned test of Task 22 covers a file that moves away.
- **Pattern:** over 15,647 tracked files, `GUARD_FILE` loses no match against the versions before the fix and before group 9. It gains exactly the six hook tests that attempt 4 listed. No other path in `docs/` or in the source is new. The folder is named in one constant, `HOOK_CASE_DIR`, which both patterns and the `git ls-tree` list use, as ordered.
- **Observation, LOW, no gap: a hook test named without its full folder.** It lets something through; it does not ask too often.
  - **What happens:** a question that names only `codex-hook-commands.integration.test.ts` is accepted with a line of that file gone. `apply`, plan review and `record` exit 0, the row has no `guardFiles`, and the summary reads `CONCERNS`. The ten `guardrails-*` and `gateguard-*` tests are recognised by bare name; the other six and every new name are not.
  - **Slightly wider than reported so far:** a shortened path such as `audits/hooks/codex-hook-commands.integration.test.ts`, and the parent folder or a glob over it (`.bkit/core/engine/audits/**`), are missed too.
  - **Reproduction:** `node tmp/1376-verifyh5/matrix.mjs codex-hook-commands.integration.test.ts audits/hooks/codex-hook-commands.integration.test.ts`.
  - **Why no gap:** Task 3's own case files are recognised by bare name, Task 25 asks for a rule for the folder, and the manager's Q1 orders that same folder rule and no list of names.
  - **Why LOW:** the workflow's `Sensitive files` items and plan lists are written with the repository path. The closest recorded finding, a folder named without its last slash, is LOW as well. It is not impossible: the two past questions that name one of these six tests, both in `docs/plans/202612/logs/1290-guard-hooks-refused/build-decision-1-2.md`, name it bare, each to add a test.
  - **Open:** no row in `docs/deferrals.jsonl` holds this. The manager decides whether it becomes one.
- **The manager's Q2 is done:** the two `sensitive-file` rows, the exit-code help and the refusal text of `decisions record` name the network allowlist, and the installed copy has the same rows. No word limit rose.
- **Tests run here:** 10 named test files, 1,523 tests, all pass. They include seven of the eight test files that the build changed; `husky-pre-push.integration.test.ts` was not run, and the fix does not touch it. All 51 distinct planned tests exist under their exact names, and none is skipped. `pnpm typecheck` exits 0. The fix removed no test line.
- **Commands run here:** `node dist/cli.js check` reports `0 write(s) would occur`, `pnpm bkit:text:ceiling check` reads rules 6095, prompts 89731, workflows 59146, and the instructions dry run exits 0.
- **`dist/`:** with types, comments and layout removed, `decisions`, `open-decision`, `summary` and `workflows` are identical to their sources. It was not rebuilt.
- **Relied on, not repeated:** partial diff coverage in the supplied diff file, so the engine source was read with `git diff d385ff183..HEAD`. For groups 1 to 9 apart from the fix, this report relies on attempts 3 and 4 for the owner-only path comparison, the refusals per file kind and the test-first audits.
- **Guards:** no guard source, "must be blocked" case, hook test, host permission file, allowlist or CI workflow changed in the build.
- **Five extra tests of the fix:** they are not rows of the `Derived Test Matrix`. The manager's Q1 orders them, and their red run is known from the remediation log only.
- **Dropped tasks:** Tasks 26 and 28 are missing on purpose.
- **Accepted by the manager, not worse than described:** `--reason` in `decisions apply` is checked for the network allowlist only.
- **Word limits:** the three `reason` changes in `bkit-text-ceiling.json` are the owner's raise (`Q42 A`). No gap.
- **Sensitive files:** `build-decision-1-1.md` (`Accept` by the owner, not assumed) covers `decisions.ts` and `workflows.md`, which the fix edits. `.husky/pre-push` has its own owner approval (`Q18 A`); its four lines name this branch only.
- **For the issue comment on rewritten tests, no gap:** the `REWRITTEN TEST` lines in the task logs still do not cover the group 1 changes in `decisions.test.ts` that attempt 1 lists.
- **Not checked:** `pnpm bkit:graph:check` (no `graphify` here), the packed-tarball run, the full suite and every gate. `tests changed` was not run, as ordered.
- **Refused calls:** none. The probe files are in the ignored folder `tmp/1376-verifyh5/`.

## Identified Gaps Log

None
