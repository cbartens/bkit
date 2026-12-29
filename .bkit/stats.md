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
| compliance | 523 | 0 |
| deferral | 434 | 467 |
| counter | 266 | 0 |
| outcome | 264 | 0 |
| friction | 29 | 11 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 794 |
| plan | 496 |
| utility | 478 |
| design | 140 |
| ship | 74 |
| debug | 10 |
| migrate | 1 |
| unknown | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

<!-- prettier-ignore -->
| Runs | Mean (min) | Median (min) | Min (min) | Max (min) |
| --- | --- | --- | --- | --- |
| 261 | 810.0 | 226.7 | 13 | 17630.6 |

### Failed runs

3 of 264 runs failed (1.1%).

<!-- prettier-ignore -->
| Cause | Failed runs |
| --- | --- |
| ci-failed | 1 |
| step-error | 1 |
| summary-failed | 1 |

### Build time split

<!-- prettier-ignore -->
| Kind | Median (min) | p90 (min) |
| --- | --- | --- |
| Agent work | 241.3 | 1420.3 |
| Tests | 153.1 | 398.7 |
| Lock wait | 31.9 | 131.4 |
| Owner wait | 5.5 | 709.6 |
| Idle | 693.5 | 1934.2 |

Idle measured on 11 of 16 split build runs (antigravity 0 of 5, claude-code 11 of 11).

### Tests lock & concurrency

<!-- prettier-ignore -->
| Split builds | Slots | Active window (min) | Held (min) | Busy share | Queue (min) | Give-ups | Peak concurrent |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 17 | 2 | 6296.7 | 2429.0 | 19.3% | 695.3 | 25 | 5 |

With 2 tests-lock slots and tests taking 19% of build work+test time, queueing starts at about 10 concurrent builds.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 50 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 107 | 38 | 35.5% |
| S (50–199) | 13 | 7 | 53.8% |
| M (200–499) | 25 | 10 | 40.0% |
| L (500–999) | 26 | 12 | 46.2% |
| XL (1000+) | 90 | 46 | 51.1% |

Attempt counters: 258 counted by the shell (trusted), 3 reported by the model (untrusted).

### Build challenge size

Small changes (under 300 lines and 10 files) run the security reviewer alone.

<!-- prettier-ignore -->
| Runs | Small (challenge-1 skipped) | Large |
| --- | --- | --- |
| 127 | 10 | 117 |

### Plan review

Builds built without your review: 5 of 15.

### Agent context peaks

Cap: 160000 tokens per agent. 170 of 264 runs recorded context.

