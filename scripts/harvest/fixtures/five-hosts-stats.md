<!-- platform: claude-code -->
# Harvest stats

Generated 2026-10-26 00:00 UTC from 1 chats (2026-10-19 to 2026-10-19) by `scripts/harvest/bkit-harvest.mjs`, across every repo. Each repo's own report is its `.bkit/stats.md` (`bkit stats`). This file is local and gitignored, like all of `harvest/`: it shows the repo names and issue numbers that `harvest/stats.jsonl` stores only as fingerprints.

- A **chat** is one session in one host (Claude Code, Codex, opencode, Cursor, Antigravity) plus all its subagents. **Tokens read** is the context sent on each turn, added up over every turn. Cursor records no token counts: its chats count everywhere except in token medians.
- **Workflow run**: a `/bkit-*` command ran in the chat. **Workbench**: a workflow chat where non-bkit subagents outnumber bkit ones (reused by hand afterwards); left out of the workflow medians. **bkit agents only**: bkit subagents ran but no `/bkit-*` command. **Other**: no bkit at all; medians use chats of 20 turns or more.
- **Turns** are model calls. Output tokens are not shown: Claude Code's subagent transcripts record them about 12 times too low. **Written, est.** is the text, thinking and tool input the model wrote, at 4 characters a token.
- Tokens read come in three types. **Fresh input** was sent without the cache. **Cache written** was sent and stored in the cache. **Cache read** came out of the cache. On a subscription these cost nothing extra, so the report shows tokens, not dollars; the cache-read share says how much of each turn's context the host reused.
- **Run** rows come from the run logs (`docs/plans/<month>/logs/<feature>/status.jsonl`) of every repo a chat ran in: one row per workflow run, with its steps, verify rounds, challenge findings and plan shape.

## Week by week

| Week | bkit versions in use | Chats | Workflow runs | Workbench | bkit agents only | Other | Tokens read, M | Workflow run median, M | Other median, M | Compactions |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-W43 (2026-10-19) | - | 1 | 1 | 0 | 0 | 0 | 0.0 | 0.0 | - | 1 |

### Workflow runs by week

Each cell: runs · median tokens read, M.

| Week | plan |
| --- | --- |
| 2026-W43 (2026-10-19) | 1 · 0.0 |

### Tokens by type, by week

All chats with token counts. M = millions of tokens.

| Week | Tokens read, M | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Workflow runs' cache-read share | Written, est. M |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-W43 (2026-10-19) | 0.0 | 0.0 | 0.0 | 0.0 | 100% | 100% | 0.0 |

## By bkit version

Workflow runs only. The version is the one installed in the chat's repo when the chat started.

| bkit version | Workflow | Runs | Tokens read median, M | p90, M | Fresh input median, M | Cache-read share | Turns median | Subagents median | Orchestrator share | Compactions per run | Abort handovers |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| none | plan | 1 | 0.0 | 0.0 | 0.0 | 100% | 3 | 1 | 67% | 1.0 | 0 |

## By platform

The host the chat ran in. Each cell in the weekly table: chats · tokens read, M.

| Platform | Chats | Workflow runs | Other | Tokens read, M | Workflow run median, M | Host versions | Chats without token counts |
| --- | --- | --- | --- | --- | --- | --- | --- |
| claude-code | 1 | 1 | 0 | 0.0 | 0.0 | 2.1.0 | 0 |

## By model

Every turn counted under the model that answered it, subagents included. One row per model; **As named** lists how each host spells it.

| Model | As named | Platforms | Chats | In workflow runs | Turns | Tokens read, M | Share | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Written, est. k |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| claude-opus-5-5 | claude-opus-5-5 | claude-code | 1 | 1 | 2 | 0.0 | 67% | 0.0 | 0.0 | 0.0 | 100% | 0 |
| claude-sonnet-5-5 | claude-sonnet-5-5 | claude-code | 1 | 1 | 1 | 0.0 | 33% | 0.0 | 0.0 | 0.0 | 100% | 0 |

### Models by week

Tokens read, M, for the six models that read the most.

| Week | claude-opus-5-5 | claude-sonnet-5-5 |
| --- | --- | --- |
| 2026-W43 (2026-10-19) | 0.0 | 0.0 |

## Where workflow tokens go

Workflow runs, all weeks, summed per agent type.

### plan (1 runs)

| Agent | Share | Agents | Turns |
| --- | --- | --- | --- |
| main session | 67% | 1 | 2 |
| bkit-plan-generate | 33% | 1 | 1 |

## Agents

