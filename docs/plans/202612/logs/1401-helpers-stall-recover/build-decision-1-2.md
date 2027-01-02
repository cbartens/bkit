Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1401-helpers-stall-recover-plan.md

**Q1 — Task 7 — .bkit/core/prompts/bkit-build-plan-tasks.md — Sensitive files:** May the code helper's step give each single-file test run a temporary report path? Without one, a run in a project that uses bkit's own Vitest example writes its report over the test file, and the helper's work in that file is lost. The change adds a safeguard and loosens no check. Protected files and the exact change in each:
- `.bkit/core/prompts/bkit-build-plan-tasks.md`: in the step that runs the tests, "Use `bkit:test:file` and" becomes "Use `BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file {file}` and".
- `.bkit/instructions.md`: the same words in the local entry of `bkit-build-plan-tasks`.
- `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: one new test, `the code helper sets a report path for each single-file test run`. No existing assertion changes.
- `scripts/gate/bkit-text-ceiling.json`: the prompts count rises to the exact number that `pnpm bkit:text:ceiling update` prints, within the 200 words of "Q45 A". The orchestrator makes this edit.
- The installed copies of the prompt on the five hosts and `.bkit/version`: generated, never edited by hand.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — the listed changes are approved, and one more fix round runs before the build moves on
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q2 — Task 8 — .bkit/core/engine/commands/workflow/tests.ts — Sensitive files:** May the helper timer ignore the timer file of every helper, not only its own? Today two hanging helpers with their timer files in one checkout keep each other alive for ever, because each rewritten file counts as work. The change makes the timer stricter and loosens no check. Protected files and the exact change in each:
- `.bkit/core/engine/commands/workflow/tests.ts`: `helperActivity` leaves out each changed file that carries the marker of a helper snapshot, `kind: bkit-helper-progress`. It never goes by a `*.json` name. The verbs that run tests and gates do not change.
- `.bkit/core/engine/commands/workflow/tests.test.ts`: one new test, `progress ignores the snapshot of another helper`, which also shows that an ordinary changed JSON file still restores the budget. No existing assertion changes.
- `dist/`: built from the source, never edited by hand.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — the listed changes are approved, and one more fix round runs before the build moves on
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q3 — Task 9 — .bkit/core/prompts/bkit-build-plan-tasks.md — Sensitive files:** May the four prompts that ask a helper to log each test command also tell it to leave secret values out? The helper's report is committed, so a secret in a logged command would become public. The change adds a safeguard and loosens no check. Protected files and the exact change in each:
- `.bkit/core/prompts/bkit-build-plan-tasks.md`, `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `.bkit/core/prompts/bkit-debug-failure-remediate.md` and `.bkit/core/prompts/bkit-debug-failure-soak.md`: "append `RUN — {command}` to the log with Bash `echo >>`" becomes "append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`". The commands the helpers run do not change.
- `.bkit/instructions.md`: the same words in the clause `helper-run-log-line` and in the local entry of `bkit-build-plan-tasks`.
- `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: one new test, `every run log line leaves out environment values`. No existing assertion changes.
- `scripts/gate/bkit-text-ceiling.json`: the prompts count rises to the exact number that `pnpm bkit:text:ceiling update` prints, within the 200 words of "Q45 A". The orchestrator makes this edit.
- The installed copies of the prompts on the five hosts, the copies named `bkit-build-plan-gaps-remediate-raised` included, and `.bkit/version`: generated, never edited by hand.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — the listed changes are approved, and one more fix round runs before the build moves on
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q4 — Task 10 — .bkit/core/workflows/bkit-build.md — Sensitive files:** May the workflows name a safe command for finding what a stopped helper left running? Today they say only to check, and a listing with full command lines can print a key into the chat or the CI log. The command lists process names only. The change adds a safeguard and loosens no check. Protected files and the exact change in each:
- `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-plan.md`: in the **Provider stop** bullet, "still runs" becomes "still runs (`ps -Ao pid,comm`)". To make room, "the model provider stops a helper (a refusal, not a turn limit)" becomes "the provider stops a helper (refusal, not turn limit)". No rule is dropped.
- `.bkit/core/workflows/bkit-build.md`: in § Helper fallback accounting, "that no command it started still runs" gains ", listing names only (`ps -Ao pid,comm`)".
- `.bkit/core/.bkit/workflows.md`: the same addition in § Helper fallback accounting.
- `.bkit/instructions.md`: the same words in the clause `workflow-provider-stop`.
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: one new test, `the check for leftover commands lists processes by name only`. No existing assertion changes.
- `scripts/gate/bkit-text-ceiling.json`: the workflows count rises to the exact number that `pnpm bkit:text:ceiling update` prints, within the 400 words of "Q45 A". The orchestrator makes this edit.
- The render snapshots, the installed copies on the five hosts, `.bkit/workflows.md` and `.bkit/version`: generated, never edited by hand.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — the listed changes are approved, and one more fix round runs before the build moves on
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked
