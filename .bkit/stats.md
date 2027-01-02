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
| compliance | 565 | 0 |
| deferral | 506 | 541 |
| counter | 287 | 0 |
| outcome | 287 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 888 |
| utility | 541 |
| plan | 507 |
| design | 164 |
| ship | 75 |
| debug | 9 |
| migrate | 1 |
| unknown | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

<!-- prettier-ignore -->
| Runs | Mean (min) | Median (min) | Min (min) | Max (min) |
| --- | --- | --- | --- | --- |
| 282 | 1020.8 | 244.2 | 13 | 17630.6 |

### Failed runs

5 of 287 runs failed (1.7%).

<!-- prettier-ignore -->
| Cause | Failed runs |
| --- | --- |
| step-error | 2 |
| summary-failed | 2 |
| ci-failed | 1 |

### Build time split

<!-- prettier-ignore -->
| Kind | Median (min) | p90 (min) |
| --- | --- | --- |
| Agent work | 279.8 | 1420.3 |
| Tests | 242.7 | 524.0 |
| Lock wait | 35.2 | 206.8 |
| Owner wait | 57.9 | 948.9 |
| Idle | 693.5 | 6871.2 |

Idle measured on 26 of 31 split build runs (antigravity 3 of 8, claude-code 22 of 22, codex 1 of 1).

### Tests lock & concurrency

<!-- prettier-ignore -->
| Split builds | Slots | Active window (min) | Held (min) | Busy share | Queue (min) | Give-ups | Peak concurrent |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 33 | 2 | 15374.7 | 7407.5 | 24.1% | 2672.2 | 756 | 6 |

With 2 tests-lock slots and tests taking 21% of build work+test time, queueing starts at about 9 concurrent builds.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 50 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 114 | 41 | 36.0% |
| S (50–199) | 14 | 8 | 57.1% |
| M (200–499) | 25 | 10 | 40.0% |
| L (500–999) | 28 | 13 | 46.4% |
| XL (1000+) | 101 | 53 | 52.5% |

Attempt counters: 279 counted by the shell (trusted), 3 reported by the model (untrusted).

### Build challenge size

Small changes (under 300 lines and 10 files) run the security reviewer alone.

<!-- prettier-ignore -->
| Runs | Small (challenge-1 skipped) | Large |
| --- | --- | --- |
| 142 | 11 | 131 |

### Plan review

Builds built without your review: 6 of 30.

### Test proof

<!-- prettier-ignore -->
| Runs | Unproven | Attempted | Red | Rejected floor | Replay proven | History equivalent | Owner required | Reviewer errors | Hash drift refusals | Manager verified | Owner waivers | Skipped by reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 | 5 | 5 | 2 | 3 | 2 | 1 | 2 | 0 | 0 | 1 | 2 | \— |

### Agent context peaks

Cap: 160000 tokens per agent. 193 of 287 runs recorded context.