Every bkit agent type across all chats, plus the main session of workflow runs. **Over 120k / 200k**: agents whose largest turn sent at least that much context (from the stored peaks; the lines are this report's choice). **Turn-10 context**: median context an agent sent on its 10th model call (agents with fewer calls left out). **Plan reads**: reads of a plan file, whole / a line range. Tool columns are calls per agent: **grep** = Grep tool + `grep`/`rg`, **sed / cat** = those shell reads, **find / ls** = Glob + those shell lists, **tests** = test-runner commands, **Serena** = Serena MCP calls.

| Agent | Agents | Tokens read per agent, M | Cache-read share | Turns per agent | Peak context, k | Over 120k | Over 200k | Turn-10 context, k | Plan reads | Compactions | Read | Edit | grep | sed / cat | find / ls | tests | Serena |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| main session (workflow runs) | 1 | 0.00 | 100% | 2 | 3 | 0 | 0 | - | 0 / 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
| bkit-plan-generate | 1 | 0.00 | 100% | 1 | 2 | 0 | 0 | - | 0 / 0 | 0 | 1.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |

## By feature

One row per issue: every workflow run in its run logs and every chat that ran a `/bkit-*` command for it. **Tasks** come from the plan run. **Code lines** and **test lines** are lines added plus deleted by the build and debug runs' own commits, from git: each run's first to last commit, cut at every dev merge so merged-in work is left out; plans, run logs and ledgers are left out too. **Active minutes**: time inside the issue's chats with no gap over 5 minutes between events; a gap is a human wait or an idle session. **M per 100 lines**: `-` under 100 code and test lines. **Verify FAIL rounds**: build verify rounds that ended `FAIL`. **Debug after ship**: debug runs for the same issue that started after its ship run ended; a debug run filed under another issue is not counted.

| Issue | Feature | Runs | Chats | Tokens read, M | Cache-read share | Chat minutes | Run minutes | Active run minutes | Tasks | Code lines | Test lines | M per task | M per 100 lines | Verify FAIL rounds | Debug after ship |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| (no repo)#650 | - | - | 1 | 0.0 | 100% | 6 | - | - | - | - | - | - | - | 0 | - |

## Workflow runs, from the run logs

Every run is listed; one whose log changed within the settle window is **open**: counted here, left out of the medians. **Ending**: `done` / `failed` from its last end row; `close-failed` = the work wrote `workflow-done` and only the close after it failed, or its last close found CI never started (a later close that started CI → `done`); with no end row, `decision-pause` when its `build-decision-*.md` is still `Status: OPEN`, else `stopped`; `held` = the last `workflow-done` row says `ending: held` (a local build that published nothing). **Close CI not started**: closes, counted one by one, whose `ciDispatch` found CI never started, by reason.

_none yet_

### Tokens and owner waits per run

The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.

_none yet_

### Build verify loop

**Verify rounds**: per group (an old run's: per sub-plan), each round's verdict and failure count (`P` PASS, `C` CONCERNS, `F` FAIL). **Test-order gaps**: per round, in the same order, `no-red`, `late-red` and the like in the round's report (`-` = report not read); a later build of the same feature overwrites the reports, so an earlier build has them only for files last written during that build. **Gaps fixes**: gaps-remediate rounds by strategy. **Findings** are the reconciled challenge's, by severity (critical / high / medium / low), next to the code and test lines the build's own commits changed.

_none yet_

### Plan shape

Measured on the plan the run closed with: its last version, by group; an old-format run's sub-plans when split. **Tests** and **test files** are per task, median / p90 / max, from each task's `TEST FIRST` entries (`-` = a task without that field); **at each count** = `count:tasks`. No limit is applied: the rows keep every task's numbers. **Complexity** (old-format runs) is the check's own verdict; **Check's reason** quotes its `Session Fit Estimate` from the report on this machine.

_none yet_

### Minutes per step

A step's minutes run from the status row before it to its own, so they include waiting. **Active** is the part of that time inside the issue's chats' active spans (no gap over 5 minutes between events); runs with no counted chat have none. Shares and order use active minutes. Steps that ran more than once in a run (task reds, verify rounds) are summed per run first. Open runs are left out.

## Recent bkit chats and their links

**exact**: the chat printed the `parentSha` of these rows (`bkit workflows close`). **time**: rows from the same repo and workflow written during the chat. **issue**: other chats about the same issue. **Outcome** comes from the exact `outcome` row, or from the time-linked one when there is exactly one.

| Started | Repo | Issue | Kind | Workflows | bkit version | Tokens read, M | exact | time | issue | Outcome |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-10-19 | (no repo) | (no repo)#650 | workflow | plan | none | 0.0 | - | - | - | - |

## Biggest chats, last 4 weeks

| Started | Repo | Issue | Kind | Tokens read, M | Turns | Subagents | Peak context, k | Compactions | Tool errors | Human prompts |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-10-19 | (no repo) | (no repo)#650 | workflow | 0.0 | 3 | 1 | 3 | 1 | 1 | 1 |

## Run check

Every settled workflow run should appear twice: as an `outcome` row its close wrote to the repo's `.bkit/stats.jsonl`, and as a `run` row rebuilt from its run log. **Outcome only**: the run log is gone or was not scanned. **Run only**: the close never wrote its row.

_none yet_

<!-- platform: codex -->
# Harvest stats

Generated 2026-10-26 00:00 UTC from 2 chats (2026-10-19 to 2026-10-19) by `scripts/harvest/bkit-harvest.mjs`, across every repo. Each repo's own report is its `.bkit/stats.md` (`bkit stats`). This file is local and gitignored, like all of `harvest/`: it shows the repo names and issue numbers that `harvest/stats.jsonl` stores only as fingerprints.

- A **chat** is one session in one host (Claude Code, Codex, opencode, Cursor, Antigravity) plus all its subagents. **Tokens read** is the context sent on each turn, added up over every turn. Cursor records no token counts: its chats count everywhere except in token medians.
- **Workflow run**: a `/bkit-*` command ran in the chat. **Workbench**: a workflow chat where non-bkit subagents outnumber bkit ones (reused by hand afterwards); left out of the workflow medians. **bkit agents only**: bkit subagents ran but no `/bkit-*` command. **Other**: no bkit at all; medians use chats of 20 turns or more.
- **Turns** are model calls. Output tokens are not shown: Claude Code's subagent transcripts record them about 12 times too low. **Written, est.** is the text, thinking and tool input the model wrote, at 4 characters a token.
- Tokens read come in three types. **Fresh input** was sent without the cache. **Cache written** was sent and stored in the cache. **Cache read** came out of the cache. On a subscription these cost nothing extra, so the report shows tokens, not dollars; the cache-read share says how much of each turn's context the host reused.
- **Run** rows come from the run logs (`docs/plans/<month>/logs/<feature>/status.jsonl`) of every repo a chat ran in: one row per workflow run, with its steps, verify rounds, challenge findings and plan shape.

## Week by week

| Week | bkit versions in use | Chats | Workflow runs | Workbench | bkit agents only | Other | Tokens read, M | Workflow run median, M | Other median, M | Compactions |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-W43 (2026-10-19) | - | 2 | 0 | 1 | 0 | 1 | 0.0 | - | - | 1 |

### Workflow runs by week

Each cell: runs · median tokens read, M.

| Week |
| --- |
| 2026-W43 (2026-10-19) |

### Tokens by type, by week

All chats with token counts. M = millions of tokens.

| Week | Tokens read, M | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Workflow runs' cache-read share | Written, est. M |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-W43 (2026-10-19) | 0.0 | 0.0 | 0.0 | 0.0 | 77% | - | 0.0 |

## By bkit version

Workflow runs only. The version is the one installed in the chat's repo when the chat started.

_none yet_

## By platform

The host the chat ran in. Each cell in the weekly table: chats · tokens read, M.

| Platform | Chats | Workflow runs | Other | Tokens read, M | Workflow run median, M | Host versions | Chats without token counts |
| --- | --- | --- | --- | --- | --- | --- | --- |
| codex | 2 | 0 | 1 | 0.0 | - | 0.146.0 | 0 |

## By model

Every turn counted under the model that answered it, subagents included. One row per model; **As named** lists how each host spells it.

| Model | As named | Platforms | Chats | In workflow runs | Turns | Tokens read, M | Share | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Written, est. k |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| gpt-5-5-codex | gpt-5.5-codex | codex | 2 | 0 | 3 | 0.0 | 92% | 0.0 | 0.0 | 0.0 | 84% | 0 |
| gpt-5-5-codex-mini | gpt-5.5-codex-mini | codex | 1 | 0 | 1 | 0.0 | 8% | 0.0 | 0.0 | 0.0 | 0% | 0 |

### Models by week

Tokens read, M, for the six models that read the most.

| Week | gpt-5-5-codex | gpt-5-5-codex-mini |
| --- | --- | --- |
| 2026-W43 (2026-10-19) | 0.0 | 0.0 |

## Where workflow tokens go

Workflow runs, all weeks, summed per agent type.

## Agents

Every bkit agent type across all chats, plus the main session of workflow runs. **Over 120k / 200k**: agents whose largest turn sent at least that much context (from the stored peaks; the lines are this report's choice). **Turn-10 context**: median context an agent sent on its 10th model call (agents with fewer calls left out). **Plan reads**: reads of a plan file, whole / a line range. Tool columns are calls per agent: **grep** = Grep tool + `grep`/`rg`, **sed / cat** = those shell reads, **find / ls** = Glob + those shell lists, **tests** = test-runner commands, **Serena** = Serena MCP calls.

_none yet_

## By feature

One row per issue: every workflow run in its run logs and every chat that ran a `/bkit-*` command for it. **Tasks** come from the plan run. **Code lines** and **test lines** are lines added plus deleted by the build and debug runs' own commits, from git: each run's first to last commit, cut at every dev merge so merged-in work is left out; plans, run logs and ledgers are left out too. **Active minutes**: time inside the issue's chats with no gap over 5 minutes between events; a gap is a human wait or an idle session. **M per 100 lines**: `-` under 100 code and test lines. **Verify FAIL rounds**: build verify rounds that ended `FAIL`. **Debug after ship**: debug runs for the same issue that started after its ship run ended; a debug run filed under another issue is not counted.

| Issue | Feature | Runs | Chats | Tokens read, M | Cache-read share | Chat minutes | Run minutes | Active run minutes | Tasks | Code lines | Test lines | M per task | M per 100 lines | Verify FAIL rounds | Debug after ship |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| (no repo)#652 | - | - | 1 | 0.0 | 78% | 6 | - | - | - | - | - | - | - | 0 | - |

## Workflow runs, from the run logs

Every run is listed; one whose log changed within the settle window is **open**: counted here, left out of the medians. **Ending**: `done` / `failed` from its last end row; `close-failed` = the work wrote `workflow-done` and only the close after it failed, or its last close found CI never started (a later close that started CI → `done`); with no end row, `decision-pause` when its `build-decision-*.md` is still `Status: OPEN`, else `stopped`; `held` = the last `workflow-done` row says `ending: held` (a local build that published nothing). **Close CI not started**: closes, counted one by one, whose `ciDispatch` found CI never started, by reason.

_none yet_

### Tokens and owner waits per run

The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.

_none yet_

### Build verify loop

**Verify rounds**: per group (an old run's: per sub-plan), each round's verdict and failure count (`P` PASS, `C` CONCERNS, `F` FAIL). **Test-order gaps**: per round, in the same order, `no-red`, `late-red` and the like in the round's report (`-` = report not read); a later build of the same feature overwrites the reports, so an earlier build has them only for files last written during that build. **Gaps fixes**: gaps-remediate rounds by strategy. **Findings** are the reconciled challenge's, by severity (critical / high / medium / low), next to the code and test lines the build's own commits changed.

_none yet_

### Plan shape

Measured on the plan the run closed with: its last version, by group; an old-format run's sub-plans when split. **Tests** and **test files** are per task, median / p90 / max, from each task's `TEST FIRST` entries (`-` = a task without that field); **at each count** = `count:tasks`. No limit is applied: the rows keep every task's numbers. **Complexity** (old-format runs) is the check's own verdict; **Check's reason** quotes its `Session Fit Estimate` from the report on this machine.

_none yet_

### Minutes per step

A step's minutes run from the status row before it to its own, so they include waiting. **Active** is the part of that time inside the issue's chats' active spans (no gap over 5 minutes between events); runs with no counted chat have none. Shares and order use active minutes. Steps that ran more than once in a run (task reds, verify rounds) are summed per run first. Open runs are left out.

## Recent bkit chats and their links

**exact**: the chat printed the `parentSha` of these rows (`bkit workflows close`). **time**: rows from the same repo and workflow written during the chat. **issue**: other chats about the same issue. **Outcome** comes from the exact `outcome` row, or from the time-linked one when there is exactly one.

| Started | Repo | Issue | Kind | Workflows | bkit version | Tokens read, M | exact | time | issue | Outcome |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-10-19 | (no repo) | (no repo)#652 | workbench | build | none | 0.0 | - | - | - | - |

## Biggest chats, last 4 weeks

| Started | Repo | Issue | Kind | Tokens read, M | Turns | Subagents | Peak context, k | Compactions | Tool errors | Human prompts |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-10-19 | (no repo) | (no repo)#652 | workbench | 0.0 | 3 | 1 | 12 | 1 | 1 | 1 |
| 2026-10-19 | (no repo) | (no repo)#658 | other | 0.0 | 1 | 0 | 1 | 0 | 0 | 1 |

## Run check

Every settled workflow run should appear twice: as an `outcome` row its close wrote to the repo's `.bkit/stats.jsonl`, and as a `run` row rebuilt from its run log. **Outcome only**: the run log is gone or was not scanned. **Run only**: the close never wrote its row.

_none yet_

<!-- platform: opencode -->
# Harvest stats

Generated 2026-10-26 00:00 UTC from 2 chats (2026-10-19 to 2026-10-19) by `scripts/harvest/bkit-harvest.mjs`, across every repo. Each repo's own report is its `.bkit/stats.md` (`bkit stats`). This file is local and gitignored, like all of `harvest/`: it shows the repo names and issue numbers that `harvest/stats.jsonl` stores only as fingerprints.

- A **chat** is one session in one host (Claude Code, Codex, opencode, Cursor, Antigravity) plus all its subagents. **Tokens read** is the context sent on each turn, added up over every turn. Cursor records no token counts: its chats count everywhere except in token medians.
- **Workflow run**: a `/bkit-*` command ran in the chat. **Workbench**: a workflow chat where non-bkit subagents outnumber bkit ones (reused by hand afterwards); left out of the workflow medians. **bkit agents only**: bkit subagents ran but no `/bkit-*` command. **Other**: no bkit at all; medians use chats of 20 turns or more.
- **Turns** are model calls. Output tokens are not shown: Claude Code's subagent transcripts record them about 12 times too low. **Written, est.** is the text, thinking and tool input the model wrote, at 4 characters a token.
- Tokens read come in three types. **Fresh input** was sent without the cache. **Cache written** was sent and stored in the cache. **Cache read** came out of the cache. On a subscription these cost nothing extra, so the report shows tokens, not dollars; the cache-read share says how much of each turn's context the host reused.
- **Run** rows come from the run logs (`docs/plans/<month>/logs/<feature>/status.jsonl`) of every repo a chat ran in: one row per workflow run, with its steps, verify rounds, challenge findings and plan shape.

## Week by week

| Week | bkit versions in use | Chats | Workflow runs | Workbench | bkit agents only | Other | Tokens read, M | Workflow run median, M | Other median, M | Compactions |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-W43 (2026-10-19) | (no repo) 5.4.0 | 2 | 1 | 0 | 0 | 1 | 0.0 | 0.0 | - | 1 |

### Workflow runs by week

Each cell: runs · median tokens read, M.

| Week | design |
| --- | --- |
| 2026-W43 (2026-10-19) | 1 · 0.0 |

### Tokens by type, by week

All chats with token counts. M = millions of tokens.

| Week | Tokens read, M | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Workflow runs' cache-read share | Written, est. M |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-W43 (2026-10-19) | 0.0 | 0.0 | 0.0 | 0.0 | 72% | 86% | 0.0 |

## By bkit version

Workflow runs only. The version is the one installed in the chat's repo when the chat started.

| bkit version | Workflow | Runs | Tokens read median, M | p90, M | Fresh input median, M | Cache-read share | Turns median | Subagents median | Orchestrator share | Compactions per run | Abort handovers |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5.4.0 | design | 1 | 0.0 | 0.0 | 0.0 | 86% | 2 | 1 | 95% | 0.0 | 0 |

## By platform

The host the chat ran in. Each cell in the weekly table: chats · tokens read, M.

| Platform | Chats | Workflow runs | Other | Tokens read, M | Workflow run median, M | Host versions | Chats without token counts |
| --- | --- | --- | --- | --- | --- | --- | --- |
| opencode | 2 | 1 | 1 | 0.0 | 0.0 | 2.1.2 | 0 |

## By model

Every turn counted under the model that answered it, subagents included. One row per model; **As named** lists how each host spells it.

| Model | As named | Platforms | Chats | In workflow runs | Turns | Tokens read, M | Share | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Written, est. k |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| claude-opus-5-5 | anthropic/claude-opus-5.5 | opencode | 2 | 1 | 2 | 0.0 | 96% | 0.0 | 0.0 | 0.0 | 75% | 0 |
| deepseek-v4-1-flash | deepseek/deepseek-v4.1-flash | opencode | 1 | 1 | 1 | 0.0 | 4% | 0.0 | 0.0 | 0.0 | 0% | 0 |

### Models by week

Tokens read, M, for the six models that read the most.

| Week | claude-opus-5-5 | deepseek-v4-1-flash |
| --- | --- | --- |
| 2026-W43 (2026-10-19) | 0.0 | 0.0 |

## Where workflow tokens go

Workflow runs, all weeks, summed per agent type.

### design (1 runs)

| Agent | Share | Agents | Turns |
| --- | --- | --- | --- |
| main session | 95% | 1 | 1 |
| bkit-design-generate | 5% | 1 | 1 |

## Agents

Every bkit agent type across all chats, plus the main session of workflow runs. **Over 120k / 200k**: agents whose largest turn sent at least that much context (from the stored peaks; the lines are this report's choice). **Turn-10 context**: median context an agent sent on its 10th model call (agents with fewer calls left out). **Plan reads**: reads of a plan file, whole / a line range. Tool columns are calls per agent: **grep** = Grep tool + `grep`/`rg`, **sed / cat** = those shell reads, **find / ls** = Glob + those shell lists, **tests** = test-runner commands, **Serena** = Serena MCP calls.

| Agent | Agents | Tokens read per agent, M | Cache-read share | Turns per agent | Peak context, k | Over 120k | Over 200k | Turn-10 context, k | Plan reads | Compactions | Read | Edit | grep | sed / cat | find / ls | tests | Serena |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| main session (workflow runs) | 1 | 0.01 | 90% | 1 | 10 | 0 | 0 | - | 0 / 0 | 0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
| bkit-design-generate | 1 | 0.00 | 0% | 1 | 1 | 0 | 0 | - | 0 / 0 | 0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |

## By feature

One row per issue: every workflow run in its run logs and every chat that ran a `/bkit-*` command for it. **Tasks** come from the plan run. **Code lines** and **test lines** are lines added plus deleted by the build and debug runs' own commits, from git: each run's first to last commit, cut at every dev merge so merged-in work is left out; plans, run logs and ledgers are left out too. **Active minutes**: time inside the issue's chats with no gap over 5 minutes between events; a gap is a human wait or an idle session. **M per 100 lines**: `-` under 100 code and test lines. **Verify FAIL rounds**: build verify rounds that ended `FAIL`. **Debug after ship**: debug runs for the same issue that started after its ship run ended; a debug run filed under another issue is not counted.

| Issue | Feature | Runs | Chats | Tokens read, M | Cache-read share | Chat minutes | Run minutes | Active run minutes | Tasks | Code lines | Test lines | M per task | M per 100 lines | Verify FAIL rounds | Debug after ship |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| (no repo)#653 | - | - | 1 | 0.0 | 86% | 3 | - | - | - | - | - | - | - | 0 | - |

## Workflow runs, from the run logs

Every run is listed; one whose log changed within the settle window is **open**: counted here, left out of the medians. **Ending**: `done` / `failed` from its last end row; `close-failed` = the work wrote `workflow-done` and only the close after it failed, or its last close found CI never started (a later close that started CI → `done`); with no end row, `decision-pause` when its `build-decision-*.md` is still `Status: OPEN`, else `stopped`; `held` = the last `workflow-done` row says `ending: held` (a local build that published nothing). **Close CI not started**: closes, counted one by one, whose `ciDispatch` found CI never started, by reason.

_none yet_

### Tokens and owner waits per run

The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.

_none yet_

### Build verify loop

**Verify rounds**: per group (an old run's: per sub-plan), each round's verdict and failure count (`P` PASS, `C` CONCERNS, `F` FAIL). **Test-order gaps**: per round, in the same order, `no-red`, `late-red` and the like in the round's report (`-` = report not read); a later build of the same feature overwrites the reports, so an earlier build has them only for files last written during that build. **Gaps fixes**: gaps-remediate rounds by strategy. **Findings** are the reconciled challenge's, by severity (critical / high / medium / low), next to the code and test lines the build's own commits changed.

_none yet_

### Plan shape

Measured on the plan the run closed with: its last version, by group; an old-format run's sub-plans when split. **Tests** and **test files** are per task, median / p90 / max, from each task's `TEST FIRST` entries (`-` = a task without that field); **at each count** = `count:tasks`. No limit is applied: the rows keep every task's numbers. **Complexity** (old-format runs) is the check's own verdict; **Check's reason** quotes its `Session Fit Estimate` from the report on this machine.

_none yet_

### Minutes per step

A step's minutes run from the status row before it to its own, so they include waiting. **Active** is the part of that time inside the issue's chats' active spans (no gap over 5 minutes between events); runs with no counted chat have none. Shares and order use active minutes. Steps that ran more than once in a run (task reds, verify rounds) are summed per run first. Open runs are left out.

## Recent bkit chats and their links

**exact**: the chat printed the `parentSha` of these rows (`bkit workflows close`). **time**: rows from the same repo and workflow written during the chat. **issue**: other chats about the same issue. **Outcome** comes from the exact `outcome` row, or from the time-linked one when there is exactly one.

| Started | Repo | Issue | Kind | Workflows | bkit version | Tokens read, M | exact | time | issue | Outcome |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-10-19 | (no repo) | (no repo)#653 | workflow | design | 5.4.0 (prompt) | 0.0 | - | - | - | - |

## Biggest chats, last 4 weeks

| Started | Repo | Issue | Kind | Tokens read, M | Turns | Subagents | Peak context, k | Compactions | Tool errors | Human prompts |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-10-19 | (no repo) | (no repo)#653 | workflow | 0.0 | 2 | 1 | 10 | 0 | 1 | 1 |
| 2026-10-19 | (no repo) | (no repo)#654 | other | 0.0 | 1 | 0 | 2 | 1 | 0 | 1 |

## Run check

Every settled workflow run should appear twice: as an `outcome` row its close wrote to the repo's `.bkit/stats.jsonl`, and as a `run` row rebuilt from its run log. **Outcome only**: the run log is gone or was not scanned. **Run only**: the close never wrote its row.

_none yet_

<!-- platform: cursor -->
# Harvest stats

Generated 2026-10-26 00:00 UTC from 4 chats (2026-10-19 to 2026-10-23) by `scripts/harvest/bkit-harvest.mjs`, across every repo. Each repo's own report is its `.bkit/stats.md` (`bkit stats`). This file is local and gitignored, like all of `harvest/`: it shows the repo names and issue numbers that `harvest/stats.jsonl` stores only as fingerprints.

- A **chat** is one session in one host (Claude Code, Codex, opencode, Cursor, Antigravity) plus all its subagents. **Tokens read** is the context sent on each turn, added up over every turn. Cursor records no token counts: its chats count everywhere except in token medians.
- **Workflow run**: a `/bkit-*` command ran in the chat. **Workbench**: a workflow chat where non-bkit subagents outnumber bkit ones (reused by hand afterwards); left out of the workflow medians. **bkit agents only**: bkit subagents ran but no `/bkit-*` command. **Other**: no bkit at all; medians use chats of 20 turns or more.
- **Turns** are model calls. Output tokens are not shown: Claude Code's subagent transcripts record them about 12 times too low. **Written, est.** is the text, thinking and tool input the model wrote, at 4 characters a token.
- Tokens read come in three types. **Fresh input** was sent without the cache. **Cache written** was sent and stored in the cache. **Cache read** came out of the cache. On a subscription these cost nothing extra, so the report shows tokens, not dollars; the cache-read share says how much of each turn's context the host reused.
- **Run** rows come from the run logs (`docs/plans/<month>/logs/<feature>/status.jsonl`) of every repo a chat ran in: one row per workflow run, with its steps, verify rounds, challenge findings and plan shape.

## Week by week

| Week | bkit versions in use | Chats | Workflow runs | Workbench | bkit agents only | Other | Tokens read, M | Workflow run median, M | Other median, M | Compactions |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-W43 (2026-10-19) | - | 4 | 0 | 1 | 0 | 3 | 0.0 | - | - | 0 |

### Workflow runs by week

Each cell: runs · median tokens read, M.

| Week |
| --- |
| 2026-W43 (2026-10-19) |

### Tokens by type, by week

All chats with token counts. M = millions of tokens.

| Week | Tokens read, M | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Workflow runs' cache-read share | Written, est. M |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-W43 (2026-10-19) | - | - | - | - | - | - | - |

## By bkit version

Workflow runs only. The version is the one installed in the chat's repo when the chat started.

_none yet_

## By platform

The host the chat ran in. Each cell in the weekly table: chats · tokens read, M.

| Platform | Chats | Workflow runs | Other | Tokens read, M | Workflow run median, M | Host versions | Chats without token counts |
| --- | --- | --- | --- | --- | --- | --- | --- |
| cursor | 4 | 0 | 3 | 0.0 | - | - | 4 |

## By model

Every turn counted under the model that answered it, subagents included. One row per model; **As named** lists how each host spells it.

| Model | As named | Platforms | Chats | In workflow runs | Turns | Tokens read, M | Share | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Written, est. k |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| (not recorded) | - | cursor | 3 | 0 | 3 | 0.0 | 0% | 0.0 | 0.0 | 0.0 | - | 0 |
| claude-opus-5-5 | claude-opus-5-5-high-fast | cursor | 1 | 0 | 2 | 0.0 | 0% | 0.0 | 0.0 | 0.0 | - | 0 |
| composer-2-5 | composer-2.5 | cursor | 1 | 0 | 1 | 0.0 | 0% | 0.0 | 0.0 | 0.0 | - | 0 |

### Models by week

Tokens read, M, for the six models that read the most.

| Week | (not recorded) | claude-opus-5-5 | composer-2-5 |
| --- | --- | --- | --- |
| 2026-W43 (2026-10-19) | - | - | - |

## Where workflow tokens go

Workflow runs, all weeks, summed per agent type.

## Agents

Every bkit agent type across all chats, plus the main session of workflow runs. **Over 120k / 200k**: agents whose largest turn sent at least that much context (from the stored peaks; the lines are this report's choice). **Turn-10 context**: median context an agent sent on its 10th model call (agents with fewer calls left out). **Plan reads**: reads of a plan file, whole / a line range. Tool columns are calls per agent: **grep** = Grep tool + `grep`/`rg`, **sed / cat** = those shell reads, **find / ls** = Glob + those shell lists, **tests** = test-runner commands, **Serena** = Serena MCP calls.

_none yet_

## By feature

One row per issue: every workflow run in its run logs and every chat that ran a `/bkit-*` command for it. **Tasks** come from the plan run. **Code lines** and **test lines** are lines added plus deleted by the build and debug runs' own commits, from git: each run's first to last commit, cut at every dev merge so merged-in work is left out; plans, run logs and ledgers are left out too. **Active minutes**: time inside the issue's chats with no gap over 5 minutes between events; a gap is a human wait or an idle session. **M per 100 lines**: `-` under 100 code and test lines. **Verify FAIL rounds**: build verify rounds that ended `FAIL`. **Debug after ship**: debug runs for the same issue that started after its ship run ended; a debug run filed under another issue is not counted.

| Issue | Feature | Runs | Chats | Tokens read, M | Cache-read share | Chat minutes | Run minutes | Active run minutes | Tasks | Code lines | Test lines | M per task | M per 100 lines | Verify FAIL rounds | Debug after ship |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| (no repo)#655 | - | - | 1 | - | - | 10 | - | - | - | - | - | - | - | 0 | - |

## Workflow runs, from the run logs

Every run is listed; one whose log changed within the settle window is **open**: counted here, left out of the medians. **Ending**: `done` / `failed` from its last end row; `close-failed` = the work wrote `workflow-done` and only the close after it failed, or its last close found CI never started (a later close that started CI → `done`); with no end row, `decision-pause` when its `build-decision-*.md` is still `Status: OPEN`, else `stopped`; `held` = the last `workflow-done` row says `ending: held` (a local build that published nothing). **Close CI not started**: closes, counted one by one, whose `ciDispatch` found CI never started, by reason.

_none yet_

### Tokens and owner waits per run

The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.

_none yet_

### Build verify loop

**Verify rounds**: per group (an old run's: per sub-plan), each round's verdict and failure count (`P` PASS, `C` CONCERNS, `F` FAIL). **Test-order gaps**: per round, in the same order, `no-red`, `late-red` and the like in the round's report (`-` = report not read); a later build of the same feature overwrites the reports, so an earlier build has them only for files last written during that build. **Gaps fixes**: gaps-remediate rounds by strategy. **Findings** are the reconciled challenge's, by severity (critical / high / medium / low), next to the code and test lines the build's own commits changed.

_none yet_

### Plan shape

Measured on the plan the run closed with: its last version, by group; an old-format run's sub-plans when split. **Tests** and **test files** are per task, median / p90 / max, from each task's `TEST FIRST` entries (`-` = a task without that field); **at each count** = `count:tasks`. No limit is applied: the rows keep every task's numbers. **Complexity** (old-format runs) is the check's own verdict; **Check's reason** quotes its `Session Fit Estimate` from the report on this machine.

_none yet_

### Minutes per step

A step's minutes run from the status row before it to its own, so they include waiting. **Active** is the part of that time inside the issue's chats' active spans (no gap over 5 minutes between events); runs with no counted chat have none. Shares and order use active minutes. Steps that ran more than once in a run (task reds, verify rounds) are summed per run first. Open runs are left out.

## Recent bkit chats and their links

**exact**: the chat printed the `parentSha` of these rows (`bkit workflows close`). **time**: rows from the same repo and workflow written during the chat. **issue**: other chats about the same issue. **Outcome** comes from the exact `outcome` row, or from the time-linked one when there is exactly one.

| Started | Repo | Issue | Kind | Workflows | bkit version | Tokens read, M | exact | time | issue | Outcome |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-10-19 | (no repo) | (no repo)#655 | workbench | ship | none | 0.0 | - | - | - | - |

## Biggest chats, last 4 weeks

| Started | Repo | Issue | Kind | Tokens read, M | Turns | Subagents | Peak context, k | Compactions | Tool errors | Human prompts |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-10-19 | (no repo) | (no repo)#655 | workbench | 0.0 | 3 | 1 | 0 | 0 | 1 | 1 |
| 2026-10-23 | (no repo) | - | other | 0.0 | 1 | 0 | 0 | 0 | 0 | 0 |
| 2026-10-23 | (no repo) | - | other | 0.0 | 1 | 0 | 0 | 0 | 0 | 0 |
| 2026-10-23 | (no repo) | (no repo)#656 | other | 0.0 | 1 | 0 | 0 | 0 | 0 | 1 |

## Run check

Every settled workflow run should appear twice: as an `outcome` row its close wrote to the repo's `.bkit/stats.jsonl`, and as a `run` row rebuilt from its run log. **Outcome only**: the run log is gone or was not scanned. **Run only**: the close never wrote its row.

_none yet_

<!-- platform: antigravity -->
# Harvest stats

Generated 2026-10-26 00:00 UTC from 3 chats (2026-10-19 to 2026-10-19) by `scripts/harvest/bkit-harvest.mjs`, across every repo. Each repo's own report is its `.bkit/stats.md` (`bkit stats`). This file is local and gitignored, like all of `harvest/`: it shows the repo names and issue numbers that `harvest/stats.jsonl` stores only as fingerprints.

- A **chat** is one session in one host (Claude Code, Codex, opencode, Cursor, Antigravity) plus all its subagents. **Tokens read** is the context sent on each turn, added up over every turn. Cursor records no token counts: its chats count everywhere except in token medians.
- **Workflow run**: a `/bkit-*` command ran in the chat. **Workbench**: a workflow chat where non-bkit subagents outnumber bkit ones (reused by hand afterwards); left out of the workflow medians. **bkit agents only**: bkit subagents ran but no `/bkit-*` command. **Other**: no bkit at all; medians use chats of 20 turns or more.
- **Turns** are model calls. Output tokens are not shown: Claude Code's subagent transcripts record them about 12 times too low. **Written, est.** is the text, thinking and tool input the model wrote, at 4 characters a token.
- Tokens read come in three types. **Fresh input** was sent without the cache. **Cache written** was sent and stored in the cache. **Cache read** came out of the cache. On a subscription these cost nothing extra, so the report shows tokens, not dollars; the cache-read share says how much of each turn's context the host reused.
- **Run** rows come from the run logs (`docs/plans/<month>/logs/<feature>/status.jsonl`) of every repo a chat ran in: one row per workflow run, with its steps, verify rounds, challenge findings and plan shape.

## Week by week

| Week | bkit versions in use | Chats | Workflow runs | Workbench | bkit agents only | Other | Tokens read, M | Workflow run median, M | Other median, M | Compactions |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-W43 (2026-10-19) | - | 3 | 2 | 0 | 0 | 1 | 0.0 | 0.0 | - | 0 |

### Workflow runs by week

Each cell: runs · median tokens read, M.

| Week | debug |
| --- | --- |
| 2026-W43 (2026-10-19) | 2 · 0.0 |

### Tokens by type, by week

All chats with token counts. M = millions of tokens.

| Week | Tokens read, M | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Workflow runs' cache-read share | Written, est. M |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-W43 (2026-10-19) | 0.0 | 0.0 | 0.0 | 0.0 | 88% | 88% | 0.0 |

## By bkit version

Workflow runs only. The version is the one installed in the chat's repo when the chat started.

| bkit version | Workflow | Runs | Tokens read median, M | p90, M | Fresh input median, M | Cache-read share | Turns median | Subagents median | Orchestrator share | Compactions per run | Abort handovers |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| none | debug | 2 | 0.0 | 0.0 | 0.0 | 88% | 2 | 0 | 100% | 0.0 | 0 |

## By platform

The host the chat ran in. Each cell in the weekly table: chats · tokens read, M.

| Platform | Chats | Workflow runs | Other | Tokens read, M | Workflow run median, M | Host versions | Chats without token counts |
| --- | --- | --- | --- | --- | --- | --- | --- |
| antigravity | 3 | 2 | 1 | 0.0 | 0.0 | - | 0 |

## By model

Every turn counted under the model that answered it, subagents included. One row per model; **As named** lists how each host spells it.

| Model | As named | Platforms | Chats | In workflow runs | Turns | Tokens read, M | Share | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Written, est. k |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| gemini-3-8-flash-n | gemini-3.8-flash-n | antigravity | 1 | 1 | 2 | 0.0 | 100% | 0.0 | 0.0 | 0.0 | 88% | 0 |
| gemini-3-5-flash | gemini-3.5-flash | antigravity | 2 | 1 | 2 | 0.0 | 0% | 0.0 | 0.0 | 0.0 | 9% | 0 |

### Models by week

Tokens read, M, for the six models that read the most.

| Week | gemini-3-8-flash-n | gemini-3-5-flash |
| --- | --- | --- |
| 2026-W43 (2026-10-19) | 0.0 | 0.0 |

## Where workflow tokens go

Workflow runs, all weeks, summed per agent type.

### debug (2 runs)

| Agent | Share | Agents | Turns |
| --- | --- | --- | --- |
| main session | 100% | 2 | 3 |

## Agents

Every bkit agent type across all chats, plus the main session of workflow runs. **Over 120k / 200k**: agents whose largest turn sent at least that much context (from the stored peaks; the lines are this report's choice). **Turn-10 context**: median context an agent sent on its 10th model call (agents with fewer calls left out). **Plan reads**: reads of a plan file, whole / a line range. Tool columns are calls per agent: **grep** = Grep tool + `grep`/`rg`, **sed / cat** = those shell reads, **find / ls** = Glob + those shell lists, **tests** = test-runner commands, **Serena** = Serena MCP calls.

| Agent | Agents | Tokens read per agent, M | Cache-read share | Turns per agent | Peak context, k | Over 120k | Over 200k | Turn-10 context, k | Plan reads | Compactions | Read | Edit | grep | sed / cat | find / ls | tests | Serena |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| main session (workflow runs) | 2 | 0.01 | 88% | 2 | 5 | 0 | 0 | - | 0 / 0 | 0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.5 | 0.0 |

## By feature

One row per issue: every workflow run in its run logs and every chat that ran a `/bkit-*` command for it. **Tasks** come from the plan run. **Code lines** and **test lines** are lines added plus deleted by the build and debug runs' own commits, from git: each run's first to last commit, cut at every dev merge so merged-in work is left out; plans, run logs and ledgers are left out too. **Active minutes**: time inside the issue's chats with no gap over 5 minutes between events; a gap is a human wait or an idle session. **M per 100 lines**: `-` under 100 code and test lines. **Verify FAIL rounds**: build verify rounds that ended `FAIL`. **Debug after ship**: debug runs for the same issue that started after its ship run ended; a debug run filed under another issue is not counted.

| Issue | Feature | Runs | Chats | Tokens read, M | Cache-read share | Chat minutes | Run minutes | Active run minutes | Tasks | Code lines | Test lines | M per task | M per 100 lines | Verify FAIL rounds | Debug after ship |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| fp:76ac15c8df95 | - | - | 1 | 0.0 | 88% | 2 | - | - | - | - | - | - | - | 0 | - |
| (no repo)#657 | - | - | 1 | 0.0 | 9% | 0 | - | - | - | - | - | - | - | 0 | - |

## Workflow runs, from the run logs

Every run is listed; one whose log changed within the settle window is **open**: counted here, left out of the medians. **Ending**: `done` / `failed` from its last end row; `close-failed` = the work wrote `workflow-done` and only the close after it failed, or its last close found CI never started (a later close that started CI → `done`); with no end row, `decision-pause` when its `build-decision-*.md` is still `Status: OPEN`, else `stopped`; `held` = the last `workflow-done` row says `ending: held` (a local build that published nothing). **Close CI not started**: closes, counted one by one, whose `ciDispatch` found CI never started, by reason.

_none yet_

### Tokens and owner waits per run

The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.

_none yet_

### Build verify loop

**Verify rounds**: per group (an old run's: per sub-plan), each round's verdict and failure count (`P` PASS, `C` CONCERNS, `F` FAIL). **Test-order gaps**: per round, in the same order, `no-red`, `late-red` and the like in the round's report (`-` = report not read); a later build of the same feature overwrites the reports, so an earlier build has them only for files last written during that build. **Gaps fixes**: gaps-remediate rounds by strategy. **Findings** are the reconciled challenge's, by severity (critical / high / medium / low), next to the code and test lines the build's own commits changed.

_none yet_

### Plan shape

Measured on the plan the run closed with: its last version, by group; an old-format run's sub-plans when split. **Tests** and **test files** are per task, median / p90 / max, from each task's `TEST FIRST` entries (`-` = a task without that field); **at each count** = `count:tasks`. No limit is applied: the rows keep every task's numbers. **Complexity** (old-format runs) is the check's own verdict; **Check's reason** quotes its `Session Fit Estimate` from the report on this machine.

_none yet_

### Minutes per step

A step's minutes run from the status row before it to its own, so they include waiting. **Active** is the part of that time inside the issue's chats' active spans (no gap over 5 minutes between events); runs with no counted chat have none. Shares and order use active minutes. Steps that ran more than once in a run (task reds, verify rounds) are summed per run first. Open runs are left out.

## Recent bkit chats and their links

**exact**: the chat printed the `parentSha` of these rows (`bkit workflows close`). **time**: rows from the same repo and workflow written during the chat. **issue**: other chats about the same issue. **Outcome** comes from the exact `outcome` row, or from the time-linked one when there is exactly one.

| Started | Repo | Issue | Kind | Workflows | bkit version | Tokens read, M | exact | time | issue | Outcome |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-10-19 | fp:b9d71e86eeaf | fp:76ac15c8df95 | workflow | debug | none | 0.0 | - | - | - | - |
| 2026-10-19 | (no repo) | (no repo)#657 | workflow | debug | none | 0.0 | - | - | - | - |

## Biggest chats, last 4 weeks

| Started | Repo | Issue | Kind | Tokens read, M | Turns | Subagents | Peak context, k | Compactions | Tool errors | Human prompts |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-10-19 | fp:b9d71e86eeaf | fp:76ac15c8df95 | workflow | 0.0 | 2 | 0 | 5 | 0 | 1 | 1 |
| 2026-10-19 | (no repo) | (no repo)#657 | workflow | 0.0 | 1 | 0 | 0 | 0 | 0 | 1 |
| 2026-10-19 | (no repo) | - | other | 0.0 | 1 | 0 | 0 | 0 | 0 | 1 |

## Run check

Every settled workflow run should appear twice: as an `outcome` row its close wrote to the repo's `.bkit/stats.jsonl`, and as a `run` row rebuilt from its run log. **Outcome only**: the run log is gone or was not scanned. **Run only**: the close never wrote its row.

_none yet_

