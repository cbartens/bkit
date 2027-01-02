Verdict: FAIL
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: The last round of the independent review for the manager of managed run #1147. It replaces the `setupDone` rule of `plan-review-manager-2.md`. The number of tasks and of planned tests stays as it is.

## CRITICAL

- **Task 9: replace the `setupDone` rule with a simpler one.** Remove `setupDone` everywhere: the field, the lock comparison in `failState`, the type change in `ledgers/status.ts`, the rows in `Data Schema Changes`, **New names** and `Documentation Updates`, the clause in Task 12, and its situations in the test. `savedLanding` gets back its plain rule from Task 4. In its place:
  - A design or plan never pushes a branch on which `inheritedDevCommits` finds something, whatever mode is saved. A published one cannot carry such commits, because its setup refuses them. The check covers the handover and `branches land`.
  - When `inheritedDevCommits` cannot read `origin/dev`, a design or plan with no saved mode pushes nothing, as the plan says now. With a saved `"pr"` it pushes as today, because existing cases in `workflows.test.ts` run in such a clone.
  - A build keeps today's rule in the Failure Path of `bkit-build.md`: no `--push` while the mode is `local` or not held yet. Only the name changes: `LANDING` takes the place of `PUBLISH`, and setup prints it. Task 11 says today that the Failure Path loses this choice. Correct that: the Failure Path keeps it, and only the Decision Pause loses it, because the mode is always saved by then.
  - Follow that through: `--no-push` of #1375 keeps its use in the Failure Path of build; the `workflow-shape.test.ts` entry of `Sensitive-file changes` no longer removes the case `bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch`, and keeps the Failure Path half of `bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch`; and the matching lines in Tasks 9, 11 and 13, `Reuse Inventory` and `Architecture & Component Changes`.
  - The engine rule that a build with no saved mode pushes nothing stays, with the test rows it needs.
  - A saved `"local"` still stops every push, and `savedModeCounts` stays for `coerced`.
  - Name the limit in the edge-case row "A run fails before its mode is saved": a local design or plan that fails in setup can still put its branch on GitHub, without unpushed `dev` work. The `Process Sketch` line says the same.
  - Keep the test case `a design that fails before its mode is saved keeps unpushed dev commits off the remote` with these runs: an earlier finished `"pr"` run, then a design that fails in setup with unpushed `dev` commits (nothing pushed); a local run that fails after its own close (nothing pushed); a published run that fails after its own close (its record is pushed). The run in a clone without `origin/dev` stays.
  - The existing planned test for `branches land` in Task 9 also covers a design whose branch carries unpushed `dev` commits.
  - Update the decision row `936-landing-mode-resolved-once-in-worktree-setup` under its key, because it names `setupDone`.

- **MEDIUM — Task 6 and `Mixed modes`: a published debug has the same hole as the published build.** After a held local build, `/bkit-debug landing=pr` starts and pushes the branch with the unpushed `dev` commits. Its `"pr"` row is then the newest one, so the refusal for build no longer applies either.
  - **Change:** setup refuses a published debug on a feature branch under the same two conditions as a published build. A debug that works on `dev` itself is never refused. The message names only the push of `dev`, because a local debug cannot start before #938.
  - The message of `locks acquire` in Task 3 tells a local debug or ship to start again with `landing=pr`. It must not send the owner in a circle: it also says to push `dev` first when the branch carries unpushed `dev` commits.
  - Extend the test `the refusal of unpushed dev work names landing=local` with a debug on such a branch and a debug on `dev`. Add no test case.
  - Extend end-state sentence 3, the note on the stop beyond criterion 3, `Process Sketch`, `Breaking Changes`, the matrix row, the `Mixed modes` rows, Task 12 where it names the refusal, and the `worktrees.ts` entry of `Sensitive-file changes`.

## OPTIONAL

- **LOW — a locally landed design:** once #937 lands, a published build cut from a local `dev` that holds a locally landed design is refused by this rule too. Say so in one sentence in the assumption on the newer design and in `Mixed modes`. The assumption says today that a build that starts from local `dev` does not stop.

- **LOW — a local build that fails in setup before its mode is saved** leaves no `"local"` row, so a retry with `landing=pr` is not refused. Name it as a limit in the edge case. No fix.

## OUT OF SCOPE

None
