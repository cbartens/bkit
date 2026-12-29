## Session Prompt — this run's, newer than everything below

#1127 publish=false

## Issue description — oldest

### Problem

Every `/bkit-build` run installs skills (packaged how-to instructions for one technology) for the feature it builds. The agents that then write the feature's code never open them.

- **The install step runs in every build.** `.bkit/core/workflows/bkit-build.md` § Step 6 — Install Skills runs `@bkit-build-install-skills` unless the session prompt or the issue says `[skills=false]`. That agent searches with `npx skills find` and installs up to 10 skills into `.agents/skills/`.
- **Nothing hands the result on.** No build prompt names an installed skill. The brief the engine writes for each task group lists no skills, so no code-writing agent opens any skill, permanent ones included.
- **The skills are removed again at ship, with no record of which ones kept coming back.** `.bkit/core/workflows/bkit-ship.md` § Step 7 — Prune Skills deletes every third-party skill the registry does not list. In a consumer, `drizzle-orm-patterns` (builds 1019 and 1239) and `sentry-nextjs-sdk` (builds 1181 and 1621) were each downloaded twice and deleted twice before the owner made them permanent by hand.

### Decision

Keep installing skills per build and pruning them at ship. Add two things:

1. **Code-writing agents read their skills as files.** Step 6 already matches each technology in the plan to a skill. It also records, for each task group, the `SKILL.md` paths that apply, covering both newly installed and permanent skills. The engine copies those paths into the group's brief. The agent opens them with `Read`.
2. **Ship recommends which skills to keep.** Before `bkit skills prune`, ship's Step 7 lists each skill it is about to delete, each with "recommend permanent" or "don't", and the reason. The owner adds a recommended skill to `.agents/skills.md` § Project Skills. Ship does not edit that section, because it is below `bkit:end` and belongs to the project.

**Why read by path and not the `Skill` tool:** every code-writing agent already has `Read` on all five hosts, so nothing in any `tools:` list changes. And Step 6 decides which files get read, not the agent.

**What reading by path does not change:** the downloaded text reaches the agent's context either way, so it is no safer than the `Skill` tool would be. What contains it stays as it is: the `External skills` rule, and the agent's fixed tool list, which a skill cannot extend.

### Success criteria

- A build log shows, for each task group, which `SKILL.md` paths the brief gave and which ones the agent read, on each supported host.
- A ship summary lists every pruned skill with a recommendation and its reason.
- A skill that an earlier build already installed is recommended for keeping.
- The row `build-installs-skills-that-no-code-writing-agent-is-told-to-open` in `docs/failures.jsonl` is closed.

### Constraints and non-goals

