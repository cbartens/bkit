Verdict: FAIL
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL`: the cause is pinned to `loggedDone` in `.bkit/core/engine/commands/workflow/context.ts:1097-1103` and reproduced offline in a scratch copy of the logs folder; the fix is concrete and was simulated end to end.

## CI Run

NOT CHECKED: this is a local workflow routing stop at Step 7 sub-step 1 (`context brief --next`). No CI run is involved; the routing reproduces offline.

## Prior Attempts Reviewed

None. No `Repeat tests` were supplied. `manager-diagnose-1.md` (changed-tests gate held) and `manager-diagnose-2.md` (resume rebase conflict in `hosts.test.ts`) diagnose different failures; neither touched the Group 2 tasks log or the brief routing.

## Prior Knowledge

- 1037-tasks-open-counts-a-ticked-task-as-done (decision): `bkit tasks open` and `bkit context brief --next` share one "done" rule (ticked `[x]`, or a closing line in the tasks log) — applied as the reason the two-line removal changes both readers the same way.
- 903-fix-now-rewrites-challenge-task-in-place (decision), with its workflow carrier `.bkit/core/workflows/bkit-build.md:322`: an in-place task rewrite is designed only for a task "with no `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md`"; a task that has one gets a new task block instead — applied as evidence that an in-place revision of DONE-logged Tasks 7 and 9 sits outside the engine's designed paths, so a hand repair is needed.
- Knowledge ledger: 157 ACTIVE rows, coverage `clean`, `nextCursor` null. No row matches stale DONE lines after a plan revision or task reopening.
- Decisions ledger: 1037 ACTIVE rows over 6 pages, last page coverage `clean`. Only the two rows above match.
- Reverted commits: none touch `context.ts`, `tasks.ts`, `plan-blocks.ts` or this logs folder (known hit `73e6b09b3 Revert ...` confirms the search works; a second search of 32+ commits on those files for revert/undo wording returned 0). The repository is not shallow.
- Web research not run: the cause is internal engine routing reproduced locally; no third-party, vendor or toolchain signal is involved.

## Related Issues

None. Checked with `gh issue list -R cbartens/bkit --state all --search "DONE TASK log reopen in:title,body"` and `--search "plan revised done task brief next"`; no result concerns DONE lines surviving an in-place plan revision.

## Failures

One routing failure: Step 7 sub-step 1 `context brief --next` returned `group: 3` (`build-brief-3-1.md`, untracked) although Group 2 has no `build-plan-tasks` `step-done` row, no verify and no group gate in `status.jsonl`, and the plan has Tasks 6-10 unticked.

The observed facts, each checked:

1. `build-plan-tasks-2-log.md` holds `Verdict: HANDOVER` and `DONE — TASK 6` .. `DONE — TASK 10`. It was committed by `50d0e2fbd` (2026-12-24 20:20 +1000, "carry the build record left uncommitted"). The text was written by the earlier worker; the code it describes landed in `482902a23` (worktree-setup directed fix).
2. `1d7130580` (2026-12-24 22:32 +1000) revised Group 2 in place: TASK 7 (new title, UPDATE, DONE WHEN, 3 TEST FIRST tests) and TASK 9 (UPDATE, renamed TEST FIRST test). Tasks 6, 8 and 10 blocks are unchanged.
3. A tests-only brief for group 2 lists 4 tests: TASK 7's three and TASK 9's renamed one. Reproduced (`tests: 4`, `tasks: [7, 9]`).
4. `tasks takeover --pending` prints `pending: null` (row recorded in `status.jsonl` at 12:47:25Z).
5. `bkit tasks` has the verbs `tick`, `open`, `takeover` and `currency` only (`.bkit/cli.md:393-404`, `tasks.ts:698-854`); none reopens a DONE task.

A related stale input that the question did not name: `build-brief-2-1.md` (tracked, 2026-12-22, `9f52e4479`) still carries the old TASK 7 and TASK 9 blocks and the old `skills.ts` Architecture entry. Group 2's verify and gaps-remediate steps read every `build-brief-2-*.md`.

## Root Cause

**Proximate cause (answer to question 1: yes).** `context brief` computes `done = loggedDone(dir)` (`context.ts:1759`), which reads every `build-plan-(tasks|execute)-*-log.md` in the folder (`context.ts:1069`, `1097-1103`) through `doneTasks` (`plan-blocks.ts:752-757`, regex `^(?:DONE)\s*[—–-]+\s*TASK\s+(\d+)\b`). A task counts as done when `t.done || done.has(t.task)` (`context.ts:1760`), and `--next` picks the first group with a task that is not done (`context.ts:1763`). All five Group 2 tasks have a DONE line, so Group 2 is skipped and Group 3 is chosen. `tasks open` applies the same rule with `DONE` and `BLOCKED` (`tasks.ts:799-800`), and reproduces `tasks: []`, `handover: false`.

**Design fragility.** A DONE line is not tied to the version of the task text it satisfied. Revising a task in place after its DONE line leaves a claim the engine trusts and nothing re-checks. Plan Current (`build-plan-current.md`, `Affected: 1`, TASK 4 only) and `tasks currency` compare code paths, not task text against DONE lines. Nothing reopens a DONE task: there is no verb for it, and `doneTasks` has no way to cancel a line.

**Contributing factors.**

- The earlier Group 2 code worker stopped at HANDOVER with every task logged, before its `steps finish`. No verify ran, so nothing ticked or judged the tasks before the plan changed under them.
- The verify and gaps-remediate steps read every brief for the group (`bkit-build.md:834`, `:954`), and the verify prompt treats "The supplied briefs' task blocks" as the work (`bkit-build-plan-verify.md:71`). After the fix there are two contradictory TASK 7 contracts: `build-brief-2-1.md:73` "Historical folders with or without a slash ... retain their skill identity" against the new brief's "Older layouts, dot-dot paths and paths outside the skill folder count as no evidence."

**Answer to question 2: yes, with one more step needed.** Removing ONLY `DONE — TASK 7` and `DONE — TASK 9` was simulated in a scratch copy. `--next` then returns `group: 2`, `tasks: [7, 9]`, `tests: 4`; the brief shows Tasks 6, 8 and 10 as `done`; `tasks open --group=2` returns `tasks: [7, 9]`, `handover: true`. None of the other log readers breaks (see Blast Radius). But that change alone leaves the stale `build-brief-2-1.md` contradicting the new brief for the group's verifier. It has to be paired with a Deviations note.

**Answer to question 3: no engine route.** The four `tasks` verbs cannot reopen a task. `doneTasks` counts any DONE line and has no cancelling verb. `context brief --group=2` filters by the same `loggedDone` (simulated: `tasks: []`, `tests: 0`). The Fix-now in-place rewrite is limited to tasks with no DONE line (`bkit-build.md:322`). Minting new tasks instead would change the owner-approved revision (`1d7130580`, Q99-Q102), and Group 2 is already at the 5-task cap. That decision belongs to the owner (Decision order step 1/2), so it is not a valid alternative for the manager.

## Rot Signals

architecture, reliability, observability

- architecture: task completion lives as free-text `DONE — TASK N` lines in an agent log (`plan-blocks.ts:752`), with no tie to the task text version; the plan and the log can disagree silently.
- reliability: no `bkit tasks` verb reopens a DONE task (`tasks.ts:698-854`), so an in-place plan revision of a DONE task needs a hand repair of an append-only log — a defect under the `Runs finish unattended` goal.
- observability: Plan Current reported `Affected: 1` (TASK 4) and nothing flagged that revised Tasks 7 and 9 already carried DONE lines; the mis-route surfaced only as a wrong group number.

## Recommended Remediation

The two-line removal is necessary and correct as far as it goes, but not sufficient on its own (Decision order step 1: the two-line-only option leaves the group verifier with two contradictory Task 7 / Task 9 contracts, so it is incorrect alone). The minimal correct fix is steps 1 and 2 together:

1. `docs/plans/202612/logs/1127-build-agents-read/build-plan-tasks-2-log.md` — with the `Edit` tool, delete exactly these two lines and nothing else (keep `Verdict: HANDOVER`, the headings and the Task 6, 8, 10 lines):
   - `DONE — TASK 7: Preserve valid historical and linked skill paths — skills.test.ts passed all 21 tests (.bkit/core/engine/commands/workflow/skills.ts)`
   - `DONE — TASK 9: Keep both sources of recommendation evidence — prior identifiers and read filenames passed on resume (.bkit/core/engine/commands/workflow/skills.ts)`
   No engine route does this (Root Cause, question 3). This file is a run log, not a sensitive file.
2. Before re-running Step 7 sub-step 1, the worker writes `{SESSION_DIR}/brief-note.md`. This is the workflow's own run-instruction channel (`bkit-build.md:724-725`); `context brief --note-file` renders it as `## Deviations` (`context.ts:1378`) in both the code brief and the tests brief, and the verify prompt judges "the named tasks as those instructions direct" (`bkit-build-plan-verify.md:73`). Suggested text, attributed to the manager rather than the owner: "Manager note: TASK 7 and TASK 9 were revised in place by commit 1d7130580 after an earlier worker logged them DONE. Their task blocks and the `skills.ts` Architecture entry in `build-brief-2-1.md` are superseded: implement, test and judge TASK 7 and TASK 9 only from this brief. TASK 6, TASK 8 and TASK 10 are unchanged and stay done." Keep `build-brief-2-1.md` itself: it is the only brief that carries the Task 6, 8 and 10 blocks the group verifier must judge.
3. Optional hygiene: delete the untracked `docs/plans/202612/logs/1127-build-agents-read/build-brief-3-1.md` that the mis-route wrote. Its work section is byte-identical to a fresh regeneration, so keeping it is harmless; deleting it lets Group 3 start again at `build-brief-3-1.md`. Leave the three uncommitted `engine-call` rows in `status.jsonl` as they are.
4. Resume Step 7 from sub-step 1. Expected: `group: 2`, `tasks: [7, 9]`. Sub-step 2 finds the existing `build-group-start` row for group 2 (2026-12-22T08:14:30Z). Sub-step 3 gives `tests: 4`, so `@bkit-build-plan-tests` writes the 4 tests and `tests red` records them. Then `@bkit-build-plan-tasks` skips Tasks 6, 8 and 10 (`bkit-build-plan-tasks.md:99`) and implements 7 and 9, and Step 8 verifies the whole group.

