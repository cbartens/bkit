## Session Prompt — this run's, newer than everything below

/bkit-build #1192 publish=false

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

This section is the single home of the raise table for #1192 and [#1188 — Engine: enforce the manager's unstick cap (maxEscalate)](https://github.com/cbartens/bkit/issues/1188), which links here instead of copying it. The chat raise below is already documented in `.bkit/core/.bkit/prompts.md` § Orchestrators (slash commands), **Raising a stuck workflow orchestrator** (commit 04ffce565). #1192 adds the subagent raise to `prompts.md` in the change that builds it. Neither issue defines its own ladder.

**One rule for every host.** A raise never picks a new model for a host. It reuses the pins of an existing agent that already runs at the raised tier, so each host takes the step its own model table already defines.

**Subagent raise (#1192).** Every host pins a model and an effort per agent file, rendered from `.bkit/core/prompts/`. These are today's pins, normal and raised:

<!-- prettier-ignore -->
| Host (agent file: fields) | `gaps-remediate` normal | Raised: `bkit-plan-scope-check` pins | `diagnose` normal | Raised: `bkit-debug-failure-soak` pins |
| --- | --- | --- | --- | --- |
| Claude (`.claude/agents/*.md`: `model`, `effort`) | `claude-sonnet-5-5` medium | `claude-opus-5-5` medium | `claude-opus-5-5` high | `claude-opus-5-5` xhigh |
| Codex (`.codex/agents/*.toml`: `model`, `model_reasoning_effort`) | `gpt-6.1-sol` medium | `gpt-6-astra` medium | `gpt-6-astra` high | `gpt-6-astra` xhigh |
| Cursor (`.cursor/agents/*.md`: `model`, `effort`) | `composer-2.5` medium | `cursor-grok-4.5-high` medium | `cursor-grok-4.5-high` high | `cursor-grok-4.5-high` xhigh |
| OpenCode on OpenRouter (`.opencode/agents/*.md`: `model`, `variant`) | `deepseek/deepseek-v4.1-flash-1017` max | `openai/gpt-6.1-sol` medium | `openai/gpt-6.1-sol` high | `openai/gpt-6.1-sol` xhigh |
| Antigravity (`.agents/plugins/bkit/agents/*.md`: `model`, `effort`) | `gemini-4-neon` medium | `gemini-4-neon` high (same-model effort step-up) | `gemini-4-neon` high | `gemini-4-neon` xhigh |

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
- One raise rule for every host: a raised step reuses the pins of an existing agent at the raised tier (§ Raising on each host). #1188 links to this table instead of copying it (owner asked for one table for both, 2026-12-08).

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
- [#1283 — Feature: Close five-host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283)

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

## Issue comment — posted 2026-12-16T11:44:14.000Z

Landed implementation plan on local `dev` at `5b4c4f85e` (awaiting batch push to `origin/dev`).

- **Plan:** `docs/plans/202612/1192-feature-fix-loops-plan.md` (2 groups, 8 tasks, 26 TEST FIRST tests; `bkit tests plan-check`: 0 problems, 0 existence findings; independent `gemini-4-neon-xhigh` landing review PASS with 0 HIGH).
- **Gate 1 owner confirmations required before build (all 3 `👤 ✅ Human Confirmation` boxes + Q1–Q5, especially blockers Q3 & Q5):**
  - Q1 (assumes A): Render-time raised twin agent files across all 5 hosts vs per-call overrides.
  - Q2 (assumes A): Raised pins preventing metered-gateway downgrades.
  - Q3 (**stops at Gate 1**): Word-neutral workflow edits vs manual owner TTY ceiling update.
  - Q4 (assumes A): Ship active once tests pass vs opt-in config flag.
  - Q5 (**stops at Gate 1**): Align check-counted loops (`build.verify`, `build.tests`) and `debug.fix` Loop Question so round 2 auto-raises under `maxAttempts: 2` / `ask: false` vs keep current limits unchanged.

## Issue comment — posted 2026-12-16T21:53:08.000Z

Recorded owner Gate 1 confirmations on `dev` (`9a3da5e5f`, `docs/plans/202612/1192-feature-fix-loops-plan.md`):

- **Q1: A** — Render-time raised twin agent files (`*-raised`) across all 5 hosts from one shared prompt + `### Raised subagent pins` table.
- **Q2: A** — Split model vs effort source on metered gateways (no diagnosis downgrade).
- **Q3: B** — Allow legitimate workflow word additions; never force artificial word-neutral filler trimming; keep wording `.bkit/core/.bkit/authoring.md`-compliant and dense without losing meaning, pausing for owner interactive `pnpm bkit:text:ceiling update` if workflow words grow.
- **Q4: A** — Ship raising active once automated tests pass and compare against pre-change baseline runs.
- **Q5: A** — Align `build.verify` and `build.tests` to count fix rounds (matching `build.holistic`) and align `debug.fix` Loop Question with `build.tests` (Tasks 4–6, `Derived Test Matrix`, and `Breaking Changes` updated; `bkit tests plan-check` 0 problems).
- All 3 `👤 ✅ Human Confirmation` boxes ticked; ready for post-reset build wave.

## Issue comment — posted 2026-12-18T06:43:38.000Z

Revised plan on disk (`docs/plans/202612/1192-feature-fix-loops-plan.md`, commit `322fcacc1`) and issue body for five-host parity under [#1283 — Feature: Close five-host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283).

### Changed items
- **Same-model effort step-up (`docs/plans/202612/1192-feature-fix-loops-plan.md` — Edge Cases, Derived Test Matrix, Documentation Updates, Task 1, Task 7; issue body § Raising on each host):** After [#1199 — Antigravity swarm spawns Carbon and ignores agent model pins](https://github.com/cbartens/bkit/issues/1199) moved all 40 Google roles to `gemini-4-neon`, raising `gaps-remediate` via `bkit-build-plan-verify` model + `bkit-plan-scope-check` effort resolved to `gemini-4-neon medium` → `gemini-4-neon medium` (a no-op on Antigravity while all other four hosts step up). `extendLookupsWithRaised` now steps up effort by one tier (`low` → `medium` → `high` → `xhigh`, clamped to the model's effort cap) whenever a provider's resolved raised `(model, effort)` equals its normal `(model, effort)` — giving Antigravity `gemini-4-neon medium` → `gemini-4-neon high` without adding host-specific overrides.
- **Related Issues / References:** Linked [#1283 — Feature: Close five-host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283).

No tasks were renumbered or dropped. Please review the revision.

## Issue comment — posted 2026-12-18T12:36:10.000Z

## Owner accepts the 2026-12-18 plan revision

The owner's exact words: "all as recommended", given in the [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) manager chat on 2026-12-18 and relayed by the #1094 manager. The question was: accept the 2026-12-18 revision of this plan, made after Gate 1 (the question named it "tasks 12-18"). Answer: **yes**.

The only 2026-12-18 revision on record is [comment 7832648682](https://github.com/cbartens/bkit/issues/1192#issuecomment-7832648682) (plan commit `322fcacc1`, `docs/plans/202612/1192-feature-fix-loops-plan.md`). It changed Task 1, Task 7, an Edge Cases row, a Derived Test Matrix row and two Documentation Updates rows: when a host's raised model and effort would equal its normal ones (Antigravity's `gemini-4-neon medium`), the raise steps effort up one tier instead. The plan has 8 tasks, so "tasks 12-18" does not match a task range in it; this acceptance is recorded against that revision.

Gate 1 confirmations from 2026-12-16 ([comment 7786979941](https://github.com/cbartens/bkit/issues/1192#issuecomment-7786979941)) stand. The plan is ready for `/bkit-build #1192`.

## Issue comment — posted 2026-12-18T12:50:43.000Z

## Plan revision: Ollama gets no effort step-up

The owner answered "Fix both (Recommended)" on a question card in the manager chat of [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) on 18 December 2026.

**Why:** the plan said a raise is "never a silent no-op". That is wrong for Ollama. `.bkit/core/.bkit/prompts.md` says `ollama` "gets no variant on any model", so on that provider there is no effort setting to step up. Deciding rule: `Decision order` step 1, because the old claim is incorrect for Ollama.

### Changed in `docs/plans/202612/1192-feature-fix-loops-plan.md`

The edit is in the working copy on `dev` and is not committed yet.

- **Task 1, `models.ts` bullet (`extendLookupsWithRaised`):** the "never a silent no-op" claim is gone. The bullet now says the effort step-up is skipped where the provider writes no effort setting, so Ollama's raised twin files carry no `variant:`. It also says the equal-pick check compares the picks before any provider drops the effort setting.
- **Edge Cases, "Provider pin nuances" row:** the same claim, corrected the same way.
- **Task 1, TEST FIRST:** new test `.bkit/core/engine/render/models.test.ts` `extendLookupsWithRaised writes no variant for ollama raised twins`.
- **Derived Test Matrix:** new Task 1 row for that test.
- **Task 1, DONE WHEN:** "all three planned tests" is now "all four planned tests".

No task was renumbered or removed.

### Changed in this issue's body

- **§ Raising on each host, first sentence:** this section is now the single home of the raise table. [#1188 — Engine: enforce the manager's unstick cap (maxEscalate)](https://github.com/cbartens/bkit/issues/1188) links here instead of keeping a copy, which had already drifted.
- **§ Decisions already made, raise-rule bullet:** "The same table sits in #1188" now says #1188 links to this table.

### Check

`pnpm bkit tests plan-check --plan=docs/plans/202612/1192-feature-fix-loops-plan.md --log=tmp/manage-1094/plan-check-1192.log` reports 0 problems.

Please review this revision.

## Issue comment — posted 2026-12-20T06:55:38.000Z

Changed this issue from **Feature** to **Task** (native type and label) under the size test in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080) § Choose Feature, Task or Bug: its remaining work is one plan and one PR, so it is a Task. Board status, priority, size, parent and `next:*` / `bkit:*` labels are unchanged.

## Issue comment — posted 2026-12-21T05:07:49.000Z

Ledger check, 2026-12-21: a sweep of every open deferral and failure found one row that this issue covers. It now points at this issue with status `TRIAGED` (local `dev` commit 3e752d2a8, not pushed yet). Close it in the change that lands this issue.

**Already described in this issue**

- `1188-fix-loop-tier-raising-1192` (`docs/deferrals.jsonl`, MEDIUM): Internal fix-loop subagent model and effort raising on stuck or worse trends is tracked separately in [#1192 — Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192) and excluded from [#1188 — Engine: enforce the manager's unstick cap (maxEscalate)](https://github.com/cbartens/bkit/issues/1188).

## Issue comment — posted 2026-12-22T02:34:50.000Z

**Answered: Q22 A · Raise the next eligible fixer or diagnosis after a stalled or worsening round or repeated test failures. Preserve the current attempt limits and challenge settings. By owner, 22 December 2026 at 02:47 UTC.**

## Q22 · Reply in the manager chat

**Recommend A · Step 2.** The [agreed limits](https://github.com/cbartens/bkit/issues/1192#issuecomment-7840873380) preserve the number of attempts. A closing round keeps normal effort. A stalled round can raise just the named fixer or diagnosis. Use existing trend data, respect model pins and leave challenge effort alone. Do not add a scoring system or raise the entire workflow.

### Scope and options

[#1192 — Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192)

**Q22 — Raise effort only after a fix stalls**

The engine will measure five fix loops and raise only the relevant fixer or diagnosis, leaving challenge limits intact. The worker will generate two stronger definitions from `.bkit/core/.bkit/prompts.md`, compare model settings before dropping effort, omit Ollama `variant:` and test both outcomes across hosts. I’ll check `.bkit/core/workflows/bkit-build.md` and `bkit-debug.md` for parity and stop before the group 2 gate for any interactive word-limit change.

- A) Proceed with the large plan including the Ollama correction.
- B) Hold this change. Independent work continues.

I recommend A under decision step 2. The [plan revision](https://github.com/cbartens/bkit/issues/1192#issuecomment-7840873380) keeps the current retry limits and permissions. Without a reply this change stays on hold.

```text
Q22 A
```

```text
Q22 B
```

Normal review, test and retry limits apply. Stop before any additional protected change. Reply in the manager chat.

<!-- manage-1094:question-22 -->

## Issue comment — posted 2026-12-22T10:30:43.000Z

**Answered: A — Accept rechecked plan `722b013be` within Q22, with existing limits and owner approvals, by owner, 22 December 2026 at 23:26 UTC.**

[#1192 — Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192)

### Q61 — Accept the updated eight-task plan?

**Hold this version under Decision order step 1.** Keep Q22 A. Task 3 carries a prior increase into ordinary improving rounds. For 4 → 4 → 1 failures with no repeated test, use normal effort on the next ordinary fix. Separate any previously approved post-limit exception. Resolve the conflict between lines 104 and 515 on improving rounds with a repeated failure. Honor the explicit repeat trigger after round one. Refresh ceilings from the checkout, name affected tests only outside required workflow gates and reconcile protected gate edits before execution. No extra attempts.

[Q22 A](https://github.com/cbartens/bkit/issues/1192#issuecomment-7934550225) settled when to raise effort. The [updated plan](https://github.com/cbartens/bkit/issues/1192#issuecomment-7947250203) at `2c783ca55` incorporates the latest comments and documentation references. It leaves deferral closure with the manager at landing. The plan check passed with 27 planned tests. No implementation or tests have run.

**A) Accept — the item is recorded as accepted and the build moves on**

**B) Stop — the run stops and hands over; the next run resumes here**

The worker has reviewed these findings and also recommends holding this version. Under the project’s Plan revisions rule you can direct the correction in the manager chat before accepting. I recommend the following instruction. It changes the plan and test matrix only. The worker will publish a summary for renewed review. No approval, protected edit or implementation follows from this request.

```text
Revise Q61 as recommended and return it for review.
```

Leave the build decision open while revising. B stops the current run for handover. Only the owner may answer in [build 1192 · Fix loops raise model or effort when a round does not help](codex://threads/01a29d45-9eb7-72c0-8c84-de07c50f8a32). Recheck the revised plan before accepting it.

```text
B
```

After correction and recheck only

```text
A
```

## Issue comment — posted 2026-12-22T23:24:11.000Z

## Q61 revision ready for owner review

[Q61](https://github.com/cbartens/bkit/issues/1192#issuecomment-7947271013) remains open. I revised `docs/plans/202612/1192-feature-fix-loops-plan.md` in local commit `722b013be` on `feat/1192-feature-fix-loops`. Please review this revision before accepting the build.

Decision order step 1 rules out the previous version because it conflicts with [Q22 A](https://github.com/cbartens/bkit/issues/1192#issuecomment-7934550225). Step 2 keeps that owner decision. Recomputing effort in the engine saves tokens when progress resumes and preserves the quality safeguard for a test that keeps failing.

- The acceptance scenario, Task 3 and test matrix now require **normal → raised → normal** for 4 → 4 → 1 failures with code changes and no repeat, when three ordinary fixes are available. Only the test fixture allows three ordinary attempts. The default stays at two.
- A repeated test raises the eligible fixer or diagnosis after round one, even with a falling or unknown count. The [approved post-limit exception](https://github.com/cbartens/bkit/issues/1192) carries a prior raise only into an extra round the owner granted for that same loop. A grant alone does not raise effort. First rounds and challenge effort stay normal.
- Tasks 5–7 use the engine’s tier for dispatch and documentation. The cost and pass-rate comparison follows Q4. Tasks 5–8 and verification now reference the current word limits, name affected tests outside required gates, and identify protected edits that need exact approval. The owner retains control of word-limit changes.
- All eight tasks keep their numbers. The plan checker found zero problems and zero missing references across 28 planned tests. A separate check of 40 combinations of the proposed rule covered the reset, repeat and grant cases. No feature implementation, protected edit, attempt increase or build acceptance took place.

### Dropped

- Carrying higher effort into ordinary rounds solely because a prior fix ran raised conflicted with Q22.
- The conflicting expectation that improvement cancels a repeat after round one would miss a recurring failure.
- Stale word limits and manual full-suite commands could misdirect the build. The checkout and required gates govern them.

## Issue comment — posted 2026-12-23T02:36:22.000Z

The automated workflow and its acceptance criteria are now tracked in [#1347 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/1347). [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260) now covers only the manual prompt, revisions and feedback from real runs. Existing links to prompt revisions and discussion still work.

## Issue comment — posted 2026-12-23T02:53:00.000Z

**Keep the distinction between choosing a fresh specialist's settings and changing an existing worker.** The Claude team findings leave the fix-loop policy and its existing scope intact. Selecting a model at dispatch does not prove that an existing teammate can adopt it in place. Keep that separate verification in [#1350 — Track native model and effort changes in an existing worker chat](https://github.com/cbartens/bkit/issues/1350). Avoid adding session replacement or model-switch machinery to the fix loop to cover a host gap.

[#1348 — Compare native agent teams with separate worker chats](https://github.com/cbartens/bkit/issues/1348#issuecomment-7976939932) · The top-level chat runs `bkit-manage` and leads any native team. Where native support falls short, weigh the benefit of closing the gap now against the cost of building and maintaining a bkit extension.

## Issue comment — posted 2026-12-23T06:38:21.000Z

> **Answered 24 December 2026 by the owner in the manager chat: "Q90 A".** Recorded; relayed to the #1192 build when it resumes. The manager first checks the plan against current dev (model settings changed since 23 December) and comes back if the ten changes no longer fit.

[#1192 — Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192)

### Q90 — Retain the local parity test and confirm the ten listed protected changes?

[Q61](https://github.com/cbartens/bkit/issues/1192#issuecomment-7947271013) accepted [the revised plan](https://github.com/cbartens/bkit/issues/1192#issuecomment-7971680670) at `722b013be` and preserved owner-only approvals. I missed that [line 196](/Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops/docs/plans/202612/1192-feature-fix-loops-plan.md#L196) was already checked on 17 December at `172b85156`, before the list changed. The worker treated plan acceptance as sufficient and committed the protected parity test in `bd61e523e`. The change remains local. I verified it imports one reader and adds a check that both higher-effort agents use existing model and effort settings. No prior assertion was removed. We stopped before implementation.

At `2df867484`, the [test report](/Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops/docs/plans/202612/logs/1192-feature-fix-loops/build-tests-red-1-1.md) records 21 expected failures, one accepted existing behavior and zero gaps. No additional attempt is needed for this result.

**A — Retain the parity test and confirm the ten exact changes below. Recommended under Decision order steps 1 and 2.** These implement Q22. The first round stays normal. A stalled or worsening round or a repeated failure can raise effort on the next eligible fix. Improving ordinary rounds with no repeat return to normal. No extra attempts, change to challenge effort or automatic grant.

All paths are relative to `.bkit/core/`. The [protected list](/Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops/docs/plans/202612/1192-feature-fix-loops-plan.md#L180) is the limit.

- `engine/audits/workflows/models-table-parity.test.ts` — retain the test described above.
- `engine/commands/workflow/counters.ts` — select effort using existing limits and grants only.
- `engine/commands/workflow/decisions.ts` — count completed fixes and keep the exhausted-limit stop.
- `engine/commands/workflow/steps.ts` — validate effort fields and retain the selected agent when asking again.
- `engine/commands/workflow/challenge.ts` — record the trend for resume without changing verdicts, limits or effort.
- `workflows/bkit-build.md` and `workflows/bkit-debug.md` — align fix counts, pause handling, dispatch and recording only in the listed steps. Preserve the existing stop and soak paths.
- `engine/audits/workflows/workflow-shape.test.ts` — align the Step 12 expectation and check all five loops.
- `engine/render/__snapshots__/bkit-build.none.txt` and `engine/render/__snapshots__/bkit-debug.none.txt` — refresh only those workflow outputs.

The worker must read the complete list. The generated task brief can omit the bullets after the opening text. Word ceilings remain owner-only. No hook, permission, CI or additional protected output is covered. Stop before any uncovered change, including generated files. The weekly cutoff still applies.

**B — Hold.** Keep the local test and evidence for review without implementing or reverting anything. This is the default without a reply.

Reply here in the manager chat.

```text
Q90 A
```

```text
Q90 B
```

## Issue comment — posted 2026-12-27T08:49:18.000Z

Answered: A Approve, by owner, 2026-12-27 18:51 AEST

### Q198 — Pre-approve `Sensitive-file changes` list for `#1192` (Tasks 1–8)

**Issue:** [#1192 — Feature fix loops can share one loop engine](https://github.com/cbartens/bkit/issues/1192)

**Background:** `#1192` is queued to resume immediately after `#1000` lands on local `dev`. Its `PLAN_REVIEW` (`build-decision-1-1.md`) was already answered `Accept` by the owner on 22 December 2026, but `docs/plans/202612/1192-feature-fix-loops-plan.md` lines 180–192 require fresh owner confirmation of its exact `Sensitive-file changes` list before Task 1 runs:

1. `.bkit/core/engine/commands/workflow/counters.ts` — Task 3 reads existing limits and grants to select the tier without granting attempts.
2. `.bkit/core/engine/commands/workflow/decisions.ts` — Task 4 counts completed fixes for allowances and preserves the exhausted-limit stop.
3. `.bkit/core/engine/commands/workflow/steps.ts` — Task 4 validates tier fields and preserves the selected agent on re-asks.
4. `.bkit/core/engine/commands/workflow/challenge.ts` — Task 4 records trend for resume without changing verdicts, limits, or effort.
5. `.bkit/core/workflows/bkit-build.md` — Task 5 updates fix counting, pause routing, dispatch, and recording in Steps 7–13.
6. `.bkit/core/workflows/bkit-debug.md` — Task 6 updates Loop Question and Step 6 dispatch/recording while preserving exhausted-limit and soak routes.
7. `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` — Task 1 adds checks for the raised settings and source rows.
8. `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` — Tasks 5–6 update Step 12 expectation and add dispatch checks for all five loops.
9. `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` and `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt` — Task 8 refreshes approved workflow outputs.
10. Regenerated `dist/`, installed mirrors, and `.bkit/version` via `pnpm build` and `bkit upgrade` only (`scripts/gate/bkit-text-ceiling.json` stays owner-only; no CI, hook, or permission changes).

Only the owner can approve sensitive-file edits (`Sensitive files`, Group 4).

**What this unblocks:** Lets `#1192` run end-to-end overnight right after `#1000` lands without pausing on sensitive-file approval.

- **A) Approve** — approves the exact 10 listed items above for `#1192` Tasks 1–8.
- **B) Wait for build pause** — do not pre-approve; pause when `#1192` reaches its first protected edit.

**Recommendation:** **A** (no CI, hook, or permission changes; unblocks unattended overnight build right after `#1000` lands).

**Reply in the manager chat with:** `Q198 A` (or `Q198 B`).

## Issue comment — posted 2026-12-27T15:58:41.000Z

Answered: A Approve loop-defs.ts & loops.ts sensitive files + post-#1000 Task 3/5 plan alignment, by owner, 2026-12-27T22:49Z

### Q212 — Approve `#1000`-shifted sensitive files (`loop-defs.ts`, `loops.ts`) and post-`#1000` plan alignment for [#1192 — Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192)

**Background:**
- [#1000 — Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000) just landed locally on `dev` (`85f238021`), unblocking `#1192`.
- `#1192` synced cleanly with `dev` `85f238021` (`1256b8b6c`, 0 merge conflicts) and paused before editing code because `#1000` moved two pieces of code that `#1192` changes:
  1. `#1000` split `LOOPS` / `FixLoop` out of `loops.ts` into `.bkit/core/engine/commands/workflow/loop-defs.ts` (re-exported by `loops.ts`).
  2. `#1000` moved Step 8 (`build.verify`), Step 10 (`build.holistic`), and Step 12 (`build.tests`) loop counting and pause routing out of `.bkit/core/workflows/bkit-build.md` into `.bkit/core/engine/commands/workflow/loops.ts` (`bkit loops next`, lines `209-266`) and unified verify/holistic remediation into shared Step 9 (`LOOP = verify | holistic`).
- Your earlier **Q198 A** approval (`docs/decisions.jsonl` key `1192-sensitive-file-list-approved`) approved `#1192`'s exact 10-entry `Sensitive-file changes` list from before `#1000` landed, which does not name `loop-defs.ts` or `loops.ts`.

**Why only you can decide:**
- Both `.bkit/core/engine/commands/workflow/loop-defs.ts` and `.bkit/core/engine/commands/workflow/loops.ts` control workflow loop limits and pause routing (`Sensitive files`), so extending Q198 A's approved list requires owner confirmation.
- Adapting Tasks 3 & 5 and their `Derived Test Matrix` in `docs/plans/202612/1192-feature-fix-loops-plan.md` to post-`#1000` `bkit loops next` + shared Step 9 is a plan revision (`Plan revisions`), even though the requested product behaviour (`Q5 A`, `Q61`, `Q198 A`) is unchanged.

**Exact scope proposed under Option A:**
1. **Extend Q198 A's approved sensitive-file list** with two engine files (plus their unit tests `loop-defs.test.ts` and `loops.test.ts`):
   - `.bkit/core/engine/commands/workflow/loop-defs.ts` — Task 3 adds `tierStep` and `fixAgent` metadata on `FixLoop` / `LOOPS` (`verify`, `holistic`, `tests`, `fix`; `soak` stays unraised) and `findLoopByCheckFix` (re-exported by `loops.ts`).
   - `.bkit/core/engine/commands/workflow/loops.ts` — Task 5 carries out your confirmed `Q5 A` routing inside `bkit loops next`: count completed fix rounds (`used > limit.max`) for `verify` and `tests` matching `holistic`, align `pauseAttempt` to completed fix rounds, and when `name === "tests" && progress.recommend === "stop"`, return `next: "fix"` when `limit.ask === false` and only return `next: "pause"` when `limit.ask === true`.
2. **Align `docs/plans/202612/1192-feature-fix-loops-plan.md` (in place, with a plan-revision comment on `#1192`):**
   - Point Task 3 from `loops.ts` to `loop-defs.ts` (re-exported by `loops.ts`).
   - Adapt Task 5 (`bkit-build.md` + `workflow-shape.test.ts` + `loops.test.ts` + `Derived Test Matrix`) to post-`#1000` `bkit loops next` + shared Step 9 (`LOOP = verify | holistic`) + Step 13, keeping all confirmed `#1192` behaviours (`Q1 A`–`Q5 A`, `Q61`) identical.
3. **Unchanged boundaries:** `scripts/gate/bkit-text-ceiling.json` stays owner-only (pauses if workflow words grow); no CI, hook, permission, or retry-limit weakening.

**Options:**
- **A) Approve the two additional sensitive files (`loop-defs.ts`, `loops.ts`) and post-`#1000` Task 3/5 plan alignment, and resume `/bkit-build #1192`** — Recommended (Decision order step 2: preserves your confirmed `Q5 A`, `Q61`, and `Q198 A` intent verbatim on top of `#1000`'s unified loop router without re-running `/bkit-plan`).
- **B) Stop `#1192` build and re-run `/bkit-plan #1192` on top of `#1000` first** — Adds a full plan round (~20–30 min) before resuming implementation.

**What this holds up & what moves meanwhile:**
- Holds `#1192` implementation (parked at Group 1 before edits).
- Active builds (`#1290` Step 12, `#1197` Challenge R2, `#1236` Group 12 final task, `#1369` Challenge R1 fix group) keep moving in parallel.

## Issue comment — posted 2026-12-27T22:52:28.000Z

### Plan revision (Q212 A — post-#1000 alignment)

Aligned `docs/plans/202612/1192-feature-fix-loops-plan.md` to `dev` (`85f238021`, after `#1000` `bkit loops next`) per owner approval **Q212 A** (https://github.com/cbartens/bkit/issues/1192#issuecomment-8124413501):

- **Sensitive-file changes:** Added `.bkit/core/engine/commands/workflow/loop-defs.ts` (Task 3) and `.bkit/core/engine/commands/workflow/loops.ts` (Task 5) citing `"Q212 A"`. `scripts/gate/bkit-text-ceiling.json` remains owner-only.
- **TASK 3:** Updated `READ`/`UPDATE` to place `tierStep`/`fixAgent` and `findLoopByCheckFix` in `loop-defs.ts` and re-export `findLoopByCheckFix` from `loops.ts`.
- **TASK 5 & Derived Test Matrix:** Moved `Q5 A` fix-round counting (`used > limit.max` for `verify` and `tests`, `pauseAttempt` alignment) and `build.tests` `ask: false` raise-and-continue routing into `loops.ts` (`bkit loops next`) + `loops.test.ts`; aligned `bkit-build.md` and `workflow-shape.test.ts` to shared Step 9 (`LOOP = verify` or `holistic`) + Step 13 (`tests`) calling `counters progress`, plus Step 7 challenge fix-group recording. No tasks were renumbered or dropped.

`bkit tests plan-check` passed with 0 problems.

## Issue comment — posted 2026-12-28T00:30:44.000Z

Answered: A Approve +176 workflows ceiling raise (57629 -> 57805), by owner, 2026-12-28T01:14Z

### Q224 — Group 2 `workflows` text ceiling raise (`57629 → 57805`, `+176` words)

**Issue:** [#1192 — Feature fix loops: unify verify, holistic, and gate retries](https://github.com/cbartens/bkit/issues/1192)

**Background:** Group 1 (Tasks 1–4 + takeover Task 9) passed verify and the Group 1 `static-unit` gate (481 files). Group 2 (Tasks 5–8, the final group) finished implementation at `8ccfb9ab6` with all tests, docs, prose lint, drift check, graph check, and 5-host scratch-consumer dogfood install green (`loops.test.ts` 31/31, `workflow-shape.test.ts` 443/443, `instructions*` 216/216, `shipped-docs-refs.test.ts` 315/315, `trackers.test.ts` 110/110).

The sole blocker before Group 2 Verify → Holistic → Step 12 is `pnpm bkit:text:ceiling check`: wiring fix-loop trend/tier dispatch and Q5 A routing into `bkit-build.md` (`+109` words) and `bkit-debug.md` (`+67` words) raised the branch `workflows` count:
```text
rules:     ceiling  5844 ->   +0 ->  5844
prompts:   ceiling 86744 ->   +0 -> 86744
workflows: ceiling 57629 -> +176 -> 57805
```
`scripts/gate/bkit-text-ceiling.json` is owner-only and trimming filler is forbidden (`§ Review and land` step 2).

**Options:**
- **A) Approve the `+176` `workflows` ceiling raise (`57629 → 57805`)** — run `pnpm bkit:text:ceiling update --reason '1192: fix-loop trend/tier dispatch and Q5 A routing in bkit-build.md (+109) and bkit-debug.md (+67)' --approved workflows=57805` in `.worktrees/1192-feature-fix-loops` and resume Group 2 Verify → Holistic → Step 12 (**Recommended** — `Decision order` step 1 & `§ Review and land` step 2: genuine new fix-loop routing/dispatch wording; no filler trimming).
- **B) Stop** — hold `#1192` here.

*(Note: when `#1192` merges current local `dev` at landing, if any merged bucket differs from the approved branch total I will report the exact stacked counts before landing.)*

**What this unblocks:** Resumes `#1192` into Group 2 Verify → Holistic → Challenge → Step 12 → local landing.

## Issue comment — posted 2026-12-28T08:53:53.000Z

Answered: A Approve workflows=57815 (+10), by owner, 2026-12-28T11:51Z

### Q229 — [#1192 — Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192)

**What this issue covers:** escalates model or effort automatically when a fix round stops making progress.

**Background:**
Step 10 Holistic Verify attempt 3 + Holistic Gate passed, and Step 11 Challenge Round 1 produced 12 fix tasks across Groups 3–5 (Tasks 10–21). Group 3 (Tasks 10–14) is implemented and committed at `7b79a997d` (`1,266/1,266` tests across 8 files, `typecheck`, `lint`, and mirror checks green).

Challenge Round 1 Task 14 fixed a fail-open bug in `.bkit/core/workflows/bkit-debug.md` (clearing `LOOP_RECOMMENDED` before `decisions counts` error checks and guarding the `LOOP_ASK = false` auto-continue arm with `LOOP_POINT = fix` and `LOOP_LIMIT != true`). That fix added `+10` genuine words to `.bkit/core/workflows/bkit-debug.md` (`11642` words), raising the `workflows` bucket over its committed ceiling in `scripts/gate/bkit-text-ceiling.json`:

```text
rules:     ceiling  5844 ->  +0 ->  5844
prompts:   ceiling 86744 ->  +0 -> 86744
workflows: ceiling 57805 -> +10 -> 57815
```

Groups 4–5 touch TypeScript/test files only (zero further workflow words), so `57815` is final on this branch before landing merge.

Command to run after your approval:

```bash
pnpm bkit:text:ceiling update --reason '1192: Challenge Round 1 Task 14 fail-closed LOOP_RECOMMENDED guard in bkit-debug.md (+10)' --approved workflows=57815
```

**Why only you can decide:**
`.agents/rules.md` § Manager Rules (`Owner-only questions` / `Sensitive files`) requires explicit owner approval for any `scripts/gate/bkit-text-ceiling.json` word-limit raise.

**Options:**
- **A)** Approve raising `workflows` from `57805` to `57815` (`+10` words) in `scripts/gate/bkit-text-ceiling.json` via the command above and continue `issue-1192` into Group 3 Verify → Groups 4–5 → Holistic → Challenge Round 2 → Step 12
- **B)** Stop and hold `#1192` here

**Recommendation:** **A** (`Decision order` steps 1 & 2 — preserves Task 14's fail-closed `LOOP_RECOMMENDED` guard cleanly without trimming unrelated filler).

**What this unblocks:** lets `issue-1192` update `scripts/gate/bkit-text-ceiling.json` cleanly before Group 3 Verify (avoiding a guaranteed red verify round) and finish Groups 4–5.

**Meanwhile:** the other 4 active `v6.4` builds (`#1308`, `#1360`, `#1370`, `#1155`) continue moving uninterrupted.

## Plan — docs/plans/202612/1192-feature-fix-loops-plan.md — last committed 2026-12-28T15:25:07.000Z

<!-- bkit:anchor
baseSha: 104801b4d6ce439271dce9b73a85d83650b70a63
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Fix Loops Raise Model or Effort Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

Fix loops in `/bkit-build` (`build.verify`, `build.holistic`, `build.tests`, `build.challenge`) and `/bkit-debug` (`debug.fix`) run round 2 at the same model and effort as round 1 even when the engine's existing `loopTrend` (`counters.ts`), `roundTrend` (`challenge.ts`), or `repeatTests` (`ledgers/status.ts`) signals show round 1 did not help. `#907` already dropped the legacy `STANDARD` / `PIVOT` / `FINAL` strategy labels in favour of `repeatTests`, and `#1193` settled the `step-done` status row field names (`trend`, `tier`, `model`, `effort`) so raised fix-loop rounds can be compared cleanly against normal rounds. Completing `#1192` also discharges open deferral `1188-fix-loop-tier-raising-1192`.

This plan wires all five fix loops to evaluate trend and repeat tests through the engine before every fix round after the first, synthesize raised twin agent files across all five hosts from a single raised-pins table in `.bkit/core/.bkit/prompts.md` (with no hardcoded code defaults), raise only the fixer on unhelpful rounds (`bkit-build-plan-gaps-remediate` for `build.verify` and `build.holistic`; `bkit-debug-failure-diagnose` for `build.tests` and `debug.fix`), keep `build.challenge` normal while recording its trend, update the `build.tests` pause recommendation per the owner's 2026-12-08 decisions, align `build.verify` Step 8 and `build.tests` Step 12 to fix-round counting and `debug.fix` Loop Question with `build.tests` per the owner's 2026-12-17 Gate 1 rulings (`Q1:A, Q2:A, Q3:B, Q4:A, Q5:A`), and record `trend`, `tier`, `model`, and `effort` on each fix step's `step-done` row.

**Outcome & Raised-Tier Summary (from `#1192` § Outcome and § Raising on each host):**

<!-- prettier-ignore -->
| Loop | Step raised | Normal tier (Claude) | Raised tier (Claude) | Pin source (Q2: A, confirmed 2026-12-17) |
| --- | --- | --- | --- | --- |
| `build.verify` | `bkit-build-plan-gaps-remediate` | Sonnet medium | Opus medium | Model: `bkit-build-plan-verify`; Effort: `bkit-plan-scope-check` |
| `build.holistic` | `bkit-build-plan-gaps-remediate` | Sonnet medium | Opus medium | Model: `bkit-build-plan-verify`; Effort: `bkit-plan-scope-check` |
| `build.tests` | `bkit-debug-failure-diagnose` | Opus high | Opus xhigh | Model: `bkit-debug-failure-diagnose`; Effort: `bkit-debug-failure-soak` |
| `debug.fix` | `bkit-debug-failure-diagnose` | Opus high | Opus xhigh | Model: `bkit-debug-failure-diagnose`; Effort: `bkit-debug-failure-soak` |
| `build.challenge` | `bkit-build-plan-tests` and `bkit-build-plan-tasks` (fix groups only) | Sonnet medium | Not raised (owner, 2026-12-08) | Records `trend` and `tier: "normal"` only |

**Related Issues:**

- #1192 — Feature: Fix loops raise model or effort when a round does not help (open) — https://github.com/cbartens/bkit/issues/1192
- #1188 — Engine: enforce the manager's unstick cap (maxEscalate) (open) — https://github.com/cbartens/bkit/issues/1188
- #1193 — Status rows: one set of types for owner and manager directions (open) — https://github.com/cbartens/bkit/issues/1193
- #907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels (closed) — https://github.com/cbartens/bkit/issues/907
- #965 — Build fix loop: one engine-decided rule for resume, skip and re-test (closed) — https://github.com/cbartens/bkit/issues/965
- #977 — Effort by role: high to design, xhigh to review, medium to build (closed) — https://github.com/cbartens/bkit/issues/977
- #883 — Validate findings and make review converge (closed) — https://github.com/cbartens/bkit/issues/883
- #1177 — Build challenge: judge each finding against the plan's goal (closed) — https://github.com/cbartens/bkit/issues/1177
- #1097 — Feature: Evaluate engineering practices for adoption (open) — https://github.com/cbartens/bkit/issues/1097
- #1108 — Subscription values (open) — https://github.com/cbartens/bkit/issues/1108
- #1283 — Feature: Close five-host parity gaps and gate them pre-release (open) — https://github.com/cbartens/bkit/issues/1283

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

The first fix and every challenge fix use normal effort. For each later ordinary fix, the engine raises only the designated fixer or diagnosis when progress stalls, failures increase, or a test fails again. When the count falls without a repeat, the next ordinary fix returns to normal effort. The existing limit and the owner’s exception for extra rounds stay in place.

### Success Criteria

- Before every fix round after the first, each of the five loops works out its trend through the engine (`counters progress`, or `challenge merge` for the challenge), and records it on the fix step's status row.
- For the four eligible loops, choose the tier anew on each ordinary round after the first. Raise on `stuck`, `worse`, or non-empty `repeatTests`. Use `normal` for `closing` or `unknown` with no repeat, even after a raised fix. Only an owner-granted round after the limit can inherit a prior raise.
- Each agent's normal and raised tier are settings next to the existing per-agent model picks, with no default hidden in code. A missing setting fails loudly.
- The fix step's status row records the trend and the tier it ran on, so `bkit stats` can compare pass rate and cost of raised rounds against normal ones.
- The subagent raise in § Raising on each host is written into `.bkit/core/.bkit/prompts.md` next to the per-agent pins (§ Models and § Effort tiers), and each host's raised pins come from it. No host gets a raised pick of its own.
- Test both tiers in each eligible loop, including a return to normal after progress and a raise when a test repeats despite progress. Verify that `build.challenge` records the trend and stays normal.
- After the automated checks pass, compare real runs with the pre-change baseline for fix-loop pass rate and cost per run under Q4.

### Process Sketch

- **WHEN** a fix loop starts round 1 (no prior fix round in the active loop) **→ THEN** the engine resolves `tier: "normal"`, invokes the normal subagent, and records `tier: "normal"` plus `model` and `effort` (with no `trend`) on the fix step's `step-done` row.
- **WHEN** an eligible loop reaches round 2 or later with `stuck`, `worse`, or non-empty `repeatTests` **→ THEN** dispatch the raised agent and record `trend`, `tier: "raised"`, `model`, and `effort` on its `step-done` row.
- **WHEN** an ordinary round after the first has a `closing` or `unknown` trend with empty `repeatTests` **→ THEN** dispatch the normal agent and record its actual settings, even if a prior fix ran raised.
- **WHEN** the owner grants rounds beyond the limit **and** this loop has already run a raised fix **→ THEN** keep those granted rounds raised. A grant alone leaves the ordinary triggers in effect.
- **WHEN** `build.tests` sees `stuck` or `worse` before its fix-round limit is used up **→ THEN** with `ask: false` it continues directly to Step 13 at `tier: "raised"`, and with `ask: true` it pauses at Decision Pause with `Try again` (`one more fix round runs at the raised tier`) as the recommended option unless `baseCheck` proves all failures are red on `dev` (reachable on round 2 under shipped defaults `maxAttempts: 2` per confirmed `Q5: A`).
- **WHEN** `debug.fix` reaches its Loop Question on `stuck` or `worse` while fix rounds remain **→ THEN** with `ask: false` it raises and continues directly to Step 4 → Step 6 at `tier: "raised"`, and with `ask: true` it asks Q1 with `Try again` (`one more attempt runs at the raised tier`) as the recommended option (`debug.soak` keeps `Stop` recommended and stays unraised).
- **WHEN** `build.challenge` enters round 2+ and runs a `Challenge round R findings` fix group **→ THEN** the fix group's `build-plan-tests` and `build-plan-tasks` `step-done` rows record `trend` and `tier: "normal"` (plus `model` and `effort`), initial and takeover groups are untouched, and no raised agent is ever dispatched.
- **IF** a raised subagent entry is missing from `.bkit/core/.bkit/prompts.md` or an installed host's rendered agent file is missing when the host is known **→ THEN** the engine fails loudly with a non-zero exit code instead of silently falling back to a default.

### Concrete Example

**Setup:** Developer running `/bkit-build` on Claude Code (with `bkit install --claude` rendered from `.bkit/core/.bkit/prompts.md`) under shipped defaults (`build.holistic.maxAttempts: 2`, `ask: false`). Holistic verification round 1 (`build-plan-verify-holistic`, attempt 1) finishes `CONCERNS` with `Failures: 2`.

**Steps:**

1. Step 10 routes on `--of=build-plan-gaps-remediate-holistic:next` (fix attempt 1 of 2) and calls `bkit counters progress --file="{STATUS}" --workflow=build --loop=holistic` → System sees no prior fix round (`trend: "first-round"`) and returns `rowTrend: null`, `tier: "normal"`, `agent: "bkit-build-plan-gaps-remediate"`.
2. Step 10 invokes `@bkit-build-plan-gaps-remediate` (`claude-sonnet-5-5`, effort `medium`) and calls `bkit steps finish ... --tier=normal` → System writes a `build-plan-gaps-remediate-holistic` `step-done` row carrying `tier: "normal"`, `model: "claude-sonnet-5-5"`, `effort: "medium"` (no `trend`).
3. Step 10 re-runs holistic verification (attempt 2) → System still reports `CONCERNS` with `Failures: 2`.
4. Step 10 routes fix attempt 2 of 2 and calls `bkit counters progress --file="{STATUS}" --workflow=build --loop=holistic` → System compares verify attempt 1 (`Failures: 2`) to attempt 2 (`Failures: 2`), computes `trend: "stuck"`, and returns `rowTrend: "stuck"`, `tier: "raised"`, `agent: "bkit-build-plan-gaps-remediate-raised"`.
5. Step 10 invokes `@bkit-build-plan-gaps-remediate-raised` (rendered at `.claude/agents/bkit-build-plan-gaps-remediate-raised.md` with `claude-opus-5-5`, effort `medium`) and calls `bkit steps finish ... --tier=raised --trend=stuck` → System writes the second `build-plan-gaps-remediate-holistic` `step-done` row with raised telemetry, and holistic verify attempt 3 passes.

**Outcome:** The second `build-plan-gaps-remediate-holistic` `step-done` row in `status.jsonl` contains `"trend":"stuck","tier":"raised","model":"claude-opus-5-5","effort":"medium"`, holistic verification passes on attempt 3, and the build moves on to Step 11 without an owner Decision Pause.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| First round with prior `repeatTests` | Fix round 1 of an active loop always resolves `tier: "normal"` and omits `trend`, even if `repeatTests` is non-empty. |
| Default round-2 reachability (`maxAttempts: 2`, `ask: false`) | Under confirmed `Q5: A`, `build.verify` (Step 8) and `build.tests` (Step 12) count fix rounds (`--of=build-plan-gaps-remediate:next` and `--of=build-failure-remediate:next`, matching `build.holistic` Step 10), and `debug.fix` Loop Question raises and continues when `ask: false` (and recommends `Try again` at the raised tier when `ask: true` while rounds remain). All four raised loops therefore reach raised round 2 automatically under shipped defaults (`maxAttempts: 2`, `ask: false`). |
| `unknown` trend | Missing counts, mismatched scopes or a gate missing from some rounds give `unknown`. An ordinary round after the first stays normal without a repeat and runs raised with one. |
| Improvement after a stall | With `maxAttempts: 3` in the test fixture, code changes and 4 → 4 → 1 failures with no repeat, ordinary fixes 1–3 run `normal` → `raised` → `normal`. A repeated test at the last check makes fix 3 `raised` despite `closing`. With the default limit of two, there is no automatic third fix. |
| Owner-granted rounds after the limit | Only a round covered by a matching `allowance-granted` row can inherit a raise in the same active loop. With a limit of two and the same 4 → 4 → 1 checks, a granted third fix stays raised. An early `Try again` within the limit is ordinary. |
| Fresh holistic loop after clean PASS | Because `build.holistic` resets after a clean holistic verify (`sinceClean: true`), a later holistic round triggered by a new challenge fix group starts fresh at `normal` unless it stalls again. |
| Plan-only verify/holistic fixes (`1216-...-counters-ts-514`) | Because `SOURCE_PATHS` in `open-decision.ts` excludes `docs/plans/**`, a plan-only verify or holistic fix that lowers failures currently computes `codeChanged: false` and `trend: "stuck"`, triggering a raised round on the next attempt; changing `SOURCE_PATHS` stays deferred in `docs/deferrals.jsonl`. |
| `build.tests` with `baseCheck.verdict === "all"` | When all failing tests fail on `dev` too, `decisions counts --loop=tests` keeps `Stop` / `Decide` recommended because raising diagnosis cannot fix `dev`. |
| `build.tests` limit exhausted (`TEST_ROUNDS > PAUSE_MAX`, exit 1) | `build.tests` pauses when `counters route --of=build-failure-remediate:next` exits 1 (completed fix rounds reached `maxAttempts`); if the owner picks `Try again`, `decisions route` grants one more allowance and Step 13 uses the granted-round rule above. An early `stuck`/`worse` `Try again` while rounds remain (`TEST_ROUNDS <= PAUSE_MAX`) does not prematurely grant an extra allowance. |
| `build.challenge` never raises and scopes strictly to challenge fix groups | Passing `--tier=raised` to `bkit steps finish` for `build-plan-tests` or `build-plan-tasks` exits 2; challenge fix groups (`Challenge round R findings`) record `tier: "normal"` and `trend` (`closing\|stuck\|worse\|unknown`, read from the persisted `challenge-merge` row on resume if `--trend` is omitted); initial plan groups and takeover groups never receive `build.challenge` `tier` or `trend`. |
| Checkers and remediate never raised | `bkit-build-plan-verify`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-debug-failure-remediate`, and `bkit-debug-failure-soak` keep their normal pins on every round. |
| Raised exit 5, 6, or 11 re-ask | When `bkit steps finish --agent=<base> --tier=raised` exits 5, 6, or 11, `reask.agent` returns the resolved `-raised` twin name so the orchestrator re-asks the raised twin rather than downgrading to the normal agent. |
| Invalid status row field values or `--field` bypass | `bkit steps finish` rejects `--trend=first-round` or any value outside `closing\|stuck\|worse\|unknown`, rejects `--tier` outside `normal\|raised` (exit 2), and blocks `trend`/`tier`/`model`/`effort` in `--field` via `CORE_ROW_KEYS`. |
| Missing raised config fails loudly | If `### Raised subagent pins` is absent from `prompts.md`, names an unknown `Model pins from` / `Effort from` agent, or the installed host agent file for the resolved agent is missing when the host is known, the engine exits non-zero naming the missing setting. |
| Provider pin nuances (Google, `ollama`, `opencode-go`) | On OpenCode `ollama`, rendered twins omit `variant:` (`effort: null`, avoiding an OpenCode 2.0 hard error); on `opencode-go`, `gemini-4-argon` `xhigh` clamps to `high`; when a provider's resolved raised `(model, effort)` equals its normal `(model, effort)` (including Google's uniform `gemini-4-neon` default for `gaps-remediate`, where both base and `bkit-build-plan-verify` are `gemini-4-neon` and effort is `medium`), `extendLookupsWithRaised` steps up effort by one tier (`low` → `medium` → `high` → `xhigh`, clamped to the model's effort cap), so `gemini-4-neon medium` → `gemini-4-neon high`. The equal-pick check compares the picks before any provider drops the effort setting. The effort step-up is skipped where the provider writes no effort setting, so `ollama` raised twins carry no `variant:`. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `parseRaisedSubagents` resolves `gaps-remediate` and `diagnose` raised pins from `prompts.md` and steps up effort by one tier (clamped to cap) whenever a provider's raised `(model, effort)` would otherwise equal its normal `(model, effort)` (e.g. Google `gemini-4-neon medium` → `high`) | Unit | `.bkit/core/engine/render/models.test.ts` | 1 |
| `parseRaisedSubagents` fails loudly when raised section or source agent pin is missing | Unit | `.bkit/core/engine/render/models.test.ts` | 1 |
| `extendLookupsWithRaised` compares normal and raised picks before the effort setting is dropped and skips the effort step-up on `ollama`, so its raised agent files carry no `variant:` field | Unit | `.bkit/core/engine/render/models.test.ts` | 1 |
| Raised subagent pins table in `prompts.md` references existing `§ Models` and effort rows | Unit | `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` | 1 |
| Host invocation rewrites transform both normal and raised agent tokens on a `**Subagent:**` line across Cursor, OpenCode, and Antigravity | Unit | `.bkit/core/engine/render/hosts.test.ts` | 2 |
| Host invocation rewrites transform every normal and raised `@bkit-*` token on exit-11 re-ask `invoke` lines across Cursor, OpenCode, and Antigravity | Unit | `.bkit/core/engine/render/hosts.test.ts` | 2 |
| Install renders raised twin agent files matching live `prompts.md` pins across all five hosts and omits `variant:` on OpenCode `ollama` | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| `bkit check` reports zero drift after install with raised twin agent files and preserves non-Claude consumer `Model Overrides` on raised agents without unknown-agent advisories | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| `bkit upgrade --auto-apply` synthesizes raised twins on an existing install and `uninstall.ts` `rerenderOpencodeMirrors` preserves raised twins on provider switch | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| `counters progress selects normal on round one and raises on stuck or worse in all four eligible loops` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `counters progress raises on repeats during closing or unknown after round one` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `counters progress carries a prior raise only into matching owner-granted rounds after the limit` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `counters progress` sums `--gate=build-group-gate` failures with `--loop=verify` and preserves backwards-compatible `--check`/`--fix` calls including `--fix=build-failure-remediate` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `ledgers/status.ts` `fold()` handles mixed historical and new `step-done` rows carrying `trend`, `tier`, `model`, and `effort` without regression | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 3 |
| `counters progress` CLI fails loudly when `prompts.md` omits a raised subagent entry | Integration | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | 3 |
| `steps finish` records `trend`, `tier`, `model`, and `effort` on raised and normal fix-step `step-done` rows | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` records `build.challenge` trend with `tier: "normal"` (including resume fallback via persisted `challenge-merge` row), excludes non-challenge groups, and refuses `--tier=raised` on challenge fix steps | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` returns the `-raised` twin in `reask.agent` on exit 5, 6, and 11 when `--tier=raised` and blocks `--field` overrides on `trend`, `tier`, `model`, and `effort` via `CORE_ROW_KEYS` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` rejects invalid `trend` (such as `first-round`) or `tier` values and fails loudly when raised host pin is missing under isolated host detection | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `decisions counts` recommends `Try again` at the raised tier for `build.tests` `stuck` or `worse` when `ask` is true and limit is not used (`attempt <= max`, keeping `Stop`/`Decide` when `baseCheck` is `all`), and `decisions route` grants allowances on completed fix rounds without prematurely granting on an early `Try again` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| `decisions check` and `pauseDisplay` preserve `one more fix round runs at the raised tier` wording across pause resume, and `decisions counts --loop=fix` (`debugLoopQuestion`) recommends `Try again` at the raised tier when `stuck`/`worse` while rounds remain (keeping `soak` and exhausted limits at `Stop`) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| `bkit loops next` counts fix rounds (`used > limit.max`) for `verify` and `tests`, aligns `pauseAttempt`, and routes `build.tests` `stuck`/`worse` to `fix` when `ask` is false and `pause` when `ask` is true | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 5 |
| Shared Step 9 (`LOOP = verify` or `holistic`) calls `counters progress --loop={LOOP}`, dispatches raised `gaps-remediate` for `tier: "raised"` and the base agent for `tier: "normal"`, and records `trend` and `tier` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `build.tests` Step 12 routes through `bkit loops next --loop=tests` to Step 13 (`fix`), Step 15 (`continue`), or Decision Pause (`pause`) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `build.tests` Step 13 calls `counters progress --loop=tests`, dispatches raised `diagnose` for `tier: "raised"` and the base agent for `tier: "normal"`, keeps `remediate` normal, and records `trend` and `tier` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `build.challenge` records `challenge merge` trend on challenge fix-group `step-done` rows with `tier: "normal"`, excludes non-challenge groups, and never dispatches a raised agent | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `debug.fix` Loop Question raises and continues on `stuck`/`worse` when `ask` is false (without calling `counters progress`), Step 6 calls `counters progress`, dispatches raised `diagnose` for `tier: "raised"` and the base agent for `tier: "normal"`, records `trend` and `tier`, and keeps `remediate` and `debug.soak` unraised | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| steps finish fails before posting tracker comments or appending compaction-advice when installed raised pin is missing | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 10 |
| steps finish converts missing prompts.md raised section into CommandError EXIT.NO instead of uncaught throw | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 10 |
| counters progress keeps fix round one normal with null rowTrend when prior checks ran without a fix round | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 11 |
| counters progress resets repeatTests after a clean holistic PASS and honours explicit --gate in loopTier | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 12 |
| extendLookupsWithRaised resolves effort and clamping against direct raised Model Overrides | Unit | `.bkit/core/engine/render/models.test.ts` | 13 |
| debug Loop Question clears LOOP_RECOMMENDED before decisions counts so non-zero exit fails closed to Stop | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 14 |
| decisions counts --loop=fix words Q1 so yes accepts Try again when recommending a raised attempt | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 15 |
| challenge merge skips challenge-merge append instead of crashing or creating a headless status.jsonl when status.jsonl is absent | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 16 |
| steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1 | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 17 |
| steps finish build-plan-tasks and build-plan-tests refuse --plan paths traversing or symlinked outside cwd | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 18 |
| parseModelOverrides rejects control characters in model overrides and stops at the next heading | Unit | `.bkit/core/engine/render/models.test.ts` | 19 |
| parseRaisedSubagents rejects path-traversing, non-bkit, or base-colliding raised agent names | Unit | `.bkit/core/engine/render/models.test.ts` | 20 |
| rewritePromptFrontmatter rejects line breaks and treats dollar replacement tokens literally | Unit | `.bkit/core/engine/render/hosts.test.ts` | 20 |
| debug.fix Loop Question clears LOOP_RECOMMENDED before error fallback and restricts auto-continue to non-limit fix rounds | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 21 |
| counters progress resets repeatTests after a clean holistic PASS that followed a red-gate rerun | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 23 |
| steps finish build-plan-tasks without --plan refuses to read a symlinked or outside-checkout runPlanPath target | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 24 |
| steps finish CODE_STEPS guard escaping runPlanPath symlinks and refuse uncontained --plan on gaps-remediate | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 25 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

### Breaking Changes

None for external CLI consumers or existing `status.jsonl` files:

- New flags on `bkit counters progress` (`--loop`, `--gate`) and `bkit steps finish` (`--tier`, `--trend`, `--host`) are optional; existing callers keep working unchanged.
- New fields on `step-done` rows (`trend`, `tier`, `model`, `effort`), the additive `raised` boolean on `DecisionCountsLoop`, and the additive `challenge-merge` status row written by `challenge merge` (matching `challenge-gate`) are strictly additive; older logs fold and resume identically.
- **Deliberate workflow behaviour change (owner-approved 2026-12-08 and Gate 1 2026-12-17, `Q5: A`):**
  - In `/bkit-build` Step 8 (`build.verify`) and Step 12 (`build.tests`), loop limits now count fix rounds (`--of=build-plan-gaps-remediate:next` and `--of=build-failure-remediate:next`, matching `build.holistic` Step 10), allowing a third check run after fix round 2 under `maxAttempts: 2` so all four raised loops exercise raised round 2 under shipped defaults. `decisions route` and `decisions counts` (`limitUsed: attemptNum > maxNum`) align to fix-round counting.
  - In `/bkit-build` Step 12 (`build.tests`), when `build.tests.ask` is `false` and `trend` is `stuck` or `worse` before `maxAttempts` is used up, the build no longer pauses at Decision Pause — it raises `bkit-debug-failure-diagnose` and continues to Step 13. When `build.tests.ask` is `true`, it still pauses, with `Try again` (`one more fix round runs at the raised tier`) as the recommended option (unless `baseCheck` proves all failures fail on `dev` too).
  - In `/bkit-debug` § Loop Question (`debug.fix`), `debugLoopQuestion` (`decisions.ts`) and `bkit-debug.md` align with `build.tests`: on `stuck` or `worse` while fix rounds remain, `ask: false` raises and continues to Step 4 → Step 6 instead of auto-stopping, and `ask: true` recommends `Try again` (`one more attempt runs at the raised tier`). `debug.soak` stays unraised and keeps `Stop` recommended.

### Naming Review

- **Rendered raised twin agent names:** `bkit-build-plan-gaps-remediate-raised` and `bkit-debug-failure-diagnose-raised` (carry the standard `bkit-` prefix so existing host orphan cleanup and `bkit uninstall` handle them with zero special-casing).
- **Status row field names (settled in `#1193`, owner 2026-12-08):** `trend` (`closing | stuck | worse | unknown`), `tier` (`normal | raised`), `model`, and `effort` on existing `step-done` rows (engine-internal names `loopTrend`, `roundTrend`, and `"first-round"` stay out of `status.jsonl`), plus additive `raised?: boolean` on `DecisionCountsLoop`, additive `recommended` and `raised` on `debugLoopQuestion` output, and `type: "challenge-merge"` on the merge trend row written by `challenge merge`.
- **CLI flags:** `--loop` and `--gate` on `bkit counters progress`; `--tier`, `--trend`, and `--host` on `bkit steps finish`.
- **Docs section heading:** `### Raised subagent pins` inside `.bkit/core/.bkit/prompts.md` right after `§ Models`.

**Sensitive-file changes:** The earlier confirmations cover the prior plan. This revision needs fresh review. Before the first affected task, verify exact owner approval for each protected change below. Stop before any uncovered edit, including a generated change. Preserve all existing checks, retry limits, permissions and hooks.

- `.bkit/core/engine/commands/workflow/loop-defs.ts` — Task 3 adds `tierStep`/`fixAgent` metadata and `findLoopByCheckFix` (re-exported by `loops.ts`) (owner `"Q212 A"`, https://github.com/cbartens/bkit/issues/1192#issuecomment-8124413501).
- `.bkit/core/engine/commands/workflow/loops.ts` — Task 5 (`Q5 A`) aligns `bkit loops next` fix-round counting (`used > limit.max` for `verify` and `tests`), `pauseAttempt` alignment, and `tests` `limit.ask === false` → `next: "fix"` raise-and-continue (owner `"Q212 A"`, https://github.com/cbartens/bkit/issues/1192#issuecomment-8124413501).
- `.bkit/core/engine/commands/workflow/counters.ts` — Task 3 reads existing limits and grants to select the tier without granting attempts.
- `.bkit/core/engine/commands/workflow/decisions.ts` — Task 4 counts completed fixes for allowances and preserves the exhausted-limit stop.
- `.bkit/core/engine/commands/workflow/steps.ts` — Task 4 validates tier fields and preserves the selected agent on re-asks.
- `.bkit/core/engine/commands/workflow/challenge.ts` — Task 4 records trend for resume without changing verdicts, limits or effort.
- `.bkit/core/workflows/bkit-build.md` — Task 5 changes fix counting, pause routing, dispatch and recording in Steps 7–13 as specified below.
- `.bkit/core/workflows/bkit-debug.md` — Task 6 changes the Loop Question and Step 6 dispatch and recording. Preserve the exhausted-limit and soak routes.
- `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` — Task 1 adds checks for the raised settings and their source rows.
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` — Tasks 5–6 update the Step 12 expectation and add dispatch checks for all five loops.
- `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` — Task 8 refreshes only the approved build workflow output.
- `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt` — Task 8 refreshes only the approved debug workflow output.
- `scripts/gate/bkit-text-ceiling.json` — owner only under Q3. No agent edits this file or runs a command that changes it. No CI, gate configuration, permission or hook changes are proposed beyond the owner’s word-count adjustment.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

### Open Questions

All five Gate 1 questions were resolved by the owner on **2026-12-17** (`Q1: A, Q2: A, Q3: B, Q4: A, Q5: A`; standing Q3 policy recorded in `docs/decisions.jsonl` key `never-recommend-word-neutral-filler-trimming` and `#260`):

- **Q1 — How a workflow reaches the raised model and effort:** → **Resolved (Owner, 2026-12-17): Option A** — render-time raised twin agent files across all five hosts (Claude, Codex, Cursor, OpenCode, and Antigravity) from one shared prompt source and one raised-pins table in `.bkit/core/.bkit/prompts.md`, with zero prompt-body duplication and zero prompt word-count growth.
- **Q2 — Raised model and effort pins on metered gateways:** → **Resolved (Owner, 2026-12-17): Option A** — split model vs effort pin source on metered gateways (`bkit-build-plan-verify` model + `bkit-plan-scope-check` effort for `gaps-remediate-raised`; `bkit-debug-failure-diagnose` model + `bkit-debug-failure-soak` effort for `diagnose-raised`), matching every subscription host verbatim while giving real step-ups on OpenRouter, OpenCode Zen, and OpenCode Go.
- **Q3 — Workflow word counts (owner, 2026-12-17, B):** Read `scripts/gate/bkit-text-ceiling.json` in the build checkout. The reviewed limits are `86042` prompt words and `58512` workflow words. Keep legitimate wording concise under `.bkit/core/.bkit/authoring.md` without cutting filler to offset growth. **If** the workflow count changes → pause before the Group 2 test gate for the owner to run interactive `pnpm bkit:text:ceiling update` for growth or `pnpm bkit:text:ceiling lower` for a decrease. Recheck the current file after any sync.
- **Q4 — Rollout mode for the real-run measurement criterion:** → **Resolved (Owner, 2026-12-17): Option A** — ship raising active on unhelpful rounds once automated tests pass and evaluate real-run pass rate and cost against prior baseline runs using the recorded `trend`, `tier`, `model`, and `effort` status fields.
- **Q5 — Reaching fix round 2 under the current default limits (`maxAttempts: 2`, `ask: false`):** → **Resolved (Owner, 2026-12-17): Option A** — align `build.verify` Step 8 and `build.tests` Step 12 to count fix rounds matching `build.holistic`, and align `debug.fix` Loop Question with `build.tests` so a `stuck` or `worse` round 2 raises and continues when `ask: false` and recommends `Try again` at the raised tier when `ask: true` while rounds remain. Tasks 4, 5, and 6 below reflect this ruling.

### Assumptions

- **Assumption:** Prerequisite `#907` (drop legacy `STANDARD`/`PIVOT`/`FINAL` strategy labels) is already merged on this branch (`repeatTests` is live in `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/workflows/bkit-build.md`, and `.bkit/core/workflows/bkit-debug.md`) → if `#907` were reverted, `status route` and `counters progress` would diverge from the prompt retry rules.
- **Assumption:** Host detection via `hostChat` (with an optional `--host` / test-isolated seam in `steps.ts`) identifies the active host at `steps finish` time (`steps.ts:2182`) and reads installed host pins via `configuredModel(top, platform, agent)` (`render/models.ts:435`) → if `hostChat` returns `"unknown"`, `model` and `effort` record `null`; when the host is known and its installed agent file is missing, `steps finish` fails loudly, and unit tests must isolate host env vars and `ps` ancestry so host-hosted `vitest` runs do not fail on temp fixtures.
- **Assumption:** `## Model Overrides` in `.bkit/core/.bkit/prompts.md:689` stays non-Claude (overriding `openai`, `google`, `cursor`, `openrouter`, `ollama`, `opencode-zen`, and `opencode-go`, including raised twins on those providers, while Claude base and raised twin pins come strictly from `prompts.md` `§ Models` + `### Raised subagent pins`) → if Claude overrides via `## Model Overrides` were expected, all 40 base Claude agents and `prompts.md:689` would need separate scope-approved changes.
- **Assumption:** Open deferral `1216-holistic-fix-edits-challenge-out-of-goal-bkit-core-engine-commands-workflow-counters-ts-514-ef41d8cb` stays deferred — because `SOURCE_PATHS` in `open-decision.ts` excludes `docs/plans/**`, a plan-only `build.verify` or `build.holistic` fix that reduces failures currently computes `codeChanged: false` and `trend: "stuck"`, which triggers a raised round on the next attempt → if plan-only fixes should read `closing` instead of raising, resolve that deferral separately.
- **Assumption:** Single-source twin rendering satisfies all five hosts' agent loaders (`.claude/agents/*.md`, `.codex/agents/*.toml`, `.cursor/agents/*.md`, `.opencode/agents/*.md`, `.agents/plugins/bkit/agents/*.md`) → if any host CLI validates agent names against an external static catalog rather than its agents directory, twin invocation on that host would fail until registered.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest change — per-call model/effort override on `build.verify` / `build.holistic` only (Claude & Antigravity):**
   - **What it does:** Leave Codex, Cursor, OpenCode, `build.tests`, `debug.fix`, and `build.challenge` unchanged, and pass inline `model`/`effort` tool parameters on Claude (`Agent`) and Antigravity (`swarm`) when `bkit-build-plan-gaps-remediate` stalls.
   - **What it leaves out and gives up:** Drops host parity across Codex, Cursor, and OpenCode (where per-call overrides are unconfirmed), leaves `build.tests` and `debug.fix` diagnosis unraised, drops `build.challenge` trend recording, and omits `#1193` `trend`/`tier`/`model`/`effort` row fields.
   - **Disposition:** Rejected — **Decision order step 1** (owner 2026-12-08 decisions widened scope to all five loops with cross-host parity and `#1193` status-row telemetry).

2. **Duplicate `.bkit/core/prompts/*-raised.md` source files vs render-time twin synthesis (Selected: render-time twin synthesis):**
   - **Duplicate source files:** Copy `bkit-build-plan-gaps-remediate.md` and `bkit-debug-failure-diagnose.md` into two new source files under `.bkit/core/prompts/` with raised frontmatter and duplicate rows in `prompts.md` § Models and § Model Presets.
   - **Render-time twin synthesis (Recommended):** Keep one source file per role in `.bkit/core/prompts/`, declare the raised mapping in `.bkit/core/.bkit/prompts.md` `### Raised subagent pins` (referencing `§ Models` and `§ Effort tiers`), and have all five host install modules synthesize the twin agent files (`.claude/agents/*-raised.md`, `.codex/agents/*-raised.toml`, `.cursor/agents/*-raised.md`, `.opencode/agents/*-raised.md`, `.agents/plugins/bkit/agents/*-raised.md`) with identical bodies and raised pins.
   - **Disposition:** Render-time twin synthesis selected — **Decision order step 5** (fewest moving parts and lowest maintenance cost: zero prompt-body duplication, zero drift between normal and raised instructions, zero growth against the prompt word ceiling, and identical runtime twin files on all five hosts). Confirmed by the owner as `Q1: A` on 2026-12-17.

3. **New CLI command (`bkit loops tier` / `bkit tiers`) vs extending `bkit counters progress` and `bkit steps finish` (Selected: extend existing commands):**
   - **New CLI command:** Introduce a separate CLI noun/verb to compute raised tier and resolve host pins.
   - **Extend existing commands (Recommended):** Extend `bkit counters progress` (add `--loop=<verify|holistic|tests|fix>` and `--gate=<step>`, returning `rowTrend`, `repeatTests`, `alreadyRaised`, `tier`, `agent`), `bkit challenge merge` (persist `challenge-merge` trend row), and `bkit steps finish` (add `--tier=<normal|raised>`, `--trend=<closing|stuck|worse|unknown>`, and `--host=<platform>`, auto-resolving `model` and `effort` via `configuredModel`).
   - **Disposition:** Extend existing commands selected — **Decision order step 5** (`Improve over duplicate`: `counters progress` already owns `loopProgress`, `steps finish` already writes `step-done` rows, `configuredModel` already reads all five host agent formats, and persisting `challenge-merge` rows + leaf `plan-blocks.ts` avoids both new CLI nouns and ESM import cycles between `steps.ts` and `challenge.ts`).

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| `debug.soak` (already Opus xhigh), `ship.merge` (no agent; a red CI run goes to `/bkit-debug`) and `design.grill` (questions to the owner, not fixes) | `Exempt`: explicitly excluded by issue `#1192` § Constraints and non-goals — soak is already at top tier, `ship.merge` has no fix agent, and `design.grill` asks questions rather than applying fixes | Not planned for fix-loop raising |
| No voting between several cheap agents — in the paper, several cheap models answer the same item and the gate checks whether they agree; that needs one right answer to agree on, which a multi-file fix does not have | `Exempt`: explicitly excluded by issue `#1192` § Constraints and non-goals — multi-file fixes lack a single exact answer to vote on | Separate research issue if revisited |
| No swarm layer or strategy search — the paper's shared signal store and its automatic tuning of strategy settings are out of scope | `Exempt`: explicitly excluded by issue `#1192` § Constraints and non-goals — high complexity for at most ~1.2 points reported in the paper | Separate research issue if revisited |
| Not the manager's unstick — `#1188` covers a stuck worker in a managed run, after a loop's rounds are used up; this issue acts earlier, inside the loop, and needs no manager | `Exempt`: explicitly excluded by issue `#1192` § Constraints and non-goals — tracked independently in `#1188` | `#1188` |
| Cheaper re-check after a fix round when the loop is closing (2026-12-08 issue comment proposal to lower `bkit-build-plan-verify` on `closing` re-checks) | `Exempt`: separate owner-decision proposal requiring a side-by-side verify trial before changing quality-gate pins, and `#1192` constrains "Raise the fixer, never the checker" | New trial / follow-up issue if owner approves the proposal |
| Extending consumer `## Model Overrides` (`anthropic`) to all 40 normal Claude subagents in `install.ts` / `claude.ts` | `Exempt`: outside `#1192`, which only requires raised fix-loop twin settings and non-Claude provider override parity (preserving `prompts.md:689`) | Separate follow-up issue if Claude `Model Overrides` is ever requested |
| Adding a raised-vs-normal pass-rate and cost report section to `bkit stats` (`.bkit/stats.md`) and `run-facts.ts` | `Exempt`: `#1192` and `#1193` specify recording `trend`, `tier`, `model`, and `effort` on `step-done` rows; report aggregation waits until real runs populate raised rows | Follow-up `bkit stats` issue once real runs populate raised-round rows |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Add a raised-vs-normal pass-rate and cost breakdown table to `bkit stats` (`.bkit/stats.md`) and `run-facts.ts` (`outcome.build` / `outcome.debug`) | `#1192` SC4, `#1193`, `.bkit/core/engine/commands/stats.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts` | Reads the `trend`, `tier`, `model`, and `effort` fields this plan writes onto `step-done` rows | Keep deferred until real runs populate raised-round rows so the report aggregates real data |
| Route wrong-locator planned tests in `build.verify` back to `bkit-build-plan-tests` instead of looping through `bkit-build-plan-gaps-remediate` | `docs/failures.jsonl` key `build-verify-no-route-for-wrong-planned-test` (OPEN) | `.bkit/core/workflows/bkit-build.md` Step 9 (Task 5) | Keep deferred — distinct verification-routing defect unrelated to tier raising |
| Trial lowering `bkit-build-plan-verify` effort/model on `closing` re-checks | `#1192` comment 2026-12-08 (`Proposal: the re-check after a fix round runs cheaper when the loop is closing`) | `loopTrend` signal in `bkit-build.md` Steps 8 and 10 (Task 5) | Keep deferred — requires side-by-side quality-gate evidence before changing checker pins |
| Track non-tick plan-file edits separately in `counters.ts` `loopProgress` so plan-only verify/holistic fixes that reduce failures report `closing` instead of `stuck` | `docs/deferrals.jsonl` key `1216-holistic-fix-edits-challenge-out-of-goal-bkit-core-engine-commands-workflow-counters-ts-514-ef41d8cb` (OPEN, MEDIUM) | `.bkit/core/engine/commands/workflow/counters.ts:514` (Task 3) | Keep deferred — needs owner design decision on `SOURCE_PATHS` vs `sourceChangedSinceVerify` |
| Treat `source: "ci"` rounds with different `ciGeneration` values as distinct scopes in `counters.ts` `loopProgress` so flaky CI re-runs do not read `closing` | `docs/deferrals.jsonl` key `912-debug-loop-question-challenge-low-bkit-core-engine-commands-workflow-counters-ts-435` (OPEN, LOW) | `.bkit/core/engine/commands/workflow/counters.ts:435` (Task 3) | Keep deferred — separate low-severity `counters.ts` fix |
| Update `counters.ts` `trendLine` on `closing` when `codeChanged === null` so it does not claim `"and the code changed"` | `docs/deferrals.jsonl` key `912-debug-loop-question-challenge-low-bkit-core-engine-commands-workflow-counters-ts-470` (OPEN, LOW) | `.bkit/core/engine/commands/workflow/counters.ts:470` (Task 3) | Keep deferred — separate low-severity prose fix |
| Resolve `debug-run-tests`'s transitive `parentSha` dedup dependency in `bkit-debug.md` / `ledgers/status.ts` without re-adding a `chore(...)` commit | `docs/deferrals.jsonl` key `58-debug-run-tests-parentsha-advances-only-transitively` (OPEN, LOW) | `.bkit/core/workflows/bkit-debug.md` (Task 6), `.bkit/core/engine/ledgers/status.ts` (Task 3) | Keep deferred — needs design decision against KN-26 |

## Security & Privacy

- [ ] **User Input** — `--loop`, `--tier`, `--trend`, and `--host` CLI arguments are validated against strict allowlists (`LOOPS`, `normal|raised`, `closing|stuck|worse|unknown`, known platforms) rejecting invalid inputs with exit 2; `trend`, `tier`, `model`, and `effort` are added to `CORE_ROW_KEYS` so `--field` cannot bypass validation; `parseRaisedSubagents` accepts only agents present in `§ Models`; `configuredModel` enforces `/^[\w.-]+$/` before path resolution.
- [ ] **Tool & Permission Boundaries** — Render-time twin synthesis copies `tools:`, `permissionMode:`, `maxTurns:`, and `autoCompactWindow` verbatim from the base prompt source, changing only `name`, `model`, and `effort`/`variant`/`model_reasoning_effort`. No hook, guardrail, or permission file is modified, so all five hosts' guardrails and GateGuard hooks apply identically to raised twin agents.
- [ ] **PII / Secrets / Routes / DB** — Not applicable: no new API routes, DB tables, secrets, env vars, PII, webhooks, redirects, or network egress are added; all reads and writes are local repository files and `status.jsonl`.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** Verified `pnpm` `10.34.9`, `Node` `v24.22.0`, `git` `2.56.0`. No new dependencies required.
- [ ] **Dependency Versions:** Ran `pnpm bkit:deps:outdated` (load 7.34 < 10). 9 packages have newer versions on npm (`@vitest/coverage-v8` 5.1.0→5.1.2, `oxlint-tsgolint` 7.0.2006→7.0.2009, `vitest` 5.1.0→5.1.2, `lint-staged` 17.6.0→17.7.0, `oxlint` 1.92.0→1.97.0, `prettier` 3.9.10→3.10.2, `@types/node` 24.19.2→26.6.11, `cross-spawn` 7.1.2→8.0.0, `vite` 6.4.5→8.4.2). None block the build or affect the runtime CLI/test stack.
- [ ] **Existing-Solution Search (reuse over duplicate):** Completed across `docs/capabilities.md`, `docs/architecture.md`, `render/models.ts`, `render/hosts.ts`, `install/modules/*`, `commands/install/{install,upgrade,uninstall}.ts`, `commands/workflow/{loops,counters,plan-blocks,challenge,steps,decisions,status,run-facts}.ts`, and `ledgers/status.ts`. All capabilities extend existing modules (`Reuse Inventory` below — zero new source files).
- [ ] **User Context:** Owner 2026-12-08 decisions on `#1192` and `#1193` are captured in `plan-input-1.md`, and owner Gate 1 rulings (`Q1: A, Q2: A, Q3: B, Q4: A, Q5: A`) were confirmed on 2026-12-17. Note: `plan-related-issues.md` returned `Search unavailable.`, so related-issue cross-referencing covered the issues named in `plan-input-1.md` (`#907` already merged; `#1188`, `#1193`, `#1197`, `#1097`, `#1108` open, none blocking `#1192`; completing `#1192` discharges open deferral `1188-fix-loop-tier-raising-1192`).
- [ ] **Project Context:** Read `AGENTS.md`, `GEMINI.md`, `.agents/rules.md`, `.agents/docs.md`, `.bkit/core/.bkit/{prompts,providers,workflows,authoring,jsonl}.md`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`, and key `docs/knowledge.jsonl` / `docs/decisions.jsonl` constraints (`workflow-ledgers-importing-tests-closes-a-steps-cycle`, `never-recommend-word-neutral-filler-trimming`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, `bkit-generate-graph-refresh-reads-index-not-worktree`).
- [ ] **Project Documents:** Read and assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/capabilities.md`, `docs/data-schema.md`, and `docs/observability.md`.
- [ ] **Prerequisite Plans:** `#907` (drop legacy strategy labels) is already merged on this branch (`repeatTests` live in `ledgers/status.ts` and `status.ts`). `#1193` field names (`trend`, `tier`, `model`, `effort` on `step-done`) are settled (owner 2026-12-08). No blocking prerequisite plans remain open.

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable — no new secrets, tokens, or environment variables.
- [ ] **Schema State:** Confirmed against `docs/data-schema.md` and `.bkit/core/engine/ledgers/status.ts` (`Step` and `DecisionCountsLoop` types). Adding optional additive fields (`trend`, `tier`, `model`, `effort` on `Step`; `raised` on `DecisionCountsLoop`) and the additive `challenge-merge` row in `status.jsonl` requires no migration and preserves backward compatibility with historical status logs.
- [ ] **Architecture & UI:** Confirmed against `docs/architecture.md`. No UI changes; all edits stay within existing engine modules (`render/`, `install/modules/`, `commands/install/`, `commands/workflow/`) and shipped `.bkit/core/` workflows/docs.
- [ ] **Observability:** Confirmed against `docs/observability.md`. Fix-step `step-done` rows gain `trend`, `tier`, `model`, and `effort` per `#1193`, using existing `hostChat` and `configuredModel` primitives; missing raised config fails loudly via `CommandError` / thrown error with diagnostic log output.
- [ ] **Deployments & Setup:** Not applicable — no CI workflow, deployment, or infrastructure changes.
- [ ] **Notifications:** Not applicable — no alerts, toasts, or external notifications added.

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
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § Install Lifecycle, § File placement | covered | No documentation gap. Extend existing modules and render from this worktree's built package. Task 4 uses leaf `plan-blocks.ts` and persisted `challenge-merge` rows to avoid the command import cycle. |
| Technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | No documentation gap. Use TypeScript ESM and Vitest, regenerate the CLI reference in Task 4, and build and verify this worktree's executable in Task 8. |
| Security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Input validation, § Word ceiling update | covered | No documentation gap. Tasks 1–4 validate pins and row fields. Task 2 preserves base tools and permissions. Tasks 5–6 retain the owner-only ceiling-update stop. |
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Which tier does a behaviour need?, § Integration, § Test first | covered | No documentation gap. Keep all 27 planned tests and real filesystem/CLI boundaries, fix affected existing tests within their task, and run the full gates in Task 8. |
| Capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` (engine capability register) | covered | Anchors `Reuse Inventory`; update entries in Task 7 and refresh worktree graph in Task 8 (`bkit-generate-graph-refresh-reads-index-not-worktree`). |
| Data Schema | `docs/data-schema.md` | yes | `docs/data-schema.md`, `.bkit/core/engine/ledgers/status.ts` (`Step`, `DecisionCountsLoop`) | covered | Add optional `trend`, `tier`, `model`, `effort` on `Step`, optional `raised` on `DecisionCountsLoop`, and additive `challenge-merge` row; update `docs/data-schema.md` in Task 7. |
| Observability | `docs/observability.md` | yes | `docs/observability.md` (`hostChat`, `configuredModel`, status rows) | covered | Record host-native `model`/`effort` on fix-step `step-done` rows per `#1193`; fail loudly on missing raised pins; update `docs/observability.md` in Task 7. |
| UI Design | `docs/design.md` | no — CLI/engine/workflow change only | none | n/a | None. |
| Deployments | `docs/deployments.md` | no — no CI/CD or release workflow changes | none | n/a | None. |
| Setup / Noise | `docs/setup.md`, `docs/noise.md` | no — no local stack or alert-noise changes | none | n/a | None. |
| Shipped Catalogs | `.bkit/core/.bkit/{prompts,providers,workflows,authoring,jsonl}.md` | yes | `.bkit/core/.bkit/prompts.md` (`§ Models`, `§ Effort tiers`, `§ Model Overrides`), `providers.md`, `workflows.md`, `authoring.md`, `jsonl.md` | covered | Drives Q2 (`bkit-build-plan-verify` + `bkit-plan-scope-check` for `gaps-remediate-raised`; `bkit-debug-failure-diagnose` + `bkit-debug-failure-soak` for `diagnose-raised`), keeps `§ Model Overrides` non-Claude (`prompts.md:689`), and embeds `authoring.md` + `.bkit/instructions.md` hand-edit rules in Tasks 1, 5, 6, and 7. |

## Data Schema Integration

All persistence uses existing `status.jsonl` rows (`step-done`, `decision-counts`, plus additive `challenge-merge` matching `challenge-gate`; no new ledger file and no `package.json` schema change) and a new markdown table in `.bkit/core/.bkit/prompts.md`.

### Data Schema Usage

- **Input (Read):** `status.jsonl` `step-done` (`Step`), `allowance-granted`, `challenge-merge`, and `decision-counts` (`DecisionCountsRow`) rows in `.bkit/core/engine/ledgers/status.ts`, read by `counters.ts` (`loopProgress`, `alreadyRaised`), `status.ts` (`repeatTests`), `challenge.ts` (`roundTrend`), `steps.ts` (challenge resume trend), `decisions.ts` (`pauseDisplay`), and `run-facts.ts` (`buildBlock`, `hostChat`).
- **Input (Read):** `.bkit/core/.bkit/prompts.md` (`§ Models`, `§ Effort tiers`, `### Raised subagent pins`, `§ Model Overrides`), read by `render/models.ts` during install, upgrade, uninstall, check, `counters progress`, and `steps finish`.
- **Input (Read):** Installed host agent files (`.claude/agents/*.md`, `.codex/agents/*.toml`, `.cursor/agents/*.md`, `.opencode/agents/*.md`, `.agents/plugins/bkit/agents/*.md`), read by `render/models.ts` `configuredModel(root, platform, agent)`.
- **Output (Write):** `status.jsonl` `step-done` rows (written by `steps.ts`), `decision-counts` rows (written by `decisions.ts`), and `challenge-merge` rows (written by `challenge.ts`).

### Data Schema Changes

- **MODIFY `Step` in `.bkit/core/engine/ledgers/status.ts` (`step-done` rows, per `#1193` owner decision 2026-12-08):**
  - `trend?: "closing" | "stuck" | "worse" | "unknown"` — present on fix rounds after round 1 (`build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`, `build-failure-diagnose`, `debug-failure-diagnose`, and challenge fix-group `build-plan-tests` / `build-plan-tasks`); omitted on round 1 (`first-round` is engine-internal only).
  - `tier?: "normal" | "raised"` — record the actual dispatch on each fix round per § Process Sketch, including `normal` for every challenge fix group.
  - `model?: string | null` — installed host model ID that ran the round, read via `configuredModel` as the host names it.
  - `effort?: string | null` — installed host effort/variant string (`effort`, `model_reasoning_effort`, or `variant`) as the host names it (`null` when host omits effort, e.g. Ollama).
- **MODIFY `DecisionCountsLoop` in `.bkit/core/engine/ledgers/status.ts`:**
  - `raised?: boolean` — additive optional flag persisted by `decisions counts` when recommending `Try again` at the raised tier so `pauseDisplay` / `decisions check` renders `"one more fix round runs at the raised tier"` identically on resume.
- **ADD `ChallengeMergeRow` (`type: "challenge-merge"`) in `.bkit/core/engine/ledgers/status.ts` / `challenge.ts`:**
  - `{ type: "challenge-merge", workflow: "build", at, round: number, trend?: "closing" | "stuck" | "worse" | "unknown", inGoalCounts?: string }` — appended by `challenge merge` on non-validate merges (matching `challenge-gate`) so `steps finish` reads challenge round trend on resume without importing `challenge.ts`.
- **Backward compatibility:** All fields and rows are strictly additive; historical `status.jsonl` files without these fields fold and resume identically without migration.
- **ADD `### Raised subagent pins` table in `.bkit/core/.bkit/prompts.md`:** Columns `Base agent | Raised agent | Model pins from | Effort from` placed inside `bkit:start`/`bkit:end` right after `§ Models`. Parsed strictly by `parseRaisedSubagents`; missing section, empty table, or unknown source agent throws loudly.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Raised-pin parsing and host model/effort resolution | `.bkit/core/engine/render/models.ts` | Read `docs/capabilities.md` and `render/models.ts`; `git grep -l parseModelLookup` | `parseModelLookup`, `buildOpencodeModelLookup`, `buildAntigravityModelLookup`, `parseEffortMap`, `applyModelOverrides`, `unknownModelOverrides`, `configuredModel` — covers base tables, missing raised table parser | EXTEND | Add `parseRaisedSubagents`, `parseAnthropicModelLookup`, `parseAgentEffortLookup`, and `extendLookupsWithRaised`; reuse `configuredModel` across all 5 hosts |
| Multi-agent `**Subagent:**` and exit-11 re-ask invocation rewrites | `.bkit/core/engine/render/hosts.ts` | Read `render/hosts.ts:350-440, 570-660` | `rewriteInvocations`, `applyT2`, `applyOpencodeToolRewrites`, `applyAntigravityToolRewrites` — rewrites single `@agent` on `**Subagent:**` and single `invoke \`@bkit-*\``, misses second token on both lines | EXTEND | Rewrite every backticked `@bkit-*` token on `**Subagent:**` and exit-11 re-ask `invoke` lines across Cursor, OpenCode, and Antigravity; add `rewritePromptFrontmatter` |
| Per-host twin agent rendering, orphan tracking, upgrade, and surgical uninstall | `.bkit/core/engine/install/modules/index.ts` (plus 5 host modules and `commands/install/{install,upgrade,uninstall}.ts`) | Read `install/modules/{index,claude,codex,cursor,opencode,antigravity}.ts` and `commands/install/{install,upgrade,uninstall}.ts` | `run*Module`, `listRenderedOutputs`, `runInstall`, `runUpgradeCommand`, `rerenderOpencodeMirrors` — renders 40 base agents, missing raised twins | EXTEND | Synthesize raised twin files from base prompt + raised lookups at render time across all 5 hosts; wire `install.ts`, `upgrade.ts`, and `uninstall.ts` (`rerenderOpencodeMirrors`) identically; keep `unknownModelOverrides` parity in `bkit check` (`dryRun: true`) |
| `status.jsonl` row types (`Step`, `DecisionCountsLoop`, `ChallengeMergeRow`) | `.bkit/core/engine/ledgers/status.ts` | Read `ledgers/status.ts:270-310, 685-730` | `Step`, `DecisionCountsLoop`, `fold()` — closed `Step` type lacks `trend`/`tier`/`model`/`effort`; `DecisionCountsLoop` lacks `raised` | EXTEND | Add optional additive fields to `Step` and `DecisionCountsLoop` plus `ChallengeMergeRow` so `counters.ts`, `steps.ts`, `challenge.ts`, and `decisions.ts` typecheck without casts |
| Fix-loop metadata and tier resolution (`trend`, `repeatTests`, post-limit grants) | `.bkit/core/engine/commands/workflow/loops.ts`, `.bkit/core/engine/commands/workflow/counters.ts` | Read `commands/workflow/{loops,counters,status}.ts` and `ledgers/status.ts` | `LOOPS`, `loopGateStep`, `fixTestStep`, `gatedCheckStep`, `loopProgress`, `loopTrend`, `countersCommand.verbs.progress`, `repeatTests` — computes trend/repeat tests, missing `tier`/`agent` resolution | EXTEND | Add `fixAgent`/`tierStep` and `findLoopByCheckFix` (matching both `build-failure-diagnose` and `build-failure-remediate`) to `loops.ts`; add `--loop`, `--gate`, `rowTrend`, `repeatTests`, `alreadyRaised`, `tier`, `agent` to `counters progress` |
| Challenge fix-group detection and cycle-free trend persistence | `.bkit/core/engine/commands/workflow/plan-blocks.ts`, `.bkit/core/engine/commands/workflow/challenge.ts` | Read `plan-blocks.ts:1-70` and `challenge.ts:355-415, 560-585, 860-1050` | `challengeGroupTitle`, `isEngineAppendedGroupTitle` (`plan-blocks.ts`), `roundTrend`, `challenge-gate` row append (`challenge.ts`) — `roundTrend` is private and importing `challenge.ts` from `steps.ts` closes an ESM cycle | EXTEND | Add pure leaf `challengeGroupRound(title)` in `plan-blocks.ts`; append `challenge-merge` row with `round` and `trend` from `challenge merge` in `challenge.ts` |
| Recording `trend`, `tier`, `model`, `effort` on `step-done` rows | `.bkit/core/engine/commands/workflow/steps.ts` | Read `commands/workflow/{steps,run-facts}.ts` and `render/models.ts` | `stepsCommand.verbs.finish`, `writeStepRow`, `CORE_ROW_KEYS`, `hostChat`, `configuredModel` — writes `step-done` rows, missing `--tier`/`--trend` and raised `reask.agent` | EXTEND | Add validated `--tier`/`--trend`/`--host`, guard `CORE_ROW_KEYS`, return `-raised` in `reask.agent`, read `model`/`effort` via `hostChat` + `configuredModel`, and resolve challenge fix-group resume trend from `challenge-merge` rows without importing `challenge.ts` |
| `build.tests` / `debug.fix` stuck/worse pause recommendations, resume display, and fix-round allowance counting | `.bkit/core/engine/commands/workflow/decisions.ts` | Read `commands/workflow/decisions.ts:190-335, 710-865, 1680-1745` | `decisionsCommand.verbs.counts`, `decisionsCommand.verbs.route`, `debugLoopQuestion`, `pauseDisplay`, `loopQuestionLines` — hardcodes `FIXED_EFFECTS["Try again"]`, recommends `Decide`/`Stop` on `stuck`/`worse`, uses check-counted `verify`/`tests` allowances, and checks `attemptNum >= maxNum` | EXTEND | Update `limitUsed` to `attemptNum > maxNum` for `:next` fix rounds; align `decisions route` to completed fix rounds (`build-plan-gaps-remediate`, `build-failure-remediate`) so early `Try again` does not prematurely grant allowances; recommend `Try again` with `raised: true` for `build.tests` and `debug.fix` `stuck`/`worse` while rounds remain (`baseCheck.verdict !== "all"`), persisted via `DecisionCountsLoop.raised` for `decisions check` resume |

## Architecture & Component Changes

Zero `[NEW]` source files and zero `[DELETE]` files — all changes extend existing engine modules, shipped workflows, and documentation:

- **`[MODIFY]` `.bkit/core/.bkit/prompts.md`:** Add `### Raised subagent pins` table right after `§ Models` (`bkit-build-plan-gaps-remediate` → `bkit-build-plan-gaps-remediate-raised` with `Model pins from` = `bkit-build-plan-verify` and `Effort from` = `bkit-plan-scope-check`; `bkit-debug-failure-diagnose` → `bkit-debug-failure-diagnose-raised` with `Model pins from` = `bkit-debug-failure-diagnose` and `Effort from` = `bkit-debug-failure-soak` per Q2 Option A), a per-host normal-vs-raised summary table, and `Model Overrides` guidance for non-Claude providers targeting raised twins (keeping `prompts.md:689` intact: Claude pins are not overridable via `## Model Overrides`).
- **`[MODIFY]` `.bkit/core/engine/render/models.ts`:** Add `RaisedSubagentSpec`, `parseRaisedSubagents(promptsMdPath)` (strict parse, throws on missing section/table/unknown agent — zero hardcoded defaults), `parseAnthropicModelLookup(promptsMdPath)`, `parseAgentEffortLookup(promptsMdPath)`, and `extendLookupsWithRaised(...)` (resolving raised pins per provider; honoring consumer `## Model Overrides` on non-Claude source agents and direct overrides on raised twin names, while leaving Claude pins strictly driven by `prompts.md` `§ Models`).
- **`[MODIFY]` `.bkit/core/engine/render/hosts.ts`:** Update `rewriteInvocations` (Cursor, OpenCode) and `applyAntigravityToolRewrites` (Antigravity) so every backticked `` `@(bkit-[a-z0-9-]+)` `` on BOTH `**Subagent:**` lines and exit-11 re-ask `invoke` lines is rewritten (not only the first match), while preserving gate checklists and prose. Add `rewritePromptFrontmatter(content, { name, model, effort })` for host twin synthesis.
- **`[MODIFY]` `.bkit/core/engine/install/modules/{index,claude,codex,cursor,opencode,antigravity}.ts` and `.bkit/core/engine/commands/install/{install,upgrade,uninstall}.ts`:** Add optional `raisedSubagents`, `anthropicModelLookup`, and `raisedEffortLookup` to `ModuleContext` (tolerating direct unit-test harnesses that omit them while real `install`, `upgrade`, and `uninstall` `rerenderOpencodeMirrors` always populate them); include raised twin names in `unknownModelOverrides` known set (applying during `bkit check` `dryRun: true` as well); synthesize twin files (`bkit-build-plan-gaps-remediate-raised`, `bkit-debug-failure-diagnose-raised`) on all five hosts (omitting `variant:` on OpenCode `ollama`), registering twins in each module's `sourceSet` (`listRenderedOutputs` already scans `bkit-*` dynamically).
- **`[MODIFY]` `.bkit/core/engine/ledgers/status.ts`:** Add optional additive `trend`, `tier`, `model`, and `effort` to `export type Step`, optional `raised?: boolean` to `export type DecisionCountsLoop`, and `ChallengeMergeRow` (`type: "challenge-merge"`).
- **`[MODIFY]` `.bkit/core/engine/commands/workflow/loops.ts`:** Add `tierStep` and `fixAgent` fields to `FixLoop` (`verify` → `build-plan-gaps-remediate` / `bkit-build-plan-gaps-remediate`; `holistic` → `build-plan-gaps-remediate-holistic` / `bkit-build-plan-gaps-remediate`; `tests` → `build-failure-diagnose` / `bkit-debug-failure-diagnose`; `fix` → `debug-failure-diagnose` / `bkit-debug-failure-diagnose`; `soak` → `undefined`) and export `findLoopByCheckFix(workflow, check, fix)` matching `LOOPS.tests` for both `build-failure-diagnose` and `build-failure-remediate`.
- **`[MODIFY]` `.bkit/core/engine/commands/workflow/counters.ts`:** Extend `counters progress` as specified in Task 3. Keep `alreadyRaised` as history. Only a matching post-limit grant lets that history affect dispatch.
- **`[MODIFY]` `.bkit/core/engine/commands/workflow/plan-blocks.ts` & `.bkit/core/engine/commands/workflow/challenge.ts`:** Add pure leaf `challengeGroupRound(title)` in `plan-blocks.ts` matching `/^Challenge round (\d+) findings$/`. In `challenge.ts` (`challenge merge`), append a `challenge-merge` status row (`{ type: "challenge-merge", workflow: "build", at, round, trend?, inGoalCounts? }`) to `status.jsonl` on non-validate merges so `steps.ts` never imports `challenge.ts` (avoiding the `steps -> challenge -> tests -> steps` ESM TDZ cycle).
- **`[MODIFY]` `.bkit/core/engine/commands/workflow/steps.ts`:** Add optional `--tier=<normal|raised>`, `--trend=<closing|stuck|worse|unknown>`, and `--host=<platform>` flags to `stepsCommand.verbs.finish`. Validate enums strictly (exit 2 on `first-round` or unknown values); add `trend`, `tier`, `model`, and `effort` to `CORE_ROW_KEYS` so `--field` cannot bypass validation; refuse `--tier=raised` on `build-plan-tests` / `build-plan-tasks`. Keep `--agent=<base>` for `promptHeader(agent)` while emitting the resolved `-raised` twin in `reask.agent` on exits 5, 6, and 11 when `--tier=raised`. Resolve `{ model, effort }` via `--host` / `hostChat` + `configuredModel` (failing loudly when host is known and installed agent file is missing). For `build-plan-tests` / `build-plan-tasks`, inspect the group heading via `parsePlanBlocks` + `challengeGroupRound` (using `--plan` or `runPlanPath`): skip challenge tagging on initial and takeover groups; on `Challenge round R findings` groups, record `tier: "normal"`, `model`, `effort`, and `trend` (from `--trend`, or read from the active run's latest `challenge-merge` row for `round === R` on resume when `R >= 2`).
- **`[MODIFY]` `.bkit/core/engine/commands/workflow/decisions.ts`:**
  - `decisionsCommand.verbs.counts`, `pauseDisplay`, and `loopQuestionLines`: align `limitUsed` to `attemptNum > maxNum` (matching `:next` fix-round counting across `verify`, `holistic`, and `tests`); for `loop.point === "tests"` when `!limitUsed && (p.trend === "stuck" || p.trend === "worse") && baseCheck?.verdict !== "all"`, persist `raised: true` on `DecisionCountsLoop` and render `Try again — one more fix round runs at the raised tier` (`Recommended: A) Try again — step 2: ...`) on both initial pause and `decisions check` resume.
  - `decisionsCommand.verbs.route` (`lines 1694-1725`): count completed fix rounds (`build-plan-gaps-remediate` for `verify`, `build-failure-remediate` for `tests`, matching `build-plan-gaps-remediate-holistic` for `holistic`) and pass the completed fix-round count to `grantLoopAllowance` so an early `stuck`/`worse` `Try again` before the limit is used up does not prematurely grant an allowance.
  - `debugLoopQuestion` (`lines 230-276`): for `loop.point === "fix"` when `!limit && (p.trend === "stuck" || p.trend === "worse")`, emit `recommended: "Try again"` and `raised: true`, render `B) Try again — one more attempt runs at the raised tier` and `Recommended: B) Try again — step 2: ...`; keep `debug.soak` and exhausted limits (`limit === true`) at `Recommended: A) Stop` (`raised: false`).
- **`[MODIFY]` `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, and `.bkit/instructions.md`:**
  - `bkit-build.md` Limits (`line 113`), Decision Pause (`line 234`), Step 8 (`build.verify`), and Step 12 (`build.tests`): align `build.verify` Step 8 (`--of=build-plan-gaps-remediate:next`) and `build.tests` Step 12 (`--of=build-failure-remediate:next`) to fix-round counting matching `build.holistic` Step 10 (removing `or VERIFY_ROUNDS = PAUSE_MAX` and `or TEST_ROUNDS = PAUSE_MAX` so limit exhaustion routes strictly on `exit 1`); update Decision Pause `decisions counts` flags to pass `--attempt={VERIFY_ROUNDS}` and `--attempt={TEST_ROUNDS}` while keeping `{VERIFY_ATTEMPT}` / `{TEST_ATTEMPT}` for file headers and gate log paths; in Step 12 hold `ask` as `TESTS_ASK` from `counters route --point=build.tests` so `stuck`/`worse` pauses only when `TESTS_ASK` = true and otherwise continues directly to Step 13.
  - `bkit-build.md` Steps 9 (`build.verify`), 10 (`build.holistic`), and 13 (`build.tests`): call `counters progress --loop=...` **after** `Hold repeatTests as REPEAT_TESTS.` (preserving `workflow-shape.test.ts:1844-1848` `repeatRouteSites` line offsets), hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`, dispatch base vs `-raised` twin agents (including exit-11 re-asks), and pass `--tier={FIX_TIER}` + `--trend={FIX_TREND}` (when non-empty) to `steps finish`.
  - `bkit-build.md` Step 7 (`build.challenge` fix groups): pass `--plan="docs/plans/{YYYYMM}/{FID}-plan.md"` on sub-step 8 (`build-plan-tasks`) as well as sub-step 5 (`build-plan-tests`), pass `--tier=normal` and `--trend={CHALLENGE_TREND}` only when `GROUP` is a challenge fix group, and clear `CHALLENGE_TREND` on non-challenge Step 7 runs so stale trends never leak.
  - `bkit-debug.md` § Loop Question (`lines 140-164`) and Step 6 (`debug.fix`): in Loop Question, hold `recommended` as `LOOP_RECOMMENDED` from `decisions counts --loop={LOOP_POINT}` (keeping `counters progress` out of Loop Question); when `LOOP_ASK` = false and `LOOP_RECOMMENDED` = `Try again` (`debug.fix` on `stuck`/`worse` while rounds remain), narrate the raised round and return to the calling step (Step 4 → Step 6 at the raised tier) instead of auto-stopping; keep auto-stop when `LOOP_RECOMMENDED` = `Stop` (`debug.soak` or exhausted limit); in Step 6 call `counters progress --loop=fix` **after** `Hold repeatTests as REPEAT_TESTS.`, hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`, dispatch normal vs raised `diagnose`, pass `--tier={FIX_TIER}` + `--trend={FIX_TREND}` (when non-empty) to `steps finish`, and keep Step 7 (`remediate`) and Step 8 (`soak`) unraised.
  - `.bkit/instructions.md`: route wording shared across `bkit-build.md` and `bkit-debug.md` through `## Clauses` and hand-update `## Local Instructions` for both edited workflows (`instructions-store-clause-text-and-local-entries-need-hand-edits`). Follow Q3 for workflow word counts.

**Ledger rows:** `1192-stalled-fix-effort-boundary`, `1192-render-time-raised-twin-agents`, `1192-extend-counters-progress-and-steps-finish`, `1192-out-of-scope-non-raised-loops`, `1192-out-of-scope-cheap-agent-voting`, `1192-out-of-scope-swarm-strategy-search`, `1192-out-of-scope-manager-unstick`, `1192-out-of-scope-cheaper-closing-recheck`, `1192-out-of-scope-claude-model-overrides`, `1192-out-of-scope-bkit-stats-raised-report`

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `.bkit/core/engine/install/modules/claude.test.ts` (line 199: `expect(agentFiles).toHaveLength(40)`) | Updated assertion expecting `42` rendered Claude agent files (40 base + 2 raised twins) | UPDATE | Task 2 renders 2 raised twin agents alongside the 40 base agents; no whole test file is obsolete |
| `.bkit/core/engine/commands/install/check.integration.test.ts` (lines 863, 870: `expect(claudeAgents).toHaveLength(40)` and `expect(agyAgents).toHaveLength(40)`) | Updated assertions expecting `42` rendered agent files on Claude and Antigravity | UPDATE | Task 2 renders 2 raised twin agents on every host during real `bkit install` / `bkit upgrade`; no whole test file is obsolete |
| `.bkit/core/engine/commands/workflow/decisions.test.ts` (`decisions route grants allowance idempotently...`, lines 4617–4663; `decisions counts --loop=fix and --loop=soak...`, lines 5437–5489) | Updated assertions for `Q5: A`: `decisions route` counts completed fix rounds (`build-plan-gaps-remediate` and `build-failure-remediate`) instead of check rows, and `decisions counts --loop=fix` recommends `Try again` (`one more attempt runs at the raised tier`) on `stuck`/`worse` while rounds remain (`soak` keeps `Stop`) | UPDATE | Required by owner 2026-12-17 Gate 1 ruling (`Q5: A`) aligning `build.verify`/`build.tests` fix-round counting and `debug.fix` Loop Question with `build.tests`; no whole test file is obsolete |
| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` (`build takes a further test round without asking unless the trend is stuck or worse`, lines 3010–3018) | Updated assertion verifying Step 12 counts fix rounds (`build-failure-remediate:next`), pauses on `stuck`/`worse` only when `TESTS_ASK` = true, and continues to Step 13 (raised) when `TESTS_ASK` = false | UPDATE | Required by owner 2026-12-08 decision on `build.tests` pause behaviour and 2026-12-17 Gate 1 ruling (`Q5: A`); no whole test file is obsolete |

No whole source or test files are superseded or deleted.

## Documentation Updates

<!-- prettier-ignore -->
| Document | Update required | Task |
| --- | --- | --- |
| `.bkit/core/.bkit/prompts.md` | Add `### Raised subagent pins` table right after `§ Models`, per-host normal-vs-raised summary table (including the same-model effort step-up rule so Google `gaps-remediate` raises `gemini-4-neon medium` → `high`, plus `opencode-go` `xhigh` clamp), and non-Claude `Model Overrides` guidance for raised twins | 1 |
| `.bkit/core/.bkit/cli.md` | Regenerate via `pnpm cli:sync` in Group 1 so `cli-doc.test.ts` passes after adding `counters progress --loop/--gate` and `steps finish --tier/--trend/--host` | 4 |
| `.bkit/core/.bkit/workflows.md` | Document fix-loop trend/tier dispatch, `build.tests` `ask: false` raise-and-continue vs `ask: true` pause, the owner-granted exception after the limit, and `build.challenge` fix-group trend-only recording | 7 |
| `.bkit/core/.bkit/providers.md` | Document render-time raised twin agent files across all five hosts, OpenCode `ollama` `variant:` omission, `opencode-go` `xhigh` clamp, and multi-agent `**Subagent:**` + exit-11 re-ask transforms | 7 |
| `docs/data-schema.md` | Document additive `trend`, `tier`, `model`, and `effort` fields on `Step` (`step-done`), `DecisionCountsLoop.raised`, and `challenge-merge` rows per `#1193` | 7 |
| `docs/observability.md` | Document fix-loop `trend`/`tier`/`model`/`effort` status-row telemetry (including the same-model effort step-up on Google `gemini-4-neon` and `opencode-go` `xhigh` clamp for real-run interpretation) and loud-fail diagnostics on missing raised settings | 7 |
| `docs/testing.md` | Document raised-subagent parity and fix-loop workflow-shape audit tests | 7 |
| `docs/capabilities.md` | Refresh capability descriptions for `render/models.ts`, `render/hosts.ts`, `ledgers/status.ts`, `counters.ts`, `challenge.ts`, `steps.ts`, and `decisions.ts` | 7 |

## Rollback Strategy

1. **Revert the feature commit(s):** `git revert <merge-sha>` restores normal-tier dispatch in `bkit-build.md` and `bkit-debug.md`, removes `### Raised subagent pins` from `.bkit/core/.bkit/prompts.md`, and reverts the engine and doc changes.
2. **Rebuild and re-render installed host mirrors:** Run `pnpm build && pnpm bkit upgrade --auto-apply && pnpm bkit check`. Each host module's `removeOrphans` pass automatically deletes the rendered `bkit-build-plan-gaps-remediate-raised` and `bkit-debug-failure-diagnose-raised` files from `.claude/agents/`, `.codex/agents/`, `.cursor/agents/`, `.opencode/agents/`, and `.agents/plugins/bkit/agents/`.
3. **Data compatibility:** No rollback migration is required for existing `status.jsonl` logs — historical `step-done`, `decision-counts`, and `challenge-merge` rows remain valid JSON and are ignored cleanly by pre-change readers.
4. **Text ceiling:** After rollback, verify `pnpm bkit:text:ceiling check` against the restored sources. Leave any necessary adjustment to the owner under Q3.

## Agent Execution Runbook

**Integration shape (advisory):** All 8 tasks across 2 task groups can land in one PR, executed sequentially from Group 1 (engine + host twin rendering) to Group 2 (workflow wiring + docs + regenerated mirrors).

**Newer input:** [Q22 A](https://github.com/cbartens/bkit/issues/1192#issuecomment-7934550225) governs ordinary rounds under Decision order step 2. [Q61](https://github.com/cbartens/bkit/issues/1192#issuecomment-7947271013) requires renewed review of this revision. Keep the eight tasks, the Ollama correction, model pins, retry limits, challenge effort, tools and permissions. The manager closes `1188-fix-loop-tier-raising-1192` at landing.

**Plan caps:** At most 5 tasks and 25 `TEST FIRST` tests per group, and 10 tests across 3 test files per task. Group 1 has 4 tasks and 22 tests. Group 2 has 4 tasks and 6 tests.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Raised Subagent Settings, Host Twin Rendering, and Engine Loop-Tier Contract

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add `### Raised subagent pins` to `.bkit/core/.bkit/prompts.md` and strict raised-pin parsing in `render/models.ts`
  - **READ:**
    - `docs/technology.md`: § Stack and § Conventions for the model registry and canonical sources.
    - `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, and § Docs before editing `.bkit/core/.bkit/prompts.md`.
    - `.bkit/core/.bkit/prompts.md`: `§ Models`, `§ Effort tiers`, and `§ Model Overrides` (including line 689 keeping Claude pins non-overridable via `## Model Overrides`).
    - `parseModelLookup` in `.bkit/core/engine/render/models.ts`: existing model/effort table parsers (`buildOpencodeModelLookup`, `buildAntigravityModelLookup`, `parseEffortMap`, `applyModelOverrides`, `unknownModelOverrides`, `configuredModel`).
    - `.bkit/core/engine/audits/workflows/models-table-parity.test.ts`: existing `§ Models` parity checks.
  - **UPDATE:**
    - `.bkit/core/.bkit/prompts.md`: add `### Raised subagent pins` table right after `§ Models` (`bkit-build-plan-gaps-remediate` → `bkit-build-plan-gaps-remediate-raised` with `Model pins from` = `bkit-build-plan-verify` and `Effort from` = `bkit-plan-scope-check`; `bkit-debug-failure-diagnose` → `bkit-debug-failure-diagnose-raised` with `Model pins from` = `bkit-debug-failure-diagnose` and `Effort from` = `bkit-debug-failure-soak` per confirmed `Q2: A`), per-host normal-vs-raised summary table (documenting that when a provider's resolved raised model and effort both match normal, effort steps up one tier `low` → `medium` → `high` → `xhigh` clamped to the model cap — so Google `gaps-remediate` raises `gemini-4-neon medium` → `gemini-4-neon high` instead of a no-op — plus `opencode-go` `xhigh` clamp), and non-Claude `Model Overrides` guidance for raised twins (leaving `prompts.md:689` Claude-pin policy unchanged). Follow `.bkit/core/.bkit/authoring.md` (plain complete sentences, dense and token-efficient without losing meaning, zero `;` instruction chaining, zero conditions or routes inside `()`), route any sentence shared by 2+ shipped files through `.bkit/instructions.md` § Clauses, and verify `pnpm bkit:text:ceiling check` stays clean.
    - `.bkit/core/engine/render/models.ts`: add `RaisedSubagentSpec`, `parseRaisedSubagents`, `parseAnthropicModelLookup`, `parseAgentEffortLookup`, and `extendLookupsWithRaised` to parse `### Raised subagent pins` strictly (throw on missing section, empty/malformed table, duplicate keys, or unknown `§ Models` / effort rows — zero hardcoded defaults), resolve raised pins per provider/host — stepping up effort by one tier (`low` → `medium` → `high` → `xhigh`, clamped to the model's effort cap) whenever a provider's resolved raised `(model, effort)` equals its normal `(model, effort)`, as on Google/Antigravity. The equal-pick check compares the picks before any provider drops the effort setting. The effort step-up is skipped where the provider writes no effort setting: on OpenCode `ollama`, `.bkit/core/.bkit/prompts.md` says it "gets no variant on any model", so its raised twin files carry no `variant:` — and support non-Claude consumer `## Model Overrides` targeting either the source agent or the raised twin name (keeping Claude raised pins driven strictly by `§ Models`, with no `anthropic` override path).
    - `.bkit/core/engine/render/models.test.ts`: add unit tests for raised-pin resolution and loud failure on missing config.
    - `.bkit/core/engine/audits/workflows/models-table-parity.test.ts`: add parity test asserting every row of `### Raised subagent pins` resolves against `§ Models` and `§ Effort tiers`.
  - **DEPENDS ON:** none
  - **DONE WHEN:** `parseRaisedSubagents` resolves both raised twins from `.bkit/core/.bkit/prompts.md`, throws loudly when any raised setting or referenced agent is missing, and all four planned tests in `models.test.ts` and `models-table-parity.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/models.test.ts` `parseRaisedSubagents resolves gaps-remediate and diagnose raised pins from prompts.md and steps up effort when normal and raised pins would otherwise match` fails on missing/unresolved raised subagent specs or Google `gaps-remediate-raised` staying at `gemini-4-neon medium` instead of stepping up to `high`
    - `.bkit/core/engine/render/models.test.ts` `parseRaisedSubagents fails loudly when raised section or source agent pin is missing` fails on missing raised settings silently falling back instead of throwing
    - `.bkit/core/engine/render/models.test.ts` `extendLookupsWithRaised writes no variant for ollama raised twins` fails if the equal-pick check runs after the effort setting is dropped or the effort step-up writes an effort for `ollama`, so its raised agent files would carry a `variant:` field
    - `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` `raised subagent pins table references existing models and effort rows` fails on raised subagent pins table missing or referencing unknown agents

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Synthesize raised twin agent files across all five hosts (install, upgrade, uninstall) and rewrite multi-agent `**Subagent:**` and exit-11 re-ask lines
  - **READ:**
    - `docs/architecture.md`: § Package boundaries and § Install Lifecycle for package-relative rendering.
    - `docs/security.md`: § Trust boundaries and § Input validation for preserving base tools and permissions.
    - `docs/testing.md`: § Integration and § Test first for non-mock install, upgrade, and provider-switch tests.
    - `applyT2` in `.bkit/core/engine/render/hosts.ts`: host command and agent transforms (`rewriteInvocations`, `applyT3`, `applyCodexAgent`, `applyOpencodeToolRewrites`, `applyOpencodeAgent`, `applyAntigravityToolRewrites`, `applyAntigravityPrompt`).
    - `listRenderedOutputs` in `.bkit/core/engine/install/modules/index.ts`: shared `ModuleContext` and managed-output listing.
    - `runClaudeModule` in `.bkit/core/engine/install/modules/claude.ts`: Claude agent rendering and orphan removal.
    - `runCodexModule` in `.bkit/core/engine/install/modules/codex.ts`: Codex TOML agent rendering and orphan removal.
    - `runCursorModule` in `.bkit/core/engine/install/modules/cursor.ts`: Cursor agent rendering and orphan removal.
    - `runOpencodeModule` in `.bkit/core/engine/install/modules/opencode.ts`: OpenCode agent rendering and orphan removal (including `ollama` omitting `variant:`).
    - `runAntigravityModule` in `.bkit/core/engine/install/modules/antigravity.ts`: Antigravity agent rendering and orphan removal.
    - `runInstall` in `.bkit/core/engine/commands/install/install.ts`: model lookup construction and `unknownModelOverrides` check (including `dryRun: true` `bkit check` parity).
    - `runUpgradeCommand` in `.bkit/core/engine/commands/install/upgrade.ts`: upgrade-time model lookup construction.
    - `rerenderOpencodeMirrors` in `.bkit/core/engine/commands/install/uninstall.ts`: surgical OpenCode provider uninstall mirror re-render.
  - **UPDATE:**
    - `.bkit/core/engine/render/hosts.ts`: update `rewriteInvocations` (Cursor, OpenCode) and `applyAntigravityToolRewrites` (Antigravity) to rewrite every backticked `@bkit-*` token on BOTH `**Subagent:**` lines and exit-11 re-ask `invoke` lines (not only the first match), keeping gate checklists and prose untouched; add `rewritePromptFrontmatter` to swap `name`, `model`, and `effort` while keeping body, `tools`, `permissionMode`, `maxTurns`, and `autoCompactWindow` intact.
    - `.bkit/core/engine/install/modules/index.ts`: add optional `raisedSubagents`, `anthropicModelLookup`, and `raisedEffortLookup` to `ModuleContext` (tolerating direct unit-test harnesses that omit them while real install, upgrade, and uninstall always populate them); confirm `listRenderedOutputs` dynamic `bkit-*` scan covers raised twins.
    - `.bkit/core/engine/install/modules/claude.ts`: render raised twin agent files from base prompts using `anthropicModelLookup` + `raisedEffortLookup` (leaving base Claude agents untouched) and add them to `sourceSet` for `removeOrphans`.
    - `.bkit/core/engine/install/modules/codex.ts`: render raised twin TOML agent files from base prompts using raised lookups and add them to `sourceSet` for `removeOrphans`.
    - `.bkit/core/engine/install/modules/cursor.ts`: render raised twin agent files from base prompts using raised lookups and add them to `sourceSet` for `removeOrphans`.
    - `.bkit/core/engine/install/modules/opencode.ts`: render raised twin agent files from base prompts using raised lookups (omitting `variant:` on `ollama`) and add them to `sourceSet` for `removeOrphans`.
    - `.bkit/core/engine/install/modules/antigravity.ts`: render raised twin agent files from base prompts using raised lookups and add them to `sourceSet` for `removeOrphans`.
    - `.bkit/core/engine/commands/install/install.ts`: build raised lookups via `extendLookupsWithRaised` and include raised twin names in `unknownModelOverrides` known agents (applying identically on `bkit check` `dryRun: true`).
    - `.bkit/core/engine/commands/install/upgrade.ts`: build raised lookups via `extendLookupsWithRaised` on `renderCtx`.
    - `.bkit/core/engine/commands/install/uninstall.ts`: update `rerenderOpencodeMirrors` to build raised lookups identically to `install.ts` and `upgrade.ts` so surgical OpenCode provider uninstall preserves `.opencode/agents/*-raised.md` and zero `bkit check` drift.
    - `.bkit/core/engine/install/modules/claude.test.ts`: sweep line 199 `expect(agentFiles).toHaveLength(40)` → `42` (passing raised lookups in `ModuleContext` or verifying twin count cleanly).
    - `.bkit/core/engine/commands/install/check.integration.test.ts`: sweep lines 863 and 870 `expect(claudeAgents).toHaveLength(40)` / `expect(agyAgents).toHaveLength(40)` → `42` and verify direct `ModuleContext` fixtures stay green (also check `opencode.integration.test.ts`, `payload-links.integration.test.ts`, and `template-copies.integration.test.ts`).
    - `.bkit/core/engine/render/hosts.test.ts`: add unit tests for multi-agent `**Subagent:**` line and exit-11 re-ask multi-token rewrites.
    - `.bkit/core/engine/install/modules/index.integration.test.ts`: add 5-host twin render (asserting pins against live `prompts.md` `§ Models` cells, including Google's `gemini-4-neon` default, OpenCode `ollama` omitting `variant:`, and `opencode-go` `xhigh` clamp), zero-drift `bkit check` + non-Claude raised `Model Overrides`, and `bkit upgrade --auto-apply` + `uninstall.ts` `rerenderOpencodeMirrors` integration tests.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Installing, upgrading, or switching OpenCode providers via `uninstall.ts` renders and preserves `bkit-build-plan-gaps-remediate-raised` and `bkit-debug-failure-diagnose-raised` with pins matching live `prompts.md` and identical prompt bodies across all five hosts (omitting `variant:` on `ollama`), `bkit check` reports zero drift with no false unknown-agent advisories on raised `Model Overrides`, multi-agent `**Subagent:**` and exit-11 re-ask lines rewrite cleanly on Cursor/OpenCode/Antigravity, swept 42-agent tests pass, and all five planned tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `rewrites both normal and raised agent tokens on a Subagent line across Cursor, OpenCode, and Antigravity` fails on second `@bkit-*-raised` token remaining unrewritten on `**Subagent:**` lines
    - `.bkit/core/engine/render/hosts.test.ts` `rewrites every normal and raised agent token on exit-11 re-ask invoke lines across Cursor, OpenCode, and Antigravity` fails on second `@bkit-*-raised` token remaining unrewritten on exit-11 re-ask lines
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `install renders raised twin agent files matching live prompts.md pins on all five hosts and omits variant on ollama` fails on missing raised twin files, pins diverging from live `prompts.md`, or `variant:` appearing on OpenCode `ollama`
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `bkit check reports zero drift after install with raised twin agent files and preserves raised Model Overrides` fails on orphan removal, drift, or unknown-agent advisories on raised twin agent files and non-Claude overrides targeting a raised agent
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `bkit upgrade synthesizes raised twins and uninstall rerenderOpencodeMirrors preserves them on provider switch` fails on `upgrade` omitting raised twins or surgical OpenCode provider uninstall deleting `.opencode/agents/*-raised.md`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Extend `status.jsonl` row types in `ledgers/status.ts` and add engine loop-tier resolution (`--loop`, `--gate`, `rowTrend`, `repeatTests`, `alreadyRaised`, `tier`, `agent`) in `loops.ts` and `counters.ts`
  - **READ:**
    - `docs/data-schema.md`: § Checkout records for additive status row fields.
    - `Step` in `.bkit/core/engine/ledgers/status.ts`: closed `Step` type (`lines 277-299`), `DecisionCountsLoop` (`lines 692-711`), `fold()`, and `repeatTests`.
    - `LOOPS` in `.bkit/core/engine/commands/workflow/loop-defs.ts`: `FixLoop`, `loopGateStep`, `fixTestStep`, and `gatedCheckStep` (re-exported by `loops.ts`).
    - `loopProgress` in `.bkit/core/engine/commands/workflow/counters.ts`: `loopTrend`, `limitOf`, `grantLoopAllowance` and `countersCommand`.
    - `.bkit/core/engine/render/models.ts`: `parseRaisedSubagents` strict raised-agent config reader (added in Task 1).
    - `getBkitDocsRoot` in `.bkit/core/engine/shared/package-roots.ts`: package docs root resolution for test seams.
  - **UPDATE:**
    - `.bkit/core/engine/ledgers/status.ts`: add optional additive fields `trend?: "closing" | "stuck" | "worse" | "unknown"`, `tier?: "normal" | "raised"`, `model?: string | null`, and `effort?: string | null` to `export type Step`; add optional additive `raised?: boolean` to `export type DecisionCountsLoop`; add `ChallengeMergeRow` (`type: "challenge-merge"`); ensure `fold()` preserves mixed historical and new rows cleanly.
    - `.bkit/core/engine/commands/workflow/loop-defs.ts`: add `tierStep` and `fixAgent` metadata on `FixLoop` / `LOOPS` for `verify`, `holistic`, `tests`, and `fix` (`soak` stays unraised with no `fixAgent`) and export `findLoopByCheckFix` matching `LOOPS.tests` on both `build-failure-diagnose` and `build-failure-remediate` (preserving legacy Step 12 `--fix=build-failure-remediate` compatibility).
    - `.bkit/core/engine/commands/workflow/loops.ts`: re-export `findLoopByCheckFix` from `./loop-defs.js`.
    - `.bkit/core/engine/commands/workflow/counters.ts`: extend `countersCommand.verbs.progress` with optional `--loop=<verify|holistic|tests|fix>` and `--gate=<step>`. Preserve `--check` / `--fix` and pass the gate to `loopProgress`. In `loopTier`, return `rowTrend` (`null` on round 1), `repeatTests` and `alreadyRaised`. Read prior raised `tierStep` completions only in the active run and loop, within the same verify group or since the last clean holistic check. Derive `grantedRound` locally from the existing route count, original allowance and matching `allowance-granted` rows via `limitOf`. Require the next fix number to exceed the original limit and fall within an allowance granted for this loop. Use the same scope as the raise history. Tier selection never authorizes an attempt. Return `tier: "normal"` on round 1. On later rounds use `raised` exactly when `rowTrend === "stuck" || rowTrend === "worse" || repeatTests.length > 0 || (grantedRound && alreadyRaised)`. Otherwise return `normal`. Return the selected `agent` from `parseRaisedSubagents`. Fail on a missing raised entry and expose the `prompts.md` root to the integration test.
    - `.bkit/core/engine/commands/workflow/counters.test.ts`: exercise the four eligible loops with distinct failure identities for the no-repeat case and a recurring test for the repeat case. Assert both the tier and the selected agent. Cover the grant boundary, resume, reset, gate and legacy calls in `TEST FIRST`.
    - `.bkit/core/engine/ledgers/status.test.ts`: add unit test confirming `fold()` handles mixed historical (field-absent) and new (`trend`/`tier`/`model`/`effort`) `step-done` rows identically.
    - `.bkit/core/engine/commands/workflow/progress.integration.test.ts`: add CLI integration test for missing raised-config loud failure using the `prompts.md` root test seam.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `Step`, `DecisionCountsLoop` and `ChallengeMergeRow` compile without casts. `counters progress` returns `rowTrend`, `repeatTests`, `alreadyRaised`, `tier` and `agent` for all four eligible loops. The 4 → 4 → 1 case returns to normal on an ordinary third fix without repeats and stays raised with a repeat or a matching post-limit grant. `--gate` and legacy `--fix=build-failure-remediate` work, missing raised settings fail loudly and all seven planned tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress selects normal on round one and raises on stuck or worse in all four eligible loops` fails on round 1 raising even with a repeat, or `stuck` / `worse` dispatching the normal agent after round 1
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds` fails on any of the four loops missing the `normal` → `raised` → `normal` tier and agent sequence with code changes, three ordinary attempts and no grant, including after resume
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress raises on repeats during closing or unknown after round one` fails on `closing` or `unknown` staying normal with a repeat in any eligible loop, or `unknown` without repeats inheriting a prior raise on an ordinary round
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress carries a prior raise only into matching owner-granted rounds after the limit` fails on a granted third fix reverting to normal after 4 → 4 → 1 with no repeat, a grant alone raising a closing fix, or history leaking across runs, verify groups or a clean holistic PASS
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate` fails on missing gate failure summation or `--fix=build-failure-remediate` failing to resolve `LOOPS.tests`
    - `.bkit/core/engine/ledgers/status.test.ts` `fold handles mixed historical and new step-done rows with trend, tier, model, and effort` fails on `fold()` dropping or mishandling additive `trend`/`tier`/`model`/`effort` fields alongside legacy rows
    - `.bkit/core/engine/commands/workflow/progress.integration.test.ts` `counters progress CLI fails loudly when prompts.md omits a raised subagent entry` fails on missing raised-tier configuration silently returning a fallback agent instead of exiting non-zero

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Persist `challenge-merge` trend without ESM cycles, record `trend`/`tier`/`model`/`effort` in `steps.ts`, update `build.tests`/`debug.fix` pause, resume, and fix-round allowance counting in `decisions.ts`, and sync `.bkit/core/.bkit/cli.md`
  - **READ:**
    - `docs/architecture.md`: § Package boundaries for command dependencies and leaf helpers.
    - `docs/security.md`: § Input validation for strict CLI enums and protected row fields.
    - `docs/observability.md`: § Signals and § Correlation for fix-step telemetry.
    - `challengeGroupTitle` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: engine-appended challenge group title helpers.
    - `roundTrend` in `.bkit/core/engine/commands/workflow/challenge.ts`: challenge merge trend computation and `challenge-gate` status row append.
    - `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: `finish`, `writeStepRow`, `CORE_ROW_KEYS`, `reask.agent` sites (`lines 1584-1653`), and `hostChat` call site (`line 2182`).
    - `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: `loopQuestionLines`, `debugLoopQuestion` (`lines 230-276`), `pauseDisplay` (`lines 278-330`), `decisions counts` (`lines 717-865`), and `decisions route` (`lines 1693-1725`).
    - `grantLoopAllowance` in `.bkit/core/engine/commands/workflow/counters.ts`: allowance threshold (`line 672`) when `decisions route` passes fix-round counts.
    - `hostChat` in `.bkit/core/engine/commands/workflow/run-facts.ts`: active host detection.
    - `configuredModel` in `.bkit/core/engine/render/models.ts`: installed host pin reader (plus `parseRaisedSubagents` from Task 1).
    - `.bkit/core/engine/commands/workflow/decisions.test.ts`: existing allowance (`lines 4617-4670`) and debug loop question (`lines 5437-5510`) tests.
    - `.bkit/core/engine/tools/cli-doc.test.ts`: CLI reference parity test asserting `.bkit/core/.bkit/cli.md` matches `COMMANDS`.
  - **UPDATE:**
    - `.bkit/core/engine/commands/workflow/plan-blocks.ts`: export pure leaf helper `challengeGroupRound(title: string): number | null` matching `/^Challenge round (\d+) findings$/` (imports nothing from command modules).
    - `.bkit/core/engine/commands/workflow/challenge.ts`: on non-validate `challenge merge` completion (`route !== "validate"`), append a `challenge-merge` row (`{ type: "challenge-merge", workflow: "build", at: statusTimestamp(), round: roundN, ...(trend === "first-round" ? {} : { trend }), ...(inGoalCounts ? { inGoalCounts } : {}) }`) to `status.jsonl` (matching `challenge-gate`).
    - `.bkit/core/engine/commands/workflow/steps.ts`: add optional `--tier=<normal|raised>`, `--trend=<closing|stuck|worse|unknown>`, and `--host=<platform>` flags to `stepsCommand.verbs.finish` (NEVER import `challenge.ts`, preserving ESM import hygiene per `workflow-ledgers-importing-tests-closes-a-steps-cycle`); validate enums strictly (exit 2 on `first-round` or unknown values); add `trend`, `tier`, `model`, and `effort` to `CORE_ROW_KEYS` so `--field` cannot bypass validation; refuse `--tier=raised` on `build-plan-tests` / `build-plan-tasks`; keep `--agent=<base>` for `promptHeader(agent)` while emitting the resolved `-raised` twin in `reask.agent` on exits 5, 6, and 11 when `--tier=raised`; resolve `{ model, effort }` via `--host` / test-isolated `hostChat` + `configuredModel` (failing loudly when host is known and installed agent file is missing); for `build-plan-tests` / `build-plan-tasks`, inspect the group heading via `parsePlanBlocks` + `challengeGroupRound` (using `--plan` or `runPlanPath`), skipping challenge tagging on initial and takeover groups and recording `tier: "normal"`, `model`, `effort`, and `trend` (from `--trend`, else read from the active run's latest `challenge-merge` row for `round === R` when `R >= 2`) on `Challenge round R findings` groups; write `{ trend?, tier, model, effort }` onto the `step-done` row.
    - `.bkit/core/engine/commands/workflow/decisions.ts`: in `decisionsCommand.verbs.counts`, `pauseDisplay`, and `loopQuestionLines`, align `limitUsed` to `attemptNum > maxNum` (matching `:next` fix-round counting across `verify`, `holistic`, and `tests`) and for `loop.point === "tests"` when `!limitUsed && (p.trend === "stuck" || p.trend === "worse") && baseCheck?.verdict !== "all"`, persist `raised: true` on `DecisionCountsLoop` and render `Try again — one more fix round runs at the raised tier` (`Recommended: A) Try again — step 2: ...`) on both initial `decisions counts` and resumed `decisions check`; in `decisionsCommand.verbs.route` (`lines 1694-1725`, per confirmed `Q5: A`), count completed fix rounds (`activeDoneSteps(runs, "build", { step: "build-plan-gaps-remediate", group }).length` for `verify`, `activeDoneSteps(runs, "build", { step: "build-plan-gaps-remediate-holistic" }).length` for `holistic`, and `activeDoneSteps(runs, "build", { step: "build-failure-remediate" }).length` for `tests`) and pass that completed count to `grantLoopAllowance` so an allowance is granted if and only if completed fix rounds reached `max` (preventing an early `stuck`/`worse` `Try again` from prematurely granting an extra allowance); in `debugLoopQuestion` (`lines 230-276`, per confirmed `Q5: A`), for `loop.point === "fix"` when `!limit && (p.trend === "stuck" || p.trend === "worse")`, emit `recommended: "Try again"` and `raised: true`, render `B) Try again — one more attempt runs at the raised tier` and `Recommended: B) Try again — step 2: ...`, and keep `debug.soak` and exhausted limits (`limit === true`) emitting `recommended: "Stop"` and `raised: false` with `Recommended: A) Stop`.
    - `.bkit/core/.bkit/cli.md`: regenerate via `pnpm cli:sync` so Group 1 passes `cli-doc.test.ts` cleanly.
    - `.bkit/core/engine/commands/workflow/steps.test.ts`: isolate host env/ancestry (matching `steps.test.ts:6550-6580`) and add unit tests for `step-done` field recording, challenge normal-only + resume `challenge-merge` fallback + non-challenge exclusion, `reask.agent` `-raised` return + `CORE_ROW_KEYS` guard, and invalid/missing config refusal. Exercise the installed agent-file and status-ledger boundaries with real temporary files, including resume reads, without mocking those boundaries.
    - `.bkit/core/engine/commands/workflow/decisions.test.ts`: update `decisions route grants allowance idempotently...` (`lines 4617-4663`) and `decisions counts --loop=fix and --loop=soak...` (`lines 5437-5489`) for `Q5: A`, and add unit tests for `build.tests` stuck/worse `Try again` at raised tier (including `attempt === max` within limit and no premature allowance grant on early `Try again`), `decisions check` / `pauseDisplay` resume parity, and `debug.fix` vs `debug.soak` `debugLoopQuestion` recommendations.
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** `bkit steps finish` persists `trend`, `tier`, `model`, and `effort` on fix-step `step-done` rows (and `trend` + `tier: "normal"` strictly on challenge fix-group rows via `--trend` or persisted `challenge-merge` rows with zero `challenge.ts` import), returns `-raised` in `reask.agent` on exit 5/6/11, blocks `--field` bypass via `CORE_ROW_KEYS`, rejects invalid values or missing raised pins loudly, `decisions counts` / `decisions check` / `decisions route` align to fix-round counting and raised-tier `Try again` wording for both `build.tests` and `debug.fix` (while keeping `debug.soak` and exhausted limits at `Stop`), `cli-doc.test.ts` passes after `pnpm cli:sync`, `pnpm build && node dist/cli.js help` exits 0 (proving zero ESM TDZ cycles), and all six planned tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish records trend, tier, model, and effort on raised and normal fix-step rows` fails on `step-done` row missing `trend`, `tier`, `model`, or `effort` read from the installed host agent file
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier` fails on challenge fix steps missing `trend`/`tier: "normal"`, leaking onto non-challenge groups, or accepting `--tier=raised`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS` fails on `reask.agent` returning the base agent on `--tier=raised` or `--field=trend=first-round` bypassing validation
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured` fails on invalid `trend` (such as `first-round`) or missing raised host pin succeeding silently
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds` fails on `build.tests` stuck/worse pause treating `attempt === max` as used up or recommending `Stop`, or `decisions route` granting on check counts / early `Try again`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop` fails on resumed `decisions check` dropping `at the raised tier` or `debugLoopQuestion` recommending `Stop` for `debug.fix` while rounds remain

<!-- bkit:task 4 end -->

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Fix self-contradictory `decisions check` exit-code assertion in Task 4's resume parity test
  - **READ:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts`: line 5802 (`resumed.code` assertion in `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop`).
    - `.bkit/core/engine/commands/workflow/decisions.ts`: `decisionsCommand.verbs.check` exit code contract (`0` when valid with `show`, `6` when invalid with `show: []`).
  - **UPDATE:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts`: change `expect(resumed.code, resumed.err).toBe(EXIT_BAD_DECISION)` at line 5802 to `expect(resumed.code, resumed.err).toBe(0)` so the valid resumed `decisions check` test asserts exit `0` alongside matching `resumed.json.show`.
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop` in `.bkit/core/engine/commands/workflow/decisions.test.ts` passes cleanly alongside all other `decisions.test.ts` tests.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop` fails on asserting `EXIT_BAD_DECISION` instead of `0` on a valid resumed decision check

<!-- bkit:task 9 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Workflow Wiring, Documentation, and Rendered Host Mirrors

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Align `bkit loops next` (`loops.ts`) to `Q5: A` fix-round counting and `build.tests` `ask`-gated raise-and-continue, and wire `build.verify`, `build.holistic`, `build.tests`, and `build.challenge` trend/tier dispatch and recording into `.bkit/core/workflows/bkit-build.md`
  - **READ:**
    - `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, and § Workflows before editing `.bkit/core/workflows/bkit-build.md`.
    - `.bkit/instructions.md`: § Clauses and § Local Instructions (`instructions-store-clause-text-and-local-entries-need-hand-edits`).
    - `.bkit/core/engine/commands/workflow/loops.ts`: post-`#1000` `bkit loops next` router (`used`, `exhausted`, `pauseAttempt`, and `tests` `progress.recommend === "stop"`).
    - `.bkit/core/engine/commands/workflow/loops.test.ts`: existing `bkit loops next` unit tests.
    - `.bkit/core/workflows/bkit-build.md`: Limits (`line 112`), Decision Pause, Step 7, Step 8, shared Step 9 (`LOOP = verify | holistic`), Step 10, Step 11, Step 12, and Step 13.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: Step 9, Step 12 (`build takes a further test round without asking unless the trend is stuck or worse`), and Step 13 assertions.
  - **UPDATE:**
    - `.bkit/core/engine/commands/workflow/loops.ts`: under confirmed `Q5: A` and `Q212 A`, align `verify` and `tests` to fix-round counting (`used` counts prior completed fix rounds `build-plan-gaps-remediate` / `build-failure-remediate` + 1 matching `holistic`, `exhausted` = `used > limit.max`, `pauseAttempt` = completed fix rounds + 1 for the failing round matching `decisions counts` `attemptNum > maxNum`); for `name === "tests"` when `progress.recommend === "stop"`, pause only when `limit.ask === true` (when `limit.ask === false`, return `next: "fix"` so Step 13 runs at `tier: "raised"`).
    - `.bkit/core/engine/commands/workflow/loops.test.ts`: add unit test verifying `loops next` fix-round counting for `verify` and `tests`, `pauseAttempt` alignment, and `tests` `stuck`/`worse` routing (`fix` when `ask: false`, `pause` when `ask: true`), and sweep any existing `loops.test.ts` assertions that assumed check-round counting or unconditional `tests` pause.
    - `.bkit/core/workflows/bkit-build.md`: update Limits (`line 112`) so verify, holistic, and tests all describe fix-round counting; in shared Step 9 (`LOOP = verify | holistic`) and Step 13 (`tests`), call `counters progress --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG}` (Step 9) and `counters progress --file="{STATUS}" --workflow=build --loop=tests` (Step 13), hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`, dispatch base vs `-raised` twin agents (including exit-11 re-asks), and pass `--tier={FIX_TIER}` plus `--trend={FIX_TREND}` (when non-empty) to `steps finish`; in Step 7 add `--plan="docs/plans/{YYYYMM}/{FID}-plan.md"` on sub-step 8 (`build-plan-tasks`), pass `--tier=normal` and `--trend={CHALLENGE_TREND}` strictly when `GROUP` is a challenge fix group (`Challenge round R findings`), clear `CHALLENGE_TREND` on non-challenge Step 7 runs so stale trends never leak, and keep Step 14 (`bkit-debug-failure-remediate`) and challenge fix groups unraised. Follow Q3 and the sensitive-file review above.
    - `.bkit/instructions.md`: add canonical shared fix-loop clauses in `## Clauses` and hand-update `## Local Instructions` for `bkit-build.md` (`instructions-store-clause-text-and-local-entries-need-hand-edits`), verifying with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm instructions:sync`, and the three instruction tests in § Automated Tests.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: keep Step 12 `loops next --loop=tests` routing verified (`build takes a further test round without asking unless the trend is stuck or worse`) and add tests for shared Step 9 (`verify` + `holistic`), Step 13 (`tests`), and Step 7 (`build.challenge`).
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** `bkit loops next` counts fix rounds (`used > limit.max`) for `verify`, `holistic`, and `tests` and continues `build.tests` on `stuck`/`worse` when `ask` is false, shared Step 9 and Step 13 wire `counters progress` + conditional raised dispatch + `--tier`/`--trend` recording, Step 7 wires challenge-fix-group-scoped normal-only `build.challenge` trend recording, wording follows `.bkit/core/.bkit/authoring.md` cleanly without artificial filler trimming under Q3, and `loops.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `verdict-vocabulary.test.ts`, `counter-prose-audit.test.ts`, `owner-wait-rows.test.ts`, `question-option-format.test.ts`, and all five planned tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next counts fix rounds for verify and tests and continues tests on stuck or worse when ask is false` fails on `loops next` counting check attempts (`used >= limit.max`) for `verify`/`tests` or pausing `tests` on `stuck`/`worse` when `ask` is false
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `shared Step 9 calls counters progress for verify and holistic, dispatches raised gaps-remediate on stuck, and records trend and tier` fails on shared Step 9 missing `counters progress --loop={LOOP}`, conditional `@bkit-build-plan-gaps-remediate-raised` dispatch, or `--tier`/`--trend` on `steps finish`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build takes a further test round without asking unless the trend is stuck or worse` fails on Step 12 missing `loops next --loop=tests` routing to Step 13 (`fix`) or Decision Pause (`pause`)
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build.tests Step 13 calls counters progress, dispatches raised diagnose on stuck, keeps remediate normal, and records trend and tier` fails on Step 13 missing `counters progress --loop=tests`, conditional `@bkit-debug-failure-diagnose-raised` dispatch, or `--tier`/`--trend` on `steps finish`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build.challenge records challenge merge trend on fix group rows and never dispatches a raised agent` fails on Step 7 missing challenge-group-scoped trend propagation with `--tier=normal` or dispatching a `-raised` agent for challenge fixes

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Wire `debug.fix` Loop Question raise-and-continue (`Q5: A`) and Step 6 trend/tier dispatch and recording into `.bkit/core/workflows/bkit-debug.md` and sync shared clauses
  - **READ:**
    - `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, and § Workflows before editing `.bkit/core/workflows/bkit-debug.md`.
    - `.bkit/instructions.md`: § Clauses and § Local Instructions (`instructions-store-clause-text-and-local-entries-need-hand-edits`).
    - `.bkit/core/workflows/bkit-debug.md`: § Loop Question (`lines 140-215`), Step 3 (`lines 464-488`), Step 6, Step 7, and Step 8.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: debug Loop Question (`lines 3020-3043`, `3835-3852`), `repeatRouteSites` (`lines 1831-1895`), and fix-loop route assertions.
  - **UPDATE:**
    - `.bkit/core/workflows/bkit-debug.md`: in § Loop Question (`lines 140-164`, per confirmed `Q5: A`), hold `recommended` as `LOOP_RECOMMENDED` alongside `askNow`, `trend`, `trendLine`, and `show` from `decisions counts --loop={LOOP_POINT}` (keeping `counters progress` out of Loop Question to preserve `workflow-shape.test.ts:3841`), when `LOOP_ASK` = false and `LOOP_RECOMMENDED` = `Try again` (`debug.fix` on `stuck`/`worse` while fix rounds remain), record/narrate taking the raised round and return to the calling step (Step 4 → Step 6 at the raised tier) instead of auto-stopping, keep auto-stop when `LOOP_RECOMMENDED` = `Stop` (`debug.soak` or exhausted limit), and when `LOOP_ASK` = true, let `LOOP_SHOW` from `debugLoopQuestion` present `Try again — one more attempt runs at the raised tier` as recommended while rounds remain; in Step 6 (`debug-failure-diagnose`), place `counters progress --loop=fix` **after** `Hold repeatTests as REPEAT_TESTS.` (preserving `workflow-shape.test.ts:1844-1848` `repeatRouteSites` line offset), hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`, dispatch `@bkit-debug-failure-diagnose` when `FIX_TIER` = `normal` or `@bkit-debug-failure-diagnose-raised` when `FIX_TIER` = `raised`, pass `--tier={FIX_TIER}` plus `--trend={FIX_TREND}` (when non-empty) to `steps finish`, and keep Step 7 (`bkit-debug-failure-remediate`) and Step 8 (`bkit-debug-failure-soak`) unraised. Follow Q3 and the sensitive-file review above.
    - `.bkit/instructions.md`: keep shared fix-loop clauses in sync and hand-update `## Local Instructions` for `bkit-debug.md`, verifying with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm instructions:sync`, and the three instruction tests in § Automated Tests.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the debug fix-loop workflow-shape test asserting Loop Question raise-and-continue on `debug.fix` `ask: false` (without `counters progress` in Loop Question), Step 6 raising, and negative invariants keeping Step 7 (`remediate`) and Step 8 (`debug.soak`) unraised.
  - **DEPENDS ON:** 3, 4, 5
  - **DONE WHEN:** `bkit-debug.md` Loop Question raises and continues on `debug.fix` `stuck`/`worse` when `ask: false` (without calling `counters progress`), Step 6 evaluates `counters progress --loop=fix`, dispatches normal vs raised `diagnose`, records `trend` and `tier`, keeps Step 7 and Step 8 unraised, wording follows `.bkit/core/.bkit/authoring.md` without artificial filler trimming under Q3, and the three instruction tests in § Automated Tests plus the planned `workflow-shape.test.ts` test pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `debug.fix Loop Question raises and continues when ask is false, Step 6 dispatches raised diagnose on stuck and records trend and tier, and remediate and soak stay unraised` fails on Loop Question still auto-stopping `debug.fix` when `ask: false` or calling `counters progress`, or Step 6 missing `counters progress --loop=fix`, conditional `@bkit-debug-failure-diagnose-raised` dispatch, or `--tier`/`--trend` on `steps finish`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Update shipped and repository documentation (`workflows.md`, `providers.md`, `data-schema.md`, `observability.md`, `testing.md`, `capabilities.md`)
  - **READ:**
    - `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, and § Docs before editing shipped docs.
    - `.bkit/core/.bkit/workflows.md`: shipped workflow reference doc.
    - `.bkit/core/.bkit/providers.md`: shipped host differences reference doc.
    - `docs/data-schema.md`: `status.jsonl` row schema documentation.
    - `docs/observability.md`: telemetry and logging documentation.
    - `docs/testing.md`: test tiers and audit coverage map.
    - `docs/capabilities.md`: engine capability inventory.
  - **UPDATE:**
    - `.bkit/core/.bkit/workflows.md`: document fix-round counting across `build.verify`, `build.holistic`, and `build.tests`, fix-loop trend/tier dispatch across the five loops, `build.tests` and `debug.fix` `ask: false` raise-and-continue vs `ask: true` raised `Try again` pause behaviour, ordinary tier resets and the separate post-limit grant exception, and challenge-fix-group-scoped `build.challenge` trend-only recording (follow `.bkit/core/.bkit/authoring.md` with dense, token-efficient wording without losing meaning, leave internal issue/ledger identifiers out, and route shared sentences via `.bkit/instructions.md` § Clauses).
    - `.bkit/core/.bkit/providers.md`: document render-time raised twin agent files across all five hosts, OpenCode `ollama` `variant:` omission, `opencode-go` `xhigh` clamp, and multi-agent `**Subagent:**` + exit-11 re-ask transforms (follow `.bkit/core/.bkit/authoring.md`, leave internal issue/ledger identifiers out).
    - `docs/data-schema.md`: document additive `trend`, `tier`, `model`, and `effort` fields on `Step` (`step-done`), `DecisionCountsLoop.raised`, and `challenge-merge` rows per `#1193`.
    - `docs/observability.md`: document fix-loop `trend`/`tier`/`model`/`effort` status-row telemetry (noting the same-model effort step-up on Google `gemini-4-neon` and `opencode-go` `xhigh` clamp for real-run telemetry interpretation) and loud-fail diagnostics on missing raised settings.
    - `docs/testing.md`: document raised-subagent parity and fix-loop workflow-shape audit tests.
    - `docs/capabilities.md`: update capability entries for `render/models.ts`, `render/hosts.ts`, `ledgers/status.ts`, `counters.ts`, `challenge.ts`, `steps.ts`, and `decisions.ts`.
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6
  - **DONE WHEN:** All six docs follow `.bkit/core/.bkit/authoring.md` and describe the tier rules and `status.jsonl` schema. The named reference and wording tests in § Automated Tests pass. Verify prose at the required gate.
  - **TEST FIRST:** n/a — documentation update only; verified by prose, link, and instructions audits

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Sync final generated artifacts, workflow snapshots, dist build, dogfood host mirrors, worktree graph, and fresh scratch-consumer dogfood check
  - **READ:**
    - `docs/technology.md`: § Build & Output for building this worktree's executable.
    - `docs/testing.md`: § Test first and § Integration for final verification.
    - `package.json`: verify `cli:sync`, `instructions:sync`, `build`, `bkit`, `bkit:text:ceiling`, `bkit:graph:check`, and test scripts.
    - `scripts/gate/bkit-text-ceiling.json`: read the live ceilings and follow Q3 before the Group 2 test gate.
  - **UPDATE:**
    - `.bkit/instructions.md`: run dry-run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and final `pnpm instructions:sync` (confirming a second run prints no changes).
    - `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: update rendered workflow snapshot for `bkit-build.md`.
    - `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: update rendered workflow snapshot for `bkit-debug.md`.
    - `.bkit/prompts.md`: rebuild bundle via `pnpm build`, verify `node dist/cli.js help` exits 0 (zero ESM TDZ cycles), re-render all installed dogfood host mirrors (`.claude/`, `.codex/`, `.cursor/`, `.opencode/`, `.agents/plugins/bkit/`, `.agents/skills/`, `.bkit/*.md`) via worktree-local `pnpm tsx .bkit/core/engine/cli.ts upgrade`, refresh the worktree graph when `graphify` is installed via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (per `bkit-generate-graph-refresh-reads-index-not-worktree`, because `bkit:graph:refresh` reads the staged index rather than the unstaged worktree), and run a fresh scratch-consumer dogfood install under repo-root `tmp/` (`node dist/cli.js install --claude --codex --cursor --opencode=openrouter --antigravity --yes`), inspecting rendered raised twins on disk and running `node dist/cli.js check` before removing the scratch dir. Verify generation uses this worktree's sources, build, and executable. Stop on generated deltas outside the authorized set.
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7
  - **DONE WHEN:** `node dist/cli.js help`, `pnpm bkit check`, `pnpm bkit:text:ceiling check`, the affected files in § Automated Tests and the scratch install and check pass. Inspect both raised agents on all five hosts. Leave broader checks to the required workflow gates.
  - **TEST FIRST:** n/a — verify generated output through the named snapshot test, drift and word-count checks and scratch installation.

<!-- bkit:task 8 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 10 start -->

- [x] **TASK 10:** Missing raised agent file or malformed `prompts.md` raised section fails `steps finish` only after `bkit:generate`, irreversible tracker `--post`, and unrolled-back `compaction-advice` appends (and crashes with uncaught `Error` on malformed `prompts.md`)
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2554` · **Round:** 1
  - **DONE WHEN:** `resolveRaisedAgent` in `.bkit/core/engine/commands/workflow/steps.ts` wraps `parseRaisedSubagents` errors as `CommandError(EXIT.NO, ...)` (matching `counters.ts:961`), and `rowTier` / `rowTrend` / `resolveRaisedAgent` / `configuredModel` validation executes before `bkit:generate`, `postForVerb` (`--post`), and `finalizeCompactionAdvice` (or rolls back any `compaction-advice` row on failure) so a missing installed host agent file or missing `prompts.md` raised entry fails closed with `EXIT.NO` (`[bkit-steps]`) and zero tracker posts or orphaned `compaction-advice` rows.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish fails before posting tracker comments or appending compaction-advice when installed raised pin is missing` fails on `finalizeCompactionAdvice` appending an unrolled-back `compaction-advice` row and `--post` firing before `configuredModel` throws `EXIT.NO`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish converts missing prompts.md raised section into CommandError EXIT.NO instead of uncaught throw` fails on `parseRaisedSubagents` throwing an uncaught raw `Error` out of `runCommand` instead of exiting `1` with `[bkit-steps]` stderr

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** `counters progress` raises fix round 1 and records a non-null `rowTrend` whenever two check rows precede the first fix (`debug.fix` `[repro]` path and `build.verify` `test-loosened` restore path)
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:1015` · **Round:** 1
  - **DONE WHEN:** `loopTier` in `.bkit/core/engine/commands/workflow/counters.ts` treats a loop with zero prior fix rounds in scope (`priorTierSteps.length === 0 && done(roundStep).length === 0`) as fix round 1, returning `rowTrend: null`, `tier: "normal"`, and the base `agent` even when multiple check rows already exist (such as `debug.fix` after `debug-failure-reproduce` or `build.verify` after `test-loosened` restore).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress keeps fix round one normal with null rowTrend when prior checks ran without a fix round` fails on `debug.fix` after `debug-failure-reproduce` (`0 → 1`) and `build.verify` after `test-loosened` restore (`2 → 2`) returning `tier: "raised"` and non-null `rowTrend` with zero prior fix rows

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** `counters progress` leaks pre-clean `build.holistic` `repeatTests` across a clean holistic PASS and ignores explicit `--gate` in `loopTier`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:1018` · **Round:** 1
  - **DONE WHEN:** `loopTier` in `.bkit/core/engine/commands/workflow/counters.ts` scopes `repeatTests` rows to after the last clean check round when `sinceClean` is true (matching `loopProgress` and `alreadyRaised`) and uses the resolved `gateStep` (`gateStep ?? loop.check` and `gateStep !== undefined`) instead of ignoring the `gate` argument.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress resets repeatTests after a clean holistic PASS and honours explicit --gate in loopTier` fails on a reopened `build.holistic` closing round raising because a test name matched a pre-clean holistic failure, and on `loopTier` ignoring an omitted or explicit `--gate`

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** `extendLookupsWithRaised` applies direct consumer `## Model Overrides` on raised twins after resolving effort, clamping, and same-model step-up, emitting stale or missing `effort`/`variant` pins
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/render/models.ts:413` · **Round:** 1
  - **DONE WHEN:** `extendLookupsWithRaised` in `.bkit/core/engine/render/models.ts` resolves direct non-Claude `## Model Overrides` targeting raised twins before computing `raisedEffort`, host effort clamping, and same-model step-up (preserving explicit consumer Cursor model strings verbatim), so overriding normal `diagnose` to a lower-cap or variant-less model (`gemini-4-carbon`, `xiaomi/mimo-v2.6-pro`) or `verify` to an off-bar model (`deepseek/deepseek-v4.1-flash-1214`) while overriding the raised twin to a higher-cap or at-bar model (`gemini-4-neon`, `openai/gpt-6.2-sol`) emits the overridden raised model's true `effort`/`variant`.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/models.test.ts` `extendLookupsWithRaised resolves effort and clamping against direct raised Model Overrides` fails on Google `gemini-4-carbon` to `gemini-4-neon` raised override staying clamped at `high`, OpenRouter `deepseek` to `openai/gpt-6.2-sol` raised override staying at `max`, and `mimo-v2.6-pro` to `openai/gpt-6.2-sol` raised override stripping `effort` to `null`

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** `bkit-debug.md` Loop Question leaves stale `LOOP_RECOMMENDED = Try again` uncleared before `decisions counts`, causing a `decisions counts` error under `LOOP_ASK = false` to continue looping (even past `debug.soak.maxAttempts`) instead of failing closed to Stop
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-debug.md:162` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/workflows/bkit-debug.md` § Loop Question step 1 clears `LOOP_RECOMMENDED` alongside `LOOP_ROUTINE` before checking `decisions counts` exit status (and step 2's auto-continue arm guards against exhausted limits / soak), with `.bkit/instructions.md`, render snapshots, and installed mirrors synced so a non-zero `decisions counts` exit under `LOOP_ASK = false` always fails closed to `A) Stop`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `debug Loop Question clears LOOP_RECOMMENDED before decisions counts so non-zero exit fails closed to Stop` fails on Loop Question step 1 clearing only `LOOP_ROUTINE` and leaving stale `LOOP_RECOMMENDED` across calls

<!-- bkit:task 14 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 1 findings

<!-- bkit:task 15 start -->

- [x] **TASK 15:** `decisions counts --loop=fix` asks `"Stop here instead of trying again?"` while recommending `B) Try again`, inverting an owner's `"yes"` reply
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:278` · **Round:** 1
  - **DONE WHEN:** `debugLoopQuestion` in `.bkit/core/engine/commands/workflow/decisions.ts` words `Q1 — Fix` positively when `raised` is true (matching `workflows.md:1072` `"worded so 'yes' accepts recommend"` and `build.tests` at `decisions.ts:1257`) so replying `"yes"` matches `Recommended: B) Try again`, while keeping `"Stop here instead of trying again?"` when `Stop` is recommended (`debug.soak` and exhausted limits).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts --loop=fix words Q1 so yes accepts Try again when recommending a raised attempt` fails on `debugLoopQuestion` printing `"Stop here instead of trying again?"` alongside `"Recommended: B) Try again"`

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** `challenge merge` dead `statusFile === undefined` guard crashes with `ENOENT` after writing deferrals and the plan when `--log` directory is absent, or creates a headless `status.jsonl`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/challenge.ts:926` · **Round:** 1
  - **DONE WHEN:** `recordChallengeMerge` in `.bkit/core/engine/commands/workflow/challenge.ts` guards on `!fs.existsSync(statusFile)` (matching line 703) instead of the dead `statusFile === undefined` check so `challenge merge` skips appending `challenge-merge` cleanly when `status.jsonl` does not exist, avoiding post-write `ENOENT` crashes and headless `status.jsonl` files.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `challenge merge skips challenge-merge append instead of crashing or creating a headless status.jsonl when status.jsonl is absent` fails on `challenge merge` crashing with `ENOENT` when `--log` does not exist and creating a headless `status.jsonl` when `--log` exists without one

<!-- bkit:task 16 end -->
<!-- bkit:task 17 start -->

- [x] **TASK 17:** `steps finish` dead `else if` branch lets `--tier`/`--trend` leak onto non-challenge (Initial and Takeover) groups and lets `--trend` leak onto Challenge round 1
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2594` · **Round:** 1
  - **DONE WHEN:** In `.bkit/core/engine/commands/workflow/steps.ts`, `build-plan-tests` and `build-plan-tasks` clear `rowTier` and `rowTrend` unconditionally when `challengeRound === null` (Initial and Takeover groups) and clear `rowTrend` when `challengeRound === 1` (`Challenge round 1 findings`), so stale or accidental challenge flags never write `tier`, `trend`, `model`, or `effort` onto non-challenge groups or `trend` onto round 1.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1` fails on `build-plan-tasks` / `build-plan-tests` writing `tier`, `trend`, `model`, and `effort` onto Initial and Takeover groups when `--tier=normal --trend=stuck` are passed, and writing `trend` onto Challenge round 1 when `--trend=stuck` is passed

<!-- bkit:task 17 end -->
<!-- bkit:task 18 start -->

- [x] **TASK 18:** Uncontained `--plan` and `runPlanPath` paths on `build-plan-tasks` and `build-plan-tests` escape checkout containment in `steps finish`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2565` · **Round:** 1
  - **DONE WHEN:** `steps finish` enforces `containedPlanInput(ctx.cwd, arg)` on `--plan` before input reads or side effects for `build-plan-tests` and `build-plan-tasks` (matching `build-plan-verify` and `build-plan-verify-holistic` per `docs/security.md` § Input validation), and guards the `runPlanPath(file)` fallback at `.bkit/core/engine/commands/workflow/steps.ts:2565-2568` so paths outside the checkout, escaping symlinks, `.git/`, and nested linked worktrees are never read.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-tasks and build-plan-tests refuse --plan paths traversing or symlinked outside cwd` fails on `steps finish` reading an external or symlinked `--plan` file and exiting 0 instead of exiting 2 before input reads and side effects

<!-- bkit:task 18 end -->
<!-- bkit:task 19 start -->

- [x] **TASK 19:** Unvalidated `## Model Overrides` values from consumer `.bkit/prompts.md` allow frontmatter control-character injection and cross-section table bleed into rendered raised agent files
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/render/models.ts:432` · **Round:** 1
  - **DONE WHEN:** `parseModelOverrides` splits on `\r?\n`, stops each `## Model Overrides` scan at the next markdown heading before a table begins, and validates `model` against a strict single-line model-identifier charset (rejecting CR, LF, control characters, and whitespace), and `tomlString` escapes `\r` alongside `\n`.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/models.test.ts` `parseModelOverrides rejects control characters in model overrides and stops at the next heading` fails on `parseModelOverrides` and `extendLookupsWithRaised` accepting bare carriage returns inside a `Model` cell or reading a table under a subsequent heading after an empty `## Model Overrides` section

<!-- bkit:task 19 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 1 findings

<!-- bkit:task 20 start -->

- [x] **TASK 20:** Unvalidated `Raised agent` names in `parseRaisedSubagents` and raw replacement strings in `rewritePromptFrontmatter` allow path-traversal writes and YAML frontmatter injection via exported render helpers
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/render/models.ts:260` · **Round:** 1
  - **DONE WHEN:** `parseRaisedSubagents` validates `spec.raised` against `/^bkit-[a-z0-9-]+$/` and rejects collisions with existing `§ Models` entries, and `rewritePromptFrontmatter` rejects CR, LF, and control characters in `name`, `model`, and `effort` and uses callback replacements so dollar sequences cannot expand frontmatter text.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/models.test.ts` `parseRaisedSubagents rejects path-traversing, non-bkit, or base-colliding raised agent names` fails on `parseRaisedSubagents` accepting a `Raised agent` cell with path separators, missing `bkit-` prefix, or an existing `§ Models` agent name
    - `.bkit/core/engine/render/hosts.test.ts` `rewritePromptFrontmatter rejects line breaks and treats dollar replacement tokens literally` fails on `rewritePromptFrontmatter` injecting extra frontmatter lines from embedded newlines or expanding special dollar replacement sequences

<!-- bkit:task 20 end -->
<!-- bkit:task 21 start -->

- [x] **TASK 21:** Stale `LOOP_RECOMMENDED` in `/bkit-debug` Loop Question fails open past the `debug.soak` and exhausted-limit stop when `decisions counts` exits non-zero
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-debug.md:157` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/workflows/bkit-debug.md` § Loop Question clears `LOOP_RECOMMENDED` alongside `LOOP_ROUTINE` before checking `decisions counts` exit status and restricts the `LOOP_ASK = false` raised auto-continue branch at line 166 to `LOOP_POINT = fix` with `LOOP_LIMIT != true`, with rendered host mirrors and workflow snapshots synced.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `debug.fix Loop Question clears LOOP_RECOMMENDED before error fallback and restricts auto-continue to non-limit fix rounds` fails on Loop Question failing to clear `LOOP_RECOMMENDED` alongside `LOOP_ROUTINE` or allowing `LOOP_ASK = false` auto-continue on `soak` or `LOOP_LIMIT = true`

<!-- bkit:task 21 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Holistic verification gaps

<!-- bkit:task 22 start -->

- [x] **TASK 22:** Refresh worktree capability register (`docs/capabilities.md` and `DETAILS.md`) after Group 5 `hosts.ts` helper addition
  - **READ:**
    - `docs/capabilities.md`: generated capability register.
    - `DETAILS.md`: generated packages diagram copy.
    - `.bkit/core/engine/render/hosts.ts`: updated with `assertSafeFrontmatterValue` in Group 5 Task 20 (`c74575024`).
  - **UPDATE:**
    - `docs/capabilities.md`: rebuild the worktree graph via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` so `n_bkit_core_engine_render` (`83 -> 84`) and `n_bkit_core_engine_render_hosts` (`34 -> 35`) match the worktree.
    - `DETAILS.md`: keep the packages diagram in sync with `docs/capabilities.md` if `bkit-graphify.sh register` updates it.
  - **DEPENDS ON:** 20
  - **DONE WHEN:** `pnpm bkit:graph:check` exits 0 with zero drift on `docs/capabilities.md` (and `DETAILS.md` matches the register).
  - **TEST FIRST:** n/a — generated capability register refresh verified by `pnpm bkit:graph:check`

<!-- bkit:task 22 end -->
<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Challenge round 2 findings

<!-- bkit:task 23 start -->

- [x] **TASK 23:** `counters progress --loop=holistic` still leaks pre-clean `build-holistic-gate` `repeatTests` across a clean holistic PASS after a red-gate rerun
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:1025` · **Round:** 2
  - **DONE WHEN:** In `loopTier` (`.bkit/core/engine/commands/workflow/counters.ts`), when `sinceClean` is true and `lastClean` is found, `repeatRows` slices past both `lastClean`'s `step-done` row and any `test-run` / `step-done` rows of `testStep` carrying `attempt === lastClean.attempt` (which real Step 10 writes after `build-plan-verify-holistic` finishes, including a pre-rerun FAIL `test-run` row followed by a `gateRerun` PASS `test-run` row), so a reopened `build.holistic` closing round does not falsely match pre-clean failures and raise to `tier: "raised"`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress resets repeatTests after a clean holistic PASS that followed a red-gate rerun` fails on `loopTier` slicing at `build-plan-verify-holistic` before `lastClean.attempt`'s `build-holistic-gate` FAIL→PASS rerun `test-run` rows, returning non-empty `repeatTests` and `tier: "raised"` on a reopened closing holistic round

<!-- bkit:task 23 end -->
<!-- bkit:task 24 start -->

- [x] **TASK 24:** `steps finish --step=build-plan-tasks` without `--plan` still reads an uncontained or symlinked `runPlanPath` target at the code-step test-lock check, and Task 18's fallback test is a no-op
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2403` · **Round:** 2
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/steps.ts` guards the `runPlanPath(statusAbs)` fallback at line 2404 with `containedPlanInput(ctx.cwd, ...)` (skipping `fs.readFileSync` and `addTakeoverTasks` when the derived fallback path escapes `cwd`, traverses `.git/`, or symlinks outside `cwd`, matching lines 2118-2124), and `.bkit/core/engine/commands/workflow/steps.test.ts` exercises a real `runPlanPath` target (`docs/plans/{YYYYMM}/{FID}-plan.md` symlinked outside `cwd` beside `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`) rather than an unread `workflow-started.plan` field.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-tasks without --plan refuses to read a symlinked or outside-checkout runPlanPath target` fails on `steps.ts:2406` calling `fs.readFileSync` on a symlinked `docs/plans/202612/fid-plan.md` pointing outside `cwd` when `--plan` is omitted

<!-- bkit:task 24 end -->
<!-- bkit:task 25 start -->

- [x] **TASK 25:** Uncontained `runPlanPath` and `--plan` paths on `CODE_STEPS` (`build-plan-tasks`, `build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`) bypass checkout containment for plan reads and takeover writes in `steps finish`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2404` · **Round:** 2
  - **DONE WHEN:** `steps finish` enforces `containedPlanInput(ctx.cwd, planArg)` before input reads and `bkit:generate` side effects for every `CODE_STEPS` step (`build-plan-tasks`, `build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`) alongside `build-plan-tests` and verify steps, and guards the `runPlanPath(statusAbs)` fallback at `.bkit/core/engine/commands/workflow/steps.ts:2403-2407` with `containedPlanInput` so paths outside the checkout, escaping symlinks, `.git/`, and nested linked worktrees are never read at `steps.ts:2406` or written by `addTakeoverTasks` at `tasks.ts:606` (per `docs/security.md` § Input validation).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish CODE_STEPS guard escaping runPlanPath symlinks and refuse uncontained --plan on gaps-remediate` fails on `build-plan-tasks` without `--plan` reading an external file symlinked at `runPlanPath(statusAbs)` via `steps.ts:2406`, and on `build-plan-gaps-remediate` / `build-plan-gaps-remediate-holistic` accepting external or symlinked `--plan` paths instead of exiting 2 before `bkit:generate` and file reads

<!-- bkit:task 25 end -->
<!-- bkit:group 7 end -->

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

- [ ] Use the required workflow gates for repository-wide type, lint, formatting, prose and suite results. Outside those gates, check only changed files and run `pnpm test` with explicit affected file paths from the lists below.
- [ ] `pnpm bkit:text:ceiling check` matches the current file after any owner action under Q3.
- [ ] `pnpm build && node dist/cli.js help` — built CLI starts cleanly with zero ESM TDZ import cycles.
- [ ] `pnpm bkit check` — zero drift across all five installed host directories (`.claude/`, `.codex/`, `.cursor/`, `.opencode/`, `.agents/plugins/bkit/`).
- [ ] Fresh scratch-consumer dogfood check (`node dist/cli.js install --claude --codex --cursor --opencode=openrouter --antigravity --yes` in repo-root `tmp/`, inspect rendered raised twins on disk, run `node dist/cli.js check`, clean up scratch dir).
- [ ] Unit tests under `.bkit/core/engine/` pass for the affected files.
  - Rendering and installation — `render/models.test.ts`, `render/hosts.test.ts`, `render/trackers.test.ts`, `install/modules/claude.test.ts`.
  - Loop decisions and recording — `ledgers/status.test.ts`, `commands/workflow/counters.test.ts`, `commands/workflow/steps.test.ts`, `commands/workflow/decisions.test.ts`.
  - Instructions and command docs — `tools/cli-doc.test.ts`, `tools/instructions.test.ts`, `tools/instructions-coverage.test.ts`, `tools/instructions-sources.test.ts`.
  - Workflow audits — `audits/workflows/models-table-parity.test.ts`, `audits/workflows/verdict-vocabulary.test.ts`, `audits/workflows/counter-prose-audit.test.ts`, `audits/workflows/owner-wait-rows.test.ts`, `audits/workflows/question-option-format.test.ts`, `audits/workflows/workflow-shape.test.ts`.
  - Documentation and word counts — `audits/repo/shipped-docs-refs.test.ts`, `audits/repo/agent-wording.test.ts`, `audits/repo/agent-text-ceiling.test.ts`.
- [ ] Integration tests under `.bkit/core/engine/` pass for `install/modules/index.integration.test.ts`, `commands/install/check.integration.test.ts` and `commands/workflow/progress.integration.test.ts`.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] Inspect rendered raised twin agent files across installed hosts (`.claude/agents/bkit-build-plan-gaps-remediate-raised.md`, `.claude/agents/bkit-debug-failure-diagnose-raised.md`, `.codex/agents/*-raised.toml`, `.cursor/agents/*-raised.md`, `.opencode/agents/*-raised.md`, `.agents/plugins/bkit/agents/*-raised.md`) to confirm each host carries its expected model and effort pin from `.bkit/core/.bkit/prompts.md`.
- [ ] After real `/bkit-build` and `/bkit-debug` runs exercise raised fix-loop rounds, compare fix-loop pass rate and cost per run against pre-change baseline runs using the recorded `trend`, `tier`, `model`, and `effort` fields on `step-done` rows (issue `#1192` measurement criterion).