<!-- prettier-ignore -->
| Agent type | Subagents | Runs | Peak (tokens) | Runs over cap |
| --- | --- | --- | --- | --- |
| orchestrator | 68 | 64 | 605993 | 39 |
| issue-1127 | 9 | 7 | 367184 | 6 |
| issue-1000 | 3 | 3 | 367023 | 2 |
| issue-1367-c | 2 | 2 | 366977 | 2 |
| bkit-ship-deferred-sweep | 27 | 16 | 366937 | 8 |
| build-1197 | 3 | 3 | 366877 | 3 |
| issue-1335 | 4 | 4 | 366720 | 3 |
| issue-1300 | 8 | 7 | 366636 | 7 |
| bkit-plan-generate | 51 | 44 | 366562 | 42 |
| build-1300 | 4 | 4 | 366561 | 4 |
| bkit-plan-review-2 | 48 | 44 | 366510 | 41 |
| issue-1290 | 5 | 3 | 366414 | 3 |
| build-1000 | 4 | 4 | 365594 | 4 |
| bkit-build-plan-gaps-remediate | 374 | 79 | 365400 | 6 |
| build-1335 | 3 | 3 | 365397 | 3 |
| bkit-plan-review-1 | 48 | 44 | 365383 | 39 |
| bkit-build-challenge-1 | 160 | 79 | 365037 | 64 |
| issue-1289 | 5 | 5 | 361056 | 4 |
| bkit-build-challenge-2 | 174 | 89 | 346118 | 49 |
| bkit-build-plan-verify | 970 | 91 | 338717 | 29 |
| bkit-design-review-1 | 16 | 16 | 307713 | 12 |
| bkit-design-spike | 14 | 14 | 304260 | 9 |
| issue-1367-b | 2 | 2 | 295733 | 2 |
| general-purpose | 29 | 10 | 283955 | 6 |
| issue-1272 | 2 | 2 | 282585 | 2 |
| issue-1143 | 5 | 5 | 277524 | 5 |
| bkit-ship-conflict-resolve | 31 | 13 | 275119 | 2 |
| bkit-plan-update | 88 | 44 | 274584 | 37 |
| bkit-design-brainstorm-ideate-3 | 16 | 16 | 272142 | 1 |
| debug-1354 | 3 | 3 | 272034 | 3 |
| issue-1305 | 6 | 3 | 271642 | 3 |
| bkit-build-plan-tasks | 428 | 91 | 266606 | 17 |
| bkit-design-generate | 16 | 16 | 263117 | 13 |
| bkit-build-plan-tests | 407 | 89 | 262237 | 10 |
| bkit-design-update | 23 | 16 | 250191 | 9 |
| issue-1318 | 2 | 2 | 246816 | 2 |
| codex-guardian | 14 | 2 | 243516 | 1 |
| bkit-build-plan-current | 34 | 30 | 233952 | 13 |
| bkit-build-plan-execute | 25 | 2 | 225664 | 2 |
| issue-1395 | 2 | 2 | 222908 | 2 |
| issue-1073 | 5 | 5 | 215272 | 3 |
| bkit-plan-scope-check | 48 | 44 | 214691 | 17 |
| bkit-debug-failure-diagnose | 67 | 36 | 208531 | 8 |
| issue-1320 | 1 | 1 | 208324 | 1 |
| bkit-design-review-2 | 16 | 16 | 207650 | 6 |
| bkit-design-brainstorm-ideate-1 | 16 | 16 | 202380 | 1 |
| review-1305-plan | 2 | 2 | 198179 | 2 |
| review-1300 | 1 | 1 | 189135 | 1 |
| plan-1305 | 3 | 3 | 185541 | 3 |
| review-1383 | 2 | 2 | 179134 | 2 |
| bkit-build-plan-convert | 75 | 67 | 175463 | 4 |
| Explore | 56 | 6 | 172745 | 5 |
| issue-1374 | 2 | 2 | 171369 | 2 |
| review-1320 | 2 | 2 | 170004 | 2 |
| review-1399 | 1 | 1 | 164684 | 1 |
| review-1289-land | 2 | 2 | 161081 | 2 |
| review-1305-land | 2 | 2 | 159662 | 0 |
| review-1300b | 1 | 1 | 153635 | 0 |
| review-1367-c | 1 | 1 | 146519 | 0 |
| review-1320-b | 2 | 2 | 143249 | 0 |
| bkit-design-brainstorm-ideate-2 | 16 | 16 | 141668 | 0 |
| review-1367-b | 2 | 2 | 138708 | 0 |
| review-1367 | 2 | 2 | 136043 | 0 |
| review-1318 | 2 | 2 | 132964 | 0 |
| review-1143-land | 3 | 3 | 124901 | 0 |
| bkit-build-test-proof | 2 | 2 | 119880 | 0 |
| bkit-debug-failure-remediate | 37 | 30 | 112426 | 0 |
| claude-code-guide | 1 | 1 | 109513 | 0 |
| bkit-design-organise | 16 | 16 | 108234 | 0 |
| issue-1333 | 1 | 1 | 104839 | 0 |
| review-1305-land-2 | 2 | 2 | 99659 | 0 |
| bkit-debug-failure-reproduce | 3 | 3 | 94476 | 0 |
| review-1305-plan-2 | 2 | 2 | 87750 | 0 |
| review-1354-land | 3 | 3 | 84576 | 0 |
| bkit-ship-update-docs | 10 | 10 | 83107 | 0 |
| bkit-build-install-skills | 95 | 82 | 74265 | 0 |
| bkit-utility-update-decisions | 1 | 1 | 68014 | 0 |
| bkit-utility-update-deferrals | 5 | 3 | 65302 | 0 |
| review-1143-sweep | 3 | 3 | 59987 | 0 |
| bkit-debug-abort-handover | 3 | 3 | 48925 | 0 |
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
| build | `5158d97a2e35` | claude-code | claude-opus-5-5 | high | read |
| plan | `2bf4054bd523` | claude-code | claude-opus-5-5 | high | read |
| design | `a793a6c37920` | claude-code | claude-opus-5-6 | high | read |
| build | `7e312b1e338c` | claude-code | claude-opus-5-5 | high | read |
| build | `4567e8872351` | claude-code | claude-opus-5-5 | high | read |
| design | `e5342d4ecc2e` | claude-code | claude-opus-5-5 | high | read |
| plan | `d1e6cd716df6` | antigravity | gemini-4-neon | medium | read |
| design | `22be962ff6c1` | claude-code | claude-opus-5-6 | high | read |
| build | `4fc03159d561` | claude-code | claude-opus-5-5 | high | read |
| build | `f886c8e9552f` | antigravity | gemini-4-neon | medium | read |
| build | `c5e5a1101931` | claude-code | claude-opus-5-5 | high | read |
| build | `6036a633ee10` | claude-code | claude-opus-5-5 | high | read |
| build | `e9370ba9ba5a` | codex | gpt-6.3-astra | medium | read |
| plan | `97836b755ddd` | antigravity | gemini-4-neon | medium | read |
| build | `573b802e3ebd` | claude-code | claude-opus-5-5 | high | read |
| build | `6e3dc4386244` | antigravity | gemini-4-neon | medium | read |
| build | `c1ef2ec7930d` | antigravity | gemini-4-neon | medium | read |
| build | `019ae205d42a` | claude-code | claude-opus-5-6 | medium | read |
| build | `f3e65fc568f4` | claude-code | claude-opus-5-6 | medium | read |
| build | `605990dfc2f8` | claude-code | claude-opus-5-6 | high | read |
| build | `e24eb91371fe` | claude-code | claude-opus-5-6 | high | read |

