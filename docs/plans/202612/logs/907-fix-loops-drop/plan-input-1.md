## Session Prompt — this run's, newer than everything below

/bkit-plan #907 publish=false

Guidance:
- Decision `907-strategy-labels-go-in-one-pass-after-904` is superseded now that issue 904 is closed not planned; follow the 2026-12-01 prep comment on #907 (Q1b=A retry BLOCKED + orchestrator pause, Q2=A web context on every retry round 2+, Q3=A drop Strategy column from abort handover).
- Target 1-2 cohesive task groups.
- Sequence/note that #907 lands before issue 1067.
- Removes obsolete STANDARD/PIVOT/FINAL fix-loop strategy labels and their engine, workflow, prompt, and doc plumbing.

## Issue description — oldest

### Problem

Every fix loop (build verify, build tests, debug fix, ship merge) labels each fix round with a strategy: `STANDARD`, then `PIVOT`, then `FINAL`. The label moves one step per fix round (`nextStrategy` in `.bkit/core/engine/ledgers/status.ts`), and the fix agents read it to decide how to work. The labels cost more than they give:

- **`FINAL` almost never runs.** It is the third fix round. The shipped default limit is 2 for every fix loop (`CONFIG_DEFAULTS.asks` in `.bkit/core/engine/shared/settings.ts`), so it runs only after the owner grants more rounds. In the build run of #891 — Build: gate stuck on tests already red on dev, owner accept ignored (https://github.com/cbartens/bkit/issues/891), the fix rounds ran `STANDARD` four times, `PIVOT` once and `FINAL` never (`docs/plans/202611/logs/891-build-gate-stuck/status.jsonl`).
- **In one agent the three labels say the same thing.** `bkit-debug-failure-remediate` is told to apply the diagnosis as written under all three.
- **`FINAL`'s question goes to the agent that is stuck.** "Is this the right problem, is the plan flawed, is the cause upstream?" is asked of `bkit-build-plan-gaps-remediate`, the agent already in the loop.
- **The required field is one more thing a workflow can forget.** `bkit-debug-failure-diagnose` returns `FAIL` with no diagnosis when its Context names no `Strategy`, and ship Step 11 names none (`docs/failures.jsonl` key `ship-failure-diagnose-invoked-without-strategy`).
- **One rule reads the label before it exists.** `.agents/context.md` says to use the `web` context block when `Strategy` = `PIVOT` / `FINAL`. Debug fetches context at Step 4 and first holds the strategy at Step 6.
- **A field nobody reads.** `finalSpent` is printed by `bkit counters progress` and read by no workflow.

The orchestrator needs no judgment for any of this: the engine prints the next strategy and the orchestrator copies it into the agent's Context.

### Outcome

A fix agent is told one thing: whether this is the first attempt or a retry. Every retry follows one rule. The step-back questions that `FINAL` asks go to a fresh agent, and not to the one in the loop.

### Success criteria

- No workflow passes a strategy label, and no prompt requires one.
- A retry prompt tells the agent to name why each earlier attempt failed, to not repeat it, and to return `BLOCKED —` with the reason when the plan or the problem is wrong.
- The step-back questions are asked by the question advisor (see References).
- A run that started with strategy labels resumes cleanly after the upgrade.
- The ship diagnose bug above cannot occur, because the field is gone.

### Constraints and non-goals

- **Limits stay.** The number of fix rounds and when the owner is asked do not change.
- **Migration.** Status rows written with a `strategy` field stay readable. `docs/migrations.md` gets a row when a migration is needed.
- **Provider parity.** The prompt changes ship for every host.
- **Docs in the same change:** `.bkit/workflows.md`, `.bkit/cli.md`, `.bkit/prompts.md`, `docs/testing.md` and `.agents/context.md` name the labels today.
- **Not in scope:** the loop limits, the trend calculation (`loopTrend`), and the owner questions themselves.

### Decisions already made

None. The owner asked whether `FINAL` is of any use and whether to keep only `STANDARD` and `PIVOT` (2026-11-10). That is open question 1.

