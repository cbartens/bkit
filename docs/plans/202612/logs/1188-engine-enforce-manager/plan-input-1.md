## Session Prompt — this run's, newer than everything below

/bkit-plan #1188 publish=false

Guidance from coordinator:
- Aim for 1–2 task groups to limit build test-queue waits.
- Settled context: issue 1193 (`1193-directed-status-rows`, landed at `b49b9400d`) settled the `directed-fix` status row type (`DIRECTED_ROW_TYPES` / `directedRowProblems` in `.bkit/core/engine/ledgers/status.ts`) and field names (`by`, `via`, `words`, `episode`, `effortBefore`, `effortAfter`, `modelBefore`, `modelAfter`, `redTest`). All owner decisions in #1188 § Decisions already made apply (`maxEscalate` setting under `bkit.workflows.<workflow>`, counts distinct `episode` of `directed-fix` with `by: manager` per workflow run, hands to manager at Failure Path while episodes remain, effort ladder `high` → `xhigh` → owner with no model switch, one shared raise table with issue 1192).
- Scope & exclusions: Engine `maxEscalate` setting, cap check command, Failure Path hand-off in managed runs, `bkit stats`/run summary episode counts, docs/mirrors. Excluded: issue 260 manager prompt update (lives in issue comment; note as follow-up on landing) and issue 1192 internal fix-loop tier raising.
- Removes: Prompt-only unstick episode counting in manager journal superseded by engine-enforced `maxEscalate` check.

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
