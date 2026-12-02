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
| compliance | 353 | 0 |
| deferral | 263 | 267 |
| counter | 181 | 0 |
| outcome | 176 | 0 |
| friction | 13 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 526 |
| plan | 287 |
| utility | 267 |
| design | 88 |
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
| 176 | 748.1 | 208.7 | 13 | 17630.6 |

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 65 | 25 | 38.5% |
| S (50–199) | 11 | 5 | 45.5% |
| M (200–499) | 20 | 7 | 35.0% |
| L (500–999) | 19 | 9 | 47.4% |
| XL (1000+) | 61 | 31 | 50.8% |

Attempt counters: 173 counted by the shell (trusted), 3 reported by the model (untrusted).

### Build challenge size

Small changes (under 300 lines and 10 files) run the security reviewer alone.

<!-- prettier-ignore -->
| Runs | Small (challenge-1 skipped) | Large |
| --- | --- | --- |
| 84 | 9 | 75 |

### Agent context peaks

Cap: 160000 tokens per agent. 112 of 176 runs recorded context.

<!-- prettier-ignore -->
| Agent type | Subagents | Runs | Peak (tokens) | Runs over cap |
| --- | --- | --- | --- | --- |
| orchestrator | 19 | 19 | 605993 | 9 |
| bkit-build-challenge-2 | 99 | 56 | 271539 | 24 |
| bkit-plan-generate | 21 | 21 | 267715 | 21 |
| bkit-plan-review-2 | 21 | 21 | 267082 | 21 |
| bkit-build-challenge-1 | 87 | 47 | 266956 | 33 |
| bkit-build-plan-tasks | 212 | 54 | 266231 | 5 |
| bkit-plan-review-1 | 21 | 21 | 265114 | 20 |
| bkit-plan-update | 21 | 21 | 264188 | 18 |
| bkit-build-plan-tests | 212 | 53 | 262237 | 1 |
| bkit-ship-deferred-sweep | 10 | 10 | 257219 | 4 |
| bkit-build-plan-gaps-remediate | 206 | 48 | 244501 | 1 |
| bkit-design-review-1 | 5 | 5 | 238494 | 3 |
| bkit-build-plan-verify | 551 | 56 | 234249 | 13 |
| bkit-build-plan-execute | 25 | 2 | 225664 | 2 |
| bkit-design-generate | 5 | 5 | 215073 | 4 |
| bkit-plan-scope-check | 21 | 21 | 214691 | 8 |
| bkit-debug-failure-diagnose | 22 | 18 | 208531 | 1 |
| bkit-build-plan-current | 20 | 19 | 198068 | 6 |
| bkit-design-spike | 5 | 5 | 185878 | 2 |
| bkit-design-update | 5 | 5 | 183872 | 1 |
| bkit-build-plan-convert | 45 | 45 | 165455 | 1 |
| bkit-design-review-2 | 5 | 5 | 154172 | 0 |
| bkit-design-brainstorm-ideate-1 | 5 | 5 | 149471 | 0 |
| bkit-design-brainstorm-ideate-3 | 5 | 5 | 149027 | 0 |
| general-purpose | 5 | 2 | 145774 | 0 |
| claude-code-guide | 1 | 1 | 109513 | 0 |
| bkit-design-organise | 5 | 5 | 105656 | 0 |
| bkit-ship-update-docs | 10 | 10 | 83107 | 0 |
| bkit-design-brainstorm-ideate-2 | 5 | 5 | 69412 | 0 |
| bkit-debug-failure-remediate | 22 | 18 | 62611 | 0 |
| bkit-build-install-skills | 57 | 55 | 52878 | 0 |
| bkit-ship-conflict-resolve | 2 | 2 | 44234 | 0 |

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

### Compliance by rule

<!-- prettier-ignore -->
| Rule | Pass | Fail | n/a | Pass rate |
| --- | --- | --- | --- | --- |
| skip-ci-not-head | 177 | 0 | 0 | 100.0% |
| no-mirror-edit | 162 | 14 | 0 | 92.0% |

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
| 6.2.0 | 126 | 100.0% |

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.

## Deferral discipline

Deferrals adjudicated unjustified, by the writer that deferred.

<!-- prettier-ignore -->
| Writer | Model | Deferrals | Unjustified | Rate | Reasons |
| --- | --- | --- | --- | --- | --- |
| utility (orchestrator) | claude-opus-5-5 | 37 | 3 | 8.1% | hard-blocked=2 needs-decision=5 own-cycle=4 scope-declared=23 unjustified=3 |
| utility (orchestrator) | unknown | 180 | 3 | 1.7% | hard-blocked=6 low-severity=112 needs-decision=14 own-cycle=13 scope-declared=32 unjustified=3 |
| unattributed | claude-opus-5 | 2 | 1 | 50.0% | own-cycle=1 unjustified=1 |
| bkit-utility-update-deferrals | claude-opus-5-5 | 42 | 1 | 2.4% | hard-blocked=3 low-severity=16 needs-decision=7 own-cycle=8 scope-declared=7 unjustified=1 |
| build (orchestrator) | unknown | 164 | 0 | 0.0% | low-severity=163 needs-decision=1 |
| bkit-plan-generate | claude-opus-5-5 | 26 | 0 | 0.0% | needs-decision=1 own-cycle=2 scope-declared=23 |
| bkit-plan-update | claude-opus-5-5 | 14 | 0 | 0.0% | needs-decision=2 scope-declared=12 |
| bkit-plan-update | gemini-4-carbon | 13 | 0 | 0.0% | own-cycle=7 scope-declared=6 |
| bkit-plan-generate | unknown | 12 | 0 | 0.0% | own-cycle=2 scope-declared=10 |
| bkit-plan-generate | gpt-6.1-sol | 11 | 0 | 0.0% | scope-declared=11 |
| bkit-design-generate | deepseek/deepseek-v4.1-flash | 9 | 0 | 0.0% | scope-declared=9 |
| bkit-utility-update-deferrals | gpt-6.1-sol | 8 | 0 | 0.0% | low-severity=8 |
| bkit-plan-update | deepseek/deepseek-v4.1-flash | 3 | 0 | 0.0% | scope-declared=3 |
| bkit-design-generate | claude-opus-5-5 | 2 | 0 | 0.0% | scope-declared=2 |
| bkit-design-generate | moonshotai/kimi-k3 | 1 | 0 | 0.0% | scope-declared=1 |
| bkit-design-generate | gpt-6.1-sol | 1 | 0 | 0.0% | scope-declared=1 |
| bkit-plan-generate | deepseek/deepseek-v4.1-flash | 1 | 0 | 0.0% | scope-declared=1 |
| bkit-plan-update | deepseek-v4.1-flash | 1 | 0 | 0.0% | own-cycle=1 |
| design (orchestrator) | claude-opus-4-8 | 1 | 0 | 0.0% | unspecified=1 |
| migrate (orchestrator) | unknown | 1 | 0 | 0.0% | unspecified=1 |
| ship (orchestrator) | unknown | 1 | 0 | 0.0% | needs-decision=1 |
