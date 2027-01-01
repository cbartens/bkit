Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A build or ship fails and hands over, the next `/bkit-debug` breaks off between its lock and its start row (GitHub cannot be reached, or the dependency install fails), and the debug run after that gets no handover of the failed build and no log line
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3845` · **Goal:** in · **Confidence:** proven · **Evidence:** `last` is the newest `workflow-failed` row of any workflow, also of a run that never opened. Such a run wrote no input file, so no run has read the build's handover yet, but its failure row hides it. Debug takes its lock at `bkit-debug.md:313` and opens its run at `:402`; `prs probe` (`:318`, `:326`), `status route` (`:333`) and `worktrees setup` (`:375`, `:386`, exits 5 and 6 for the install) go to the Failure Path in between, where `workflows fail --token` writes the row. Reproduced with `dist/cli.js` in throwaway repos with the real `locks acquire`, `start`, `fail`, `handover` and `input`: the build's text is missing from the debug input, with exit 0 and empty stderr, after a refused debug without a handover, after one with its own handover (only that one is added), after a refused build without a handover, and for a ship whose record is only on `origin/dev`. Without the refused run it is there. In this repository's status logs 14 of 64 failures have no start row; 3 of them directly follow an opened build that failed (825, 826 and 960; Git no longer shows whether that build had a handover, because the refused build writes to the same path), and none is a debug after a failed build. It breaks the first success criterion and the owner's decision `1301-failed-workflow-handover-goes-into-debug-input`. The plan's edge case "The newest finished run failed, but wrote no handover" and TASK 12 leave the older text out, but for a run that opened, whose own input already held it, and to keep an earlier run's text from passing as the refused run's
  - **DONE WHEN:** a failed run without a start row does not hide the handover of the newest run that opened: when that run failed and a `failure-handover` row of its own records its handover, the next input holds it under its own path and time, also after several refused runs; a handover that the refused run recorded itself is still added as TASK 12 says, beside it; an opened run that ended well, or that failed without a handover, still adds none; a later handover row of the same workflow with another `blob` still hides the older text; the **Inputs** text in `.bkit/core/.bkit/workflows.md` and the plan's edge case say so; and the two planned cases that assert the opposite are taken over: `workflows.test.ts:5951` (from TASK 12) and the `failedBefore` case at `workflows.test.ts:5752` (from TASK 6)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input keeps a failed run's handover when the runs after it never opened` fails on the build's section being missing from the debug input, for build rows started 2, failed 4, `failure-handover` 4 followed by debug failed 6 and debug started 7, and for the same rows with a `failure-handover` of debug at 6, where both sections are expected
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input holds the handover of a run that failed before its start row` fails on the build's section of hour 4 being missing in its case with rows started 2, failed 4, `failure-handover` 4, failed 9 (taken over from TASK 12); its other cases stay as they are
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover when the failed run has no start row of its own` fails on the build's section of hour 3 being missing in its `failedBefore` case with rows started 2, `failure-handover` 3, failed 6, failed 9 (taken over from TASK 6); its other cases stay as they are

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** In a clone without file contents (`git clone --filter=blob:none`) that loses its connection, `origin/dev` holds a failed ship, Git cannot load its `status.jsonl`, and the debug input leaves the handover out without the promised log line
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3814` · **Goal:** in · **Confidence:** proven · **Evidence:** `statusCopies` calls `origin/dev` readable when the ref exists. `textAt` (`workflows.ts:3784-3787`) then gives the same `undefined` for a path that `origin/dev` does not hold and for one that Git cannot load, and `?? ""` turns both into "no rows". The plan's edge case "`origin/dev` cannot be read" promises a log line. Reproduced with `dist/cli.js` in a clone with `--filter=blob:none` whose remote is gone, and in a full repo whose blob of `status.jsonl` is missing: exit 0, no section, empty stderr. With the remote there, the section is added. LOW, because no bkit code or document makes such a clone, and `repo info --fetch` has reached the remote shortly before
  - **DONE WHEN:** when `origin/dev` names `status.jsonl` or the handover but Git cannot load its text, `workflows input` writes the file with exit 0 and logs one line that says what is left out; a file that `origin/dev` does not hold still logs nothing
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input says so when a file on origin/dev cannot be loaded` fails on the log line being missing, for ship rows started 2, failed 4, `failure-handover` 4 that are only on `origin/dev`, after the loose object of that `status.jsonl` was moved out of `.git/objects`

<!-- bkit:task 2 end -->