## Out-of-Scope Recommendations

- `.bkit/core/engine/commands/workflow/tasks.ts` — add an engine verb that reopens a DONE task (for example a `REOPENED — TASK N` line that `doneTasks` honours last-wins), so a plan revision never needs a hand log edit (`Engine over agents`, `Runs finish unattended`).
- `.bkit/core/engine/commands/workflow/plan-blocks.ts` `doneTasks` — needs the matching cancelling semantics if that verb is added; every caller (`context.ts:1101`, `tasks.ts:799`, `open-decision.ts:1012`, `steps.ts:2192`) reads through it.
- Plan Current / `tasks currency` (`tasks.ts:854`) — report a task whose block text changed after its `DONE` line was committed, so an in-place revision is caught at Step 5 instead of as a wrong `--next` group.
- `.bkit/core/workflows/bkit-build.md:834`, `:954` — the verify and gaps-remediate steps glob every brief of the group with no marker for superseded briefs; the brief could carry a plan-text hash so readers can drop stale task blocks.
- `.bkit/core/engine/commands/workflow/steps.ts:2200-2202` — `changingTask` takes the last task in plan order that the whole log records as DONE, not the task this attempt completed. On a resumed group it would attribute a takeover to TASK 10 even when TASK 7's code made the change. This behaviour exists with or without this fix.
- The caller should record the bugs above in `docs/failures.jsonl` (`bkit ledgers append`). This diagnosis was limited to writing the report and did not append them.

