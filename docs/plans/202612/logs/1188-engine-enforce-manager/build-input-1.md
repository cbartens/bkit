## Session Prompt — this run's, newer than everything below

/bkit-build #1188 publish=false

## Issue description — oldest

### Problem

In a `/bkit-manage` run every worker runs Opus at medium effort (#260 comment 7451428578). When a workflow gets stuck, it used to have two routes, and both were poor:

- **Failure Path:** the run fails, even when one small fixable gap is all that is left. It posts `bkit:failed`, releases the lock and deletes the session folder, so a re-run repeats work the stuck run had already done.
- **Owner override:** the owner steps in by hand.

On the v6.3 run (#1077), build #1177 used up its whole-build fix rounds (`build.holistic`, `maxAttempts` 2, `ask` false) with one stale line of `--help` text left. The owner had the worker raised to high, told it to fix the line outside the workflow, and sent it back into the workflow at the whole-build check, which then passed for real. The full account is in #260 comment 7469873786.

The manager prompt now does this for any stuck worker ([#260 comment 7503155884](https://github.com/cbartens/bkit/issues/260#issuecomment-7503155884), § Unsticking a worker): raise to `high`, then `xhigh`, then ask the owner; a freehand fix recorded as a `manager-directed-fix` row; re-enter at the check that stopped it; drop back to `medium`. But nothing in the engine backs it:

- The cap, **Unsticks per issue**, is a number in the prompt that the manager counts in its journal. Nothing refuses an unstick past it.
- A worker stopping before the Failure Path is a worker rule. Nothing stops it.
- `bkit stats` and the run summary do not count unstick episodes.

### Outcome

The engine enforces the unstick the manager prompt already runs:

1. **Cap setting.** `bkit.workflows.<workflow>.maxEscalate` caps unstick episodes per issue in one workflow run, next to the existing `ask` and `maxAttempts`. The count starts again when the issue moves to its next workflow (plan, then build).
2. **Cap check.** A `bkit` command the manager runs before each episode counts the issue's unstick rows in the current workflow run (row type per #1193) and refuses once the cap is reached, sending the run to the owner the same way a used-up loop limit does today: `ask` and a Decision Pause with a ready command.
3. **Failure Path hand-off.** In a managed run, a workflow about to enter the Failure Path stops first and hands the worker to the manager while episodes remain.
4. **Counts.** `bkit stats` and the run summary count episodes, with the effort and model before and after.
5. **Prompt switch.** The manager prompt drops its own count and calls the engine check, in the same change (a new prompt version on #260).

### Success criteria

- In a managed run, a workflow that would enter the Failure Path stops first and hands the worker to the manager while episodes remain. It enters the Failure Path only when the manager declines, or the cap is used up and `ask` is false.
- At the cap, the check refuses a further episode, and the run asks the owner exactly as a used-up loop limit does now.
- Each episode is one `status.jsonl` row that names who did it (the manager, never the owner), why, the files changed, and the effort and model before and after. `bkit stats` and the run summary count them.
- The cap is read from settings with no default hidden in code, and a missing setting fails loudly.
- Unmanaged runs keep today's Failure Path and owner routes.
- The manager prompt's raise steps keep pointing to `.bkit/core/.bkit/prompts.md` § Orchestrators (slash commands), **Raising a stuck workflow orchestrator**. No host gets a raise of its own.
- The #260 manager prompt uses the engine check, and its § Known gaps entry for this issue is removed.

### Constraints and non-goals

- **No looser checks.** The cap and hand-off change who decides, never what passes. Whatever got the worker stuck has to pass for real afterwards.
- **Owner-only stays owner-only.** Nothing here lets the manager raise loop limits, give `--by=owner` answers, tick human sign-off boxes or raise ceilings.
- **Same pattern as existing limits.** Mirror the `ask` / `maxAttempts` shape and the "used up → owner" route under `bkit.workflows.<workflow>`.
- **Host parity.** Every host gets the same check and hand-off. Raising a worker's effort or model stays the manager's job through its host's tools, per § Raising on each host.
- **Not the prompt behaviour.** Raise order, freehand rules and drop-back live in the #260 prompt and are not rebuilt here.

### How this differs from the AWX paper

The AWX paper ([arXiv 2611.37962](https://arxiv.org/abs/2611.37962), Expedia) also spends more only where cheap work fails, but in a different place and in a different way:

<!-- prettier-ignore -->
|  | This issue | AWX paper |
| --- | --- | --- |
| Who decides | The manager's judgement, capped by the limit, then the owner | Automatic, for every item |
| When | When a workflow is stuck, in place of the Failure Path | At the first failed check |
| What gets stronger | The long-running worker's effort | The model, from cheap to frontier |
| Where the work happens | Outside the workflow (freehand), then back in at the check | Inside the loop, as a normal retry |
| Needs a manager | Yes | No |

The paper's pattern belongs inside the fix loops and is filed as [#1192 — Feature: Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192). The two fit together: the fix loops raise the fixer first, and this issue is the backstop once a loop's own rounds are used up.

### Raising on each host

This section is the same in #1188 and #1192. The chat raise below is already documented in `.bkit/core/.bkit/prompts.md` § Orchestrators (slash commands), **Raising a stuck workflow orchestrator** (commit 04ffce565). #1192 adds the subagent raise to `prompts.md` in the change that builds it. Neither issue defines its own ladder.

**One rule for every host.** A raise never picks a new model for a host. It reuses the pins of an existing agent that already runs at the raised tier, so each host takes the step its own model table already defines.

**Subagent raise (#1192).** Every host pins a model and an effort per agent file, rendered from `.bkit/core/prompts/`. These are today's pins, normal and raised:

<!-- prettier-ignore -->
| Host (agent file: fields) | `gaps-remediate` normal | Raised: `bkit-plan-scope-check` pins | `diagnose` normal | Raised: `bkit-debug-failure-soak` pins |
| --- | --- | --- | --- | --- |
| Claude (`.claude/agents/*.md`: `model`, `effort`) | `claude-sonnet-5-5` medium | `claude-opus-5-5` medium | `claude-opus-5-5` high | `claude-opus-5-5` xhigh |
| Codex (`.codex/agents/*.toml`: `model`, `model_reasoning_effort`) | `gpt-6.1-sol` medium | `gpt-6-astra` medium | `gpt-6-astra` high | `gpt-6-astra` xhigh |
| Cursor (`.cursor/agents/*.md`: `model`, `effort`) | `composer-2.5` medium | `cursor-grok-4.5-high` medium | `cursor-grok-4.5-high` high | `cursor-grok-4.5-high` xhigh |
| OpenCode on OpenRouter (`.opencode/agents/*.md`: `model`, `variant`) | `deepseek/deepseek-v4.1-flash-1017` max | `openai/gpt-6.1-sol` medium | `openai/gpt-6.1-sol` high | `openai/gpt-6.1-sol` xhigh |
| Antigravity (`.agents/plugins/bkit/agents/*.md`: `model`, `effort`) | `gemini-4-carbon` medium | `gemini-4-neon` medium | `gemini-4-neon` high | `gemini-4-neon` xhigh |

How a workflow reaches the raised pins:

<!-- prettier-ignore -->
| Host | Subagent call | Model or effort per call | Note |
| --- | --- | --- | --- |
| Claude | `Agent` | Yes: the tool takes `model` and `effort` |  |
| Codex | `spawn_agent` with `fork_turns: "none"` | Not checked | Any other `fork_turns` locks the subagent to the parent's model and effort (`docs/knowledge.jsonl` key `codex-spawn-agent-defaults-fork-turns-to-all`). |
| Cursor | `Task` | Not checked |  |
| OpenCode | slash command | Not checked | On the ollama gateway agents carry no `variant`, so only a model raise works there. |
| Antigravity | `invoke_subagent` for the same model, `swarm(action="add", model="<model>-<effort>")` otherwise | Yes, through `swarm` | A raised call is cross-effort, so it must go through `swarm` (`providers.md` § Subagent invocation). |

Since per-call settings are not confirmed on every host, a raised twin agent file per raised agent, carrying the raised pins, is the route that works the same everywhere. That is an open question in #1192.

**Chat raise (#1188).** The manager raises a running worker chat. Only the hosts the #260 manager prompt supports take part:

<!-- prettier-ignore -->
| Host | Worker normal | Effort raises | Model switch | Tool | Note |
| --- | --- | --- | --- | --- | --- |
| Claude | `claude-opus-5-5` medium | high, then xhigh | None. Fable is the only stronger model, and `prompts.md` § Orchestrators keeps it off every orchestrator. | `set_session_effort` | An effort change keeps the chat's cache. |
| Codex | `gpt-6.2-astra` medium | high, then xhigh | None. `gpt-6.2-astra` is already the host's top orchestrator model (`prompts.md` § Orchestrators). | Not checked |  |
| Antigravity | `gemini-4-neon-medium` | `gemini-4-neon-high`, then `gemini-4-neon-xhigh` | None. `gemini-4-neon` is already the host's top orchestrator model. | `swarm(action="model")`, checked only on the manager's own chat | Effort is part of the model id, so on this host an effort raise is a switch of model id and re-reads the chat uncached. |
| Cursor, OpenCode |  |  |  |  | No manager prompt for these hosts. |

**Why the two ladders differ.** A subagent call starts a fresh conversation, so a model switch costs no cache, and #1192 may switch the model (Sonnet to Opus). A worker chat is long and already runs its host's top model, so #1188 raises effort only: `high`, then `xhigh`, then the owner (owner, 2026-12-08).

### Decisions already made

- Workers run Opus at medium by default (#260 comment 7451428578).
- The manager decides on raises and drops within the limit. Once the limit is reached, only the owner can allow more (owner, 2026-12-07).
- It must work in all workflows, not only build (owner, 2026-12-07, comment on this issue).
- Freehand fixes outside the workflow are in scope. Raises may go to xhigh and may switch model. The trigger is any point the workflow is stuck, in place of the Failure Path (owner, 2026-12-08, comment on this issue).
- Split (owner, 2026-12-08): the manager behaviour ships now as a prompt change ([#260 comment 7503155884](https://github.com/cbartens/bkit/issues/260#issuecomment-7503155884)). This issue keeps the engine part: the `maxEscalate` setting and check, the Failure Path hand-off, and the counts.
- The setting is named `maxEscalate` (owner, 2026-12-08).
- One episode (raise, freehand fix, drop back) counts once. Going from `high` to `xhigh` inside it does not count again (owner, 2026-12-08).
- The count is per issue per workflow run, and starts again when the issue moves to its next workflow (owner, 2026-12-08).
- The engine hands the worker to the manager only at the Failure Path, not on a `stuck` or `worse` loop trend, which already pauses the workflow (owner, 2026-12-08).
- The row type the engine counts comes from [#1193 — Status rows: one set of types for owner and manager directions](https://github.com/cbartens/bkit/issues/1193) (owner, 2026-12-08).
- The #260 prompt took the recommended answers to the raise order and to tests for freehand code fixes.
- One raise table for this issue and #1192, so the two cannot drift (owner, 2026-12-08).
- The worker's model is never switched. The ladder is `high`, then `xhigh`, then the owner, on every host. This replaces the earlier "may switch model" (owner, 2026-12-08).

### Open questions

None. The row type waits on #1193.

### References

- [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260)
- [#260 comment 7503155884](https://github.com/cbartens/bkit/issues/260#issuecomment-7503155884) (the manager prompt with the unstick, § Unsticking a worker and § Known gaps in bkit)
- #260 comment 7469873786 (the #1177 case and the manager-unstick discussion)
- #260 comment 7451428578 (workers run Opus at medium)
- [#1177 — Build challenge: judge each finding against the plan's goal](https://github.com/cbartens/bkit/issues/1177)
- [#1153 — Who may answer each ask-the-human rule in a managed run](https://github.com/cbartens/bkit/issues/1153)
- [#1136 — Run all orchestrators on top tier and default non-grill ask to false](https://github.com/cbartens/bkit/issues/1136)
- [#1192 — Feature: Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192) (raising the fixer inside the fix loops, from the AWX paper)
- `package.json` `bkit.workflows.<workflow>` (`ask`, `maxAttempts`)
- The Failure Path section of each `.bkit/core/workflows/bkit-*.md`
- `.bkit/core/.bkit/prompts.md` § Orchestrators and § Effort tiers, `.bkit/core/.bkit/providers.md` § Subagent invocation
- [#1193 — Status rows: one set of types for owner and manager directions](https://github.com/cbartens/bkit/issues/1193)

###### bkit:blocked-by start
- #1193
###### bkit:blocked-by end

## Issue comment — posted 2026-12-07T02:45:31.000Z

Should we use maxOverride?

And must work in all workflows not just build

## Issue comment — posted 2026-12-07T22:57:05.000Z

**Owner decision, 2026-12-08: scope widened**

The owner's words: "the idea is to allow the bkit-manage orchestrator to upgrade any bkit-* orchestrator to a higher effort level opus 55 med -> high or maybe even xhigh (and maybe even different model) at any time the standard workflow is stuck instead of entering failure path / break workflow go into freehand mode with higher effort and once back on track downgrade effort and continue in workflow / allow that to happen anytime but set a maxEscalate or similar and once max reached needs human to conintue vis ask questions as per current setup with other max settings"

What changed in the description:

- **Freehand fixes are now in scope.** The old body left the #1177-style hand fix out and pointed to #260 comment 7469873786. The worker now leaves the workflow, fixes freehand at the higher setting, records the fix, and re-enters at the check that got it stuck.
- **Higher than high.** Raises may go to xhigh, and may switch model as a later step. The old recommendation of "high only" is gone.
- **Trigger.** Any point a workflow is stuck, in place of the Failure Path, not only a used-up fix limit.
- **Limit.** A per-workflow `maxEscalate` (name still open, next to the earlier `maxOverride` idea). At the limit the owner is asked the same way as any other used-up limit.
- **All workflows**, per the 2026-12-07 comment above.
- **New section** on how this differs from the AWX paper (arXiv 2611.37962). The paper's own pattern is filed separately as [#1192 — Feature: Build fix retries move to a stronger model on repeat failures](https://github.com/cbartens/bkit/issues/1192).
- **Title** changed from "Manager raises a stuck worker's effort, within per-workflow limits" to "Manager unsticks a stuck worker at higher effort, then drops back".

Still open: the limit's name, what counts against it, its scope, the order of raises, whether freehand code fixes need a test first, and the audit row type. Each has a recommended answer in the description.

## Issue comment — posted 2026-12-08T00:52:34.000Z

**Related issue widened, 2026-12-08**

[#1192 — Feature: Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192) now covers five fix loops: `build.verify`, `build.holistic`, `build.tests`, `debug.fix` and, as a maybe, `build.challenge`. When a loop's trend is `stuck` or `worse` before fix round 2, that round's fixer or diagnose step runs on a stronger model or effort.

What it means for this issue: fewer runs should reach the Failure Path at all, because round 2 is already stronger. This issue's unstick stays the backstop for runs that still get stuck. Freehand fixes, and stuck points outside a fix loop, stay here.

This description's two references to #1192 now use its new title. Nothing else changed.

## Issue comment — posted 2026-12-08T00:57:10.000Z

**Closed: this is a manager prompt change, not engine work** (owner, 8 December 2026)

Everything here is now carried by [#260 comment 7501279787](https://github.com/cbartens/bkit/issues/260#issuecomment-7501279787), which lists the exact changes for the next version of the `/bkit-manage` prompt on [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260). That comment takes this issue's recommended answer to each open question, and names the three parts a prompt cannot do (the cap as a `package.json` setting, the engine stopping a worker before the Failure Path, and `bkit stats` counting unsticks).

The engine side, raising the model or effort inside the fix loops themselves, is [#1192 — Feature: Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192), which stays open.

Closed as not planned *as its own issue*; the work itself goes ahead through the prompt.

## Issue comment — posted 2026-12-08T01:05:48.000Z

**Reopened for the engine part** (owner, 8 December 2026)

Closing this was a mistake: the `maxEscalate` cap is engine work. The split is now:

- **Done now, in the prompt:** the manager unsticks any stuck worker in every workflow (raise in steps, freehand fix, re-enter, drop back), with a cap it counts itself. That is the new manager prompt, [#260 comment 7501433647](https://github.com/cbartens/bkit/issues/260#issuecomment-7501433647).
- **This issue:** the engine side. A `maxEscalate` setting and a check that refuses an unstick past it, the workflow stopping before the Failure Path in a managed run, and `bkit stats` counting unsticks. The title and body are narrowed to that.

The prompt lists this gap under § Known gaps in bkit, to be removed when this lands.

## Issue comment — posted 2026-12-08T01:29:41.000Z

Body updated with § Raising on each host. That section is the same here and in [#1192 — Feature: Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192), as the owner asked (2026-12-08). A new success criterion moves it into `.bkit/core/.bkit/providers.md` § Raising model and effort.

**New open question: the stronger-model rung.** It turned up while building the table.

- The manager prompt ([#260 comment 7501433647](https://github.com/cbartens/bkit/issues/260#issuecomment-7501433647), § Unsticking a worker step 7) ends its ladder with "a stronger model".
- On Claude that can only be Fable, and `.bkit/core/.bkit/prompts.md` § Orchestrators says Fable never runs an orchestrator.
- Codex (`gpt-6.2-astra`) and Antigravity (`gemini-4-neon`) workers already run their host's top model, so they have nothing stronger to switch to.
- Recommended: drop the model rung, so the ladder ends at xhigh and then goes to the owner. The alternative is a written Fable exception for unstick episodes.

## Issue comment — posted 2026-12-08T02:03:06.000Z

Owner answered the stronger-model question (2026-12-08): **drop the model step.** The unstick ladder is `high`, then `xhigh`, then the owner, on every host, and the worker's model is never switched.

- This issue's body and the shared host table (also in [#1192 — Feature: Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192)) now say so. Open questions: none.
- New manager prompt version: [#260 comment 7502731770](https://github.com/cbartens/bkit/issues/260#issuecomment-7502731770). It drops the model switch and counts **Unsticks per issue** per workflow, starting again when the issue moves to its next workflow, as the owner answered earlier.
- [#1191 — Feature: Build fix retries move to a stronger model on repeat failures](https://github.com/cbartens/bkit/issues/1191) closed as a duplicate of #1192.

## Issue comment — posted 2026-12-08T02:18:53.000Z

The worker raise ladder is now in the shipped docs, as the owner asked (2026-12-08).

- **Doc:** `.bkit/core/.bkit/prompts.md` § Orchestrators (slash commands) has a new **Raising a stuck workflow orchestrator** table. For Claude, Codex and Antigravity it gives the normal setting, the two raises, then the owner, and how the manager raises each one. The model never changes. The reasoning-depth line in that section now allows this raise. Commit 04ffce565 on `dev`, not pushed. Re-rendered with `bkit upgrade`. The six tests that read `prompts.md` pass (346 tests).
- **Manager prompt:** [#260 comment 7503155884](https://github.com/cbartens/bkit/issues/260#issuecomment-7503155884). § Unsticking a worker now points to that table instead of carrying its own ladder, and the **Raise worker** row in § Host tools is gone.
- **This issue:** § Raising on each host and the success criteria now name `prompts.md` § Orchestrators as the home, not `providers.md`. `providers.md` § Per-workflow (orchestrator) model already defers to `prompts.md` for orchestrator model and effort.

## Issue comment — posted 2026-12-08T02:35:13.000Z

Row type settled in [#1193 — Status rows: one set of types for owner and manager directions](https://github.com/cbartens/bkit/issues/1193) (owner, 2026-12-08). What this issue takes from it:

- **The unstick row is `directed-fix` with `by: manager`**, not `manager-directed-fix`. Required fields include `why`, `commit`, `files`, `fix`, `resume`, `effortBefore`, `effortAfter`, `modelBefore`, `modelAfter` and `redTest` (the test that fails before a code fix, or `none`).
- **Count distinct `episode` values, not rows.** One episode can take several commits, and each commit gets its own complete row. Every row of one episode carries the same `episode` (the `at` of its first row). So the cap check counts distinct `episode` values among `directed-fix` rows with `by: manager` in the current workflow run.
- **Owner-directed fixes don't count** against the cap. They are `directed-fix` with `by: owner`, and the filter on `by` leaves them out.

Field names, the checks `bkit status row` makes, and the reserved prefixes are in #1193 § Row types, § Field names and § Checks in `bkit status row`.

## Issue comment — posted 2026-12-09T00:22:42.000Z

9 December dependency check. The issue body and the agreed directed-row contract require [#1193 — Status rows: one set of types for owner and manager directions](https://github.com/cbartens/bkit/issues/1193). The native blocker is now recorded. The board shows Backlog until that issue lands.

## Issue comment — posted 2026-12-15T02:50:40.000Z

Landed reviewed implementation plan on local `dev` at `266ccf5e0` (skipping remote `bkit branches land` under `publish=false`; independent `gemini-4-neon-xhigh` review PASS with 0 findings above LOW).

- **Plan:** `docs/plans/202612/1188-engine-enforce-manager-plan.md` (2 groups, 9 tasks, 30 `TEST FIRST` tests; `bkit tests plan-check` 0 problems / 0 existence findings on `dev`).
- **Gate 1 confirmation pending owner:** All 3 `👤 ✅ Human Confirmation` boxes remain unchecked, with 3 open questions (Q1 setting shape, Q2 seeded defaults carving out from `1136-non-grill-ask-defaults-false`, Q3 word-neutral Failure Path budget).

## Issue comment — posted 2026-12-15T04:20:57.000Z

Owner confirmed Gate 1 on 2026-12-15 (`dd8577ec3`): Q1=A (`bkit.workflows.<workflow>.escalate: { ask: true, maxEscalate: 2 }`), Q2=A (explicit carve-out seeding `ask: true, maxEscalate: 2`), Q3=A (compact word-neutral Failure Path edits), and ticked all three human confirmation boxes. Recorded in `docs/decisions.jsonl` (`1188-owner-confirmed-escalate-shape-defaults-budget`).

## Plan — docs/plans/202612/1188-engine-enforce-manager-plan.md — last committed 2026-12-15T04:20:29.000Z

<!-- bkit:anchor
baseSha: bb4fa8e22c5082c7ebb720445f3d98dff03dc4cf
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Engine Enforcement of Manager Unstick Limits (`maxEscalate`) Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

In a managed run (`/bkit-manage`), workers run at `medium` effort and the manager unsticks stuck workers by raising effort (`high`, then `xhigh`, then owner; model never switched), directing a freehand fix recorded as a `directed-fix` (`by: manager`) status row, and re-entering the workflow at the stopped check. Today, nothing in the engine backs that unstick workflow: the per-issue cap lives only as prose in the manager prompt's journal, nothing prevents a stuck worker from tearing down its lock and session via the Failure Path while unstick episodes remain, and neither `bkit stats` nor `bkit workflows summary` counts unstick episodes or reports effort/model transitions. Issue [#1193](https://github.com/cbartens/bkit/issues/1193) already landed the `directed-fix` status row contract (`DIRECTED_ROW_TYPES` and `directedRowProblems` in `.bkit/core/engine/ledgers/status.ts`, commit `b49b9400d`). This plan adds engine-side enforcement for the `maxEscalate` cap, the managed-run Failure Path hand-off, owner-only allowance grants at the cap, and episode accounting in run summaries, outcome telemetry, and `bkit stats`.

**Related Issues:**

- #1188 — Engine enforcement of manager unstick limits (`maxEscalate`) (open) — https://github.com/cbartens/bkit/issues/1188
- #1193 — Status rows: one set of types for owner and manager directions (closed) — https://github.com/cbartens/bkit/issues/1193
- #260 — Feature: Coordinate milestone workstreams with `/bkit-manage` (open) — https://github.com/cbartens/bkit/issues/260
- #1192 — Feature: Fix loops raise model or effort when a round does not help (open) — https://github.com/cbartens/bkit/issues/1192
- #1177 — Build challenge: judge each finding against the plan's goal (closed) — https://github.com/cbartens/bkit/issues/1177
- #1153 — Who may answer each ask-the-human rule in a managed run (open) — https://github.com/cbartens/bkit/issues/1153
- #1136 — Run all orchestrators on top tier and default non-grill ask to false (closed) — https://github.com/cbartens/bkit/issues/1136

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

In a managed run, a manager checks a stuck worker's unstick budget through a `bkit` command before starting each episode, and any workflow about to enter the Failure Path stops first and hands the worker to the manager while episodes remain. Once the configured `maxEscalate` cap for that workflow run is reached, the engine refuses further manager episodes and routes to the owner with a ready allowance-grant command (or enters the Failure Path when `ask` is `false` or the manager declines), while run summaries and `bkit stats` report every unstick episode with its before-and-after effort and model.

### Success Criteria

1. In a managed run, a workflow that would enter the Failure Path stops before failing, releasing its lock, or deleting its session folder, and hands the worker to the manager while unstick episodes remain; it enters the Failure Path only when the manager declines, or when the cap is used up and `ask` is `false` (or headless).
2. At the `maxEscalate` cap, `bkit counters escalate` refuses a further episode (exit 1), counts distinct `episode` values among `directed-fix` (`by: manager`) rows in the active workflow run (excluding `by: owner` rows and resetting on a new workflow or new run), and emits an owner question with a ready `bkit counters grant` command when `ask` is `true` — where only an `owner-answer` from the owner (never `by: manager`) can grant another allowance.
3. The cap is read from `package.json` (`bkit.workflows.<workflow>.escalate`, frozen into `workflow-started.limits` when present) with no hidden fallback default in runtime code, and a missing or invalid setting fails loudly.
4. Each run's `bkit workflows summary`, close `outcome` telemetry row, and `bkit stats` report count distinct manager unstick episodes alongside the effort and model before and after (and files changed / why in the run summary).
5. Unmanaged runs (no active manage marker) keep existing Failure Path and owner routes unchanged, and all five phase workflows (`design`, `plan`, `build`, `debug`, `ship`) share the same hand-off contract across every host.

### Process Sketch

- **WHEN** a workflow in a managed run calls `bkit workflows fail` while fewer than `maxEscalate` distinct manager `directed-fix` episodes exist in the active run **→ THEN** the engine exits 8 with `handoff: "manager"`, leaves the lock, session folder, and `status.jsonl` untouched, and hands control to the manager.
- **WHEN** the manager calls `bkit counters escalate --file=... --workflow=...` before an unstick episode while episodes remain **→ THEN** the engine exits 0 with `allowed: true`, the distinct episode count, and remaining allowance.
- **WHEN** the manager records two commits under the same `episode` id and calls `bkit counters escalate` **→ THEN** both rows count as one episode, and any `directed-fix` row with `by: owner` is excluded from the count.
- **IF** the distinct manager episode count reaches `maxEscalate` and `ask` is `true` in a live session **→ THEN** `bkit counters escalate` exits 1 (and `bkit workflows fail` exits 8 with `handoff: "owner"`), emitting the owner question and a ready `bkit counters grant` command; only an owner `owner-answer` (never `by: manager`) unlocks another allowance.
- **IF** the manager declines (`--escalate-declined`), or the cap is used up with `ask: false` (or headless), or the run is unmanaged **→ THEN** `bkit workflows fail` enters the normal Failure Path.
- **IF** `bkit.workflows.<workflow>.escalate` is missing or invalid in `package.json` (and not frozen on the run) **→ THEN** `bkit counters escalate` (exit 5) and managed `bkit workflows fail` (exit 17) fail loudly before writing anything, with no hidden default.
- **WHEN** the run closes after one or more manager unstick episodes **→ THEN** `bkit workflows summary` renders `## Manager Unsticks`, `bkit workflows close` persists `outcome.unsticks`, and `bkit stats` renders `### Manager unsticks` with effort and model before and after.

### Concrete Example

**Setup:** A managed run (`<git-common-dir>/bkit-outbox/manage/260-milestone/active` present) runs `/bkit-build` for issue `#1177` with `bkit.workflows.build.escalate` set to `{ "ask": true, "maxEscalate": 2 }` in `package.json`. Build exhausts `build.holistic.maxAttempts` with one stale help line left and routes to the Failure Path.

**Steps:**

1. Build invokes `bkit workflows fail --workflow=build --fid=1177-slug --token=...` → Engine detects the active manage marker, counts 0 distinct manager `directed-fix` episodes (< 2), writes nothing, keeps the lock and session dir, and exits 8 with `handoff: "manager"`, `remaining: 2`.
2. Build stops and hands control to the manager; the manager calls `bkit counters escalate --file=... --workflow=build` → Engine exits 0 (`allowed: true`, `used: 0`, `max: 2`, `remaining: 2`).
3. The manager raises the worker from `medium` to `high`, directs a two-commit fix under `episode: "2026-12-15T01:10:00Z"` recorded via `bkit status row --type=directed-fix --field=by=manager ...`, drops back to `medium`, and re-enters holistic verify, which passes.
4. Build closes: `bkit workflows summary` reads `status.jsonl` and emits `## Manager Unsticks` showing 1 episode (2 commit rows), `medium → high`, model before/after, files, and why; `bkit workflows close` writes `outcome.unsticks` to `.bkit/stats.jsonl`; `bkit stats` renders `### Manager unsticks` with the before/after transition table.

**Outcome:** The stuck worker was handed to the manager instead of tearing down the run, multi-commit work in one episode counted once against `maxEscalate`, and both the run summary and `bkit stats` report the exact episode count and effort/model transition.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Multiple `directed-fix` rows share one `episode` id (multi-commit unstick, including `high → xhigh` mid-episode) | Counted as 1 episode against `maxEscalate`; summary and telemetry aggregate `commits` count, deduped `files`, first `effortBefore`/`modelBefore`, and last `effortAfter`/`modelAfter`. |
| `directed-fix` rows with `by: owner` exist in the active run | Excluded from `maxEscalate` counts, `## Manager Unsticks`, and `outcome.unsticks`. |
| Issue moves from `/bkit-plan` (2 episodes) to `/bkit-build`, or starts a second run of `/bkit-build` | Active-run scoping resets the count to 0 for the new workflow or new `workflow-started` run. |
| Cap reached (`used >= maxEscalate`) with `ask: true` in a live session | `counters escalate` exits 1 and `workflows fail` exits 8 (`handoff: "owner"`), printing the owner question and ready `bkit counters grant` command without releasing the lock or failing the run. |
| Manager attempts to call `bkit counters grant --point=<workflow>.escalate` after writing `owner-answer` with `by: manager`, after an earlier non-escalate `owner-pause`, by replaying a previously used `owner-answer`, or with no `owner-answer` | Refused (`granted: false`, exit 1, nothing written); only an owner `owner-answer` (`by: owner` or omitted) strictly after an `owner-pause` (`reason: "escalate"`) and strictly after any prior `allowance-granted` row for `<workflow>.escalate` authorizes an escalate allowance grant. |
| `maxEscalate` is set to `0` in `package.json` | Treated as a valid setting (0 manager episodes allowed before owner ask or Failure Path); if the owner later grants an allowance, the effective limit rises by 1 per grant (not `0 * 2 = 0`). |
| `bkit.workflows.<workflow>.escalate` is absent or invalid (`maxEscalate: -1`, `maxEscalate: 1.5`, `ask: "yes"`) and not frozen on the run | `counters escalate` exits 5 and managed `workflows fail` exits 17 loudly before any write, naming the missing/invalid setting; no hidden default is substituted. |
| Cap reached with `ask: false` or headless (`GITHUB_ACTION`) | `counters escalate` exits 1 with `route: "fail"`; `workflows fail` proceeds directly into the normal Failure Path. |
| Manager declines unstick and worker re-runs `bkit workflows fail --escalate-declined` | Bypasses the hand-off gate and runs the normal Failure Path (writes `workflow-failed`, releases lock, deletes session folder, posts `bkit:failed`). |
| Unmanaged run (no `<git-common-dir>/bkit-outbox/manage/*/active` marker) | `workflows fail` skips the hand-off check entirely and runs the existing Failure Path even if `escalate` is absent from `package.json`. |
| Failure occurs before Step 1 acquires the lock (`--token` absent or `status.jsonl` absent) | `workflows fail` runs the normal pre-lock failure path (writes no status row, releases no lock). |
| `outcome.unsticks` row has `episodes !== list.length` or `rows !== sum(list.commits)` | `telemetry.ts` `validate()` refuses the row before append. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `readEscalateSetting` returns `{ ok: true, ask, maxEscalate }` when `bkit.workflows.<workflow>.escalate` is valid | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| `readEscalateSetting` fails loudly with no fallback default when the setting is missing or invalid | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| `readEscalateSetting` accepts `maxEscalate: 0` to explicitly disable manager unsticks | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| `bkit install` / `seedBkitDefaults` seeds `bkit.workflows.<workflow>.escalate` for all five workflows while preserving existing values (and `bkit uninstall` handles the seeded keys cleanly) | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 1 |
| `detectInvalidEscalateSettings` reports `bkit-escalate-settings-invalid` for invalid `ask` or `maxEscalate` values | Unit | `.bkit/core/engine/checks/before/repo.test.ts` | 2 |
| `runPreflight` emits `bkit-escalate-settings-invalid` when `package.json` holds an invalid `bkit.workflows.<workflow>.escalate` block | Unit | `.bkit/core/engine/checks/before/index.test.ts` | 2 |
| `managerUnstickEpisodes` groups multi-commit `directed-fix` rows by distinct `episode`, ignores `by: owner` rows, and throws in strict mode on missing `episode` | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 3 |
| `managerUnstickEpisodes` records first `effortBefore`/`modelBefore`, last `effortAfter`/`modelAfter`, and deduped `files` (both array and string forms) across commits in one episode | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 3 |
| `bkit counters escalate` exits 0 with `allowed: true` and remaining count while distinct episodes are below `maxEscalate` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters escalate` scopes episode count to the active workflow run (`at >= started.at`), prefers frozen limits over later `package.json` edits, resets across workflows and runs, and exits 3 on missing `episode` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters escalate` exits 1 at the cap with `route: "ask-owner"`, formatted question, and ready `grantCommand` when `ask` is true | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters escalate` exits 1 with `route: "fail"` at the cap when `ask` is false or headless | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters escalate` exits 5 loudly when `bkit.workflows.<workflow>.escalate` is missing from `package.json` and not frozen | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters grant --point=<workflow>.escalate` enforces owner `owner-answer` strictly after `owner-pause` (`reason: "escalate"`) and any prior grant on both `build.escalate` and non-build workflows, raises `maxEscalate: 0` to 1, and refuses `by: manager`, non-escalate pauses, or replayed answers | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit workflows start` freezes valid `bkit.workflows.<workflow>.escalate` into `workflow-started.limits["<workflow>.escalate"]` and omits it when absent | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `bkit workflows fail` stops before Failure Path (exit 8, `handoff: "manager"`) in a managed run while episodes remain, while keeping unmanaged runs and pre-lock managed failures unchanged | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `bkit workflows fail` stops before Failure Path (exit 8, `handoff: "owner"`, question + `grantCommand`) at cap when `ask` is true | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `bkit workflows fail` enters normal Failure Path when `--escalate-declined` is passed or when cap is used up with `ask: false` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `bkit workflows fail` exits 17 loudly in a managed run when `escalate` setting is missing | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| Real CLI invocation of managed `bkit workflows fail` preserves the lock file, session directory, `status.jsonl`, and `--error-file`/`--stderr-file` bytes across exit 8 and exit 17 | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 4 |
| All five phase workflows (`design`, `plan`, `build`, `debug`, `ship`) route `workflows fail` exit 8 hand-off, `--escalate-declined`, and exit 17 loud stop in their Failure Path | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `owner-wait-rows.test.ts` validates `reason=escalate` `owner-pause` and `owner-answer` rows across all five phase workflows | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 5 |
| `buildSummary` renders `## Manager Unsticks` with episode count, commit count, before/after effort and model, files, and why when episodes exist, and omits it when none exist | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 6 |
| `buildSummary` collapses multi-commit episodes into one entry and excludes `by: owner` `directed-fix` rows | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 6 |
| `telemetry.ts` `validate()` accepts valid `outcome.unsticks` and rejects mismatched `episodes` or `rows` totals | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 7 |
| `workflowTelemetry` includes unstick episode count in the close report when `outcome.unsticks` is present | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 7 |
| `bkit workflows close` writes sanitized `outcome.unsticks` with distinct episodes and effort/model transitions from `status.jsonl`, omits it when none exist, and preserves it across `restateOutcome` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| `computeUnstickStats` aggregates total episodes, runs, commit rows, and before/after effort+model transitions | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 8 |
| `computeUnstickStats` ignores outcomes without `unsticks` and keeps `workflow` and `utility` sources separate | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 8 |
| `renderStatsMarkdown` renders `### Manager unsticks` with effort and model before and after when episodes exist, and omits it when zero episodes are recorded | Unit | `.bkit/core/engine/commands/stats.test.ts` | 8 |
| `pnpm bkit:gate:static` and `pnpm bkit check` pass after doc sync and working-tree generation (plus post-commit `pnpm bkit:graph:refresh`, `pnpm bkit:graph:check`, and `pnpm bkit:check:dist` at Gate 4) | Static | `package.json` (`bkit:gate:static`, `bkit:graph:check`, `bkit:check:dist`) | 9 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Breaking changes:**

- Managed runs (`<git-common-dir>/bkit-outbox/manage/*/active` present) whose `package.json` lacks `bkit.workflows.<workflow>.escalate` will now fail loudly on `bkit counters escalate` (exit 5) and `bkit workflows fail` (exit 17) instead of falling back to a default. Running `bkit upgrade` seeds `package.json` automatically; unmanaged runs are unaffected.
- `bkit workflows fail` in a managed run now exits 8 (`handoff: "manager"` or `"owner"`) instead of entering the Failure Path while unstick episodes remain or while `ask: true` requires owner confirmation at the cap; callers pass `--escalate-declined` only after the manager declines or the owner chooses Stop.

**New public names and CLI contracts:**

<!-- prettier-ignore -->
| Surface | Proposed name | Shape / meaning |
| --- | --- | --- |
| `package.json` setting | `bkit.workflows.<workflow>.escalate` | `{ ask: boolean, maxEscalate: number }` for `design`, `plan`, `build`, `debug`, `ship` (seeded `{ ask: true, maxEscalate: 2 }`, runtime strict / no hidden default). |
| Preflight advisory id | `bkit-escalate-settings-invalid` | Raised by `detectInvalidEscalateSettings` when `bkit.workflows.<workflow>.escalate` has invalid `ask` or `maxEscalate`. |
| CLI verb | `bkit counters escalate` | `--file`, `--workflow` → exit 0 (`allowed`), exit 1 (cap reached; `route: "ask-owner"` with `question` + `grantCommand`, or `route: "fail"`), exit 3 (bad status), exit 5 (missing/invalid setting). |
| CLI grant point | `--point=<workflow>.escalate` on `bkit counters grant` | Appends `allowance-granted` for `<workflow>.escalate`; requires owner `owner-answer` (`by !== "manager"`). |
| CLI fail flag & exits | `--escalate-declined`, exit `8` (`handoff`), exit `17` (missing setting) on `bkit workflows fail` | Gates Failure Path in managed runs without breaking unmanaged runs. |
| Status pause reason | `owner-pause` `reason: "escalate"` | Recorded when a managed run pauses at the `maxEscalate` cap to ask the owner. |
| Telemetry field | `outcome.unsticks` in `.bkit/stats.jsonl` | `{ episodes, rows, list: [{ episode, commits, effortBefore, effortAfter, modelBefore, modelAfter }] }`, optional (omitted when 0). |
| Report headings | `## Manager Unsticks` (summary) / `### Manager unsticks` (`bkit stats`) | Rendered only when at least 1 manager unstick episode occurred. |

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** A managed run is active whenever the shared repository outbox holds an active manager run marker, matching how the host guardrail hooks already distinguish managed runs from direct workflows → If the manager starts runs without creating `<git-common-dir>/bkit-outbox/manage/<parent>/active`, `bkit workflows fail` treats the run as unmanaged and skips the Failure Path hand-off.
- **Assumption:** Manager unstick episodes are recorded via `bkit status row --type=directed-fix --field=by=manager` with a shared `episode` identifier across commits, as settled in `#1193` → If a manager writes rows with a different type or omits `episode`, `bkit counters escalate` refuses the malformed row (or does not count an unrelated type).
- **Assumption:** The manager prompt update on `#260` (switching from prompt journal counting to `bkit counters escalate` and removing the known-gap bullet) happens manually in a `#260` issue comment after this engine change lands, as stated in the session prompt → Until that comment is posted, the live manager prompt will still count episodes in its journal, though `bkit workflows fail` already enforces the engine cap and hand-off.
- **Assumption:** Live tracker search for related open issues (`plan-related-issues.md`) was unavailable during planning, so related-issue cross-checking relies on issues named in `plan-input-1.md` and the repository ledgers → If an unlisted open issue also modifies `workflows fail`, `counters`, or the five workflow Failure Path sections, its overlap will surface only at build or ship time.
- **Q1 — Shape of the per-workflow escalation setting:** Every existing workflow limit in settings pairs a boolean flag for asking the owner with a numeric cap inside a named sub-object for each workflow, and this feature needs both whether to ask the owner at the cap and the maximum number of manager unstick episodes across all five workflows (including workflows that currently have no other ask point). Which setting shape should the engine read and install seed? → Owner resolves at Gate 1.
  - A) Put both fields together in a per-workflow escalation object (`bkit.workflows.<workflow>.escalate` holding `{ "ask": true, "maxEscalate": 2 }` for each of `design`, `plan`, `build`, `debug`, and `ship`) — exact mirror of existing `{ "ask", "maxAttempts" }` and `{ "ask", "maxTurns" }` blocks, gives every workflow its own `ask` flag, and keeps `maxEscalate` as the exact cap key; requires nesting under `.escalate` rather than directly on `<workflow>`.
  - B) Put the cap directly on the workflow object (`bkit.workflows.<workflow>.maxEscalate` as a number) and add a separate boolean sibling (`bkit.workflows.<workflow>.escalateAsk`) — matches the literal dotted path `bkit.workflows.<workflow>.maxEscalate`, but introduces a new flat key-pair pattern that differs from every other `{ ask, max* }` block in `package.json`.
  - Recommended: A) Per-workflow `escalate` object (`{ "ask": true, "maxEscalate": 2 }`) — step 3 (`Decision order`), matching the existing `{ ask, maxTurns }` / `{ ask, maxAttempts }` pattern in `.bkit/core/engine/shared/settings.ts` and issue `#1188` § Constraints ("Mirror the `ask` / `maxAttempts` shape ... under `bkit.workflows.<workflow>`").
  - Default if unanswered: the plan assumes A
- **Q2 — Initial seeded values on install and upgrade:** Runtime code reads the escalation setting strictly with no hidden fallback default and fails loudly if missing, while install and upgrade seed new keys into `package.json` so projects start with explicit visible settings. Prior owner decision `1136-non-grill-ask-defaults-false` (`docs/decisions.jsonl`) set routine non-grill ask points to not pause for the owner by default, whereas `#1188` § Success criteria calls for asking the owner when the unstick cap is reached. What initial values should install and upgrade seed for each workflow? → Owner resolves at Gate 1.
  - A) Pause and ask the owner at the unstick cap after two manager episodes across all five workflows (seeding `{ "ask": true, "maxEscalate": 2 }` as an explicit carve-out from `1136-non-grill-ask-defaults-false`) — matches `maxAttempts: 2` across existing fix/merge loops and stops at the cap in live sessions (falling back to Failure Path in headless CI) so a manager cannot fail a run past its cap without owner approval.
  - B) Enter the Failure Path automatically after two manager episodes without asking the owner unless the project opts in (seeding `{ "ask": false, "maxEscalate": 2 }` following `1136-non-grill-ask-defaults-false`) — matches the default on routine fix loops, but causes a managed run that reaches its unstick cap to fail immediately without asking the owner unless the project flips `ask` to `true`.
  - Recommended: A) Pause and ask the owner after two manager episodes (`{ "ask": true, "maxEscalate": 2 }`, carving out from `1136-non-grill-ask-defaults-false`) — step 3 (`Decision order`), matching `#1188` § Success criteria ("At the cap, the check refuses a further episode, and the run asks the owner exactly as a used-up loop limit does now") and `maxAttempts: 2` in `package.json`.
  - Default if unanswered: the plan assumes A (if the owner prefers keeping `1136-non-grill-ask-defaults-false` across escalate points too, install/upgrade seeds `ask: false` instead and live runs at the cap enter the Failure Path unless flipped).
- **Q3 — Workflow word-ceiling budget for Failure Path hand-off edits:** The repository enforces an exact word count on the five workflow files so agent prompts stay lean, and the current workflow folder sits at its exact committed ceiling with zero headroom (`scripts/gate/bkit-text-ceiling.json`, `workflows.ceiling: 56195`). Updating that ceiling requires an interactive owner terminal (`docs/security.md` § Word ceiling update), while prior decision `1180-word-neutral-instruction-budget` (`docs/decisions.jsonl`) directs plans to stay word-neutral within touched passages unless the owner decides otherwise from measured deltas. How should Task 5 handle the workflow word ceiling when adding Failure Path exit 8 and exit 17 routes across all five workflows? → Owner resolves at Gate 1.
  - A) Keep the five Failure Path edits compact and word-neutral within touched passages (printing detailed hand-off guidance from `bkit workflows fail` exit 8 and trimming redundancy in the touched Failure Path blocks, verified by `pnpm bkit:text:ceiling check`), stopping for an owner decision with the measured word delta only if faithful edits cannot match the committed count — follows `1180-word-neutral-instruction-budget` and the `Fewer tokens` goal without requiring an interactive ceiling raise, but pauses Group 1 build if touched Failure Path trims cannot offset the new routes.
  - B) Have the owner run `pnpm bkit:text:ceiling update` interactively after reviewing the Failure Path additions to raise `workflows.ceiling` — allows explicit hand-off routes across all five workflows without balancing word trims, but requires an interactive owner terminal step before Group 1's unit gate can pass (`agent-text-ceiling.test.ts`).
  - Recommended: A) Keep Failure Path edits compact and word-neutral within touched passages, falling back to an owner decision with measured deltas if needed — step 2 and step 6 (`Decision order`, following `1180-word-neutral-instruction-budget` and `Fewer tokens`).
  - Default if unanswered: the plan assumes A (if faithful edits cannot stay word-neutral at `56195` words, Group 1 stops at build time and hands the measured word delta and diff to the owner).

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest change (settled by owner decisions on `#1188`, `Decision order` step 1 & step 3):** Add `bkit.workflows.<workflow>.escalate` (`ask` + `maxEscalate`, proposing a Q2 carve-out from `1136-non-grill-ask-defaults-false` and following `1180-word-neutral-instruction-budget` in Q3 for workflow Failure Path edits) with a strict runtime reader, enforce the cap via a new `bkit counters escalate` verb plus a pre-write guard inside `bkit workflows fail` keyed on the existing manage `active` marker, extend `bkit counters grant` for owner-only allowance expansion bound to `owner-pause` `reason: "escalate"`, and add unstick episode reporting to `summary.ts`, `telemetry.ts`/`workflows.ts`, `analysis.ts`, and `stats.ts`. **Leaves out:** updating the `#260` GitHub issue comment manager prompt (outside the repo tree; tracked as post-landing follow-up), `#1192` internal fix-loop subagent raising (separate issue), hard-denying `status row --type=owner-answer --field=by=owner` in managed guardrails hooks (`#1153`), and duplicating unstick fields on raw harvest `run` rows. **Gives up:** nothing in-scope — enforces every rule in code rather than prose. **Taken:** yes.
2. **Prompt-only Failure Path hand-off instead of enforcing inside `bkit workflows fail` (rejected — `Decision order` step 6, goal `Checks over instructions` & `Engine over agents`):** Asking stuck workflows in markdown prose to check `bkit counters escalate` before running `bkit workflows fail` would leave the exact gap `#1188` reports ("A worker stopping before the Failure Path is a worker rule. Nothing stops it."). Enforcing the check inside `bkit workflows fail` itself guarantees no worker can tear down its lock, session folder, or labels while episodes remain.
3. **New `bkit manage escalate` noun instead of extending `bkit counters` (rejected — `Decision order` step 5, maintainability / fewest moving parts & `Improve over duplicate`):** `bkit counters` already owns all active-run budget counting, limit freezing (`workflow-started.limits`), and owner allowance grants (`allowance-granted` via `counters grant`), and no `bkit manage` CLI noun exists yet (`#260`). Extending `counters.ts` reuses `grantCount`, `activeRunStart`, `headlessRun`, and `statusFile` with zero new command noun boilerplate.
4. **Adding `<workflow>.escalate` directly to `ASK_POINTS` in `settings.ts` (rejected — `Decision order` step 3, existing contract in `owner-wait-rows.test.ts` and `#1188` SC4):** `ASK_POINTS` carries silent fallback defaults in `CONFIG_DEFAULTS.asks` and is bound 1-to-1 to workflow `decisions record` lines in `owner-wait-rows.test.ts`. Keeping `ESCALATE_WORKFLOWS` separate gives `escalate` strict no-fallback runtime semantics ("missing setting fails loudly") while sharing `allowance-granted` rows and `workflow-started.limits` freezing.
5. **Recomputing `bkit stats` by scanning `docs/plans/**/status.jsonl` directly instead of recording `outcome.unsticks` at close (rejected — `Decision order` step 3, `commands/stats.ts` & `commands/analysis.ts` architecture):** `bkit stats` and `pnpm harvest` read `.bkit/stats.jsonl` (not per-feature `status.jsonl` trees). Persisting an optional `unsticks` block on `outcome` rows at `bkit workflows close` makes `bkit stats`, `bkit telemetry summary`, and cross-repo harvest reports all read one validated source (`One home per fact`).

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Updating the `#260` manager prompt to drop prompt-journal unstick counting, call `bkit counters escalate`, and remove its `#1188` § Known gaps entry | `Exempt` — the manager prompt currently lives in a GitHub issue comment on `#260`, not in this repository tree; excluded by the plan session prompt (`docs/deferrals.jsonl` key `1188-manager-prompt-update-on-260`). | Post-landing manual follow-up comment on `#260` |
| Internal fix-loop subagent model/effort raising on `stuck` or `worse` trends (`build.verify`, `build.holistic`, `build.tests`, `debug.fix`) | `Exempt` — separate AWX-style feature explicitly split out of `#1188` § How this differs from the AWX paper and the plan session prompt (`docs/deferrals.jsonl` key `1188-fix-loop-tier-raising-1192`). | Separate issue [#1192](https://github.com/cbartens/bkit/issues/1192) |
| Hard-denying `bkit status row --type=owner-answer --field=by=owner` in managed-run guardrails hooks (`.bkit/core/hooks/guardrails-tiers.js`) | `Exempt` — `#1188` enforces `by !== "manager"` in `counters grant` under `Agents mean well`; mirroring `1143-decisions-apply-by-owner-hard-deny-only-in-managed-run` on `status row --type=owner-answer --field=by=owner` belongs with `#1153`'s managed-run answer-authority matrix (`docs/deferrals.jsonl` key `1188-guardrails-hard-deny-owner-answer-in-managed-run`). | Separate issue [#1153](https://github.com/cbartens/bkit/issues/1153) |
| Adding `unsticks` fields to harvest `run` rows (`scripts/harvest/bkit-harvest.mjs`) | `Exempt` — `harvest/stats.md` already invokes `renderStatsMarkdown` over `outcome` rows carrying `outcome.unsticks`, so duplicating unstick parsing inside `bkit-harvest.mjs`'s raw `run` scanner is unnecessary for `#1188` (`docs/deferrals.jsonl` key `1188-harvest-run-row-unsticks-fields`). | Future harvest query enhancement if per-run scanner needs it |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Internal fix-loop subagent tier raising on `stuck`/`worse` trends | [#1192](https://github.com/cbartens/bkit/issues/1192), `docs/deferrals.jsonl` (`1188-fix-loop-tier-raising-1192`) | `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/.bkit/prompts.md` | Keep separate — tracked in `#1192` with its own open question on raised twin agent files. |
| Updating the `/bkit-manage` prompt on `#260` to call `bkit counters escalate` and remove its `#1188` § Known gaps bullet | [#260](https://github.com/cbartens/bkit/issues/260), `docs/deferrals.jsonl` (`1188-manager-prompt-update-on-260`) | Manager prompt unstick counting contract | Keep deferred as the post-landing manual comment on `#260` (explicitly excluded by the session prompt). |
| Who may answer each ask-the-human rule in a managed run | [#1153](https://github.com/cbartens/bkit/issues/1153) | Owner-only `owner-answer` / `counters grant` authority in managed runs | Keep separate — coordinate `#1153`'s answer-authority matrix with `#1188`'s owner-only escalate grant when `#1153` is planned. |
| `decisions compose --loop` ignoring saved `allowance-granted` rows when computing `PAUSE_MAX` | `docs/deferrals.jsonl` (`912-debug-loop-question-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-464`) | `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/decisions.ts` | Keep deferred — unrelated `LOW` challenge finding on `decisions.ts` loop display wording. |
| `earlierUsedUpPause` misclassifying unasked used-up limits in `decisions.ts:301` | `docs/deferrals.jsonl` (`1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-301-8243057c`) | `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/decisions.ts` | Keep deferred — separate `LOW` finding in `decisions.ts` unrelated to `maxEscalate`. |
| `bkit-build.md` Decision Pause owner-accept decision append missing registered step name | `docs/failures.jsonl` (`bkit-build-owner-accept-decision-row-unwritable`) | `.bkit/core/workflows/bkit-build.md`, `.bkit/core/engine/commands/workflow/decisions.ts` | Keep separate — distinct bug in Decision Pause `docs/decisions.jsonl` append unrelated to manager unstick caps. |
| Takeover tests leaving `docs/capabilities.md` stale and driving an `ask: false` holistic loop into the Failure Path | `docs/failures.jsonl` (`build-takeover-tests-leave-capability-graph-stale`) | `docs/capabilities.md` refresh in Task 9 / Gate 4 and Failure Path hand-off in Task 4 | Keep separate — capability-graph refresh after takeover tests belongs to `/bkit-build` tests/holistic steps. |

## Security & Privacy

- [ ] **New API Route** — Not applicable; bkit is a local CLI with no HTTP server or API routes.
- [ ] **New DB Table/Column** — Not applicable; bkit has no database (`docs/data-schema.md`).
- [x] **Role-Gated Mutation** — `bkit counters grant --point=<workflow>.escalate` enforces owner-only authorization at the engine layer regardless of `limit.ask` (and bypassing `build.` decision-file routing): it requires an `owner-answer` row (`by: "owner"` or absent, never `by: "manager"`) positioned strictly after an `owner-pause` row with `reason: "escalate"` AND strictly after any prior `allowance-granted` row for `<workflow>.escalate` in the active run, so a manager can never raise its own `maxEscalate` cap, borrow a non-escalate pause, or replay an earlier owner answer (`#1188` § Constraints).
- [x] **User Input** — `readEscalateSetting`, `counters escalate`, `workflows fail`, and `telemetry.ts` `validate()` validate all CLI flags, `package.json` `escalate` fields (`ask` boolean, `maxEscalate` non-negative integer, no silent default), `directed-fix` `episode` presence, and `outcome.unsticks` totals/string bounds (printable ASCII `1-128` chars) before acting or writing.
- [ ] **PII** — Not applicable; `outcome.unsticks` stores only opaque ISO episode timestamps, commit counts, and host effort/model identifiers (no user PII, prompt text, or local paths); `docs/security.md` § PII holds.
- [ ] **Redirect URL** — Not applicable; no web redirects.
- [ ] **Webhook** — Not applicable; no webhooks.
- [ ] **New Secret/Env Var** — Not applicable; no new secrets or environment variables.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** No new packages are added; `package.json` and `pnpm-lock.yaml` remain in sync (`cross-spawn` is the sole runtime dependency).
- [x] **Dependency Versions:** Ran `pnpm run bkit:deps:outdated`. Minor/major dev updates exist (`vitest`/`@vitest/coverage-v8` 5.1.0 → 5.1.2, `oxlint` 1.92.0 → 1.97.0, `oxlint-tsgolint` 7.0.2006 → 7.0.2009, `prettier` 3.9.10 → 3.10.2, `lint-staged` 17.6.0 → 17.7.0, `@types/node` 24.19.2 → 26.6.11, `vite` 6.4.5 → 8.4.1, and runtime `cross-spawn` 7.1.2 → 8.0.0); none blocks this build (Renovate manages bumps under `.github/renovate.json5`, and Node >= 24 / `pnpm@10.34.9` match `package.json`).
- [x] **Existing-Solution Search (reuse over duplicate):** In-repo searches recorded in `Reuse Inventory` below; every capability extends an existing module (zero new files).
- [x] **User Context:** Access to all target source, workflow, test, and documentation files in this worktree confirmed; remaining config-shape and word-ceiling choices are listed in `Open Questions & Assumptions` (Q1, Q2, Q3).
- [x] **Project Context:** Queried `docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, and `docs/failures.jsonl` via `bkit ledgers query`; read `1193-directed-status-rows`, `1136-non-grill-ask-defaults-false`, and `1180-word-neutral-instruction-budget` in full and checked active gotchas/failures (`bkit-runtime-shim-state-does-not-survive-bash-call-boundary`, `384-status-hole-detector-derives-expected-set-from-source-md`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, `bkit-generate-graph-refresh-reads-index-not-worktree`, `close-reads-every-host-chat-under-home-isolate-home-in-tests`, `build-takeover-tests-leave-capability-graph-stale`, and `steps.ts` `generatedWorkflows` rule). Note: live tracker search (`plan-related-issues.md`) returned `Search unavailable.`, so open tracker issues beyond those named in `plan-input-1.md` and the ledgers could not be corroborated from live search.
- [x] **Project Documents:** Assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/data-schema.md`, `docs/observability.md`, `docs/capabilities.md`, `.bkit/workflows.md`, `.bkit/jsonl.md`, and `.bkit/prompts.md` through `.agents/docs.md`; recorded in `Documentation Consultation`.
- [x] **Prerequisite Plans:** None open — blocker [#1193](https://github.com/cbartens/bkit/issues/1193) (`1193-directed-status-rows`) already landed on `dev` at commit `b49b9400d`.

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable — no new secrets, tokens, or environment variables.
- [x] **Schema State:** Confirmed against `docs/data-schema.md` (file-backed checkout JSONL records and private Git-common outbox; no database).
- [x] **Architecture & UI:** Topology and package boundaries confirmed against `docs/architecture.md`; CLI-only change with no UI (`docs/design.md` not applicable).
- [x] **Observability:** Checked against `docs/observability.md` — reuses `[bkit-counters]`, `[bkit-workflows]`, `[bkit-telemetry]`, and `[bkit-stats]` prefixes and structured stdout/stderr contracts.
- [ ] **Deployments & Setup:** Not applicable — no CI workflow (`.github/workflows/*`), release path, or local-setup changes.
- [ ] **Notifications:** Not applicable — CLI/markdown outputs only, no UI alerts or toasts.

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
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § Install Lifecycle, § Knowledge / Decisions JSONL Ledgers, § File placement | covered | None. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Input validation, § Shell Injection, § Word ceiling update, § PII | covered | None. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § Running locally, § A guard asserts the rule | covered | None. |
| data-schema | `docs/data-schema.md` | yes | `docs/data-schema.md` § Overview, § Checkout records, § Private outbox records | partial | Does not yet list `outcome.unsticks` or frozen `escalate` limits; updated in Task 9. |
| observability | `docs/observability.md` | yes | `docs/observability.md` § Signals, § Log Format, § `[bkit-telemetry]` prefix, § `[bkit-stats]` prefix | partial | Does not yet document `## Manager Unsticks`, `### Manager unsticks`, or `workflows fail` hand-off exit codes; updated in Task 9. |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register, § Architecture — modules | covered | Build working-tree graph in Task 9 after `pnpm bkit:generate` and run post-commit `pnpm bkit:graph:refresh && pnpm bkit:graph:check` at Gate 4 (`bkit-generate-graph-refresh-reads-index-not-worktree`, `build-takeover-tests-leave-capability-graph-stale`). |
| workflows & ledgers | `.bkit/workflows.md`, `.bkit/jsonl.md`, `.bkit/prompts.md`, `.bkit/instructions.md` | yes | `.bkit/core/.bkit/workflows.md` § `status.jsonl` & § Ask points; `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields & § Directed status rows; `.bkit/core/.bkit/prompts.md` § Orchestrators (Raising a stuck workflow orchestrator); `.bkit/instructions.md` § Clauses & `#### bkit-ship` | partial | `.bkit/instructions.md` updated in Task 5 for shared Failure Path hand-off clauses; `.bkit/core/.bkit/workflows.md` and `.bkit/core/.bkit/jsonl.md` updated in Task 9. |
| design | `docs/design.md` | no — CLI and markdown workflows only; no UI components | none | none | None. |
| deployments | `docs/deployments.md` | no — no CI workflows, release path, or branch protection changes | none | none | None. |
| noise | `docs/noise.md` | no — no log-level or error-tracker signal downgrades | none | none | None. |
| setup | `docs/setup.md` | no — no developer machine prerequisite or local service changes | none | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no SQL database; all durable state lives in checkout JSON/JSONL files and private Git-common outbox markers (`docs/data-schema.md`). This feature adds an explicit `escalate` configuration block per workflow in `package.json`, freezes it onto `workflow-started.limits` when present, reads `#1193` `directed-fix` rows and `allowance-granted`/`owner-pause`/`owner-answer` rows from `status.jsonl`, checks the existing manage `active` outbox marker, and appends an optional `unsticks` block onto `kind: "outcome"` rows in `.bkit/stats.jsonl`.

### Data Schema Usage

- **Input (Read):** `package.json` → `bkit.workflows.<workflow>.escalate` (`ask`, `maxEscalate`); `<git-common-dir>/bkit-outbox/manage/*/active` (managed-run detection); `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` → `workflow-started` (`limits`), `directed-fix` (`by`, `episode`, `step`, `why`, `files`, `effortBefore`, `effortAfter`, `modelBefore`, `modelAfter`, `redTest`), `allowance-granted` (`point`), `owner-pause` (`reason`), `owner-answer` (`by`); `.bkit/stats.jsonl` → `kind: "outcome"` (`unsticks`).
- **Output (Write):** `package.json` → seeded `bkit.workflows.<workflow>.escalate` via `bkit install`/`upgrade`; `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` → `workflow-started.limits["<workflow>.escalate"]`, `allowance-granted` (`point: "<workflow>.escalate"`), `owner-pause` (`reason: "escalate"`), `owner-answer` (`by: "owner"`); `.bkit/stats.jsonl` → `outcome.unsticks`; `.bkit/stats.md` → `### Manager unsticks`; `docs/plans/{YYYYMM}/logs/{FID}/{workflow}-summary.md` → `## Manager Unsticks`.

### Data Schema Changes

- **ADD:** `package.json` `bkit.workflows.<workflow>.escalate` (`{ ask: boolean, maxEscalate: number }` for `design`, `plan`, `build`, `debug`, `ship`; non-negative integer `maxEscalate >= 0`, no hidden runtime fallback default).
- **ADD:** `status.jsonl` `workflow-started.limits["<workflow>.escalate"]` (`{ ask: boolean, maxEscalate: number }`, optional — frozen at run start only when present and valid in `package.json`).
- **ADD:** `status.jsonl` `owner-pause.reason` value `"escalate"` and `allowance-granted.point` values `"design.escalate"`, `"plan.escalate"`, `"build.escalate"`, `"debug.escalate"`, `"ship.escalate"`.
- **ADD:** `.bkit/stats.jsonl` `outcome.unsticks` (`{ episodes: number, rows: number, list: Array<{ episode, commits, effortBefore, effortAfter, modelBefore, modelAfter }> }`, optional — omitted when `episodes === 0`).

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Per-workflow `escalate` (`ask` + `maxEscalate`) settings reader and validator | `.bkit/core/engine/shared/settings.ts` | `git grep -n 'ASK_POINTS\|invalidAskSettings' .bkit/core/engine/`; read `settings.ts` in full | `.bkit/core/engine/shared/settings.ts` — owns `package.json` `bkit.workflows` parsing and invalid-key checks | EXTEND | Add `ESCALATE_WORKFLOWS`, `readEscalateSetting` (strict, no hidden default), `SEEDED_ESCALATE_DEFAULTS`, and `invalidEscalateSettings`. |
| Install/upgrade seeding of `bkit.workflows.<workflow>.escalate` | `.bkit/core/engine/install/modules/core.ts` | `git grep -n 'SEEDED_BKIT_DEFAULTS\|askBlocks' .bkit/core/engine/install/`; read `core.ts:640-720` | `.bkit/core/engine/install/modules/core.ts` — `SEEDED_BKIT_DEFAULTS` + `seedBkitDefaults` already seeds all `bkit.workflows` blocks without overwriting consumer values | EXTEND | Merge `escalate: { ask: true, maxEscalate: 2 }` into every workflow block in `SEEDED_BKIT_DEFAULTS` (including `plan`). |
| Preflight advisory for invalid `escalate` config | `.bkit/core/engine/checks/before/repo.ts`, `.bkit/core/engine/checks/before/index.ts` | `git grep -n 'detectInvalidAskSettings' .bkit/core/engine/checks/`; read `repo.ts` and `before/index.ts` | `.bkit/core/engine/checks/before/repo.ts` — owns `detectInvalidAskSettings`, `detectInvalidTaskCaps`, `detectBuildPublish` | EXTEND | Add `detectInvalidEscalateSettings` (`bkit-escalate-settings-invalid`) and wire it into `runPreflight` in `before/index.ts`. |
| Shared distinct-episode extractor for `directed-fix` (`by: manager`) rows | `.bkit/core/engine/ledgers/status.ts` | `git grep -n 'DIRECTED_ROW_TYPES\|directedRowProblems' .bkit/core/engine/`; read `ledgers/status.ts` | `.bkit/core/engine/ledgers/status.ts` — owns `DIRECTED_ROW_TYPES`, `directedRowProblems`, and status query helpers | EXTEND | Add `UnstickEpisode` and `managerUnstickEpisodes` next to `DIRECTED_ROW_TYPES` so `counters`, `workflows`, and `summary` share one grouping rule. |
| Manager unstick cap check (`bkit counters escalate`) and owner-only allowance grant (`bkit counters grant`) | `.bkit/core/engine/commands/workflow/counters.ts` | `git grep -n 'grantLoopAllowance\|ALLOWANCE_ROW\|frozenAskSetting' .bkit/core/engine/`; read `counters.ts` in full | `.bkit/core/engine/commands/workflow/counters.ts` — owns limit checks, `workflow-started.limits` reading, and `allowance-granted` grants | EXTEND | Add `checkEscalateCap`, `frozenEscalateSetting`, verb `counters escalate`, and extend `counters grant` for `<workflow>.escalate` with owner-only `by !== "manager"` enforcement. |
| Active managed-run detector (`bkit-outbox/manage/*/active`) | `.bkit/core/engine/commands/lib.ts` | `git grep -n 'outboxRoot\|bkit-outbox.*manage' .bkit/core/engine/ .bkit/core/hooks/`; read `guardrails-context.js` and `lib.ts:1185-1230` | `.bkit/core/engine/commands/lib.ts` (`outboxRoot`) + `.bkit/core/hooks/guardrails-context.js` (`guardManaged`) | EXTEND | Add `isManagedRun(cwd)` in `commands/lib.ts` reading `<outboxRoot>/manage/*/active` with the exact same marker semantics as `guardrails-context.js`. |
| Managed Failure Path hand-off gate & limit freezing at run start | `.bkit/core/engine/commands/workflow/workflows.ts` | `git grep -n 'failVerb\|workflows fail' .bkit/core/engine/`; read `workflows.ts` (`start`, `failVerb`, `close`) | `.bkit/core/engine/commands/workflow/workflows.ts` — owns `start`, `fail`, `close`, and `summary` verbs | EXTEND | Freeze valid `escalate` setting in `start`; enforce managed hand-off gate (exit 8 / 17, `--escalate-declined`) at top of `failVerb`; persist `outcome.unsticks` in `close`. |
| Workflow Failure Path hand-off routes across all five workflows | `.bkit/core/workflows/bkit-{design,plan,build,debug,ship}.md` | `git grep -n '## 🤖 Failure Path' .bkit/core/workflows/`; read all five Failure Path sections | All five workflow source files already route `workflows fail` exit codes in Failure Path step 1 | EXTEND | Add `exit 8` (`handoff: manager` / `handoff: owner` + `owner-pause --field=reason=escalate` + `owner-answer --field=by=owner` + `--escalate-declined`) and `exit 17` routing to each Failure Path step 1. |
| Run summary manager unstick reporting | `.bkit/core/engine/commands/workflow/summary.ts` | Read `commands/workflow/summary.ts` in full | `.bkit/core/engine/commands/workflow/summary.ts` — builds every phase summary from `input.rows` | EXTEND | Add `## Manager Unsticks` section in `buildSummary` using `managerUnstickEpisodes(input.rows)`. |
| Outcome telemetry schema, validation, and close report | `.bkit/core/engine/ledgers/telemetry.ts` | `git grep -n 'OutcomePayload\|workflowTelemetry' .bkit/core/engine/ledgers/telemetry.ts`; read `telemetry.ts:675-770,1890-1980,2500-2580` | `.bkit/core/engine/ledgers/telemetry.ts` — owns `OutcomePayload`, `validate()`, and `workflowTelemetry()` | EXTEND | Add optional `unsticks?: UnsticksBlock` to `OutcomePayload`, enforce total/parts validation in `validate()`, and surface episode count in `workflowTelemetry()`. |
| Repository stats aggregation and markdown rendering | `.bkit/core/engine/commands/analysis.ts`, `.bkit/core/engine/commands/stats.ts` | Read `commands/analysis.ts` and `commands/stats.ts` in full | `analysis.ts` (`computeRunFigures`) and `stats.ts` (`renderStatsMarkdown`) already compute and render per-source outcome figures | EXTEND | Add `computeUnstickStats` to `RunFigures` / `runFigureLines` and render `### Manager unsticks` table (effort/model before & after) in `stats.ts`. |

## Architecture & Component Changes

All changes extend existing engine modules, workflow sources, tests, and canonical docs; no new source files or npm dependencies are introduced.

**Ledger rows:** `1188-engine-escalate-setting-and-handoff`, `1188-manager-prompt-update-on-260`, `1188-fix-loop-tier-raising-1192`, `1188-guardrails-hard-deny-owner-answer-in-managed-run`, `1188-harvest-run-row-unsticks-fields`

### Database Migrations

None — bkit has no database (`docs/data-schema.md`).

### Configuration & Preflight (`shared/settings.ts`, `install/modules/core.ts`, `checks/before/`)

#### [MODIFY] `.bkit/core/engine/shared/settings.ts`

- **Existence Check:** Exists (read lines 1–458).
- Export `ESCALATE_WORKFLOWS = ["design", "plan", "build", "debug", "ship"] as const`, `EscalateWorkflow`, `EscalatePoint` (`${EscalateWorkflow}.escalate`), `EscalateSetting` (`{ ask: boolean; maxEscalate: number }`), and `SEEDED_ESCALATE_DEFAULTS` (`{ ask: true, maxEscalate: 2 }` per workflow, used ONLY by install seeding).
- Export `readEscalateSetting(root: string, workflow: EscalateWorkflow): { ok: true; setting: EscalateSetting } | { ok: false; reason: string }`: reads `package.json` → `bkit.workflows[workflow].escalate`, validating `typeof ask === "boolean"` and `Number.isInteger(maxEscalate) && maxEscalate >= 0`. Never falls back to a default; returns `{ ok: false, reason }` naming `bkit.workflows.${workflow}.escalate` when missing or invalid.
- Export `invalidEscalateSettings(workflows: unknown): string[]`: lists dotted keys under `bkit.workflows` where a set `<workflow>.escalate` block is non-object, `ask` is non-boolean, or `maxEscalate` is not a non-negative integer.

#### [MODIFY] `.bkit/core/engine/install/modules/core.ts`

- **Existence Check:** Exists (read lines 640–720).
- Update `SEEDED_BKIT_DEFAULTS.workflows` to include `escalate: { ask: true, maxEscalate: 2 }` under each of `design`, `plan`, `build`, `debug`, and `ship` (creating the `plan` block alongside the other four). `addMissingKeys` preserves any existing consumer values on upgrade.
- Update the four existing exact `.toEqual` assertions in `.bkit/core/engine/install/modules/core.integration.test.ts` (lines `1296-1302`, `1309, 1317-1318`, `1339-1341`, and `1643`) to include the seeded `escalate` blocks, and verify `.bkit/core/engine/commands/install/uninstall.ts` cleanly handles newly seeded `bkit.workflows.plan` and `<workflow>.escalate` keys.

#### [MODIFY] `.bkit/core/engine/checks/before/repo.ts` and `.bkit/core/engine/checks/before/index.ts`

- **Existence Check:** Both exist (read `repo.ts` lines 1–299 and `index.ts` lines 1–100).
- Add `detectInvalidEscalateSettings(cwd)` emitting advisory `bkit-escalate-settings-invalid` with inline fix instructions, and register it in `runPreflight` beside `detectInvalidAskSettings`.

### Status Reduction, Cap Check & Allowance Grant (`ledgers/status.ts`, `commands/workflow/counters.ts`)

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** Exists (read lines 1–1050).
- Export `UnstickEpisode` (`{ episode, commits, step, why, files, effortBefore, effortAfter, modelBefore, modelAfter, redTest }`) and `managerUnstickEpisodes(rows: readonly StatusRow[], opts?: { strict?: boolean }): UnstickEpisode[]`.
- Filters rows to `type === "directed-fix" && by === "manager"` (excluding `by: "owner"`), groups by trimmed non-empty `episode` in first-seen order, accumulates `commits` count and deduped `files` (handling both `string[]` and single `string` values so plain-text `--field=files=...` never splits characters or crashes), and keeps the first row's `effortBefore`/`modelBefore` and the last row's `effortAfter`/`modelAfter`. Under `strict: true`, throws on any `directed-fix` (`by: "manager"`) row missing a non-empty string `episode`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/counters.ts`

- **Existence Check:** Exists (read lines 1–1097).
- Export `EXIT_MISSING_ESCALATE_SETTING = 5`, `frozenEscalateSetting(file, workflow)`, `checkEscalateCap(o: { cwd, file, workflow })`, and `formatEscalateOwnerQuestion(...)`.
- `checkEscalateCap`: locates the latest `workflow-started` row for `workflow` in `file`, scopes active-run `directed-fix` and `allowance-granted` rows by `at >= started.at` matching `workflow` (or absent `workflow`, aligning with `runStatusRows` in `.bkit/core/engine/commands/workflow/run-facts.ts:126-130` for `merge=union` logs), calls `managerUnstickEpisodes(activeRows, { strict: true })`, resolves `{ ask, maxEscalate }` from `frozenEscalateSetting` else `readEscalateSetting` (failing with `EXIT_MISSING_ESCALATE_SETTING` if missing/invalid), counts active-run `allowance-granted` rows for `point: "${workflow}.escalate"`, computes `max = allowance > 0 ? allowance * (1 + grants) : grants`, `remaining = Math.max(0, max - used)`, `allowed = used < max`, `ask = setting.ask && !headlessRun(cwd)`, `route = allowed ? "escalate" : ask ? "ask-owner" : "fail"`, and when `route === "ask-owner"` builds `question` conforming to `question-option-format.test.ts` (`A) ... — ...`, `B) ... — ...`, `Recommended: A) ... — ...`, `Default if unanswered: ...`, letter-reply instruction) and `grantCommand` (`bkit counters grant --name=ESCALATE --file=... --workflow=... --point=${workflow}.escalate --value=${used}`).
- Add `escalate` verb on `countersCommand` (`--file`, `--workflow`): runs `checkEscalateCap`, emits structured output, exits 0 when `allowed`, exit 1 when cap reached, exit 3 on missing/malformed status file (including missing `episode` under `strict: true`), exit 5 on missing/invalid setting.
- Extend `counters grant` and `grantLoopAllowance`: accept `<workflow>.escalate` in `--point` only on `counters grant` (keeping `askPoint` strict on `counters route` / `counters max`), declare `EXIT_MISSING_ESCALATE_SETTING` in `grant.exitCodes`, bypass the `build.` decision-file branch (`if (!point.startsWith("build."))`) for `<workflow>.escalate`, and **always** enforce owner-only authorization regardless of `limit.ask` — requiring an `owner-answer` row (`by === "owner"` or omitted, never `by === "manager"`) positioned strictly after an `owner-pause` row with `reason === "escalate"` AND strictly after any prior `allowance-granted` row for `<workflow>.escalate` in the active run (preventing borrowing a non-escalate pause or replaying one owner answer), while allowing `allowance === 0` to grant `+1`.

### Managed Failure Path Hand-Off (`commands/lib.ts`, `commands/workflow/workflows.ts`, `.bkit/core/workflows/bkit-*.md`, `.bkit/instructions.md`)

#### [MODIFY] `.bkit/core/engine/commands/lib.ts`

- **Existence Check:** Exists (read lines 1185–1230).
- Export `isManagedRun(cwd: string): boolean`: resolves `outboxRoot(cwd)`, inspects `<outbox>/manage/*/active` with `fs.lstatSync(..., { throwIfNoEntry: false })` matching `.bkit/core/hooks/guardrails-context.js` `guardManaged` fail-closed semantics (returns `true` when any `active` marker exists or cannot be inspected without throwing, `false` otherwise).

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** Exists (read lines 555–730, 1520–1720, 2244–2360, 2655–3150).
- `start` verb: when `readEscalateSetting(where.tree, workflow)` returns `{ ok: true, setting }`, freeze `limits["${workflow}.escalate"] = setting` onto the `workflow-started` row (never synthesizing a default when missing).
- `fail` verb (`failVerb` + `workflowsCommand.verbs.fail`): add boolean flag `--escalate-declined`, exit codes `EXIT_ESCALATE_HANDOFF = 8` and `EXIT_MISSING_ESCALATE_SETTING = 17`, and declare all new camelCase hand-off output keys (`handoff`, `route`, `used`, `max`, `remaining`, `allowance`, `grants`, `ask`, `limitsFrom`, `question`, `grantCommand`, `message`) on `workflowsCommand.verbs.fail.output`. Immediately after flag validation (`workflow`, `fid`, `token`, `nextStep` at `workflows.ts:565`) and **before** `scrubFailureFiles`, `failState`, `probePr`, tracker writes, and `sessionRemoval`, if `isManagedRun(ctx.cwd)` is true, `ctx.flags.escalateDeclined !== true`, `token !== undefined`, `fid !== undefined`, and `lastRun(fold(readStatusEvents(status)), workflow)?.status === "IN_PROGRESS"` (avoiding pre-lock or already-ended runs):
  - Pass the run's `tree` (feature worktree if present, else checkout top) into `checkEscalateCap`. On missing/invalid setting → exit 17 (`effects: none`, zero writes, `--error-file` and `--stderr-file` untouched).
  - If `allowed` → emit `{ handoff: "manager", route: "manager-handoff", used, max, remaining, allowance, grants, ask, limitsFrom, message }` (where `message` carries concise self-contained hand-off instructions so workflow `.md` prose stays compact) and exit 8 (zero writes; lock, session dir, status log, and `--error-file`/`--stderr-file` preserved).
  - If `!allowed && ask` → emit `{ handoff: "owner", route: "ask-owner", used, max, remaining: 0, allowance, grants, ask: true, limitsFrom, question, grantCommand, message }` and exit 8 (zero writes; lock, session dir, status log, and `--error-file`/`--stderr-file` preserved).
  - If `!allowed && !ask` → proceed with normal Failure Path.

#### [MODIFY] `.bkit/core/workflows/bkit-{design,plan,build,debug,ship}.md`

- **Existence Check:** All five exist (read all five Failure Path sections).
- In Failure Path step 1 (keeping the single fenced `workflows fail` command per `workflow-shape.test.ts:827`, keeping `--point=<workflow>.escalate` out of fenced bash blocks per `counter-prose-audit.test.ts:253-257`, keeping wording compact and word-neutral within touched passages verified by `pnpm bkit:text:ceiling check` per `1180-word-neutral-instruction-budget` / Q3, and ensuring answer-routing prose does not trigger `ANSWER_BRANCH` without `LETTER_REPLY_CLAUSE` per `question-option-format.test.ts:252`), add:
  - **If** exit 8 **and** `handoff` = `manager` → **STOP** (lock and session stay open), report the failing step, error, and remaining unstick count to the manager; if the manager declines, re-run step 1 with `--escalate-declined`.
  - **If** exit 8 **and** `handoff` = `owner` → ask the owner `question` verbatim → record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow={workflow} --type=owner-pause --field=reason=escalate` → end turn → wait for the answer (no `→` between `record the wait` and `→ end turn`, satisfying `owner-wait-rows.test.ts:51`); on reply record `"{BKIT}" status row --file="{STATUS}" --workflow={workflow} --type=owner-answer --field=by=owner`, run `grantCommand` and hand to the manager on allow, or re-run step 1 with `--escalate-declined` on stop.
  - **If** exit 17 (`bkit.workflows.{workflow}.escalate` missing or invalid) → **STOP** and report the missing setting loudly.
- In `.bkit/core/workflows/bkit-ship.md:100-103` (which has no `Route:` list and ends step 1 with `**If** exit non-zero → log Lock removal failed with the printed lock to stderr, then continue`), place the explicit `exit 8` and `exit 17` stops **before** line 103 and narrow line 103 to `**Else if** exit non-zero → log Lock removal failed with the printed lock to stderr, then continue` so managed hand-offs and missing-setting stops never fall through into steps 2–5 (`dev` flush), while preserving `ship-invariants.test.ts:836-845`.
- Regenerate `.bkit/core/engine/render/__snapshots__/bkit-*.none.txt` (`pnpm vitest run .bkit/core/engine/render -u`) in Group 1 alongside the workflow edits, and update `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` (`REASONS` + `"bkit-plan.md"`) and `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` (`exit 8`, `--escalate-declined`, and `exit 17`).

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** Exists (checked `#### bkit-ship` at line 11443 and `## Clauses`).
- Add shared Failure Path hand-off clause(s) under `## Clauses` and update `#### bkit-ship` / `workflow-failure-held` entries per `instructions-store-clause-text-and-local-entries-need-hand-edits` (since `pnpm instructions:sync` never creates new standing lines or rewrites clause text), then run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` / `pnpm instructions:sync` so `instructions.test.ts` and `instructions-coverage.test.ts` pass at the Group 1 gate.

### Run Summary, Outcome Telemetry & Stats (`summary.ts`, `telemetry.ts`, `workflows.ts`, `analysis.ts`, `stats.ts`)

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** Exists (read lines 1–976).
- In `buildSummary`, extract `episodes = managerUnstickEpisodes(input.rows)`. When `episodes.length > 0`, emit `## Manager Unsticks` (after `## Decisions Taken Without You`) listing total episodes, total commit rows, and one table row per episode (`Episode | Step | Effort | Model | Commits | Files | Why`). Verdict stays driven by check/test outcomes.

#### [MODIFY] `.bkit/core/engine/ledgers/telemetry.ts` and `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** Both exist (read relevant ranges in both).
- Add `UnstickEpisodeStat` and `UnsticksBlock` (`{ episodes, rows, list }`) and optional `unsticks?: UnsticksBlock` to `OutcomePayload`.
- Validate `outcome.unsticks` in `validate()`: integer bounds, `episodes === list.length`, `rows === sum(list.commits)`, non-empty printable ASCII `1-128` chars on `episode`, `effortBefore`, `effortAfter`, `modelBefore`, `modelAfter`.
- In `workflowTelemetry()`, emit an `unsticks.episodes` row in the close markdown table when `cur.unsticks` is present.
- In `closeWorkflow` (`.bkit/core/engine/commands/workflow/workflows.ts:1524`), compute `unsticks` from `managerUnstickEpisodes(runRowsOf)`, sanitize/clamp `episode`, `effortBefore`, `effortAfter`, `modelBefore`, and `modelAfter` to printable ASCII `1-128` chars (mirroring `plainEntry` in `.bkit/core/engine/commands/workflow/run-facts.ts:789-803`) so an unusual `directed-fix` string never drops the `outcome` row (`telemetryWritten: false`), and attach it to `outcomeRow` when `episodes > 0` (preserving `outcome.unsticks` through `restateOutcome`; keep new `closeWorkflow` tests inside a block inheriting `workflows.test.ts:72`'s `HOME` stub per `close-reads-every-host-chat-under-home-isolate-home-in-tests`).

#### [MODIFY] `.bkit/core/engine/commands/analysis.ts` and `.bkit/core/engine/commands/stats.ts`

- **Existence Check:** Both exist (read in full).
- In `analysis.ts`, export `UnstickTransition`, `UnstickStats`, and `computeUnstickStats(outcomeRows)`, add `unsticks` to `RunFigures` (`computeRunFigures`), and include an unsticks summary line in `runFigureLines` when `episodes > 0`.
- In `stats.ts`, when `f.unsticks.episodes > 0`, render `### Manager unsticks` in `runFigureSections` with total episodes, runs, commit rows, and a table of `Effort before | Effort after | Model before | Model after | Episodes`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| Prompt-only unstick episode counting in the `#260` manager prompt journal (`#260` comment `7503155884`, § Unsticking a worker & § Known gaps in bkit) | `bkit counters escalate` + `bkit workflows fail` managed hand-off + `bkit.workflows.<workflow>.escalate` | RETAIN-WITH-REASON | Lives outside this repository in a GitHub issue comment on `#260`; retained temporarily until the post-landing `#260` prompt comment switches to `bkit counters escalate` (tracked in `docs/deferrals.jsonl` key `1188-manager-prompt-update-on-260`, kill date: immediately upon `#1188` landing). |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Recorded and updated `1188-engine-escalate-setting-and-handoff` during plan generation and review. |
| `docs/deferrals.jsonl` | Recorded `1188-manager-prompt-update-on-260`, `1188-fix-loop-tier-raising-1192`, `1188-guardrails-hard-deny-owner-answer-in-managed-run`, and `1188-harvest-run-row-unsticks-fields`. |
| `.bkit/instructions.md` | Updated in Task 5 with shared Failure Path hand-off clause(s) under `## Clauses` and `#### bkit-ship` / `workflow-failure-held` entries (`instructions-store-clause-text-and-local-entries-need-hand-edits`). |
| `.bkit/core/.bkit/workflows.md` | Document `bkit.workflows.<workflow>.escalate` (`ask`, `maxEscalate`, strict no-fallback runtime read), `bkit counters escalate`, `bkit counters grant --point=<workflow>.escalate` owner-only check, `workflows fail` managed hand-off (exit 8 / 17, `--escalate-declined`), and `owner-pause` `reason: escalate`. |
| `.bkit/core/.bkit/jsonl.md` | Document optional `unsticks` block on `kind: "outcome"` rows in § Per-Kind Fields. |
| `.bkit/core/.bkit/cli.md` and `.bkit/cli.md` | `.bkit/core/.bkit/cli.md` synced in Task 4 (`pnpm cli:sync`) for the Group 1 gate; `.bkit/cli.md` mirrored by `pnpm bkit:generate` in Task 9. |
| `docs/data-schema.md` | Add `outcome.unsticks` and frozen `workflow-started.limits["<workflow>.escalate"]` rows to § Checkout records. |
| `docs/observability.md` | Document `## Manager Unsticks` (summary), `### Manager unsticks` (`bkit stats`), `workflowTelemetry` unsticks row, and `workflows fail` hand-off exit codes. |
| `docs/capabilities.md` | Built against the working tree in Task 9 (`bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` after `pnpm bkit:generate`), then refreshed and verified against the committed tree (`pnpm bkit:graph:refresh && pnpm bkit:graph:check`) at Gate 4 (`bkit-generate-graph-refresh-reads-index-not-worktree`, `build-takeover-tests-leave-capability-graph-stale`). |
| `.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`, `.bkit/`, `docs/templates/`, render snapshots | Render snapshots regenerated in Task 5 (`pnpm vitest run .bkit/core/engine/render -u`) for the Group 1 gate; host mirrors, `package.json`, and `dist/` regenerated by `pnpm bkit:generate` in Task 9 (with post-commit `pnpm bkit:check:dist` at Gate 4). |

## Rollback Strategy

Code-only — `git revert` sufficient. Revert the feature squash commit on `dev` (restoring `package.json`, `dist/`, engine sources, workflow sources, mirrors, and docs). Historical `outcome` rows carrying optional `unsticks` and `workflow-started` rows carrying `limits["<workflow>.escalate"]` are additive JSON fields safely ignored by prior readers.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Escalation settings, preflight, episode counter, cap check, and Failure Path hand-off

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add strict `bkit.workflows.<workflow>.escalate` settings reader and install seeding
  - **READ:** `docs/architecture.md`: package boundaries and file placement
  - **READ:** `docs/technology.md`: TypeScript and ESM build conventions
  - **READ:** `docs/security.md`: input validation rules
  - **READ:** `docs/testing.md`: unit and integration naming and fixture conventions
  - **READ:** `.bkit/core/engine/commands/install/uninstall.ts`: confirm uninstall cleans newly seeded `bkit.workflows.plan` and `<workflow>.escalate` keys
  - **UPDATE:** `invalidAskSettings` in `.bkit/core/engine/shared/settings.ts`: add `ESCALATE_WORKFLOWS`, `EscalateWorkflow`, `EscalatePoint`, `EscalateSetting`, `SEEDED_ESCALATE_DEFAULTS`, strict `readEscalateSetting(root, workflow)` (no hidden fallback default; accepts `maxEscalate >= 0`), and `invalidEscalateSettings(workflows)`
  - **UPDATE:** `SEEDED_BKIT_DEFAULTS` in `.bkit/core/engine/install/modules/core.ts`: seed `escalate: { ask: true, maxEscalate: 2 }` under `design`, `plan`, `build`, `debug`, and `ship` in `package.json` while preserving existing consumer values
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: update the four existing exact `.toEqual` assertions (`1296-1302`, `1309, 1317-1318`, `1339-1341`, and `1643`) to include the newly seeded `escalate` blocks
  - **DONE WHEN:** `readEscalateSetting` reads valid `bkit.workflows.<workflow>.escalate` settings (including `maxEscalate: 0`), fails loudly with no default when missing or invalid, `seedBkitDefaults` seeds all five workflows without overwriting existing values, `bkit uninstall` cleanly handles the newly seeded keys, the four updated `core.integration.test.ts` assertions pass, and all four Task 1 tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/settings.test.ts` `readEscalateSetting returns ok with ask and maxEscalate when configured` fails on missing `readEscalateSetting` export returning configured `ask` and `maxEscalate`
    - `.bkit/core/engine/shared/settings.test.ts` `readEscalateSetting fails loudly with no fallback default when missing or invalid` fails on missing setting returning a fallback default instead of `{ ok: false }` naming `bkit.workflows`
    - `.bkit/core/engine/shared/settings.test.ts` `readEscalateSetting accepts maxEscalate 0 to disable episodes` fails on `maxEscalate: 0` being rejected as invalid
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `seeds bkit.workflows.<workflow>.escalate for all five workflows while preserving existing values` fails on install/upgrade not seeding `escalate` across `design`, `plan`, `build`, `debug`, and `ship` or uninstall failing to clean newly seeded keys

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add `detectInvalidEscalateSettings` preflight advisory and wire it into `runPreflight`
  - **READ:** `docs/security.md`: input validation rules
  - **READ:** `docs/testing.md`: unit test conventions
  - **UPDATE:** `detectInvalidAskSettings` in `.bkit/core/engine/checks/before/repo.ts`: add `detectInvalidEscalateSettings(cwd)` emitting advisory `bkit-escalate-settings-invalid` with inline fix instructions
  - **UPDATE:** `runPreflight` in `.bkit/core/engine/checks/before/index.ts`: invoke `detectInvalidEscalateSettings(cwd)` alongside `detectInvalidAskSettings(cwd)`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `detectInvalidEscalateSettings` flags invalid `bkit.workflows.<workflow>.escalate` configs with `bkit-escalate-settings-invalid`, `runPreflight` emits it on invalid configs, and both Task 2 tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/repo.test.ts` `detectInvalidEscalateSettings flags invalid escalate ask or maxEscalate values` fails on invalid `bkit.workflows.<workflow>.escalate` values producing no `bkit-escalate-settings-invalid` finding
    - `.bkit/core/engine/checks/before/index.test.ts` `runPreflight emits bkit-escalate-settings-invalid when escalate setting is invalid` fails on `runPreflight` not wiring `detectInvalidEscalateSettings` into preflight findings

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Add manager unstick episode extractor, `bkit counters escalate`, owner-only `counters grant`, and start-time limit freezing
  - **READ:** `docs/data-schema.md`: checkout `status.jsonl` record shapes
  - **READ:** `docs/security.md`: role-gated mutation and input validation rules
  - **READ:** `docs/testing.md`: unit test conventions
  - **UPDATE:** `DIRECTED_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts`: add `UnstickEpisode` and `managerUnstickEpisodes(rows, opts)` counting distinct non-empty `episode` ids of `directed-fix` rows with `by: "manager"`, excluding `by: "owner"`, aggregating `commits`, deduped `files` (tolerating both `string[]` and single `string` values), first `effortBefore`/`modelBefore`, and last `effortAfter`/`modelAfter`, and throwing in `strict: true` mode on missing/empty `episode`
  - **UPDATE:** `countersCommand` in `.bkit/core/engine/commands/workflow/counters.ts`: add `EXIT_MISSING_ESCALATE_SETTING = 5`, `frozenEscalateSetting`, `checkEscalateCap` (scoping active-run `directed-fix` and `allowance-granted` rows by `at >= started.at` matching `runStatusRows` for `merge=union` logs), `formatEscalateOwnerQuestion` (conforming to `question-option-format.test.ts`), and `counters escalate` (`--file`, `--workflow` → exit 0 allowed / exit 1 cap reached with `ask-owner` question + `grantCommand` or `fail` / exit 3 bad status or missing `episode` / exit 5 missing setting)
  - **UPDATE:** `grantLoopAllowance` in `.bkit/core/engine/commands/workflow/counters.ts`: extend `counters grant` for `--point=<workflow>.escalate` (keeping `askPoint` strict on `counters route` / `counters max` and declaring `EXIT_MISSING_ESCALATE_SETTING` in `grant.exitCodes`), bypassing the `build.` decision-file branch, always enforcing an owner `owner-answer` (`by === "owner"` or omitted, never `by === "manager"`) regardless of `limit.ask` strictly after an `owner-pause` (`reason === "escalate"`) AND strictly after any prior `allowance-granted` row for `<workflow>.escalate`, and adding `allowance > 0 ? allowance : 1`
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: in `start`, freeze valid `bkit.workflows.<workflow>.escalate` into `workflow-started.limits["<workflow>.escalate"]` when present in `package.json`, omitting it when absent
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `managerUnstickEpisodes`, `bkit counters escalate`, owner-only `bkit counters grant --point=<workflow>.escalate`, and `workflows start` limit freezing work end to end and all nine Task 3 tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/status.test.ts` `managerUnstickEpisodes groups multiple directed-fix commits by episode, ignores owner rows, and throws in strict mode on missing episode` fails on missing `managerUnstickEpisodes` collapsing same-episode commits, excluding `by: owner`, or throwing on missing `episode` under `strict: true`
    - `.bkit/core/engine/ledgers/status.test.ts` `managerUnstickEpisodes captures first effortBefore/modelBefore, last effortAfter/modelAfter, and string or array files across commits` fails on multi-commit episodes not preserving initial before-values, final after-values, and deduped string/array `files`
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate exits 0 while distinct manager episodes remain under maxEscalate` fails on unknown `escalate` verb or refusing an allowed episode
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate scopes episodes by active run, prefers frozen limits over later package.json edits, and exits 3 on missing episode` fails on earlier-run episodes leaking, frozen limits being ignored after a `package.json` edit, or missing `episode` not exiting 3
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate exits 1 at cap with ask-owner question and grantCommand when ask is true` fails on reaching the cap not exiting 1 or omitting `route: "ask-owner"`, formatted `question`, and `grantCommand`
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate exits 1 with route fail when ask is false or headless` fails on `ask: false` or headless runs not returning `route: "fail"`
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate exits 5 loudly when maxEscalate setting is missing from package.json` fails on missing setting falling back to a default instead of exiting 5 loudly
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters grant for escalate enforces owner-only escalate pause order on build and non-build workflows and raises maxEscalate 0 by 1` fails on `counters grant` rejecting `build.escalate` or non-build `<workflow>.escalate`, permitting `by: manager`, accepting a non-escalate pause or replayed answer, or failing to raise a `maxEscalate: 0` cap by 1
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent` fails on `workflows start` not freezing valid `escalate` settings into `workflow-started.limits["<workflow>.escalate"]` or synthesizing a default when absent

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Enforce managed-run Failure Path hand-off inside `bkit workflows fail` and sync CLI docs
  - **READ:** `docs/architecture.md`: outbox and command package boundaries
  - **READ:** `docs/security.md`: trust boundaries and input validation
  - **READ:** `docs/observability.md`: `[bkit-workflows]` stderr and stdout contracts
  - **READ:** `docs/testing.md`: unit and CLI integration test fixtures
  - **READ:** `guardManaged` in `.bkit/core/hooks/guardrails-context.js`: canonical manage `active` marker detection semantics
  - **UPDATE:** `outboxRoot` in `.bkit/core/engine/commands/lib.ts`: export `isManagedRun(cwd)` checking `<outboxRoot>/manage/*/active` with `lstatSync` matching `guardManaged` fail-closed semantics without throwing on unreadable entries
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: add `--escalate-declined`, `EXIT_ESCALATE_HANDOFF = 8`, `EXIT_MISSING_ESCALATE_SETTING = 17`, and all camelCase hand-off output keys (`handoff`, `route`, `used`, `max`, `remaining`, `allowance`, `grants`, `ask`, `limitsFrom`, `question`, `grantCommand`, `message`) on `workflowsCommand.verbs.fail`; immediately after flag validation (`workflow`, `fid`, `token`, `nextStep` at `workflows.ts:565`) and **before** `scrubFailureFiles`, `failState`, `probePr`, tracker writes, and `sessionRemoval`, in managed runs with an active `IN_PROGRESS` locked run (`lastRun(fold(readStatusEvents(status)), workflow)?.status === "IN_PROGRESS"`) and without `--escalate-declined`, pass the run's `tree` (feature worktree if present, else checkout top) to `checkEscalateCap`, exiting 17 on missing/invalid setting, exiting 8 with `handoff: "manager"` and concise self-contained `message` while episodes remain, exiting 8 with `handoff: "owner"` + `question` + `grantCommand` + `message` at cap when `ask` is true, and entering the normal Failure Path when cap is used up with `ask: false`, when `--escalate-declined` is passed, on pre-lock failures, or when unmanaged
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: run `pnpm cli:sync` so `cli-doc.test.ts` passes at the Group 1 gate
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `bkit workflows fail` enforces managed-run hand-off before `scrubFailureFiles` and every other Failure Path side effect while keeping unmanaged and pre-lock runs unchanged, `.bkit/core/.bkit/cli.md` is synced (`cli-doc.test.ts` passes), and all five Task 4 tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged` fails on managed `workflows fail` tearing down the run instead of exiting 8 with `handoff: "manager"`, or altering unmanaged or pre-lock failure behavior
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail stops with handoff owner and question at cap when ask is true` fails on cap-reached managed `workflows fail` not exiting 8 with `handoff: "owner"`, `question`, and `grantCommand`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail enters Failure Path when manager declined or cap used up with ask false` fails on `--escalate-declined` or `ask: false` at cap being blocked from normal Failure Path
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail exits 17 loudly in managed run when escalate setting is missing` fails on managed run with missing setting silently defaulting or failing without exit 17
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation` fails on real CLI invocation removing the lock, deleting the session dir, appending `workflow-failed`, or mutating `--error-file`/`--stderr-file` bytes on exit 8 or exit 17

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Wire Failure Path exit 8 and exit 17 hand-off routes into all five workflow sources, update `.bkit/instructions.md`, render snapshots, and audit tests
  - **READ:** `.bkit/authoring.md`: workflow authoring rules
  - **READ:** `.bkit/core/.bkit/workflows.md`: Failure Path and owner-pause contracts
  - **READ:** `docs/security.md`: § Word ceiling update
  - **READ:** `docs/testing.md`: shape-guard rules
  - **READ:** `.bkit/instructions.md`: `## Clauses`, `#### bkit-ship`, and `workflow-failure-held` entries (`instructions-store-clause-text-and-local-entries-need-hand-edits`)
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: add compact Failure Path step 1 `exit 8` (`handoff: manager` → stop and hand to manager / `--escalate-declined` on decline; `handoff: owner` → ask `question` verbatim before `→ record the wait with "{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate → end turn → wait for the answer`, then `owner-answer --field=by=owner`, run `grantCommand` or re-run with `--escalate-declined`) and `exit 17` loud-stop route while keeping one fenced `workflows fail` command, keeping `--point=design.escalate` out of fenced bash blocks, and keeping edits word-neutral within touched passages
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: add the same compact Failure Path `exit 8` and `exit 17` hand-off routes (with `--workflow=plan`) while keeping one fenced `workflows fail` command and word-neutral touched passages
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: add the same compact Failure Path `exit 8` and `exit 17` hand-off routes (with `--workflow=build`) while keeping one fenced `workflows fail` command and word-neutral touched passages
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: add the same compact Failure Path `exit 8` and `exit 17` hand-off routes (with `--workflow=debug`) while keeping one fenced `workflows fail` command and word-neutral touched passages
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: add the same compact Failure Path `exit 8` and `exit 17` hand-off routes (with `--workflow=ship`) ordered **before** line 103 and narrow line 103 to `**Else if** exit non-zero → log Lock removal failed with the printed lock to stderr, then continue` while preserving `ship-invariants.test.ts:836-845` and keeping one fenced `workflows fail` command and word-neutral touched passages
  - **UPDATE:** `.bkit/instructions.md`: add shared Failure Path hand-off clause(s) under `## Clauses` and update `#### bkit-ship` / `workflow-failure-held` entries, then run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: regenerate all five workflow render snapshots via `pnpm vitest run .bkit/core/engine/render -u` so `render/trackers.test.ts` passes at the Group 1 gate
  - **UPDATE:** `REASONS` in `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: include `"escalate"` in `REASONS` and `"bkit-plan.md"` in expected wait-carrying workflows
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: in the `Failure Path` suite, assert every phase workflow handles `workflows fail` exit 8 hand-off, `--escalate-declined`, and exit 17 loud stop
  - **DEPENDS ON:** 4
  - **DONE WHEN:** all five workflow sources carry consistent Failure Path hand-off routes (including `bkit-ship.md` ordering before line 103), `.bkit/instructions.md` and render snapshots are updated, `pnpm bkit:text:ceiling check` passes (or stops for owner decision with measured deltas per `1180-word-neutral-instruction-budget` / Q3), `instructions.test.ts`, `instructions-coverage.test.ts`, `question-option-format.test.ts`, `counter-prose-audit.test.ts`, `ship-invariants.test.ts`, `render/trackers.test.ts`, and both Task 5 tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every phase workflow Failure Path routes workflows fail exit 8 handoff, --escalate-declined, and exit 17` fails on any of the five phase workflow Failure Path sections missing exit 8 hand-off, `--escalate-declined`, or exit 17 loud-stop routing
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `recognizes escalate owner-pause reason across all five phase workflows` fails on `reason=escalate`, intervening arrows before `→ end turn`, or `bkit-plan.md` owner wait failing `owner-wait-rows.test.ts`

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Run summary, outcome telemetry, `bkit stats`, docs, and generated mirrors

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Render `## Manager Unsticks` in `bkit workflows summary`
  - **READ:** `docs/observability.md`: run summary signals
  - **READ:** `docs/testing.md`: unit test conventions
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: call `managerUnstickEpisodes(input.rows)` and emit `## Manager Unsticks` (episode count, commit row count, and per-episode table with step, effort before → after, model before → after, commits, files, and why) when episodes > 0, leaving verdict unaffected when checks passed
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `bkit workflows summary` reports distinct manager unstick episodes with effort/model before and after, files, and why while excluding `by: owner` rows and omitting the section when zero episodes exist, and both Task 6 tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `renders Manager Unsticks section with episode count, effort/model before and after, files, and why, and omits it when none exist` fails on `buildSummary` omitting `## Manager Unsticks` or its effort/model/files/why details when episodes exist, or printing it when none exist
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `groups multi-commit episodes once and excludes owner-directed fixes from Manager Unsticks` fails on multi-commit episodes being double-counted or `by: owner` rows appearing in `## Manager Unsticks`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Add `outcome.unsticks` schema/validation and persist it in `bkit workflows close`
  - **READ:** `.bkit/core/.bkit/jsonl.md`: outcome row field and totals-match-parts rules
  - **READ:** `docs/data-schema.md`: checkout telemetry record shapes
  - **READ:** `docs/observability.md`: `[bkit-telemetry]` close report format
  - **READ:** `docs/testing.md`: unit test conventions
  - **UPDATE:** `OutcomePayload` in `.bkit/core/engine/ledgers/telemetry.ts`: add `UnstickEpisodeStat`, `UnsticksBlock`, and optional `unsticks?: UnsticksBlock` on `OutcomePayload`
  - **UPDATE:** `workflowTelemetry` in `.bkit/core/engine/ledgers/telemetry.ts`: validate `outcome.unsticks` totals and bounded strings in `validate()` and emit an `unsticks.episodes` row in `workflowTelemetry()` when present
  - **UPDATE:** `closeWorkflow` in `.bkit/core/engine/commands/workflow/workflows.ts`: build `unsticks` from `managerUnstickEpisodes(runRowsOf)`, sanitize/clamp `episode`, `effortBefore`, `effortAfter`, `modelBefore`, and `modelAfter` mirroring `plainEntry` (`run-facts.ts:789-803`) so non-ASCII or >128-char fields never drop `outcome`, attach `unsticks` to `outcomeRow` when episodes > 0 (omit when 0), and place new `closeWorkflow` tests inside a block inheriting `workflows.test.ts:72`'s `HOME` stub (`close-reads-every-host-chat-under-home-isolate-home-in-tests`)
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `telemetry.ts` validates `outcome.unsticks`, `workflowTelemetry` prints the count when present, `closeWorkflow` writes sanitized `outcome.unsticks` for runs with manager unsticks, omits it otherwise, preserves it across `restateOutcome`, and all three Task 7 tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validates outcome.unsticks totals and rejects mismatched episode or commit row counts` fails on `validate()` accepting mismatched `episodes`/`rows` totals or rejecting a valid `outcome.unsticks` block
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `workflowTelemetry includes manager unstick count when outcome carries unsticks` fails on `workflowTelemetry` omitting the `unsticks.episodes` line
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome` fails on `closeWorkflow` omitting `outcome.unsticks`, failing validation on long/non-ASCII fields, counting owner fixes, emitting an empty block when zero episodes exist, or losing `unsticks` during `restateOutcome`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Aggregate and render manager unstick episodes and before/after transitions in `bkit stats`
  - **READ:** `docs/observability.md`: `[bkit-stats]` report conventions
  - **READ:** `docs/testing.md`: unit test conventions
  - **UPDATE:** `computeRunFigures` in `.bkit/core/engine/commands/analysis.ts`: add `UnstickTransition`, `UnstickStats`, and `computeUnstickStats(outcomeRows)` to `RunFigures`, `computeRunFigures`, and `runFigureLines` aggregating runs, distinct episodes, commit rows, and before/after effort+model transitions per `RowSource` (`workflow` vs `utility`)
  - **UPDATE:** `runFigureSections` in `.bkit/core/engine/commands/stats.ts`: render `### Manager unsticks` with summary counts and before/after effort and model table when `f.unsticks.episodes > 0`
  - **DEPENDS ON:** 7
  - **DONE WHEN:** `computeUnstickStats` and `renderStatsMarkdown` accurately count episodes and effort/model transitions while separating `workflow` and `utility` rows and omitting empty sections, and all three Task 8 tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computeUnstickStats aggregates episodes, runs, rows, and effort/model transitions` fails on missing `unsticks` aggregation or wrong transition counts
    - `.bkit/core/engine/commands/analysis.test.ts` `computeUnstickStats ignores outcomes without unsticks and keeps workflow and utility apart` fails on outcomes without `unsticks` crashing or mixing `workflow` and `utility` sources
    - `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown renders Manager unsticks table with effort and model before and after and omits it when zero episodes recorded` fails on `renderStatsMarkdown` omitting `### Manager unsticks` or effort/model before and after columns when episodes exist, or printing an empty section when zero episodes exist

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Update canonical docs and regenerate `package.json`, `dist/`, mirrors, and capability register
  - **READ:** `.bkit/authoring.md`: docs authoring rules
  - **READ:** `.bkit/core/.bkit/prompts.md`: verify § Orchestrators **Raising a stuck workflow orchestrator** table remains canonical and unchanged
  - **READ:** `docs/architecture.md`: mirror and dist rules
  - **READ:** `docs/testing.md`: static and drift gate commands
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document `bkit.workflows.<workflow>.escalate`, `bkit counters escalate`, owner-only `counters grant`, `workflows fail` exit 8/17 hand-off and `--escalate-declined`, and `owner-pause` `reason: escalate`
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: document optional `outcome.unsticks` block in § Per-Kind Fields
  - **UPDATE:** `docs/data-schema.md`: document `outcome.unsticks` and frozen `workflow-started.limits["<workflow>.escalate"]`
  - **UPDATE:** `docs/observability.md`: document `## Manager Unsticks`, `### Manager unsticks`, `workflowTelemetry` unsticks row, and `workflows fail` hand-off exit codes
  - **UPDATE:** `package.json`: seed `bkit.workflows.<workflow>.escalate` via `pnpm bkit:generate` and regenerate `dist/`, `.bkit/cli.md`, and host mirrors (`.bkit/core/.bkit/cli.md` and render snapshots were already synced in Tasks 4–5)
  - **UPDATE:** `docs/capabilities.md`: after `pnpm bkit:generate` in this unstaged subagent step, run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` so working-tree `docs/capabilities.md` and `DETAILS.md` stay current before `bkit steps finish` commits them (`bkit-generate-graph-refresh-reads-index-not-worktree`); post-commit `pnpm bkit:graph:refresh && pnpm bkit:graph:check` (`build-takeover-tests-leave-capability-graph-stale`) and `pnpm bkit:check:dist` run against the committed tree at Gate 4
  - **DEPENDS ON:** 5, 6, 8
  - **DONE WHEN:** all canonical docs are updated, `pnpm bkit:generate` plus `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` complete cleanly, and `pnpm bkit:gate:static` and `pnpm bkit check` exit 0
  - **TEST FIRST:** n/a — documentation updates and generated artifacts (`pnpm bkit:generate` and working-tree graph build/register), verified by `pnpm bkit:gate:static` and `pnpm bkit check` (plus post-commit `pnpm bkit:graph:refresh`, `pnpm bkit:graph:check`, and `pnpm bkit:check:dist` at Gate 4)

<!-- bkit:task 9 end -->

<!-- bkit:group 2 end -->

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

- [ ] **Full Local Gate Suite & Committed-Tree Checks:** `pnpm bkit:gate:static-unit-integration`, `pnpm bkit check`, `pnpm bkit:text:ceiling check`, and — run on the staged/committed tree per `bkit-generate-graph-refresh-reads-index-not-worktree` and `build-takeover-tests-leave-capability-graph-stale` — `pnpm bkit:graph:refresh && pnpm bkit:graph:check` and `pnpm bkit:check:dist` pass.
- [ ] **Test Synchronization:** `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/instructions.md`, `.bkit/core/.bkit/cli.md`, and render snapshots under `.bkit/core/engine/render/__snapshots__/` updated alongside workflow and CLI changes inside Group 1.
- [ ] **Build Configuration:** `tsconfig.json` excludes `*.test.ts` / `*.integration.test.ts`; `tsconfig.test.json` type-checks all test files without emit (`pnpm typecheck`).
- [ ] **Unit (`settings.test.ts`, `repo.test.ts`, `checks/before/index.test.ts`, `ledgers/status.test.ts`, `counters.test.ts`, `workflows.test.ts`, `summary.test.ts`, `telemetry.test.ts`, `analysis.test.ts`, `stats.test.ts`, `workflow-shape.test.ts`, `owner-wait-rows.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `agent-text-ceiling.test.ts`, `cli-doc.test.ts`, `render/trackers.test.ts`, `question-option-format.test.ts`, `counter-prose-audit.test.ts`, `ship-invariants.test.ts`):** `pnpm test:coverage:unit` passes with branch coverage floor met.
- [ ] **Integration (`core.integration.test.ts`, `workflows.integration.test.ts`):** `pnpm test:integration` passes against fresh temporary checkouts exercising real CLI invocations.
- [ ] **Shell & Script Checks:** `pnpm bkit:test:bats`, `pnpm bkit:test:awake`, and `pnpm test:harvest` (confirming `scripts/harvest/fixtures/five-hosts-stats.md` stays green when zero `unsticks` are recorded) pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1 (Dogfood fresh scratch consumer):** Run `pnpm build`, then `node dist/cli.js install --claude` in a fresh scratch git repo, and confirm `package.json` seeds `bkit.workflows.<workflow>.escalate: { "ask": true, "maxEscalate": 2 }` for all five workflows (`design`, `plan`, `build`, `debug`, `ship`).
- [ ] **Step 2 (Managed Failure Path hand-off & cap enforcement):** Create `<git-common-dir>/bkit-outbox/manage/test-parent/active` in the scratch consumer, start a workflow run, run `node dist/cli.js workflows fail --workflow=build --fid=... --token=...` and verify exit 8 (`handoff: manager`) preserves the lock, session dir, and `status.jsonl`; append `maxEscalate` distinct manager `directed-fix` episodes and verify `counters escalate` exits 1 (`route: ask-owner`, printed `question` + `grantCommand`); verify `counters grant --point=build.escalate` refuses `by=manager` and grants on `by=owner`.
- [ ] **Step 3 (Summary & Stats):** Run `node dist/cli.js workflows summary`, `node dist/cli.js workflows close`, and `node dist/cli.js stats` in the scratch consumer and inspect `## Manager Unsticks` and `### Manager unsticks` for exact episode counts and effort/model before and after.
- [ ] **Step 4 (Post-landing `#260` follow-up):** Post the updated `/bkit-manage` prompt comment on `#260` replacing prompt-journal unstick counting with `bkit counters escalate` and removing the `#1188` entry from § Known gaps in bkit.