<!-- prettier-ignore -->
| Agent type | Subagents | Runs | Peak (tokens) | Runs over cap |
| --- | --- | --- | --- | --- |
| orchestrator | 41 | 41 | 605993 | 20 |
| bkit-plan-generate | 44 | 40 | 366562 | 38 |
| bkit-plan-review-2 | 41 | 40 | 366510 | 37 |
| issue-1127 | 3 | 3 | 360958 | 3 |
| bkit-plan-review-1 | 41 | 40 | 358164 | 35 |
| bkit-plan-update | 54 | 40 | 274584 | 33 |
| bkit-build-challenge-2 | 145 | 82 | 271539 | 43 |
| bkit-design-review-1 | 11 | 11 | 266961 | 7 |
| bkit-build-challenge-1 | 131 | 72 | 266956 | 57 |
| bkit-build-plan-tasks | 308 | 83 | 266606 | 11 |
| issue-1143 | 3 | 3 | 265208 | 3 |
| bkit-build-plan-tests | 311 | 82 | 262237 | 4 |
| bkit-ship-deferred-sweep | 10 | 10 | 257219 | 4 |
| bkit-build-plan-gaps-remediate | 284 | 73 | 244501 | 1 |
| bkit-design-spike | 9 | 9 | 244499 | 4 |
| codex-guardian | 14 | 2 | 243516 | 1 |
| bkit-build-plan-verify | 776 | 84 | 236202 | 24 |
| bkit-build-plan-current | 29 | 27 | 233952 | 10 |
| general-purpose | 10 | 4 | 228141 | 2 |
| bkit-design-generate | 11 | 11 | 227158 | 8 |
| bkit-build-plan-execute | 25 | 2 | 225664 | 2 |
| issue-1300 | 3 | 3 | 224161 | 3 |
| bkit-plan-scope-check | 41 | 40 | 214691 | 13 |
| bkit-debug-failure-diagnose | 44 | 31 | 208531 | 4 |
| bkit-design-review-2 | 11 | 11 | 204767 | 2 |
| issue-1289 | 2 | 2 | 201211 | 1 |
| bkit-design-update | 12 | 11 | 183872 | 4 |
| Explore | 24 | 3 | 172745 | 3 |
| bkit-build-plan-convert | 62 | 61 | 165455 | 1 |
| issue-1073 | 2 | 2 | 157240 | 0 |
| bkit-design-brainstorm-ideate-1 | 11 | 11 | 149471 | 0 |
| bkit-design-brainstorm-ideate-3 | 11 | 11 | 149027 | 0 |
| claude-code-guide | 1 | 1 | 109513 | 0 |
| bkit-design-organise | 11 | 11 | 105656 | 0 |
| bkit-design-brainstorm-ideate-2 | 11 | 11 | 88959 | 0 |
| bkit-debug-failure-remediate | 30 | 24 | 87478 | 0 |
| bkit-ship-update-docs | 10 | 10 | 83107 | 0 |
| bkit-ship-conflict-resolve | 8 | 6 | 81636 | 0 |
| bkit-build-install-skills | 80 | 77 | 71483 | 0 |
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
| build | `353b2127e27d` | claude-code | claude-opus-5-5 | medium | read |
| build | `16b46f7d369c` | antigravity | gemini-4-neon | high | read |
| plan | `0202c28b6d88` | antigravity | gemini-4-neon | high | read |
| build | `dc17f175bcc6` | antigravity | gemini-4-neon | high | read |
| build | `9462719ae877` | antigravity | gemini-4-neon | high | read |
| plan | `7af504b21e74` | antigravity | gemini-4-neon | high | read |
| plan | `6f2644633602` | antigravity | gemini-4-neon | high | read |
| build | `29ebe1dc43ad` | antigravity | gemini-4-neon | high | read |
| build | `7d9804ae7ec8` | antigravity | gemini-4-neon | high | read |
| plan | `abce1d5a14e0` | antigravity | gemini-4-neon | high | read |
| build | `95a75506c163` | antigravity | gemini-4-neon | high | read |
| build | `bfcebea9cc4d` | antigravity | gemini-4-neon | high | read |
| build | `eabe3ac0a107` | antigravity | gemini-4-neon | high | read |
| plan | `0b4b2ce0ecb1` | claude-code | claude-opus-5-5 | medium | read |
| design | `55cce1aeb6d3` | claude-code | claude-opus-5-5 | medium | read |
| plan | `041225875ffd` | claude-code | claude-opus-5-5 | medium | read |
| build | `4922f6adc3a9` | antigravity | gemini-4-neon | high | read |
| plan | `800cc34abaa0` | claude-code | claude-opus-5-5 | medium | read |
| plan | `aa9c7ab9c66c` | claude-code | claude-opus-5-5 | medium | read |
| build | `24a631671bf9` | antigravity | gemini-4-neon | high | read |
| build | `9a93531b066b` | claude-code | claude-opus-5-5 | medium | read |
| build | `326a971fc30c` | claude-code | claude-opus-5-5 | medium | read |
| plan | `7ddf57434f74` | claude-code | claude-opus-5-5 | medium | read |
| build | `c722e42d99f6` | claude-code | claude-opus-5-5 | medium | read |
| plan | `b6342852db1c` | claude-code | claude-opus-5-5 | medium | read |
| plan | `535df99e7c04` | claude-code | claude-opus-5-5 | medium | read |
| plan | `d4b60186c6c3` | claude-code | claude-opus-5-5 | medium | read |
| build | `118ba7414262` | claude-code | claude-opus-5-5 | medium | read |
| build | `9e0a82ca965c` | claude-code | claude-opus-5-5 | medium | read |
| build | `2c0d2ea3038d` | claude-code | claude-opus-5-5 | medium | read |
| build | `e0a8ca91a61b` | claude-code | claude-opus-5-5 | medium | read |
| build | `aa342293c460` | claude-code | claude-opus-5-5 | medium | read |
| plan | `01d6c98b9389` | codex | gpt-6.3-astra | medium | read |
| design | `34d2b892a5fe` | codex | gpt-6.3-astra | medium | read |
| design | `b6ca6307ac3c` | codex | gpt-6.3-astra | medium | read |
| plan | `a9aa76183df3` | codex | gpt-6.3-astra | medium | read |
| build | `57dc55ce49a8` | claude-code | claude-opus-5-5 | medium | read |
| plan | `dba109d21e71` | codex | gpt-6.3-astra | medium | read |
| plan | `3cad3cb023c2` | codex | gpt-6.3-astra | medium | read |
| build | `d7b165833152` | claude-code | claude-opus-5-5 | medium | read |
| plan | `cbb855079bc9` | claude-code | claude-opus-5-5 | high | read |
| plan | `705554a218f0` | claude-code | claude-opus-5-5 | high | read |
| build | `e4950fe361fc` | claude-code | claude-opus-5-5 | high | read |

