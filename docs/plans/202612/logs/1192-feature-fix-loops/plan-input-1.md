## Session Prompt — this run's, newer than everything below

/bkit-plan #1192 publish=false

## Issue description — oldest

### Problem

Every fix loop gets at most 2 fix rounds (`maxAttempts` 2 in `package.json` `bkit.workflows`). Round 2 runs at the same model and effort as round 1, even when the engine can already tell that round 1 did not help.

The engine has two signals for that:

- **Trend** (`loopTrend` in `.bkit/core/engine/commands/workflow/counters.ts`). It compares the problem count at the loop's first check with the latest one. `worse`: the count went up. `closing`: it went down and the fix changed code. `stuck`: anything else, including the same count. The run goes check, fix, check, fix, check, so the first trend exists right after the second check, just before fix round 2.
- **Repeat tests** (`repeatStrategy` in `.bkit/core/engine/ledgers/status.ts`). These are the tests that failed in an earlier round of the same loop and are failing again.

Today neither signal changes which model or effort runs the next round:

<!-- prettier-ignore -->
| Loop | Each round is checked by | Each round is fixed by | Trend read today? |
| --- | --- | --- | --- |
| `build.verify` (per group) | `bkit-build-plan-verify`, Opus high | `bkit-build-plan-gaps-remediate`, Sonnet medium | No. Verify records its count (`Failures`), and `counters progress --check=build-plan-verify --group` can work out the trend, but `bkit-build.md` Steps 8 and 9 never call it. Only `Repeat tests` reaches the fix agent. |
| `build.holistic` (whole build) | `bkit-build-plan-verify`, Opus high | `bkit-build-plan-gaps-remediate`, Sonnet medium | No, same as above (Step 10). |
| `build.tests` | the test run | `bkit-debug-failure-diagnose`, Opus high, then `bkit-debug-failure-remediate`, Sonnet medium | Yes, only to pause: `stuck` or `worse` sends the run to a Decision Pause (Step 12). |
| `debug.fix` | the test or CI rerun | `bkit-debug-failure-diagnose`, Opus high, then `bkit-debug-failure-remediate`, Sonnet medium | Yes, only to decide whether to ask the owner (§ Loop Question). |
| `build.challenge` | `bkit-build-challenge-1` / `-2`, Opus xhigh | a new group through `bkit-build-plan-tests` and `bkit-build-plan-tasks`, Sonnet medium | Yes, only to pause. `challenge merge` works out the trend from in-goal finding counts. |

Build #1177 used both `build.holistic` rounds at the same tier and needed the owner to step in (#260 comment 7469873786).