### Manager unsticks

19 episodes across 13 runs (21 commit rows).

<!-- prettier-ignore -->
| Effort before | Effort after | Model before | Model after | Episodes |
| --- | --- | --- | --- | --- |
| medium | medium | claude-opus-5-5 | claude-opus-5-5 | 9 |
| medium | high | gpt-6.3-astra | gpt-6.3-astra | 4 |
| medium | medium | claude-sonnet-5-6 | claude-sonnet-5-6 | 3 |
| medium | high | gemini-4-neon-medium | gemini-4-neon-high | 2 |
| medium | medium | claude-opus-5-6 | claude-opus-5-6 | 1 |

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
| skip-ci-not-head | 283 | 0 | 0 | 100.0% |
| no-mirror-edit | 268 | 14 | 0 | 95.0% |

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
| 6.3.0 | 174 | 100.0% |
| 6.4.0 | 4 | 100.0% |

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.

## Deferral discipline

Deferrals adjudicated unjustified, by the writer that deferred.

<!-- prettier-ignore -->
| Writer | Model | Deferrals | Unjustified | Rate | Reasons |
| --- | --- | --- | --- | --- | --- |
| utility (orchestrator) | claude-opus-5-5 | 25 | 3 | 12.0% | hard-blocked=2 needs-decision=4 own-cycle=4 scope-declared=12 unjustified=3 |
| utility (orchestrator) | unknown | 292 | 3 | 1.0% | hard-blocked=11 low-severity=157 needs-decision=20 out-of-goal=8 own-cycle=13 scope-declared=80 unjustified=3 |
| unattributed | claude-opus-5 | 1 | 1 | 100.0% | unjustified=1 |
| bkit-ship-deferred-sweep | unknown | 2 | 1 | 50.0% | low-severity=1 unjustified=1 |
| bkit-utility-update-deferrals | claude-opus-5-5 | 32 | 1 | 3.1% | hard-blocked=2 low-severity=13 needs-decision=4 own-cycle=7 scope-declared=5 unjustified=1 |
| build (orchestrator) | unknown | 307 | 0 | 0.0% | low-severity=285 needs-decision=1 out-of-goal=19 own-cycle=1 scope-declared=1 |
| bkit-utility-update-deferrals | unknown | 184 | 0 | 0.0% | hard-blocked=2 low-severity=97 needs-decision=6 out-of-goal=13 own-cycle=12 scope-declared=54 |
| bkit-plan-generate | unknown | 49 | 0 | 0.0% | hard-blocked=1 needs-decision=1 own-cycle=1 scope-declared=46 |
| bkit-plan-update | unknown | 44 | 0 | 0.0% | hard-blocked=2 low-severity=2 own-cycle=4 scope-declared=36 |
| bkit-design-update | claude-opus-5-5 | 26 | 0 | 0.0% | hard-blocked=3 own-cycle=1 scope-declared=22 |
| bkit-plan-generate | claude-opus-5-5 | 21 | 0 | 0.0% | own-cycle=2 scope-declared=19 |
| bkit-plan-update | claude-opus-5-5 | 11 | 0 | 0.0% | low-severity=3 needs-decision=1 scope-declared=7 |
| bkit-plan-update | gemini-4-carbon | 11 | 0 | 0.0% | own-cycle=6 scope-declared=5 |
| bkit-design-generate | deepseek/deepseek-v4.1-flash | 9 | 0 | 0.0% | scope-declared=9 |
| bkit-design-generate | claude-opus-5-5 | 9 | 0 | 0.0% | own-cycle=2 scope-declared=7 |
| bkit-utility-update-deferrals | gpt-6.1-sol | 8 | 0 | 0.0% | low-severity=8 |
| bkit-design-generate | claude-opus-5-6 | 3 | 0 | 0.0% | scope-declared=3 |
| bkit-plan-update | deepseek/deepseek-v4.1-flash | 3 | 0 | 0.0% | scope-declared=3 |
| bkit-design-update | claude-opus-5-6 | 2 | 0 | 0.0% | hard-blocked=1 scope-declared=1 |
| ship (orchestrator) | unknown | 2 | 0 | 0.0% | needs-decision=2 |
| bkit-design-generate | moonshotai/kimi-k3 | 1 | 0 | 0.0% | scope-declared=1 |
| bkit-design-generate | gpt-6.1-sol | 1 | 0 | 0.0% | scope-declared=1 |
| bkit-plan-generate | deepseek/deepseek-v4.1-flash | 1 | 0 | 0.0% | scope-declared=1 |
| bkit-plan-generate | gpt-6.1-sol | 1 | 0 | 0.0% | scope-declared=1 |
| design (orchestrator) | claude-opus-4-8 | 1 | 0 | 0.0% | unspecified=1 |
| migrate (orchestrator) | unknown | 1 | 0 | 0.0% | unspecified=1 |