### Manager unsticks

3 episodes across 3 runs (3 commit rows).

<!-- prettier-ignore -->
| Effort before | Effort after | Model before | Model after | Episodes |
| --- | --- | --- | --- | --- |
| medium | high | gemini-4-neon-medium | gemini-4-neon-high | 1 |
| medium | high | gpt-6.3-astra | gpt-6.3-astra | 1 |
| medium | medium | claude-opus-5-5 | claude-opus-5-5 | 1 |

### Compaction recommendations

<!-- prettier-ignore -->
| Runs | Advised | Unadvised | Unreadable |
| --- | --- | --- | --- |
| 9 | 7 | 0 | 2 |

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

### Compliance by rule

<!-- prettier-ignore -->
| Rule | Pass | Fail | n/a | Pass rate |
| --- | --- | --- | --- | --- |
| skip-ci-not-head | 262 | 0 | 0 | 100.0% |
| no-mirror-edit | 247 | 14 | 0 | 94.6% |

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
| 6.3.0 | 136 | 100.0% |

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.

## Deferral discipline

Deferrals adjudicated unjustified, by the writer that deferred.

<!-- prettier-ignore -->
| Writer | Model | Deferrals | Unjustified | Rate | Reasons |
| --- | --- | --- | --- | --- | --- |
| utility (orchestrator) | claude-opus-5-5 | 25 | 3 | 12.0% | hard-blocked=2 needs-decision=4 own-cycle=4 scope-declared=12 unjustified=3 |
| utility (orchestrator) | unknown | 300 | 3 | 1.0% | hard-blocked=9 low-severity=161 needs-decision=19 out-of-goal=11 own-cycle=13 scope-declared=84 unjustified=3 |
| unattributed | claude-opus-5 | 1 | 1 | 100.0% | unjustified=1 |
| bkit-utility-update-deferrals | claude-opus-5-5 | 33 | 1 | 3.0% | hard-blocked=2 low-severity=13 needs-decision=5 own-cycle=7 scope-declared=5 unjustified=1 |
| build (orchestrator) | unknown | 256 | 0 | 0.0% | low-severity=247 needs-decision=1 out-of-goal=8 |
| bkit-utility-update-deferrals | unknown | 101 | 0 | 0.0% | hard-blocked=1 low-severity=35 needs-decision=6 out-of-goal=5 own-cycle=12 scope-declared=42 |
| bkit-plan-generate | unknown | 45 | 0 | 0.0% | hard-blocked=1 needs-decision=1 own-cycle=1 scope-declared=42 |
| bkit-plan-update | unknown | 43 | 0 | 0.0% | hard-blocked=2 low-severity=2 own-cycle=3 scope-declared=36 |
| bkit-design-update | claude-opus-5-5 | 22 | 0 | 0.0% | hard-blocked=2 own-cycle=1 scope-declared=19 |
| bkit-plan-generate | claude-opus-5-5 | 21 | 0 | 0.0% | own-cycle=2 scope-declared=19 |
| bkit-plan-update | claude-opus-5-5 | 11 | 0 | 0.0% | low-severity=3 needs-decision=1 scope-declared=7 |
| bkit-plan-update | gemini-4-carbon | 11 | 0 | 0.0% | own-cycle=6 scope-declared=5 |
| bkit-design-generate | deepseek/deepseek-v4.1-flash | 9 | 0 | 0.0% | scope-declared=9 |
| bkit-utility-update-deferrals | gpt-6.1-sol | 8 | 0 | 0.0% | low-severity=8 |
| bkit-design-generate | claude-opus-5-5 | 5 | 0 | 0.0% | own-cycle=1 scope-declared=4 |
| bkit-plan-update | deepseek/deepseek-v4.1-flash | 3 | 0 | 0.0% | scope-declared=3 |
| bkit-design-generate | moonshotai/kimi-k3 | 1 | 0 | 0.0% | scope-declared=1 |
| bkit-design-generate | gpt-6.1-sol | 1 | 0 | 0.0% | scope-declared=1 |
| bkit-plan-generate | deepseek/deepseek-v4.1-flash | 1 | 0 | 0.0% | scope-declared=1 |
| bkit-plan-generate | gpt-6.1-sol | 1 | 0 | 0.0% | scope-declared=1 |
| design (orchestrator) | claude-opus-4-8 | 1 | 0 | 0.0% | unspecified=1 |
| migrate (orchestrator) | unknown | 1 | 0 | 0.0% | unspecified=1 |
| ship (orchestrator) | unknown | 1 | 0 | 0.0% | needs-decision=1 |