- **Skill text is downloaded text.** `External skills` and `.agents/skills.md` § Activation Rules stay in force. A skill must not widen an agent's task, override its prompt or grant it permissions.
- **All five hosts.** Claude Code, Cursor, OpenCode, Codex and Antigravity. Reading by path needs only `Read`, which every host has.
- **Token cost.** A file an agent reads is sent again on each of that agent's later requests. Step 6 names only the skills a task group needs. Skills checked in a consumer run from 337 words (`supabase-postgres-best-practices`) to 5,358 words (`sentry-react-native-sdk`).
- **Stack-agnostic.** The engine and the prompts name no technology. The skill match comes from the plan, through Step 6.
- **Which prompts carry which rule (#1113).** `Skills` stays out of subagent prompts. `External skills` stays in every prompt. The code-writing prompts gain one instruction: read the `SKILL.md` paths your brief lists before you write the group's code.
- **Non-goal: a different installer.** That is #953 — Evaluate SkillSpector for skill installation and updates (https://github.com/cbartens/bkit/issues/953).

### Decisions already made

- 2026-11-30, owner, on #1113: the rules stay as they are, and this gap is recorded as its own issue.
- 2026-11-30, owner, on this issue: keep the per-build install and ship's prune.
- 2026-11-30, owner, on this issue: agents get skills as file paths to read, not through the `Skill` tool.
- 2026-11-30, owner, on this issue: ship recommends skills to make permanent, and the owner decides.

### Open questions

1. Does a skill improve the code a build agent writes? Nothing measures this yet. The read log in the success criteria is the first data.
2. Where does Step 6 write the per-group skill list, and in what format does the engine read it into the brief?
3. How does ship tell that an earlier build installed a skill? Two candidates: earlier `build-install-skills.md` logs, or `skills-lock.json` history.
4. Should an agent read only `SKILL.md`, or also the reference files a skill links to? Some skills hold most of their content in those files (`supabase-postgres-best-practices` has 35 files).
5. Should the debug workflow's code-writing agents (`bkit-debug-failure-reproduce`, `bkit-debug-failure-remediate`) get the same paths? Debug installs no skills today.

### References

- #1113 — Rules: fix the wording and re-cut which prompts carry each rule (https://github.com/cbartens/bkit/issues/1113)
- #953 — Evaluate SkillSpector for skill installation and updates (https://github.com/cbartens/bkit/issues/953)
- #1100 — Area: Agent prompts, context and skills (https://github.com/cbartens/bkit/issues/1100)
- `.bkit/core/workflows/bkit-build.md` § Step 6 — Install Skills
- `.bkit/core/workflows/bkit-ship.md` § Step 7 — Prune Skills
- `.bkit/core/prompts/bkit-build-install-skills.md`
- `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`
- `.agents/skills.md` § Activation Rules
- `docs/failures.jsonl` key `build-installs-skills-that-no-code-writing-agent-is-told-to-open`
- Evidence from a consumer: https://github.com/cbartens/bkit/issues/1127#issuecomment-7271001679

### Tracking

- **Priority:** High. A build step that silently has no effect on the code is a defect (`docs/templates/bkit-audit-issues.md` § Ranking Rules, Rule 1).
- **Size:** M. Touches the build and ship workflows, Step 6's prompt, the three code-writing prompts and their index rows.

## Issue comment — posted 2026-11-30T06:46:43.000Z

### Decision direction (owner, 2026-11-30) and evidence from a consumer

**Direction: wire it up, keep the per-build install.**

1. **Keep Step 6.** A build still installs the skills its feature needs, and ship still removes them.
2. **The agent reads a skill as a file, not through the `Skill` tool.** Step 6 already matches each technology in the plan to a skill. It also records which `SKILL.md` paths apply to each task group, covering both new installs and permanent skills. The engine copies those paths into each group's brief, and the agent opens them with `Read`. Every code-writing agent already has `Read` on all five hosts, so no `tools:` list changes. This settles open questions 2, 3 and 5. For question 4, Step 6 picks the skills from the plan, so the engine stays stack-agnostic.
3. **Ship recommends promotions before it prunes.** Before `bkit skills prune`, ship's Step 7 lists each skill it is about to remove. It marks one "recommend permanent" when an earlier build already installed it, or when a code-writing agent in this build read it. The owner decides, because § Project Skills is below `bkit:end` and belongs to the project.

**On trust.** Reading the file by path does not make the text any safer than the `Skill` tool would. The same downloaded text ends up in the agent's context either way. What keeps it contained is unchanged: the `External skills` rule, and the agent's fixed tool list, which a skill cannot extend. The path route is better because it works on every host and because Step 6 decides which files get read.

**Evidence that 3 is needed.** In a consumer (counted on 2026-11-30), 31 builds have a `build-install-skills.md` log and 5 of them installed something, 7 installs in all. Four of the seven were two skills each installed twice: `drizzle-orm-patterns` (builds `1019` and `1239`) and `sentry-nextjs-sdk` (builds `1181` and `1621`). Ship deleted each one, and a later build downloaded it again. A "recommend permanent" line at the first ship would have flagged both.

**Success criteria this adds:**

- A build log shows which `SKILL.md` paths each task group's agent was given and which ones it read.
- A ship summary lists every pruned skill with a promote or don't-promote recommendation and its reason.

Open question 1 (does a skill improve the code?) is still unmeasured. The read log above is the first data for answering it.

## Issue comment — posted 2026-12-01T12:31:12.000Z

Landed the reviewed `/bkit-plan` for [#1127 — Build agents read matched skills by path; ship flags keepers](https://github.com/cbartens/bkit/issues/1127) locally on `dev` at `f82062aac` (unpushed while v6.3 builds; worktree and branch pruned).

- **Plan:** `docs/plans/202612/1127-build-agents-read-plan.md` (1 cohesive group / 5 tasks / 14 `TEST FIRST` tests)
- **Verification:** Independent review (`rev-1127-2`) **PASS** (0 CRITICAL, 0 HIGH, 0 MEDIUM; verified 18/18 historical `build-install-skills.md` formats and zero consumer names); `bkit tests plan-check --existence=refuse --ledger-rows` = 0 problems / 0 existence findings; Prettier & Vale 0 errors; `ledger-integrity.test.ts` 31/31 passed.
- **Open Questions (both carry defaults for Gate 1 confirmation):** `Q1` Option A (open briefed `SKILL.md` + linked topic `.md` when `SKILL.md` is an index; never execute scripts) and `Q2` Option C (close `build-installs-skills-that-no-code-writing-agent-is-told-to-open` in Task 5 after verification). Ready for `/bkit-build #1127`.

## Issue comment — posted 2026-12-03T23:05:52.000Z

## Owner answers to the plan's open questions (2026-12-04)

The owner confirmed both open questions in the plan `docs/plans/202612/1127-build-agents-read-plan.md` (on `dev` at `f82062aac`):

- **Q1 — Linked reference files: A.** The code-writing agent opens every `SKILL.md` its brief lists. It opens a linked `.md` file in the same skill folder only when `SKILL.md` is an index of topic files and one topic matches an open task in the brief. It never runs a script bundled with a skill. Each file read is logged with `SKILL — read:`.
- **Q2 — When to close the failure row: C.** `build-installs-skills-that-no-code-writing-agent-is-told-to-open` in `docs/failures.jsonl` is closed in the last build task, after the code, the catalogs and the rendered host copies pass verification.

**The five open questions in this issue's body are settled by the plan:**

<!-- prettier-ignore -->
| Body question | Where the plan settles it |
| --- | --- |
| 1. Does a skill improve the code? | Deferred: `1127-measure-skill-read-code-quality-impact`. The given-and-read log per group is the first data. |
| 2. Where the per-group list lives | A `## Skills by Group` section in `build-install-skills.md`, which `bkit context brief` turns into `### Skills to read` in each group's brief. |
| 3. How ship sees an earlier install | It scans earlier `docs/plans/*/logs/*/build-install-skills.md` files. `skills-lock.json` history was rejected: ship removes temporary skills on the PR before the squash-merge, so they leave no trace on `dev`, and shallow clones have no history. |
| 4. `SKILL.md` only, or reference files too | Q1 above. |
| 5. Debug agents | Out of scope; deferred as `1127-debug-workflow-skill-path-handoff`. Debug has no skill-install step and no task-group briefs. |

**Order of work:** build this after [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143) lands. The designs don't conflict, but both edit the three build code-writing prompts and `.bkit/core/workflows/bkit-build.md`, and #1143 syncs new rule text into those prompts.

## Issue comment — posted 2026-12-16T09:42:21.000Z

Owner confirmed Gate 1 on 2026-12-16 (Q1:A, Q2:C; all 3 `👤 ✅ Human Confirmation` boxes ticked on `dev`). Ready for `/bkit-build #1127`.

## Issue comment — posted 2026-12-22T02:35:42.000Z

**Answered: Q41 A · Accept the plan only. By owner in the worker chat, 22 December 2026 at 02:43 UTC.**

## Q41 · Reply in the linked Codex chat

**Recommend A · Steps 2 and 3.** The earlier owner confirmations cover the choices. The enabled plan-review step still requires a direct answer. The intended outcome is to read and record matched skills and recommend which ones to keep before pruning. The owner retains the promotion decision. Approval covers that plan alone, with no change to word limits.

### Scope and options

[#1127 — Build agents read matched skills by path; ship flags keepers](https://github.com/cbartens/bkit/issues/1127)

The [plan check](https://github.com/cbartens/bkit/issues/1127#issuecomment-7911446295) passed at `c0403a548`. Step 4 still reports `reviewed: false` and `build.plan` has `ask: true`. The managed-run table reserves this enabled review for you. The prior decisions on linked topic files and closing the failure row remain unchanged. No code has been written.

[#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143)

The prerequisite guard changes landed at `09736d04d`, an ancestor of local dev. The separate OpenCode advisory still awaits Q21. The skills change must preserve the guard wording.

**Q41 — Plan review:** Accept the plan to have build agents read and log matched skill files and have ship recommend which pruned skills to keep? The narrative says “⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds”. The success criteria, five tasks and 14 tests are present, and all three confirmations are recorded.

- A) Accept — the item is recorded as accepted and the build moves on
- B) Stop — the run stops and hands over; the next run resumes here

Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked

Default if unanswered: the run waits for you; taken as A when nobody can be asked

A accepts the Step 4 plan only. It does not approve changing any protected word limit. The build waits for your direct reply. A future workflow improvement could recognize a prior confirmed plan when conversion changes only references or formatting and an independent check confirms the same scope.

In [build 1127 · Read matched skills by path](codex://threads/01a29879-e1b1-73c0-9002-f52b18686e13), reply to worker Q1 with either

```text
A
```

or

```text
B
```

GitHub replies do not constitute approval.

<!-- manage-1094:question-41 -->

## Issue comment — posted 2026-12-22T04:10:47.000Z

**Completed · Q55 A · 22 December 2026 at 06:36 UTC.** The local workflow ceiling was updated as requested. The manager verified the exact change and the passing check at 06:37 UTC. Rules stayed at 5,591, prompts at 86,042 and workflows now total 58,541. No further owner action.

[#1127 — Build agents read matched skills by path; ship flags keepers](https://github.com/cbartens/bkit/issues/1127)

### Q55 — Allow the 29 new workflow words?

The checked workflow total is 58,541 against 58,512. Ship Step 7 adds 24 words to recommend skills before pruning, retain the evidence and refresh the summary. Build adds five for the group mapping. Unrelated Step 6 wording is restored. All six counted edits are staged. Rules and prompts stay at 5,591 and 86,042 respectively.

**A — Update the workflow ceiling to 58,541.** Recommended under Decision order step 1. The new wording implements the agreed behavior. The project’s ceiling script requires the owner to type the confirmation in a terminal. The earlier permission to change a ceiling when required does not substitute for that terminal step. This changes only the local ceiling record. The worker handles checking and committing it with the text.

**B — Hold the change.** Stop before the ceiling update. The build cannot complete with these staged words while the ceiling remains 58,512.

Use a terminal in the local issue worktree. The exact command with the private checkout path is in the manager chat. From that worktree:

```bash
direnv exec . pnpm bkit:text:ceiling update --reason "#1127 maps skills to build groups and reports ship recommendations before pruning"
```

Only when the workflow preview is 58,512 → 58,541 and the other totals stay unchanged, type

```text
UPDATE
```

To hold instead, reply in the manager chat

```text
Q55 B
```

No automatic increase, extra attempt or change to other limits. If the preview differs, leave it unchanged for recheck.

## Issue comment — posted 2026-12-22T08:37:59.000Z

**Answered: Q57 A — Completed the interactive workflow ceiling update to 58,564 words, by owner, 22 December 2026 at 22:44 UTC.**

[#1127 — Build agents read matched skills by path; ship flags keepers](https://github.com/cbartens/bkit/issues/1127)

### Q57 — Approve 23 additional words in Ship Step 7?

[Q55](https://github.com/cbartens/bkit/issues/1127#issuecomment-7936672064) established the 58,541-word baseline at `b4b62453c`. Verification then found that a failed or skipped skill evaluation could be followed by instructions to report recommendations. The new wording reports only current results after success, warns on failure or a skipped evaluation and continues after a summary warning.

**A — Update workflows to 58,564. Recommended under Decision order step 1.** The authoring pass cut the initial 54 additional words to 23. The final version uses the required two-branch `Route` ending in `Else`. It replaces the earlier preview. The tests require explicit failure and skip handling. Only Ship Step 7 is staged. All 246 targeted tests passed after the final wording change. The rules and prompt limits stay at 5,591 and 86,042. The workflow checks Group 2 before Group 3 can edit the four prompts and Build wording. The project requires a separate terminal confirmation for an increase. It grants no extra attempts or review waiver.

In this issue's worktree, run the command below. The manager chat includes the full checkout path.

```bash
direnv exec . pnpm bkit:text:ceiling update --reason "#1127 report current skill recommendations only on success and continue after warnings"
```

Type `UPDATE` only for workflows 58,541 → 58,564 with all other limits unchanged. If the preview differs, leave it unchanged.

**B — Hold here.** Reply `Q57 B` in the manager chat to hold this build. Without confirmation the workflow remains paused.

## Issue comment — posted 2026-12-23T01:39:53.000Z

**Answered: A — Fix now within Q77 and preserve Q57, by owner, 23 December 2026 at 01:50 UTC.**

[#1127 — Build agents read matched skills by path; ship flags keepers](https://github.com/cbartens/bkit/issues/1127)

### Q77 — Restore the omitted gate-log instruction and verify it once?

The changed-files check in Group 2 ended at the one-hour limit with no final verdict. One failure is clear. Commit `b4b62453c` shortened the repair prompt and omitted the explicit instruction to read a supplied holistic gate log and count each failure as one gap. The existing test catches that omission. Other failures involve process identity, file descriptors and incomplete timeout evidence. Their causes remain open.

The [prior repair decision](https://github.com/cbartens/bkit/issues/1127#issuecomment-7942842663) included this prompt in Task 11. The plan lists no sensitive changes. The prompt controls which build failures agents must fix, so the Sensitive files rule needs your approval for this exact restoration.

**A — Restore this instruction and run the bounded checks. Recommended under Decision order step 1.** Keep the current test and all skill guidance. One manager repair episode of two, with these limits.

- Restore the supplied holistic gate log read and one gap per failure at `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:90`. Keep verify-report gaps, task reads and existing gate behavior. Apply the authoring checks, keep the wording short and preserve all ceilings, including 86,042 prompt words and Q57.
- Align the matching local entry in `.bkit/instructions.md`. Check the catalog in `.bkit/core/.bkit/prompts.md` and its mirror `.bkit/prompts.md`. Change those entries only if needed to match. Use the branch generator once for this prompt’s copies under `.agents/plugins/bkit/agents`, `.claude/agents`, `.cursor/agents`, `.opencode/agents`, `.codex/agents` and their matching `.bkit/version` hashes. Preserve staged Ship changes.
- Verify the unchanged `local-gate-audit.test.ts` assertion, authoring, staged word counts, instructions and rendered copies. Record the directed repair and return once to the original changed-files check with normal host approval, slot, time and evidence requirements. Preserve the existing failure report. Stop on any unexpected change, approval refusal, failed check or inconclusive result.
- No assertion, runner, timeout, permission, credential, other protected file or unrelated change. No new allowance, gate waiver, Task 11 completion or push.

**B — Hold.** Keep the local work and failure evidence. This is the default without a reply.

Reply directly in [the build chat](codex://threads/01a29879-e1b1-73c0-9002-f52b18686e13).

```text
Q77 A — Fix now. Approve only the gate-log restoration, matching generated outputs and bounded verification described in Q77. Preserve Q57 and stop on any discrepancy. Coordinate the repair with the manager before editing.
```

```text
Q77 B — Hold.
```

## Issue comment — posted 2026-12-23T04:20:40.000Z

**Answered: A — Verify the worktree and continue Q77 with existing outputs, by owner, 23 December 2026 at 05:37 UTC.**

[#1127 — Build agents read matched skills by path; ship flags keepers](https://github.com/cbartens/bkit/issues/1127)

### Q81 — Use the five already generated copies after checking the actual feature worktree?

[Q77](https://github.com/cbartens/bkit/issues/1127#issuecomment-7975236127) required a stop on any discrepancy. The approved render completed with exit 0, five copies and zero conflicts. A subsequent read-only check stopped because the isolated copy had no Git metadata. The actual feature worktree has its own Git metadata. The generator records that check separately in `install.ts:198–215` and `upgrade.ts:1065–1079`.

I verified the single changed sentence in all five copies. All four recorded hashes match their files. The 32-word sentence restores the gate-log instruction. Instructions and staged word counts passed. The two Q57 changes are intact. No generated files have been copied back. No test, directed repair record or commit followed.

**A — Check the real worktree and use the existing outputs only. Recommended under Decision order step 3.** Verify the checkout and original output hashes, then copy only the five prompt files and four existing hash entries scoped in Q77. Keep the original log and complete the remaining Q77 checks, first directed repair record and single return to the changed-file gate. Stop on any further mismatch or failure. No repeat render, wider edits, extra allowance, skip or push.

**B — Hold.** Keep the source, local instruction and generated files separate. This is the default without a reply.

The scope of the protected edit is unchanged. Reply in the manager chat about resuming after the stop.

```text
Q81 A
```

```text
Q81 B
```

## Issue comment — posted 2026-12-24T10:26:08.000Z

> **Answered 24 December 2026 by the owner in the manager chat: "q99 - A, q100 - A, ok to raise limit, q101 - A, q102 - A".** Relayed to the #1127 build.

## Q99–Q102 · #1127 — Build agents read matched skills by path; ship flags keepers

**Background.** The managed run on [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) resumed this build on 24 December, at Group 2 (Tasks 6–10, none ticked). The manager then checked the plan against your decisions, the Project Goals and the threat model. A build checks only whether later code broke the plan, not whether the plan itself is right. The check found four mismatches. The build is repairing its rebase onto `dev` now and stops before the Group 2 gate. Each decision below is independent.

**Why only you can decide.** Every item changes the plan's tasks or approves a protected edit (`Plan revisions`, `Sensitive files`), and Q101 departs from a rule.

### Q99 — Approve Task 11's protected prompt edits now?
Task 11 edits `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` (shared skill instructions and the `SKILL — read:` output example) and Gate 6 in `.bkit/core/workflows/bkit-build.md` (the split Gate 6). The plan says `Sensitive-file changes: None`. Your Q77 answer said this prompt "controls which build failures agents must fix" and approved only the gate-log restoration.
- **A — Approve Task 11's edits to those two files, exactly as Task 11 describes them, as a `Sensitive-file changes` entry (recommended).** Group 3 then runs without a stop. Deciding step: `Decision order` step 1. Goal: `Runs finish unattended`.
- **B — Ask again when Group 3 reaches Task 11,** with the actual diff.

### Q100 — Word ceiling for Task 11's new prompt and workflow text
Tasks 3 and 4 had to stay ceiling-neutral. Task 11 adds text but has no ceiling line. Your Q77 answer said to "preserve all ceilings, including 86,042 prompt words". The run prompt says never to trim equal filler just to stay word-neutral.
- **A — Add to Task 11's DONE WHEN: "`pnpm bkit:text:ceiling check` exits 0; genuine new wording is raised only through your own `update` command at review" (recommended).** Deciding step: `Decision order` step 2 (your standing practice that new features may raise the limit). Q77 concerned the gate repair.
- **B — Task 11 must stay at 86,042 prompt words and 58,564 workflow words,** trimming other text to fit.

### Q101 — Task 7 reads old log layouts, which the `bkit migrations` rule forbids
Task 7 and `priorBuildInstalls` read historical install logs in several old shapes (prose, tables, bare lines, folders with or without a slash). `.agents/rules.md` § Repo Authoring says "Engine code reads only the current file shape, with no fallback to an old name or layout." The plan cites that rule to defer back-filling the 83 old logs, yet keeps the fallback in code. Your earlier confirmation of the edge case was not told about the conflict.
- **A — Task 7 reads only the pinned current shape (recommended).** The 83 old logs then count only if migrated: the manager files the migration proposal (it rewrites 83 files) for your separate yes. Recommendations lose that older evidence until then. Deciding step: `Decision order` step 1 (rule).
- **B — Keep the fallback as an explicit exception,** recorded as an owner decision row ("priorBuildInstalls reads historical layouts").

### Q102 — Task 7's linked-path pattern accepts `..`
The pattern ``\.agents\/skills\/([^/`]+)\/(?:SKILL\.md|[^`]+\.md)`` accepts `x/../../foo.md`, so a skill's own text could make bkit log a read of skill `x` and then recommend keeping it. Skill text is untrusted input, so under the threat model the finding keeps its severity. `parseGroupSkills` already rejects `..`; this second parser does not.
- **A — Task 7 rejects `..` segments and any path outside `.agents/skills/<skill>/`, with one test row (recommended).** Deciding step: `Decision order` step 1 (correctness and security).
- **B — Leave it.**

**Meanwhile:** the build repairs its rebase and stops before Group 2. Other builds continue.

```text
Q99 A, Q100 A, Q101 A, Q102 A
```

## Issue comment — posted 2026-12-24T10:38:25.000Z

> **Answered 24 December 2026 by the owner in the manager chat: "q105 - A".** Relayed to the #1127 build: one fresh render replaces the Q81 copy.

## Q105 · #1127 — Build agents read matched skills by path; ship flags keepers

**Background.** Your Q81 A (23 December) said to copy the five rendered `bkit-build-plan-gaps-remediate` copies and their four hashes from the 23 December render into the worktree once, and not to render again. On 24 December the build resumed, and its workflow rebased the branch onto current `dev`. Since then:

- **The Codex copy no longer matches.** The rendered `.codex/agents/bkit-build-plan-gaps-remediate.toml` pins `model = "gpt-6.1-sol"`, while `dev` now has `gpt-6.2-sol` (`f483e8207`, "upgrade Sol to 6.2"). Copying it would quietly undo `dev`'s Sol upgrade for that agent. Its hash is wrong for the same reason. The other four copies differ only by the one sentence you approved, and the Q57 checks all pass.
- **There is drift a copy cannot fix.** `bkit check` reports 17 more out-of-date `.bkit/version` entries that are not Q77 outputs. Five come from the patch's `.bkit/version` part, which could not apply after the rebase. Twelve come from earlier groups' copies of `bkit-build.md`, `bkit-build-plan-tasks`, `bkit-build-plan-tests` and `bkit-build-install-skills` meeting `dev`'s model-tier changes.

The worker stopped and copied nothing. The build is holding before its Group 2 gate anyway (Q99–Q102).

**Why only you can decide.** Either way departs from your Q81 answer.

- **A — One fresh render on the rebased branch (recommended).** The worker runs `pnpm tsx .bkit/core/engine/cli.ts upgrade` once in the worktree, in place of the Q77 copy. It then checks that `bkit check` reports no drift, and that the five remediate copies differ from the 23 December render only by the model line. This settles all six drift writes. Deciding step: `Decision order` step 1 (copying would leave a wrong model pin). Goals: `Engine over agents` and `One home per fact`, because the renderer is the one source for these copies.
- **B — Copy the four `.md` files as Q81 says, and render only the Codex `.toml`.** The 17 other entries stay drifted until a later render.
- **C — Hold.**

```text
Q105 A
```

## Issue comment — posted 2026-12-24T12:32:24.000Z

## Plan revision for Q99–Q102

This updates the plan for [#1127 — Build agents read matched skills by path; ship flags keepers](https://github.com/cbartens/bkit/issues/1127), following the owner's answers to [Q99–Q102](https://github.com/cbartens/bkit/issues/1127#issuecomment-8029701435), which the manager relayed on 24 December 2026. The plan is edited in place in `docs/plans/202612/1127-build-agents-read-plan.md` and committed on the feature branch as `1d7130580`. `bkit tests plan-check` reports 0 problems.

### Changed

- **Sensitive-file changes (Q99 A).** This section used to say `None`. It now lists Task 11's edits to `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` (the shared skill instructions and the `SKILL — read:` output example) and to Gate 6 in `.bkit/core/workflows/bkit-build.md` (the split into separate installation and group-mapping checks). Both are approved exactly as Task 11 describes them. Task 11's two `UPDATE` lines now point to that entry.
- **Task 11 DONE WHEN (Q100 A).** Added: `pnpm bkit:text:ceiling check` exits 0. Genuine new wording raises the limit only through the owner's own `update` command at review, and no other text is trimmed to fit.
- **Task 7 (Q101 A and Q102 A).** It is retitled "Read only the current install shape and safe linked skill paths".
  - `priorBuildInstalls` now reads only the pinned bullet `` - `.agents/skills/{skill}/` — `{owner/repo}@{skill}` ``. The fallbacks for older layouts are removed: prose, tables, bare package lines, column-0 slug bullets, and folders without the trailing slash.
  - `readSkillsInBuild` now ignores a path that has a `..` segment or lies outside `.agents/skills/<skill>/`, the same check `parseGroupSkills` already makes.
  - The tests Task 7 must make pass first:
    - The test `retains dotted skill rows and recognizes historical folders and linked Markdown reads` becomes `retains dotted skill rows from current install bullets and linked Markdown reads`.
    - Task 7 takes over Task 2's test `recommends permanent when an earlier feature build-install-skills.md installed the skill` and rewrites it to the pinned shape, so older layouts now give `don't promote`.
    - New test: `ignores linked skill reads with dot-dot segments or paths outside the skill folder`.
- **Task 9 (follows from Q101).** Its earlier-build test fixtures used a slug-bullet layout, which the code will no longer read. The test is renamed to `reports both prior build identifiers from current install bullets and current log filenames on resume`, and its fixtures now use the pinned bullet.
- **Edge Cases.** The row that covered older-layout installs is replaced by three rows:
  - the pinned shape is matched;
  - older layouts are not counted until a separate migration rewrites them;
  - dot-dot and out-of-folder read paths are ignored.
- **Derived Test Matrix.** The earlier-build row now belongs to Task 7 and describes the pinned shape. The Task 7 and Task 9 rows are renamed, and one row is added for the dot-dot test.
- **Architecture & Component Changes.** The `priorBuildInstalls` and `readSkillsInBuild` descriptions now match the changes above.
- **Out of Scope.** The back-fill row now says the 83 archived logs count as earlier installs only once a migration rewrites them. That migration needs its own owner approval, and the manager files the proposal separately. It is not part of this build.

### Renumbered

None.

### Dropped

- The older-layout matching in `priorBuildInstalls` (prose, tables, bare package lines, column-0 slug bullets, slash-less folders) and the test assertions that those layouts count. Reason: Q101 A. `.agents/rules.md` § Repo Authoring `bkit migrations` says engine code reads only the current file shape.

Please review this revision. The build continues from its Group 2 gate.

## Issue comment — posted 2026-12-24T15:30:19.000Z

**Answered: B (Fix now: you ran the ceiling update first), by owner, 25 Dec 2026 about 00:32 UTC.**

## Q127 · #1127 — Build agents read matched skills by path; ship flags keepers

**Background.** The `/bkit-build` run on [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) is at Group 3, Task 11 (candidate `bf1547d21`). Task 11 is built and its tests pass: 881 tests across 5 files, the shared-wording check is clean, and `bkit check` shows 0 writes. The only open item is the word limit. Task 11's new instructions push the shipped text over it:
- prompts: +65 words (86,107 against 86,042), from the four build prompts;
- workflows: +13 words (58,577 against 58,564), from the Gate 6 split in `bkit-build.md`.

Nothing was trimmed, as the plan and your Q100 A say ("ok to raise limit").

**Why only you can decide.** Only you raise the word limit.

**Options**
- **A — Accept the gap and move on.** The limit check keeps failing, so the holistic gate and pre-push fail on it later.
- **B — You run the limit update in the build's worktree, then one more fix round re-checks Task 11 (recommended).** This is the route the plan describes. Deciding step: `Decision order` step 2, your Q100 A.
- **C — Stop the run.**

For B, run this, then answer here:
```bash
cd /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read && pnpm bkit:text:ceiling update --reason "1127: build writers read matched skills by path; Gate 6 checks install and group mapping separately"
```
It rewrites `scripts/gate/bkit-text-ceiling.json` in that worktree to the current counts. The build then runs its fix round and the Group 3 gate.

```text
Q127 B (ceiling updated)
```

## Issue comment — posted 2026-12-25T05:46:50.000Z

**Answered: Q140 B (Fix now), by owner, 25 Dec 2026 about 07:48 UTC.**

## Q140 — #1127 Build agents read matched skills by path; ship flags keepers

**Background.** #1127 passed its whole-feature check (11 of 11 tasks, gate PASS, ceiling ok) and is at its first code-review pause: `docs/plans/202612/logs/1127-build-agents-read/build-decision-1-4.md`, point `build.challenge`, candidate `a21faa0f4`. Both reviewers found nothing critical. The engine added Tasks 12-18, all MEDIUM, and deferred 3 LOWs. Only Task 13 needs you, because it conflicts with a plan row you confirmed.

**The problem.** The three code-writing agents skip any skill their log already records as read (`.bkit/core/prompts/bkit-build-plan-tasks.md:94`). A re-run after a turn-limit handover, a retry after a red-test report, or a later fix round starts a fresh agent with no memory. So that agent writes code without ever opening the skill, while the log and `build-summary.md` still say it was read. The plan's Edge Cases table asks for this skip, to save tokens.

**Options** (the pause's letters):
- **A) Accept:** keep the skip. Fresh agents keep skipping skills an earlier agent read, which saves tokens.
- **B) Fix now:** each fresh agent re-reads its briefed skills and logs each read once per invocation. The Edge Cases row, the shared `build-skill-reads` wording in `.bkit/instructions.md` and the three writer prompts change to match.
- **C) Stop.**

**My recommendation: B.** `Decision order` step 1: with A, the log records a read that never happened for the agent that wrote the code, which is incorrect. The skill guidance is also missing exactly where code is rewritten (goal `Quality code out`, ahead of `Fewer tokens`). The extra cost is one skill read per fresh agent.

**What it unblocks.** #1127's review fix group (Tasks 12-18). Those fixes add words again: Task 17 alone restores about 6 words ("Never accept an unverified personal repo"), and B adds more. So expect one more `bkit:text:ceiling update` from you once the fix group's code is in. I'll send the exact command and counts then.

## Issue comment — posted 2026-12-25T07:51:54.000Z

### Plan revisions (owner Q140 B, 2026-12-25)

The plan `docs/plans/202612/1127-build-agents-read-plan.md` is revised in place in commit `f4a1037db` on `feat/1127-build-agents-read`. A code-writing agent that starts fresh (after a turn-limit handover, a retry after a red-test report, or a later fix round) now re-reads its briefed skills before it edits, instead of skipping skills an earlier agent logged.

**Changed:**
- **Edge Cases**, the row for a code-writing step that re-runs: each fresh agent re-reads its briefed paths before editing and logs one `SKILL — read:` line per path each time it runs. `build-summary.md` still lists each path once per group.
- **Derived Test Matrix**, the Task 3 row: the writer prompts read `### Skills to read` once per run, even when an earlier run logged the path. The Task 13 row (`build writers re-read briefed skills in each fresh invocation`) is unchanged.
- **Architecture**, the three writer prompts (`bkit-build-plan-tests.md`, `bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md`): the same rule. In Holistic mode, the remediation prompt also re-reads paths that earlier fix rounds logged.
- **Sensitive-file changes**: a new entry for `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, covering Task 13's change, approved by the owner (Q140 B).
- **Task 13** (challenge round 1, finding C1-2): its DONE WHEN is rewritten to this direction. Its TEST FIRST, title, group and meta line are kept, and it stays `Fixable: false` and open.

No tasks were renumbered.

### Dropped

- The rule that a code-writing agent skips any skill its log already records as read. It was dropped because a fresh agent then wrote code without ever opening the skill, while the log said it had been read.

Please review the revision. It will be built in the challenge fix group, Group 4, with Tasks 12-18.

## Issue comment — posted 2026-12-25T11:51:59.000Z

**Done: the owner ran the update, 25 Dec 2026 about 11:58 UTC. The check prints `ok — prompts 86150`.**

**Owner action — [#1127 — Build agents read matched skills by path; ship flags keepers](https://github.com/cbartens/bkit/issues/1127): raise the prompts word limit by 43 words**

Your Q140 B (each fresh code agent re-reads its skills) added genuine new wording to three writer prompts. I re-ran the check in #1127's worktree at `49eb348b4`; the text is committed, so the count is final for this group:

- prompts: 86,150 words, against a limit of 86,107, so 43 over;
- `bkit-build-plan-gaps-remediate.md` +15, `bkit-build-plan-tasks.md` +14, `bkit-build-plan-tests.md` +14.

Rules and workflows are within their limits. No trims are proposed, per your decision `never-recommend-word-neutral-filler-trimming`.

Run this in a terminal app and type the confirmation. It raises the prompts limit in #1127's worktree to 86,150, so the Group 4 gate can pass:

```bash
cd /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read && pnpm bkit:text:ceiling update --reason "1127 Q140 B: build writers re-read briefed skills in each fresh invocation"
```

**What it holds up:** #1127's Group 4 gate. Without it, the gate fails on `agent-text-ceiling.test.ts` and goes to a pause.

**Expect one more** small raise after Group 5: Task 17 restores about 6 words to the installer prompt, and Task 18 adds wording to `bkit-build-plan-gaps-remediate.md`.

## Issue comment — posted 2026-12-25T14:24:00.000Z

**Q146-Q148 — [#1127 — Build agents read matched skills by path; ship flags keepers](https://github.com/cbartens/bkit/issues/1127): Group 5 verify pause (decision 5)**

Group 5 holds two review fixes from the first challenge round. Task 17 restores the dropped rule "Never accept an unverified personal repo" in the skill-installer prompt. Task 18 stops the final fix pass across all groups (Holistic mode) from reading raw, unchecked skill paths. Verify found three items only you can settle. The pause file's letters are kept below.

**Q146 (pause Q1) — word limit.** Tasks 17 and 18 add genuine wording. Prompts: 86,200 words, against a limit of 86,150, so 50 over (`bkit-build-plan-gaps-remediate.md` +19, `bkit-build-install-skills.md` +15, `bkit-build-plan-tasks.md` +8, `bkit-build-plan-tests.md` +8).
- A) Accept: the gates keep failing on the word limit.
- **B) Fix now:** you run the update, then one more fix round re-checks Task 17.
- C) Stop.

**I recommend B** (decision `never-recommend-word-neutral-filler-trimming`; `Decision order` step 2). **Don't run the update yet.** Q148 B adds wording to `bkit-build.md`, so I'll send one command for both counts after that fix round.

**Q147 (pause Q2) — Task 18's edit to `bkit-build-plan-gaps-remediate.md`.** Task 18's DONE WHEN requires that Holistic remediation reads only skill paths the engine has checked (the gap's group brief `### Skills to read`), never a raw `Skills by Group` entry. Without that, a `bkit-*`, path-traversal or non-skill entry in `build-install-skills.md` reaches the fix agent. The code step made that prompt change, but the plan's `Sensitive-file changes` list covers only Tasks 11 and 13 for this file. My miss: when the challenge round added Task 18, I should have put its protected edits to you then.
- A) Accept: the edit stays unapproved.
- **B) Fix now:** you approve this exact change, it's added to `Sensitive-file changes`, and a fix round re-checks it.
- C) Stop.

**I recommend B.** It's the fix the MEDIUM finding asked for, and it closes an input-checking gap (`Decision order` step 1; goal `Quality code out`).

**Q148 (pause Q3) — the matching line in `bkit-build.md`.** Step 10 sub-step 9's `Read:` line (`.bkit/core/workflows/bkit-build.md:1065`) still hands the Holistic fix agent `build-install-skills.md` and no group briefs. With Q147's edit alone, the prompt points at a brief the agent never receives. Task 18's DONE WHEN already foresees this fix: it takes over the Task 4 test `bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md`.
- A) Accept: the inputs stay as they are, which is inconsistent with Q147.
- **B) Fix now:** you approve this exact `Read:` line change; one fix round makes it, with the Task 4 test taken over.
- C) Stop.

**I recommend B.** Q147 and Q148 only work together. B on both is the complete end state (`Completeness over shortcuts`).

**Already settled (information):** pause Q4, a stale decision row `1127-build-skills-read-by-path-via-brief` (`docs/decisions.jsonl:801`), was taken as A Accept by its recommendation. No build agent may write decision rows, so the decisions updater corrects it at wave end.

**What it holds up:** #1127's Group 5 and 6 and its landing.

```text
Q146 B, Q147 B, Q148 B
```

## Plan — docs/plans/202612/1127-build-agents-read-plan.md — last committed 2026-12-25T12:12:03.000Z

<!-- bkit:anchor
baseSha: f0bd90fd3cf59eb172d61a6f4f5eb94120ca47bc
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS
<!-- verdict:end -->

# Build Skill Read Handoff and Ship Promotion Recommendations Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

Every `/bkit-build` run invokes `@bkit-build-install-skills` in Step 6 (unless `[skills=false]` is set) to discover and install up to 10 feature-specific skills into `.agents/skills/`. Today nothing hands those skills to the agents that write tests or code: `bkit context brief` copies no skill paths into `build-brief-{group}-{n}.md` or `build-brief-tests-{group}-{n}.md`, and none of `@bkit-build-plan-tests`, `@bkit-build-plan-tasks` or `@bkit-build-plan-gaps-remediate` opens a `SKILL.md` file (permanent skills included). At `/bkit-ship` Step 7, `bkit skills prune` then deletes every unlisted non-`bkit-*` skill before the PR squash-merges onto `dev`, leaving no promotion guidance when the same skill keeps being re-downloaded across builds (observed in a consumer where two skills were each installed and pruned across two separate builds before manual promotion, and in this repository where 14 of 80 `build-install-skills.md` logs installed skills that no build agent was told to open).

The owner's 2026-11-30 decision keeps per-build skill installation and ship's prune, hands per-group `.agents/skills/<skill>/SKILL.md` file paths from Step 6 through `bkit context brief` so code-writing agents read them by file path across all five hosts (`External skills` stays in every prompt, `Skills` stays out of subagent prompts, and no `tools:` list changes), and adds pre-prune promotion recommendations in `/bkit-ship` Step 7 while leaving `.agents/skills.md` § Project Skills owner-managed below `bkit:end`.

**Related Issues:**

- #1127 — Make build agents use installed skills, or drop the step (open) — https://github.com/cbartens/bkit/issues/1127
- #1113 — Rules: fix the wording and re-cut which prompts carry each rule (closed) — https://github.com/cbartens/bkit/issues/1113
- #953 — Evaluate SkillSpector for skill installation and updates (open) — https://github.com/cbartens/bkit/issues/953
- #1100 — Area: Agent prompts, context and skills (open) — https://github.com/cbartens/bkit/issues/1100

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

### Success Criteria

- A build log shows, for each task group, which `SKILL.md` paths the brief gave and which ones the agent read, on each supported host.
- A ship summary lists every pruned skill with a promote or don't-promote recommendation and its reason.
- A skill that an earlier build already installed is recommended for keeping.
- The row `build-installs-skills-that-no-code-writing-agent-is-told-to-open` in `docs/failures.jsonl` is closed.

### Process Sketch

- **WHEN** `/bkit-build` Step 6 runs `@bkit-build-install-skills` on a plan **→ THEN** `build-install-skills.md` records `## Skills by Group` mapping each task group to the existing `.agents/skills/<skill>/SKILL.md` paths (newly installed or permanent) that match that group's tasks, or `None`.
- **WHEN** `bkit context brief` writes `build-brief-{group}-{n}.md` or `build-brief-tests-{group}-{n}.md` **→ THEN** it includes `### Skills to read` under `## Where it fits` (outside `workBytes`) with that group's validated `.agents/skills/<skill>/SKILL.md` paths (or `None.` when the group mapped to `None`), and each code-writing agent (`@bkit-build-plan-tests`, `@bkit-build-plan-tasks`, and `@bkit-build-plan-gaps-remediate` across group and `Holistic` modes) reads those files and appends ``SKILL — read: `{path}` `` to its log before `build-summary.md` aggregates given vs read paths.
- **IF** `[skills=false]` skipped Step 6, a later challenge/takeover group is absent from `## Skills by Group`, or `## Skills by Group` cites a missing path, path traversal or `bkit-*` workflow skill **→ THEN** invalid entries are dropped and an unmapped run omits `### Skills to read` without failing the brief.
- **WHEN** `/bkit-ship` Step 7 runs `bkit skills recommend` before `bkit skills prune` and refreshes `ship-summary.md` **→ THEN** every unlisted non-`bkit-*` skill is evaluated before removal, marked `recommend permanent` when an earlier feature's `build-install-skills.md` installed it or a code-writing agent in this build logged `SKILL — read:` for it (else `don't promote`), preserved across Step 3–10 resumes, and listed with its prune status and reason in `ship-summary.md` while `.agents/skills.md` § Project Skills stays untouched.
- **IF** `.agents/skills.md` is missing, `skills recommend` or the Step 7 summary refresh exits non-zero, or `npx skills remove` fails for a candidate **→ THEN** Step 7 warns and continues without blocking the ship (`467-ship-skill-prune-warns`), and records any failed candidate alongside removed ones in `ship-prune-skills.md` and `ship-summary.md`.

### Concrete Example

**Setup:** An owner runs `/bkit-build #42` on a two-group plan where Group 1 writes Vitest tests and Bats shell scripts and Group 2 updates Markdown docs only; `.agents/skills/vitest/SKILL.md` is already listed in `.agents/skills.md` § Project Skills, `.agents/skills/bats-testing-patterns/SKILL.md` is not yet installed, an earlier feature `19-shell-hooks` recorded `` - `bats-testing-patterns` — `wshobson/agents@Bats Testing Patterns` `` under `## Newly Installed` in `docs/plans/202611/logs/19-shell-hooks/build-install-skills.md`, and a second unlisted skill `unused-helper` was left in `.agents/skills/unused-helper/SKILL.md` without being mapped or read.

**Steps:**

1. `/bkit-build` Step 6 runs `@bkit-build-install-skills` → installs `bats-testing-patterns` and writes `## Newly Installed` (`` - `.agents/skills/bats-testing-patterns/` — `wshobson/agents@bats-testing-patterns` ``) and `## Skills by Group` in `docs/plans/202612/logs/42-feature/build-install-skills.md` with `` - Group 1: `.agents/skills/vitest/SKILL.md`, `.agents/skills/bats-testing-patterns/SKILL.md` `` and `- Group 2: None`.
2. Step 7 runs `bkit context brief` for Group 1 (`--next` and `--tests-only`) → writes `### Skills to read` listing both `SKILL.md` paths into `build-brief-1-1.md` and `build-brief-tests-1-1.md`; `@bkit-build-plan-tests` and `@bkit-build-plan-tasks` read both paths and append ``SKILL — read: `.agents/skills/vitest/SKILL.md` `` and ``SKILL — read: `.agents/skills/bats-testing-patterns/SKILL.md` `` to `build-plan-tests-1-log.md` and `build-plan-tasks-1-log.md`.
3. Step 7 runs `bkit context brief` for Group 2 → writes `### Skills to read` as `None.` in `build-brief-2-1.md`; Step 15 runs `bkit workflows summary --workflow=build` → `build-summary.md` § `Skills` records Group 1 given and read both paths and Group 2 given `none` and read `none`.
4. Owner runs `/bkit-ship #42` → Step 7 runs `bkit skills recommend` before `bkit skills prune`, narrates the recommendations, prunes `bats-testing-patterns` and `unused-helper` (keeping `vitest`), records `ship-prune-skills.md`, and refreshes `ship-summary.md`.

**Outcome:** `build-summary.md` and the per-group logs show exact given and read `SKILL.md` paths for Groups 1 and 2; `ship-summary.md` § `Pruned Skills` lists `bats-testing-patterns` as `recommend permanent` (citing earlier build `19-shell-hooks` and Group 1 agent reads) and `unused-helper` as `don't promote` (not installed in an earlier build and not read by any code-writing agent in this build); `.agents/skills.md` § Project Skills is untouched for the owner to decide.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Session prompt or issue contains `[skills=false]` (Step 6 skipped, no `build-install-skills.md`) | `bkit context brief` emits `skills: []`, omits `### Skills to read` from briefs, and `build-summary.md` omits `## Skills` when no skills were mapped or read |
| A task group has only docs or config work (`- Group 2: None` in `build-install-skills.md`) | `bkit context brief` emits `skills: []`, writes `### Skills to read` with `None.`, and `build-summary.md` shows `Group 2: given none; read none` |
| `## Skills by Group` names a missing `SKILL.md`, a `..` traversal path, a path outside `.agents/skills/<skill>/SKILL.md`, or a `bkit-*` workflow skill | `parseGroupSkills` drops the invalid path so no agent brief ever instructs reading outside `.agents/skills/<skill>/SKILL.md` or loading a `bkit-*` router skill |
| Challenge merge or takeover appends a new `TASK GROUP` after Step 6 | `bkit context brief` finds no group entry for that group number, emits `skills: []`, and writes `None.` under `### Skills to read` without error |
| A code-writing step re-runs on `HANDOVER`, `RED_REPORT` retry, or `Step 9` / `Step 10` gap remediation | Each fresh agent invocation re-reads its briefed paths before editing and appends one `SKILL — read:` line per path per invocation, even when an earlier invocation's log records it, and `build-summary.md` deduplicates read paths per group across `tests`, `tasks` and `gaps-remediate` logs (plus a `- Holistic: read ...` bullet when `Holistic` remediation logs record reads) |
| An unlisted skill was installed in an earlier build whose `## Newly Installed` uses the pinned bullet shape `` - `.agents/skills/{skill}/` — `{owner/repo}@{skill}` `` | `priorBuildInstalls` matches only column-0 bullets in that pinned shape, finding the earlier install even after `skills-lock.json` was pruned before merge |
| An earlier build's `## Newly Installed` uses an older layout (prose, tables, bare package lines, column-0 slug bullets, or a folder without its trailing slash) | `priorBuildInstalls` does not count it, because engine code reads only the current file shape (`bkit migrations`); such logs count once a separate owner-approved migration rewrites them |
| A `SKILL — read:` line names a path with a `..` segment or outside `.agents/skills/<skill>/` (for example `` `.agents/skills/x/../../foo.md` ``) | `readSkillsInBuild` ignores the line, so untrusted skill text cannot make bkit record a read of skill `x` and recommend keeping it |
| An unlisted skill was installed for the first time in this build and read by `@bkit-build-plan-tasks`, vs installed and read by no agent | The read skill is marked `recommend permanent` citing the group log that read it; the unread skill is marked `don't promote` |
| `/bkit-ship` resumes at Steps 3–10 after an earlier attempt already pruned unlisted skills into `ship-prune-skills.md` | Re-running `skills recommend --artifact` and `skills prune --artifact` preserves the existing `ship-prune-skills.md` rows instead of overwriting them with `None.`, so `ship-summary.md` retains the recommendations |
| `.agents/skills.md` is missing at ship Step 7, `npx skills remove` fails on one skill, or `skills recommend` / post-prune `workflows summary` exits non-zero | `skills recommend` and `skills prune` warn on stderr and exit 0 (`skipped: "no-registry"` when missing), `ship-summary.md` records `failed (still installed)` beside the recommendation when removal failed, and Step 7 narrates any warning and continues without blocking the ship |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit context brief` parses `## Skills by Group` from `build-install-skills.md`, renders `### Skills to read` outside `workBytes` in both code and `--tests-only` briefs, and emits `skills` | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 1 |
| `parseGroupSkills` drops missing `SKILL.md` files, `..` traversal paths, non-skill paths and `bkit-*` workflow skills while deduplicating valid `.agents/skills/<skill>/SKILL.md` paths | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 1 |
| `bkit context brief` writes `None.` under `### Skills to read` when a group maps to `None` or is added after Step 6, and omits the section when `build-install-skills.md` is absent | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 1 |
| `buildSummary` for `build` renders `## Skills` from `build-install-skills.md` and deduplicated `SKILL — read:` logs (including holistic reads), omits `## Skills` when `[skills=false]` left no skill artifacts, and leaves `design`, `plan` and `debug` summaries byte-unchanged | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 1 |
| `priorBuildInstalls` and `bkit skills recommend` mark an unlisted skill `recommend permanent` when an earlier `## Newly Installed` lists it in the pinned `` - `.agents/skills/{skill}/` — `{owner/repo}@{skill}` `` bullet, and `don't promote` for older layouts, indented sub-bullets and `@latest` prose | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 7 |
| `readSkillsInBuild` and `bkit skills recommend` mark an unlisted skill `recommend permanent` when a `build-plan-*-log.md` in this feature logged `SKILL — read:` for it, and `don't promote` when neither condition holds | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `bkit skills recommend --artifact` and `bkit skills prune --artifact` preserve existing `ship-prune-skills.md` rows when re-run on a ship resume after skills were already pruned | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `bkit skills recommend` and `bkit skills prune --artifact` handle missing `.agents/skills.md` (`skipped: "no-registry"`) and failed `npx skills remove` exits without losing pre-prune recommendations or touching `.agents/skills.md` | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `bkit skills prune --artifact` rewrites the recommendation artifact with `pruned` or `failed (still installed)` status while returning the unchanged `{ removed, kept, failed, skipped }` JSON shape | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `buildSummary` for `ship` renders `## Pruned Skills` from `ship-prune-skills.md` with each skill's prune status, recommendation and reason (or `None.` when nothing was pruned) | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 2 |
| `bkit-build-install-skills.md` specifies `## Skills by Group` and folder-first `## Newly Installed`, and all three build code-writing prompts (`bkit-build-plan-tests`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`) read `### Skills to read` (once per invocation, even when an earlier invocation logged the path) and log `SKILL — read:` while keeping `Skills` out of subagent prompts and `External skills` present | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 13 |
| Host prompt renderers (`applyEffortRemap` with `substituteWorkflow`, `applyT3`, `applyCodexAgent`, `applyOpencodeAgent`, `applyAntigravityPrompt`) preserve `## Skills by Group`, `Skills to read` and `SKILL — read:` across all five supported hosts | Unit | `.bkit/core/engine/render/hosts.test.ts` | 3 |
| `bkit-ship.md` Step 7 runs `bkit skills recommend` before `bkit skills prune`, warns and continues on non-zero exits, records `ship-prune-skills.md`, and refreshes `ship-summary.md` while keeping the canonical 12 `ship-*` step-key set intact | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 4 |
| `bkit-build.md` Gate 6 checks per-group skill mapping and Step 10 Holistic `@bkit-build-plan-gaps-remediate` `Read:` includes `build-install-skills.md` (if present) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| accepts mixed bare and quoted dotted group paths while rejecting traversal | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 6 |
| retains dotted skill rows from current install bullets and linked Markdown reads | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 7 |
| ignores linked skill reads with dot-dot segments or paths outside the skill folder | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 7 |
| returns structured recommendations without an artifact and skips a missing registry | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 8 |
| reports both prior build identifiers from current install bullets and current log filenames on resume | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 9 |
| Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 10 |
| reports current recommendations and reasons only on successful evaluation | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 10 |
| renders column-zero skill read examples and scoped read instructions for every build writer | Unit | `.bkit/core/engine/render/hosts.test.ts` | 11 |
| checks installation and group mapping separately at Gate 6 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 11 |
| counts a pinned install bullet whose skill id contains spaces as an earlier install | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 12 |
| build writers re-read briefed skills in each fresh invocation | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 13 |
| keeps skill paths from a titled group line and warns when Skills by Group has no parseable line | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 14 |
| marks a pruned skill without a recommendation row as not evaluated | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 15 |
| keeps pruned rows from a padded report on resume | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 16 |
| bkit-build-install-skills keeps the full third-party skill quality bar | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 17 |
| holistic remediation reads only engine-validated skill paths | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 18 |
| Take over renders column-zero skill read examples and scoped read instructions for every build writer from TASK 11 | Unit | `.bkit/core/engine/render/hosts.test.ts` | 19 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2026-12-16)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **New workflow CLI verb and flags (additive, non-breaking):**
  - `bkit skills recommend --fid=<fid> --month=<YYYYMM> [--artifact=<path>]` (`use: "workflow"`), plus updated `skills` noun summary covering both `recommend` and `prune`.
  - `bkit skills prune [--artifact=<path>]` (omitting `--artifact` preserves exact existing output and behaviour).
  - `bkit context brief` adds `skills: string[]` (`[]` when absent or empty, including early-return `--next` and `--tests-only` branches) to its emitted output object and updates its verb `summary` and `output` spec (updating the three existing output-shape assertions in `.bkit/core/engine/commands/workflow/context.test.ts` at `:1852`, `:1902` and `:2229`).
- **New artifact and section names:**
  - `docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md` (Step 7 artifact recording pre-prune recommendations and prune outcomes).
  - `## Skills by Group` in `build-install-skills.md`; `### Skills to read` in `build-brief-{group}-{n}.md` and `build-brief-tests-{group}-{n}.md`; ``SKILL — read: `{path}` `` in `build-plan-{tests,tasks,gaps-remediate}-*-log.md`; `## Skills` in `build-summary.md`; `## Pruned Skills` in `ship-summary.md`.
- **Breaking changes:** None. No `tools:` frontmatter changes on any host, `Skills` stays out of subagent prompts, and `.agents/skills.md` § Project Skills stays untouched.

**Sensitive-file changes:**

- `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: TASK 11's shared skill instructions and its `SKILL — read:` output example, exactly as TASK 11 describes them. Approved by the owner (Q99 A, 2026-12-24).
- `.bkit/core/workflows/bkit-build.md`: TASK 11's split of `### 🔒 Gate 6 — Install Skills` into separate installation and group-mapping checks, exactly as TASK 11 describes it. Approved by the owner (Q99 A, 2026-12-24).
- `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: TASK 13's change so each invocation re-reads its briefed skills, even when an earlier remediation round logged them, exactly as TASK 13 describes it. Approved by the owner (Q140 B, 2026-12-25).

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above. _(Confirmed by owner on 2026-12-16)_

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** Shipped features retain `docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` on `dev` through Step 8's bookkeeping commit → if an owner manually deletes historical `logs/` directories after shipping, prior-build skill detection only sees the retained logs (the current build's `SKILL — read:` signal still fires independently).
- **Assumption:** Measuring whether reading a skill improves code quality waits on real run data → the per-group given-and-read log added here provides the first dataset; if later analysis shows no code-quality gain relative to token cost, retiring Step 6 will be a separate owner decision.
- **Q1 — Linked reference files inside a skill folder:** When a briefed skill file serves as a table of contents that points to topic files in its own folder, should the code-writing agent open only the main skill file or also open the specific topic file that matches its current task? → Owner confirms at Gate 1, or the default applies.
  - A) Open every briefed main skill file first, and open a linked markdown file inside the same skill folder only when the main file indexes separate topic files and one topic directly matches an open task in the brief — keeps context lean across multi-file skills while still loading actual rules when the main file is an index
  - B) Open only the main skill file named in the brief and never open another file in that skill folder — bounds context strictly to one file per skill, even when a skill keeps its rules in sub-files
  - Recommended: A) Open every briefed main skill file first, and open a linked markdown file inside the same skill folder only when the main file indexes separate topic files and one topic directly matches an open task in the brief — some skills split guidance across dozens of files, so selective task-matched reads avoid context bloat without leaving index-style skills empty (applies to `.agents/skills/<skill>/SKILL.md` and relative `.md` files inside `.agents/skills/<skill>/`, each recorded with `SKILL — read:`, never executing bundled scripts)
  - Default if unanswered: the plan assumes A
- **Q2 — When to close the open bug record:** The fourth success criterion requires closing the recorded bug about installed build skills never being opened; should that bug record be closed in the final build task once the implementation and rendered host copies pass verification, held open until the ship workflow runs, or closed ahead of implementation? → Owner confirms at Gate 1, or the default applies.
  - A) Hold the bug record open during the build and close it during the ship workflow — waits until merge time, though build verification cannot see the fourth success criterion satisfied during the build
  - B) Close the bug record at plan time before any code is written — avoids writing to the bug ledger in a build task, though it marks the bug fixed before the fix exists
  - C) Close the bug record in the final build task right after the code, catalogs and rendered host copies pass verification — proves the fix first and satisfies the fourth success criterion inside the build
  - Recommended: C) Close the bug record in the final build task right after the code, catalogs and rendered host copies pass verification — marking a bug closed before its fix exists would report unverified work as fixed, while waiting until ship would leave the fourth success criterion unmet when build verification runs (applies to `build-installs-skills-that-no-code-writing-agent-is-told-to-open` in `docs/failures.jsonl` in `TASK 5`, which closes an existing failure criterion rather than writing a plan-time decision or deferral row on `**Ledger rows:**`; if a future check rejects that exception, closure moves to ship bookkeeping)
  - Default if unanswered: the plan assumes C

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2026-12-16: Q1:A, Q2:C)_

---

## Alternative Approaches & Recommendations

- **Recorded owner choices (issue comment posted 2026-12-03; Gate 1 confirmed 2026-12-16):**
  - **Q1 — Linked reference files: A.** The code-writing agent opens every `SKILL.md` its brief lists. It opens a linked `.md` file in the same skill folder only when `SKILL.md` is an index of topic files and one topic matches an open task in the brief. It never runs a script bundled with a skill. Each file read is logged with `SKILL — read:`.
  - **Q2 — When to close the failure row: C.** `build-installs-skills-that-no-code-writing-agent-is-told-to-open` in `docs/failures.jsonl` is closed in the last build task, after the code, the catalogs and the rendered host copies pass verification.
- **Host `Skill` tool + `Skills` rule in subagent prompts (rejected):** On Claude Code, subagents without `Skill` in `tools:` cannot invoke skills, while host skill invocation syntax differs across Claude Code, Codex, Cursor, OpenCode and Antigravity and leaves skill selection to each subagent. Passing repo-relative `.agents/skills/<skill>/SKILL.md` paths in the brief uses standard file reading (already available to every code-writing agent across all five hosts without changing `tools:` frontmatter), keeps `Skills` out of subagent prompts per `#1113`, and lets Step 6 control per-group token cost.
- **Inspecting `git log -p skills-lock.json` for earlier installs (rejected):** Because `/bkit-ship` Step 7 removes unlisted skills and Step 8 commits that removal on the PR before Step 10 squash-merges onto `dev` (`ship-docs-and-bookkeeping-ride-the-pr`), temporary skills leave zero `skills-lock.json` diff on `dev`, and cloud shallow clones lack full git history. Scanning `docs/plans/*/logs/*/build-install-skills.md` (`## Newly Installed`) across other FIDs finds every earlier shipped build's installs in `O(files)` with no subprocess and works in shallow checkouts.
- **Reordering `ship-prune-skills` ahead of `ship-summary` (rejected):** `CANONICAL_SHIP_STEP_KEYS` in `ship-invariants.test.ts:345` and `status-holes.ts:51,77` lock `ship-summary` before `ship-prune-skills`, and Step 6's `SUMMARY_VERDICT = FAIL` stop must precede pruning. Running `bkit skills recommend` then `bkit skills prune --artifact` inside Step 7 and re-running `bkit workflows summary --workflow=ship` (updating `workflow-shape.test.ts:2118-2132` so `ship` allows its two `workflows summary` calls — Step 6's gated summary and Step 7's post-prune refresh — while keeping one `steps finish --step=ship-summary` and all 12 `CANONICAL_SHIP_STEP_KEYS` unchanged) updates `ship-summary.md` through the single `buildSummary` renderer before Step 8 commits bookkeeping and Step 12 prints `FINAL_RETURN`.
- **Reading host transcripts for skill-read evidence (rejected):** Host transcript formats differ across the five hosts, Cursor exposes no token/call log in-repo, and transcripts sit outside the worktree. Appending ``SKILL — read: `{path}` `` to each group's committed `build-plan-*-log.md` works identically on every host and rides the branch to `/bkit-ship`.
- **Future recommendation — measure skill impact:** Once builds accumulate `## Skills` given-vs-read records alongside challenge finding rates and verify attempts in `.bkit/stats.jsonl` / `harvest/`, compare groups that read an installed skill against groups that did not before deciding whether per-build skill installation earns its token cost.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Replacing `npx skills` with an alternative skill installer (`Exempt`, key `1127-alternative-skill-installer-evaluation`) | Declared a non-goal in `#1127` § Constraints and non-goals; no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row depends on changing the installer CLI | Follow-up `#953 — Evaluate SkillSpector for skill installation and updates` |
| Handing `SKILL.md` paths to `/bkit-debug` code-writing agents (`Exempt`, key `1127-debug-workflow-skill-path-handoff`) | `#1127` § Decision and § Tracking (`Touches`) scope this work to `/bkit-build`, `/bkit-ship`, Step 6's prompt and the three build code-writing prompts; `/bkit-debug` has neither a skill-install step nor task-group briefs, so adding skill matching to diagnosis-driven debug loops is its own workflow design cycle | Separate future cycle (`docs/deferrals.jsonl` key `1127-debug-workflow-skill-path-handoff`) |
| Back-filling historical `build-install-skills.md` logs into the structured `## Newly Installed` bullet shape (`Exempt`, key `1127-backfill-historical-build-install-skills-logs`) | `priorBuildInstalls` reads only the pinned current `## Newly Installed` bullet shape (`bkit migrations`), so the 83 archived logs count as earlier installs only once migrated; rewriting them is a migration that needs its own owner approval, and no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row needs archived logs edited | Separate owner-approved migration proposal filed by the manager (`docs/deferrals.jsonl` key `1127-backfill-historical-build-install-skills-logs`) |
| Measuring whether reading installed skills improves build code quality (`Exempt`, key `1127-measure-skill-read-code-quality-impact`) | `#1127` § Open questions (1) and the 2026-11-30 owner comment state that code-quality impact is unmeasured today and that this plan's per-group read log is only the initial dataset; no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row requires an evaluation study now | Separate evaluation follow-up once runs accumulate (`docs/deferrals.jsonl` key `1127-measure-skill-read-code-quality-impact`) |
| Broader per-skill reference-file read policy beyond `Q1`'s task-matched index links (`Exempt`, key `1127-per-skill-reference-read-policy`) | `Q1` covers opening a task-matched linked `.md` file when `SKILL.md` indexes topic files; designing per-skill token budgets, manifest metadata or recursive reference loading requires its own design cycle and no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row needs it | Separate future cycle (`docs/deferrals.jsonl` key `1127-per-skill-reference-read-policy`) |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Evaluate SkillSpector for skill installation and updates | `#953` | `.bkit/core/prompts/bkit-build-install-skills.md`, `.bkit/core/engine/commands/workflow/skills.ts` | Keep deferred — explicitly excluded as a non-goal in `#1127` |
| Audit skill seed-set availability (`audit-{token}`) | `docs/deferrals.jsonl` (`402-audit-token-skill-seed-set-authoring`) | `.agents/skills.md` | Keep deferred — covers audit skill authoring, unrelated to build brief handoff and ship pruning |
| Focused-brief mode for `bkit-build-challenge` | `docs/deferrals.jsonl` (`pending-bar-155-deferred-focused-brief-mode-for-bkit-build-challe`) | `bkit context brief` in `.bkit/core/engine/commands/workflow/context.ts` | Keep deferred — covers challenge reviewer input slicing, separate from group skill handoff |
| Stubbed-CLI full-gate timeout rows (`skills-prune-*-timeout-under-full-gate`, 6 OPEN LOW rows) | `docs/failures.jsonl` | `.bkit/core/engine/commands/workflow/skills.test.ts` | Keep separate — TASK 2 keeps its new `recommend` / helper tests in-process without spawning `git` or `npx` so they stay well under the per-test budget |
| Antigravity skill renderer low-severity challenge deferral | `docs/deferrals.jsonl` (`1119-fix-antigravity-skill-challenge-low-bkit-core-engine-render-hosts-ts-618`) | `.bkit/core/engine/render/hosts.ts` | Keep deferred — covers Antigravity workflow skill rewrites, separate from subagent prompt rendering |
| Eval lab for prompt compliance and code-quality measurement | `#558` (item 2) | `SKILL — read:` logs and `build-summary.md` `## Skills` | Keep separate — downstream consumer of the per-group given-vs-read dataset introduced here |

## Security & Privacy

- [ ] **New API Route** — an auth guard (e.g., a `requireMember`-style check). **If** the route is auth-adjacent → a rate limit as well.
- [ ] **New DB Table/Column** — a deny-by-default row or tenant access policy (e.g., a row-level policy in the database), scoped to the tenant.
- [ ] **Role-Gated Mutation** — the role is checked at the API layer.
- [x] **User Input** — `parseGroupSkills` in `context.ts` validates every path parsed from `build-install-skills.md` against `/^\.agents\/skills\/(?!bkit-)([A-Za-z0-9._-]+)\/SKILL\.md$/` with no `..` traversal and `fs.existsSync` inside the repository top; CLI flags (`--fid`, `--month`, `--artifact`) are validated in `skills.ts`; installed skill text stays governed by `External skills`, `.agents/skills.md` § Activation Rules, fixed agent `tools:` lists, and `NEVER execute scripts bundled with an installed skill` (`docs/security.md` § Input validation and § Untrusted Content & Prompt Injection).
- [ ] **PII** — kept out of logs, and the audit or CDC trigger is updated for new monitored columns.
- [ ] **Redirect URL** — validated against an allow-list.
- [ ] **Webhook** — the signature is verified, and the secret is in the env schema.
- [ ] **New Secret/Env Var** — in the env schema and in the project's secret manager.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no new package added; `package.json` and `pnpm-lock.yaml` stay unchanged.
- [ ] **Dependency Versions:** checked Node `v24.16.0`, `pnpm` `10.34.9`, and `pnpm run bkit:deps:outdated` (only minor/dev updates in `vitest`, `oxlint`, `prettier`, `@types/node` and `vite`; none blocks this build).
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory` (`context.ts`, `skills.ts`, `summary.ts`, build/ship workflows and prompts).
- [ ] **User Context:** confirmed read access to `.bkit/core/engine/commands/workflow/{context,skills,summary}.ts`, `.bkit/core/prompts/*.md`, `.bkit/core/workflows/bkit-{build,ship}.md`, `.bkit/core/.bkit/{prompts,workflows,cli}.md` and `docs/failures.jsonl`; `#1113` already landed on `dev`.
- [ ] **Project Context:** queried `docs/failures.jsonl` (`build-installs-skills-that-no-code-writing-agent-is-told-to-open` plus the six OPEN `skills-prune-*-timeout-under-full-gate` rows on `skills.test.ts`), `docs/decisions.jsonl` (`467-ship-skill-prune-warns`, `ship-docs-and-bookkeeping-ride-the-pr`, `489-skills-md-is-a-managed-block`) and `docs/knowledge.jsonl` (`agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, `renumbering-a-workflow-leaves-instructions-md-local-entries-stale`, `escaped-backticks-inside-a-code-span-are-retokenised-by-prettier`, `bkit-generate-graph-refresh-reads-index-not-worktree`).
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` assessed through `.agents/docs.md` and recorded in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** `#1113 — Rules: fix the wording and re-cut which prompts carry each rule` is already merged on `dev`. The newer issue comment requires building after `#1143 — Guard: refuse once instead of asking; manager reviews retries` lands because it touches the same build prompts and workflow; its implementation is on `dev` at `09736d04d`. Preserve its current guard wording while extending these files.

### Conditional

- [ ] **Secrets & Env Vars:** not applicable — no new secret, token or service account.
- [ ] **Schema State:** confirmed against `docs/data-schema.md` — no database or new JSONL ledger kind; only existing feature log artifacts in `docs/plans/{YYYYMM}/logs/{FID}/` and closing one `docs/failures.jsonl` row.
- [ ] **Architecture & UI:** checked against `docs/architecture.md` — no UI and no new runtime boundary; all changes extend existing workflow commands, prompts and workflows mirrored across all five hosts.
- [ ] **Observability:** checked against `docs/observability.md` — existing `[bkit-skills]` and `[bkit-context]` command prefixes stay unchanged; no new log prefix or external drain.
- [ ] **Deployments & Setup:** checked against `docs/deployments.md` — `pnpm bkit:generate` refreshes `dist/`, CLI docs, instructions and host mirrors in TASK 5.
- [ ] **Notifications:** not applicable — no alert or toast surface.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § Consumer Integration Model, § File placement | covered | None. Changes stay inside `.bkit/core/engine/commands/workflow/`, `.bkit/core/prompts/` and `.bkit/core/workflows/`, mirrored to all five hosts via `bkit upgrade`. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. No new dependency or tool; canonical sources and committed compiler output conventions apply. |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Input validation, § Untrusted Content & Prompt Injection | covered | None. Installed skills cross the untrusted-content boundary governed by `External skills` and `.agents/skills.md` § Activation Rules; `parseGroupSkills` restricts brief paths to existing `.agents/skills/<skill>/SKILL.md` files with no `..` traversal or script execution. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § Which tier does a behaviour need?, § Test first | covered | Update `docs/testing.md` test-inventory rows for the extended unit and markdown-invariant suites in TASK 5. Existing filesystem fixtures and offline CLI stubs remain the test strategy. |
| components | `docs/components.md` | yes | `docs/components.md` § Primary workflows, § Multiple hosts and model providers | covered | None. High-level responsibilities of Build and Ship do not change. |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register (`scripts/graphify/bkit-graph-drift-rules.json`) | covered | None. No capability row changes; `pnpm bkit:generate` runs `bkit:graph:refresh` against the git index, so TASK 5 checks `git diff -- docs/capabilities.md DETAILS.md` after generation. |
| skills registry | `.agents/skills.md` | yes | `.agents/skills.md` § Install / Update, § Activation Rules, § Universal Skills | covered | None. `.agents/skills.md` § Project Skills stays project-owned below `bkit:end`; Ship recommends promotions without editing it. |
| authoring | `.bkit/authoring.md` | yes | `.bkit/authoring.md` § All Agent-Read Files, § Prompts and Workflows, § Prompts Only, § Workflows Only, § Before You Save | covered | None. Follow prompt/workflow notation, use double-backtick spans (never `\`-escaped backticks), hand-edit `.bkit/instructions.md` local entries and keep word counts ceiling-neutral (`pnpm bkit:text:ceiling check`) in TASK 3 and TASK 4. |
| workflows & prompts catalogs | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/cli.md` | yes | `.bkit/core/.bkit/workflows.md` § `/bkit-build` (`:988-991`) and § `/bkit-ship` (`:1158-1159`), `.bkit/core/.bkit/prompts.md` § Build Phase (`:347-351`), `.bkit/core/.bkit/cli.md` § `context` and § `skills` | covered | Update `cli.md` via `pnpm cli:sync` in TASK 1 and TASK 2, `prompts.md` in TASK 3, and `workflows.md` in TASK 4, then mirror via `pnpm bkit:generate` in TASK 5. |
| data-schema | `docs/data-schema.md` | no — no database or new ledger schema | `docs/data-schema.md` § Overview, § Checkout records | covered | None. Not applicable beyond closing one existing `docs/failures.jsonl` row via `.bkit/jsonl.md` § Write Idiom. |
| observability | `docs/observability.md` | no — no new signal, prefix or alert | `docs/observability.md` § Signals, § Log Format | covered | None. Existing `[bkit-skills]` and `[bkit-context]` prefixes remain unchanged. |
| deployments | `docs/deployments.md` | no — no CI workflow or release path change | `docs/deployments.md` § Environments, § Branch protection | covered | None. Not applicable. |
| design | `docs/design.md` | no — CLI and markdown workflows only, no UI | `none` | none | None. Not applicable. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database (`docs/data-schema.md` § Overview). State is persisted in versioned markdown log artifacts under `docs/plans/{YYYYMM}/logs/{FID}/` and append-only JSONL ledgers under `docs/`.

### Data Schema Usage

- **Input (Read):** `docs/plans/{YYYYMM}/{FID}-plan.md` (task groups), `.agents/skills.md` (permanent skill registry), `.agents/skills/*/SKILL.md` and `skills-lock.json` (installed skills), `docs/plans/*/logs/*/build-install-skills.md` (prior-build `## Newly Installed` entries and current-build `## Skills by Group`), and `docs/plans/{YYYYMM}/logs/{FID}/build-plan-*-log.md` (`SKILL — read:` entries).
- **Output (Write):** `docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` (`## Skills by Group`), `build-brief-{group}-{n}.md` and `build-brief-tests-{group}-{n}.md` (`### Skills to read`), `build-plan-{tests,tasks,gaps-remediate}-*-log.md` (`SKILL — read:` lines), `build-summary.md` (`## Skills`), `ship-prune-skills.md` (recommendations and prune outcomes), `ship-summary.md` (`## Pruned Skills`), and one appended `CLOSED` row in `docs/failures.jsonl`.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Parse Step 6 per-group skill mapping and inject `### Skills to read` into group code and test briefs | `.bkit/core/engine/commands/workflow/context.ts` | `git grep -n "brief" .bkit/core/engine/commands/workflow/context.ts`, `docs/capabilities.md`, Node `node:path` (`path.posix.normalize`) and `node:fs` (`existsSync`) built-ins | `briefText` and `contextCommand.verbs.brief` in `.bkit/core/engine/commands/workflow/context.ts` — already build `build-brief-{group}-{n}.md` and `build-brief-tests-{group}-{n}.md` from the plan and log directory | EXTEND | Add `parseGroupSkills(text, top)`, `skills` / `skillsRecorded` fields on `BriefInput`, `### Skills to read` rendering outside `workBytes` in `briefText`, and `skills` output field on `context brief` |
| Evaluate unlisted skills before ship prunes them and record pre-prune promotion recommendations plus prune outcomes | `.bkit/core/engine/commands/workflow/skills.ts` | `git grep -l "skills" .bkit/core/engine/`, read `.bkit/core/engine/commands/workflow/skills.ts`, checked `npx skills` CLI / `skills-lock.json` (retains no cross-build history once ship prunes before merge) | `skillsCommand`, `installedSkills` and `listedIn` in `.bkit/core/engine/commands/workflow/skills.ts` — already compute the unlisted non-`bkit-*` candidate set from `.agents/skills/` and `skills-lock.json` against `.agents/skills.md` | EXTEND | Reuse `installedSkills` and `listedIn` to add `skills recommend` (`--fid`, `--month`, `--artifact`) with resume preservation and optional `--artifact` on `skills prune` |
| Aggregate per-group given/read skills in `build-summary.md` and pruned-skill recommendations in `ship-summary.md` | `.bkit/core/engine/commands/workflow/summary.ts` | `git grep -n "summary" .bkit/core/engine/commands/workflow/workflows.ts`, read `.bkit/core/engine/commands/workflow/summary.ts` and `SummaryInput` | `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts` — already renders workflow-specific markdown sections from `rows`, `plans` and exact-path `input.read` | EXTEND | Add `## Skills` for `workflow === "build"` and `## Pruned Skills` for `workflow === "ship"` inside `buildSummary` using `input.read` and `rows` artifacts |
| Match installed and newly added skills to each plan task group in Step 6 | `.bkit/core/prompts/bkit-build-install-skills.md` | `git ls-files '.bkit/core/prompts/*build*'`, read `.bkit/core/prompts/bkit-build-install-skills.md` and historical `build-install-skills.md` logs | `.bkit/core/prompts/bkit-build-install-skills.md` — already reads `{FID}-plan.md` and `.agents/skills.md` and writes `build-install-skills.md` | EXTEND | Pin folder-first `## Newly Installed` bullets and add `## Skills by Group` mapping each plan `TASK GROUP N` to existing `.agents/skills/<skill>/SKILL.md` paths or `None` |
| Instruct test-writing subagent to read briefed `SKILL.md` paths and log reads | `.bkit/core/prompts/bkit-build-plan-tests.md` | `git ls-files '.bkit/core/prompts/*build*'`, read `.bkit/core/prompts/bkit-build-plan-tests.md` and host renderer tool mappings (`hosts.ts`) | `.bkit/core/prompts/bkit-build-plan-tests.md` — already reads `build-brief-tests-{GROUP}-{n}.md` and appends lines to `build-plan-tests-{GROUP}-log.md` | EXTEND | Add host-neutral `Skills to read` file reading (plus task-matched index links) and ``SKILL — read: `{path}` `` logging |
| Instruct task-implementing subagent to read briefed `SKILL.md` paths and log reads | `.bkit/core/prompts/bkit-build-plan-tasks.md` | `git ls-files '.bkit/core/prompts/*build*'`, read `.bkit/core/prompts/bkit-build-plan-tasks.md` and host renderer tool mappings (`hosts.ts`) | `.bkit/core/prompts/bkit-build-plan-tasks.md` — already reads `build-brief-{GROUP}-{n}.md` and appends lines to `build-plan-tasks-{GROUP}-log.md` | EXTEND | Add the shared host-neutral `Skills to read` file reading (plus task-matched index links) and ``SKILL — read: `{path}` `` logging |
| Instruct gap-remediation subagent to read group `SKILL.md` paths across group and holistic modes | `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` | `git ls-files '.bkit/core/prompts/*build*'`, read `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` (`:86-87`) | `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` — already handles group briefs and `Holistic` mode and appends lines to `build-plan-gaps-remediate-*-log.md` | EXTEND | Add `Skills to read` (group brief) / `## Skills by Group` (`Holistic` mode) file reading and ``SKILL — read: `{path}` `` logging |
| Check per-group skill mapping at Build Gate 6 and supply `build-install-skills.md` to Step 10 Holistic remediation | `.bkit/core/workflows/bkit-build.md` | `git grep -n "Step 6\|Step 10" .bkit/core/workflows/bkit-build.md`, read `:663-681` and `:1046-1051` | `Step 6` and `Step 10` in `.bkit/core/workflows/bkit-build.md` | EXTEND | Update `Gate 6 — Install Skills` checklist and add `build-install-skills.md` (if present) to Step 10 sub-step 10's `Read:` line |
| Run pre-prune recommendations and refresh `ship-summary.md` in Ship Step 7 | `.bkit/core/workflows/bkit-ship.md` | `git grep -n "Step 6\|Step 7" .bkit/core/workflows/bkit-ship.md`, read `:594-635` and `ship-invariants.test.ts` | `Step 7 — Prune Skills` in `.bkit/core/workflows/bkit-ship.md` — already runs `bkit skills prune` and `steps finish --step=ship-prune-skills` | EXTEND | Run `skills recommend` before `skills prune --artifact` with warn-and-continue guards and refresh `ship-summary.md` while keeping canonical step keys intact |

## Architecture & Component Changes

All changes extend existing workflow engine modules, subagent prompts, phase workflows and catalog docs; no new source files, database migrations or scheduled jobs are introduced.
**Ledger rows:** `1127-build-skills-read-by-path-via-brief`, `1127-ship-prune-recommends-promotions-from-build-logs`, `1127-alternative-skill-installer-evaluation`, `1127-debug-workflow-skill-path-handoff`, `1127-backfill-historical-build-install-skills-logs`, `1127-measure-skill-read-code-quality-impact`, `1127-per-skill-reference-read-policy`

### Database Migrations

None.

### Engine Workflow Commands (`.bkit/core/engine/commands/workflow/`)

Extend brief generation, skill pruning/recommendation and workflow summaries so skill path validation, brief injection, promotion classification and summary tables live deterministically in the engine (`Engine over agents`).

#### [MODIFY] `.bkit/core/engine/commands/workflow/context.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/context.ts` exists (`briefText` at `:1201`, `brief` verb at `:1589`).
- Export `parseGroupSkills(installLogText: string, top: string): Map<number, string[]>`:
  - Locate `## Skills by Group` via `planSection(lines, "Skills by Group")`.
  - Parse `- Group {N}: ...` lines; extract backticked spans (or comma/space-separated `.agents/skills/<skill>/SKILL.md` tokens; `None` → `[]`).
  - Normalize with `path.posix.normalize`, keep only paths matching `/^\.agents\/skills\/(?!bkit-)([A-Za-z0-9._-]+)\/SKILL\.md$/` with no `..` segment where `fs.existsSync(path.join(top, p))` is true, deduplicated in appearance order.
- Extend `BriefInput` with `skills?: string[]` and `skillsRecorded?: boolean`:
  - In `briefText`, under `## Where it fits` (inside `out` right before `const work = ["## The work", ""]` at `:1238`, so `workBytes` and `planEntries`'s `BRIEF_WORK_WARN_BYTES` budget stay untouched), when `o.skillsRecorded` is true or `(o.skills?.length ?? 0) > 0`, push `### Skills to read`, `""`, and either `` - `${p}` `` per path in `o.skills` or `None.` when `o.skills` is empty, followed by `""`. When neither holds (`build-install-skills.md` absent), emit nothing so `[skills=false]` runs and existing `briefText` callers stay unchanged.
- In `contextCommand.verbs.brief`:
  - Update `summary` (`:1591`) and `output` (`:1623-1631`) to document `skills` (`string[]`), and run `pnpm cli:sync` so `.bkit/core/.bkit/cli.md` stays current (`cli-doc.test.ts`).
  - Check `path.join(dir, "build-install-skills.md")`; when present, parse `parseGroupSkills(raw, top)`, set `skills = map.get(group.group) ?? []` and `skillsRecorded = true`, pass both to `briefText` for both regular and `--tests-only` briefs, and emit `skills` (`[]` when absent or empty, including the `--next` no-open-group and `--tests-only` `tests === 0` early-return branches at `:1661` and `:1686`). Update the three existing exact-key assertions in `context.test.ts` (`:1852`, `:1902`, `:2229`).

#### [MODIFY] `.bkit/core/engine/commands/workflow/skills.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/skills.ts` exists (`installedSkills` at `:30`, `skillsCommand` at `:53`).
- Update `skillsCommand.summary` (`:55`) so the noun description covers both `recommend` and `prune`, and run `pnpm cli:sync` (`cli-doc.test.ts`).
- Export pure/fs helpers (tested directly in-process in `skills.test.ts` without spawning `git` or `npx`, avoiding the six OPEN `skills-prune-*-timeout-under-full-gate` child-process budget pressures):
  - `priorBuildInstalls(top: string, currentFid: string): Map<string, string[]>`: walk `docs/plans/*/logs/*/build-install-skills.md` under `top` skipping `currentFid`; inside `## Newly Installed`, extract skill folder names only from column-0 bullets in the pinned shape `` ^- `\.agents\/skills\/([A-Za-z0-9._-]+)\/` — `[^`]+@[^`]+` `` (excluding `None` and `bkit-*`), returning sorted prior FIDs per skill. Older layouts (prose, tables, bare package lines, column-0 slug bullets, folders without the trailing `/`) are not read, because engine code reads only the current file shape (`bkit migrations`).
  - `readSkillsInBuild(top: string, month: string, fid: string): Map<string, string[]>`: scan `docs/plans/${month}/logs/${fid}/build-plan-*-log.md` for ``^SKILL — read: `\.agents\/skills\/([A-Za-z0-9._-]+)\/(?:SKILL\.md|[^`]+\.md)` `` lines, keeping a line only when its path has no `..` segment and `path.posix.normalize` leaves it inside `.agents/skills/<skill>/` (as `parseGroupSkills` already checks), returning sorted distinct log filenames (e.g. `build-plan-tasks-1-log.md`) per skill.
  - `evaluateUnlistedSkills(top: string, opts: { fid: string; month: string }, log: (m: string) => void)`: using `installedSkills(top, log)` and `listedIn(registry, skill)`, classify each unlisted non-`bkit-*` skill into `{ skill, recommendation: "recommend permanent" | "don't promote", reason, priorBuilds, readLogs }`:
    - `priorBuilds.length > 0` and `readLogs.length > 0` → `"recommend permanent"`, reason `installed in earlier build(s) ${priorBuilds.join(", ")} and read in this build (${readLogs.join(", ")})`.
    - `priorBuilds.length > 0` → `"recommend permanent"`, reason `installed in earlier build(s) ${priorBuilds.join(", ")}`.
    - `readLogs.length > 0` → `"recommend permanent"`, reason `read by code-writing agent in this build (${readLogs.join(", ")})`.
    - Otherwise → `"don't promote"`, reason `installed only in this build and not read by any code-writing agent`.
- Add verb `recommend` to `skillsCommand.verbs` (`use: "workflow"`, flags `--fid` required, `--month` required, `--artifact` optional):
  - When `.agents/skills.md` is missing, log the same warning as `prune`, write `Skipped: .agents/skills.md missing — skill prune skipped.` when `--artifact` is passed, emit `{ recommendations: [], skipped: "no-registry" }` and exit 0.
  - Otherwise compute `recommendations`; when `--artifact` already exists on disk (e.g. a Step 3–10 ship resume after an earlier run already pruned unlisted skills), parse and retain any prior rows from `--artifact` whose skills are no longer installed (`pruned`) while merging any currently unlisted skills (`pending prune`), write the markdown report (`# Pruned Skills`, table `| Skill | Status | Recommendation | Reason |`, or `None.` only when both prior rows and current `recommendations` are empty), and emit `{ recommendations, skipped: null }`.
- Extend `skillsCommand.verbs.prune` with optional `--artifact` flag:
  - Without `--artifact`, output and behaviour stay byte-identical (`{ removed, kept, failed, skipped }`).
  - With `--artifact`, read any pre-computed rows from `--artifact` before uninstalling (retaining already-`pruned` rows on resume and seeding fallback rows if `recommend` did not write the file), run the uninstall loop, and rewrite `--artifact` updating each processed skill's `Status` cell to `pruned` (`removed`) or `failed (still installed)` (`failed`).

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/summary.ts` exists (`buildSummary` at `:507`).
- For `workflow === "build"` (leaving `design`, `plan` and `debug` summaries byte-unchanged):
  - After `## Tests` (and `## Tests that changed hands`), resolve the feature log directory prefix (`docs/plans/{YYYYMM}/logs/{FID}`) deterministically from `rows` artifact paths or `plans` (`docs/plans/{YYYYMM}/{FID}-plan.md`), and read exact relative paths via `input.read(rel)` with no filesystem globbing:
    - Given paths per group: parsed from `build-install-skills.md` § `Skills by Group` (`\.agents\/skills\/(?!bkit-)[A-Za-z0-9._-]+\/SKILL\.md` tokens per `- Group {N}:` line).
    - Read paths per group: `SKILL — read:` lines deduplicated in order across `build-plan-tests-{G}-log.md`, `build-plan-tasks-{G}-log.md`, and the exact `artifactsOf(row)` paths of `build-plan-gaps-remediate` status rows for group `G`.
    - Holistic remediation reads: `SKILL — read:` lines deduplicated in order across the exact `artifactsOf(row)` paths of `build-plan-gaps-remediate-holistic` status rows.
  - When `build-install-skills.md` exists or any build log carries `SKILL — read:` entries, emit `## Skills` with one `- Group {N}: given {backticked paths | none}; read {backticked paths | none}` bullet per plan task group, plus `- Holistic: read {backticked paths}` when holistic logs recorded reads (omitting `## Skills` when `[skills=false]` left `build-install-skills.md` absent and no log recorded reads, keeping synthetic unit callers unchanged).
- For `workflow === "ship"`:
  - Read `ship-prune-skills.md` from the `ship-prune-skills` row's `artifacts` (or `docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md` via `input.read`). Emit `## Pruned Skills` after `## Pull Request` carrying its markdown body/table (or `None.` / `Skipped:` line) ONLY when `ship-prune-skills.md` exists; omit `## Pruned Skills` when `ship-prune-skills.md` is absent (pre-Step-7 Step 6 summaries and synthetic `summary.test.ts` callers).

### Subagent Prompts & Phase Workflows (`.bkit/core/prompts/`, `.bkit/core/workflows/`)

Wire Step 6 per-group skill selection, brief-driven file reading + `SKILL — read:` logging across the three code-writing prompts, and Ship Step 7 pre-prune recommendations while using double-backtick code spans (never `\`-escaped backticks inside single-backtick spans per `escaped-backticks-inside-a-code-span-are-retokenised-by-prettier`), hand-maintaining `.bkit/instructions.md` (`## Clauses` and `## Local Instructions` per `instructions-store-clause-text-and-local-entries-need-hand-edits`), and keeping `.bkit/core/prompts/*.md` and `.bkit/core/workflows/*.md` word counts exact (`pnpm bkit:text:ceiling check`).

#### [MODIFY] `.bkit/core/prompts/bkit-build-install-skills.md`

- **Existence Check:** `.bkit/core/prompts/bkit-build-install-skills.md` exists (`:1-85`).
- Run `pnpm instructions:show --file bkit-build-install-skills.md` before editing. Pin `## Newly Installed` bullets in `Output format` to lead with the installed folder path (`` - `.agents/skills/{skill}/` — `{owner/repo}@{skill}` ``, or `None`). Add a Process step matching each `TASK GROUP N` in the supplied plan against `.agents/skills/<skill>/SKILL.md` files on disk (covering both `Already Installed` permanent technology/testing skills and `Newly Installed` skills, never `bkit-*` workflow routers or planning/orchestration skills unused by that group's tasks) and add `## Skills by Group` (`` - Group {N}: `.agents/skills/{skill}/SKILL.md` `` or `- Group {N}: None`, using double-backtick spans) to `Output format`. Trim equal filler words and hand-update `.bkit/instructions.md` `## Local Instructions` so `prompts` word count stays ceiling-neutral.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-tests.md`

- **Existence Check:** `.bkit/core/prompts/bkit-build-plan-tests.md` exists (`:1-126`).
- Run `pnpm instructions:show --file bkit-build-plan-tests.md` before editing. In Process step 4 (`Read the supplied brief`), add the shared host-neutral instruction: **If** the brief's `Skills to read` section lists `SKILL.md` paths → before writing any test, read each path once in this invocation, even when an earlier invocation logged it `SKILL — read:` in **Create** (reading a linked `.md` file inside that same skill folder only when `SKILL.md` indexes topic files and one topic directly matches an open task), and append ``SKILL — read: `{path}` `` with Bash `echo >>`. Add ``SKILL — read: `{skill path}` `` (double-backtick span) to `Output format` under `## Test Log`. Keep `Skills` rule absent and `External skills` intact; balance word count and hand-update `.bkit/instructions.md`.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-tasks.md`

- **Existence Check:** `.bkit/core/prompts/bkit-build-plan-tasks.md` exists (`:1-150`).
- Run `pnpm instructions:show --file bkit-build-plan-tasks.md` before editing. Carry the identical shared host-neutral `Skills to read` instruction (including reading each path once in this invocation, even when an earlier invocation logged it `SKILL — read:` in **Create**, and reading at most a task-matched linked `.md` file inside the same skill folder when `SKILL.md` indexes topic files) in Process step 4 and ``SKILL — read: `{skill path}` `` in `Output format` under `## Execution Log`; keep `Skills` rule absent and `External skills` intact; balance word count and hand-update `.bkit/instructions.md`.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`

- **Existence Check:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` exists (`:1-141`).
- Run `pnpm instructions:show --file bkit-build-plan-gaps-remediate.md` before editing. In Process step 4 (from the group brief's `Skills to read` in group mode, or `build-install-skills.md` § `Skills by Group` for the gap's task group when present in `Holistic` mode), read each `SKILL.md` path once in this invocation, even when this round's or prior remediation logs record it `SKILL — read:` (plus at most a task-matched linked `.md` file inside that same skill folder when `SKILL.md` indexes topic files) before editing source, and append ``SKILL — read: `{path}` `` to **Create** (`## Remediation Log`); keep `Skills` rule absent and `External skills` intact; balance word count and hand-update `.bkit/instructions.md`.

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** `.bkit/core/workflows/bkit-build.md` exists (`Step 6` at `:663-681`, `Step 10` at `:1046-1051`).
- Run `pnpm instructions:show --file bkit-build.md` before editing. Update `### 🔒 Gate 6 — Install Skills` (`:679`) so the checklist reflects `New skills installed and group skills mapped`, and add `docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` (if present) to Step 10 sub-step 10's `@bkit-build-plan-gaps-remediate` `Read:` line (`:1048`); hand-update `.bkit/instructions.md` (`#### bkit-build` under `## Local Instructions`) and balance word count across `bkit-build.md` / `bkit-ship.md` so `workflows` ceiling check passes.

#### [MODIFY] `.bkit/core/workflows/bkit-ship.md`

- **Existence Check:** `.bkit/core/workflows/bkit-ship.md` exists (`Step 7 — Prune Skills` at `:618-635`).
- Run `pnpm instructions:show --file bkit-ship.md` before editing. In `## 🤖 Step 7 — Prune Skills`:
  1. Run `"{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"` before `skills prune`; if it exits non-zero, narrate the warning and continue (`467-ship-skill-prune-warns`), else narrate each candidate skill with its recommendation and reason (`recommend permanent` vs `don't promote`; owner adds promoted skills to `.agents/skills.md` § Project Skills).
  2. Run `"{BKIT}" skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"`, keeping the pinned sentence ``**If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.`` verbatim (`workflow-shape.test.ts:1814`).
  3. Pass `--artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"` on `steps finish --workflow=ship --step=ship-prune-skills` only when that file is non-empty, using an explicit POSIX `if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then ... --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"; else ...; fi` block (or markdown `**If**` / `**Else**` arms) rather than unquoted `$ARTIFACT_FLAG` word-splitting (so `steps finish` never aborts the ship with `EXIT_ARTIFACT` if both commands failed before writing, and `workflow-fence-syntax.test.ts` stays green), then run `"{BKIT}" workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER}` (narrating a warning and continuing on non-zero exit) so `ship-summary.md` carries `## Pruned Skills` into Step 8's bookkeeping commit and Step 12's `FINAL_RETURN`. Hand-update `.bkit/instructions.md` (`#### bkit-ship` under `## Local Instructions`).

### Catalogs, Generated Mirrors & Ledger Closure

#### [MODIFY] `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/workflows.md`, `docs/testing.md`, `docs/failures.jsonl`

- **Existence Check:** all four files exist.
- Update `.bkit/core/.bkit/prompts.md` in TASK 3 alongside the prompt edits and `.bkit/core/.bkit/workflows.md` in TASK 4 alongside the workflow edits (`Index updates`), update `docs/testing.md` test-inventory rows in TASK 5, run `pnpm bkit:generate` to rebuild `dist/`, confirm `.bkit/core/.bkit/cli.md` and `.bkit/instructions.md` stay zero-drift, inspect `bkit-{build,ship}.none.txt` snapshot diffs and `docs/capabilities.md` / `DETAILS.md` (`bkit-generate-graph-refresh-reads-index-not-worktree`), mirror all five hosts (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`), and append a `CLOSED` row for `build-installs-skills-that-no-code-writing-agent-is-told-to-open` in `docs/failures.jsonl`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/prompts.md` | Update Build Phase rows for `bkit-build-install-skills`, `bkit-build-plan-tests`, `bkit-build-plan-tasks` and `bkit-build-plan-gaps-remediate` in TASK 3 (mirrored to `.bkit/prompts.md` via `pnpm bkit:generate` in TASK 5) |
| `.bkit/core/.bkit/workflows.md` | Update `/bkit-build` Steps 6, 7, 10 and 15 and `/bkit-ship` Step 7 notes in TASK 4 (mirrored to `.bkit/workflows.md` via `pnpm bkit:generate` in TASK 5) |
| `.bkit/core/.bkit/cli.md` | Sync `context brief` (`skills` output), `skills` noun summary, `skills recommend` and `skills prune --artifact` via `pnpm cli:sync` in TASK 1 and TASK 2 (mirrored to `.bkit/cli.md` via `pnpm bkit:generate` in TASK 5) |
| `.bkit/instructions.md` | Hand-edit shared prompt clause (`## Clauses`) and prompt/workflow `## Local Instructions` entries in TASK 3 and TASK 4; verify zero-drift sync via `pnpm bkit:generate` in TASK 5 |
| `docs/testing.md` | Update unit and markdown-invariant test inventory descriptions for `context.test.ts`, `skills.test.ts`, `summary.test.ts`, `hosts.test.ts`, `workflow-shape.test.ts` and `ship-invariants.test.ts` in TASK 5 |
| `docs/decisions.jsonl` | Appended at plan time: `1127-build-skills-read-by-path-via-brief`, `1127-ship-prune-recommends-promotions-from-build-logs` |
| `docs/deferrals.jsonl` | Appended at plan time: `1127-alternative-skill-installer-evaluation`, `1127-debug-workflow-skill-path-handoff`, `1127-backfill-historical-build-install-skills-logs`, `1127-measure-skill-read-code-quality-impact`, `1127-per-skill-reference-read-policy` |
| `docs/failures.jsonl` | Append same-key `CLOSED` row for `build-installs-skills-that-no-code-writing-agent-is-told-to-open` in TASK 5 once the implementation and mirrors are verified |

## Rollback Strategy

Code-only — `git revert` sufficient (reverting the squash commit on `dev` restores `.bkit/core/`, `dist/` and all five host mirrors together per `docs/deployments.md` § Dev rollback runbook).

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Build skill brief handoff, ship promotion recommendations, workflows and mirror sync

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Hand per-group `SKILL.md` paths through `bkit context brief` and report given vs read skills in `buildSummary` — gaps carried by TASK 6
  - **UPDATE:** `briefText` in `.bkit/core/engine/commands/workflow/context.ts`: export `parseGroupSkills(installLogText, top)` validating existing `.agents/skills/<skill>/SKILL.md` paths (rejecting `..`, non-skill paths and `bkit-*`), add `skills` and `skillsRecorded` to `BriefInput`, render `### Skills to read` under `## Where it fits` (outside `workBytes`) in code and `--tests-only` briefs, and update `contextCommand.verbs.brief`'s `summary`, `output` and all three `ctx.emit` branches (`:1661`, `:1686`, `:1734`) to emit `skills`
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: render `## Skills` on `build` summaries using exact-path `input.read` from `build-install-skills.md` § `Skills by Group`, `build-plan-{tests,tasks}-{G}-log.md`, and `artifactsOf(row)` for `build-plan-gaps-remediate` and `build-plan-gaps-remediate-holistic` rows (omitting `## Skills` when `[skills=false]` left no skill artifacts, and leaving `design`, `plan` and `debug` summaries byte-unchanged)
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: sync `context brief` CLI output documentation via `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.test.ts`: add unit tests for `parseGroupSkills`, `briefText` (`workBytes` unchanged) and `bkit context brief`, and update existing `context brief` exact-key assertions at `:1852`, `:1902` and `:2229` for `skills`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: unit test for `buildSummary` `## Skills` section (per-group given/read dedup, holistic reads, `[skills=false]` omission, and byte-unchanged `design`/`plan`/`debug` summaries)
  - **READ:** `docs/architecture.md`: package boundaries and command layer rules
  - **READ:** `docs/security.md`: § Input validation and § Untrusted Content & Prompt Injection
  - **READ:** `docs/testing.md`: unit tier rules
  - **DONE WHEN:** `parseGroupSkills` and `bkit context brief` populate `### Skills to read` (outside `workBytes`) and emit `skills`, `buildSummary` renders `## Skills` per group on `build` without altering other workflow summaries, `pnpm cli:sync` leaves `.bkit/core/.bkit/cli.md` current, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/context.test.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/tools/cli-doc.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `parses Skills by Group from build-install-skills.md into code and tests briefs and emits skills` fails on `brief` omitting `### Skills to read` and `skills` from its output
    - `.bkit/core/engine/commands/workflow/context.test.ts` `drops missing files, traversal paths, non-skill paths and bkit-* skills from Skills by Group` fails on `parseGroupSkills` being missing or accepting invalid paths
    - `.bkit/core/engine/commands/workflow/context.test.ts` `writes None. under Skills to read when a group maps to None or is unmapped, and omits the section without build-install-skills.md` fails on `briefText` omitting `### Skills to read` when `skillsRecorded` is true with empty `skills`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `renders build Skills section with per-group given and deduplicated read SKILL.md paths` fails on `buildSummary` omitting `## Skills` from `build-summary.md`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Add `bkit skills recommend`, extend `bkit skills prune --artifact`, and render `## Pruned Skills` in `ship-summary.md` — gaps carried by TASK 7
  - **UPDATE:** `skillsCommand` in `.bkit/core/engine/commands/workflow/skills.ts`: update `skillsCommand.summary`, add `priorBuildInstalls` (matching `.agents/skills/<skill>` paths, column-0 `` - `<skill>` `` bullets, table first-cell ``| `<skill>` |`` rows, and bare `` <skill> [-—] `owner/repo@...` `` lines while ignoring indented sub-bullets, `@latest`, and `@Hook Development` display suffixes), `readSkillsInBuild`, `evaluateUnlistedSkills`, the `recommend` verb (`--fid`, `--month`, `--artifact` preserving prior `pruned` rows across Step 3–10 resumes), and optional `--artifact` on `prune` updating each entry's status to `pruned` or `failed (still installed)` while keeping `.agents/skills.md` untouched
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: emit `## Pruned Skills` on `ship` summaries ONLY when `ship-prune-skills.md` exists, omitting it when absent (pre-Step-7 Step 6 summaries and synthetic `summary.test.ts` callers)
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: sync `skills` noun summary, `skills recommend` and `skills prune --artifact` via `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.test.ts`: add fast in-process unit tests for `priorBuildInstalls` (real historical log fixtures covering `.agents/skills/<skill>/`, column-0 bullets with `@Hook Development`, table first-cell rows, bare `<skill> —` package lines, indented sub-bullets, and `@latest` prose), `readSkillsInBuild`, `evaluateUnlistedSkills` and `recommend` resume/missing-registry handling, keeping spawned stubbed-CLI cases strictly to `prune --artifact` within the 5000 ms test budget (if an existing `skills-prune-*-timeout-under-full-gate` case flakes under full-gate load, rerun unchanged and report intermittent recovery)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: unit test for `buildSummary` `## Pruned Skills` section
  - **READ:** `installedSkills` in `.bkit/core/engine/commands/workflow/skills.ts`: unlisted candidate discovery from `.agents/skills/` and `skills-lock.json`
  - **READ:** `.agents/skills.md`: permanent skill registry structure and `Project Skills` boundary below `bkit:end`
  - **READ:** `docs/testing.md`: unit tier rules and offline CLI stub conventions
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit skills recommend` classifies prior-build (real `## Newly Installed` shapes) and current-build-read skills as `recommend permanent` (else `don't promote`) and preserves prior rows on resume, `bkit skills prune --artifact` records removal outcomes without changing default JSON output, `buildSummary` renders `## Pruned Skills` on `ship`, `pnpm cli:sync` leaves `.bkit/core/.bkit/cli.md` current, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/skills.test.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/tools/cli-doc.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `recommends permanent when an earlier feature build-install-skills.md installed the skill` fails on `skills recommend` failing as an unknown verb
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `recommends permanent when a build-plan log in this feature read the skill and don't promote otherwise` fails on `skills recommend` failing as an unknown verb
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `preserves existing pruned rows in ship-prune-skills.md when recommend and prune --artifact re-run on resume` fails on `skills recommend` failing as an unknown verb
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `handles missing .agents/skills.md and failed removals across recommend and prune --artifact without editing .agents/skills.md` fails on `skills recommend` and `prune --artifact` failing on unknown verb or flag
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `rewrites the --artifact report with pruned and failed statuses while keeping prune JSON output unchanged` fails on `skills prune` rejecting `--artifact` as an unknown flag
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `renders ship Pruned Skills section from ship-prune-skills.md` fails on `buildSummary` omitting `## Pruned Skills` from `ship-summary.md`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Update `@bkit-build-install-skills` and the three build code-writing prompts for per-group skill mapping and file-read logging
  - **UPDATE:** `.bkit/core/prompts/bkit-build-install-skills.md`: pin folder-first `## Newly Installed` bullets (`` - `.agents/skills/{skill}/` — `{owner/repo}@{skill}` ``), match each plan `TASK GROUP N` to existing `.agents/skills/<skill>/SKILL.md` paths (newly installed and permanent technology/testing skills, excluding `bkit-*` workflow skills) and add `## Skills by Group` to `Output format` using double-backtick spans, keeping total words across `.bkit/core/prompts/*.md` ceiling-neutral
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: read briefed `### Skills to read` `SKILL.md` files not yet logged `SKILL — read:` (plus at most a task-matched linked `.md` file in the same skill folder when `SKILL.md` indexes topic files) before writing tests and append ``SKILL — read: `{path}` `` to `## Test Log`, keeping `Skills` rule absent and `External skills` present
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: read briefed `### Skills to read` `SKILL.md` files not yet logged `SKILL — read:` (plus at most a task-matched linked `.md` file in the same skill folder when `SKILL.md` indexes topic files) before editing source and append ``SKILL — read: `{path}` `` to `## Execution Log`, keeping `Skills` rule absent and `External skills` present
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: read the group's `SKILL.md` files from `### Skills to read` (group mode) or `build-install-skills.md` § `Skills by Group` (`Holistic` mode, when present) not yet logged `SKILL — read:` (plus at most a task-matched linked `.md` file in the same skill folder when `SKILL.md` indexes topic files) before editing source and append ``SKILL — read: `{path}` `` to `## Remediation Log`, keeping `Skills` rule absent and `External skills` present
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update Build Phase scope descriptions for `bkit-build-install-skills`, `bkit-build-plan-tests`, `bkit-build-plan-tasks` and `bkit-build-plan-gaps-remediate` in the same change (`Index updates`)
  - **UPDATE:** `.bkit/instructions.md`: run `pnpm instructions:show --file <basename>` first, define the shared `Skills to read` / `SKILL — read:` prompt clause under `## Clauses`, hand-edit added/removed prompt entries under `## Local Instructions`, and confirm `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports zero drift
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: markdown-invariant test covering `## Skills by Group`, folder-first `## Newly Installed`, `Skills to read`, skip-if-already-logged `SKILL — read:`, and rule placement across the four prompts
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: unit test verifying all five host prompt renderers (`applyEffortRemap` with `substituteWorkflow`, `applyT3`, `applyCodexAgent`, `applyOpencodeAgent`, `applyAntigravityPrompt`) carry `## Skills by Group`, `Skills to read` and `SKILL — read:` across the four build prompts
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Prompts Only and § Before You Save
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: exact `prompts` word ceiling enforced by `pnpm bkit:text:ceiling check`
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection (`External skills` boundary)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** all four prompts carry the group skill mapping / host-neutral file-read + `SKILL — read:` contract without adding `Skills` to subagent prompts, `.bkit/core/.bkit/prompts.md` is updated, `pnpm bkit:text:ceiling check` and `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exit 0, and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/render/hosts.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:` fails on `bkit-build-install-skills.md` lacking `## Skills by Group` and the code-writing prompts lacking `Skills to read` and `SKILL — read:`
    - `.bkit/core/engine/render/hosts.test.ts` `renders build skill-mapping and SKILL — read instructions across all five hosts` fails on the rendered Claude, Cursor, Codex, OpenCode and Antigravity build prompts lacking `## Skills by Group` and `SKILL — read:`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Wire pre-prune recommendations and summary refresh into `bkit-ship.md` Step 7 and update `bkit-build.md` Gate 6 and Step 10 — gaps carried by TASK 10
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: in `Step 7 — Prune Skills`, run `bkit skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"` (warn and continue on non-zero exit) and narrate recommendations before `bkit skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"` (preserving ``**If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.`` verbatim), pass `--artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"` to `steps finish --step=ship-prune-skills` only when non-empty via an explicit POSIX `if [ -s ... ]; then ...; else ...; fi` block (or markdown `**If**` / `**Else**` arms, never unquoted `$ARTIFACT_FLAG`), and refresh `ship-summary.md` via `bkit workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER}` (warn and continue on non-zero exit) while keeping `workflows` word count ceiling-neutral
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: update `Gate 6 — Install Skills` (`:679`) checklist item to cover per-group skill mapping in `build-install-skills.md`, and add `docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` (if present) to Step 10 sub-step 10's Holistic `@bkit-build-plan-gaps-remediate` `Read:` line (`:1048`)
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update `/bkit-build` Steps 6, 7, 10 and 15 and `/bkit-ship` Step 7 notes in the same change (`Index updates`)
  - **UPDATE:** `.bkit/instructions.md`: run `pnpm instructions:show --file bkit-ship.md` and `pnpm instructions:show --file bkit-build.md` first, hand-edit `#### bkit-ship` and `#### bkit-build` entries under `## Local Instructions` for the changed/added lines, and confirm `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: invariant test verifying `bkit-ship.md` Step 7 order (`skills recommend` → `skills prune --artifact` → `steps finish` → `workflows summary --workflow=ship`), warn-and-continue guards, and preserved `CANONICAL_SHIP_STEP_KEYS`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add `bkit-build.md` Gate 6 + Step 10 Holistic `Read:` test, and update `summary step` (`:2118-2132`) so `ship` allows exactly 2 `workflows summary --workflow=ship` calls (Step 6 + Step 7 post-prune refresh) while still requiring 1 `steps finish --step=ship-summary` and 1 call for every other phase
  - **READ:** `CANONICAL_SHIP_STEP_KEYS` in `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: canonical 12 `ship-*` step keys
  - **READ:** `.bkit/authoring.md`: § Workflows Only and § Before You Save
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: exact `workflows` word ceiling enforced by `pnpm bkit:text:ceiling check`
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** `bkit-ship.md` Step 7 runs `skills recommend` before `skills prune --artifact` with warn-and-continue guards and refreshes `ship-summary.md`, `bkit-build.md` Gate 6 and Step 10 Holistic `Read:` carry `build-install-skills.md`, `.bkit/core/.bkit/workflows.md` and `.bkit/instructions.md` are updated (`pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm bkit:text:ceiling check` exit 0), and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md` fails on `bkit-ship.md` Step 7 lacking `skills recommend`, `--artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"` and the post-prune `workflows summary --workflow=ship` call
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md` fails on `bkit-build.md` Gate 6 lacking group skill mapping and Step 10's Holistic `Read:` line omitting `build-install-skills.md`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Update `docs/testing.md`, regenerate `dist/` and all five host mirrors, and close the `docs/failures.jsonl` row — gaps carried by TASK 11
  - **UPDATE:** `docs/testing.md`: update test-inventory rows for `context.test.ts`, `skills.test.ts`, `summary.test.ts`, `hosts.test.ts`, `workflow-shape.test.ts` and `ship-invariants.test.ts`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: updated by `pnpm bkit:generate` and reviewed via `git diff` to confirm only the Gate 6 and Step 10 `Read:` changes appear
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: updated by `pnpm bkit:generate` and reviewed via `git diff` to confirm only the Step 7 recommend/prune/summary changes appear
  - **UPDATE:** `docs/failures.jsonl`: append one same-key `CLOSED` row for `build-installs-skills-that-no-code-writing-agent-is-told-to-open` (`severity: "MEDIUM"`, `remediation` citing Step 6 `## Skills by Group` → `bkit context brief` `### Skills to read` → file reads + `SKILL — read:` across all five hosts and Ship Step 7 `bkit skills recommend`) via `bkit ledgers append --ledger=failures`
  - **READ:** `docs/technology.md`: canonical sources and `bkit:generate` mirror conventions
  - **READ:** `.bkit/jsonl.md`: § Write Idiom and § Updating a Row
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `pnpm bkit:generate` exits 0 (rebuilding `dist/`, mirroring `.bkit/cli.md`, `.bkit/prompts.md` and `.bkit/workflows.md`, confirming `.bkit/instructions.md` stays zero-drift without hand-edit regressions, updating reviewed `bkit-{build,ship}.none.txt` snapshots, leaving `git diff -- docs/capabilities.md DETAILS.md` clean, and rendering prompt/workflow copies across `.claude/`, `.cursor/`, `.codex/`, `.opencode/` and `.agents/`), `node dist/cli.js check` exits 0, `node dist/cli.js ledgers query --ledger=failures --key=build-installs-skills-that-no-code-writing-agent-is-told-to-open` reports `status: CLOSED`, and `pnpm bkit:test:file .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/render/hosts.test.ts` passes
  - **TEST FIRST:** n/a — documentation updates, generated mirror sync and failure-ledger closure

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Skill paths, recommendation evidence and ship reporting

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Accept every valid group mapping
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.ts`: Parse bare and backticked paths separated by commas or spaces. Permit dotted names, deduplicate existing paths and reject traversal, missing files and workflow skills.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: Keep valid dotted paths in group evidence.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.test.ts`: Add the regression case below.
  - **READ:** `docs/plans/202612/1127-build-agents-read-plan.md`: § Architecture & Component Changes and the original task contract.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Code and test briefs preserve valid paths in order and exclude unsafe entries.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `accepts mixed bare and quoted dotted group paths while rejecting traversal` fails on bare paths and dotted names disappearing

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Read only the current install shape and safe linked skill paths
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.ts`: Make `priorBuildInstalls` read only the pinned `` - `.agents/skills/{skill}/` — `{owner/repo}@{skill}` `` bullet and remove the older-layout fallbacks (prose, tables, bare package lines, column-0 slug bullets, folders without the trailing slash). Make `readSkillsInBuild` ignore paths with a `..` segment or outside `.agents/skills/<skill>/`. Apply the dotted name grammar to installs, read logs and resumed report rows. Ignore indented sub-bullets and unrelated logs.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.test.ts`: Replace the test `retains dotted skill rows and recognizes historical folders and linked Markdown reads` with the first test below, rewrite TASK 2's earlier-build test to the pinned shape, add the dot-dot test, and remove the assertions that older layouts count.
  - **READ:** `docs/plans/202612/1127-build-agents-read-plan.md`: § Architecture & Component Changes, § Edge Cases and the original task contract.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** Pinned install bullets, linked Markdown reads and resumed dotted rows keep their skill identity. Older layouts, dot-dot paths and paths outside the skill folder count as no evidence.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `retains dotted skill rows from current install bullets and linked Markdown reads` fails on prose or slash-less folders from older layouts still counting as earlier installs
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `recommends permanent when an earlier feature build-install-skills.md installed the skill` fails on tables, bare package lines and slug bullets still marking the skill `recommend permanent`
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `ignores linked skill reads with dot-dot segments or paths outside the skill folder` fails on `.agents/skills/x/../../foo.md` being counted as a read of skill `x`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Return recommendations with an optional report
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.ts`: Implement the planned recommend result and optional artifact. Skip evaluation without the registry. Keep prune output unchanged.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: Sync the command contract with pnpm cli:sync.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.test.ts`: Add the regression case below.
  - **READ:** `docs/plans/202612/1127-build-agents-read-plan.md`: § Architecture & Component Changes and the original task contract.
  - **DEPENDS ON:** 7
  - **DONE WHEN:** The CLI returns recommendations and skipped with or without a report, emits the planned missing-registry warning and optional skip line, and leaves installed skills untouched.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `returns structured recommendations without an artifact and skips a missing registry` fails on a required artifact or missing no-registry result

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Keep both sources of recommendation evidence
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.ts`: Retain sorted unique priorBuilds and readLogs per skill. Show both when present and preserve pruned evidence on resume.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.test.ts`: Replace the test `reports both prior build identifiers and current log filenames on resume` with the test below, whose earlier-build fixtures use the pinned install bullet.
  - **READ:** `docs/plans/202612/1127-build-agents-read-plan.md`: § Architecture & Component Changes and the original task contract.
  - **DEPENDS ON:** 8
  - **DONE WHEN:** The structured results and report identify all matching earlier builds and current read logs, without duplicate evidence or reads from unrelated files.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `reports both prior build identifiers from current install bullets and current log filenames on resume` fails on a generic reason that omits source identifiers

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [x] **TASK 10:** Verify all ship steps and report current recommendations
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: Take over only the named test. Recognize actual start and setup rows, steps finish and workflows close. Keep all twelve canonical keys and all other assertions.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: Keep Step 6 unchanged. In Step 7 report each current recommendation and reason only after a successful evaluation (exit 0 and `skipped` null), using the two-branch `Route` that ends in `Else`. Warn and continue on a failed or skipped evaluation, and after a summary-refresh warning. Distinguish missing registry from other nonblocking failures, and never report stale results. Preserve the checks and finish failure path. The workflows ceiling stays at 58,564 words (owner-approved, Q57); no other workflow text changes to fit it.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: Sync the Step 7 catalog.
  - **UPDATE:** `.bkit/instructions.md`: Sync the scoped workflow wording.
  - **READ:** `docs/plans/202612/1127-build-agents-read-plan.md`: § Architecture & Component Changes and the original task contract.
  - **DEPENDS ON:** 9
  - **DONE WHEN:** The original test covers all twelve actual steps without altering lifecycle commands. Step 7 uses the structured result, reports recommendations only after a successful evaluation, and warns without stopping on a failed or skipped evaluation or a summary failure. `pnpm bkit:text:ceiling check` exits 0 with workflows at 58,564.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md` fails on only nine lifecycle keys being recognized
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `reports current recommendations and reasons only on successful evaluation` fails on unconditional narration after failure or skip

<!-- bkit:task 10 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Build writer contracts and verified closure

<!-- bkit:task 11 start -->

- [x] **TASK 11:** Verify skill logging and close the original failure
  - **UPDATE:** `.bkit/core/prompts/bkit-build-install-skills.md`: Apply the skill mapping and read contracts in the plan.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: Apply the skill mapping and read contracts in the plan.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: Apply the skill mapping and read contracts in the plan.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: Apply the skill mapping and read contracts in the plan (owner-approved in § Breaking Changes & Naming Review `Sensitive-file changes`). Keep the restored Process step 4 instruction (Q77, Q81) to read a supplied holistic gate log and count each failure in it as one gap, with the verify-report, task-read and group-gate behaviour unchanged.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Split the Gate 6 installation and group mapping checks (owner-approved in § Breaking Changes & Naming Review `Sensitive-file changes`).
  - **UPDATE:** `.bkit/instructions.md`: Share skill instructions with slots for log scope.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: Sync the prompt catalog.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: Sync the build catalog.
  - **UPDATE:** `docs/testing.md`: Update affected inventory entries.
  - **UPDATE:** `docs/failures.jsonl`: After proof, append the same-key CLOSED row specified in Task 5.
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: Add the regression case below.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: Add the regression case below.
  - **READ:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: the holistic gate log assertion (`:667`) that must stay unchanged and green.
  - **READ:** `docs/plans/202612/1127-build-agents-read-plan.md`: § Architecture & Component Changes and the original task contract.
  - **DEPENDS ON:** 10
  - **DONE WHEN:** The installer retains eligibility exclusions and accurate counts and maps every group. Writers read only open tasks’ skills before edits, never execute scripts and read at most one matching linked Markdown file per skill. Holistic remediation selects the gap’s group and skips paths logged in this or earlier remediation rounds. Each output block shows the literal column-zero SKILL — read: line with a backticked path. All five hosts, catalogs, generated snapshots and affected tests pass before the original failure is closed. `local-gate-audit.test.ts` passes unchanged. `pnpm bkit:text:ceiling check` exits 0; genuine new wording is raised only through the owner's own `update` command at review, and no other text is trimmed to fit.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `renders column-zero skill read examples and scoped read instructions for every build writer` fails on missing output examples or incomplete log scopes
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `checks installation and group mapping separately at Gate 6` fails on a single combined gate item

<!-- bkit:task 11 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 1 findings

<!-- bkit:task 12 start -->

- [x] **TASK 12:** An earlier build's pinned install bullet for a skill whose id has spaces (`anthropics/claude-code@Hook Development`) counts as no earlier install, so ship Step 7 marks the skill `don't promote`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/skills.ts:58` · **Round:** 1
  - **DONE WHEN:** `priorBuildInstalls` counts a column-0 pinned bullet whose `{owner/repo}@{skill}` span contains spaces, and still ignores indented sub-bullets, folders without the trailing slash, prose and slug bullets
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `counts a pinned install bullet whose skill id contains spaces as an earlier install` fails on `priorBuildInstalls` returning an empty set for ``- `.agents/skills/hook-development/` — `anthropics/claude-code@Hook Development` ``

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** A HANDOVER re-run, a red-report retry or a later remediation round starts a fresh subagent that skips every skill path an earlier instance logged, so it edits code without ever reading the skill while the log and `build-summary.md` report the skill as read
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/prompts/bkit-build-plan-tasks.md:94` · **Round:** 1
  - **DONE WHEN:** The `build-skill-reads` clause and all three writer prompts, in source and in all five host renders, tell each invocation to read every briefed `SKILL.md` path before its first edit, even when an earlier invocation's log or an earlier remediation round's log records `SKILL — read:` for it, and to append one `SKILL — read:` line per path per invocation; no prompt tells the agent to skip a path an earlier invocation logged; `build-summary.md` still lists each read path once per group
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build writers re-read briefed skills in each fresh invocation` fails on the three writer prompts skipping paths "not yet logged `SKILL — read:`" in a log that earlier invocations wrote
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:` fails on the code-writing prompts still requiring `not yet logged` or `already logged` skip wording instead of a once-per-invocation read

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** An installer line such as `- Group 1 (Engine): ...` or `- TASK GROUP 1: ...` matches neither parser, so every brief tells the writers `None.` under Skills to read and the build summary drops `## Skills`, with no warning anywhere
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1205` · **Round:** 1
  - **DONE WHEN:** A mapping line that names the group with extra text before the colon still yields its paths in both `context.ts` and `summary.ts`, and `context brief` prints a stderr warning naming `build-install-skills.md` when the file exists but its `## Skills by Group` section is missing or holds no parseable group line
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `keeps skill paths from a titled group line and warns when Skills by Group has no parseable line` fails on `skills` = `[]` and an empty stderr for ``- Group 2 (Engine): `.agents/skills/vitest/SKILL.md` ``

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** When `skills recommend` exits non-zero and Step 7 continues as its Route allows, `skills prune --artifact` records every removed skill as `don't promote` with the reason `No prior installation or current build read`, although nothing was evaluated
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/skills.ts:306` · **Round:** 1
  - **DONE WHEN:** A row that prune creates without a prior recommendation says no recommendation was evaluated (for example `not evaluated`, with a reason naming the missing recommend run) instead of `don't promote`, and rows that recommend wrote keep their recommendation and reason
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `marks a pruned skill without a recommendation row as not evaluated` fails on prune writing `| read-me | pruned | don't promote | No prior installation or current build read |` for a skill that `build-plan-tasks-1-log.md` logged `SKILL — read:`

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** A `ship-prune-skills.md` whose table a formatter pads (`| a-good | pruned                   |`) parses to no rows, so a Step 3–10 ship resume rewrites the report without its `pruned` rows and `ship-summary.md` loses their recommendations
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/skills.ts:113` · **Round:** 1
  - **DONE WHEN:** `reportRows` trims cell padding and skips a `<!-- prettier-ignore -->` line, and `writeReport` puts `<!-- prettier-ignore -->` directly above the table, so a padded report keeps every row on resume
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `keeps pruned rows from a padded report on resume` fails on `skills recommend --artifact` rewriting a report whose only row is a padded `pruned` row as `None.`

<!-- bkit:task 16 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 1 findings

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** An unvetted personal-repo skill can be installed at Step 6 and then read as guidance by the code-writing agents, because the installer prompt dropped its "never accept an unverified personal repo" rule in the same change that starts feeding installed skills to those agents
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-install-skills.md:50` · **Round:** 1
  - **DONE WHEN:** Step 6 of `.bkit/core/prompts/bkit-build-install-skills.md` again accepts a candidate only when an official publisher ships it, or when it has at least 1000 installs and its repo has at least 100 stars, and never from an unverified personal repo, matching `.agents/skills.md`; the `.bkit/instructions.md` local entry and all five host mirrors carry the same text; a test pins it; `pnpm bkit:text:ceiling check` exits 0 after the owner's own `pnpm bkit:text:ceiling update` (the Task 11 ceiling rule, answered in `build-decision-1-3.md` Q1), with no other text trimmed to fit
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build-install-skills keeps the full third-party skill quality bar` fails on Step 6 lacking `Never accept an unverified personal repo` and the exclusive `only when` acceptance rule

<!-- bkit:task 17 end -->
<!-- bkit:task 18 start -->

- [ ] **TASK 18:** A `bkit-*` workflow skill or a non-skill path written into `## Skills by Group` reaches the holistic remediation agent unchecked, because Holistic mode reads the raw mapping instead of the `parseGroupSkills`-validated paths group briefs get
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:88` · **Round:** 1
  - **DONE WHEN:** Holistic remediation reads only skill paths the engine has validated with the `parseGroupSkills` rules (for example the gap's group brief `### Skills to read`), never a raw `Skills by Group` entry, so a `bkit-*`, traversal, non-skill or missing path in `build-install-skills.md` reaches no remediation agent; decision `1127-build-skills-read-by-path-via-brief` is updated if the holistic source changes; the TASK 4 test `bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md` is taken over if its `Read:` assertion changes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `holistic remediation reads only engine-validated skill paths` fails on the gaps-remediate Holistic line taking paths straight from `build-install-skills.md` § `Skills by Group`

<!-- bkit:task 18 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Planned tests the build took over

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** Take over `renders column-zero skill read examples and scoped read instructions for every build writer` from TASK 11
  - **DONE WHEN:** `.bkit/core/engine/render/hosts.test.ts` `renders column-zero skill read examples and scoped read instructions for every build writer` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `renders column-zero skill read examples and scoped read instructions for every build writer` fails until the change that contradicts it exists: build-plan-gaps-remediate in group 4 changed the recorded planned test from TASK 11 at blob 411ef1562bf1395ea08599056b30099260e6d00c

<!-- bkit:task 19 end -->

<!-- bkit:group 6 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `node dist/cli.js check` pass.
- [ ] **Build Configuration:** `tsconfig.json` compiles `.bkit/core/engine/` to `dist/` while excluding `*.test.ts` and `*.integration.test.ts` (`tsconfig.test.json` type-checks test files), verified by `pnpm typecheck` and `pnpm bkit:check:dist`.
- [ ] **Unit — Brief & Summary Skill Handoff (`.bkit/core/engine/commands/workflow/context.test.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`, `.bkit/core/engine/tools/cli-doc.test.ts`):** covers `parseGroupSkills` path validation, `### Skills to read` rendering outside `workBytes` in code and test briefs, `skills` output parity, and `## Skills` / `## Pruned Skills` summary sections (with `design`/`plan`/`debug` regression checks) in isolated temporary directories.
- [ ] **Unit — Ship Skill Promotion & Prune (`.bkit/core/engine/commands/workflow/skills.test.ts`):** covers `bkit skills recommend` real historical `build-install-skills.md` detection, current-build `SKILL — read:` detection, Step 3–10 resume preservation, missing `.agents/skills.md` handling, and `bkit skills prune --artifact` with stubbed `npx skills`.
- [ ] **Unit — Prompt, Workflow, Instructions & Host-Render Invariants (`.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`, `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`, `.bkit/core/engine/render/hosts.test.ts`):** verifies prompt/workflow contracts, canonical 12 `ship-*` step keys, two-call `ship` summary invariant, instruction coverage, word-ceiling parity, and rendered prompt copies across Claude Code, Cursor, Codex, OpenCode and Antigravity.
- [ ] **Run all tests:** `pnpm test:coverage:unit` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** On a scratch consumer checkout after `pnpm build`, install `bkit`, create a sample two-group plan and `docs/plans/202612/logs/1-demo/build-install-skills.md` with `## Skills by Group`, run `node dist/cli.js context brief --plan=docs/plans/202612/1-demo-plan.md --next --dir=docs/plans/202612/logs/1-demo`, and inspect `build-brief-1-1.md` to confirm `### Skills to read` sits under `## Where it fits` (outside `workBytes`) and lists only existing `.agents/skills/<skill>/SKILL.md` files.
- [ ] **Step 2:** In the same scratch checkout, inspect the installed copies of `bkit-build-install-skills` and `bkit-build-plan-tasks` across `.claude/agents/`, `.cursor/agents/`, `.codex/agents/`, `.opencode/agents/` and `.agents/plugins/bkit/agents/` to confirm all five host mirrors carry `## Skills by Group`, `Skills to read` and `SKILL — read:`.
- [ ] **Step 3:** In the same scratch checkout with an unlisted skill in `.agents/skills/` and a prior feature's `build-install-skills.md` recording it under `## Newly Installed`, run `node dist/cli.js skills recommend --fid=1-demo --month=202612 --artifact=docs/plans/202612/logs/1-demo/ship-prune-skills.md` followed by `node dist/cli.js skills prune --artifact=docs/plans/202612/logs/1-demo/ship-prune-skills.md`, re-run `skills recommend --artifact=...` once more to simulate a Step 3–10 resume, and confirm `ship-prune-skills.md` still marks the skill `recommend permanent` and `pruned` while `.agents/skills.md` is unchanged.
