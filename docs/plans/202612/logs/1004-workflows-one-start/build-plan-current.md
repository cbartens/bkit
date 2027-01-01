Verdict: CONCERNS
Affected: 2

<!-- verdict:end -->

# Plan Currency

## Affected Tasks

### TASK 4: Consolidate Steps 1 and 2 of the five workflow files into shared `.bkit/instructions.md` clauses, lower `bkit-text-ceiling.json`, and update render rules and workflow audits

- **Class:** `Reword`
- **Landed change:** `a1986d05c` "fix(1316-build-takeover-gaps): close the gaps in how a build takes over and checks work".
  - `.bkit/core/workflows/bkit-build.md:599` (Step 2, `workflows input`) now sets `CONVERTED` = true when `converted` = true, and Step 4 reads it at lines 638-649.
  - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:6082` (`Step 4 compares an earlier conversion with its input on a resume`) requires that line and finds it under the heading `Step 2 — Worktree Setup`.
- **Re-run must resolve:**
  - State that build's renamed Step 2 (`Prepare Input`) keeps the `converted` → `CONVERTED` line. The plan names neither.
  - Add that test to the task's `workflow-shape.test.ts` line, reading the new heading.
  - Add the cases that landed after the base commit, read the old heading and are also missing from that line: lines 3071 (`e284d2a977`), 4790 (`cb716083af`), 5437 and 5516 (`d32046c35a`).

### TASK 3: Prepare the worktree and open or resume the run inside `bkit workflows start` for all five workflows, and remove its old flags

- **Class:** `Reword`
- **Landed change:** `48bf9c42c` "feat(1376-manager-answers): let the manager decide what is clear and can be undone". `.bkit/core/engine/commands/workflow/summary.test.ts:3868-3874` (helper `approveThenRestart`, used by `a guard fix approved before a restart is still checked when workflows start moved its question away`) runs `workflows start` with `--fid` and `--file`, which this task removes.
- **Re-run must resolve:**
  - Add `summary.test.ts` to the files that open runs with `openRun`, keeping its test name and assertions. The plan never names this file, and the test fails once the flags are gone.
  - Add it to `DONE WHEN` and the Verification Plan. The `git grep` there looks only for `lock-held`, so it does not find this caller.
