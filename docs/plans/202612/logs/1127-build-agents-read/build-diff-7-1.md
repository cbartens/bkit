diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
index c4b7928aa..1b93d16ee 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
@@ -86,7 +86,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
    - In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
index 5d9899596..15ed19536 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
@@ -93,7 +93,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
index ab2889983..ce4bef942 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
@@ -73,7 +73,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 58882dd37..79f4d130f 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -1021,7 +1021,7 @@ This step checks the whole feature against the plan after the last group, and ag
 9. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls).
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-*.md` (if present).
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). for each group a gap names, `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{group}-{n}.md` with the highest `{n}` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
 10. Finish:
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 0f2f05b35..15b76b678 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -1022,7 +1022,7 @@ This step checks the whole feature against the plan after the last group, and ag
 9. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `spawn_agent` tool (`fork_turns: "none"`):
    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-*.md` (if present).
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). for each group a gap names, `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{group}-{n}.md` with the highest `{n}` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
 10. Finish:
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 53a0c9de9..62b1e9d96 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -997,7 +997,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; `handover` = true (such a task is left — the agent stopped at its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8.  Briefs supply Skills to read; workers read files and log SKILL — read:. |
 | 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `steps finish --step=build-plan-verify --plan= --green=` writes the `[x]` before the verify commit — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
 | 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1 (neither source files nor the run's plan file changed), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code and plan. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
-| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers on the header's `Tasks` line and `steps finish --step=build-plan-verify-holistic --plan=` ticks them across groups before the verify commit; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, `Repeat tests` from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). Holistic remediation reads the group briefs (`build-brief-*.md`) when present. |
+| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers on the header's `Tasks` line and `steps finish --step=build-plan-verify-holistic --plan=` ticks them across groups before the verify commit; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, `Repeat tests` from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). Holistic remediation reads the newest brief (`build-brief-{group}-{n}.md`, highest `{n}`) of each group a gap names, when present. |
 | 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`, plus any owner `Try again` allowance granted at Step 15; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. On round 1, `context diff` writes the run's diff to `tmp/bkit-diff-{FID}.md`; on round 2+, `bkit review open --step=build-challenge --round={CHALLENGE_ROUND} --artifact=tmp/bkit-diff-{FID}.md` writes the feature's own changes since round 1 (each file the branch's own commits or a hand-resolved merge changed since round 1, diffed against the feature's start commit, so nothing a `dev` merge brought in), open findings and stale-evidence widened files (falling back to the whole-run diff when the base commit is unresolved). Reviewers read the plan and the diff only and write every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`) with `Severity`, `Class`, `Fixable`, `Location`, `Goal`, `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN` and `TEST FIRST` (never a status). `bkit challenge merge --plan={FID}-plan.md` assigns stable finding ids, omits `rejected` findings, drops findings accepted by `key` (with legacy location fallback), appends in-goal `CRITICAL\|HIGH\|MEDIUM` findings as task blocks stamped `**Round:** N` (reopening still-open tasks at the same location and severity), writes `LOW` and out-of-goal deferrals, and prints the route: `validate` (unchecked `possible` `HIGH` / `CRITICAL` findings exist) → the orchestrator checks each highest-severity-first up to budget with `bkit:test:file` else a read-only command, opens a `CHECK_HARM` Decision Pause (`Run check` / `Skip check` / `Stop`) before any harmful check, records each result with `bkit review check`, and loops back to sub-step 5 (a second `validate` in one round → Failure Path); `none` → Step 12; `fix` → Step 7; `pause` (a `**Fixable:** false` task, `stuck` / `worse` trend, or overflow) → § Decision Pause (`Task {N} {id} [{loc}]` for tasks, `{id} [{loc}]` for overflow). Exit 22 or 23 re-runs reviewers once with the printed reason. |
 | 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. `TEST_VERDICT` = PASS → Step 15. FAIL with a round left under `build.tests.maxAttempts` → `counters progress --check=build-run-tests --fix=build-failure-remediate`: `trend` `stuck` or `worse` → § Decision Pause (`TESTS_LOOP`: Stop / Try again), else Step 13 without asking; none left → § Decision Pause (`TESTS_LOOP`), recommendation taken when `ask` is false or headless. |
 | 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | When any test failed in an earlier round too, gets `Repeat tests` (`status route` `repeatTests`), as Steps 9 and 10's fix rounds do. Reads the committed Step 12 test log `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md` and prior build diagnose / remediate logs. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. Resumed into Steps 13-14 → `TEST_ATTEMPT` is read back (`counters derive --step=build-run-tests --position=current`). |
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 4dbcfbe7d..174349951 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -98,9 +98,55 @@ it("bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate
     .find((line) => /Read:[^\n]*build-plan-verify-holistic/.test(line))!;
   expect(readLine).toBeDefined();
   expect(readLine).not.toContain("build-install-skills.md");
+  expect(readLine).not.toContain("build-brief-*.md");
+  expect(readLine).toContain("docs/plans/{YYYYMM}/logs/{FID}/build-brief-{group}-{n}.md");
+});
+
+const holisticReadLine = () => {
+  const source = fs.readFileSync(
+    path.join(REPO_ROOT, ".bkit/core/workflows/bkit-build.md"),
+    "utf-8",
+  );
+  const holistic = source.slice(
+    source.indexOf("@bkit-build-plan-gaps-remediate", source.indexOf("Step 10 —")),
+  );
+  return holistic.split("\n").find((line) => /Read:[^\n]*build-plan-verify-holistic/.test(line))!;
+};
+
+it("holistic remediation reads only the newest brief of each gap group", () => {
+  const readLine = holisticReadLine();
+  expect(readLine).toBeDefined();
+  expect(readLine).not.toMatch(/build-brief-\*/);
   expect(readLine).toMatch(
-    /glob `docs\/plans\/\{YYYYMM\}\/logs\/\{FID\}\/build-brief-\*\.md` \(if present\)/,
+    /`docs\/plans\/\{YYYYMM\}\/logs\/\{FID\}\/build-brief-\{group\}-\{n\}\.md`/,
   );
+  expect(readLine).toMatch(/highest[^\n]*`?\{n\}`?/i);
+  expect(readLine).toMatch(/(?:each|every) group[^\n]*gap|gap[^\n]*(?:each|every) group/i);
+});
+
+it("build writers open only the linked skill files their brief lists", () => {
+  const clause = fs
+    .readFileSync(path.join(REPO_ROOT, ".bkit/instructions.md"), "utf-8")
+    .split("### build-skill-reads")[1]!
+    .split("\n### ")[0]!;
+  const prompts = [
+    "bkit-build-plan-tests",
+    "bkit-build-plan-tasks",
+    "bkit-build-plan-gaps-remediate",
+  ].map(
+    (name) =>
+      [
+        name,
+        fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/prompts", `${name}.md`), "utf-8"),
+      ] as const,
+  );
+  for (const [name, text] of [["build-skill-reads", clause] as const, ...prompts]) {
+    const line = text.split("\n").find((l) => /linked `\.md`/.test(l))!;
+    expect(line, name).toBeDefined();
+    expect(line, name).toMatch(/at most one/);
+    expect(line, name).toMatch(/brief lists/);
+    expect(line, name).not.toMatch(/in that skill folder/);
+  }
 });
 
 it("checks installation and group mapping separately at Gate 6", () => {
diff --git a/.bkit/core/engine/commands/workflow/context.test.ts b/.bkit/core/engine/commands/workflow/context.test.ts
index a71b8aaad..f31e88568 100644
--- a/.bkit/core/engine/commands/workflow/context.test.ts
+++ b/.bkit/core/engine/commands/workflow/context.test.ts
@@ -1943,6 +1943,97 @@ describe("bkit context brief", () => {
     expect(missing.err).toContain("build-install-skills.md");
   });
 
+  it("warns when a group line maps entries that are not valid skill paths", async () => {
+    const { dir, plan, logs } = setupWithTests("invalid-skill-entries");
+    const good = ".agents/skills/vitest/SKILL.md";
+    fs.mkdirSync(path.join(dir, path.dirname(good)), { recursive: true });
+    fs.writeFileSync(path.join(dir, good), "# Vitest\n");
+    const cases = [
+      "- Group 2: `vitest`\n- Group 1: None.",
+      "- Group 2: `.agents/skills/vitest/`\n- Group 1: None.",
+      "- Group 2:\n- Group 1: None.",
+      "- Group 2:\n  - `vitest`\n- Group 1: None.",
+      `- **Group 2:** \`${good}\`\n- Group 1: None.`,
+    ];
+    for (const mapping of cases) {
+      fs.writeFileSync(
+        path.join(logs, "build-install-skills.md"),
+        `## Skills by Group\n\n${mapping}\n`,
+      );
+      const r = await run(["brief", `--plan=${plan}`, "--group=2", `--dir=${logs}`], dir);
+      expect(r.code, mapping).toBe(0);
+      expect(r.json.skills, mapping).toEqual([]);
+      expect(r.err, mapping).toContain("build-install-skills.md");
+      expect(r.err, mapping).toMatch(/group 2/i);
+    }
+    // A valid path and an explicit None. stay quiet.
+    for (const mapping of [`- Group 2: \`${good}\``, "- Group 2: None."]) {
+      fs.writeFileSync(
+        path.join(logs, "build-install-skills.md"),
+        `## Skills by Group\n\n${mapping}\n`,
+      );
+      const quiet = await run(["brief", `--plan=${plan}`, "--group=2", `--dir=${logs}`], dir);
+      expect(quiet.code, mapping).toBe(0);
+      expect(quiet.err, mapping).not.toContain("build-install-skills.md");
+    }
+  });
+
+  it("brief lists the linked skill files each skill path allows", async () => {
+    const { dir, plan, logs } = setupWithTests("linked-skill-files");
+    const skill = ".agents/skills/vitest/SKILL.md";
+    const inside = ".agents/skills/vitest/reference/mocking.md";
+    const outside = "docs/elsewhere-topic.md";
+    for (const rel of [skill, inside, outside]) {
+      fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
+    }
+    fs.writeFileSync(
+      path.join(dir, skill),
+      "# Vitest\n\n- [Mocking](reference/mocking.md)\n- [Elsewhere](../../../docs/elsewhere-topic.md)\n",
+    );
+    fs.writeFileSync(path.join(dir, inside), "# Mocking\n");
+    fs.writeFileSync(path.join(dir, outside), "# Elsewhere\n");
+    fs.writeFileSync(
+      path.join(logs, "build-install-skills.md"),
+      `## Skills by Group\n\n- Group 2: \`${skill}\`\n`,
+    );
+    for (const extra of [[], ["--tests-only"]]) {
+      const r = await run(["brief", `--plan=${plan}`, "--group=2", `--dir=${logs}`, ...extra], dir);
+      expect(r.code).toBe(0);
+      const section = read(r.json.artifact)
+        .split("### Skills to read")[1]!
+        .split("## The work")[0]!;
+      expect(section).toContain(skill);
+      expect(section).toContain(inside);
+      expect(section).not.toContain("elsewhere-topic.md");
+    }
+  });
+
+  it("drops planning and orchestration skills from Skills by Group", async () => {
+    const { dir, plan, logs } = setupWithTests("orchestration-skills");
+    const good = ".agents/skills/vitest/SKILL.md";
+    const dropped = [
+      ".agents/skills/find-skills/SKILL.md",
+      ".agents/skills/finishing-a-development-branch/SKILL.md",
+    ];
+    for (const rel of [good, ...dropped]) {
+      fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
+      fs.writeFileSync(path.join(dir, rel), "# Skill\n");
+    }
+    fs.writeFileSync(
+      path.join(logs, "build-install-skills.md"),
+      `## Skills by Group\n\n- Group 2: ${[good, ...dropped].map((p) => `\`${p}\``).join(", ")}\n`,
+    );
+    for (const extra of [[], ["--tests-only"]]) {
+      const r = await run(["brief", `--plan=${plan}`, "--group=2", `--dir=${logs}`, ...extra], dir);
+      expect(r.code).toBe(0);
+      expect(r.json.skills).toEqual([good]);
+      const section = read(r.json.artifact)
+        .split("### Skills to read")[1]!
+        .split("## The work")[0]!;
+      for (const rel of dropped) expect(section).not.toContain(rel);
+    }
+  });
+
   it("writes None. under Skills to read when a group maps to None or is unmapped, and omits the section without build-install-skills.md", async () => {
     for (const mapping of ["- Group 2: None.", "- Group 1: None."]) {
       const { dir, plan, logs } = setupWithTests(`empty-skills-${mapping.includes("2")}`);
diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index 2a25afa2b..ab518c9cf 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -1200,28 +1200,88 @@ export const plannedTests = (tasks: PlanTaskBlock[]) =>
 /** A `## Skills by Group` mapping line: `- Group 2: ...`, `- Group 2 (Engine): ...` or `- TASK GROUP 2: ...`. */
 export const SKILL_GROUP_LINE = /^- (?:TASK )?GROUP (\d+)\b[^:]*:\s*(.*)$/i;
 
-/** Existing non-workflow skill files explicitly mapped to each task group. */
-export function parseGroupSkills(installLogText: string, top: string): Map<number, string[]> {
+/** Skills the workflow itself drives: planning, isolation, delegation and skill discovery (`.agents/skills.md` § Activation Rules). */
+const WORKFLOW_SKILLS = new Set([
+  "brainstorming",
+  "writing-plans",
+  "executing-plans",
+  "using-git-worktrees",
+  "finishing-a-development-branch",
+  "dispatching-parallel-agents",
+  "subagent-driven-development",
+  "using-superpowers",
+  "find-skills",
+]);
+
+/** Whether `rel` is a `.agents/skills/<name>/SKILL.md` path a code-writing agent may be given. */
+export function isGivableSkillPath(rel: string): boolean {
+  const m = /^\.agents\/skills\/(?!bkit-)(?!\.{1,2}\/)([A-Za-z0-9._-]+)\/SKILL\.md$/.exec(rel);
+  return m !== null && !WORKFLOW_SKILLS.has(m[1]!);
+}
+
+/** Existing non-workflow skill files explicitly mapped to each task group; `warnings` collects mapping entries that yield nothing. */
+export function parseGroupSkills(
+  installLogText: string,
+  top: string,
+  warnings: string[] = [],
+): Map<number, string[]> {
   const groups = new Map<number, string[]>();
   const section = installLogText.split(/^## Skills by Group\s*$/m)[1]?.split(/^## /m)[0] ?? "";
   for (const line of section.split("\n")) {
     const group = SKILL_GROUP_LINE.exec(line);
-    if (!group) continue;
+    if (!group) {
+      const named = /^- .*\bgroup\s*(\d+)/i.exec(line);
+      if (named) warnings.push(`group ${named[1]}: line is not in the "- Group N: ..." shape`);
+      continue;
+    }
     const skills = groups.get(Number(group[1])) ?? [];
-    for (const rel of group[2]!.split(/[\s,`]+/)) {
-      if (!/^\.agents\/skills\/(?!bkit-)(?!\.{1,2}\/)[A-Za-z0-9._-]+\/SKILL\.md$/.test(rel))
-        continue;
+    const before = skills.length;
+    const remainder = group[2]!.trim();
+    for (const rel of remainder.split(/[\s,`]+/)) {
+      if (!isGivableSkillPath(rel)) continue;
       const file = path.join(top, rel);
       if (fs.existsSync(file) && fs.statSync(file).isFile() && !skills.includes(rel))
         skills.push(rel);
     }
+    if (skills.length === before && !/^none\.?$/i.test(remainder))
+      warnings.push(`group ${group[1]}: no valid SKILL.md path in "${remainder}"`);
     groups.set(Number(group[1]), skills);
   }
   return groups;
 }
 
+/** The linked `.md` files of `skill`'s SKILL.md whose real path stays inside that skill's folder. */
+export function linkedSkillFiles(skill: string, top: string): string[] {
+  const folder = path.dirname(skill);
+  let root: string;
+  let text: string;
+  try {
+    root = fs.realpathSync(path.join(top, folder));
+    text = fs.readFileSync(path.join(top, skill), "utf-8");
+  } catch {
+    return [];
+  }
+  const found: string[] = [];
+  for (const m of text.matchAll(/\]\(([^)\s#]+\.md)(?:#[^)\s]*)?\)/g)) {
+    const target = m[1]!;
+    if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith("/")) continue;
+    let real: string;
+    try {
+      real = fs.realpathSync(path.join(top, folder, target));
+    } catch {
+      continue;
+    }
+    if (!real.startsWith(root + path.sep) || !fs.statSync(real).isFile()) continue;
+    const rel = path.posix.join(folder, path.relative(root, real).split(path.sep).join("/"));
+    if (rel !== skill && !found.includes(rel)) found.push(rel);
+  }
+  return found;
+}
+
 export interface BriefInput {
   skills?: string[];
+  /** Linked `.md` files each skill path allows, by skill path. */
+  skillLinks?: Record<string, string[]>;
   skillsRecorded?: boolean;
   plan: string;
   /** The plan's path as given, named where left-out entries can be read. */
@@ -1334,7 +1394,12 @@ export function briefText(o: BriefInput): { text: string; workBytes: number } {
     out.push(
       "### Skills to read",
       "",
-      ...(o.skills?.length ? o.skills.map((s) => `- \`${s}\``) : ["None."]),
+      ...(o.skills?.length
+        ? o.skills.flatMap((s) => [
+            `- \`${s}\``,
+            ...(o.skillLinks?.[s] ?? []).map((l) => `  - \`${l}\``),
+          ])
+        : ["None."]),
       "",
     );
 
@@ -1755,10 +1820,13 @@ export const contextCommand: CommandSpec = {
         const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
         const installFile = path.join(dir, "build-install-skills.md");
         const skillsRecorded = fs.existsSync(installFile);
+        const mappingWarnings: string[] = [];
         const groupSkills = parseGroupSkills(
           skillsRecorded ? fs.readFileSync(installFile, "utf-8") : "",
           top,
+          mappingWarnings,
         );
+        for (const w of mappingWarnings) ctx.log(`WARNING ${installFile}: ${w}`);
         if (skillsRecorded && groupSkills.size === 0)
           ctx.log(
             `WARNING ${installFile}: no parseable "- Group N: ..." line under ## Skills by Group — briefs give no skills to read`,
@@ -1839,6 +1907,9 @@ export const contextCommand: CommandSpec = {
           isDone,
           testsOnly,
           skills: groupSkills.get(group.group) ?? [],
+          skillLinks: Object.fromEntries(
+            (groupSkills.get(group.group) ?? []).map((k) => [k, linkedSkillFiles(k, top)]),
+          ),
           skillsRecorded,
           skipped,
           existing: split?.existing,
diff --git a/.bkit/core/engine/commands/workflow/skills.ts b/.bkit/core/engine/commands/workflow/skills.ts
index 820c5d06c..9ddfff724 100644
--- a/.bkit/core/engine/commands/workflow/skills.ts
+++ b/.bkit/core/engine/commands/workflow/skills.ts
@@ -50,16 +50,32 @@ function parseLock(raw: string, log: (m: string) => void): object {
   return {};
 }
 
+const PINNED_INSTALL = /^- `\.agents\/skills\/((?!\.{1,2}\/)[A-Za-z0-9._-]+)\/` — `[^`\s]+@[^`]+`/;
+
+/** The pinned `- `.agents/skills/<name>/` — `owner/repo@skill`` bullets under `## Newly Installed`. */
+export function pinnedInstallBullets(text: string): string[] {
+  const section = text.split(/^## Newly Installed\s*$/m)[1]?.split(/^## /m)[0] ?? "";
+  return section.split("\n").filter((line) => PINNED_INSTALL.test(line));
+}
+
+/** `current` with every pinned bullet of `committed` that it lacks, kept under `## Newly Installed`. */
+export function keepPinnedInstalls(current: string, committed: string): string {
+  const have = new Set(pinnedInstallBullets(current));
+  const missing = pinnedInstallBullets(committed).filter((b) => !have.has(b));
+  if (missing.length === 0 || !/^## Newly Installed\s*$/m.test(current)) return current;
+  return current.replace(
+    /^## Newly Installed\s*\n([\s\S]*?)(?=^## |(?![\s\S]))/m,
+    (_all, body: string) => {
+      const kept = body.split("\n").filter((l) => l.trim() !== "" && !/^none\.?$/i.test(l.trim()));
+      return `## Newly Installed\n\n${[...kept, ...missing].join("\n")}\n\n`;
+    },
+  );
+}
+
 /** Skill slugs explicitly recorded by an earlier install step. */
 export function priorBuildInstalls(text: string): Set<string> {
-  const section = text.split(/^## Newly Installed\s*$/m)[1]?.split(/^## /m)[0] ?? "";
   const names = new Set<string>();
-  for (const line of section.split("\n")) {
-    const m = /^- `\.agents\/skills\/((?!\.{1,2}\/)[A-Za-z0-9._-]+)\/` — `[^`\s]+@[^`]+`/.exec(
-      line,
-    );
-    if (m) names.add(m[1]!);
-  }
+  for (const line of pinnedInstallBullets(text)) names.add(PINNED_INSTALL.exec(line)![1]!);
   return names;
 }
 
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index efe060132..62426720f 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -1722,6 +1722,35 @@ describe("placeholderLines", () => {
 describe("bkit steps finish", () => {
   const FINISH = ["steps", "finish", "--file=logs/status.jsonl", "--workflow=build"];
 
+  it("build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed", async () => {
+    const cwd = repo();
+    const artifact = "logs/build-install-skills.md";
+    const bullet = "- `.agents/skills/keep-me/` — `owner/repo@keep-me`";
+    write(
+      cwd,
+      artifact,
+      `## Already Installed\n\nNone.\n\n## Newly Installed\n\n${bullet}\n\n## Skills by Group\n\n- Group 1: None.\n`,
+    );
+    git(cwd, "add", artifact);
+    git(cwd, "commit", "-q", "-m", "first install run");
+    // The second run finds the skill on disk and rewrites the file without the record.
+    write(
+      cwd,
+      artifact,
+      "## Already Installed\n\n- `.agents/skills/keep-me/`\n\n## Newly Installed\n\nNone.\n\n## Skills by Group\n\n- Group 1: None.\n",
+    );
+    const r = await run(cwd, [
+      ...FINISH,
+      "--step=build-install-skills",
+      "--attempt=1",
+      `--artifact=${artifact}`,
+      "--message=chore(1-x): install-skills",
+    ]);
+    expect(r.code).toBe(0);
+    expect(fs.readFileSync(path.join(cwd, artifact), "utf-8")).toContain(bullet);
+    expect(git(cwd, "show", `HEAD:${artifact}`)).toContain(bullet);
+  });
+
   it("preserves challenge findings in the event when a later round overwrites the report", async () => {
     const cwd = repo();
     write(
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 5ca8a8c14..fa4eba788 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -109,6 +109,7 @@ import {
   type TrackerOutcome,
 } from "./tracker.js";
 import { codeSpan, parsePlanBlocks } from "./plan-blocks.js";
+import { keepPinnedInstalls } from "./skills.js";
 import {
   PLAN_TASKS_STEP,
   isGitObjectSha,
@@ -1603,6 +1604,16 @@ async function finish(ctx: RunContext): Promise<number> {
     ctx.log(bad.join("; "));
     return EXIT_ARTIFACT;
   }
+  if (workflow === "build" && step === "build-install-skills") {
+    for (const a of artifacts.filter((x) => !isUrl(x))) {
+      const abs = path.resolve(ctx.cwd, a);
+      const committed = git(ctx.cwd, ["show", `HEAD:./${path.relative(ctx.cwd, abs)}`]);
+      if (committed === null) continue;
+      const current = fs.readFileSync(abs, "utf-8");
+      const kept = keepPinnedInstalls(current, committed);
+      if (kept !== current) fs.writeFileSync(abs, kept);
+    }
+  }
 
   // Verdict: the agents' headers (worst wins, Failures summed), or given.
   if (agents.length > 0 && (f.verdict !== undefined || f.failures !== undefined))
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 536c99891..f3502dee7 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -20,7 +20,7 @@ import {
   type RerunFrom,
 } from "./open-decision.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
-import { SKILL_GROUP_LINE } from "./context.js";
+import { SKILL_GROUP_LINE, isGivableSkillPath } from "./context.js";
 import type { UnfilledProjectDoc } from "../../checks/after/tools.js";
 import { SETTLE_POINTS } from "../../shared/settings.js";
 import { managerUnstickEpisodes, type StatusRow } from "../../ledgers/status.js";
@@ -1274,10 +1274,7 @@ export function buildSummary(input: SummaryInput): Summary {
             if (!mapping) continue;
             const entry = evidence(mapping[1]!);
             for (const skill of mapping[2]!.split(/[\s,`]+/))
-              if (
-                /^\.agents\/skills\/(?!bkit-)(?!\.{1,2}\/)[A-Za-z0-9._-]+\/SKILL\.md$/.test(skill)
-              )
-                entry.given.add(skill);
+              if (isGivableSkillPath(skill)) entry.given.add(skill);
           }
         } else {
           for (const skill of text.matchAll(
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index d94709e59..f69a51803 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -969,7 +969,7 @@ This step checks the whole feature against the plan after the last group, and ag
 9. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-*.md` (if present).
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). for each group a gap names, `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{group}-{n}.md` with the highest `{n}` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
 10. Finish:
diff --git a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
index 5b6d05aec..f597ef250 100644
--- a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
+++ b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
@@ -87,7 +87,7 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
    - In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
diff --git a/.bkit/core/prompts/bkit-build-plan-tasks.md b/.bkit/core/prompts/bkit-build-plan-tasks.md
index 413456537..1a23e4b56 100644
--- a/.bkit/core/prompts/bkit-build-plan-tasks.md
+++ b/.bkit/core/prompts/bkit-build-plan-tasks.md
@@ -94,7 +94,7 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.bkit/core/prompts/bkit-build-plan-tests.md b/.bkit/core/prompts/bkit-build-plan-tests.md
index 8fcf5e02e..e326bb5f5 100644
--- a/.bkit/core/prompts/bkit-build-plan-tests.md
+++ b/.bkit/core/prompts/bkit-build-plan-tests.md
@@ -74,7 +74,7 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index cfe310971..35922ca4b 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -1062,7 +1062,7 @@ This step checks the whole feature against the plan after the last group, and ag
 9. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-*.md` (if present).
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). for each group a gap names, `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{group}-{n}.md` with the highest `{n}` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
 10. Finish:
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 8e8b4ab39..640b18262 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -2361,7 +2361,7 @@ Clause section lines:
 - carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`, `bkit-build-plan-tests`
 
 ```text
-Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
 ```
 
 ### build-skill-read-log
diff --git a/.bkit/version b/.bkit/version
index dbc5bc18b..e2a14dc65 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "8a58cdd2723e4453510ea39181b92c979ad6198cc547fe62726800007e2f0c42",
     ".claude/commands/bkit-auto.md": "809134d6e1f81267311ee98f70ce0806694754ff29bebd201c231503abdd5926",
-    ".claude/commands/bkit-build.md": "e5a3ca8e39d3571c824dce1426efbdb89589a8d6dcfc87f6f709dd99dd6f3057",
+    ".claude/commands/bkit-build.md": "cbcc169e138a9918667a76338759aac1acf00efeb47e8e7fca5fbd3b6059580f",
     ".claude/commands/bkit-debug.md": "b1accbf98c781e972bc589e7a471424ffa593c628bdbe2cbeeaf1f1abbbc9c88",
     ".claude/commands/bkit-design.md": "b0498f56a0e46f4d6c8a6c4e777021d3b4b18c2b9334e5038eeab803552f2437",
     ".claude/commands/bkit-plan.md": "ebaa1c9fbb0a5fa46bcbbe6f93f9b935d66ed7870f12e5026da342f3f6d430e1",
@@ -20,7 +20,7 @@
     ".claude/agents/bkit-build-challenge-1.md": "ca4409d6efd7822b35f1e71bdb80265b5e67962a8ae346cdfb8f8f0c6768d6fd",
     ".claude/agents/bkit-build-challenge-2.md": "a8d222569261804b4bb4046f1d39100057bfdb07bf63f9f7648fd81de7079429",
     ".claude/agents/bkit-build-install-skills.md": "dda3336b45b5dae0010d528a1c69d815bf40589ba871ba4ae86e49c08f1be489",
-    ".claude/agents/bkit-build-plan-gaps-remediate.md": "b55c05757d130a103a1ee94587216d4d5ba9585fe1b9613d9385664c5cec8899",
+    ".claude/agents/bkit-build-plan-gaps-remediate.md": "8098d4c64c90dc867f6660e115e4e2550980182aeec8adea037c1ed4b7bf59b1",
     ".claude/agents/bkit-build-plan-verify.md": "0e3d0906711a6eb3cfa2475fc7cbe739449611408d60500601abe2827e93393a",
     ".claude/agents/bkit-debug-abort-handover.md": "acd6dfbeb0b15f4bf5ebf8d78a0436d49776e2436df332d95dfe774815c69ca2",
     ".claude/agents/bkit-debug-failure-diagnose.md": "8c94b8cbf82187a76e130af6774437e4406a479a266f818205282eef0572af71",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "a53c397f883656f7aa16cff3a1d3b7adf0dc6371c6bbf488616563a355d310fe",
     ".claude/agents/bkit-utility-update-documentation.md": "1afa9cb394d640819d19bdc2245ff527c526fdbfe1cdfb038865fc497a27afd3",
     ".cursor/commands/bkit-auto.md": "eab39283d40f27dc9dfd69a24fccd0f8b46075d57567729902b32dabdfebc979",
-    ".cursor/commands/bkit-build.md": "abd37a0fe231af9aa05fb4b34e935bc818f9fd8d2102003f7afbab494266e91b",
+    ".cursor/commands/bkit-build.md": "b56fa2b74a7cd4d1ac2f85106a08fc7bec3df672fe5fc215b5247ac0af0bc813",
     ".cursor/commands/bkit-debug.md": "0ebda4397ba0edd8dc2c057eaaaee3a34f6b1e31cf17294789d95cf4d04d6281",
     ".cursor/commands/bkit-design.md": "4950ecb2880ddc816bedc1bed7903869fb3aa7048acb491ad5b08a5301a4d3c3",
     ".cursor/commands/bkit-plan.md": "20c7258359df157d06f88f7c62563dce0cce507663905cf68a35c8b0709cba60",
@@ -52,7 +52,7 @@
     ".cursor/agents/bkit-build-challenge-1.md": "d024416412122d575072f5487196f6b3e883da5903e39d2794020b1e11e20135",
     ".cursor/agents/bkit-build-challenge-2.md": "ef296b1160da8c4f0d29b27117e89cbec628c16be06c5fe68f79e21bb0dc6184",
     ".cursor/agents/bkit-build-install-skills.md": "a0f20e70ed75fbe66c6da97d117e585c4c51ad22404a53e869ede8f8d3eaaa9a",
-    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "323dc1d83acbdd92f6c872eb1a24101d8a07bc976d835c20f07284bc6a4c9757",
+    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "ec5e602361c9fbf2abf1e7d3aab4e7ba7aed290a5b2f469e3a04910a5c40b8dc",
     ".cursor/agents/bkit-build-plan-verify.md": "86c262a5b1b01b5864d2fe8c1bdc2eafe5923cc877a785de3a98fcb92dc48b74",
     ".cursor/agents/bkit-debug-abort-handover.md": "8a5e599de09bbe005870303a7eff2f47500305510d7510ba1899ce45af97f01f",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "2afee6e1a908db216bc7fae0120598d085f3465c2f6ff4a6ef015d4a9f91b31c",
@@ -78,7 +78,7 @@
     ".opencode/agents/bkit-build-challenge-1.md": "de3c84c5149ed3c65d4c181d8fe72766faaec827dd8e88baae73dd7c7a47ae57",
     ".opencode/agents/bkit-build-challenge-2.md": "66036fe71c703ceec2844ab07de7a131157c4b55a68f5a9bf50a891153a0a5c2",
     ".opencode/agents/bkit-build-install-skills.md": "daae9ecc742788b4e4d7b21e8dccc9dfbad1051992500d5b99b245b00ae63af0",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "658ff89ff7e4dd569a9fc3415ca5bbafadbb4fc226d3bf150ba91828e6d61881",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "6881726b193680143c9a43b37111aa086188d1d622912dc4cb1e65c0244eda8f",
     ".opencode/agents/bkit-build-plan-verify.md": "cdd829c8acedfe4026ff5a6002b81e46e2875cd583520a66e2631cc990df54b3",
     ".opencode/agents/bkit-debug-abort-handover.md": "6a6bfbb08d734d396b75722ae2abed086d76428cff28f0577ab7cdc4cde30458",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "94d2939a6938b7fc629dff23c193ee75e89e7d8dc60e9f19aae1fb266dc61c79",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "94be3ed66192282bde332d7010f7606bbb6588cc653e49fe164442321945fd4e",
-    ".opencode/commands/bkit-build.md": "91abe7ab3cab1f4610ade081fd1d2b4d7290f3937fddf669f4c6b0f0606d9878",
+    ".opencode/commands/bkit-build.md": "4904ff5db46f77c2f074d888c52526033b755b836726b4cb88db9fffb443b54b",
     ".opencode/commands/bkit-debug.md": "2069603489d49fd82bb64f5ab835a2740552ed63869d07f3fb8ffcb998aaa886",
     ".opencode/commands/bkit-design.md": "17baa6bd7c6e628a750a6ab0447e3859ed2b6eb4e2796139b27a8ed0ee9b3371",
     ".opencode/commands/bkit-plan.md": "6bb77bab59df0b8a30a41d37a484e191f94aa1a583604a7999879984a78e337c",
@@ -118,7 +118,7 @@
     ".codex/agents/bkit-build-challenge-2.toml": "da3823d2550517839782daaf0ccecc589cef5950eda3de539d0814cc660b4eab",
     ".codex/agents/bkit-build-install-skills.toml": "4c8c444cbdc1fcaccf4cbac35b4a6c45f19c5392b1b4a03fe555026c9e338790",
     ".codex/agents/bkit-build-plan-current.toml": "596dc56476d451b16555c6c5d67818f9dd3c0829f9bc0dbdd98b7304bc5c195b",
-    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "be51ce37032e66525b04151da603fbd41b5c62d64fed7b98ad2d2dc3aab10fa0",
+    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "2fecc40be3cc97b53ea044cd47945da53654034b854a10eb86dc97eb6106eea5",
     ".codex/agents/bkit-build-plan-verify.toml": "4874f8895edc602b64520d90fd33daa98be86d3cee6c8e398f37ae0ec9dccaaa",
     ".codex/agents/bkit-debug-abort-handover.toml": "1c4bbc6f00cd01ec0153a90f5dad34b812b092029672ecff006e60ad83672d7f",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "1e1566647ccde9ff3db8092a660359daea8320a77181b8049701409abdc8c893",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "d63d554846791876ac5819e3ae55716bc13bc5fa478329b5915171542c73d12f",
     ".bkit/prompts.md": "78ba15e398dcd0b88e1458f9b9392f4b1ffed47a5133b042ce2cf8b022b3ec7d",
     ".bkit/trackers.md": "2ed2d6a5a93e9be022b93b86120cfb85f2103c06a179ec184b323aad8e8cd76e",
-    ".bkit/workflows.md": "92bb223cf98c803bfb68ee0bba95c2902f99ffaaf315d4b501c4175b00369c12",
+    ".bkit/workflows.md": "19335541031ddf2baf67b6d4644e1706d45a545a6df74b6d80b5de3f02518364",
     ".bkit/README.md": "ed4f2c5a0c7b1db701fd6184b2b3ee0571323287f73909a7e812de72a894c411",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "a1200dc2f9c6ae8db56a9a1aa4517d59a41a0574bf8be6b89985b3aa252fe0ad",
@@ -252,14 +252,14 @@
     ".opencode/plugin/bkit-rules.js": "0499da1347b8c3600e58f35e39ffaa45823f8ed3e280650860d20f2c189dd237",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
     ".bkit/cli.md": "22971c8f43828067db7b450366839ad0085c1432507256ddc34817468a6892b6",
-    ".claude/agents/bkit-build-plan-tests.md": "d232b0e983ccd3b26cd5415e267776cc544584160dc95fd7abd5bd34aa440e18",
-    ".cursor/agents/bkit-build-plan-tests.md": "2553e0d82f5899ea63472b77431eb3b1029dace3a70b6da75d4e3c8dc51111b0",
-    ".opencode/agents/bkit-build-plan-tests.md": "c6735e57248eca5ab971d06d7ee8b323b68e2c510b63e388a4842cf00b96ecca",
-    ".codex/agents/bkit-build-plan-tests.toml": "ff97cdc1957bb874cdc113dc13fea801d1c5457167b96a5ad560990adf74a632",
-    ".claude/agents/bkit-build-plan-tasks.md": "ffa5341dfb883b82993432f6c0202ceee32bef1a4b22c71f77ef93ab8b411336",
-    ".cursor/agents/bkit-build-plan-tasks.md": "8d6e57f74dce35452bdd4accf2832e4a194fe52e06e53230d2bbb6c7594d424b",
-    ".opencode/agents/bkit-build-plan-tasks.md": "944d9354b10a89f55ccbd1fd704ef0340f8e488bc96620be73ef97e527c3c10f",
-    ".codex/agents/bkit-build-plan-tasks.toml": "10b4ff4fa04dddef51e0b53cfd939342cb43ac65f31aeeb13dd50e42b6987361",
+    ".claude/agents/bkit-build-plan-tests.md": "4f13822123d28387c559d70204030231a3e8aac84a932c57b545cfeb01e211a5",
+    ".cursor/agents/bkit-build-plan-tests.md": "95b702d09ada7a5dc8d80397e394bcc63188ea6bff8d288fb08caf76488f06b9",
+    ".opencode/agents/bkit-build-plan-tests.md": "6e0e08e8ecb69f498791c5adddf2820dfa9fd6a981ac49e1ed3faa9038875d89",
+    ".codex/agents/bkit-build-plan-tests.toml": "221437e02455e951e1ee347322ce11447eabbabb8fd1ae268a70d9898ace3938",
+    ".claude/agents/bkit-build-plan-tasks.md": "841ac349e696663a0926b45c1e0e25273b4a4d73558054a2b0acf770660b48ac",
+    ".cursor/agents/bkit-build-plan-tasks.md": "a24ff915688139fb611070013f4e069570134f6e5110da3864582628902bbbd0",
+    ".opencode/agents/bkit-build-plan-tasks.md": "17d270590f488677bb2919694482ecf8d439ffcffbd066410ae41b761c3ee099",
+    ".codex/agents/bkit-build-plan-tasks.toml": "49562b986f01e963056a8c689002fa61b2168df61527f3c3a47ee215e9839fa3",
     ".opencode/plugin/bkit-guardrails.js": "c73497cf1435ea113a4d59cf3621b138ca0c50cb5f28699f8d1c75b67f6574ba",
     ".codex/rules/bkit.rules": "9e5bbc98c3fdd7694a61194be08335e1e885882585cb7789f6e901ce8c9b5134"
   },
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 35d40f187..7278f3248 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -997,7 +997,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; `handover` = true (such a task is left — the agent stopped at its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8.  Briefs supply Skills to read; workers read files and log SKILL — read:. |
 | 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `steps finish --step=build-plan-verify --plan= --green=` writes the `[x]` before the verify commit — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
 | 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1 (neither source files nor the run's plan file changed), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code and plan. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
-| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers on the header's `Tasks` line and `steps finish --step=build-plan-verify-holistic --plan=` ticks them across groups before the verify commit; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, `Repeat tests` from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). Holistic remediation reads the group briefs (`build-brief-*.md`) when present. |
+| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers on the header's `Tasks` line and `steps finish --step=build-plan-verify-holistic --plan=` ticks them across groups before the verify commit; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, `Repeat tests` from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). Holistic remediation reads the newest brief (`build-brief-{group}-{n}.md`, highest `{n}`) of each group a gap names, when present. |
 | 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`, plus any owner `Try again` allowance granted at Step 15; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. On round 1, `context diff` writes the run's diff to `tmp/bkit-diff-{FID}.md`; on round 2+, `bkit review open --step=build-challenge --round={CHALLENGE_ROUND} --artifact=tmp/bkit-diff-{FID}.md` writes the feature's own changes since round 1 (each file the branch's own commits or a hand-resolved merge changed since round 1, diffed against the feature's start commit, so nothing a `dev` merge brought in), open findings and stale-evidence widened files (falling back to the whole-run diff when the base commit is unresolved). Reviewers read the plan and the diff only and write every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`) with `Severity`, `Class`, `Fixable`, `Location`, `Goal`, `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN` and `TEST FIRST` (never a status). `bkit challenge merge --plan={FID}-plan.md` assigns stable finding ids, omits `rejected` findings, drops findings accepted by `key` (with legacy location fallback), appends in-goal `CRITICAL\|HIGH\|MEDIUM` findings as task blocks stamped `**Round:** N` (reopening still-open tasks at the same location and severity), writes `LOW` and out-of-goal deferrals, and prints the route: `validate` (unchecked `possible` `HIGH` / `CRITICAL` findings exist) → the orchestrator checks each highest-severity-first up to budget with `bkit:test:file` else a read-only command, opens a `CHECK_HARM` Decision Pause (`Run check` / `Skip check` / `Stop`) before any harmful check, records each result with `bkit review check`, and loops back to sub-step 5 (a second `validate` in one round → Failure Path); `none` → Step 12; `fix` → Step 7; `pause` (a `**Fixable:** false` task, `stuck` / `worse` trend, or overflow) → § Decision Pause (`Task {N} {id} [{loc}]` for tasks, `{id} [{loc}]` for overflow). Exit 22 or 23 re-runs reviewers once with the printed reason. |
 | 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. `TEST_VERDICT` = PASS → Step 15. FAIL with a round left under `build.tests.maxAttempts` → `counters progress --check=build-run-tests --fix=build-failure-remediate`: `trend` `stuck` or `worse` → § Decision Pause (`TESTS_LOOP`: Stop / Try again), else Step 13 without asking; none left → § Decision Pause (`TESTS_LOOP`), recommendation taken when `ask` is false or headless. |
 | 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | When any test failed in an earlier round too, gets `Repeat tests` (`status route` `repeatTests`), as Steps 9 and 10's fix rounds do. Reads the committed Step 12 test log `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md` and prior build diagnose / remediate logs. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. Resumed into Steps 13-14 → `TEST_ATTEMPT` is read back (`counters derive --step=build-run-tests --position=current`). |
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate.md b/.claude/agents/bkit-build-plan-gaps-remediate.md
index 457139b61..59a667ae3 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate.md
@@ -89,7 +89,7 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
    - In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
diff --git a/.claude/agents/bkit-build-plan-tasks.md b/.claude/agents/bkit-build-plan-tasks.md
index 11ccd61fd..f08c4f0ad 100644
--- a/.claude/agents/bkit-build-plan-tasks.md
+++ b/.claude/agents/bkit-build-plan-tasks.md
@@ -96,7 +96,7 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.claude/agents/bkit-build-plan-tests.md b/.claude/agents/bkit-build-plan-tests.md
index 64f61a678..19a16ad13 100644
--- a/.claude/agents/bkit-build-plan-tests.md
+++ b/.claude/agents/bkit-build-plan-tests.md
@@ -76,7 +76,7 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 5fed4f4ec..820a9b760 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -1018,7 +1018,7 @@ This step checks the whole feature against the plan after the last group, and ag
 9. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-*.md` (if present).
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). for each group a gap names, `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{group}-{n}.md` with the highest `{n}` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
 10. Finish:
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate.toml b/.codex/agents/bkit-build-plan-gaps-remediate.toml
index 116826508..a4c68abf7 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate.toml
@@ -76,7 +76,7 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
    - In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
diff --git a/.codex/agents/bkit-build-plan-tasks.toml b/.codex/agents/bkit-build-plan-tasks.toml
index 62dfc7883..2aea4d183 100644
--- a/.codex/agents/bkit-build-plan-tasks.toml
+++ b/.codex/agents/bkit-build-plan-tasks.toml
@@ -83,7 +83,7 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.codex/agents/bkit-build-plan-tests.toml b/.codex/agents/bkit-build-plan-tests.toml
index 51371c8da..8a0fb8a94 100644
--- a/.codex/agents/bkit-build-plan-tests.toml
+++ b/.codex/agents/bkit-build-plan-tests.toml
@@ -63,7 +63,7 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate.md b/.cursor/agents/bkit-build-plan-gaps-remediate.md
index 72e7fa7a2..84a040c87 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate.md
@@ -86,7 +86,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
    - In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
diff --git a/.cursor/agents/bkit-build-plan-tasks.md b/.cursor/agents/bkit-build-plan-tasks.md
index 169722e0a..b52caad3f 100644
--- a/.cursor/agents/bkit-build-plan-tasks.md
+++ b/.cursor/agents/bkit-build-plan-tasks.md
@@ -93,7 +93,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.cursor/agents/bkit-build-plan-tests.md b/.cursor/agents/bkit-build-plan-tests.md
index 1cf1cc8b2..bf18b81f0 100644
--- a/.cursor/agents/bkit-build-plan-tests.md
+++ b/.cursor/agents/bkit-build-plan-tests.md
@@ -73,7 +73,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index e4fc14452..e0649c03a 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -1017,7 +1017,7 @@ This step checks the whole feature against the plan after the last group, and ag
 9. **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `Task` tool:
    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-*.md` (if present).
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). for each group a gap names, `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{group}-{n}.md` with the highest `{n}` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
 10. Finish:
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate.md b/.opencode/agents/bkit-build-plan-gaps-remediate.md
index 0c05b19d5..b210a8ea3 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate.md
@@ -87,7 +87,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
    - In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
diff --git a/.opencode/agents/bkit-build-plan-tasks.md b/.opencode/agents/bkit-build-plan-tasks.md
index efcdafdf4..1259488cd 100644
--- a/.opencode/agents/bkit-build-plan-tasks.md
+++ b/.opencode/agents/bkit-build-plan-tasks.md
@@ -94,7 +94,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.opencode/agents/bkit-build-plan-tests.md b/.opencode/agents/bkit-build-plan-tests.md
index ec9ee7cea..a9d0e8f96 100644
--- a/.opencode/agents/bkit-build-plan-tests.md
+++ b/.opencode/agents/bkit-build-plan-tests.md
@@ -74,7 +74,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md`, and only one your brief lists under that skill.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index b668cb6e9..9af4f70d4 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -1021,7 +1021,7 @@ This step checks the whole feature against the plan after the last group, and ag
 9. **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `subagent` tool:
    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-*.md` (if present).
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). for each group a gap names, `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{group}-{n}.md` with the highest `{n}` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
 10. Finish:
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index 7a6b7d5a1..edbdd26ec 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -990,26 +990,83 @@ function nextBriefPath(dir, group, prefix = "build-brief") {
 export const plannedTests = (tasks) => tasks.flatMap((t) => (t.testFirst?.tests ?? []).map((x) => ({ task: t.task, ...x })));
 /** A `## Skills by Group` mapping line: `- Group 2: ...`, `- Group 2 (Engine): ...` or `- TASK GROUP 2: ...`. */
 export const SKILL_GROUP_LINE = /^- (?:TASK )?GROUP (\d+)\b[^:]*:\s*(.*)$/i;
-/** Existing non-workflow skill files explicitly mapped to each task group. */
-export function parseGroupSkills(installLogText, top) {
+/** Skills the workflow itself drives: planning, isolation, delegation and skill discovery (`.agents/skills.md` § Activation Rules). */
+const WORKFLOW_SKILLS = new Set([
+    "brainstorming",
+    "writing-plans",
+    "executing-plans",
+    "using-git-worktrees",
+    "finishing-a-development-branch",
+    "dispatching-parallel-agents",
+    "subagent-driven-development",
+    "using-superpowers",
+    "find-skills",
+]);
+/** Whether `rel` is a `.agents/skills/<name>/SKILL.md` path a code-writing agent may be given. */
+export function isGivableSkillPath(rel) {
+    const m = /^\.agents\/skills\/(?!bkit-)(?!\.{1,2}\/)([A-Za-z0-9._-]+)\/SKILL\.md$/.exec(rel);
+    return m !== null && !WORKFLOW_SKILLS.has(m[1]);
+}
+/** Existing non-workflow skill files explicitly mapped to each task group; `warnings` collects mapping entries that yield nothing. */
+export function parseGroupSkills(installLogText, top, warnings = []) {
     const groups = new Map();
     const section = installLogText.split(/^## Skills by Group\s*$/m)[1]?.split(/^## /m)[0] ?? "";
     for (const line of section.split("\n")) {
         const group = SKILL_GROUP_LINE.exec(line);
-        if (!group)
+        if (!group) {
+            const named = /^- .*\bgroup\s*(\d+)/i.exec(line);
+            if (named)
+                warnings.push(`group ${named[1]}: line is not in the "- Group N: ..." shape`);
             continue;
+        }
         const skills = groups.get(Number(group[1])) ?? [];
-        for (const rel of group[2].split(/[\s,`]+/)) {
-            if (!/^\.agents\/skills\/(?!bkit-)(?!\.{1,2}\/)[A-Za-z0-9._-]+\/SKILL\.md$/.test(rel))
+        const before = skills.length;
+        const remainder = group[2].trim();
+        for (const rel of remainder.split(/[\s,`]+/)) {
+            if (!isGivableSkillPath(rel))
                 continue;
             const file = path.join(top, rel);
             if (fs.existsSync(file) && fs.statSync(file).isFile() && !skills.includes(rel))
                 skills.push(rel);
         }
+        if (skills.length === before && !/^none\.?$/i.test(remainder))
+            warnings.push(`group ${group[1]}: no valid SKILL.md path in "${remainder}"`);
         groups.set(Number(group[1]), skills);
     }
     return groups;
 }
+/** The linked `.md` files of `skill`'s SKILL.md whose real path stays inside that skill's folder. */
+export function linkedSkillFiles(skill, top) {
+    const folder = path.dirname(skill);
+    let root;
+    let text;
+    try {
+        root = fs.realpathSync(path.join(top, folder));
+        text = fs.readFileSync(path.join(top, skill), "utf-8");
+    }
+    catch {
+        return [];
+    }
+    const found = [];
+    for (const m of text.matchAll(/\]\(([^)\s#]+\.md)(?:#[^)\s]*)?\)/g)) {
+        const target = m[1];
+        if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith("/"))
+            continue;
+        let real;
+        try {
+            real = fs.realpathSync(path.join(top, folder, target));
+        }
+        catch {
+            continue;
+        }
+        if (!real.startsWith(root + path.sep) || !fs.statSync(real).isFile())
+            continue;
+        const rel = path.posix.join(folder, path.relative(root, real).split(path.sep).join("/"));
+        if (rel !== skill && !found.includes(rel))
+            found.push(rel);
+    }
+    return found;
+}
 /**
  * The planned tests of `open` that already exist in the tree under `top`: the tests step
  * updates each one in place (adding expectations, never removing or loosening one) rather
@@ -1085,7 +1142,12 @@ export function briefText(o) {
     }
     out.push("");
     if (o.skillsRecorded)
-        out.push("### Skills to read", "", ...(o.skills?.length ? o.skills.map((s) => `- \`${s}\``) : ["None."]), "");
+        out.push("### Skills to read", "", ...(o.skills?.length
+            ? o.skills.flatMap((s) => [
+                `- \`${s}\``,
+                ...(o.skillLinks?.[s] ?? []).map((l) => `  - \`${l}\``),
+            ])
+            : ["None."]), "");
     const open = o.group.tasks.filter((t) => !o.isDone(t) && !isSkipped(t));
     const work = ["## The work", ""];
     for (const t of open)
@@ -1462,7 +1524,10 @@ export const contextCommand = {
                 const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                 const installFile = path.join(dir, "build-install-skills.md");
                 const skillsRecorded = fs.existsSync(installFile);
-                const groupSkills = parseGroupSkills(skillsRecorded ? fs.readFileSync(installFile, "utf-8") : "", top);
+                const mappingWarnings = [];
+                const groupSkills = parseGroupSkills(skillsRecorded ? fs.readFileSync(installFile, "utf-8") : "", top, mappingWarnings);
+                for (const w of mappingWarnings)
+                    ctx.log(`WARNING ${installFile}: ${w}`);
                 if (skillsRecorded && groupSkills.size === 0)
                     ctx.log(`WARNING ${installFile}: no parseable "- Group N: ..." line under ## Skills by Group — briefs give no skills to read`);
                 const done = loggedDone(dir);
@@ -1530,6 +1595,7 @@ export const contextCommand = {
                     isDone,
                     testsOnly,
                     skills: groupSkills.get(group.group) ?? [],
+                    skillLinks: Object.fromEntries((groupSkills.get(group.group) ?? []).map((k) => [k, linkedSkillFiles(k, top)])),
                     skillsRecorded,
                     skipped,
                     existing: split?.existing,
diff --git a/dist/commands/workflow/skills.js b/dist/commands/workflow/skills.js
index 146a13919..b83c59251 100644
--- a/dist/commands/workflow/skills.js
+++ b/dist/commands/workflow/skills.js
@@ -44,15 +44,28 @@ function parseLock(raw, log) {
     log("skills-lock.json is not valid JSON — pruning by .agents/skills/ folders only");
     return {};
 }
+const PINNED_INSTALL = /^- `\.agents\/skills\/((?!\.{1,2}\/)[A-Za-z0-9._-]+)\/` — `[^`\s]+@[^`]+`/;
+/** The pinned `- `.agents/skills/<name>/` — `owner/repo@skill`` bullets under `## Newly Installed`. */
+export function pinnedInstallBullets(text) {
+    const section = text.split(/^## Newly Installed\s*$/m)[1]?.split(/^## /m)[0] ?? "";
+    return section.split("\n").filter((line) => PINNED_INSTALL.test(line));
+}
+/** `current` with every pinned bullet of `committed` that it lacks, kept under `## Newly Installed`. */
+export function keepPinnedInstalls(current, committed) {
+    const have = new Set(pinnedInstallBullets(current));
+    const missing = pinnedInstallBullets(committed).filter((b) => !have.has(b));
+    if (missing.length === 0 || !/^## Newly Installed\s*$/m.test(current))
+        return current;
+    return current.replace(/^## Newly Installed\s*\n([\s\S]*?)(?=^## |(?![\s\S]))/m, (_all, body) => {
+        const kept = body.split("\n").filter((l) => l.trim() !== "" && !/^none\.?$/i.test(l.trim()));
+        return `## Newly Installed\n\n${[...kept, ...missing].join("\n")}\n\n`;
+    });
+}
 /** Skill slugs explicitly recorded by an earlier install step. */
 export function priorBuildInstalls(text) {
-    const section = text.split(/^## Newly Installed\s*$/m)[1]?.split(/^## /m)[0] ?? "";
     const names = new Set();
-    for (const line of section.split("\n")) {
-        const m = /^- `\.agents\/skills\/((?!\.{1,2}\/)[A-Za-z0-9._-]+)\/` — `[^`\s]+@[^`]+`/.exec(line);
-        if (m)
-            names.add(m[1]);
-    }
+    for (const line of pinnedInstallBullets(text))
+        names.add(PINNED_INSTALL.exec(line)[1]);
     return names;
 }
 export function readSkillsInBuild(text) {
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index c0c0f9b48..999f0a0c6 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -35,6 +35,7 @@ import { readHolder, resolveMonth, workflowLockPath } from "./locks.js";
 import { EXIT_NO_STATUS, FILE_FLAG, GROUP_FLAG, STEP_FLAG, WORKFLOW_FLAG, extraField, nonNegativeInt, positiveInt, readRuns, readStatusEvents, readStatusRows, readRunsAt, statusFile, str, } from "./status.js";
 import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, commentFileOf, postForVerb, } from "./tracker.js";
 import { codeSpan, parsePlanBlocks } from "./plan-blocks.js";
+import { keepPinnedInstalls } from "./skills.js";
 import { PLAN_TASKS_STEP, isGitObjectSha, managedActiveWorkflowRows, planCaps, readTestFirst, resolveGate, runPlanPath, sameTestName, touchedTests, doneTasks, } from "./tests.js";
 import { addTakeoverTasks, PlanTickTasksError, preparePlanTick, } from "./tasks.js";
 import { addAllButCopied } from "./worktrees.js";
@@ -1294,6 +1295,18 @@ async function finish(ctx) {
         ctx.log(bad.join("; "));
         return EXIT_ARTIFACT;
     }
+    if (workflow === "build" && step === "build-install-skills") {
+        for (const a of artifacts.filter((x) => !isUrl(x))) {
+            const abs = path.resolve(ctx.cwd, a);
+            const committed = git(ctx.cwd, ["show", `HEAD:./${path.relative(ctx.cwd, abs)}`]);
+            if (committed === null)
+                continue;
+            const current = fs.readFileSync(abs, "utf-8");
+            const kept = keepPinnedInstalls(current, committed);
+            if (kept !== current)
+                fs.writeFileSync(abs, kept);
+        }
+    }
     // Verdict: the agents' headers (worst wins, Failures summed), or given.
     if (agents.length > 0 && (f.verdict !== undefined || f.failures !== undefined))
         throw new CommandError(EXIT.USAGE, "--agent reads the verdict; drop --verdict / --failures");
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index dfa26f840..d5ceca23a 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -6,7 +6,7 @@ import { coversList } from "./plans.js";
 import { issueIdOf } from "./fids.js";
 import { decisionFileHeader, decisionHeader, decisionItems, decisionRows, gateRerunAtCounts, hasOwnerPlanReview, isPlanReviewHeader, settledPause, suppressedPlanReviewFiles, unwrittenPause, } from "./open-decision.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
-import { SKILL_GROUP_LINE } from "./context.js";
+import { SKILL_GROUP_LINE, isGivableSkillPath } from "./context.js";
 import { SETTLE_POINTS } from "../../shared/settings.js";
 import { managerUnstickEpisodes } from "../../ledgers/status.js";
 import { oneLine } from "../../shared/text.js";
@@ -981,7 +981,7 @@ export function buildSummary(input) {
                             continue;
                         const entry = evidence(mapping[1]);
                         for (const skill of mapping[2].split(/[\s,`]+/))
-                            if (/^\.agents\/skills\/(?!bkit-)(?!\.{1,2}\/)[A-Za-z0-9._-]+\/SKILL\.md$/.test(skill))
+                            if (isGivableSkillPath(skill))
                                 entry.given.add(skill);
                     }
                 }