## Blast Radius

Removing the two log lines (step 1). Every reader of `build-plan-tasks-2-log.md` or `doneTasks`:

- `context brief --next` / `--group` (`context.ts:1759-1763`): Group 2 with Tasks 7 and 9 open, Tasks 6, 8 and 10 shown done. Intended. Compatible (simulated).
- `tasks open` (`tasks.ts:799-800`): `tasks: [7, 9]`, `handover: true` until the new code worker logs them. Intended. Compatible (simulated).
- `status resume` `groupHandoverClosed` (`open-decision.ts:1005-1014`, `status.ts:1176-1182`): fires only when the last step-done is a `build-plan-tasks` HANDOVER. With 7 and 9 open it correctly does not jump to verify. Compatible.
- `steps finish` code step (`steps.ts:2192-2202`): `changingTask` is TASK 10 whether or not the lines are removed (filtered in plan order). Unchanged. Compatible.
- `tests red` / `tests green` (`tests.ts:3904-3919`): read plan ticks and per-test block hashes, never the log. Unaffected. Tasks 6, 8 and 10 reds stand while their test blocks are unchanged.
- `steps finish --step=build-plan-tests` lock check (`steps.ts:2085-2095`, `tests.ts:960-961`): "a name the plan dropped locks nothing". Replacing the old-name Task 7 and Task 9 tests is not refused. Compatible.
- `bkit-build-plan-tasks.md:99` (agent skip rule): skips 6, 8 and 10, runs 7 and 9. Intended.
- `summary.ts` / `summary-findings.ts`: no `doneTasks` or `DONE — TASK` reader (`git grep -c` exit 1). Unaffected.
- `skills.ts` `readSkillsInBuild`: reads only `SKILL — read:` lines; the log holds none. Unaffected.
- Step 10 holistic verify reads every tasks log (`bkit-build.md:1005`): it sees a consistent log with no second, stale TASK 7 or TASK 9 claim. Compatible.

