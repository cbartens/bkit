Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A manager that runs the local-landing deferral command exactly as documented gets a usage error and writes no deferral, and the docs name no route for a non-zero exit, so the build can land with its assumed accepts undeferred
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.bkit/workflows.md:1156` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/.bkit/workflows.md:1156`, `.bkit/core/.bkit/workflows.md:1082` and `docs/observability.md:42` all name the local-landing command as `bkit decisions pending --defer --root=<worktree>`. `decisions pending` marks `--fid` and `--month` `required: true` (`.bkit/core/engine/commands/workflow/decisions.ts:2075-2076`), and `.bkit/core/engine/commands/lib.ts:391-394` throws a usage error for a missing required flag; the CLI reference `.bkit/core/.bkit/cli.md:184` also lists both as required. Built CLI in an empty scratch folder: `node dist/cli.js decisions pending --defer --root=<scratch>` printed `[bkit-decisions] missing required flag --fid`, exit 2, and wrote nothing. Ship's own line carries both flags (`.bkit/core/workflows/bkit-ship.md:399`) and is followed by `**If** decisions pending exits non-zero → **Failure Path**` (`bkit-ship.md:401`). The landing sentence has no such check, so the plan's Edge Case "Deferral command fails: keep its nonzero failure route; do not silently proceed" has no landing-side equivalent. The plan says the manager copies this command into the manager prompt (Task 10 DONE WHEN, Q156 B.1). The new test `local landing claims a deferral only where a command writes it` (`.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`) pins the incomplete form with `toContain("decisions pending --defer --root=<worktree>")`. · **Prior:** C1-2
  - **DONE WHEN:** Under owner decision `manager-answers-ask-true-points-escalates-only-when-unsure` (Q156 B.1: local landing runs `decisions pending --defer` like ship), every doc line naming the local-landing deferral command gives a form that runs as written: it adds `--fid=<FID> --month=<YYYYMM>` to `--root=<worktree>`. The landing sentence also says that a non-zero exit stops the landing, and the build does not land with its deferrals unwritten. If the edit keeps the substring `decisions pending --defer --root=<worktree>` (flags appended after it), the existing authority test stays valid; otherwise that test is taken over. The edit to `.bkit/core/.bkit/workflows.md` and `docs/observability.md` changes protected text beyond the approved Task 10 row, so it needs the owner's sensitive-file approval through the Decision Pause.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `the local landing deferral command runs as documented` fails because the command taken from `.bkit/core/.bkit/workflows.md`'s local-landing line, with only its `<worktree>`, `<FID>` and `<YYYYMM>` placeholders filled for a temporary consumer holding one assumed accept, exits 2 (`missing required flag --fid`) and leaves no `needs-decision` row in `docs/deferrals.jsonl`.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A managed debug run whose loop question the manager answers still closes with a PASS summary, though Success Criterion 6 and the new Group 2 sentence say every verdict built on a manager answer reads CONCERNS
      **Severity:** LOW · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:822` · **Goal:** in · **Confidence:** likely · **Evidence:** The new check (`summary.ts:821-824`) scans only `build-decision` artifacts (`decided`, `summary.ts:797-799`) for items whose folded `by` is `manager`. The only other assumption concern covers `design.grill` rows (`summary.ts:878-880`). `debug.fix` and `debug.soak` are Group 2 points (`ask-point-authority.test.ts`, `ASK_POINT_EXPECTED_GROUP` now maps every ask point to `2`), so in a managed run the manager answers them. When debug asks its loop question, it records only an `owner-answer` status row (`.bkit/core/workflows/bkit-debug.md:182-185`); `decisions record` rows carry no `by` (`.bkit/core/.bkit/workflows.md:316`). Nothing in the run marks the manager's answer, and the debug verdict reads PASS. `.bkit/core/.bkit/workflows.md:1082` (added by this diff) and the plan's Success Criterion 6 state the rule for every verdict; Task 12 and `docs/observability.md` implement and document it for build summaries only. The impact is small, because debug's loop options are `Try again` or `Stop`, not accepting a gap.
  - **DONE WHEN:** The owner decides between two routes. (a) This build narrows the Group 2 sentence at `.bkit/core/.bkit/workflows.md:1082` to build decision answers, matching Task 12. (b) The CONCERNS rule for debug and ship answers moves to #1300, which adds manager attribution, and that issue gets a line saying so. No agent can pick: decision `manager-answers-ask-true-points-escalates-only-when-unsure` states the rule for every verdict, while the plan's Out of Scope gives "how a manager's answer is recorded" to #1300, and debug has no field that can carry the answer's author today.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a debug verdict built on a manager's loop answer reads CONCERNS` fails because a debug summary whose only loop answer is recorded as the manager's (in the attribution shape the owner's choice settles) reads PASS.

<!-- bkit:task 2 end -->