### Open questions

1. **How many labels?**
   A) None. The engine tells a first attempt from a retry by the attempt number, every retry prompt carries the one rule above, and `FINAL`'s questions move to the question advisor. `strategy`, `nextStrategy`, `lastStrategy` and `finalSpent` are removed.
   B) Keep `STANDARD` and `PIVOT`, and drop `FINAL`.
   C) Keep all three.
   Recommended: A) — at the default limit only `STANDARD` runs before the owner is asked, so the labels mostly describe rounds that do not happen. B) and C) do not need the question advisor first, so they remove the blocker below.
2. **The `web` context block.** What triggers it once the labels are gone: every retry, or the diagnose agent's own call?
3. **`bkit-debug-abort-handover`.** Its attempts table has a `Strategy` column. Does it show the attempt number, or drop the column?

### References

- #905 — Model-independent orchestrators (https://github.com/cbartens/bkit/issues/905): parent.
- #904 — Question advisor: a fresh top-tier agent behind every owner question (https://github.com/cbartens/bkit/issues/904): takes over `FINAL`'s step-back questions under option A.
- #906 — Fetch Context: agents pick the search terms and log queries (https://github.com/cbartens/bkit/issues/906): its open question 3 is the same `web` block trigger.
- `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `.bkit/core/prompts/bkit-debug-failure-diagnose.md`, `.bkit/core/prompts/bkit-debug-failure-remediate.md`, `.bkit/core/prompts/bkit-debug-abort-handover.md`
- `.bkit/core/workflows/bkit-build.md` Steps 9, 10, 13, 14; `.bkit/core/workflows/bkit-debug.md` Steps 6, 7; `.bkit/core/workflows/bkit-ship.md` Steps 11, 12
- `.bkit/core/engine/ledgers/status.ts` (`nextStrategy`), `.bkit/core/engine/commands/workflow/counters.ts` (`loopProgress`), `.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`
- `docs/failures.jsonl` key `ship-failure-diagnose-invoked-without-strategy`

## Issue comment — posted 2026-11-15T23:29:23.000Z

### Finding: a "retry" is counted per round, not per gap

**What happened.** In a build, the first holistic check passed all nine tasks. A second holistic check then found two small doc gaps. The fix round for those gaps was labelled `PIVOT`. Nothing had failed, and no earlier round had tried those two gaps.

**Why.** The label depends only on the label of the previous fix round for the same step, read across every run of the feature (`.bkit/core/engine/commands/workflow/status.ts:249`, `nextStrategy` in `.bkit/core/engine/ledgers/status.ts:970`). An earlier holistic round had already run as `STANDARD`, so this round got the next label, `PIVOT`. The engine never checks whether this round's gaps are the ones an earlier round tried. So the `PIVOT` instruction ("identify why each earlier attempt failed… do not repeat one", `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:94`) went to an agent that had no earlier attempt at these gaps to look back on.

**How it bears on this issue.**

- Option B (keep `STANDARD` and `PIVOT`) keeps this behaviour as it is.
- Option A as written keeps the behaviour too. It tells a first attempt from a retry "by the attempt number", and that is the same counter, which counts every round in the run. Round 2 would still get the retry rule for brand-new gaps.

**Suggested addition to the success criteria.** A round counts as a retry only for gaps that an earlier round already tried. A round whose gaps are all new is treated as a first attempt. The loop limits do not change: the round still counts toward `build.holistic.maxAttempts`, and that keeps the "Limits stay" constraint.

No rationale is recorded for counting rounds rather than gaps. The only reason written down is the comment at `status.ts:505`: the label carries across runs so that a resumed run does not restart at `STANDARD`.

## Issue comment — posted 2026-11-15T23:48:37.000Z

The finding in https://github.com/cbartens/bkit/issues/907#issuecomment-6903187087 (a retry is counted per round, not per gap) now has its own issue: #963 — Fix loops: retry only when the same test fails again (https://github.com/cbartens/bkit/issues/963).

The rule agreed there: every fix round runs as `STANDARD` by default, and moves up only when a test that failed in an earlier round of the same step fails again. A gap with no test, such as a new doc gap, stays `STANDARD`. The loop limits do not change.

The comment's "suggested addition to the success criteria" lives in #963 and is not added here. #963 works whichever option this issue picks: with labels kept, the repeat-test rule chooses them; with option A, the same rule splits a first attempt from a retry.

## Issue comment — posted 2026-11-16T04:33:27.000Z

**Now also blocked by #965 (added to the block at the end of the body, 2026-11-16).**

Why: [#965 — Build fix loop: one engine-decided rule for resume, skip and re-test](https://github.com/cbartens/bkit/issues/965) changes how the strategy label is worked out. Today the label steps up once per fix round. After #965 it is worked out from the tests that fail: `STANDARD` unless a test failing now also failed in an earlier round of the same loop. #965 took that rule over from [#963 — Fix loops: retry only when the same test fails again](https://github.com/cbartens/bkit/issues/963).

This issue decides whether the labels exist at all, and it edits the same code (`nextStrategy` in `.bkit/core/engine/ledgers/status.ts`, `loopProgress` in `counters.ts`) and the same prompts. So it builds after #965, on the new rule, instead of at the same time on the old one.

What this means for the open questions here:

- **Open question 1 (how many labels) is still open.** #965 keeps all three labels and only changes when each one is used.
- **Option A gets simpler after #965.** "First attempt or retry" is exactly what #965's rule already tells apart, by failing test and not by round count.
- #965 names this issue under Out of Scope and leaves `finalSpent` and the missing strategy in ship to it.

## Issue comment — posted 2026-11-17T11:36:46.000Z

Owner decision, 2026-11-17 (v6.3 run): this issue moves to milestone v6.4 and is built after [#904 — Question advisor: a fresh top-tier agent behind every owner question](https://github.com/cbartens/bkit/issues/904).

- It is built as the issue describes: no strategy labels, with FINAL's step-back questions handed to the question advisor.
- No partial version (dropping only FINAL) is built in v6.3.
- The blocked-by block already lists #904, so nothing else changes on this issue.

## Issue comment — posted 2026-11-24T07:40:29.000Z

2026-11-24 · Tracker organisation

Filed [#907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels](https://github.com/cbartens/bkit/issues/907) as a **Task** under [#905 — Feature: Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905) in [v6.4](https://github.com/cbartens/bkit/milestone/20).

Status: Backlog · Priority: Medium · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-12-01T05:59:00.000Z

**2026-12-01 — Re-parented and unblocked.**

- **Parent:** moved from [#905 — Feature: Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905) (closed as not planned) to [#750 — Area: Workflows, delegation and decisions](https://github.com/cbartens/bkit/issues/750).
- **Unblocked:** removed the `bkit:blocked-by` block (`#904` is closed as not planned, `#965` is already closed). The strategy labels can now be dropped directly without waiting for a question advisor; supersede `docs/decisions.jsonl` key `907-strategy-labels-go-in-one-pass-after-904` when this lands.
- **Sequencing note:** [#1067 — Engine writes the fix strategy and checks that code steps changed code](https://github.com/cbartens/bkit/issues/1067) overlaps with the strategy-label plumbing here — consider landing `#907` before `#1067` or dropping the strategy slice from `#1067`.

## Issue comment — posted 2026-12-01T07:33:27.000Z

2026-12-01 · Opening-round prep notes (v6.4 #1094)

Starting `/bkit-plan` now (`#904` closed as not planned; `#965` landed in v6.2; sequence before `#1067`). Manager-assumed defaults for the 3 minor contract choices (owner approved all recommendations):
- **Q1b (step-back questions without `#904`):** Retry prompt `BLOCKED —` escape hatch + top-tier orchestrator loop/decision pause handles it; no extra agent.
- **Q2 (`web` context block trigger):** Run on every retry (`attempt > 1` / round 2+), aligned with `#1138`.
- **Q3 (`bkit-debug-abort-handover.md` Strategy column):** Drop the column (attempt column already distinguishes first vs retry).