The stale brief (step 2):

- Group 2 verify and gaps-remediate read `build-brief-2-*.md` (`bkit-build.md:834`, `:954`). With step 1 alone this is an unhandled break: `build-brief-2-1.md:73` and the new brief's TASK 7 DONE WHEN contradict each other. The Deviations note handles it. Compatible once step 2 is applied.

## Suggested Tests

- `.bkit/core/engine/commands/workflow/context.test.ts`: `--next` with a group whose log marks a subset of tasks DONE returns that group with exactly the unlogged tasks open (this pins the behaviour the fix relies on, if no case covers a partial subset after a handover).
- If the reopen verb is built: a test that a reopened task makes `context brief --next`, `tasks open` and `groupHandoverClosed` all count it open, and that a later `DONE` closes it again (last line wins).
- If Plan Current gains the check: a plan whose TASK block text changed after a committed `DONE — TASK N` line is reported as affected.

## Verification Commands

Run these after steps 1-2, from the worktree, in this order:

```bash
grep -n -E '^DONE — TASK' docs/plans/202612/logs/1127-build-agents-read/build-plan-tasks-2-log.md   # expect TASK 6, 8, 10 only
"{BKIT}" tasks open --plan="docs/plans/202612/1127-build-agents-read-plan.md" --group=2 --log="docs/plans/202612/logs/1127-build-agents-read/build-plan-tasks-2-log.md"   # expect tasks: [7, 9], handover: true
"{BKIT}" context brief --plan="docs/plans/202612/1127-build-agents-read-plan.md" --next --dir="docs/plans/202612/logs/1127-build-agents-read" --file="docs/plans/202612/logs/1127-build-agents-read/status.jsonl" --note-file="{SESSION_DIR}/brief-note.md"   # expect group: 2, tasks: [7, 9], artifact build-brief-2-2.md
grep -n '## Deviations' docs/plans/202612/logs/1127-build-agents-read/build-brief-2-2.md   # expect one hit
"{BKIT}" context brief --plan="docs/plans/202612/1127-build-agents-read-plan.md" --group=2 --tests-only --dir="docs/plans/202612/logs/1127-build-agents-read" --file="docs/plans/202612/logs/1127-build-agents-read/status.jsonl" --note-file="{SESSION_DIR}/brief-note.md"   # expect tests: 4, tasks: [7, 9]
```

