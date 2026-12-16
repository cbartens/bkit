# bkit stats

> [!CAUTION]
> **Purpose:** This repo's workflow statistics, computed from `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl`. Workflow closes append the rows; rows a direct chat wrote (`utility`) are reported apart.
>
> **Rules:**
>
> - Generated — do not edit. `bkit stats` rewrites this file.

## Rows

<!-- prettier-ignore -->
| Kind | Workflow rows | Direct-chat rows |
| --- | --- | --- |
| compliance | 437 | 0 |
| deferral | 410 | 306 |
| counter | 223 | 0 |
| outcome | 218 | 0 |
| friction | 23 | 4 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 702 |
| plan | 404 |
| utility | 310 |
| design | 120 |
| ship | 74 |
| debug | 8 |
| unknown | 2 |
| migrate | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

<!-- prettier-ignore -->
| Runs | Mean (min) | Median (min) | Min (min) | Max (min) |
| --- | --- | --- | --- | --- |
| 218 | 801.8 | 219.8 | 13 | 17630.6 |

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 50 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 85 | 29 | 34.1% |
| S (50–199) | 13 | 7 | 53.8% |
| M (200–499) | 23 | 9 | 39.1% |
| L (500–999) | 24 | 12 | 50.0% |
| XL (1000+) | 73 | 38 | 52.1% |

Attempt counters: 215 counted by the shell (trusted), 3 reported by the model (untrusted).

### Build challenge size

Small changes (under 300 lines and 10 files) run the security reviewer alone.

<!-- prettier-ignore -->
| Runs | Small (challenge-1 skipped) | Large |
| --- | --- | --- |
| 104 | 9 | 95 |

### Agent context peaks

Cap: 160000 tokens per agent. 138 of 218 runs recorded context.

<!-- prettier-ignore -->
| Agent type | Subagents | Runs | Peak (tokens) | Runs over cap |
| --- | --- | --- | --- | --- |
| orchestrator | 24 | 24 | 605993 | 11 |
| bkit-build-challenge-2 | 126 | 70 | 271539 | 36 |
| bkit-plan-generate | 28 | 25 | 267715 | 25 |
| bkit-plan-review-2 | 25 | 25 | 267082 | 25 |
| bkit-design-review-1 | 7 | 7 | 266961 | 5 |
| bkit-build-challenge-1 | 113 | 61 | 266956 | 47 |
| bkit-plan-update | 26 | 25 | 266891 | 22 |
| bkit-build-plan-tasks | 273 | 69 | 266606 | 10 |
| bkit-plan-review-1 | 25 | 25 | 266502 | 24 |
| bkit-build-plan-tests | 273 | 68 | 262237 | 2 |
| bkit-ship-deferred-sweep | 10 | 10 | 257219 | 4 |
| bkit-build-plan-gaps-remediate | 260 | 62 | 244501 | 1 |
| bkit-design-spike | 7 | 7 | 244499 | 4 |
| bkit-build-plan-verify | 699 | 71 | 236202 | 19 |
| general-purpose | 8 | 3 | 228141 | 1 |
| bkit-build-plan-execute | 25 | 2 | 225664 | 2 |
| bkit-build-plan-current | 23 | 21 | 221846 | 8 |
| bkit-design-generate | 7 | 7 | 215073 | 6 |
| bkit-plan-scope-check | 25 | 25 | 214691 | 9 |
| bkit-debug-failure-diagnose | 31 | 23 | 208531 | 1 |
| bkit-design-update | 7 | 7 | 183872 | 3 |
| bkit-design-review-2 | 7 | 7 | 165718 | 1 |
| bkit-build-plan-convert | 55 | 54 | 165455 | 1 |
| bkit-design-brainstorm-ideate-1 | 7 | 7 | 149471 | 0 |
| bkit-design-brainstorm-ideate-3 | 7 | 7 | 149027 | 0 |
| claude-code-guide | 1 | 1 | 109513 | 0 |
| bkit-design-organise | 7 | 7 | 105656 | 0 |
| bkit-ship-update-docs | 10 | 10 | 83107 | 0 |
| bkit-design-brainstorm-ideate-2 | 7 | 7 | 83090 | 0 |
| bkit-debug-failure-remediate | 28 | 22 | 62611 | 0 |
| bkit-build-install-skills | 70 | 67 | 52878 | 0 |
| bkit-ship-conflict-resolve | 2 | 2 | 44234 | 0 |
| bkit-utility-compress-markdown | 1 | 1 | 43490 | 0 |

### Hosts and models per run

The host of each run and its main chat's model and effort. Source: `read` from the run's own chat, `matched` from a chat in the run's repo that starts the run's workflow for its issue during the run, `configured` from the installed agent file.

