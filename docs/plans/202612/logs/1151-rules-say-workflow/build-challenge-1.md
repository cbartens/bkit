Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An owner answers `Fix now` on a `Fix code not gates forbids it` item, the run then fails before Step 7 lands the opt-out (or a later pause in the same run writes a newer decision file), and the next Step 7 pass refuses the approved opt-out and logs it `BLOCKED` again, because the Step 7 Reads (:748, :776) take only the highest `build-decision-{RUN}-*.md` while verify (:832) and holistic (:1004) read every `build-decision-*.md`, so the owner is asked the same question twice
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/workflows/bkit-build.md:776`
  - **DONE WHEN:** No agent can settle this alone, because it reverses the run scope that plan Task 9's `DONE WHEN` chose ("the highest `build-decision-{RUN}-*.md`, as the gaps-remediate dispatch at :956 already does") and sets how long an owner's `Fix now` lasts. The owner decides one of two things. (a) A recorded `Fix now` outlives a failed run and later pauses: the Step 7 Reads (:748, :776) and the gaps-remediate Reads (:956, :1068) list every `build-decision-*.md`, the fix prompts run `bkit decisions answers` on each one, and the open LOW deferral `958-agents-orchestrator-write-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-197` (files from an earlier run read as old layout) is weighed, since it widens. (b) A `Fix now` lapses with its run or with the next pause: verify (:832) and holistic (:1004) stop treating an earlier run's `Fix now` as live, and the re-asked item says the earlier answer lapsed. Evidence: a run can fail right after an owner answer and restart as a new run number (`docs/plans/202612/logs/1151-rules-say-workflow/status.jsonl`: an `owner-direction-change` row superseding `build-decision-1-1.md`, then `workflow-failed`, then `workflow-started`). Every fix prompt refuses an opt-out that `bkit decisions answers` on a file in its Read does not list ("refuse every other claim, wherever it stands", `.bkit/core/prompts/bkit-build-plan-tasks.md:100`). The prompt step at `bkit-build-plan-gaps-remediate.md` "If a decision record is supplied" reads one file only.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `build Step 7 and gaps-remediate spawns read a Fix now recorded in an earlier run or pause` fails on the first `Read:` line after "Invoke `@bkit-build-plan-tests` using `Agent` tool" whose Context says "Write the planned tests" (`bkit-build.md:748`), and the first after "Invoke `@bkit-build-plan-tasks` using `Agent` tool" (:776), holding `build-decision-{RUN}-*.md` (highest number) rather than the every-run glob `build-decision-*.md` that the verify Read (:832) uses (written to option (a); under option (b) the test instead asserts that the verify Read at :832 holds `build-decision-{RUN}-`)

<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->

- [ ] **TASK 2:** The orchestrator titles a `forbids it` item from a `TASK {N}` gap with only its file and rule, as the new item rule at :214 says ("title it with its one file and rule"), so an owner's `Accept` on it ticks no task, because `tasks tick --decision` reads a task number only from a title that starts with `Task {N}` (`.bkit/core/engine/commands/workflow/tasks.ts:722`), and the unfinished task comes back as a gap in a later verify or holistic round
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:214`
  - **DONE WHEN:** The `forbids it` item rule at `.bkit/core/workflows/bkit-build.md:214` keeps the `Task {N}` prefix that :212 requires and adds the file and rule after it, in the shape the challenge rule at :220 already uses (task number, if any, then the rest in brackets), for example `Task {N} [{file}: {rule}]`. The copy in `.bkit/instructions.md` (the line after the :212 rule, near line 10501), the snapshot `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` and the host-rendered `bkit-build` copies match after `bkit upgrade`. A gap with no task number keeps a file-and-rule title.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `the forbids-it item title keeps its Task {N} prefix so a decision tick finds the task` fails on the line of `.bkit/core/workflows/bkit-build.md` matching `forbids it` with `Fix now` and `opt-out` (:214) holding "title it with its one file and rule" and no `Task {N}`

<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->

- [ ] **TASK 3:** An edit or a clause sync gives a debug fix prompt the build prompts' permission sentence ("Add an opt-out only when `bkit decisions answers` …"), and no test goes red, because the Task 10 guard `a debug fix prompt carries no opt-out permission it cannot check against a decision record` still keys on the retired wording "Add an opt-out only on a recorded `Fix now`", which no prompt, clause or workflow holds any more, so `permits` is always false and the test passes whatever the prompts say
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/tools/instructions.test.ts:2032`
  - **DONE WHEN:** The `permits` check at `.bkit/core/engine/tools/instructions.test.ts:2032` keys on the permission wording the build carriers use now ("Add an opt-out only when", the `gate-opt-out-forbidden` clause text in `.bkit/instructions.md`), taken from one constant that a control test also checks, so the guard goes red when a debug prompt (`bkit-debug-failure-remediate`, `bkit-debug-failure-reproduce`, `bkit-debug-failure-soak`) carries that permission while its dispatch Reads name no decision file. The two neighbouring tests (`every Fix code not gates carrier adds an opt-out only on a recorded Fix now answer naming the exact file and rule` and `every Fix code not gates carrier takes a Fix now only from bkit decisions answers on a decision file in its Read`) do not cover it: the debug refusal sentence and the build permission sentence both hold `opt-out`, `Fix now`, `bkit decisions answers` and "exact file and rule", so both pass either way. `docs/testing.md:328` ("Never manufacture a vacuous green").
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `the debug opt-out guard's permission marker matches the build carriers' permission sentence` fails on the marker the guard uses today ("Add an opt-out only on a recorded `Fix now`") matching no line of `bkit-build-plan-tasks`, `bkit-build-plan-tests` or `bkit-build-plan-gaps-remediate` (each holds "Add an opt-out only when" instead)

<!-- bkit:task 3 end -->