## Hypotheses

### Hypothesis 1: The DONE lines for Tasks 6-10 in `build-plan-tasks-2-log.md` make `context brief --next` skip Group 2

#### Reason

`--next` returned group 3 while Group 2 is unticked and unverified. The tasks log is the only other "done" signal the brief help names (`context.ts:1704`: "its build-plan-tasks-*-log.md DONE lines mark tasks done").

#### Act

Read `context.ts:1066-1103` and `:1759-1763`, and `plan-blocks.ts:752-757`. Copied the logs folder to a scratch directory and ran `context brief --next` and `tasks open --group=2` against it, with `BKIT_ENGINE_JOURNAL=off` so no row reached the real `status.jsonl`.

#### Observe

```
const done = loggedDone(dir);
const isDone = (t: PlanTaskBlock) => t.done || done.has(t.task);
? blocks.groups.find((g) => g.tasks.some((t) => !isDone(t)))
```

```
== before: brief --next
artifact: .../diag3/before/build-brief-3-1.md
group: 3
tasks:
  - 11
== before: tasks open 2
group: 2
tasks: []
handover: false
```

#### Result

CONFIRMED — every Group 2 task is in `loggedDone`, so the first group with an open task is Group 3.

### Hypothesis 2: Removing only the `DONE — TASK 7` and `DONE — TASK 9` lines routes `--next` to Group 2 with Tasks 7 and 9 open, Tasks 6, 8 and 10 still done

#### Reason

`doneTasks` reads each DONE line independently, so removing two lines should reopen exactly those two tasks.

#### Act

In the scratch copy, `grep -v -E '^DONE — TASK (7|9):'` on the log, then re-ran `context brief --next`, `tasks open --group=2` and `context brief --group=2 --tests-only`.

#### Observe

```
< DONE — TASK 7: Preserve valid historical and linked skill paths — ...
< DONE — TASK 9: Keep both sources of recommendation evidence — ...
== after: brief --next
artifact: .../diag3/after/build-brief-2-1.md
group: 2
tasks:
  - 7
  - 9
tests: 4
== after: tasks open 2
[bkit-tasks] TASK 7 is open
[bkit-tasks] TASK 9 is open
tasks:
  - 7
  - 9
handover: true
```

```
  - TASK 6: Accept every valid group mapping — done
  - TASK 7: Read only the current install shape and safe linked skill paths — open
  - TASK 8: Return recommendations with an optional report — done
  - TASK 9: Keep both sources of recommendation evidence — open
  - TASK 10: Verify all ship steps and report current recommendations — done
```

Tests-only brief: `tests: 4`, `tasks: [7, 9]`, with `- TASK 7 ... recommends permanent when an earlier feature build-install-skills.md installed the skill — taken over from TASK 2`.

#### Result

CONFIRMED — the two-line removal produces exactly the intended routing for both readers that decide whether a task is open.

### Hypothesis 3: The two-line removal breaks another reader of the log (steps finish, status resume, tests red/green, summary, skills)

#### Reason

The caller asked for this check, and `doneTasks` has five callers.

#### Act

