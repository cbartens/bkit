## Session Prompt — this run's, newer than everything below

/bkit-plan #1300 publish=false

## Issue description — oldest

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