<!-- prettier-ignore -->
| Workflow | Run | Host | Model | Effort | Source |
| --- | --- | --- | --- | --- | --- |
| build | `314e58bab7b8` | claude-code | claude-opus-5-5 | medium | read |
| design | `b65af3c0ec35` | claude-code | claude-opus-5-5 | medium | read |
| design | `fe8c0c56faa8` | claude-code | claude-opus-5-5 | medium | read |
| plan | `f971c8bca485` | claude-code | claude-opus-5-5 | medium | read |
| build | `942abbc04ea3` | claude-code | claude-opus-5-5 | medium | read |
| plan | `589727f23c6d` | antigravity | gemini-4-neon | high | read |
| plan | `00b826848af3` | antigravity | gemini-4-neon | high | read |
| plan | `1855422fc544` | antigravity | gemini-4-neon | high | read |
| build | `82eff55350ac` | claude-code | claude-opus-5-5 | medium | read |
| build | `8046a91d2b71` | antigravity | gemini-4-neon | high | read |
| plan | `cbf955e186a2` | antigravity | gemini-4-neon | high | read |
| plan | `c32bf7ae3c06` | antigravity | gemini-4-neon | high | read |
| design | `1d3dabae9074` | antigravity | gemini-4-neon | high | read |

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

### Compliance by rule

<!-- prettier-ignore -->
| Rule | Pass | Fail | n/a | Pass rate |
| --- | --- | --- | --- | --- |
| skip-ci-not-head | 219 | 0 | 0 | 100.0% |
| no-mirror-edit | 204 | 14 | 0 | 93.6% |

### Compliance by bkit version

<!-- prettier-ignore -->
| Version | Runs | Pass rate |
| --- | --- | --- |
| 4.1.4 | 1 | 100.0% |
| 4.8.0 | 6 | 100.0% |
| 4.10.0 | 18 | 94.4% |
| 4.12.0 | 6 | 66.7% |
| 5.0.2 | 2 | 100.0% |
| 5.0.3 | 2 | 100.0% |
| 5.5.0 | 4 | 100.0% |
| 5.5.1 | 2 | 100.0% |
| 6.0.0 | 80 | 88.8% |
| 6.1.1 | 106 | 98.1% |
| 6.2.0 | 160 | 100.0% |
| 6.3.0 | 50 | 100.0% |

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.

## Deferral discipline

Deferrals adjudicated unjustified, by the writer that deferred.

<!-- prettier-ignore -->
| Writer | Model | Deferrals | Unjustified | Rate | Reasons |
| --- | --- | --- | --- | --- | --- |
| utility (orchestrator) | claude-opus-5-5 | 37 | 3 | 8.1% | hard-blocked=2 needs-decision=5 own-cycle=4 scope-declared=23 unjustified=3 |
| utility (orchestrator) | unknown | 219 | 3 | 1.4% | hard-blocked=6 low-severity=128 needs-decision=14 out-of-goal=4 own-cycle=16 scope-declared=48 unjustified=3 |
| unattributed | claude-opus-5 | 2 | 1 | 50.0% | own-cycle=1 unjustified=1 |
| bkit-utility-update-deferrals | claude-opus-5-5 | 42 | 1 | 2.4% | hard-blocked=3 low-severity=16 needs-decision=7 own-cycle=8 scope-declared=7 unjustified=1 |
| build (orchestrator) | unknown | 257 | 0 | 0.0% | low-severity=249 needs-decision=3 out-of-goal=5 |
| bkit-plan-generate | unknown | 33 | 0 | 0.0% | own-cycle=2 scope-declared=31 |
| bkit-plan-generate | claude-opus-5-5 | 24 | 0 | 0.0% | needs-decision=1 own-cycle=2 scope-declared=21 |
| bkit-plan-update | claude-opus-5-5 | 20 | 0 | 0.0% | low-severity=3 needs-decision=2 scope-declared=15 |
| bkit-design-update | claude-opus-5-5 | 16 | 0 | 0.0% | hard-blocked=2 scope-declared=14 |
| bkit-plan-update | gemini-4-carbon | 14 | 0 | 0.0% | own-cycle=9 scope-declared=5 |
| bkit-plan-generate | gpt-6.1-sol | 11 | 0 | 0.0% | scope-declared=11 |
| bkit-plan-update | unknown | 10 | 0 | 0.0% | hard-blocked=1 own-cycle=3 scope-declared=6 |
| bkit-design-generate | deepseek/deepseek-v4.1-flash | 9 | 0 | 0.0% | scope-declared=9 |
| bkit-utility-update-deferrals | gpt-6.1-sol | 8 | 0 | 0.0% | low-severity=8 |
| bkit-design-generate | claude-opus-5-5 | 4 | 0 | 0.0% | scope-declared=4 |
| bkit-plan-update | deepseek/deepseek-v4.1-flash | 3 | 0 | 0.0% | scope-declared=3 |
| bkit-design-generate | moonshotai/kimi-k3 | 1 | 0 | 0.0% | scope-declared=1 |
| bkit-design-generate | gpt-6.1-sol | 1 | 0 | 0.0% | scope-declared=1 |
| bkit-plan-generate | deepseek/deepseek-v4.1-flash | 1 | 0 | 0.0% | scope-declared=1 |
| bkit-plan-update | deepseek-v4.1-flash | 1 | 0 | 0.0% | own-cycle=1 |
| design (orchestrator) | claude-opus-4-8 | 1 | 0 | 0.0% | unspecified=1 |
| migrate (orchestrator) | unknown | 1 | 0 | 0.0% | unspecified=1 |
| ship (orchestrator) | unknown | 1 | 0 | 0.0% | needs-decision=1 |