`git grep` for `doneTasks(` and `build-plan-tasks` across `.bkit/core/engine/**/*.ts`, then read `steps.ts:2183-2232`, `open-decision.ts:995-1014`, `status.ts:1170-1182`, `tests.ts:3904-3919` and `tests.ts:950-964`. Also ran `git grep -c "doneTasks\|DONE — TASK"` on `summary.ts` and `summary-findings.ts`; the same pattern finds `context.ts`, which confirms the search works.

#### Observe

`steps.ts:2200`: `planBlocks.tasks.filter((t) => t.group === group && completed.includes(t.task)).at(-1)?.task` — the result is TASK 10 with or without the removal.
`open-decision.ts:1012`: `const closed = new Set(doneTasks(fs.readFileSync(logFile, "utf-8"), ["DONE", "BLOCKED"]));`, used only when `resumed.after === "build-plan-tasks"`.
`tests.ts:3904`: `const done = new Set(parsed.tasks.filter((t) => t.done).map((t) => t.task));` — ticks only, no log.
`tests.ts:960`: "With `plan` (the plan's text), only tests a `TEST FIRST` line still names are checked: a name the plan dropped locks nothing."
`summary readers exit 1` (no match).

#### Result

REFUTED — no reader of the log breaks; each behaves as intended or is unchanged.

### Hypothesis 4: An engine route reopens a DONE task without a hand edit

#### Reason

The workflow prefers engine verbs over hand edits (`Engine over agents`).

#### Act

Listed the `tasks` verbs (`tasks.ts:698-854`, `.bkit/cli.md:393-404`), read `doneTasks` for a cancelling verb, ran `context brief --group=2` (explicit group) on the unedited scratch copy, and read the Fix-now in-place rule at `bkit-build.md:322`.

#### Observe

Verbs: `tick`, `open`, `takeover`, `currency`.
`--group=2` before the edit: `group: 2`, `tasks: []`, `tests: 0`, `workBytes: 12`.
`bkit-build.md:322`: "**If** the item is a `Sensitive files` gap on an unticked `TASK {N}` with no `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}` in place"; otherwise "write a new task block".

#### Result

REFUTED — no engine route reopens a DONE task. Minting new tasks would change the owner-approved revision and exceed Group 2's 5-task cap, so the hand edit is the only route open to the manager.

### Hypothesis 5: After the two-line removal, the stale `build-brief-2-1.md` gives the Group 2 verifier contradictory Task 7 and Task 9 contracts

#### Reason

Step 8 and Step 9 read `glob build-brief-{GROUP}-*.md` (`bkit-build.md:834`, `:954`). `build-brief-2-1.md` was written on 2026-12-22, before `1d7130580`.

#### Act

Grepped the DONE WHEN lines in the tracked `build-brief-2-1.md` and in a scratch regeneration (`build-brief-2-2.md`, next to a copy of 2-1). Read `bkit-build-plan-verify.md:66-76`. Rendered a scratch `--note-file` to confirm the `## Deviations` section.

#### Observe

```
build-brief-2-1.md:73:  - **DONE WHEN:** Historical folders with or without a slash, linked Markdown reads and resumed dotted rows retain their skill identity.
scratch:build-brief-2-2.md:65:  - **DONE WHEN:** Pinned install bullets, linked Markdown reads and resumed dotted rows keep their skill identity. Older layouts, dot-dot paths and paths outside the skill folder count as no evidence.
```

`bkit-build-plan-verify.md:71`: "The supplied briefs' task blocks are the work." `:73`: "**If** a brief has `Deviations` → judge the named tasks as those instructions direct."
Scratch brief tail: `## Deviations` followed by the note text.

#### Result

CONFIRMED — the two-line removal alone leaves the verifier two opposite Task 7 contracts. A Deviations note through `{SESSION_DIR}/brief-note.md` marks the 2-1 blocks as superseded, while 2-1 stays as the only carrier of the Task 6, 8 and 10 blocks.