The AWX paper ([arXiv 2611.37962](https://arxiv.org/abs/2611.37962), Expedia) tests the same pattern. Cheap models answer first. An answer is accepted when a check passes, for code when the tests pass. Only the items that fail the check go to a stronger model. Across nine benchmarks it roughly matched or slightly beat the best single model at a median 34% of that model's cost. On HumanEval it scored 96.34 against GPT-5.5's 95.73 at about half the cost per item.

### Outcome

All five loops work out their trend before every fix round after the first. When the trend is `stuck` or `worse`, or repeat tests are failing, the next fix round runs the step in the table below at its raised tier. `build.challenge` works out and records its trend but is not raised. A `closing` loop and a first round keep the normal tier. The number of rounds does not change. Only how a round that follows an unhelpful one is spent changes.

<!-- prettier-ignore -->
| Loop | Step raised | Normal tier | Raised tier |
| --- | --- | --- | --- |
| `build.verify` | `bkit-build-plan-gaps-remediate` | Sonnet medium | Opus medium |
| `build.holistic` | `bkit-build-plan-gaps-remediate` | Sonnet medium | Opus medium |
| `build.tests` | `bkit-debug-failure-diagnose` | Opus high | Opus xhigh |
| `debug.fix` | `bkit-debug-failure-diagnose` | Opus high | Opus xhigh |
| `build.challenge` | `bkit-build-plan-tests` and `bkit-build-plan-tasks` for the fix group | Sonnet medium | Not raised (owner, 2026-12-08) |

### Success criteria

- Before every fix round after the first, each of the five loops works out its trend through the engine (`counters progress`, or `challenge merge` for the challenge), and records it on the fix step's status row.
- When the trend is `stuck` or `worse`, or repeat tests are failing, the step named in the Outcome table runs at its raised tier. Otherwise it runs at its normal tier. An `unknown` trend counts as normal unless repeat tests are failing.
- Each agent's normal and raised tier are settings next to the existing per-agent model picks, with no default hidden in code. A missing setting fails loudly.
- The fix step's status row records the trend and the tier it ran on, so `bkit stats` can compare pass rate and cost of raised rounds against normal ones.
- The subagent raise in § Raising on each host is written into `.bkit/core/.bkit/prompts.md` next to the per-agent pins (§ Models and § Effort tiers), and each host's raised pins come from it. No host gets a raised pick of its own.
- A test for each raised loop shows a `stuck` round dispatching the raised tier and a `closing` round dispatching the normal tier. A test for `build.challenge` shows its trend recorded and its tier unchanged.
- Before it becomes the default, real runs show its effect: fix-loop pass rate and cost per run, with and without.

### Constraints and non-goals

- **Limits unchanged.** No extra round. `maxAttempts`, `ask` and the owner routes stay as they are, except for the `build.tests` pause (§ Decisions already made).
- **Raise the fixer, never the checker.** A stronger `plan-verify` or challenge reviewer finds more on round 2, which moves the loop away from converging.
- **Host parity.** Every host raises the same steps the same way, per § Raising on each host.
- **Model switches are cheap here.** Each subagent call starts a fresh conversation, so switching its model throws away no cache. This differs from the manager's long-running worker in #1188.
- **Out of scope:** `debug.soak` (already Opus xhigh), `ship.merge` (no agent; a red CI run goes to `/bkit-debug`) and `design.grill` (questions to the owner, not fixes).
- **No voting between several cheap agents.** In the paper, several cheap models answer the same item and the gate checks whether they agree. That needs one right answer to agree on, which a multi-file fix does not have.
- **No swarm layer or strategy search.** The paper's shared signal store and its automatic tuning of strategy settings are out of scope. The paper itself reports at most about 1.2 points from the tuning.
- **Not the manager's unstick.** #1188 covers a stuck worker in a managed run, after a loop's rounds are used up. This issue acts earlier, inside the loop, and needs no manager.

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

- The five loops and the raised steps in the Outcome table come from the owner (2026-12-08, comment on this issue).
- This issue holds both triggers, the trend and repeat tests, instead of a separate issue for the trend (owner, 2026-12-08).
- The following answers are from the owner, 2026-12-08:
  - `build.challenge` keeps the normal tier, because a `stuck` challenge trend often means the reviewers keep finding new things, not that the fixes failed (#883).
  - `build.tests`: with `ask` false, a `stuck` or `worse` trend raises and continues. With `ask` true, it pauses, and "try again at the raised tier" is the recommended option.
  - `gaps-remediate` is raised to Opus at medium. Moving from Sonnet to Opus is the bigger step, and build work runs at medium (#977).
  - An `unknown` trend keeps the normal tier, unless repeat tests are failing.
  - `bkit-debug-failure-remediate` is not raised. It applies the diagnosis as written, so the thinking sits in diagnose.
  - Once a loop is raised, rounds the owner grants after the limit stay raised.
  - The raise keys on the trend and repeat tests only, not on #907's strategy labels.
  - #907 stays a separate issue and lands first. This issue is blocked by it.
- One raise rule for every host: a raised step reuses the pins of an existing agent at the raised tier (§ Raising on each host). The same table sits in #1188 (owner asked for one table for both, 2026-12-08).

### Open questions

- **How a workflow reaches the raised pins:** a raised twin agent file per raised agent (for example `bkit-build-plan-gaps-remediate-raised`, rendered for every host with the pins in § Raising on each host), or a per-call model and effort override? Recommended: the twin file. Claude and Antigravity are known to take per-call settings. Codex, Cursor and OpenCode are not checked, and a twin file works the same on every host.

### Paper caveats

- Every benchmark is a single-answer task (multiple choice, one number, one function, one image). The paper tests no repository-level or multi-file coding. Its fit to bkit's fix loops is an analogy, not evidence, which is why the success criteria ask for a measurement.
- No public code link was found. Production results rest on withheld data. All runs are single runs at temperature 0. Several margins are ties.
- On LiveCodeBench it scored higher than the best single model (90.37 against 86.68) but cost more per item.
- The arXiv number suggests a November submission. The page says 7 September 2026. The mismatch is unexplained.

### References

- [arXiv 2611.37962](https://arxiv.org/abs/2611.37962) — Redefining the Pareto Frontier with AWX, a Swarm-Native Agent Orchestration with Cost-Aware Multi-Tier Intelligence
- [#1188 — Engine: enforce the manager's unstick cap (maxEscalate)](https://github.com/cbartens/bkit/issues/1188)
- [#1097 — Feature: Evaluate engineering practices for adoption](https://github.com/cbartens/bkit/issues/1097) (the paper review comment)
- [#883 — Validate findings and make review converge](https://github.com/cbartens/bkit/issues/883)
- [#965 — Build fix loop: one engine-decided rule for resume, skip and re-test](https://github.com/cbartens/bkit/issues/965)
- [#907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels](https://github.com/cbartens/bkit/issues/907)
- [#977 — Effort by role: high to design, xhigh to review, medium to build](https://github.com/cbartens/bkit/issues/977)
- [#1177 — Build challenge: judge each finding against the plan's goal](https://github.com/cbartens/bkit/issues/1177)
- `.bkit/core/engine/commands/workflow/counters.ts` (`loopTrend`, `loopProgress`), `.bkit/core/engine/commands/workflow/challenge.ts` (challenge trend), `.bkit/core/engine/ledgers/status.ts` (`repeatStrategy`)
- `.bkit/core/workflows/bkit-build.md` Steps 8 to 14, `.bkit/core/workflows/bkit-debug.md` § Loop Question and Steps 6 and 7
- `.bkit/core/.bkit/providers.md` § Per-subagent model assignment and § Subagent invocation, `.bkit/core/.bkit/prompts.md` § Model Overrides, § Effort tiers and § Orchestrators

###### bkit:blocked-by start
- #907
###### bkit:blocked-by end

## Issue comment — posted 2026-12-08T00:51:54.000Z

**Owner decision, 2026-12-08: scope widened to five loops**

The owner asked for every loop below to have its trend worked out, and for the model or effort to go up when the trend is `stuck` or `worse`. He chose to widen this issue rather than open a new one, because it is the same mechanism.

His table:

<!-- prettier-ignore -->
| Loop | Each round is checked by | Each round is fixed by | Trend read today? | Raise round 2 on stuck or worse? |
| --- | --- | --- | --- | --- |
| `build.verify` (per group) | `plan-verify`, Opus high | `gaps-remediate`, Sonnet medium | No. The count is recorded (`Failures`), but nothing reads it as a trend | Yes. Fixer: Sonnet → Opus |
| `build.holistic` (whole build) | `plan-verify`, Opus high | `gaps-remediate`, Sonnet medium | No, same as above | Yes. This is where #1177 got stuck |
| `build.tests` | test run | `diagnose`, Opus high, then `remediate`, Sonnet medium | Yes, but only to pause | Yes. Diagnose: high → xhigh |
| `debug.fix` | test or CI rerun | `diagnose`, Opus high, then `remediate`, Sonnet medium | Yes, to decide whether to ask the owner | Yes. Diagnose: high → xhigh |
| `build.challenge` | `challenge-1`/`-2`, Opus xhigh | a new group via `plan-tests` + `plan-tasks`, Sonnet medium | Yes, to pause | Maybe |

What changed in the description:

- **Title** changed from "Feature: Build fix retries move to a stronger model on repeat failures" to "Feature: Fix loops raise model or effort when a round does not help".
- **Trigger.** The trend (`stuck` or `worse`) is now the main trigger. Failing repeat tests stay as a second trigger.
- **Scope.** All five loops above instead of build's fix agent only. `debug.soak`, `ship.merge` and `design.grill` are out of scope, with the reason for each.
- **Rule added:** raise the fixer, never the checker.
- **New open questions:** the challenge "maybe", the `build.tests` pause, the `unknown` trend, and whether granted rounds stay raised.
- **Size** changed from M to L on the board.

The paper material (results and caveats) is unchanged.

## Issue comment — posted 2026-12-08T01:29:37.000Z

Body updated with the owner's answers (2026-12-08) and a host table. Label moved from `next:design` to `next:plan`.

**Answers recorded** (§ Decisions already made):

- `build.challenge` is not raised, but still works out and records its trend.
- `build.tests`: with `ask` false, raise and continue. With `ask` true, pause, and "try again at the raised tier" is the recommended option.
- `gaps-remediate` is raised to Opus at medium.
- An `unknown` trend stays normal unless repeat tests are failing.
- `bkit-debug-failure-remediate` is not raised.
- Rounds the owner grants after the limit stay raised.
- The raise keys on trend and repeat tests only.
- [#907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels](https://github.com/cbartens/bkit/issues/907) stays separate and lands first. This issue is now blocked by it.

**New § Raising on each host.** This section is the same in this issue and [#1188 — Engine: enforce the manager's unstick cap (maxEscalate)](https://github.com/cbartens/bkit/issues/1188), so the two cannot pick different escalations later.

- The rule: a raise never picks a new model for a host. It reuses the pins of an agent that already runs at the raised tier. The raised `gaps-remediate` takes `bkit-plan-scope-check`'s pins. The raised `diagnose` takes `bkit-debug-failure-soak`'s pins.
- The pins come from the rendered agent files for all five hosts.
- The first of the two issues to land moves the table into `.bkit/core/.bkit/providers.md` § Raising model and effort.

**One open question left:** how a workflow reaches the raised pins. Recommended: a raised twin agent file per raised agent, because per-call model and effort settings are confirmed only on Claude and Antigravity.

## Issue comment — posted 2026-12-08T02:18:56.000Z

Home for the raise table changed from `providers.md` to `prompts.md` (owner, 2026-12-08).

- The manager's half, raising a stuck workflow chat, is already in `.bkit/core/.bkit/prompts.md` § Orchestrators (slash commands), **Raising a stuck workflow orchestrator** (commit 04ffce565 on `dev`, not pushed).
- This issue's half, the raised subagent pins, goes into `prompts.md` next to § Models and § Effort tiers in the change that builds it. It stays out of the docs until then, because the raised agents do not exist yet.
- The success criterion and § Raising on each host now say this. The same section in [#1188 — Engine: enforce the manager's unstick cap (maxEscalate)](https://github.com/cbartens/bkit/issues/1188) matches.

## Issue comment — posted 2026-12-08T02:35:16.000Z

Field names settled in [#1193 — Status rows: one set of types for owner and manager directions](https://github.com/cbartens/bkit/issues/1193) (owner, 2026-12-08). For this issue's fix-step rows:

- **`trend`:** `closing` \| `stuck` \| `worse` \| `unknown`. The engine-internal names `loopTrend` and `roundTrend` stay inside the code; the row field is `trend`.
- **`tier`:** `normal` \| `raised`.
- **`model` and `effort`:** what the round actually ran on, written as the host names them.

No new row type: these go on the existing `step-done` row. #1188 uses `effortBefore`, `effortAfter`, `modelBefore` and `modelAfter` for a chat raise, so `bkit stats` can compare the two without renaming anything. #1193 is the reference for any later status row field.

## Issue comment — posted 2026-12-08T22:54:25.000Z

## Proposal: the re-check after a fix round runs cheaper when the loop is closing

This issue raises the **fix** helper's model or effort when a round does not help. This comment proposes the other half of the same loop: lower the **check** helper's setting when a round clearly did help. Both would be decided from the same trend signal (`loopTrend`). This is a proposal for the owner to decide; nothing is built.

### Why

From the 11 builds of 2–9 Dec 2026, with cost figures from [#1108 — Subscription values](https://github.com/cbartens/bkit/issues/1108#issuecomment-7533651520):

- `bkit-build-plan-verify` is pinned to Opus at high effort. The 163 verify runs I could price cost about $256 at list price, roughly 12% of the week, or about $1.57 a run.
- Of the 173 verify reports, 78 were first checks: 36 plan groups, 31 fix groups added after a challenge round, and 11 first whole-build checks. The other 95 (55%) were re-checks after a fix round. At the week's average, that is about $150 a week of verify time that a cheaper re-check setting would apply to.

### What I propose

<!-- prettier-ignore -->
| Loop state before the re-check | Re-check runs at |
| --- | --- |
| First check of a group or of the whole build | Opus, high (as today) |
| Trend `closing` (fewer problems, and the fix changed code) | Cheaper setting (see the trial) |
| Trend `stuck` or `worse` | Opus, high |
| Last round allowed before a Decision Pause | Opus, high |

So a re-check drops to the cheaper setting only when the last round helped, and the full check comes back whenever the loop is in trouble or about to stop.

### Trial before any pin changes

Verify is the quality gate, so this needs evidence first:

1. On a few builds, run each `closing` re-check twice: once at Opus high and once at the candidate setting. The candidates are Opus at medium, or Sonnet at high (about half Opus's list price per token).
2. Compare the verdicts (`PASS` / `CONCERNS` / `FAIL`) and the gap lists.
3. Adopt the cheaper setting only if it misses no gap the Opus run found.

### Order with the new bug

[#1197 — Most task groups fail first verify; half only on docs or missed checks](https://github.com/cbartens/bkit/issues/1197) found that about half of the failed first verifies failed only on gaps a script could catch. Fixing that first would remove many of these re-checks altogether, so this trial would then be measured on a smaller, harder set. My recommendation: do #1197 first, then run this trial.

## Issue comment — posted 2026-12-09T00:22:44.000Z

9 December dependency check. The native blocker now matches the issue’s existing requirement for [#907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels](https://github.com/cbartens/bkit/issues/907). The board remains Backlog.
