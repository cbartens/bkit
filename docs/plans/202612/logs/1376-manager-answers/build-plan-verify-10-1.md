Verdict: PASS
Failures: 0
Fixable: false
Tasks: 28, 31
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 10

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Every engine result below comes from `dist/cli.js` in scratch checkouts under `tmp/1376-verify10/`. `dist/` equals the current source of the three changed files once layout and types are removed.

- **Old names:** none is lost in this repository. 15655 paths (base commit and branch together) were tried as full path, every path ending and bare name, with both slash directions; names with a hook word were also tried in 27 further spellings, such as a line range, trailing punctuation, bold text or a comma list. That made 356324 words: 12140 matched before, 0 lost, 2437 gained. The gained names are the 5 hook sources and 6 hook tests that no list named. Of 14485 lines in past plans and audits that matched before, 0 are lost.
- **One side only:** a hook file that only the base commit holds, only the checkout holds, or that is not committed yet is recognised, also after both folders are deleted.
- **Refused or accepted:** with a case removed, `apply` and `record` give exit 7 and write no row. With lines and cases only added, they give exit 0 and store `guardFiles`. `src/hooks/useThing.ts` and test files of other folders start nothing.
- **Task numbers:** `Task 4` and `TASK 4` work in the title and in the text. An unknown number, `Task 40`, a pause without a plan and `Task 5` (an ordinary file) stay with the manager while a case is gone.
- **Two questions in one file:** answered one by one, the unrelated one is accepted and the guard one is refused. Both in one call are refused together and nothing is written, as the command's help says.
- **Summary:** the guard check stays quiet with only additions, reads `FAIL` once a case went, and still reads `FAIL` after `workflows start`. This held for a task number, bare names, a debug `record` row and a row with a proof (`verified: true`). Owner rows hold the right `guardFiles`; an owner's answer after the restart clears the `FAIL` only for the same title and guard file.
- **`.agents/context.md`:** goes to the owner from the title, text, reason, `--artifact` and a plan review's list. `Stop` stays allowed. Seven neighbours stay with the manager. Over the tracked files, 0 owner-only matches are lost and 2 gained: `.agents/context.md` and `.bkit/core/.agents/context.md`.
- **Size:** 3312 to 3355 and 1499 to 1495, together +39. Confirmed.
- **Consumer repo:** no gap. The install manifest writes only `bkit-*` hook files, which hold the helpers' code inline, so `guardrails-shell.js` is no installed file there. `bkit-guardrails` and `bkit-gateguard` by bare name, and any file by its path in a host's hook folder, still go to the owner.
- **Checks run:** the three named test files, 672 of 672 passed; `pnpm typecheck`, `oxlint` and Prettier on the six files, and the text ceiling (6095, 89731, 59146) passed. No guard, must-block case, workflow, prompt or ceiling file changed.
- **Taken over:** two Task 27 tests, `an edit of the network allowlist stays with the owner` and `record --by=manager refuses an edit of the network allowlist`. Only the assertions of the replaced order changed. Other changes to existing tests are inputs only.
- **Sensitive files:** `build-decision-1-1.md` Q1 (owner, Q26 A) covers the changed engine files.

Limits in how a guard file is recognised. All are LOW, none breaks the order or a `DONE WHEN`, and none is to be repaired in this build:

1. **Lets through:** the task is read only from the plan beside the logs. With `Plan: docs/plans/202610/other-plan.md` in the pause header and the task only in that file, `Task 4` gives exit 0 with a case gone. The workflow always uses the standard path; 2 of 396 past pauses named another one.
2. **Lets through:** `Tasks 4 and 5` and `task 4` are not read as task numbers. The order names only `Task {N}` and `TASK {N}`.
3. **Lets through:** a bare name that neither the base commit nor the checkout holds, such as a planned `guardrails-net.js`, no longer matches; the old pattern matched it. By full path it still does. This follows from reading the names from the folders.
4. **Lets through, as before:** `preflight-*.sh` or `core/hooks/preflight-*.sh` as a pattern, a name without its extension, and the installed `bkit-readguard.cjs`, `bkit-preflight.sh` and `bkit-rules.cjs` by bare name. By full path they match.
5. **Asks too often:** a file elsewhere whose name equals or ends in a hook file's name (`src/lib/shell-lex.js`, `src/my-shell-lex.js`) starts the comparison. It is refused only when a case is gone.
6. **Asks too often, as before:** after a restart, an owner's answer that spells the guard file differently from the manager's row (full path against bare name) does not clear the `FAIL`.

Outside the tasks, no gap: `namesGuardFile` and `guardFilesIn` are now used by tests only. The refusal text of `decisions record` still says "the network allowlist" without naming `.agents/context.md`.

Refused during this run: one scratch setup command that held `git branch -D dev`. The step was not needed and was dropped.

## Identified Gaps Log

None
