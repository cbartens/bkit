Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Plan-approved `Sensitive-file changes` are omitted from `build-brief-{GROUP}-{n}.md`, so `@bkit-build-plan-tasks` and group `@bkit-build-plan-gaps-remediate` block every plan-approved sensitive-file edit and fail headless builds
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1214` · **Goal:** in
  - **DONE WHEN:** `briefText` in `.bkit/core/engine/commands/workflow/context.ts` copies the plan's `**Sensitive-file changes:**` entry (single-line or multi-line bullet list) from `Breaking Changes & Naming Review` into `build-brief-{GROUP}-{n}.md` outside `work` (keeping `BRIEF_SECTIONS` unchanged so `workflow-shape.test.ts` stays green, and never dropping it under `BRIEF_WORK_WARN_BYTES`), and `dist/` is rebuilt with `pnpm build`, so Step 7 (`bkit-build.md:729`) and group Step 9 (`bkit-build.md:910`) see every plan-approved sensitive-file change in `{BRIEF}` without reading the full plan file
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `brief carries the plan's Sensitive-file changes list from Breaking Changes` fails on `briefText` omitting the `**Sensitive-file changes:**` lines from `## 👤 ⚠️ Breaking Changes & Naming Review`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A Step 12 test failure whose Step 13 diagnosis edits a sensitive file (even one the plan already approved) blocks forever in Step 14 and deadlocks in `TESTS_LOOP`, because `bkit-build.md` Steps 13-14 pass no `Approved sensitive files` and `TESTS_LOOP` writes no items
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/workflows/bkit-build.md:1234` · **Goal:** in
  - **DONE WHEN:** No agent can settle how Step 13-14 obtains owner approval for an unplanned sensitive-file edit without redesigning a workflow contract: `.bkit/workflows.md` § Decision Pause makes Decision Pause build's single question surface, yet `bkit-build.md:228` writes no items on `TESTS_LOOP` (`From: tests`), `open-decision.ts` rejects gap items on a Stop-style loop, and `decisions.ts:1484-1488` routes `From: tests` `Fix now` to Step 7 and `Accept` back to Step 12 (which re-fails the same test), whereas asking an in-session `**Q1 — Sensitive file:**` between Step 13 and Step 14 (headless → Failure Path per Q1 A) adds a second question mechanism to build. Owner decides between (a) passing plan-approved `Sensitive-file changes` (and owner `Fix now` approvals) as `Approved sensitive files` into Step 14 and extending `TESTS_LOOP` / `From: tests` to carry `Sensitive files` Decision Pause items with defined `Fix now` / `Accept` routing, or (b) passing plan-approved entries into Step 14 and adding an in-session owner question between Step 13 and Step 14 (headless → Failure Path), then updating `bkit-build.md` Steps 13-14 and `.bkit/core/.bkit/workflows.md` accordingly
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build Steps 13-14 pass plan-approved sensitive files and route an unapproved one to the owner` fails on `bkit-build.md` Steps 13-14 passing no `Approved sensitive files` to `@bkit-debug-failure-remediate` and holding no sensitive-file approval route

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Debug Step 8 runs `steps finish` before asking the soak sensitive-file question, burning 2 soak attempts per `Approve` (exhausting default max 2 in one round), poisoning `ciFixDone` and Step 10 Summary on `Stop` or headless handover, and looping on an append-only soak log
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-debug.md:671` · **Goal:** in
  - **DONE WHEN:** `bkit-debug.md` Step 8 checks the soak log for an unresolved `Sensitive files: {file} not approved` block (one with no later `DONE` line) and routes `**Q1 — Sensitive file:**` (with `Stop` / `RUNTIME_HEADLESS = true` handing over with the line ending `resumes at Step 8.` before any `debug-failure-soak` row is written, and `Approve` setting `SENSITIVE_APPROVED` to that file and change only and rerunning sub-step 1) BEFORE `steps finish --step=debug-failure-soak`, so one approved round burns one `soakAttempt`, a handover leaves `ciFixDone` unset and writes no stale `FAIL` soak row (`summary.ts:672`, `docs/testing.md:801`), an appended `DONE` after `Approve` does not re-trigger the ask, and `.bkit/core/engine/audits/workflows/sensitive-files.test.ts:129-132` and `.bkit/core/.bkit/workflows.md:1034` reflect the pre-finish order
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug asks the soak sensitive-file question before steps finish and only for an unresolved block` fails on `bkit-debug.md` Step 8 running `steps finish --step=debug-failure-soak` before `**Q1 — Sensitive file:**` and matching any block line regardless of a later `DONE`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Answering `Fix now` to a Step 7 blocked task's `Sensitive files` gap mints a new `TASK {M}` with `fixTask: M` while leaving `TASK {N}` open without `fixTask: N`, so `TASK {N}` blocks again and deadlocks Group `{GROUP}` whenever `TASK {M}` spills into a new group
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:306` · **Goal:** in
  - **DONE WHEN:** `bkit-build.md` Decision Pause step 5 (`Fix now`), keeping the challenge-task branch intact, checks whether a `Sensitive files` gap belongs to an unticked plan task `TASK {N}` with no `DONE — TASK {N}` line in `build-plan-tasks-{GROUP}-log.md` and, when so, keeps `TASK {N}` in place (applying any owner direction to it) and records `--fix-task=Q{n}={N}` for `{N}` instead of minting a new `TASK {M}` (minting a new task block only when the gap has no such un-`DONE` task, e.g. a gap raised after `DONE — TASK {N}` or a taskless gap), so Step 7 runs `TASK {N}` with its own matching `fixTask` and verifies it cleanly (`context.ts:1654-1658`, `summary-findings.ts:24-49`)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build Decision Pause Fix now binds fixTask to a Step 7 blocked task instead of minting a new task` fails on `bkit-build.md` Decision Pause step 5 keeping an existing task number only for a challenge task and routing every `Sensitive files` `Fix now` item to `write a new task block`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Titling a task-owned `Sensitive files` Decision Pause item without leading `Task {N}` breaks `Accept`, leaving `TASK {N}` unticked so build re-briefs the blocked group or fails Step 15 Summary with `Task {N} not done`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:218` · **Goal:** in
  - **DONE WHEN:** `bkit-build.md:218` titles a task-owned `Sensitive files` gap starting with `Task {N}` followed by its one file and rule (e.g. `Task {N} — {file} — Sensitive files`, or `{file} — Sensitive files` when the gap has no task number), so `acceptedTaskNumbers` (`open-decision.ts:942`) matches `/^task\s+(\d+)\b/i` and ticks `TASK {N}` on `Accept` (`decisions.ts:1557`) while keeping the exact file and rule in the title for `bkit-build-plan-tasks.md:103` and `bkit-build-plan-gaps-remediate.md:106`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build Decision Pause titles a task-owned Sensitive files gap with Task N first so Accept ticks it` fails on `bkit-build.md:218` specifying only `title it with its one file and rule` with no leading `Task {N}` for task gaps

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** `bkit-build-plan-convert.md` Process step 3 keeps every non-runbook section of an existing plan "as written" and omits `Sensitive-file changes` on new plans, letting unconfirmed sensitive-file entries pass through into build
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-convert.md:73` · **Goal:** in
  - **DONE WHEN:** `bkit-build-plan-convert.md` Process step 3 aligns with Contract line 35 (`Sensitive-file changes`) and Edge Case 7: on an existing plan it resets `**Sensitive-file changes:**` to `None` unless `Breaking Changes confirmed` is ticked `[x]`, and on the `Else` new-plan branch it includes `## Breaking Changes & Naming Review` with `**Sensitive-file changes:** None`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build-plan-convert Process step 3 enforces Sensitive-file changes on both existing and new plans` fails on `bkit-build-plan-convert.md:73-74` keeping every non-runbook section as written without resetting an unconfirmed `Sensitive-file changes` list and omitting `Sensitive-file changes` from the new-plan section list

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** `bkit-plan-generate.md` fills `Sensitive-file changes` from the runbook's file references at Step 9 before Step 11 writes `Agent Execution Runbook`, so sequential execution writes `None` or misses sensitive files introduced in runbook tasks
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-plan-generate.md:136` · **Goal:** in
  - **DONE WHEN:** `bkit-plan-generate.md` derives `Sensitive-file changes` from `Architecture & Component Changes` at Step 9 and refreshes it against the runbook's file references in Step 11 once `Agent Execution Runbook` is written (or populates it in Step 11 alongside `Verification Plan`), eliminating the forward reference under sequential execution (`lines 109-112`)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `plan-generate syncs Sensitive-file changes after Step 11 writes the runbook` fails on `bkit-plan-generate.md` referencing the runbook's file references only in Step 9 (before Step 11 writes `Agent Execution Runbook`) with no Step 11 sync

<!-- bkit:task 7 end -->
