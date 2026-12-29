## Session Prompt — this run's, newer than everything below

/bkit-build #1300 publish=false

## Issue description — oldest

### Narrative

In a managed run, the manager answers a worker's decision pause with one command, and the run records that the manager decided and by which step, or refuses when only the owner may answer.

### Success Criteria

1. `bkit decisions apply --by=manager` records the manager's chosen option as a `decision-answer` row with `by: manager`, the deciding `step`, and `goal` when step 6 decided.
2. `--by=manager` refuses an owner-only point or option, including `build.plan` and any unclassified point, writes nothing and names the point.
3. Every `decision-answer` row's `by` is `owner`, `manager` or `worker`, and no `ask: true` point gets `why: ask:false`.
4. Owner-only readers (ship's confirmation lines, `UNSETTLED`, `CHECK_HARM`) still ignore manager rows, while a manager `Try again` continues a loop.
5. `bkit decisions answers` honours a `by: manager` row only inside an active managed run bound to the FID.

_The owner accepted this wording on 24 December 2026 (Q106). The bug report below stays as background._

### Failing test or CI run

none yet

### What happened

In a managed run (one where `/bkit-manage` starts and watches the workflow sessions), the manager may answer some workflow questions itself. The rules say how to record that answer: `.agents/rules.md:166` § Orchestrator Rules **Decide or ask** says to "Record `by: manager` with the deciding `step` and any deciding `goal` as an assumption instead of `by: owner`". [#1193 — Status rows: one set of types for owner and manager directions](https://github.com/cbartens/bkit/issues/1193) settled `by` as the "who decided" field, with the values `owner | manager`.

No command can write that record. `bkit decisions apply` in `.bkit/core/engine/commands/workflow/decisions.ts` takes three `--by` values only:

- `--by=headless` (`:1366-1444`) needs `--point` to be a `build.*` point (`:1367-1371`). It takes each question's recommended option and writes nothing else: an `Accept` becomes `Accept (assumed)` (`applyRecommendations`, `:456-497`). So it cannot record a manager who picks an option other than the one recommended.
- `--by=owner` records the answer as the owner's (`:1490-1625`).
- `--by=rerun` answers only the loop question of a failed-gate pause with `Try again` (`answerRerun`, `:413-439`).
- Any other value fails with "--by must be headless, owner or rerun" (`:1469-1470`).

`bkit decisions record` (`:1115-1295`) takes no `--by` flag and writes no `by` field. It sets `why` from the runtime alone (`:1228-1235`).

So a worker that has a manager's answer to record has two ways, and both are wrong:

1. Write a separate `owner-answer` row with `by: manager` through `bkit status row` (allowed since #1193, `.bkit/core/engine/ledgers/status.ts:866-872`), then record the choice itself with `--by=headless`. The choice then reads as the workflow agent's own assumed answer, labelled `headless`, and it only works when the manager picked the recommended option.
2. Use `--by=owner`. That records the manager's choice as the owner's, which `Decide or ask` and #1193 forbid ("The manager never records as the owner").

Builds [#1288 — OpenCode v2 plugins miss read path, repo cwd and compaction](https://github.com/cbartens/bkit/issues/1288) and [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046) both took way 1 at their plan review on 2026-12-21 (rows stamped 2026-12-20 22:26-22:27 UTC). Each `status.jsonl` holds, at lines 28-29:

```json
{"type":"owner-answer","workflow":"build","at":"2026-12-20T22:27:12Z","by":"manager","step":3,"reason":"#688 landed; plan updated to measure Antigravity"}
{"workflow":"build",...,"type":"decision-answer","q":1,"answer":"Accept (assumed) — the plan is ready to build and stays unblocked (ask:false, LOCAL, 2026-12-20)","by":"headless","assumed":true,"runtime":"LOCAL","step":5,"point":"build.plan","why":"ask:false",...}
```

That pair shows three wrong things:

- **Who decided is lost on the decision row.** The `decision-answer` row says `headless`, step 5. The manager decided by step 3. Only the separate `owner-answer` row says so.
- **`why: ask:false` is false.** `build.plan` has `ask: true` in `package.json` (`bkit.workflows.build.plan`) and in `.bkit/core/.bkit/workflows.md:1041`. `apply --by=headless` writes `ask:false` for every run outside GitHub Actions, without reading the point's setting (`decisions.ts:1410-1412`).
- **The manager answered an owner-only point, and nothing stopped it.** `.bkit/core/.bkit/workflows.md:1135` puts `ask:build.plan` in Group 4 ("Owner only, always", `:1083`). With no manager path in the engine, there is no place where such an answer could be refused.

### What should happen

- `bkit decisions apply --by=manager` exists. It records the manager's chosen option (not only the recommended one) as a `decision-answer` row with `by: manager`, the deciding `step`, and `goal` when step 6 decided.
- The row is an assumption, never an owner answer. Code that only counts the owner keeps ignoring it: ship's "Confirmed by you" lines (`.bkit/core/engine/commands/workflow/summary.ts:432`, `:468`, `:499`) and the owner-only `UNSETTLED` and `CHECK_HARM` pauses (`decisions.ts:1846`, `:1912`).
- `--by=manager` refuses a Group 4 point, and any point not in the table, since `.bkit/core/.bkit/workflows.md:1091` says unclassified points fail closed to Group 4. It writes nothing there and names the point.
- Readers that already expect the value keep working. `continuedByOwner` already accepts a `decision-answer` with `by: manager` for a `Try again` (`.bkit/core/engine/commands/workflow/counters.ts:563`), but nothing can write one today.
- `bkit decisions answers` (`decisions.ts:1301-1334`) honours a `by: manager` row only inside an active managed run (`<git-common>/bkit-outbox/manage/*/active`) bound to the current child FID. Outside one it flags the row, so a standalone `/bkit-build` or `/bkit-debug` subagent never takes a manager answer as decided (deferral `1153-may-answer-each-challenge-low-bkit-core-prompts-bkit-debug-failure-diagnose-md-79-b49646ba`).
- Tests cover a Group 2 point that accepts `--by=manager` (for example a `build.verify` loop question) and a Group 4 point that refuses it (`build.plan`).

### Steps to reproduce

1. In any build run with an open decision pause, run `bkit decisions apply --file=<decision file> --by=manager --answer=Q1=A`.
2. It fails with exit 2: "--by must be headless, owner or rerun".
3. Run `bkit decisions record --help`. It has no `--by` flag.

### How often

Every time a manager answers a workflow decision pause.

### Affected area

`bkit decisions apply` and `bkit decisions record` in `.bkit/core/engine/commands/workflow/decisions.ts`; the record rules in `.agents/rules.md` § Orchestrator Rules **Decide or ask** and `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority.

### Where and when

`dev` at `0094b9a05`. Seen on 2026-12-21 in the #1288 and #1046 build worktrees (`.worktrees/1288-opencode-v2-plugins`, `.worktrees/1046-measure-idle-time`).

### Evidence

- `docs/plans/202612/logs/1288-opencode-v2-plugins/status.jsonl:28-29` and `docs/plans/202612/logs/1046-measure-idle-time/status.jsonl:28-29`, on each build's branch.
- `build-decision-1-1.md` in each run's log folder: `Question: PLAN_REVIEW`, and a `Manager (2026-12-21):` block that reads "Q1 = A, decided by the manager (step 3)".
- #1193's **Planned rows** table lists "`decision-answer` with `--by=manager` | #260 design, #1153 | no new type; `by` gains the value `manager`". That row was never built.

### Naming: decided by the owner

The owner decided on 2026-12-21, in the manager chat: "use owner, manager, worker". So `by` names who decided, and takes exactly three values:

<!-- prettier-ignore -->
| Value | Who decided |
| --- | --- |
| `owner` | The human. |
| `manager` | The `/bkit-manage` agent, for a Group 2 point. |
| `worker` | The `/bkit-*` workflow agent itself, when no human can be asked or the point has `ask: false`. |

How the answer was taken moves to `why`. What is now `by: headless` becomes `by: worker` with `why: headless` (no human available) or `why: ask:false`. What is now `by: rerun` becomes `by: owner` with `why: rerun`. `owner` is not renamed to `human`. This is option B below, with `worker` in place of `orchestrator`. The plan still has to settle the rows already written (below) under `.agents/rules.md` § Repo Authoring **bkit migrations**, and any migration it proposes goes to the owner before it is built.

The rest of this section is the background the decision was made on. Here is what the values meant before it.

**What each `by` value means now**

<!-- prettier-ignore -->
| Value | Meaning | Written by |
| --- | --- | --- |
| `owner` | The human answered. | `apply --by=owner` (`decisions.ts:1490-1625`) |
| `headless` | No human was asked. Either the run is in GitHub Actions (runtime `GITHUB_ACTION`, `.bkit/core/.bkit/workflows.md:1052`), or the point has `ask: false`. The workflow agent took the option the `Decision order` picks, and an `Accept` is recorded as assumed. | `apply --by=headless` (`decisions.ts:481`) |
| `rerun` | The owner resumed the run, so a failed gate runs again. This describes how it happened, not who decided. | `apply --by=rerun` (`decisions.ts:413-439`) |

#1193 already noted the problem: `headless` and `rerun` "say how the answer was taken, not who gave it". It kept them only because the engine reads them by exact value.

The rows already have a `why` field for the "how". `apply --by=headless` writes `why: headless` or `why: ask:false` (`decisions.ts:1410-1412`), and `decisions record` writes `settled`, `headless` or `ask:false` (`:1233`). So `by: headless` and `why: headless` repeat each other in GitHub Actions. In a local session the row says `by: headless`, which is simply wrong there.

**Options**

- **A. Add `manager` only.** Keep `owner`, `headless` and `rerun` as they are. Smallest change, no migration. The naming stays mixed: two values say who, two say how.
- **B. `by` says who; `why` says how.** `by` takes `owner`, `manager` or `orchestrator` (the `/bkit-*` workflow agent). What is now `by: headless` becomes `by: orchestrator` with `why: headless` (no human available) or `why: ask:false`. What is now `by: rerun` becomes `by: owner` with a new `why: rerun`.
- **C. Option B, and rename `owner` to `human`.**

**What decides the cost of B and C**

These engine readers match `by` by exact value, so changing a value means updating them, and rows already written would need a migration under `.agents/rules.md:223` § Repo Authoring **bkit migrations**:

- `by === "headless"`: `isAutomaticStop` in `.bkit/core/engine/commands/workflow/open-decision.ts:288` (a resumed loop question with an automatic `Stop`), and the `Try again` check in `.bkit/core/engine/commands/workflow/summary.ts:311`.
- `by === "rerun"`: `.bkit/core/engine/commands/workflow/summary.ts:270`.
- `by === "owner"`: `summary.ts:432`, `:468`, `:499`; `decisions.ts:1846`, `:1912`; `counters.ts:418`, `:563`, `:611`; `open-decision.ts:1238`.
- `by === "manager"` on other row types: `counters.ts:322`, and the allowed list in `.bkit/core/engine/ledgers/status.ts:796`.

Rows already written: 32 tracked `status.jsonl` files under `docs/plans/` hold `"by":"headless"`. Text: 30 tracked files outside `docs/plans/` mention `--by=headless` or `by: headless`, and 57 mention `--by=owner` or `by: owner` (rules, workflows, prompts, host copies, tests, `dist/`).

Renaming `owner` to `human` (option C) reaches much further. The word "owner" appears in 575 tracked files outside `docs/plans/`, across rules, docs and prompts, and those words are tied to the `by: owner` value. That is a Major change, for the owner to decide.

### Smallest fix

Add `--by=manager` to `decisions apply` with `--answer=Q{n}={letter}`, `--step` and `--goal`. Add a small table of which points are Group 2 and which are Group 4, built from `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority, so the command can refuse a Group 4 or unknown point. Rename `--by=headless` to `--by=worker` and fold `rerun` into `by: owner` with `why: rerun`, per the owner's naming decision above, and update every exact-value reader listed above. Change the `Decide or ask` text and every doc, prompt and host copy that names the old values. Tests: Group 2 accepts `manager`, Group 4 refuses it, and each reader works with the new values. Fix `why: ask:false` being written for an `ask: true` point in the same change, because the `why` field now carries the "how".

Why `next:plan` and not `next:debug`: the engine reads `by` by exact text, and 32 tracked `status.jsonl` files already hold `"by":"headless"`, so the plan has to decide whether any reader meets old rows (a run resumed across the upgrade) and propose a migration if it does. That is a `/bkit-plan` trigger in `.bkit/core/.bkit/trackers.md` § Issue shapes.

### How it was found

Seen on a real run: the #1288 and #1046 builds on 2026-12-21, while the manager answered their plan reviews.

### References

- [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260) (parent)
- [#1153 — Who may answer each ask-the-human rule in a managed run](https://github.com/cbartens/bkit/issues/1153): the four authority groups this fix enforces
- [#1193 — Status rows: one set of types for owner and manager directions](https://github.com/cbartens/bkit/issues/1193): `by` as "who decided", and the unbuilt planned row
- [#1288 — OpenCode v2 plugins miss read path, repo cwd and compaction](https://github.com/cbartens/bkit/issues/1288) and [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046): where it was seen
- `.agents/rules.md` § Orchestrator Rules **Decide or ask**
- `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority, § Ask points

## Issue comment — posted 2026-12-20T23:26:03.000Z

The owner settled the naming question on 2026-12-21, in the manager chat: "use owner, manager, worker".

Changed in the issue body:

- **Naming section:** now records the decision. `by` takes `owner`, `manager` or `worker` (the `/bkit-*` workflow agent). How the answer was taken goes in `why`: `by: headless` becomes `by: worker` with `why: headless` or `why: ask:false`, and `by: rerun` becomes `by: owner` with `why: rerun`. `owner` stays `owner`.
- **Smallest fix:** it now includes the rename and the exact-value readers it touches, plus the `why: ask:false` fix for `ask: true` points.
- **Why `next:plan`:** it now names the remaining open item, which is whether any reader meets the 32 `status.jsonl` files that already hold `"by":"headless"`. Any migration the plan proposes goes to the owner before it is built.

### Dropped

- Options A and C: the owner chose B, with `worker` in place of `orchestrator`.

## Issue comment — posted 2026-12-21T05:08:05.000Z

Ledger check, 2026-12-21: a sweep of every open deferral and failure found 3 rows that this issue covers. They now point at this issue with status `TRIAGED` (local `dev` commit 3e752d2a8, not pushed yet). Close them in the change that lands this issue.

**Already described in this issue**

- `1153-manager-answer-command-and-attribution-readers` (`docs/deferrals.jsonl`, MEDIUM): Building bkit decisions apply --by=manager and downstream manager-attribution readers is out of [#1153 — Who may answer each ask-the-human rule in a managed run](https://github.com/cbartens/bkit/issues/1153) policy scope and belongs in [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260) WS-5, WS-14, and [#1073 — `/bkit-manage` with PR landing](https://github.com/cbartens/bkit/issues/1073).
- `1153-runtime-typescript-ask-policy-registry` (`docs/deferrals.jsonl`, LOW): Creating a runtime TypeScript ask-policy registry in .bkit/core/engine/shared/ is out of [#1153 — Who may answer each ask-the-human rule in a managed run](https://github.com/cbartens/bkit/issues/1153) scope until a production caller exists in [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260) WS-5/WS-7 or [#1164 — Feature: one-time owner passes for confirm-only actions in workflows](https://github.com/cbartens/bkit/issues/1164).

**Proposed additions to this issue's scope** (not yet in the issue text)

- `1153-may-answer-each-challenge-low-bkit-core-prompts-bkit-debug-failure-diagnose-md-79-b49646ba` (`docs/deferrals.jsonl`, LOW): When `--by=manager` lands, make `bkit decisions answers` (`decisions.ts:1301-1334`) honour `by: "manager"` only inside an active managed run bound to the child FID.

## Issue comment — posted 2026-12-21T05:46:27.000Z

## Plan revision: ledger rows written into the issue (2026-12-21)

The owner approved writing the additions proposed in the [ledger check comment](https://github.com/cbartens/bkit/issues/1300#issuecomment-7902233911) into this issue's description. One item was added. Nothing else in the description changed, and no task was renumbered.

### Changed items

- **What should happen**, new bullet before the tests bullet: `bkit decisions answers` (`decisions.ts:1301-1334`) honours a `by: manager` row only inside an active managed run bound to the current child issue. Outside one it flags the row, so a standalone `/bkit-build` or `/bkit-debug` subagent never takes a manager answer as decided. Deferral `1153-may-answer-each-challenge-low-bkit-core-prompts-bkit-debug-failure-diagnose-md-79-b49646ba`.

## Issue comment — posted 2026-12-23T02:36:10.000Z

This issue now sits under [#1347 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/1347). [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260) now covers only the manual prompt, revisions and feedback from real runs. This issue’s scope and dependencies are unchanged.

## Issue comment — posted 2026-12-23T23:51:45.000Z

### 24 December 2026 · Scope after the #1341 consolidation

Record who actually decided and the basis for manager assumptions. #1234 supplies the owner approval route and #1342 groups questions. One grouped reply can resolve several items only when each choice is explicitly covered and verified.

[Combined scope and overlap review on #1347](https://github.com/cbartens/bkit/issues/1347#issuecomment-8013564539)

## Issue comment — posted 2026-12-24T05:23:03.000Z

## Proposed addition: each question says who may answer it, with the command to run

The owner's idea, 24 December 2026, while closing [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234). It is for this issue's plan to work out. The description has not changed.

### The problem

When a worker (a build or debug chat) sends its manager a question, nothing in the message says who may answer it. The manager has to remember the four groups in `.bkit/workflows.md` § Managed-run ask-point authority and pick the right command itself. The two builds in this issue's description show how that goes wrong: the manager answered `build.plan`, which only the owner may answer.

### What bkit would do

1. **The question says who answers.** When a workflow pauses with a question in an active managed run, bkit prints who may answer and the exact command for that answer. The worker passes both on unchanged in its `Build {N}:` message.
2. **The command enforces it.** `--by=manager` refuses anything only the owner may answer, as this issue already plans. `--by=owner` goes to the host's own approval prompt, or is refused where bkit cannot be sure the host will ask (#1234).

The printed text only helps the manager get it right the first time. The refusal is what enforces the rule (`Checks over instructions`).

### Who may answer can differ per option

One label per question is not enough. In `ask:build.challenge`, for example, the table splits the options:

<!-- prettier-ignore -->
| Option | Who may answer |
| --- | --- |
| `Fix now` | manager |
| `Accept` a fixable `MEDIUM` or `LOW` finding | manager |
| `Accept` a `HIGH`, `CRITICAL` or unfixable finding | owner only |

`ask:build.verify` and `ask:build.holistic` split the same way: accepting a gap is for the owner only. So both the printed text and the `--by=manager` refusal need to look at the chosen option, not only the point.

Example of the printed text (wording for the plan to settle):

```text
Q1: manager may answer A (Fix now). Only the owner may answer B (Accept, HIGH).
Manager: bkit decisions apply --by=manager --file=<file> --answer=Q1=A --step=<step>
Owner:   bkit decisions apply --by=owner --file=<file> --answer=Q1=B
```

### Same on every host

- **Who may answer** comes from one table, the same one the `--by=manager` refusal uses, so no host gets a rule of its own.
- **Only the way the owner command is run differs:** `npx bkit` on Codex, the full bkit path in double quotes elsewhere, and a terminal where the host cannot show the prompt. bkit fills in the right form for the **manager's** chat, because that is where the command runs. The manager may be on a different host from the worker.

### Tests to add

- A question with a split point prints the right person for each option.
- `--by=manager` accepts `Fix now` and refuses `Accept` on a `HIGH` finding in the same question.
- A point that is not in the table prints "owner only".
- Outside an active managed run, the question text does not change.

### Also needed

The next version of the manager prompt on [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260) can then drop its own routing text and point to the printed lines.

## Issue comment — posted 2026-12-24T11:10:49.000Z

> **Answered 24 December 2026 by the owner in the manager chat:** Q106 wording accepted (A), Q107 **B** (a migration that translates the old rows once, during upgrade), Q108 B, Q110 A, Q111 A, Q112 A. **Q109 B** (adapted: the manager writes its host into a small file in the run folder; answered "ok"). The issue is retyped as a Task, and the accepted Narrative and Success Criteria are now in its body.

## Q106–Q112 · #1300 — A manager's answer can only be recorded as headless or owner

**Background.** The `/bkit-plan` run in the managed run on [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) finished on 24 December. The plan has 10 tasks in 3 groups. All three reviews came back CONCERNS with no redesign, and every critical finding was written into the plan. It is held for local landing at `feat/1300-manager-s-answer` `5281920cd`, file `docs/plans/202612/1300-manager-s-answer-plan.md`.

The plan leaves seven questions open. Q106, Q107 and Q112 stop the build at Gate 1 until you answer. The other four have a default, and the build assumes it if you don't answer. Each `Q` below is the plan's own question, and the letters are the plan's. The plan's question number is in brackets.

**Taken without you:** the plan worker settled the plan's Q4 as **A**: print who may answer each option, with the commands. Your 24 December comment 8021848794 puts this in scope (`Decision order` step 3). Override it here if you disagree.

**Overlap:** #1335 edits the same authority section and `decisions.ts`. The conflicts are only in the text.

### Q106 (plan Q1) — The acceptance scenario has no source text
- **A — Adopt this Narrative (recommended, step 3):** "In a managed run, the manager answers a worker's decision pause with one command, and the run records that the manager decided and by which step, or refuses when only the owner may answer." Success Criteria:
  1. `--by=manager` records a `decision-answer` row with `by: manager`, `step`, and `goal` when step 6 decided.
  2. It refuses owner-only points and options, including `build.plan` and unclassified points, writes nothing, and names the point.
  3. Every row's `by` is `owner`, `manager` or `worker`, and no `ask: true` point gets `why: ask:false`.
  4. Owner-only readers still ignore manager rows, while a manager `Try again` continues a loop.
  5. `decisions answers` honours `by: manager` only in an active managed run bound to the FID.
- **B — You write your own.**
- If unanswered, the build stops at Gate 1.

### Q107 (plan Q2) — Rows written before the rename
Three engine checks look for the exact old values. In this repo, 209 rows hold `"by":"headless"` and 10 hold `"by":"rerun"`, across 39 `status.jsonl` files.
- **A — Read old rows as the new values at read time (recommended).** `headless` reads as `worker`, and `rerun` reads as `owner` with `why: rerun`. No file is rewritten, and runs paused in other worktrees are covered. This departs from the `bkit migrations` rule's install/upgrade-path clause, and your A approves that departure. Steps 1, 2 and 5.
- **B — Rewrite old rows during `bkit upgrade`.** It rewrites 39 files here and misses other worktrees.
- **C — No migration.** A run paused across the upgrade can misroute.
- If unanswered, the build stops at Gate 1.

### Q108 (plan Q3) — Who a re-run answer names inside a managed run
- **A — Always `by: owner`, `why: rerun`,** as you decided on 21 December.
- **B — `by: manager` with `why: rerun` when an active managed run lists the FID, else `by: owner` (recommended).** Step 1: `Owner's answers` forbids recording the manager's act as yours. This departs from your 21 December decision.
- If unanswered, the build assumes **A**.

### Q109 (plan Q5) — Which owner command form the printed lines show
- **A — Print both forms, each labelled with its host (recommended, step 5).**
- **B — The manager prompt writes its host into the run folder, and one form is printed.** This is a new contract with #260.
- If unanswered, the build assumes **A**.

### Q110 (plan Q6) — Two additions beyond the smallest fix
`bkit decisions record` rows say `by: worker`, and each `## Decisions Taken Without You` line names who decided.
- **A — Keep both (recommended, step 2,** decision `1300-by-names-who-decided`).
- **B — Drop both.**
- If unanswered, the build assumes **A**.

### Q111 (plan Q7) — Where the engine keeps the who-may-answer rules
- **A — Engine lists in `.bkit/core/engine/shared/settings.ts`, with a parity test against the table (recommended, step 2).** Two copies, kept equal by a failing check.
- **B — Parse the table from `.bkit/core/.bkit/workflows.md` at run time.** One copy, which favours goal `One home per fact`, but the engine then depends on a doc's table layout.
- If unanswered, the build assumes **A**.

### Q112 (plan Q8) — A leftover managed-run marker
The engine cannot tell a leftover `active` marker from a live one. Your authority rules say stale markers never activate manager answers.
- **A — Reword that sentence so that removing a finished run's marker is the manager's job (recommended, step 5).** A leftover marker still binds the build until it is removed.
- **B — Give the marker a liveness signal the engine checks.** This needs a new contract with #260 and #1073, so the plan would wait.
- If unanswered, the build stops at Gate 1.

**Meanwhile:** the plan lands on local `dev` after the manager's proportionality check. The build starts only after Q106, Q107 and Q112.

```text
Q106 A, Q107 A, Q108 B, Q109 A, Q110 A, Q111 A, Q112 A
```

## Issue comment — posted 2026-12-24T11:12:36.000Z

> **Answered 24 December 2026 by the owner in the manager chat: "q113 - A".**

## Q113 · #1300 — A manager's answer can only be recorded as headless or owner

**Background.** Before landing a plan, the manager checks whether its effort fits the goal. The design fits: every task traces to the issue, your naming decision or your 24 December comment. Both the ordinary case (the manager answers a `build.verify` pause) and the protected case (the manager tries to answer `build.plan`) come out right. The new tests do not fit. The plan adds about 55, and about 12 of them guard cases that cannot happen, repeat each other, or use a costlier test tier than needed. Without those 12, the plan has about 43.

**Why only you can decide.** Dropping planned tests changes the plan's `Derived Test Matrix` (`Plan revisions`).

**The tests to drop or merge**
1. **Task 1:** the `UNSETTLED` skip for `why: rerun` in `counters.ts`, and its test. The plan itself says no re-run reaches an `UNSETTLED` pause.
2. **Task 2:** the new `in-session Try again by worker` and `…by manager` tests. Add `manager` to the existing `it.each` table instead.
3. **Task 2:** `a gate re-run answered by manager with why rerun` is kept only if you answer Q108 B.
4. **Task 3:** merge the two refusal tests for `--by=rerun` and `--by=headless` into one parameterised test.
5. **Tasks 6 and 8:** one binding test per caller instead of two, because `lib.test.ts` (Task 4) already covers the case. Also drop the line-break test that re-tests `lineFlag`.
6. **Task 6:** replace the two built-CLI integration tests in `ship-verdict.integration.test.ts` with two unit fixtures in `summary.test.ts`.
7. **Tasks 7 and 9:** fold the `UNSETTLED` and `CHECK_HARM` cases into one `it.each`. Drop `refuses an unclassified pause question`, which Task 5 already proves, and drop `counts shows a plan review as owner only`.
8. **Task 10:** in `docs/testing.md` § Key test files, update only the rows whose description is now wrong. Don't add rows that copy test names.

**Options**
- **A — Trim the tests as listed before the build starts (recommended).** The plan worker revises the plan and the test matrix in place and posts the change comment. Deciding step: `Decision order` step 5 (same coverage, fewer moving parts). Goals: `Fewer tokens`, and `Local tests` for item 6.
- **B — Build the tests as planned.**

```text
Q113 A
```

## Issue comment — posted 2026-12-24T12:44:00.000Z

> **Answered 24 December 2026 by the owner in the manager chat: "Q114 A, Q115 A".** Relayed to the #1300 plan worker.

## Q114–Q115 · #1300 — A manager's answer can only be recorded as headless or owner

**Background.** Your answers are in the plan: commit `aac5c327c` on local `dev`, answers comment 8033274446, and the plan check found 0 problems. Q107 B, the one-time migration during `bkit upgrade`, raised two new points that only you can decide. The plan stops at Gate 1 until Q114 is answered. Q109 is applied in a second round, which is running now.

### Q114 (plan Q9) — Builds paused in other worktrees
`bkit upgrade` rewrites files only in the checkout where it runs (`migrateLedgers(process.cwd(), …)`), and nine or more worktrees are live under `.worktrees/`. A paused build there resumes on the new engine with its old answers still in place. Then an automatic `Stop` stops again instead of asking, and a gate a re-run fixed is reported as failed.
- **A — The upgrade also rewrites the run logs of every live worktree, as `git worktree list` lists them (recommended).** No hand step, and no misrouted run. Those worktrees then hold an uncommitted change to their tracked run log until the build commits. A resume keeps the run's own log through the carry commit. Deciding step: step 6, goal `Runs finish unattended`.
- **B — The engine refuses a run log with old values,** and names `bkit upgrade` in that worktree as the fix. Nothing misroutes, but a paused run stops for a hand step, and the plan needs one more check task.
- **C — Finish or restart paused runs before upgrading.** No code, but a run that resumes later can misroute without any warning.
- If unanswered, the build stops at Gate 1.

### Q115 — A protected-file change the migration needs
`.bkit/core/engine/install/version-file.ts` decides what `bkit check` treats as drift, so it is protected. The exact change: `mergeCanonicalHashes` also skips `docs/plans/*/logs/*/status.jsonl`, beside the ledgers it skips today. `bkit check` then never records a drift hash for a run log the upgrade rewrites. It removes no hash that exists today, because the install never wrote a status log.
- **A — Approve this exact change as a `Sensitive-file changes` entry (recommended).** Without it, `bkit check` would report every rewritten run log as drift. Deciding step: step 1 (`Sensitive files`).
- **B — Don't approve.** The migration then needs another way to stay clear of drift checks, and the plan comes back to you.

**Also noted, no decision needed:** the plan-update agent moved two of the Q113 test trims into Task 3. Once Task 3 changes the summary line, those tests already pass, so in Task 6 they could never fail first. The plan records why.

```text
Q114 A, Q115 A
```

## Issue comment — posted 2026-12-24T13:57:19.000Z

> **Answered by the owner in the manager chat, 24 Dec 2026:** "Q124 A (items 1, 2, 4, 5, 6; keep 3), Q125 A"

## Q125 · #1300 — How the manager's answers are recorded and refused

**Background.** The `/bkit-build` run on [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) is paused at Step 4. No code is written yet. The plan has never been marked reviewed, and the `build.plan` decision point has `ask: true`, so the build asks you before Group 1. The worktree was cut from local `dev` at `d9257a726`, and its plan is byte-identical to the one on `dev`.

**Why only you can decide.** A plan review whose `ask` is `true` is owner-only (`.agents/rules.md` § Manager Rules, **Owner-only questions**).

**The one unchecked assumption.** The plan assumes a managed run's marker file (`<git-common>/bkit-outbox/manage/{N}/active`) lists the work it covers, one FID or bare issue number per line. If that's wrong, `--by=manager` refuses every manager answer.

**The manager checked it:**
- **The live file matches.** This run's marker has 23 lines, one entry each, mixing full FIDs (`1300-manager-s-answer`) and bare numbers (`1073`, `1305`, `1354`).
- **Nothing reads the contents today.** The engine only checks that the file exists (`isManagedRun`, `.bkit/core/engine/commands/lib.ts:1225`).
- **No file documents the format.** `.bkit/core/.bkit/workflows.md:1088` says only that a child FID is "registered under" the file. The plan's matching therefore has to accept both forms, which is what it assumes.

**Options**
- **A — Accept the plan as written, and the build starts Group 1 (recommended).** Deciding step: `Decision order` step 3: the live marker confirms the assumption.
- **B — Stop.** The run hands over, and the next run resumes here.

```text
Q125 A
```

## Issue comment — posted 2026-12-24T15:41:37.000Z

**Answered: Q128 C, by owner, 24 Dec 2026 about 23:40 UTC.**

## Q128 · #1300 — How the manager's answers are recorded and refused

**Background.** The `/bkit-build` run on [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) is at Group 1, verify round 1 (candidate `231b7980e`). Task 1 adds the upgrade migration you chose in Q107 ("use migration to translate once on upgrade"). As planned, `migrateDecisionAnswerBy` (`.bkit/core/engine/install/modules/core.ts:551`) rewrites the old `by: headless` / `by: rerun` answer rows in the checkout it runs in, and also in every other live worktree.

**What went wrong.** Every `steps finish` runs `pnpm bkit:generate`, which runs `bkit upgrade` from the build's own engine. So the build's own steps ran the migration twice, at 14:31 and 15:26 UTC on 24 December. Each time it rewrote about 36 run logs in the main checkout and in each of 14 worktrees, including the live logs of builds whose older engine still looks for `headless` and `rerun` (`decisions.ts:1366`).
- **The damage is repaired.** The manager restored every row byte for byte from the last commit, with no row lost.
- **The bug is recorded** as `status-log-migration-walks-linked-worktrees` in `docs/failures.jsonl`.
- **The build is stopped** before its next `steps finish`, which would do it a third time.

**Important: this reverses your Q114 A from this morning.** The reach to every live worktree is your answer to the manager's Q114 (plan question Q9), applied at plan lines 80 and 591. When the manager asked Q114, it did not point out that builds still running the old engine would have their records renamed to labels they can't read. That gap is the manager's.

**What ran it.** At 14:31Z, the Group 1 code subagent ran `bkit upgrade` by hand in the worktree to check Task 1. At 15:26Z, the Step 7 `steps finish` → `pnpm bkit:generate` → `bkit upgrade` ran it again. No test wrote outside a temp folder. One dry-run test (`core.integration.test.ts`, "mirrors the docs into the repo's own .bkit/ in dogfood too") reads the real repo's worktrees but writes nothing.

**Why only you can decide.** Every fix departs from your decision `1300-old-by-values-migrated-on-upgrade`.

**Options**
- **A — Keep the reach: the migration rewrites all live worktrees.** Every step of this build then rewrites the other running builds' records mid-run, and they misread their own pauses and re-runs. Ruled out by `Decision order` step 1.
- **B — Keep the reach, but pause #1300 until every other build has landed.** It's safe, but #1300 (a first priority) waits for the whole milestone.
- **C — The migration rewrites only the checkout it runs in (recommended).** Each worktree migrates when its own upgrade runs, which happens when that build merges `dev` with #1300's new engine, so its records and its engine change together. Task 1's "a second upgrade logs no rewrite" check is then proved for the checkout itself. The `activeRoots` loop and its tests are removed, with a failing test first, and a new test proves another worktree is left untouched. Deciding step: `Decision order` step 1 (A breaks running builds); C is the only option that doesn't also stall the run.

```text
Q128 C
```

## Issue comment — posted 2026-12-24T22:56:44.000Z

**Answered: Q128 C, by owner, 24 Dec 2026 about 23:40 UTC.**

## Q128 (follow-up) · #1300 — A manager's answer can only be recorded as headless or owner

**What changed.** You replied: "on migration bkit upgrade etc everything gets renamed in all workflows, if easier just make an advisory for agents to execute". That is half right, so it isn't recorded as an answer yet.

**What's right.** Every run's records do end up renamed, all by `bkit upgrade`.

**What's wrong.** One upgrade can't safely rename every worktree at once.
- Each worktree runs its own copy of the engine, from its own branch.
- An upgrade from #1300's checkout renames another worktree's records but leaves that worktree's engine old.
- The old engine still looks for `headless` and `rerun` (`decisions.ts:1366`), so the build misreads its own pauses. That is what happened at 14:31 and 15:26 UTC on 24 December.

**Why C already gives you "everything renamed".**
- Each worktree renames its own records when it upgrades itself.
- That happens on its own after it merges `dev` with #1300's engine, because every build step's `steps finish` runs `bkit upgrade`.
- So each run's records and engine change together, with nothing left for an agent to remember.

**Why not an advisory.** An advisory telling agents to run the rename adds a step an agent can skip, or run too early under an old engine. It also adds a moving part that C doesn't need. Deciding step: `Decision order` step 5 (fewest moving parts), and the `Checks over instructions` goal.

**Options** (unchanged)
- **A — Rename all live worktrees from one upgrade.** Ruled out, because it breaks running builds (step 1).
- **B — Keep that reach, but pause #1300 until every other build lands.**
- **C — Each checkout renames only its own records on its own upgrade (recommended).**
- **D — C plus a `bkit check` advisory naming worktrees still holding old labels.** It adds a moving part for no gain, so it isn't recommended.

```text
Q128 C
```

## Issue comment — posted 2026-12-24T23:36:16.000Z

## Plan revision — the status-log migration rewrites only the checkout the upgrade runs in

The owner answered Q128 with C. The plan `docs/plans/202612/1300-manager-s-answer-plan.md` is revised in place on `feat/1300-manager-s-answer` (commit `a3de724fc`). Task numbers are unchanged.

### Changed
- **Acceptance scenario (the WHEN/THEN for `bkit upgrade`):** the upgrade rewrites old `by: headless` / `by: rerun` rows in the checkout it runs in only, and leaves every other worktree's status logs byte for byte unchanged. Another worktree's logs get rewritten by its own upgrade, after it merges the new engine.
- **Context summary, edge-case table, Breaking Changes row, rejected alternative 7, Architecture (`migrateDecisionAnswerBy`), Documentation Updates (`docs/migrations.md` row) and Rollback "Risk window":** all reworded to say "this checkout only".
- **Task 1 UPDATE:** `migrateDecisionAnswerBy` in `.bkit/core/engine/install/modules/core.ts` rewrites `process.cwd()` only and calls neither `activeRoots` nor `git worktree list`. `activeRoots` stays module-private. The `docs/migrations.md` row says where it runs: this checkout only.
- **Task 1 DONE WHEN:** "a second upgrade run logs no status-log rewrite" is judged on this checkout, and no other worktree's `status.jsonl` may change.
- **Task 1 TEST FIRST and Derived Test Matrix:** `migrateDecisionAnswerBy rewrites the status logs of a linked worktree` is replaced by `migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged` (same file, `.bkit/core/engine/install/modules/core.integration.test.ts`, temp-dir repo).

### Dropped
- **Reuse Inventory row "Live worktrees for the rewrite" (`activeRoots`, EXTEND):** the migration no longer reads other worktrees.
- **Task 1 UPDATE "export `activeRoots` and loop `migrateStatusLogs` over every live worktree":** it rewrote the run logs of builds still running the old engine, which then misread their own pauses.
- **Test `migrateDecisionAnswerBy rewrites the status logs of a linked worktree`:** replaced by the unchanged-log test above.

Please review the revision. The build continues with a Fix now task that writes the new test first, sees it fail against the current code, then removes the walk.

## Issue comment — posted 2026-12-25T03:59:59.000Z

## Plan revision — follow-up to the Q128 C revision

`docs/plans/202612/1300-manager-s-answer-plan.md` is revised in place on `feat/1300-manager-s-answer` (commit `e24d87c5a`). Task numbers are unchanged.

### Changed
- **Agent Execution Runbook:** a new Task Group 2, "The upgrade migration stays in its own checkout", holds the Fix now **TASK 11** from the verify decision (`build-decision-1-2.md`, Q2-Q5). The former groups 2 and 3 are now groups 3 and 4. Tasks 1 and 3 are ticked as "gaps carried by TASK 11". The Derived Test Matrix has the two Task 11 rows. Task 11 is built and verified.

### Dropped
- **Architecture entry `[MODIFY] .bkit/core/engine/commands/workflow/plans.ts` ("Exports `activeRoots` for `migrateDecisionAnswerBy`"):** the migration no longer reads `activeRoots`, so `plans.ts` keeps it private and has no net change.

Please review the revision.

## Issue comment — posted 2026-12-25T15:43:39.000Z

**Q151 — [#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300): challenge pause (decision 6), home-folder paths in a Stop handover**

**Background.** In a managed run, #1300 adds a `Who may answer` block to each pause. The block prints the ready command for each option, with the absolute path of the decision file and of `bkit`. The run's commands use absolute paths because the human-run commands rule asks for them and the guard accepts only that exact form (your Q5 answer picks the form per host). Both paths include the operator's home folder. When a pause ends in **Stop**, the handover quotes the pause text into `build-handover.md`. That file is committed, posted to the issue and, in a publishing run, pushed. So a Stop would publish home-folder paths, which `docs/security.md` keeps out of tracked records. The security challenger rated it MEDIUM (Task 15, `.bkit/core/engine/commands/workflow/decisions.ts:342`).

**Why only you can decide:** the decision file gives no recommended answer, because each fix changes how the pause text from your Q5 answer is shown.

**Pause options (letters kept from the file):**
- A) Accept: the item is recorded as accepted, and a Stop handover keeps the home-folder paths.
- **B) Fix now:** one more fix round runs before the build moves on, and Task 15 is rewritten to the route you pick below. The planned test `counts shows the manager command and both owner command forms with the absolute decision file path` is taken over.
- C) Stop: the run stops and hands over.

**If B, which route** (the challenger listed three):
1. **The handover leaves out the command lines.** The Stop handover quotes the pause text without the `Who may answer` command lines. The live pause the manager and you see keeps its exact absolute commands.
2. Move the command lines into an output field the handover never quotes. This changes the pause's output shape, which other workflows and prompts read.
3. Redact the paths, for example `~` for the home folder. This breaks copy-paste: `~` doesn't expand inside the guard's quoted `"{BKIT}"` form.

**I recommend B with route 1.** Step 1 drops A: Accept leaves a known leak of operator paths into published records, which `docs/security.md` forbids. Step 1 also drops route 3, which breaks the command your Q5 answer and the guard require. Step 5 picks route 1 over route 2: it changes one quoting path, and the pause's output shape stays as it is. The fix round must also check every other place pause text reaches a tracked file (decision files, status rows, issue comments), not only the handover.

**Information, no answer needed:**
- Tasks 13 and 14 (MEDIUM, fixable) are built after this pause. Task 13 stops a manager answer from overwriting an owner's answer to the same question. Task 14 reads the ask point from the decision file's header, so a wrong `--point` can't answer an owner plan review.
- One finding was marked out of goal and deferred: a worker could record its own answers as the manager's, because `--by=manager` only checks that the run marker lists the feature. That needs an agent to get around the check on purpose, so under `Agents mean well` it stays deferred (`1300-manager-s-answer-challenge-out-of-goal-bkit-core-engine-commands-workflow-decisions-ts-1584-d42640f3`). It goes in the run report.

**What it holds up:** #1300's challenge fixes, landing, and #1211, which waits on #1300.

```text
Q151 B, route 1
```

## Plan — docs/plans/202612/1300-manager-s-answer-plan.md — last committed 2026-12-25T15:42:32.000Z

<!-- bkit:anchor
baseSha: 36fd28bc74199899191833d2d8428672d4d149bb
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Record who answered each decision pause (owner, manager or worker) Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

In a managed run, the manager may answer some build decision pauses itself, but no `bkit` command can record that answer. `bkit decisions apply` takes only `--by=headless`, `--by=owner` and `--by=rerun`, so the #1288 and #1046 builds recorded the manager's plan-review answer as the workflow agent's own `headless` answer with a false `why: ask:false`, on a point (`build.plan`) only the owner may answer.

This plan:

- Renames the `decision-answer.by` values per the owner's 2026-12-21 naming decision: `by` says who decided (`owner`, `manager`, `worker`), `why` says how (`headless`, `ask:false`, `settled`, `rerun`, `managed-run`).
- Adds `bkit decisions apply --by=manager`, which checks each chosen option against the managed-run authority rules and refuses an owner-only answer.
- Makes `bkit decisions answers` ignore a manager answer outside an active managed run bound to the decision file's FID.
- Prints, in a bound managed run, who may answer each option and the command for each (the issue's 2026-12-24 comment; settled as Assumption 7). The owner command takes the form for the manager's host, read from a `host` file the manager writes beside the run's `active` marker; a run with no `host` file prints both forms, each labelled with its host (the owner's answer to Q5, decision `1300-manager-host-file-picks-owner-command-form`). `/bkit-manage` (#1073) writes that file in each per-host copy, and until then the manual #260 manager prompt writes it; this plan does not plan that work.
- Fixes the readers that match `by` by exact value, and rewrites rows written before the rename once, during `bkit upgrade`, in the checkout it runs in only; another worktree's logs are rewritten by its own upgrade once it has merged the new engine (the owner's answers to Q2 and Q128, decision `1300-old-by-values-migrated-on-upgrade`).

**Source:** `docs/plans/202612/logs/1300-manager-s-answer/plan-input-1.md` (bug-shape issue body, four comments, owner naming decision). No design doc and no earlier plan exist. Workstreams: none named, so the whole issue is in scope. Plan caps: 5 tasks and 25 `TEST FIRST` tests per group; 10 tests across 3 test files per task.

**Workstream dependencies:** None.

**Ledger rows this change closes at ship:** the issue's 2026-12-21 comment marks three deferrals as covered and asks to close them when this lands. This plan closes two of them: `1153-runtime-typescript-ask-policy-registry` and `1153-may-answer-each-challenge-low-bkit-core-prompts-bkit-debug-failure-diagnose-md-79-b49646ba`. The third, `1153-manager-answer-command-and-attribution-readers`, is not closed by this plan: the plan builds only its command and summary parts, and its other parts are re-deferred under `1300-oos-manager-attribution-readers-rest` (`Out of Scope`); `Suggested Scope Expansion` row 1 leaves folding them in to the owner. The open failure `manager-try-again-rerun-grants-no-fix-round` is the same defect seen from the loop side: Task 6's route test covers it. No runbook task writes or closes a ledger row.

**Related Issues:**

- #1300 — A manager's answer can only be recorded as headless or owner (OPEN) — https://github.com/cbartens/bkit/issues/1300
- #1347 — Feature: Coordinate milestone workstreams with /bkit-manage (OPEN) — https://github.com/cbartens/bkit/issues/1347
- #260 — Create and refine the bkit-manage prompt (OPEN) — https://github.com/cbartens/bkit/issues/260
- #1153 — Who may answer each ask-the-human rule in a managed run (CLOSED) — https://github.com/cbartens/bkit/issues/1153
- #1193 — Status rows: one set of types for owner and manager directions (CLOSED) — https://github.com/cbartens/bkit/issues/1193
- #1288 — OpenCode v2 plugins miss read path, repo cwd and compaction (CLOSED) — https://github.com/cbartens/bkit/issues/1288
- #1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity (CLOSED) — https://github.com/cbartens/bkit/issues/1046
- #1234 — Let the owner answer from any chat through the host's Allow prompt (CLOSED) — https://github.com/cbartens/bkit/issues/1234
- #1342 — Batch owner decisions throughout managed runs (CLOSED) — https://github.com/cbartens/bkit/issues/1342
- #1341 — Feature: Reduce interruptions in managed runs across hosts (CLOSED) — https://github.com/cbartens/bkit/issues/1341
- #1335 — Plan review ignores its ask setting in managed runs and at ship (OPEN) — https://github.com/cbartens/bkit/issues/1335
- #1073 — Prepare and install /bkit-manage across all five hosts (OPEN) — https://github.com/cbartens/bkit/issues/1073

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

In a managed run, the manager answers a worker's decision pause with one command, and the run records that the manager decided and by which step, or refuses when only the owner may answer.

### Success Criteria

1. `bkit decisions apply --by=manager` records the manager's chosen option as a `decision-answer` row with `by: manager`, the deciding `step`, and `goal` when step 6 decided.
2. `--by=manager` refuses an owner-only point or option, including `build.plan` and any unclassified point, writes nothing and names the point.
3. Every `decision-answer` row's `by` is `owner`, `manager` or `worker`, and no `ask: true` point gets `why: ask:false`.
4. Owner-only readers (ship's confirmation lines, `UNSETTLED`, `CHECK_HARM`) still ignore manager rows, while a manager `Try again` continues a loop.
5. `bkit decisions answers` honours a `by: manager` row only inside an active managed run bound to the FID.

Source: the #1300 issue body, `### Narrative` and `### Success Criteria`, word for word; the owner had #1300 retyped as a Task with this wording on 2026-12-24 (answer to Q1).

### Process Sketch

- **WHEN** a bound managed-run build pauses **→ THEN** the pause's `show` lines name who may answer each option, the manager command and the owner command in the form for the host the run's `host` file names, or both owner forms, each labelled with its host, when the run has no `host` file.
- **WHEN** the manager answers a manager-answerable option with `--by=manager` **→ THEN** a `decision-answer` row records `by: manager`, `why: managed-run`, the deciding `step` and the point, and the build routes on it as it would on the owner's answer.
- **IF** the chosen option is owner-only (plan review, a hard blocker, a sensitive file, accepting a gap or a `HIGH` / `CRITICAL` / unfixable finding, or an unclassified pause) **→ THEN** the command exits 7, names the point and writes nothing.
- **IF** no active managed run lists the decision file's FID **→ THEN** `--by=manager` is refused, and `decisions answers` prints any manager answer as `null` with a `flag`.
- **WHEN** a worker takes recommendations with `--by=worker` **→ THEN** the row says `by: worker` and an honest `why`; **IF** the point has `ask: true` in an attended run **→ THEN** the command is refused.
- **WHEN** `bkit upgrade` runs over status logs written before the rename **→ THEN** it rewrites each `by: headless` row to `by: worker` and each `by: rerun` row to `by: owner` with `why: rerun`, once, in the checkout it runs in only, and leaves every other worktree's status logs byte for byte unchanged, so a build still running the old engine keeps reading the values it matches; that worktree's own upgrade rewrites its logs after it merges the new engine (the owner's answer to Q128).

### Concrete Example

**Setup:** The manager runs a managed run whose marker `<git-common>/bkit-outbox/manage/1094/active` lists `1288-opencode-v2-plugins`, and whose `host` file beside it holds `claude`. That build holds two decision files: `build-decision-1-1.md` (`Question: PLAN_REVIEW`, `build.plan` has `ask: true`) and `build-decision-1-2.md` (`Question: VERIFY_GAPS`, `From: verify`, a used-up loop question Q1 and a fixable gap Q2).

**Steps:**

1. The worker runs `bkit decisions counts` for `build-decision-1-2.md` → the `show` lines end with a `Who may answer` block: Q1 lists A, B and C for the manager; Q2 lists B (`Fix now`) for the manager and A (`Accept`) as owner only; then the manager command and the one owner command form for Claude Code (`"<BKIT>" decisions apply --by=owner …`), each with the decision file's absolute path.
2. The manager runs `"<BKIT>" decisions apply --by=manager --file=<abs>/build-decision-1-2.md --answer=Q1=A --step=5 --reason="the gate failures fell after the last fix"` → exit 0; `status.jsonl` gains a `decision-answer` row with `by: manager`, `why: managed-run`, `step: 5`, `point: build.verify`.
3. The worker runs `bkit decisions route` → it prints `granted: true`, so one more fix round runs.
4. The manager runs `--by=manager --file=<abs>/build-decision-1-1.md --answer=Q1=A --step=3` → exit 7, `Q1 A (Accept) is owner only: ask:build.plan`; no row is written, and the manager asks the owner.
5. The build closes → `## Decisions Taken Without You` lists `build.verify Q1 … (manager, managed-run, LOCAL). Decided by step 5.`

**Outcome:** The status log shows the manager decided the verify loop and the owner was asked about the plan review. No row claims `headless` or `ask:false` for either pause.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `--by=manager` with no `<git-common>/bkit-outbox/manage/*/active` marker | Exit 2, `no active managed run lists {FID}`; nothing written. |
| An active marker lists other FIDs only | Exit 2 with the same message; nothing written. |
| `Question: PLAN_REVIEW`, `CHECK_HARM`, `UNSETTLED`, `UNPROVEN` or `CHANGED_TESTS` | Exit 7 naming `ask:build.plan`, `workflow:build.check-harm`, `workflow:build.unsettled` or `workflow:build.test-exception`; nothing written. |
| A `Question:` header the engine does not classify | Exit 7 naming `unclassified`; nothing written. |
| A challenge `Accept` on a `HIGH` or `CRITICAL` task, or a task whose `**Severity:**` cannot be read | Exit 7 naming `workflow:build.hard-blocker-accept`; `Fix now` on the same item is accepted. |
| An item with `Recommended: none`, or a title ending `Sensitive files` | Every option is owner only; exit 7. |
| One call answers Q1 (manager) and Q2 `Accept` (owner only) | The whole call is refused with exit 7; no row is written for Q1 either. |
| `--step` missing, outside 1-6, or 6 without `--goal`; `--reason` with a line break | Exit 2; nothing written. |
| A manager `Accept` on a fixable `MEDIUM` / `LOW` finding | Recorded as `Accept (assumed)` with `assumed: true`, so ship reports it as unconfirmed. |
| `--by=worker` at a point with `ask: true` in an attended run | Exit 2 naming the point and `asks the owner`; nothing written. |
| `--by=headless` or `--by=rerun` | Exit 2: `--by must be owner, manager or worker`. |
| `decisions route --rerun` | Writes Q1 `Try again` with `by: owner`, `why: rerun`, or `by: manager`, `why: rerun` when an active managed run lists the FID; `continuedByOwner` ignores it, and no re-run reaches an `UNSETTLED` pause, so no allowance is granted. |
| A manager `Try again` at a used-up `build.verify` loop | `decisions route` grants one more fix round, as for the owner. |
| A run paused before the upgrade with an automatic `Stop` written `by: headless` | `bkit upgrade` rewrites the row to `by: worker`, so it is still read as an automatic `Stop` and a live resume asks the stopped question. |
| `bkit upgrade` runs twice, or over a status log another branch merged back with an old copy of a rewritten row | The second run changes nothing; an old copy whose rewrite is already in the file is dropped. |
| A status log in this checkout and a run paused in another worktree | The upgrade rewrites the logs of the checkout it runs in only; the other worktree's log stays byte for byte unchanged until that worktree merges the new engine and runs its own upgrade (the owner's answer to Q128). |
| A manager answer read by `decisions answers` after the managed run's marker is gone | `answer: null` and a `flag`, so a standalone fixer does not act on it. |
| A stale marker that still lists the FID | Treated as bound: the engine cannot tell a stale marker from a live one (Assumption 1). The owner accepted this (answer to Q8): Task 10 rewords the authority boundary sentence so that removing a finished run's marker is the manager's job. |
| Pause shown outside a bound managed run | `show` is unchanged. |
| The run's `host` file holds `codex` | The `Who may answer` block prints only the owner form `npx bkit decisions apply --by=owner …`. |
| The run's `host` file holds `claude`, `cursor`, `opencode` or `antigravity` | The block prints only the owner form `"<BKIT>" decisions apply --by=owner …`. |
| The run has no `host` file (a run started before this change), or the file names no host bkit knows | The block prints both owner forms, each labelled with its host. |
| A standalone resume after the marker is gone, where `decisions answers` flags the manager's `Fix now` | The build asks the owner about that item and records only his reply with `--by=owner`; it never records the manager's choice as the owner's. |
| `--reason`, `--step` or `--goal` with `--by=owner` or `--by=worker` | Exit 2 naming the flag; nothing written. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration. `decisions.test.ts` is Unit with a real temporary git checkout (`docs/testing.md` § Key test files). `migrate.test.ts` writes real status logs in a temporary directory, and `core.integration.test.ts` runs the real `runBkitDocs` upgrade path, so the migration's boundary (files on disk) is never mocked. A parameterised `it.each` whose title has no `%s` reports one name for every row, so its one `TEST FIRST` line covers each row.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| migrateStatusAnswerText rewrites old decision-answer by values to worker and owner with why rerun | Unit | `.bkit/core/engine/ledgers/migrate.test.ts` | 1 |
| migrateStatusAnswerText leaves other rows, by ship and rewritten rows unchanged and drops an old copy of a rewritten row | Unit | `.bkit/core/engine/ledgers/migrate.test.ts` | 1 |
| mergeCanonicalHashes keeps status logs out of canonicalHashes | Unit | `.bkit/core/engine/install/version-file.test.ts` | 1 |
| migrateDecisionAnswerBy (via runBkitDocs) rewrites old status rows once and a dry run records the same writes | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 1 |
| migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 1 |
| an automatic Stop by worker stays automatic in a live session | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 2 |
| a Try again with why rerun does not count as the owner continuing | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| a gate re-run answered by owner with why rerun resolves the failed gate | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 2 |
| a gate re-run answered by manager with why rerun resolves the failed gate | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 2 |
| a gate-only Try again by %s clears the no-code fixer's FAIL when its gate passes directly (the existing `it.each`, with its `headless` row read as `worker` and a new `manager` row) | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 2 |
| apply --by=worker records by worker with why ask:false at an ask:false point | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| apply --by=worker records why headless in a headless run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| apply --by=worker refuses an ask:true point in an attended run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| apply refuses a retired --by value and names owner, manager and worker (one `it.each` over `headless` and `rerun`) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| route --rerun records Try again by owner with why rerun | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| record writes by worker on every row | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| a choice line names who decided before how | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 3 |
| a manager answer in a managed run reaches the build summary | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 3 |
| a manager Accept is listed as assumed, not confirmed by you, at ship | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 3 |
| the build, debug and design lines end in summaries listing every choice | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 3 |
| managedRunFor matches a marker line naming the FID or its issue number | Unit | `.bkit/core/engine/commands/lib.test.ts` | 4 |
| managedRunFor finds the marker from a linked worktree | Unit | `.bkit/core/engine/commands/lib.test.ts` | 4 |
| route --rerun in a bound managed run records Try again by manager with why rerun | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| a verify loop question is the manager's for every option | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| a verify gap is the manager's to fix and the owner's to accept | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| a challenge Accept is the manager's for MEDIUM and the owner's for HIGH | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| a challenge finding with no readable severity is the owner's to accept | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| an item with no recommended option is the owner's for every option | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| a Sensitive files item is the owner's for every option | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| a plan review is the owner's and names ask:build.plan | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| an unknown pause question is the owner's and reads unclassified | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| each owner-only pause question names its table point | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| the engine's who-may-answer points match the authority table groups | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 5 |
| apply --by=manager answers a verify loop question in a bound managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| apply --by=manager refuses when no active marker lists the FID | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| apply --by=manager needs --step and --goal at step 6 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| apply --by=manager records Accept as Accept (assumed) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| a manager Try again at a used-up verify loop grants one more fix round | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| apply --by=manager refuses a plan review and names ask:build.plan | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 7 |
| apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 7 |
| apply --by=manager writes no row when one answer in the call is owner only | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 7 |
| apply --by=manager refuses an owner-only pause and route still waits for the owner (one `it.each` over `UNSETTLED` and `CHECK_HARM`) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 7 |
| answers nulls a manager answer outside an active managed run and flags it | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 8 |
| answers prints a manager answer inside a bound managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 8 |
| Decision Pause step 5 asks the owner about an item decisions answers flags | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| counts shows who may answer each option in a bound managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| counts shows an unclassified pause as owner only | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| counts shows the manager command and both owner command forms with the absolute decision file path (a run with no `host` file, or one naming no known host) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| counts shows only the owner command form for the host the run's host file names (one `it.each` over `codex` and `claude`) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| check shows the same who-may-answer lines on resume | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| counts show is unchanged outside a managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| rendered mirrors, `cli.md`, shared instructions and word ceilings match the edited sources | Static | `pnpm bkit:gate:static` (`bkit check`, `cli-doc.test.ts`, `instructions.test.ts`, `bkit:text:ceiling check`) | 10 |
| migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 11 |
| route --rerun records Try again by owner with why rerun | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 11 |
| whoMayAnswer reads a challenge task's severity from the plan's task blocks, not a fenced example | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 12 |
| apply --by=manager takes a MEDIUM challenge Accept when a fenced example shows the same task as HIGH | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 12 |
| apply --by=manager refuses a question the owner already answered | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 13 |
| apply --by=worker refuses a plan review passed with another build point when build.plan asks the owner | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 14 |
| counts show holds no absolute checkout path in a bound managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 15 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

<!-- prettier-ignore -->
| Change | Kind | Who notices |
| --- | --- | --- |
| `bkit decisions apply --by=headless` becomes `--by=worker`; `--by=headless` exits 2 with `--by must be owner, manager or worker` | Breaking CLI flag | Any script or prompt that calls the old flag. bkit's only caller is `.bkit/core/workflows/bkit-build.md` (the Limits bullet, Decision Pause step 3 and the step checklist), updated in Task 3. A session that loaded the old workflow text before the upgrade gets exit 2 once; the message names the new values, so the agent can retry with `--by=worker`. |
| `bkit decisions apply --by=rerun` is removed | Breaking CLI flag | No workflow calls it; `bkit decisions route --rerun` stays the re-run writer. |
| `decision-answer.by` values: `owner`, `manager`, `worker`; `headless` and `rerun` are no longer written. `ship`, written by `decisions pending --defer`, stays unchanged and is not rewritten. | Status row contract | Engine readers (Task 2), `.bkit/core/.bkit/jsonl.md`, `docs/data-schema.md`. |
| `bkit upgrade` rewrites every `decision-answer` row with `by: headless` to `by: worker`, and every row with `by: rerun` to `by: owner` with `why: rerun`, in the status logs of the checkout it runs in only, once (Task 1, the owner's answer to Q128). On 2026-12-24 that is 36 tracked `status.jsonl` files and 210 rows (200 `headless`, 10 `rerun`) in this checkout. Another worktree's logs stay unchanged until that worktree merges the new engine and runs its own upgrade. | Upgrade migration | Every consumer's run history, one checkout per upgrade; `docs/migrations.md`. |
| `decision-answer.why` gains `rerun` and `managed-run` beside `headless`, `ask:false` and `settled`; a re-run row is recognised by `why: rerun` whatever its `by`; `decisions route --rerun` writes `by: manager` when an active managed run lists the FID, else `by: owner` | Status row contract | Same readers and docs. |
| `bkit decisions record` rows carry `by: worker` | Status row contract | `DecisionRecordRow` in `.bkit/core/engine/ledgers/status.ts`. |
| `--by=worker` refuses a point whose resolved `ask` is `true` in an attended run | Behaviour | A workflow that ignored `PAUSE_ASK`; the shipped build already calls it only when `PAUSE_ASK` is false. |
| New `--by=manager` with `--answer` (repeatable), `--step`, `--goal`, `--reason`; new exit code `7` (`EXIT_OWNER_ONLY`) on `decisions apply`; `--step`, `--goal` and `--reason` stay refused with `--by=owner` and `--by=worker` | New CLI contract | The manager; `.bkit/core/.bkit/cli.md`. |
| `bkit decisions answers` items gain a `flag` field, and a manager answer outside a bound managed run prints `answer: null` | Output contract | `.bkit/core/workflows/bkit-build.md` Decision Pause step 5 (updated in Task 8), and the prompts that read `answers`: `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`, `bkit-build-plan-tests`, `bkit-build-plan-verify`, `bkit-debug-failure-diagnose` and `bkit-debug-failure-remediate`. |
| `/bkit-build` Decision Pause step 5 treats an item that `decisions answers` prints with a `flag` as unanswered: it asks the owner and records only his reply with `--by=owner` | Workflow behaviour | The owner, on a standalone resume of a build a managed run paused. |
| `bkit decisions counts` / `check` `show` gains a `Who may answer` block in a bound managed run | Output contract | The worker shows `PAUSE_SHOW` word for word and passes it to the manager. |
| New file `<git-common>/bkit-outbox/manage/{N}/host` beside the `active` marker: one line holding the manager's host name (`claude`, `codex`, `cursor`, `opencode` or `antigravity`, the host module names of `ModuleName` in `.bkit/core/engine/install/manifest.ts`), written by the manager at run start; the engine only reads it, and a missing file or unknown name prints both owner forms | New file contract | The manager: `/bkit-manage` (#1073) writes it in each per-host copy, and until then the manual #260 manager prompt; `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority (Task 10). |
| `## Decisions Taken Without You` lines read `({by}, {why}, {runtime})` instead of `({why}, {runtime})` | Owner-facing summary text | The owner, in every workflow summary. |
| New names: `whoMayAnswer` (`open-decision.ts`), `MANAGER_ANSWER_POINTS` and `OWNER_ONLY_QUESTIONS` (`shared/settings.ts`), `managedRunFor` (`commands/lib.ts`, returns the bound run's folder or `null`), `WorkerAnswer` (replaces `HeadlessAnswer`), `EXIT_OWNER_ONLY` (`decisions.ts`), `migrateStatusAnswerText`, `migrateStatusLogs` and `isStatusLog` (`ledgers/migrate.ts`), `migrateDecisionAnswerBy` (`install/modules/core.ts`); `SEVERITY` moves from `summary.ts` to `plan-blocks.ts` | Naming | Engine code only. |

**Sensitive-file changes:**

- `.bkit/core/engine/install/version-file.ts` (Task 1): `mergeCanonicalHashes` also skips `docs/plans/*/logs/*/status.jsonl`, beside the ledgers it skips today, so `bkit check` never records a drift hash for a run log the upgrade rewrites. It removes no hash that exists today, because the install never wrote a status log. Listed because the file decides what `bkit check` treats as drift. Approved by the owner exactly as written: "Q115 A", 24 December 2026, https://github.com/cbartens/bkit/issues/1300#issuecomment-8033302510.

The plan touches no CI workflow, hook, guard, install permission, secret or release file. The workflow and rule edits stay word-neutral, so `scripts/gate/bkit-text-ceiling.json` does not change. The guard's owner-answer patterns (`.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/engine/install/shell-permissions.ts`) match only `--by[= ]owner`, so `--by=manager` and `--by=worker` need no guard change. The guard test fixtures that pass `--by=headless` (`guardrails-tiers.test.ts`, `shell-permissions.test.ts`, `install/modules/index.integration.test.ts`) stay unchanged: they prove the guard ignores a non-owner `--by` value, which any non-owner value shows, and guard tests are treated as sensitive files.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption 1 [check this first]:** A managed run's marker file lists the work it covers, one FID or bare issue number per line. On 2026-12-24 the local `<git-common>/bkit-outbox/manage/1094/active` held lines such as `1300-manager-s-answer` and `1073`. No file in this repository documents that format: the manual manager prompt on #260 writes it. The engine treats a run as bound when a line equals the FID or the FID's leading number, and it cannot tell a stale marker from a live one, so a leftover marker binds the run until the manager removes it (the owner's answer to Q8, decision `1300-manager-answers-honoured-only-in-bound-runs`). → If the marker holds something else, `--by=manager` refuses every manager answer and `decisions answers` ignores every manager row.
- **Assumption 2:** The decision file's `Question:` and `From:` header lines decide which point a pause belongs to, so `--by=manager` takes no `--point` flag. → If a pause type is written without those headers, the engine treats it as unclassified and the owner must answer it.
- **Assumption 3:** A challenge finding's severity comes from the `**Severity:**` meta line of its plan task block, the line `challenge.ts` writes. A task with no readable severity is treated as owner-only to accept. → If challenge items stop naming a `TASK {N}`, every challenge `Accept` goes to the owner.
- **Assumption 4:** A worker answer at a point whose `ask` is `true` in an attended run is always wrong, because `.agents/rules.md` § Orchestrator Rules **Decide or ask** says such a point is asked (Decision order step 3). → If some flow legitimately needs it, that flow stops with exit 2 instead of recording a row.
- **Assumption 5:** Exit code `7` is unused by `bkit decisions apply` (it uses 2, 3, 4, 6 and 8 today). → If it is taken, Task 7 picks the next free code from `OWN_EXIT_MIN` to `OWN_EXIT_MAX` in `.bkit/core/engine/commands/lib.ts`.
- **Assumption 6:** #1335 lands in its own change. Both changes edit `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority and `decisions.ts`; the conflicts are textual. → If #1335 removes `workflow:ship.confirm-assumed` first, Task 10's table edit rebases onto that.
- **Assumption 7 — Printing who may answer each question (settled Q4):** A) Include it: Task 9 adds a `Who may answer` block to the pause's `show` lines in a bound managed run, built from the same rules the refusal uses. Step: 3. Reason: the issue's newest comment records this as the owner's idea of 24 December 2026 and says it is for this issue's plan to work out, so the issue thread itself puts it in scope; it also lists the tests Task 9 plans. Evidence: https://github.com/cbartens/bkit/issues/1300#issuecomment-8021848794. An owner answer overrides it. → If the owner overrides it, Task 9, its two `decisions.test.ts` tests and their `Derived Test Matrix` rows leave the plan, and the manager keeps routing by memory.
- **Assumption 8 — The manager's host file (the owner's answer to Q5, decision `1300-manager-host-file-picks-owner-command-form`):** At run start the manager writes its host name into `<git-common>/bkit-outbox/manage/{N}/host`, beside the `active` marker, as one line holding `claude`, `codex`, `cursor`, `opencode` or `antigravity`. Workers do not carry the host. `/bkit-manage` (#1073) writes the file in each per-host copy, and until then the manual #260 manager prompt writes it; this plan does not plan that work. Task 9 reads the file from the folder `managedRunFor` returns, and Task 10 documents it in `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority. → If the writer uses another name, or no writer exists yet, the `Who may answer` block prints both owner forms, each labelled with its host, so the owner still gets a form that his host's guard accepts.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest approach — the issue's `Smallest fix` (source: issue body § Smallest fix, plus the owner's naming decision).** Add `--by=manager` with `--answer`, `--step` and `--goal`; refuse Group 4 and unknown points; rename `headless` to `worker` and fold `rerun` into `owner` with `why: rerun`; update every exact-value reader and doc; fix `why: ask:false` on `ask: true` points. It leaves out the `answers` binding check (in the issue's "What should happen"), the printed who-may-answer lines (2026-12-24 comment), any handling of old rows, `by` on `record` rows and the summary line. It gives up correct routing for runs paused across the upgrade, and a manager that learns the rules from the printed lines. **The plan takes it**, plus the `answers` check (in the issue text), the printed who-may-answer lines (in the issue thread, settled as Assumption 7), the upgrade rewrite of old rows (the owner's answer to Q2) and `by` on `record` rows with the summary line (the owner's answer to Q6).
2. **Trust a `--point` flag for `--by=manager`, as `--by=worker` does.** Rejected, Decision order step 1: an honest wrong flag would let the manager answer a plan review. The decision file's own header decides (decision `1300-manager-answers-checked-per-option`).
3. **Classify per point, not per chosen option.** Rejected, Decision order step 3: `.agents/rules.md` § Manager Rules **Owner-only questions** reserves accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding to the owner, inside points the table gives the manager.
4. **Keep `--by=rerun` as a CLI mode that writes `by: owner`.** Rejected, Decision order step 2: decision `489-no-code-without-a-production-caller`; `decisions route --rerun` is the only caller (decision `1300-rerun-answers-only-through-route`).
5. **Write `--by=worker` rows at an `ask: true` point with a new `why`.** Rejected, Decision order step 3: **Decide or ask** says such a point is asked (decision `1300-worker-answers-follow-the-ask-setting`).
6. **Bind manager answers through prompt text only.** Rejected, Decision order step 3: `.bkit/workflows.md` § Managed-run ask-point authority limits Group 2 to a bound child FID, and the deferral this closes asks for the engine to check it (decision `1300-manager-answers-honoured-only-in-bound-runs`).
7. **Read old rows as the new values at parse time, or no migration.** Rejected by the owner's answer to Q2 (decision `1300-old-by-values-migrated-on-upgrade`): an idempotent migration rewrites the old rows once during `bkit upgrade`, as the **bkit migrations** rule requires, in the checkout the upgrade runs in only (the owner's answer to Q128).
8. **Parse the authority table at run time.** Rejected by the owner's answer to Q7 (decision `1300-who-may-answer-rules-in-engine-with-parity-test`): engine lists plus a parity test.
9. **A liveness check on the managed-run marker.** Rejected by the owner's answer to Q8 (decision `1300-manager-answers-honoured-only-in-bound-runs`): the boundary sentence makes marker removal the manager's job; the liveness contract itself is `Out of Scope`.
10. **Future phase:** a `decisions record --by=manager` for a manager answering `ask:design.grill` turns, and the harvest's split of manager-answered stops from owner waits. Both are listed under `Suggested Scope Expansion` for the owner, and the harvest split is also an `Out of Scope` row.

## Out of Scope

The issue has no `Out of Scope` section. The plan review and scope check named these exclusions; each has a `docs/deferrals.jsonl` row.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| A liveness contract for `<git-common>/bkit-outbox/manage/*/active` markers: who writes a marker, what it holds, and when it is removed (deferral `1300-oos-managed-run-marker-liveness`) | `Exempt`: the plan records and checks who answered; a liveness signal is a new contract with the manual manager prompt, which this repository does not hold; the owner chose to make marker removal the manager's job instead (answer to Q8). | The manager prompt on #260, or the managed-run marker work in #1073. |
| The rest of deferral `1153-manager-answer-command-and-attribution-readers`: `via` / `words` checks on `owner-answer` and `decision-answer` rows, the harvest and `status.ts` split of manager-answered stops from owner waits and `human-confirm` friction, and the `docs/observability.md` note (deferral `1300-oos-manager-attribution-readers-rest`) | `Exempt`: the manager's command, its checks and the summary listing meet the issue's goal; the rest adds reporting on top of them. | #260 WS-5 and WS-14, and #1073, as the original row names. |
| Failure `later-group-takeover-invisible-to-gate-rerun`: the gate re-run in `decisions route` looks for pending takeovers in the current group only (deferral `1300-oos-later-group-takeover-gate-rerun`) | `Exempt`: it concerns takeover scoping in `decisions route`, not who answers; the plan does not change that code. | Its own fix, from the failure row. |
| Reconcile authority row `prompt:gate-opt-out-forbidden` (Group `2`, workers may take a manager `Fix now` for an opt-out) with `whoMayAnswer`, which makes the `forbids it` hard blocker owner only for every option (deferral `1300-oos-gate-opt-out-authority-reconcile`) | `Exempt`: `whoMayAnswer` fails closed to the owner, which is safe; letting the manager answer it widens manager authority, which is an owner decision. | A later change to `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority and `whoMayAnswer`. |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| The rest of the covered deferral: `via` / `words` checks on `decision-answer` rows, the harvest and `status.ts` split of manager-answered stops from owner waits and `human-confirm` friction, and the `docs/observability.md` note | `docs/deferrals.jsonl` `1153-manager-answer-command-and-attribution-readers` | Manager attribution in status rows; Tasks 3 and 6 | Re-deferred under `1300-oos-manager-attribution-readers-rest` (`Out of Scope` row 2), so the original row is not closed by this plan. Fold the rest in only by human decision; the original row can then close with this change. |
| Close the deferral that parks `--by=manager` itself | `docs/deferrals.jsonl` `1180-oos-manager-answer-kind` (TRIAGED, "The manager answer identity remains in the manager landing workstream") | Tasks 6 and 7 build exactly that answer kind | Close it with this change, by human decision. |
| A manager's `Fix now` to a `Sensitive files` question recorded as the owner's | `docs/deferrals.jsonl` `1155-ask-owner-change-challenge-low-bkit-core-workflows-bkit-build-md-218-92f9b6fd` (TRIAGED) | Task 5 makes every option of a `Sensitive files` item owner only, and Task 7 refuses it | Close it with this change, by human decision, once Task 7's refusal lands. |
| Show owner-answer commands only in the guard's standard form | #1303 — Show owner-answer commands only in the guard's standard form (OPEN) | Task 9's printed owner commands | Keep separate; Task 9 prints only the guard's standard forms, one per the run's `host` file or both when it has none (the owner's answer to Q5), so #1303's planned check passes. |
| Owner waits answered through `decisions apply` are counted as idle | #1334 — Owner waits answered through decisions apply are counted as idle (OPEN) | Its fix closes an `owner-pause` on a `decision-answer` with `by: owner`, which after this plan also matches re-run rows | Keep separate; note on #1334 that it should skip `why: rerun`. |
| Let the manager accept test exceptions it can prove | #1333 — Let the manager accept test exceptions it can prove (OPEN) | `UNPROVEN` and `CHANGED_TESTS` in `OWNER_ONLY_QUESTIONS` (Task 5) | Keep separate; it depends on this issue. |
| `earlierUsedUpPause` should skip a pause settled by an owner or manager answer | `docs/deferrals.jsonl` `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-301-8243057c` (OPEN) | Task 6's manager `Try again` | Keep deferred unless the human folds it in. |
| A build interrupted between `decisions route --rerun` and `steps finish` does not resume the gate re-run | `docs/deferrals.jsonl` `1001-build-engine-routes-challenge-low-bkit-core-workflows-bkit-build-md-75-347c4673` (TRIAGED to #1000 — Build: one engine command decides each fix-loop round) | Its fix reads the re-run answer, which Task 3 writes as `by: owner` with `why: rerun` | Keep with #1000; note there that the re-run answer is keyed on `why: rerun`, not `by`. |
| Let the manager grant extra challenge rounds | `docs/deferrals.jsonl` `883-oos-manager-grants-challenge-rounds` (OPEN) | Task 5's owner-only `UNSETTLED` rule | Keep deferred. |
| List grill answers assumed because the owner stopped the interview (a `why: stopped` value) | `docs/deferrals.jsonl` `902-grill-stop-assumptions-not-listed` (OPEN) | Task 3's `why` value list | Keep deferred. |
| Refuse `--answer` (and a lone `--fix-task`) on `--by=worker`, which the old headless branch ignores silently | `docs/failures.jsonl` `later-group-takeover-invisible-to-gate-rerun` (a worker passed `--answer=Q1=A` with headless); plan review | `apply --by=worker` (Task 3) | Fold in by human decision: one check in the branch Task 3 rewrites, beside the `1214-…` row below. |
| Refuse a lone `--fix-task` passed with `--by` | `docs/deferrals.jsonl` `1214-build-recording-fix-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1125-79facc62` | `decisions apply` flag parsing (Tasks 3 and 6); removing `--by=rerun` removes half of it | Fold in by human decision: one check in the code Task 3 already rewrites. |
| `decisions record --from-grill` stamps `why: ask:false` after an owner-stopped grill | `docs/deferrals.jsonl` `902-show-every-choice-challenge-low-bkit-core-workflows-bkit-design-md-342` | Honest `why` values on `record` rows (Task 3) | Keep deferred: it needs a design-workflow change, not an engine one. |
| A text-ceiling raise attributed only by a headless assumed answer | `docs/deferrals.jsonl` `1151-rules-say-workflow-challenge-low-scripts-gate-bkit-text-ceiling-json-3` | Who-decided attribution | Keep deferred: an owner-only file needs an owner gate, not a row value. |
| A manager answer for `ask:design.grill` through `decisions record --by=manager` | `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority row `ask:design.grill` | `decisions record` (Task 3) | Needs a design decision: `owner-answer` rows with `by: manager` already cover grill turns. |
| Drop the manager prompt's own routing text once the pause prints who may answer | #260 — Create and refine the bkit-manage prompt; issue comment 2026-12-24 | Task 9 output | Keep as a #260 prompt revision after this lands; the prompt is not in this repository. The same revision writes the run's `host` file until `/bkit-manage` (#1073) does (the owner's answer to Q5). |
| A repeat used-up pause drops `Decide` from its loop question | `docs/deferrals.jsonl` `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-698-6180b6f1` | `pauseDisplay` and loop questions (Task 9) | Keep deferred: separate loop-question wording defect. |
| The orchestrator's own Q1 on challenge, changed-tests and unproven pauses | `docs/deferrals.jsonl` `958-agents-orchestrator-write-challenge-low-bkit-core-workflows-bkit-build-md-290` | Decision Pause recording | Keep deferred. |
| The owner-answer guard misses a bkit path held in a shell variable | `docs/failures.jsonl` `guard-decisions-apply-owner-variable-bypass` | `decisions apply --by=owner` | Keep deferred: guard work, and guard files are sensitive. |
| Plan review honours its ask setting in managed runs and at ship | #1335 — Plan review ignores its ask setting in managed runs and at ship | `.bkit/core/.bkit/workflows.md` authority section, `decisions.ts`, ship confirmation | Keep separate; sequence the two changes (Integration Shape). |

## Security & Privacy

- [ ] **New API Route** — not applicable: bkit exposes no HTTP route.
- [ ] **New DB Table/Column** — not applicable: status rows are JSONL fields in a tracked file (`docs/data-schema.md` § Checkout records).
- [x] **Role-Gated Mutation** — the engine, not the prompt, checks who may answer: `--by=manager` refuses an owner-only option with exit 7 and refuses outside a bound managed run (Tasks 4 to 7); `decisions answers` hides an unbound manager answer, and `/bkit-build` asks the owner about it instead of recording it as his (Task 8). `--by=owner` keeps the host Allow-prompt guard from #1234, unchanged.
- [x] **User Input** — validated in the handler: `--answer` matches `Q{n}={letter}` against the file's options; `--step` is 1-6 with `--goal` only at 6 (`stepFlags`); `--reason` and `--goal` are single lines (`lineFlag`); the decision file path stays inside its checkout (`appendRow`). Marker lines are read as plain text and compared for equality only, and the run's `host` file is compared against the five host names only, never run or put into a path (`docs/security.md` § Input validation).
- [ ] **PII** — not applicable: rows carry no personal data.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable.

The threat model is `Agents mean well` (`.agents/rules.md` § Security & Data **Threat model**): the checks catch an honest manager picking the wrong command or a wrong flag. A forged marker line or a hand-written `by: manager` row is out of the threat model.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** no package is added or removed; `package.json` and `pnpm-lock.yaml` are untouched.
- [x] **Dependency Versions:** `pnpm bkit:deps:outdated` (2026-12-24) lists only dev-tool patch or minor gaps (`vitest` 5.1.0 → 5.1.2, `oxlint` 1.92.0 → 1.98.0, `prettier` 3.9.10 → 3.10.3, `tsx` 4.23.15 → 4.23.16) plus `cross-spawn` 7.1.2 → 8.0.0, `@types/node` 24 → 26 and `vite` 6 → 8 majors; none blocks this change. Node v24.22.0 matches `.nvmrc` (24); pnpm 10.34.9.
- [x] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`; every capability extends an existing module, and no new file is planned.
- [x] **User Context:** every file the plan names was opened in this worktree. The missing fact is Assumption 1 (marker format), in `Open Questions & Assumptions`; the acceptance text comes word for word from the #1300 issue body (the owner's answer to Q1).
- [x] **Project Context:** read `docs/decisions.jsonl` rows `1193-directed-status-rows`, `1153-managed-run-ask-point-authority`, `891-resume-reruns-a-red-gate-pause`, `902-apply-headless-point-flag`, `957-reruns-follow-answers`, `1180-headless-recommended-stop`, `1234-owner-answer-prompts-in-managed-runs-where-a-person-is-asked`, `489-no-code-without-a-production-caller` and `build-plan-execute-renamed-to-build-plan-tasks-with-read-aliases-and-an-overrides-migration`; `docs/knowledge.jsonl` row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`.
- [x] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` assessed through `.agents/docs.md`; the tiers and test placement follow `docs/testing.md` (see `Documentation Consultation`).
- [x] **Prerequisite Plans:** None. #1335's plan touches the same files; see Assumption 6 and `Integration Shape` under the runbook.

### Conditional

- [ ] **Secrets & Env Vars:** not triggered: no credential is added.
- [x] **Schema State:** the status-row contract is checked against `docs/data-schema.md` § Checkout records and `.bkit/core/.bkit/jsonl.md`; bkit has no database.
- [x] **Architecture & UI:** engine edits stay in `.bkit/core/engine/commands/`, `ledgers/` and `shared/` per `docs/architecture.md` § File placement; no UI.
- [x] **Observability:** no new log prefix; refusals print through the command's usage and exit codes; the summary line change is recorded in `docs/observability.md` § Bookkeeping effects and receipts (Task 10).
- [ ] **Deployments & Setup:** not triggered: no CI, release or setup change.
- [ ] **Notifications:** not triggered.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — engine file placement | `docs/architecture.md` § Package boundaries, § File placement | covered | None. |
| technology | `docs/technology.md` | yes — TypeScript engine, Vitest | `docs/technology.md` § Stack, § Conventions | covered | None. |
| security | `docs/security.md` | yes — who may answer is an authorization check | `docs/security.md` § Trust boundaries, § Authorization, § Input validation; `.agents/rules.md` § Security & Data **Threat model** | covered | None; the owner-answer guard row is unchanged. |
| testing | `docs/testing.md` | yes — tiers and test-first | `docs/testing.md` § Stack, § Tiers this project has, § Which tier does a behaviour need?, § Test first, § Key test files, § A guard asserts the rule, not the sentence that explains it | covered | Task 10 updates only the § Key test files rows whose description this change makes wrong, and adds no row that copies a test name (the owner's answer to Q113). |
| data schema | `docs/data-schema.md` | yes — status `decision-answer` fields | `docs/data-schema.md` § Checkout records; `.bkit/core/.bkit/jsonl.md` § decision-answer notes | covered | Task 10 updates the `by` / `why` values. |
| migrations | `docs/migrations.md` | yes — the upgrade rewrite of old rows (the owner's answer to Q2) | `docs/migrations.md` § Migrations (row `Ledger rows moved to schema: 2`, the same rewrite-in-place pattern) and its `Rules` header; `.agents/rules.md` § Repo Authoring **bkit migrations** | covered | Task 1 adds a row with release range "up to 6.3.x" and its tests. |
| observability | `docs/observability.md` | yes — summary line | `docs/observability.md` § Bookkeeping effects and receipts, § Log Format | partial | No new prefix; Task 10 notes the summary line. |
| deployments | `docs/deployments.md` | no — no CI or release change | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| noise | `docs/noise.md` | no — no signal downgrade | none | none | None. |
| setup | `docs/setup.md` | no — no local setup change | none | none | None. |
| capabilities | `docs/capabilities.md` | yes — reuse search | `docs/capabilities.md` rows `Owner decisions`, `Persistent project knowledge` | partial | Product-level rows only; no row to change. |
| areas | `docs/areas.md` | yes — responsibility | `docs/areas.md` § Area breakdown (`Planning, delegation and human decisions`) | covered | None. |
| workflow catalog | `.bkit/workflows.md` | yes — ask points, authority table and the managed-run folder | `.bkit/core/.bkit/workflows.md` § Ask points, § Managed-run ask-point authority (its **Active-run boundary and resolution** bullets name the `active` marker and no `host` file), status row table | covered | Task 10 updates it, including the run's `host` file (the owner's answer to Q5); Task 5 checks parity. |
| host catalog | `.bkit/providers.md` | yes — the owner-answer guard row names `--by=headless` | `.bkit/core/.bkit/providers.md` § Guardrails, `Owner answers` row | covered | Task 10 updates the row to `--by=worker`; Task 9 reads it for the owner command forms. |
| CLI catalog | `.bkit/cli.md` | yes — `decisions apply` flags | `.bkit/core/.bkit/cli.md` `decisions` table; `pnpm cli:sync` | covered | Regenerated in Tasks 3, 6, 7, 8 and 10. |
| ledger format | `.bkit/jsonl.md` | yes — `decision-answer.by` | `.bkit/core/.bkit/jsonl.md` § Ledgers & Writers and status notes | covered | Task 10 updates the `by` note and the `--by=headless` example in § Ledgers & Writers. |
| authoring | `.bkit/authoring.md` | yes — rules and workflow edits | `.agents/rules.md` § Repo Authoring; knowledge row on word-neutral edits | covered | Tasks 3, 8 and 10 keep edits word-neutral. |
| shared instructions | `.bkit/instructions.md` | yes — rule and shared sentence | `.bkit/instructions.md` `Decide or ask` entries and the build checklist sentence | covered | Tasks 3, 8 and 10 run `pnpm instructions:sync`. |
| decisions | `docs/decisions.jsonl` | yes | rows listed under Pre-Flight **Project Context** | covered | Eight `1300-*` decision rows and four `1300-oos-*` deferral rows written (Ledger rows line). |
| knowledge | `docs/knowledge.jsonl` | yes | row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps` | covered | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database. The change is to the `decision-answer` row of each run's `status.jsonl` (`docs/data-schema.md` § Checkout records). `bkit upgrade` rewrites old `by` values in place, once (Task 1).

### Data Schema Usage

- **Input (Read):** `decision-answer.by`, `.why`, `.q`, `.answer`, `.file`; `decision-counts.loop`; `workflow-started.limits`; decision file headers `Question`, `From`, `Plan`; plan task `**Severity:**` meta lines; `<git-common>/bkit-outbox/manage/*/active` lines; the bound run's `<git-common>/bkit-outbox/manage/{N}/host` line.
- **Output (Write):** `decision-answer` rows from `decisions apply --by=manager|worker|owner`, `decisions route --rerun` and `decisions record`; rewritten `decision-answer` rows from the `bkit upgrade` migration.

### Data Schema Changes

- **MODIFY:** `decision-answer.by` (string): values `owner | manager | worker`, plus `ship` from `decisions pending --defer`, unchanged and not rewritten; `headless` and `rerun` are no longer written, and `bkit upgrade` rewrites them once to `worker` and `owner` + `why: rerun` (Task 1).
- **MODIFY:** `decision-answer.why` (string): values `headless | ask:false | settled | rerun | managed-run`; readers recognise a re-run row by `why: rerun` whatever its `by`; a re-run row says `by: manager` when an active managed run lists the FID, else `by: owner`.
- **MODIFY:** `decisions record` rows (`DecisionRecordRow`): add `by: worker`.
- **ADD:** on `--by=manager` rows: `by: manager`, `why: managed-run`, `point` (`build.verify`, `build.holistic`, `build.tests` or `build.challenge`), `question`, `chose`, `reason`, `step`, `goal?`, `runtime`, `assumed` (true only for `Accept`).

## Reuse Inventory

Every capability below is a bkit-internal contract (status rows, decision files, the managed-run marker). No framework built-in or external practice covers it, so the `Search performed` cells record in-repo searches only.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Manager answer command | `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -n 'by must be\|by === "' decisions.ts`; `find_symbol decisionsCommand`; `docs/capabilities.md` `Owner decisions` | `decisions apply` — has `--answer` parsing, `answerRow`, `stepFlags`, `lineFlag`; missing a `manager` branch | EXTEND | Add the `manager` branch beside `owner`, reusing the answer parser and row writer. |
| Worker answers with an honest `why` | `.bkit/core/engine/commands/workflow/decisions.ts` (`applyRecommendations`) | `git grep -n '"headless"'` across engine; `git grep -n frozenAskSetting\|askSetting counters.ts` | `applyRecommendations` and the `--by=headless` branch; `frozenAskSetting` / `askSetting` in `counters.ts` resolve `ask` | EXTEND | Rename the branch to `worker`, write `by: worker`, take `why` from the resolved setting. |
| Who-may-answer rules per option | `.bkit/core/engine/commands/workflow/open-decision.ts` | `git grep -n 'PLAN_REVIEW\|isPlanReviewHeader'`; `DecisionItem` read; `SEVERITY` in `summary.ts`; `parsePlanBlocks` in `plan-blocks.ts` | `decisionFileHeader`, `decisionItems`, `isPlanReviewHeader` parse what the rules need; no authority logic exists | EXTEND | Add `whoMayAnswer` beside the header and item readers; reuse `parsePlanBlocks` and the `SEVERITY` pattern. |
| Severity pattern shared by the summary and `whoMayAnswer` | `.bkit/core/engine/commands/workflow/plan-blocks.ts` | `git grep -n SEVERITY` in `commands/workflow/`; `summary.ts` imports from `open-decision.ts` | `SEVERITY` in `summary.ts` (module-private) | EXTEND | Move `SEVERITY` into `plan-blocks.ts`, the task-block parser both modules use, and import it in `summary.ts` and `open-decision.ts`; exporting it from `summary.ts` would make `open-decision.ts` and `summary.ts` import each other. |
| Who-may-answer point lists | `.bkit/core/engine/shared/settings.ts` | `git grep -n 'export const ASK_POINTS'`; deferral `1153-runtime-typescript-ask-policy-registry` | `ASK_POINTS`, `SETTLE_POINTS` | EXTEND | Add `MANAGER_ANSWER_POINTS` and `OWNER_ONLY_QUESTIONS` beside `ASK_POINTS` (decision `1300-who-may-answer-rules-in-engine-with-parity-test`). |
| Table parity check | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | `git grep -l 'Managed-run ask-point authority' .bkit/core/engine` | The authority audit; builds `ASK_POINT_EXPECTED_GROUP` in the test | EXTEND | Assert the engine lists against the table's `Group` column. |
| Managed run bound to a FID | `.bkit/core/engine/commands/lib.ts` | `git grep -n 'isManagedRun\|bkit-outbox/manage'`; `.bkit/core/hooks/guardrails-context.js` `guardManaged` | `isManagedRun` walks `manage/*/active` but ignores the FID; the hook copy is shipped hook code | EXTEND | Add `managedRunFor(cwd, fid)` sharing the directory walk; `isManagedRun` keeps its one caller (`workflows.ts`). |
| Old row values rewritten on upgrade | `.bkit/core/engine/ledgers/migrate.ts` | `git grep -n 'migrateLedgers\|migrateLedgerText'`; `git grep -n 'migrateLedgerSchema'`; `docs/migrations.md` § Migrations | `migrateLedgerText` / `migrateLedgers` rewrite ledger rows in place (drop an old copy, temp file + rename, `withTargetLock`, `pendingLedgerIntentsFor`); they cover only `SCHEMA_LEDGERS`, not status logs | EXTEND | Add `migrateStatusAnswerText` and `migrateStatusLogs` beside them, on the same write path (decision `1300-old-by-values-migrated-on-upgrade`). |
| Upgrade-path call of the status rewrite | `.bkit/core/engine/install/modules/core.ts` | `git grep -n 'migrateLedgerSchema\|function runBkitDocs'` | `migrateLedgerSchema`, called by `runBkitDocs` on install and upgrade | EXTEND | Add `migrateDecisionAnswerBy` beside it, recorded in the write set the same way, so a dry run computes the same writes. |
| Status logs kept out of drift hashes | `.bkit/core/engine/install/version-file.ts` (`mergeCanonicalHashes`) | `git grep -n isSchemaLedger` | `isSchemaLedger` keeps ledgers out of `canonicalHashes` | EXTEND | Also skip paths `isStatusLog` matches, so a rewritten run log never gets a hash. |
| Exact-value readers | `open-decision.ts`, `summary.ts`, `counters.ts` | `git grep -n -E 'by (===\|!==) "(headless\|rerun\|owner\|manager)"'` | `isAutomaticStop`, `gateRerunPause`, `continuedByOwner` | EXTEND | Switch to the new values and skip `why: rerun` where only the owner's own answer counts. |
| Re-run writer | `.bkit/core/engine/commands/workflow/decisions.ts` (`answerRerun`) | `git grep -n 'answerRerun\|by=rerun'` | `answerRerun`, called by `route --rerun` and `apply --by=rerun` | EXTEND | Write `why: rerun` with `by: manager` when `managedRunFor` holds, else `by: owner`; drop the `apply` caller. |
| `record` rows say who | `.bkit/core/engine/commands/workflow/decisions.ts` (`record`) | read `record.run` | `base` row builder | EXTEND | Add `by: worker` to `base`. |
| Summary names who decided | `.bkit/core/engine/commands/workflow/summary.ts` (`choiceLine`) | `git grep -n choiceLine` | `choiceLine` prints `({why}, {runtime})` | EXTEND | Print `({by}, {why}, {runtime})` when `by` is set. |
| `answers` ignores unbound manager rows | `.bkit/core/engine/commands/workflow/decisions.ts` (`answers`) | read `answers.run` | `answers` emits items from `pauseOf` | EXTEND | Null the answer and add `flag` when `managedRunFor` is false. |
| The build asks the owner about a flagged manager answer | `.bkit/core/workflows/bkit-build.md` (Decision Pause step 5) | `git grep -n 'decisions answers' .bkit/core/workflows/bkit-build.md`; `workflow-shape.test.ts` `Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now` | Step 5's `{ANSWER_FLAGS}` rule reads `decisions answers` | EXTEND | Treat an item `decisions answers` prints with a `flag` as unanswered, so the owner is asked and only his reply is recorded with `--by=owner`. |
| Who-may-answer lines at a pause | `.bkit/core/engine/commands/workflow/decisions.ts` (`pauseDisplay`) | `git grep -n pauseDisplay`; `git grep -n resolveBkitBinary` | `pauseDisplay` builds `show` for `counts` and `check`; `resolveBkitBinary` in `repo.ts` gives the bkit path | EXTEND | Append the block when bound; reuse `resolveBkitBinary`. |
| Owner command form for the manager's host | `.bkit/core/engine/commands/lib.ts` (`managedRunFor`) | `git grep -n -E 'bkit-outbox/manage\|"manage"'` across the engine and hooks; `git grep -n -E '"antigravity"'` for a host name list; `git grep -n -E 'export function (detectHost\|currentHost\|hostOf)'` | `isManagedRun` walks `manage/*/active` (the hooks hold their own copies); no reader of a `host` file and no runtime host detection exist; `ModuleName` in `install/manifest.ts` lists the five host names | EXTEND | `managedRunFor` returns the bound run's folder instead of a bare `true`, so `pauseDisplay` reads `host` from that folder with no second walk; the host names come from `ModuleName` (the owner's answer to Q5). |
| Owner-only exit code | `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -n 'EXIT_[A-Z_]* = [0-9]'` | `EXIT_HARD_BLOCKERS = 4`, `EXIT_BAD_DECISION = 6`; `EXIT_ROW_REFUSED = 8` in `ledgers.ts` | EXTEND | Add `EXIT_OWNER_ONLY = 7` beside them. |
| Built-CLI integration test | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | `git grep -l '"decisions"' -- '*.integration.test.ts'` | `choices taken without the owner reach the summary (headless, built CLI)` | EXTEND | Update the worker line and the `recordDesignAndBuild` helper; the manager summary and ship cases are unit fixtures in `summary.test.ts` (the owner's test-trim answer). |

## Architecture & Component Changes

**Ledger rows:** `1300-by-names-who-decided`, `1300-manager-answers-checked-per-option`, `1300-worker-answers-follow-the-ask-setting`, `1300-rerun-answers-only-through-route`, `1300-manager-answers-honoured-only-in-bound-runs`, `1300-old-by-values-migrated-on-upgrade`, `1300-who-may-answer-rules-in-engine-with-parity-test`, `1300-manager-host-file-picks-owner-command-form`, `1300-oos-managed-run-marker-liveness`, `1300-oos-manager-attribution-readers-rest`, `1300-oos-later-group-takeover-gate-rerun`, `1300-oos-gate-opt-out-authority-reconcile`

### Database Migrations

None. bkit has no database. The upgrade rewrite of old status rows (Task 1) is registered in `docs/migrations.md`.

### Engine — upgrade migration of old rows

#### [MODIFY] `.bkit/core/engine/ledgers/migrate.ts`

- **Existence Check:** exists; `migrateLedgerText`, `migrateLedgers`, `SCHEMA_LEDGERS`, `isSchemaLedger`.
- New export `migrateStatusAnswerText(text)`: a `decision-answer` line with `by: "headless"` becomes `by: "worker"`; one with `by: "rerun"` becomes `by: "owner"` with `why: "rerun"`; every other line (other row types, `by: "ship"`, rows already rewritten, lines that do not parse) stays byte for byte; an old line whose rewrite is already a line of the file is dropped, as `migrateLedgerText` drops an old copy.
- New export `migrateStatusLogs(root, dryRun)`: runs `migrateStatusAnswerText` over every `docs/plans/*/logs/*/status.jsonl` under `root`, under `withTargetLock` and through a temp file and rename, and refuses a file with pending ledger intents, as `migrateLedgers` does.
- New export `isStatusLog(relPath)`: true for a `docs/plans/*/logs/*/status.jsonl` path.

#### [MODIFY] `.bkit/core/engine/install/modules/core.ts`

- **Existence Check:** exists; `runBkitDocs` at line 326, `migrateLedgerSchema` at 535.
- New `migrateDecisionAnswerBy(dryRun, ws, logPrefix)`, called by `runBkitDocs` after `migrateLedgerSchema`: runs `migrateStatusLogs(process.cwd(), dryRun)`, records each rewritten file in the write set and logs one `core:` line per file. It reads no other worktree: it never calls `activeRoots` or `git worktree list`, so a build running the old engine elsewhere keeps its own log (the owner's answer to Q128).

#### [MODIFY] `.bkit/core/engine/install/version-file.ts`

- **Existence Check:** exists; `mergeCanonicalHashes` skips `isSchemaLedger` paths (lines 190 and 201).
- `mergeCanonicalHashes` also skips `isStatusLog` paths (Sensitive-file changes).

### Engine — status rows and readers

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** exists; `DecisionAnswerRow` at line 933, `DecisionRecordRow` after it.
- `DecisionRecordRow` gains `by`; doc comments list the `by` and `why` values.

#### [MODIFY] `.bkit/core/engine/commands/workflow/open-decision.ts`

- **Existence Check:** exists; `isAutomaticStop` at line 285, `decisionFileHeader`, `decisionItems`, `isPlanReviewHeader`.
- `isAutomaticStop` matches `by === "worker"`.
- New export `whoMayAnswer(read, rel, item, option)` → `{ by: "manager" | "owner", point }`: loop question and `Fix now` / `Stop` / `Try again` / `Decide` on `VERIFY_GAPS` / `TESTS_LOOP` / `CHALLENGE` pauses → manager; `Accept` on a verify or holistic gap → owner; `Accept` on a challenge item → manager only for a `MEDIUM` / `LOW` task whose plan block reads `**Fixable:** true`; a hard blocker or a `Sensitive files` item → owner for every option; `OWNER_ONLY_QUESTIONS` → owner; anything else → owner, point `unclassified`. Owner-only options name their table row: `workflow:build.hard-blocker-accept` (gap or finding accepts, hard blockers), `workflow:build.sensitive-file`, or the `OWNER_ONLY_QUESTIONS` point.

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** exists; `gateRerunPause` at line 252, `choiceLine` at 505, `SEVERITY` at 150.
- `gateRerunPause`: the re-run match reads `why === "rerun"` whatever `by` says (a re-run row names the owner or the manager); the in-session `Try again` accepts `owner`, `worker` or `manager` rows whose `why` is not `rerun`.
- `choiceLine`: `({by}, {why}, {runtime})` when `by` is set.
- Imports `SEVERITY` from `plan-blocks.ts` instead of declaring it.

#### [MODIFY] `.bkit/core/engine/commands/workflow/plan-blocks.ts`

- **Existence Check:** exists; `parsePlanBlocks`, imported by `summary.ts` and `open-decision.ts`.
- Exports `SEVERITY`, moved from `summary.ts`, so `whoMayAnswer` reads it without an import cycle.

#### [MODIFY] `.bkit/core/engine/commands/workflow/counters.ts`

- **Existence Check:** exists; `continuedByOwner` at line 522.
- The loop branch (line 563) skips rows with `why === "rerun"`.
- The `UNSETTLED` branch (line 611) and the `UNSETTLED` route check in `decisions.ts` (line 1846) stay as they are: no re-run writer reaches an `UNSETTLED` pause (`route --rerun` needs `From:` verify, holistic or tests, and `apply --by=rerun` is deleted).

### Engine — decisions command

#### [MODIFY] `.bkit/core/engine/commands/workflow/decisions.ts`

- **Existence Check:** exists; `apply` at line 1298, `answers` at 1636, `record` at 1115, `answerRerun` at 413, `applyRecommendations` at 451, `pauseDisplay` at 284.
- `apply --by`: `owner | manager | worker`; `--by=worker` is the former headless branch with `by: "worker"` and `why` from the resolved `ask` (`headlessRun` → `headless`; setting off → `ask:false`; setting on and attended → exit 2 naming the point and `asks the owner`).
- `apply --by=manager`: needs `managedRunFor(cwd, fid)`; `--answer` (repeatable), `--step` (1-6), `--goal` at 6, `--reason` (one line); every answer passes `whoMayAnswer` before any row is written, else exit `EXIT_OWNER_ONLY = 7` naming each refused question and point; `Accept` is written `Accept (assumed)` with `assumed: true`; rows carry `point`, `question`, `chose`, `reason`, `why: "managed-run"`, `runtime`. `--step`, `--goal` and `--reason` stay refused with every other `--by` value.
- `apply --by=rerun` branch deleted; `answerRerun` writes `why: "rerun"` with `by: "manager"` when `managedRunFor(cwd, fid)` holds, else `by: "owner"` (decision `1300-rerun-answers-only-through-route`).
- `record`: every row carries `by: "worker"`.
- `answers`: a `by: "manager"` item outside a bound run prints `answer: null` and `flag: "manager answer outside an active managed run for {FID}"`.
- `pauseDisplay`: in a bound run, builds `Who may answer:`, one line per question, the manager command and the owner form for the host named in the `host` file of the folder `managedRunFor` returns (`codex` → `npx bkit decisions apply --by=owner …`; `claude`, `cursor`, `opencode` or `antigravity` → `"<BKIT>" decisions apply --by=owner …`), or both forms, each labelled with its host, when the file is missing, unreadable or names no known host (the owner's answer to Q5), each with the absolute decision file path and the bkit path from `resolveBkitBinary`. The block is built before the early return for a pause with no loop `decision-counts` row, so a `PLAN_REVIEW` or unclassified pause shows it too.

### Workflow — Decision Pause

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** exists; the Limits bullet (line 113), Decision Pause step 3 (line 265), step 5 (lines 296-314) and the step checklist (line 400).
- `--by=headless` → `--by=worker` (word-neutral).
- Step 5: an item that `decisions answers` prints with a `flag` is unanswered, so the owner is asked and only his reply is recorded with `--by=owner` (word-neutral).
- `HeadlessAnswer` renamed `WorkerAnswer`; summaries, flag help and output descriptions name `worker` and `manager`.

#### [MODIFY] `.bkit/core/engine/commands/lib.ts`

- **Existence Check:** exists; `isManagedRun` at line 1225, `outboxRoot` at 1219.
- New export `managedRunFor(cwd, fid)`: returns the run folder `<outboxRoot>/manage/{N}` whose `active` file has a line equal to `fid` or its leading number, else `null`; callers treat a folder as bound. An unreadable marker counts as not bound (fails closed for the manager). Task 9 reads the run's `host` file from the returned folder.

#### [MODIFY] `.bkit/core/engine/shared/settings.ts`

- **Existence Check:** exists; `ASK_POINTS` at line 88.
- New exports `MANAGER_ANSWER_POINTS` (`VERIFY_GAPS` from `verify` → `build.verify`, from `holistic` → `build.holistic`, `TESTS_LOOP` → `build.tests`, `CHALLENGE` → `build.challenge`) and `OWNER_ONLY_QUESTIONS` (`PLAN_REVIEW` → `ask:build.plan`, `CHECK_HARM` → `workflow:build.check-harm`, `UNSETTLED` → `workflow:build.unsettled`, `UNPROVEN` and `CHANGED_TESTS` → `workflow:build.test-exception`).

### Catalogs and rules

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.agents/rules.md`

- **Existence Check:** all exist.
- New `by` and `why` values; `--by=worker` and `--by=manager` in § Ask points and § Managed-run ask-point authority; the refusal exit and the `Who may answer` block; the run's `host` file and the owner form it picks (`workflows.md`); **Decide or ask** names `--by=worker` and `--by=manager` (word-neutral); `providers.md` § Guardrails `Owner answers` row names `--by=worker`; `cli.md` regenerated by `pnpm cli:sync`; host mirrors by `pnpm tsx .bkit/core/engine/cli.ts upgrade`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| The `--by=headless` branch of `apply` in `.bkit/core/engine/commands/workflow/decisions.ts` | `apply --by=worker` | DELETE | Owner naming decision; no compatibility alias (`.agents/rules.md` § Repo Authoring **bkit migrations**: no fallback to an old name). Removed by Task 3's `apply` update. |
| The `--by=rerun` branch of `apply` in `.bkit/core/engine/commands/workflow/decisions.ts` | `decisions route --rerun` (unchanged caller of `answerRerun`) | DELETE | No production caller (decision `489-no-code-without-a-production-caller`). Removed by Task 3's `apply` update. |
| `HeadlessAnswer` in `.bkit/core/engine/commands/workflow/decisions.ts` | `WorkerAnswer` | DELETE | Renamed with the value (Task 3). |
| The module-private `SEVERITY` declaration in `.bkit/core/engine/commands/workflow/summary.ts` | the exported `SEVERITY` in `plan-blocks.ts` | DELETE | Moved so `summary.ts` and `open-decision.ts` share one copy without an import cycle (Task 5). |
| `describe("bkit decisions apply --by=rerun")` cases in `decisions.test.ts` | `route --rerun` cases | UPDATE: `.bkit/core/engine/commands/workflow/decisions.test.ts` | Cases that call `apply --by=rerun` move to `route --rerun` or go; the `apply --by=headless` describes switch to `--by=worker`; the five `From: plan` cases that call `--point=build.plan` pin a not-asked `build.plan`; the fixtures that seed `by: "headless"` rows and the expectations that read `by: "headless"` from folded items and `answers` output use `worker` (all Task 3). |
| Fixtures that seed `decision-answer` rows with `by: "headless"` or `by: "rerun"` in `open-decision.test.ts` and `counters.test.ts` | the same fixtures on `by: "worker"`, or `by: "owner"` with `why: "rerun"` | UPDATE: `.bkit/core/engine/commands/workflow/open-decision.test.ts`, `.bkit/core/engine/commands/workflow/counters.test.ts` | The engine reads only the current shape (`.agents/rules.md` § Repo Authoring **bkit migrations**), and old rows on disk are rewritten by the upgrade, never read (Task 2). |
| Fixtures that seed `decision-answer` rows with `by: "headless"` in `plans.test.ts`, `tasks.test.ts`, `workflows.test.ts`, `challenge.test.ts`, `checks/tips/index.test.ts` and `ship-verdict.integration.test.ts` | the same fixtures on `by: "worker"` | UPDATE: `.bkit/core/engine/commands/workflow/plans.test.ts`, `.bkit/core/engine/commands/workflow/tasks.test.ts`, `.bkit/core/engine/commands/workflow/workflows.test.ts`, `.bkit/core/engine/commands/workflow/challenge.test.ts`, `.bkit/core/engine/checks/tips/index.test.ts`, `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | Same reason (Task 3). The `owner-answer` fixture in `.bkit/core/engine/ledgers/status.test.ts` (line 1038) is another row type and stays. |
| `bkit-build.md passes its ask point to decisions apply --by=headless` and the `--by=headless` line patterns in `owner-wait-rows.test.ts` | the same checks on `--by=worker` | UPDATE: `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | The workflow line changes. |
| `decisions apply --by=headless` index check in `counter-prose-audit.test.ts` | the same check on `--by=worker` | UPDATE: `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | The workflow line changes. |
| Three plan-review cases that run `decisions apply --by=headless --point=build.plan` attended | the same cases on `--by=worker` with a not-asked `build.plan` | UPDATE: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | The flag changes, and `--by=worker` refuses an `ask: true` point in an attended run (Task 3). |
| The `recordDesignAndBuild` helper and test `CLI decision provenance survives persistence and resume`, which look up the `--by=headless` workflow line | the same lookups on the `--by=worker` line | UPDATE: `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | The workflow line changes (Task 3). |
| The `answer("rerun")` gate re-run cases, the `headless` row of `a gate-only Try again by %s clears the no-code fixer's FAIL when its gate passes directly`, and `renders a build row with its point, choice, reason, why, runtime and file` | the same cases on `by: "owner"` with `why: "rerun"`, `by: "worker"`, and a `(worker, headless, GITHUB_ACTION)` line | UPDATE: `.bkit/core/engine/commands/workflow/summary.test.ts` | `summary.test.ts` passes rows to `buildSummary` without `parseStatusLines`, so its fixtures carry the new values themselves (Tasks 2 and 3). |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/knowledge.jsonl` | None planned. |
| `docs/decisions.jsonl` | Eight `1300-*` rows written with this plan (Ledger rows line). |
| `docs/deferrals.jsonl` | Four `1300-oos-*` rows written with this plan, one per `Out of Scope` row (Ledger rows line). |
| `docs/architecture.md` | None: no new component or boundary. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | § Checkout records: `decision-answer` `by` values (`owner`, `manager`, `worker`, and `ship` unchanged) and `why` values (`rerun`, `managed-run` added); the `point: "build.plan"` row reads "owner or worker answers". |
| `docs/design.md` | None: no UI. |
| `docs/testing.md` | § Key test files: only the rows whose description this change makes wrong are updated, and no row copies a test name (the owner's test-trim answer). |
| `docs/observability.md` | § Bookkeeping effects and receipts: `## Decisions Taken Without You` lines name who decided. |
| `docs/migrations.md` | § Migrations: row for the upgrade rewrite of old `decision-answer.by` values in the checkout the upgrade runs in only (Task 1). |
| `.bkit/core/.bkit/workflows.md` (mirror `.bkit/workflows.md`) | Status row table `decision-answer` (line 316); the verify-pause coverage row on re-runs (line 539); § Ask points `--by=worker`, `by: worker` (lines 1020, 1024 and 1054); § Managed-run ask-point authority: the manager records with `bkit decisions apply --by=manager`, exit 7 refusal, the `Who may answer` block, the run's `host` file and the owner form it picks (Q5), and the stale-marker sentence per Q8. |
| `.bkit/core/.bkit/jsonl.md` (mirror `.bkit/jsonl.md`) | Replace the `headless` / `rerun` note with the `by` and `why` value lists; § Ledgers & Writers names `bkit decisions apply --by=worker`. |
| `.bkit/core/.bkit/providers.md` (mirror `.bkit/providers.md`) | § Guardrails `Owner answers` row: `--by=manager` and `--by=worker` get no ask and no refusal on any host. |
| `.bkit/core/workflows/bkit-build.md` (host mirrors) | `--by=worker` in the Limits bullet, Decision Pause step 3 and the step checklist (Task 3); step 5 asks the owner about an item `decisions answers` flags (Task 8). |
| `.bkit/core/.bkit/cli.md` (mirror `.bkit/cli.md`) | Regenerated by `pnpm cli:sync`. |
| `.bkit/core/.agents/rules.md` (mirror `.agents/rules.md`) and `.bkit/instructions.md` | **Decide or ask** names `--by=worker` and `--by=manager`; synced by `pnpm instructions:sync`. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None: no database. | Status rows are append-only text. |
| **Code** | `git revert {COMMIT}` of the change, then `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade`. | The old engine does not read `by: worker` or `why: rerun`, and the revert does not undo the upgrade's rewrite of old rows, so a run paused across the revert can misroute: an automatic `Stop` would stop again, and a gate fixed by a re-run would read as a failure. Finish or restart such runs after the revert. |
| **Risk window** | Runs paused while the engine version changes, and sessions that loaded the old workflow text. | The upgrade migration (Task 1) covers old rows in the checkout it runs in; another worktree's old rows are covered by its own upgrade after it merges the new engine; nothing covers new rows read by an old engine. A session that loaded the old `bkit-build.md` calls `--by=headless` and gets exit 2 once, taking the Failure Path; the refusal names `owner, manager or worker`, so the agent can retry with `--by=worker`. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

Build order: the upgrade migration first, so this checkout's old rows already hold the new values; then the readers; then the writers and the binding check; then the who-may-answer rules and the manager command; then its outputs and the docs. Every engine task ends with `pnpm build` so `dist/` lands with it (`.agents/rules.md` § Repo Authoring **Engine builds**).

**Integration Shape (advice):** one PR for all tasks is fine, with one commit per task group. #1335 edits the same authority section and `decisions.ts`; whichever lands second rebases onto the other.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Rows name who decided

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Rewrite old `by` values once during `bkit upgrade` — gaps carried by TASK 11
  - **UPDATE:** `.bkit/core/engine/ledgers/migrate.ts`: new exports `migrateStatusAnswerText(text)`, `migrateStatusLogs(root, dryRun)` and `isStatusLog(relPath)`, as `Architecture & Component Changes` describes: a `decision-answer` row with `by: "headless"` becomes `by: "worker"`, one with `by: "rerun"` becomes `by: "owner"` with `why: "rerun"`, every other line stays byte for byte, and an old copy whose rewrite is already in the file is dropped
  - **UPDATE:** `runBkitDocs` in `.bkit/core/engine/install/modules/core.ts`: calls the new `migrateDecisionAnswerBy(dryRun, ws, logPrefix)` after `migrateLedgerSchema`; it runs `migrateStatusLogs(process.cwd(), dryRun)`, records each rewritten file in the write set and logs one `core:` line per file, so a dry run computes the same writes
  - **UPDATE:** `mergeCanonicalHashes` in `.bkit/core/engine/install/version-file.ts`: also skips `isStatusLog` paths, so a rewritten run log never gets a drift hash
  - **UPDATE:** `migrateDecisionAnswerBy` in `.bkit/core/engine/install/modules/core.ts`: rewrites `process.cwd()` only and calls neither `activeRoots` nor `git worktree list`; `activeRoots` in `.bkit/core/engine/commands/workflow/plans.ts` stays module-private (the owner's answer to Q128)
  - **UPDATE:** `docs/migrations.md`: § Migrations row `Old decision-answer by values renamed` (where it runs: the checkout the upgrade runs in only, with another worktree migrated by its own upgrade; what it rewrites, release range "up to 6.3.x", the test files below)
  - **READ:** `migrateLedgerText` in `.bkit/core/engine/ledgers/migrate.ts`: the rewrite and old-copy pattern
  - **READ:** `migrateLedgers` in `.bkit/core/engine/ledgers/migrate.ts`: target lock, pending-intent refusal, temp file and rename
  - **READ:** `migrateLedgerSchema` in `.bkit/core/engine/install/modules/core.ts`: the write-set and log-line pattern
  - **READ:** `docs/migrations.md`: the `Rules` header
  - **READ:** `.agents/rules.md`: § Repo Authoring **bkit migrations**
  - **READ:** `docs/testing.md`: § Test first, § Key test files
  - **READ:** `docs/data-schema.md`: § Checkout records
  - **DONE WHEN:** the five tests below pass; `docs/migrations.md` holds the new row; `pnpm build` leaves `dist/` matching the source; `pnpm tsx .bkit/core/engine/cli.ts upgrade` rewrites this checkout's status logs, never a hand edit (36 tracked files and 210 rows on 2026-12-24), and after it `git grep -l -E '"by":"(headless|rerun)"' -- 'docs/plans/**/status.jsonl'` prints nothing, a second upgrade run logs no status-log rewrite in this checkout, no other worktree's `status.jsonl` changes, `bkit check` passes, and `.bkit/version` holds no `status.jsonl` hash.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/migrate.test.ts` `migrateStatusAnswerText rewrites old decision-answer by values to worker and owner with why rerun` fails on `migrateStatusAnswerText` not being exported, so a `by: headless` row is never rewritten to `by: worker`
    - `.bkit/core/engine/ledgers/migrate.test.ts` `migrateStatusAnswerText leaves other rows, by ship and rewritten rows unchanged and drops an old copy of a rewritten row` fails on `migrateStatusAnswerText` not being exported
    - `.bkit/core/engine/install/version-file.test.ts` `mergeCanonicalHashes keeps status logs out of canonicalHashes` fails on a `docs/plans/…/status.jsonl` path keeping its hash
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `migrateDecisionAnswerBy (via runBkitDocs) rewrites old status rows once and a dry run records the same writes` fails on the seeded status log still holding `"by":"headless"` after `runBkitDocs`
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged` fails on the linked worktree's status log being rewritten to `"by":"worker"` by an upgrade run in the main checkout of a temp-dir repo

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Switch the status-log readers to `worker`, `manager` and `owner` with `why: rerun`
  - **UPDATE:** `isAutomaticStop` in `.bkit/core/engine/commands/workflow/open-decision.ts`: matches `by === "worker"`
  - **UPDATE:** `continuedByOwner` in `.bkit/core/engine/commands/workflow/counters.ts`: the loop branch skips a row with `why === "rerun"`; the `UNSETTLED` branch and the `UNSETTLED` route check in `decisions.ts` (line 1846) stay as they are, because no re-run writer reaches an `UNSETTLED` pause
  - **UPDATE:** `gateRerunPause` in `.bkit/core/engine/commands/workflow/summary.ts`: the re-run match reads `why === "rerun"` whatever `by` says, because a re-run row names the owner or the manager; the in-session `Try again` accepts `owner`, `worker` or `manager` rows whose `why` is not `rerun`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: the `answer(by)` helper (line 833) takes a `why`; the gate re-run cases built with `answer("rerun")` (including `a holistic fix round FAIL is answered by the holistic gate passing on the re-run` and `a group fix round FAIL with no passing holistic verify after it is answered by that group's gate passing on the re-run`) use `by: "owner"` with `why: "rerun"`; in the `it.each` of `a gate-only Try again by %s clears the no-code fixer's FAIL when its gate passes directly`, the `headless` row reads `worker` and a `manager` row is added. These fixtures reach `buildSummary` without reading a file, so they carry the new values themselves.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.test.ts`: the fixtures that seed `by: "headless"` rows (lines 216, 229, 1078, 1093 and 1101) use `by: "worker"`, and the `by: "rerun"` row (line 543) uses `by: "owner"` with `why: "rerun"`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: the fixture that seeds a `by: "headless"` row (line 758) uses `by: "worker"`
  - **READ:** `.bkit/core/engine/commands/workflow/summary.test.ts`: the `answer(by)` helper and its callers (lines 833-1167)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the six tests below pass; the updated existing cases in `summary.test.ts`, `open-decision.test.ts` and `counters.test.ts` pass with their assertions unchanged; `pnpm build` leaves `dist/` matching the source.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an automatic Stop by worker stays automatic in a live session` fails on the worker's `Stop` row settling the loop question instead of leaving it open
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `a Try again with why rerun does not count as the owner continuing` fails on `continuedByOwner` returning true for a re-run row
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a gate re-run answered by owner with why rerun resolves the failed gate` fails on the gate staying a FAIL because only `by: rerun` matches
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a gate re-run answered by manager with why rerun resolves the failed gate` fails on the gate staying a FAIL because only `by: rerun` matches
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a gate-only Try again by worker clears the no-code fixer's FAIL when its gate passes directly` (the existing `it.each` row, its fixture now `worker`) fails on the gate staying a FAIL because only `owner` and `headless` match
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a gate-only Try again by manager clears the no-code fixer's FAIL when its gate passes directly` (the new `it.each` row) fails on the gate staying a FAIL because `manager` is not accepted

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Write `by: worker` with an honest `why`, retire `--by=headless` and `--by=rerun`, and name who decided in the summary — gaps carried by TASK 11
  - **UPDATE:** `apply` in `.bkit/core/engine/commands/workflow/decisions.ts`: `--by` takes `owner` or `worker`; the worker branch keeps the headless branch's `--point` and exit codes, takes `why` from `headlessRun` (→ `headless`) or the point's resolved `ask` (`frozenAskSetting`, else `askSetting`; false → `ask:false`), and exits 2 naming the point and `asks the owner` when `ask` is true in an attended run, writing nothing; any other value exits 2 with `--by must be owner, manager or worker`
  - **UPDATE:** `applyRecommendations` in `.bkit/core/engine/commands/workflow/decisions.ts`: rows carry `by: "worker"`; returns `WorkerAnswer` rows
  - **DELETE:** `HeadlessAnswer` in `.bkit/core/engine/commands/workflow/decisions.ts`: replaced by `WorkerAnswer`
  - **UPDATE:** `apply` in `.bkit/core/engine/commands/workflow/decisions.ts`: removes the `--by=rerun` branch; `decisions route --rerun` stays the only re-run writer
  - **UPDATE:** `answerRerun` in `.bkit/core/engine/commands/workflow/decisions.ts`: writes `by: "owner"` and `why: "rerun"`; Task 4 adds the managed-run branch
  - **UPDATE:** `record` in `.bkit/core/engine/commands/workflow/decisions.ts`: every row carries `by: "worker"`
  - **UPDATE:** `DecisionRecordRow` in `.bkit/core/engine/ledgers/status.ts`: adds `by`; comments list the `by` and `why` values
  - **UPDATE:** `choiceLine` in `.bkit/core/engine/commands/workflow/summary.ts`: prints `({by}, {why}, {runtime})` when the row has `by`
  - **READ:** `frozenAskSetting` in `.bkit/core/engine/commands/workflow/counters.ts`: the run's frozen `ask`
  - **READ:** `askSetting` in `.bkit/core/engine/commands/workflow/counters.ts`: the `package.json` `ask`
  - **READ:** `headlessRun` in `.bkit/core/engine/commands/workflow/runtime.ts`: headless detection
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file bkit-build.md` before editing the workflow sentences
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the Limits bullet (line 113), Decision Pause step 3 and the step checklist read `--by=worker` (word-neutral)
  - **UPDATE:** `.bkit/instructions.md`: the shared checklist sentence, through `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerated render snapshot
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: the `apply --by=headless` cases call `--by=worker`; the `apply --by=rerun` cases move to `route --rerun` or are removed; the `From: plan` cases that call `--point=build.plan` (`routes a settled From: plan pause to build-plan-current`, `decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision`, `decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause`, `decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop`, `refuses to route a From: plan pause answered Reject or marked rejected`) pin a not-asked `build.plan`: a headless runtime (`BKIT_RUNTIME=GITHUB_ACTION`) or frozen `limits` with `build.plan` `ask: false`, whichever keeps each case's other assertions unchanged, so they pass on a local attended gate as well as in CI; the fixtures that seed `by: "headless"` rows, and the expectations that read `by: "headless"` from folded pause items (line 2624) and from `decisions answers` output (line 4825), use `by: "worker"`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.test.ts`: the fixtures that seed `by: "headless"` `decision-answer` rows (lines 421-862) use `by: "worker"`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.test.ts`: the `by: "headless"` answer fixture (line 251) uses `by: "worker"`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: the fixtures that seed `by: "headless"` rows (lines 7098, 7437 and 7644) use `by: "worker"`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.test.ts`: the `by: "headless"` fixture (line 3035) uses `by: "worker"`
  - **UPDATE:** `.bkit/core/engine/checks/tips/index.test.ts`: the `by: "headless"` fixture (line 377) uses `by: "worker"`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: `headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply`, `worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply` and `running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl` call `--by=worker` and pin a not-asked `build.plan` the same way, since `cliEnv` inherits the environment and the fixture `package.json` sets no asks
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: the `recordDesignAndBuild` helper (used by `the build, debug and design lines end in summaries listing every choice` and `ship rolls up a design grill assumption and a build assumed accept`) and the test `CLI decision provenance survives persistence and resume` look up the workflow line starting `"{BKIT}" decisions apply --by=worker`, and the `by: "headless"` fixture (line 770) uses `by: "worker"`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: `renders a build row with its point, choice, reason, why, runtime and file` builds its row with `by: "worker"` and expects `(worker, headless, GITHUB_ACTION)`; two new unit fixtures pass a `by: "manager"`, `why: "managed-run"` row to `buildSummary`, one for the build summary and one, with an assumed `Accept`, for ship. They replace the two planned built-CLI tests in `ship-verdict.integration.test.ts` (the owner's test-trim answer) and sit in this task, where `choiceLine` changes, because after this task they already pass, so as Task 6 tests they could not fail first.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: the `--by=headless` line patterns and the `passes its ask point` test read `--by=worker`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: the `decisions apply --by=headless` index reads `--by=worker`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** the ten tests below pass; every test named on the `UPDATE` lines above passes, `ship rolls up a design grill assumption and a build assumed accept` included; `git grep -n -E 'by=headless|by=rerun|by: "headless"|by: "rerun"' -- .bkit/core/workflows ':(glob).bkit/core/engine/**/*.ts' ':!*.test.ts' ':!.bkit/core/engine/ledgers/migrate.ts'` prints nothing; `git grep -n -E 'by: "(headless|rerun)"|"by":"(headless|rerun)"' -- ':(glob).bkit/core/engine/**/*.test.ts' ':!.bkit/core/engine/ledgers/migrate.test.ts' ':!.bkit/core/engine/install/modules/core.integration.test.ts' ':!.bkit/core/engine/ledgers/status.test.ts'` prints nothing (the excluded files hold the migration's old-shape fixtures and an `owner-answer` row); `pnpm instructions:sync`, `pnpm cli:sync`, `pnpm tsx .bkit/core/engine/cli.ts upgrade` and `pnpm build` leave `bkit check` and `pnpm bkit:text:ceiling check` passing with `scripts/gate/bkit-text-ceiling.json` unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker records by worker with why ask:false at an ask:false point` fails on "--by must be headless, owner or rerun"
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker records why headless in a headless run` fails on `worker` being refused as an unknown `--by` value
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker refuses an ask:true point in an attended run` fails on the refusal not naming the point and "asks the owner"
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply refuses a retired --by value and names owner, manager and worker` (one `it.each` over `headless` and `rerun`, its title without `%s`, so both rows report this name) fails on the `headless` row writing worker rows and the `rerun` row appending a `Try again` row, each with exit 0, instead of "--by must be owner, manager or worker"
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `route --rerun records Try again by owner with why rerun` fails on the raw status line holding `"by":"rerun"`, read straight from the file
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record writes by worker on every row` fails on the rows carrying no `by`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a choice line names who decided before how` fails on the line reading `(ask:false, LOCAL)` without the writer
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager answer in a managed run reaches the build summary` fails on the build summary line reading `(managed-run, LOCAL)` with no "(manager, managed-run" writer
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager Accept is listed as assumed, not confirmed by you, at ship` fails on the ship line for the assumed manager `Accept` lacking "(manager, managed-run", so it cannot be told apart from an owner's "Confirmed by you" line
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `the build, debug and design lines end in summaries listing every choice` (an update to the existing test of this name, not a new test: it now finds the `decisions apply --by=worker` workflow line and expects `(worker, headless, GITHUB_ACTION)`) fails on "no line starting" the `decisions apply --by=worker` workflow line

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Tell whether an active managed run lists a FID, and name the manager on a re-run answer in that run
  - **UPDATE:** `.bkit/core/engine/commands/lib.ts`: new export `managedRunFor(cwd, fid)` beside `isManagedRun`: returns the run folder `<outboxRoot>/manage/{N}` whose `active` has a line equal to the FID or its leading number, else `null`, so Task 9 can read the run's `host` file from it; the marker is found under the main `.git` (`--git-common-dir`) from the main checkout and from a linked worktree; an unreadable marker is not a match; `isManagedRun` keeps its one caller (`workflows.ts`)
  - **UPDATE:** `answerRerun` in `.bkit/core/engine/commands/workflow/decisions.ts`: writes `by: "manager"` with `why: "rerun"` when `managedRunFor(cwd, fid)` holds, else `by: "owner"` with `why: "rerun"` (the owner's answer to Q3, decision `1300-rerun-answers-only-through-route`)
  - **READ:** `outboxRoot` in `.bkit/core/engine/commands/lib.ts`: the `<git-common>/bkit-outbox` path
  - **READ:** `isManagedRun` in `.bkit/core/engine/commands/lib.ts`: the directory walk `managedRunFor` shares
  - **READ:** `.agents/rules.md`: § Manager Rules **Owner's answers**
  - **DEPENDS ON:** 3
  - **DONE WHEN:** the three tests below pass, and `route --rerun records Try again by owner with why rerun` in `.bkit/core/engine/commands/workflow/decisions.test.ts` still passes; `pnpm build` leaves `dist/` matching the source.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `managedRunFor matches a marker line naming the FID or its issue number` fails on `managedRunFor` not being exported
    - `.bkit/core/engine/commands/lib.test.ts` `managedRunFor finds the marker from a linked worktree` fails on `managedRunFor` not being exported
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `route --rerun in a bound managed run records Try again by manager with why rerun` fails on the raw status line holding `"by":"owner"`, read straight from the file

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: The upgrade migration stays in its own checkout

<!-- bkit:task 11 start -->

- [x] **TASK 11:** Keep the status-log rename to the checkout the upgrade runs in, and clear the last retired `by` literal
  - **UPDATE:** `migrateDecisionAnswerBy` in `.bkit/core/engine/install/modules/core.ts`: rewrites `process.cwd()` only; delete the loop over `activeRoots(process.cwd())` and the `activeRoots` import, so it calls neither `activeRoots` nor `git worktree list` (the owner's answer to Q128, decision `1300-old-by-values-migrated-on-upgrade`)
  - **UPDATE:** `activeRoots` in `.bkit/core/engine/commands/workflow/plans.ts`: module-private again, with no export
  - **UPDATE:** `docs/migrations.md`: § Migrations row `Old decision-answer by values renamed` says it rewrites the checkout the upgrade runs in only, and that another worktree is migrated by its own upgrade after it merges the new engine
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: the test `migrateDecisionAnswerBy rewrites the status logs of a linked worktree` is replaced by the `TEST FIRST` test below; every test of the migration runs in a temporary repository, never the real checkout
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: in `route --rerun records Try again by owner with why rerun`, the negative check on the raw status line reads the parsed row's `by` instead of holding the retired literal, so Task 3's search for retired `by` values prints nothing
  - **READ:** `docs/plans/202612/logs/1300-manager-s-answer/build-plan-verify-1-2.md`: § Identified Gaps Log
  - **READ:** `docs/plans/202612/logs/1300-manager-s-answer/build-decision-1-2.md`: Q2-Q5
  - **DONE WHEN:** the two tests below pass; `git grep -n -E 'activeRoots|worktree", "list' -- .bkit/core/engine/install/modules/core.ts` prints nothing; `git grep -n -E 'by: "(headless|rerun)"|"by":"(headless|rerun)"' -- ':(glob).bkit/core/engine/**/*.test.ts' ':!.bkit/core/engine/ledgers/migrate.test.ts' ':!.bkit/core/engine/install/modules/core.integration.test.ts'` prints nothing; `docs/migrations.md` names the checkout the upgrade runs in only; `pnpm build` leaves `dist/` matching the source; a dry run of the built `dist/` (`node dist/cli.js check`) logs no status-log rename outside this checkout.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged` fails on the linked worktree's status log being rewritten to `"by":"worker"` by an upgrade run in the main checkout of a temp-dir repo
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `route --rerun records Try again by owner with why rerun` fails on the parsed status row's `by` not being `"owner"` or its `why` not being `"rerun"`, checked on the parsed row instead of a retired literal

<!-- bkit:task 11 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Who may answer, and the manager's answer command

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Decide in the engine who may answer each option of a build pause
  - **UPDATE:** `.bkit/core/engine/shared/settings.ts`: new exports `MANAGER_ANSWER_POINTS` (`VERIFY_GAPS` from `verify` → `build.verify`, from `holistic` → `build.holistic`, `TESTS_LOOP` → `build.tests`, `CHALLENGE` → `build.challenge`) and `OWNER_ONLY_QUESTIONS` (`PLAN_REVIEW` → `ask:build.plan`, `CHECK_HARM` → `workflow:build.check-harm`, `UNSETTLED` → `workflow:build.unsettled`, `UNPROVEN` and `CHANGED_TESTS` → `workflow:build.test-exception`), beside `ASK_POINTS`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.ts`: new export `whoMayAnswer(read, rel, item, option)` returning `{ by: "manager" | "owner", point }` per the rules in `Architecture & Component Changes`; a challenge `Accept` reads the task's `**Severity:**` and `**Fixable:**` from the `Plan:` file through `parsePlanBlocks`, and an unreadable task is owner only
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plan-blocks.ts`: exports `SEVERITY`, moved from `summary.ts`, for `whoMayAnswer`
  - **DELETE:** `SEVERITY` in `.bkit/core/engine/commands/workflow/summary.ts`: the module-private declaration; `summary.ts` imports it from `plan-blocks.ts`, which avoids `open-decision.ts` and `summary.ts` importing each other
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: asserts every `MANAGER_ANSWER_POINTS` point is a Group `2` row and every `OWNER_ONLY_QUESTIONS` point a Group `4` row of the canonical table
  - **READ:** `parsePlanBlocks` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: task blocks and their meta lines
  - **READ:** `DecisionItem` in `.bkit/core/engine/commands/workflow/open-decision.ts`: `recommended`, `title`, `options`
  - **READ:** `.bkit/core/.bkit/workflows.md`: § Managed-run ask-point authority
  - **READ:** `.bkit/core/.agents/rules.md`: § Manager Rules **Owner-only questions**
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the ten tests below pass; `summary.ts` imports `SEVERITY` from `plan-blocks.ts` and declares no copy; `pnpm build` leaves `dist/` matching the source.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a verify loop question is the manager's for every option` fails on `whoMayAnswer` not existing, so the test file does not load
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a verify gap is the manager's to fix and the owner's to accept` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a challenge Accept is the manager's for MEDIUM and the owner's for HIGH` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a challenge finding with no readable severity is the owner's to accept` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an item with no recommended option is the owner's for every option` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a Sensitive files item is the owner's for every option` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a plan review is the owner's and names ask:build.plan` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an unknown pause question is the owner's and reads unclassified` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `each owner-only pause question names its table point` fails on `whoMayAnswer` not existing, so `CHECK_HARM`, `UNSETTLED`, `UNPROVEN` and `CHANGED_TESTS` name no point
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `the engine's who-may-answer points match the authority table groups` fails on `MANAGER_ANSWER_POINTS` not being exported from `shared/settings.ts`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Add `bkit decisions apply --by=manager`, bound to an active managed run that lists the FID
  - **UPDATE:** `apply` in `.bkit/core/engine/commands/workflow/decisions.ts`: `--by` also takes `manager`; it needs `managedRunFor(cwd, fid)` (else exit 2, `no active managed run lists {FID}`), `--answer=Q{n}={letter}` (repeatable), `--step` (1-6, `stepFlags`), `--goal` at step 6 and `--reason` (one line, `lineFlag`); rows carry `by: "manager"`, `why: "managed-run"`, `point`, `question`, `chose`, `reason`, `step`, `goal`, `runtime`, and an `Accept` is written `Accept (assumed)` with `assumed: true`; `--fix-task` works with it as with `--by=owner`; `--step`, `--goal` and `--reason` stay refused as unknown flags with `--by=owner` and `--by=worker`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: flag help names `--by=manager`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm cli:sync`
  - **READ:** `.bkit/core/engine/commands/lib.ts`: Task 4's `managedRunFor` binding check
  - **READ:** `stepFlags` in `.bkit/core/engine/commands/workflow/decisions.ts`: step and goal checks
  - **READ:** `continuedByOwner` in `.bkit/core/engine/commands/workflow/counters.ts`: already accepts a manager `Try again`
  - **READ:** `isOwnerAccepted` in `.bkit/core/engine/commands/workflow/summary.ts`: ship's "Confirmed by you" lines count only the owner's own answer
  - **READ:** `stateAtShip` in `.bkit/core/engine/commands/workflow/summary.ts`: the ship state line an assumed manager `Accept` reaches
  - **READ:** `docs/security.md`: § Input validation
  - **DEPENDS ON:** 3, 4, 5
  - **DONE WHEN:** the five tests below pass; the existing test `refuses --reason as an unknown flag` in `.bkit/core/engine/commands/workflow/decisions.test.ts` still passes; Task 3's `a manager answer in a managed run reaches the build summary` and `a manager Accept is listed as assumed, not confirmed by you, at ship` in `.bkit/core/engine/commands/workflow/summary.test.ts` still pass; `pnpm cli:sync` and `pnpm build` leave `bkit check` passing; `decisions apply --help` lists `manager`. The single-line `--reason` check reuses `lineFlag`, whose existing tests cover a line break, and the missing-marker case is covered by Task 4's `managedRunFor` tests (the owner's test-trim answer).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager answers a verify loop question in a bound managed run` fails on "--by must be owner, manager or worker" refusing `manager`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses when no active marker lists the FID` fails on the message lacking "no active managed run lists"
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager needs --step and --goal at step 6` fails on the refusal naming the `--by` value instead of `--step`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager records Accept as Accept (assumed)` fails on no row being written
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a manager Try again at a used-up verify loop grants one more fix round` fails on `decisions route` printing `granted: false` after the manager's answer is refused

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Refuse a manager answer that only the owner may give, before anything is written
  - **UPDATE:** `apply` in `.bkit/core/engine/commands/workflow/decisions.ts`: with `--by=manager`, every `--answer` passes `whoMayAnswer` before any row is written; one refused answer refuses the whole call with exit `EXIT_OWNER_ONLY`, naming each refused question, option and point, and writes no row for the allowed answers either
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: new `EXIT_OWNER_ONLY = 7` beside `EXIT_HARD_BLOCKERS`, listed in `apply`'s `exitCodes`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm cli:sync`
  - **READ:** `.bkit/core/engine/commands/workflow/open-decision.ts`: Task 5's `whoMayAnswer` rules
  - **READ:** `decisions route` in `.bkit/core/engine/commands/workflow/decisions.ts`: the `UNSETTLED` and `CHECK_HARM` branches (lines 1842-1915) continue only on the owner's own answer
  - **DEPENDS ON:** 5, 6
  - **DONE WHEN:** the four tests below pass; `pnpm cli:sync` and `pnpm build` leave `bkit check` passing; `decisions apply --help` lists exit code `7`. An unclassified pause is proven owner only by Task 5's `an unknown pause question is the owner's and reads unclassified`, which this task's refusal reads (the owner's test-trim answer).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a plan review and names ask:build.plan` fails on exit 2 with no "ask:build.plan" in the message
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding` fails on no manager row for `Fix now`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager writes no row when one answer in the call is owner only` fails on exit 2 with no "workflow:build.hard-blocker-accept" in the message
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses an owner-only pause and route still waits for the owner` (one `it.each` over `UNSETTLED` and `CHECK_HARM`, its title without `%s`, so both rows report this name) fails on exit 2 with no "workflow:build.unsettled" or "workflow:build.check-harm" in the message; each row then seeds a `by: manager` answer (`Try again` for `UNSETTLED`, `Run check` for `CHECK_HARM`) and asserts `decisions route` does not continue the pause

<!-- bkit:task 7 end -->

<!-- bkit:task 12 start -->

- [x] **TASK 12:** Read a challenge task's severity and fixable line through `parsePlanBlocks` in `whoMayAnswer`
  - **UPDATE:** `whoMayAnswer` in `.bkit/core/engine/commands/workflow/open-decision.ts`: looks the challenge task up in `parsePlanBlocks(text).tasks` and reads `SEVERITY` and `**Fixable:**` from that task's text; delete the hand-written task-marker and `**Fixable:**` regexes, so a task marker inside a fenced example or outside a group is never matched
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.test.ts`: the `whoPlan` fixture wraps its task blocks in a `<!-- bkit:group 1 start -->` / `<!-- bkit:group 1 end -->` group, so `parsePlanBlocks` counts them
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: the `writePlan` fixture wraps its task blocks in a group the same way
  - **READ:** `parsePlanBlocks` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: the task list, fence handling and group membership
  - **READ:** `docs/plans/202612/logs/1300-manager-s-answer/build-plan-verify-3-1.md`: § Identified Gaps Log
  - **READ:** `docs/plans/202612/logs/1300-manager-s-answer/build-plan-gaps-remediate-3-1-log.md`: the `BLOCKED` reason
  - **DONE WHEN:** the two tests below pass; every Task 5, 6 and 7 test still passes; `git grep -n -E 'bkit:task .*start' -- .bkit/core/engine/commands/workflow/open-decision.ts` prints no regex over task markers; `pnpm build` leaves `dist/` matching the source.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer reads a challenge task's severity from the plan's task blocks, not a fenced example` fails on `whoMayAnswer` returning `owner` for a `MEDIUM` challenge task's `Accept` because a fenced example earlier in the plan shows the same task marker as `HIGH`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager takes a MEDIUM challenge Accept when a fenced example shows the same task as HIGH` fails on exit 7 (owner only) instead of exit 0

<!-- bkit:task 12 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: What the build reads and shows, and the docs

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Make `bkit decisions answers` ignore a manager answer outside a bound managed run, and have the build ask the owner about it
  - **UPDATE:** `answers` in `.bkit/core/engine/commands/workflow/decisions.ts`: an item whose `by` is `manager` prints `answer: null` and `flag: "manager answer outside an active managed run for {FID}"` unless `managedRunFor(cwd, fid)` holds; other items unchanged; the `output` description names `flag`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Decision Pause step 5 treats an item that `decisions answers` prints with a `flag` as unanswered: step 4 asks the owner about it, and step 5 records only his reply with `--by=owner`, never the manager's choice; word-neutral, balancing added words by trimming filler in the same file (knowledge row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`)
  - **UPDATE:** `.bkit/instructions.md`: the matching `## Local Instructions` lines, through `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerated render snapshot
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm cli:sync`
  - **READ:** `.bkit/core/engine/commands/lib.ts`: Task 4's `managedRunFor` binding check
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file bkit-build.md` before editing the workflow sentences
  - **READ:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: `Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now`, which keeps passing
  - **READ:** `docs/testing.md`: § A guard asserts the rule, not the sentence that explains it
  - **DEPENDS ON:** 3, 4, 6
  - **DONE WHEN:** the two tests below pass, and `answers prints a manager answer inside a bound managed run` in `.bkit/core/engine/commands/workflow/decisions.test.ts` and `Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now` in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` pass; `pnpm instructions:sync`, `pnpm cli:sync`, `pnpm tsx .bkit/core/engine/cli.ts upgrade` and `pnpm build` leave `bkit check` and `pnpm bkit:text:ceiling check` passing with `scripts/gate/bkit-text-ceiling.json` unchanged. A marker that lists other FIDs is covered by Task 4's `managedRunFor` tests (the owner's test-trim answer).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `answers nulls a manager answer outside an active managed run and flags it` fails on the manager's answer being printed with no `flag`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Decision Pause step 5 asks the owner about an item decisions answers flags` fails on step 5 holding no rule for an item `decisions answers` prints with a `flag`, so a flagged manager `Fix now` falls to `--by=owner --answer`

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Show who may answer each option, with the commands, at a bound managed-run pause
  - **UPDATE:** `pauseDisplay` in `.bkit/core/engine/commands/workflow/decisions.ts`: when `managedRunFor` returns a run folder, build `Who may answer:`, one line per unanswered question (`Q{n}: manager may answer {letters and options}. Only the owner may answer {letters and options}.`, or `Q{n}: owner only ({point}).`), then the manager command and the owner command, each with the absolute decision file path and the bkit path from `resolveBkitBinary`; build the block before the early return for a pause with no loop `decision-counts` row (line 296), so a `PLAN_REVIEW` or unclassified pause shows it too
  - **UPDATE:** `pauseDisplay` in `.bkit/core/engine/commands/workflow/decisions.ts`: the owner command's form comes from the first line of `{run folder}/host`, trimmed: `codex` → the Codex form (`npx bkit decisions apply --by=owner …`); `claude`, `cursor`, `opencode` or `antigravity` → the other-hosts form (`"<BKIT>" decisions apply --by=owner …`); a missing or unreadable file, or any other name, → both forms, each labelled with its host (the owner's answer to Q5, decision `1300-manager-host-file-picks-owner-command-form`); the file is only compared against those names, never run or joined into a path
  - **READ:** `ModuleName` in `.bkit/core/engine/install/manifest.ts`: the five host module names the `host` file holds
  - **READ:** `resolveBkitBinary` in `.bkit/core/engine/commands/workflow/repo.ts`: the absolute bkit path, which falls back to a `PATH` search; tests pin `node_modules/.bin/bkit` in the temporary checkout or assert the command's shape, so they do not depend on the machine
  - **READ:** `.bkit/core/engine/commands/workflow/open-decision.ts`: Task 5's `whoMayAnswer` per-option answer
  - **READ:** `.bkit/core/.bkit/providers.md`: § Guardrails, the `Owner answers` row, for the two standard owner forms
  - **DEPENDS ON:** 4, 5, 6
  - **DONE WHEN:** the five tests below pass, and `counts show is unchanged outside a managed run` in `.bkit/core/engine/commands/workflow/decisions.test.ts` passes; `pnpm build` leaves `dist/` matching the source. A plan review takes the same early-return path as the unclassified pause below, and Task 5's `a plan review is the owner's and names ask:build.plan` proves its point (the owner's test-trim answer).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows who may answer each option in a bound managed run` fails on `show` holding no "Who may answer" block
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows an unclassified pause as owner only` fails on `show` holding no "owner only (unclassified)" line
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows the manager command and both owner command forms with the absolute decision file path` (one `it.each` over a run with no `host` file and one whose `host` file names no known host, its title without `%s`, so both rows report this name) fails on `show` holding no `--by=manager` command line and no owner form labelled with its host
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows only the owner command form for the host the run's host file names` (one `it.each` over `codex` and `claude`, its title without `%s`, so both rows report this name) fails on `show` holding no owner command, or both owner forms, instead of only the form for the named host
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `check shows the same who-may-answer lines on resume` fails on the `check` output's `show` holding no "Who may answer" block

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [x] **TASK 10:** Bring the catalogs, rules and project docs in line with the new values and the manager command
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: status row table `decision-answer` (`by` and `why` values, line 316, keeping `ship`); the verify-pause coverage row that says `by` = `rerun` records a resume (line 539) reads `why` = `rerun`; § Ask points `--by=worker` and `by: worker` (lines 1020, 1024 and 1054, naming `--by=headless` and `by` `headless`); § Managed-run ask-point authority: the manager records with `bkit decisions apply --by=manager`, an owner-only answer exits 7, and a bound pause shows the `Who may answer` block
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Managed-run ask-point authority **Active-run boundary and resolution** gains one bullet: at run start the manager writes its host name (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `<git-common>/bkit-outbox/manage/{N}/host`, beside `active`, and the `Who may answer` block prints that host's owner command form, or both forms, each labelled with its host, when the file is missing or names another host (the owner's answer to Q5); word-neutral, balanced by trimming filler in the same file
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Managed-run ask-point authority's stale-marker sentence says that removing a finished run's marker is the manager's job, because the engine treats any marker that lists the FID as live (the owner's answer to Q8)
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: replace the `headless` / `rerun` note with the `by` values (`owner`, `manager`, `worker`, and `ship` from `decisions pending --defer`) and the `why` values, including that a re-run row says `by: manager` in a bound managed run, else `by: owner`; § Ledgers & Writers names `bkit decisions apply --by=worker`
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Guardrails `Owner answers` row (line 323): `--by=manager` and `--by=worker` get no ask and no refusal on any host
  - **UPDATE:** `.bkit/core/.agents/rules.md`: **Decide or ask** names `bkit decisions apply --by=worker` and records the manager's answer with `bkit decisions apply --by=manager`, word-neutral
  - **UPDATE:** `.bkit/instructions.md`: synced by `pnpm instructions:sync` after the dry run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`
  - **UPDATE:** `docs/data-schema.md`: § Checkout records `decision-answer` rows (`by`, `why` values; `build.plan` row "owner or worker answers")
  - **UPDATE:** `docs/testing.md`: § Key test files: only the rows whose description this change makes wrong (for example `owner-wait-rows.test.ts`, line 806, which names `--by=headless`); add no row that copies a test name (the owner's test-trim answer)
  - **UPDATE:** `docs/observability.md`: § Bookkeeping effects and receipts: `## Decisions Taken Without You` lines name who decided
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm cli:sync`
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file rules.md` before editing the rule
  - **READ:** `docs/testing.md`: § Authoring rule test coverage for the tests a rule edit runs
  - **DEPENDS ON:** 1, 2, 3, 4, 6, 7, 8, 9
  - **DONE WHEN:** ``git grep -n -E 'by=headless|by: headless|by=rerun|by: rerun|`headless`, `rerun`|`by` = `rerun`|`by` `headless`' -- .bkit/core/.bkit .bkit/core/.agents .bkit/core/workflows docs/data-schema.md docs/testing.md`` prints nothing; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors; `pnpm bkit:gate:static` passes (`bkit check`, `cli-doc.test.ts`, `instructions.test.ts`, `ask-point-authority.test.ts`, `pnpm bkit:text:ceiling check` with `scripts/gate/bkit-text-ceiling.json` unchanged).
  - **TEST FIRST:** n/a — docs and generated mirrors only; the Static tier checks them.

<!-- bkit:task 10 end -->

<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 1 findings

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** A manager answer silently replaces an answer the owner already recorded on the same question, so the owner's `Stop` becomes the manager's `Try again` or the owner's `Fix now` becomes `Accept (assumed)`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1648` · **Round:** 1
  - **DONE WHEN:** `apply --by=manager` exits 7 (`EXIT_OWNER_ONLY`), names the question and that the owner already answered it, and writes no row for any question in the call whose folded answer is the owner's own (a `why: rerun` row excepted); the owner can still change his own answer with `--by=owner`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a question the owner already answered` fails on exit 0 and a `by: manager` row that replaces the owner's Q1 answer in `decisions answers`

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [ ] **TASK 14:** A worker that passes the wrong `--point` answers an owner-asked plan review itself, recorded as `why: ask:false`, because the new attended-run refusal trusts the flag instead of the decision file's header
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1472` · **Round:** 1
  - **DONE WHEN:** in an attended run, `apply --by=worker` on a decision file whose header names an ask point (`PLAN_REVIEW` → `build.plan`, `VERIFY_GAPS` by `From`, `TESTS_LOOP`, `CHALLENGE`) reads that point's `ask` as well as `--point`'s, and exits 2 naming the header's point and `asks the owner`, writing nothing, when either asks the owner; the workflow's `UNPROVEN` → `build.verify` and `UNSETTLED` / `CHECK_HARM` → `build.challenge` mappings keep working.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker refuses a plan review passed with another build point when build.plan asks the owner` fails on exit 0 and an `Accept (assumed)` row with `why: ask:false` on the `PLAN_REVIEW` file

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [ ] **TASK 15:** An owner or manager `Stop` at a bound managed-run pause publishes the operator's absolute home-directory paths, because the new `Who may answer` block lands in `PAUSE_SHOW`, which the handover quotes into a tracked file and the tracker
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:342` · **Round:** 1
  - **DONE WHEN:** no tracked record and no tracker comment holds the block's absolute paths after a managed-run Stop. No agent can settle it: the owner's Q5 answer fixed the absolute `"<BKIT>"` owner form inside `show`, so the owner must choose between moving the commands into an output field the handover never quotes, having step 7 quote `PAUSE_SHOW` without the command lines, or another redaction; the planned test `counts shows the manager command and both owner command forms with the absolute decision file path` then follows that choice through a takeover task.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts show holds no absolute checkout path in a bound managed run` fails on `show` holding the absolute decision file path and the absolute bkit path

<!-- bkit:task 15 end -->
<!-- bkit:group 5 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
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

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `bkit check` pass.
- [ ] **Test Synchronization:** no E2E tier exists (`docs/testing.md` § Tiers this project has); `ship-verdict.integration.test.ts` runs the workflow's own `decisions apply --by=worker` line against the built CLI.
- [ ] **Build Configuration:** test files stay out of `dist/` through `tsconfig.json`; `pnpm build` then `pnpm bkit:check:dist` shows `dist/` matches the source.
- [ ] **Unit (`.bkit/core/engine/commands/workflow/decisions.test.ts`, `open-decision.test.ts`, `summary.test.ts`, `counters.test.ts`, `.bkit/core/engine/ledgers/migrate.test.ts`, `.bkit/core/engine/install/version-file.test.ts`, `.bkit/core/engine/commands/lib.test.ts`, `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`):** every `Derived Test Matrix` Unit row passes; each test builds its own temporary checkout and its own `<git-common>/bkit-outbox/manage/{id}/active` marker, never the real one.
- [ ] **Integration (`.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`, `.bkit/core/engine/install/modules/core.integration.test.ts`):** the worker summary case passes against `dist/cli.js` under `BKIT_RUNTIME`, and the migration cases pass through the real `runBkitDocs` upgrade path.
- [ ] **Apply local migrations:** not applicable: no database.
- [ ] **Run all tests:** `pnpm test:coverage:unit` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch consumer from `pnpm build` → `node dist/cli.js install` (`.agents/rules.md` § Repo Authoring **Verify before complete**), write a `VERIFY_GAPS` decision file with a loop question and a fixable gap, run `bkit decisions counts`, and create `<git-common>/bkit-outbox/manage/test/active` listing the FID. Expect `show` to end with the `Who may answer` block and both owner forms, each labelled with its host. Then write `codex` into `<git-common>/bkit-outbox/manage/test/host` and run `bkit decisions counts` again. Expect only the `npx bkit decisions apply --by=owner` form.
- [ ] **Step 2:** Run `bkit decisions apply --by=manager --file=<abs path> --answer=Q1=A --step=5 --reason="test"`. Expect exit 0 and a `status.jsonl` row with `"by":"manager"` and `"why":"managed-run"`.
- [ ] **Step 3:** Run the same command with `--answer=Q2=A` (`Accept` on the gap). Expect exit 7 naming `workflow:build.hard-blocker-accept` and no new row.
- [ ] **Step 4:** Delete the marker and run `bkit decisions answers --file=<abs path>`. Expect Q1 with `answer: null` and a `flag`.
- [ ] **Step 5:** Run `bkit decisions apply --by=headless …`. Expect exit 2 with `--by must be owner, manager or worker`.
- [ ] **Step 6:** In the scratch consumer, add a `decision-answer` row with `"by":"headless"` to a `docs/plans/{month}/logs/{fid}/status.jsonl`, then run `node dist/cli.js upgrade`. Expect the row to read `"by":"worker"`, a second upgrade to change nothing, and `.bkit/version` to hold no hash for that file.
