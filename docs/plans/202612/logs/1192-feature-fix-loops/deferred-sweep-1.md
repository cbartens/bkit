Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

Plan: `docs/plans/202612/1192-feature-fix-loops-plan.md`. Every intended deliverable is `Delivered`; none is left `Planned`.

How this was checked:

- This sweep read the current source and ran no test suite. Test results come from `run-tests-3.md` (PASS, exit 0, scope `pnpm bkit:gate:static-unit-integration`) and `build-tests-green-final.md` (`Verdict: PASS`, `Gaps: 0`, `Unproven: 3`).
- Files changed after that test run, outside the plan logs: `.bkit/core/.bkit/workflows.md`, `.bkit/workflows.md`, `.bkit/version` and `docs/deferrals.jsonl`. No engine source and no test changed.
- Paths starting with `engine/` are under `.bkit/core/`.

### Acceptance Scenario

<!-- prettier-ignore -->
| Deliverable (§ Success Criteria, Process Sketch, Edge Cases) | State | Evidence |
| --- | --- | --- |
| Each of the five loops works out its trend through the engine before every fix round after the first, and records it on the fix step's row | `Delivered` | `.bkit/core/workflows/bkit-build.md:954`, `:1231` and `.bkit/core/workflows/bkit-debug.md:657` run `counters progress --loop`; `bkit-build.md:1135` holds the `challenge merge` trend; `engine/commands/workflow/steps.ts:3074-3075` writes `trend` and `tier` |
| Tier chosen anew each ordinary round: raised on `stuck`, `worse` or a repeated test, else normal; only an owner-granted round inherits a raise | `Delivered` | `engine/commands/workflow/counters.ts:1006` (`loopTier`); `counters.test.ts:758`, `:724`, `:674`, `:537` |
| Fix round 1 is always normal and carries no `trend`, even with repeated tests or earlier check rounds | `Delivered` | `counters.ts:1006` (`isFirstFixRound`); `counters.test.ts:758`, `:887` |
| Holistic loop starts fresh at normal after a clean pass | `Delivered` | `counters.ts:1077`; `counters.test.ts:913`, `:1065` |
| Normal and raised tier are settings beside the per-agent picks, with no default in code; a missing setting fails loudly | `Delivered` | `.bkit/core/.bkit/prompts.md` § Raised subagent pins; `engine/render/models.ts:207`, `:338`; `counters.ts:1021`, `:1026`; `models.test.ts:187`; `progress.integration.test.ts:195` |
| Each host's raised pins come from that table, on all five hosts | `Delivered` | `-raised` files for both agents under `.claude/agents/`, `.codex/agents/`, `.cursor/agents/`, `.opencode/agents/` and `.agents/plugins/bkit/agents/`, compared with the table and with the base prompt bodies; `index.integration.test.ts:2347` |
| The fix step's row records the trend, tier, model and effort it ran on | `Delivered` | `engine/ledgers/status.ts:302-304`; `steps.ts:2425-2509`; `steps.test.ts:4508` |
| Both tiers tested in each eligible loop, with a return to normal and a raise on a repeat; the challenge records its trend and stays normal | `Delivered` | `counters.test.ts:758`, `:724`, `:674`; `steps.test.ts:4429`; `workflow-shape.test.ts:5820` |
| `build.tests` on `stuck` or `worse` with rounds left: continues raised with `ask: false`, pauses recommending `Try again` with `ask: true`, unless every failure is also on `dev` | `Delivered` | `engine/commands/workflow/loops.ts:253`; `engine/commands/workflow/decisions.ts:1444-1454`; `loops.test.ts:715`; `decisions.test.ts:5968` |
| `debug.fix` on `stuck` or `worse` with rounds left: same split; soak and a used-up limit keep `Stop` | `Delivered` | `bkit-debug.md:176`; `decisions.ts:287-288`; `decisions.test.ts:5801`; `workflow-shape.test.ts:5848` |
| Limits count fix rounds, so a raised second round is reached under the shipped limit of two; an early `Try again` grants no extra round | `Delivered` | `counters.ts:727`, `:749`; `loops.ts:223`; `loops.test.ts:715`; `decisions.test.ts:5968` |
| Challenge fix groups record `tier: "normal"` and the trend, also on resume; initial and takeover groups get neither; `--tier=raised` is refused there | `Delivered` | `bkit-build.md:775`; `steps.ts:2452-2479`; `challenge.ts:925`; `steps.test.ts:4429`, `:4483` |
| Checkers, the remediate agent and soak are never raised | `Delivered` | Only the two base agents are listed in `prompts.md` § Raised subagent pins; `workflow-shape.test.ts:5793`, `:5848` |
| A re-ask on exit 5, 6 or 11 names the raised twin; `--field` cannot set the four fields; invalid values are refused | `Delivered` | `steps.ts:781`, `:2046`; `steps.test.ts:4361`, `:4320` |
| Provider limits: no `variant:` on `ollama`, the `opencode-go` clamp, and one effort step up when both picks match | `Delivered` | `models.ts:386`; `models.test.ts:82`, `:269`, `:300` |

### Tasks (`DONE WHEN`)

Every planned test exists at the line given and passed in the recorded run.

<!-- prettier-ignore -->
| Task | State | Evidence |
| --- | --- | --- |
| 1 Raised settings and parsing | `Delivered` | `models.ts:207`, `:338`, `:386`; `models.test.ts:82`, `:187`, `:269`; `models-table-parity.test.ts:56` |
| 2 Twin files on five hosts, install, upgrade and uninstall | `Delivered` | `extendLookupsWithRaised` in `install.ts:332-414` and `upgrade.ts:893-930`, and the rebuild in `uninstall.ts`; `index.integration.test.ts:2347`, `:2450`, `:2508`; `hosts.test.ts:241`, `:262`. Agent counts assert 43, not the plan's 42, because `dev` added one agent |
| 3 `counters progress` tier contract | `Delivered` | `counters.ts:1006`; `loop-defs.ts:34-70`, `:89`; `counters.test.ts:469`, `:537`, `:674`, `:724`, `:758`; `status.test.ts:40`; `progress.integration.test.ts:195` |
| 4 `steps finish` telemetry and fix-round decisions | `Delivered` | `steps.ts:2425-2509`; `decisions.ts:1444`; `steps.test.ts:4320`, `:4361`, `:4429`, `:4508`; `decisions.test.ts:5801`, `:5968` |
| 5 Build workflow wiring | `Delivered` | `bkit-build.md:112`, `:775`, `:954-999`, `:1135`, `:1227-1240`; `loops.test.ts:715`; `workflow-shape.test.ts:3368`, `:5768`, `:5793`, `:5820` |
| 6 Debug workflow wiring | `Delivered` | `bkit-debug.md:167-176`, `:657-666`; `workflow-shape.test.ts:5848` |
| 7 Documentation | `Delivered` | `.bkit/core/.bkit/workflows.md` (fix-loop tier paragraph and limits table), `.bkit/core/.bkit/providers.md` (raised twin agent files), `docs/data-schema.md`, `docs/observability.md`, `docs/testing.md`, and the regenerated `docs/capabilities.md` |
| 8 Generated files and scratch check | `Delivered` | `build-plan-tasks-2-log.md:11` and `build-plan-verify-holistic-1-7.md:48-53` record `help`, `check`, the graph check and the word ceiling at exit 0. This sweep re-ran only `bkit-text-ceiling.mjs check` on the current tree: ok, workflows 59159. Installed `.bkit/` doc copies match their sources apart from the managed marker and this repo's own override rows |
| 9 Raised wording survives resume | `Delivered` | `status.ts:923`; `decisions.test.ts:5801` |
| 10 Fail before side effects | `Delivered` | `steps.ts:2031`, `:2425-2509`; `steps.test.ts:8472`, `:8522` |
| 11 First fix round stays normal | `Delivered` | `counters.ts:1006`; `counters.test.ts:887` |
| 12 Repeats reset after a clean pass; `--gate` honoured | `Delivered` | `counters.ts:1077`; `counters.test.ts:913` |
| 13 Direct overrides of raised twins | `Delivered` | `models.ts:386`; `models.test.ts:300` |
| 14 Loop Question fails closed | `Delivered` | `bkit-debug.md:167`; `workflow-shape.test.ts:5891` |
| 15 `Q1` worded so "yes" accepts the recommendation | `Delivered` | `decisions.ts:293-295`; `decisions.test.ts:5904` |
| 16 No `challenge-merge` row without a status file | `Delivered` | `challenge.ts:925-926`; `challenge.test.ts:3420` |
| 17 Non-challenge groups carry no tier or trend | `Delivered` | `steps.ts:2478-2479`; `steps.test.ts:4483` |
| 18 Plan path containment on the build steps | `Delivered` | `steps.ts:1835`, `:2438`; `steps.test.ts:179` |
| 19 Override parsing and escaping | `Delivered` | `models.ts:484`, `:521`; `hosts.ts:343`; `models.test.ts:694` |
| 20 Raised name and frontmatter checks | `Delivered` | `models.ts:207`; `hosts.ts:253`, `:267`; `models.test.ts:225`; `hosts.test.ts:284` |
| 21 Auto-continue only for a fix round within the limit | `Delivered` | `bkit-debug.md:176`; `workflow-shape.test.ts:5906` |
| 22 Capability register refresh | `Delivered` | `build-plan-verify-holistic-1-7.md:48` records `pnpm bkit:graph:check` at exit 0. The register was regenerated again in the dev merge and in `943d95037`; no later graph check is recorded, and this sweep did not run one |
| 23 Repeats reset after a red-gate rerun | `Delivered` | `counters.ts:1077`; `counters.test.ts:1065` |
| 24 Contained fallback plan path | `Delivered` | `steps.ts:2441`, `:2765`; `steps.test.ts:283` |
| 25 Containment on every code step | `Delivered` | `steps.ts:2761-2765`; `steps.test.ts:360` |

## Blocking Deferrals

None

## Test Coverage Review

None. The scan returned no hits, so there is nothing to adjudicate.

- **Scan:** `bkit branches scan-diff --disabled-tests --base=dev` returned `found: false`, `disabled: []`, exit 0.
- **Known hit:** the same command with the older base `cb716083a` returned `found: true` with hits in `.bkit/core/engine/tools/instructions.test.ts`, so the empty result is not a broken scan.
- **Second search:** a text search of `git diff dev...HEAD` over the test files found no added `skip`, `only`, `todo` or `fails` marker, and no deleted or renamed file.
- **Edited assertions:** the scanner pairs a rewritten assertion with its replacement in the same test. The four it paired were read by hand, and none is weaker:
  - `commands/install/check.integration.test.ts` (two) and `install/modules/claude.test.ts` (one) now expect 43 agent files instead of 41, for the two new twins.
  - `commands/workflow/loops.test.ts:341` now expects `pause` with `ask: true` and `fix` with `ask: false`, as Task 5 plans.

## Exempt Deferrals

`bkit ledgers triage --fid=1192-feature-fix-loops --plan=docs/plans/202612/1192-feature-fix-loops-plan.md` matched 16 rows, put all 16 in `Exempt` and wrote no row.

### Declared out of scope (`reason`: `scope-declared`)

Declared in the plan's § Out of Scope, because issue #1192 rules the work out or never asked for it.

<!-- prettier-ignore -->
| `docs/deferrals.jsonl` key | Status, recorded | What it leaves uncovered |
| --- | --- | --- |
| `1192-out-of-scope-non-raised-loops` | OPEN, 2026-12-16 | `debug.soak`, `ship.merge` and `design.grill` are never raised |
| `1192-out-of-scope-cheap-agent-voting` | OPEN, 2026-12-16 | No voting between several cheap agents |
| `1192-out-of-scope-swarm-strategy-search` | OPEN, 2026-12-16 | No shared signal store and no automatic tuning of strategy settings |
| `1192-out-of-scope-claude-model-overrides` | OPEN, 2026-12-16 | Consumers cannot override Claude agents through `Model Overrides` |
| `1192-out-of-scope-bkit-stats-raised-report` | OPEN, 2026-12-16 | `bkit stats` has no raised-against-normal report; the rows it needs are recorded |
| `1192-out-of-scope-manager-unstick` | CLOSED, 2026-12-21 | The manager's unstick for a worker whose loop is used up, tracked in #1188 |
| `1192-out-of-scope-cheaper-closing-recheck` | TRIAGED, 2026-12-21 | A cheaper verify re-check when a loop is closing, tracked in #1202 |
| `1188-fix-loop-tier-raising-1192` | TRIAGED, 2026-12-21 | Nothing once this lands: it is #1188's deferral of this feature. The plan leaves closing the row to the manager at landing |

### Low-severity findings (`reason`: `low-severity`)

Declared by the build challenge on 2026-12-28 and by the landing re-review on 2026-12-29. All are LOW and OPEN. Keys start with `1192-feature-fix-loops-`.

<!-- prettier-ignore -->
| Key ending | What it leaves uncovered |
| --- | --- |
| `challenge-low-bkit-core-engine-commands-workflow-counters-ts-1565-5f2e170c` | `counters progress --loop` accepts a missing or an unneeded `--group` instead of refusing it |
| `challenge-low-bkit-core-engine-commands-workflow-counters-ts-1591-5f2e170c` | The same finding, recorded again after the line moved |
| `challenge-low-bkit-core-engine-ledgers-status-ts-762-d8098c13` | `bkit status row` accepts a hand-written `challenge-merge` row |
| `challenge-low-bkit-core-engine-commands-workflow-steps-ts-2126-32991301` | `steps finish` crashes when `--plan` names a directory, and keeps the tier flags when the plan path is missing |
| `challenge-low-bkit-core-engine-render-hosts-ts-285-7b5ce0ef` | An empty frontmatter value makes the rewrite swallow the next line |
| `landing-low-loops-next-counts-failed-fix-rows` | `loops next` counts `FAILED` fix rows, while `decisions route` counts only `DONE` ones |
| `landing-low-try-again-test-title-true-only-for-limit-1` | One test title claims more than the test shows |
| `landing-low-try-again-text-promises-one-round` | `Try again` at a used-up limit says one round, while the grant adds a full allowance |

### Kept deferred by the plan's § Suggested Scope Expansion

Each belongs to another feature or to a later trial; none is needed for a deliverable above.

- **Raised-against-normal table in `bkit stats`:** the same item as `1192-out-of-scope-bkit-stats-raised-report`.
- **Trial of a cheaper verify re-check:** the same item as `1192-out-of-scope-cheaper-closing-recheck`.
- **Route for a wrong planned test in `build.verify`:** `docs/failures.jsonl` key `build-verify-no-route-for-wrong-planned-test`, TRIAGED.
- **Plan-only fixes read as `stuck`:** `1216-holistic-fix-edits-challenge-out-of-goal-bkit-core-engine-commands-workflow-counters-ts-514-ef41d8cb`, TRIAGED, `out-of-goal`, tracked in #1314. The merged `dev` already counts such a fix as progress (`67f9a03a1`), so the plan's edge case for it is out of date in the better direction.
- **CI generation as a separate scope:** `912-debug-loop-question-challenge-low-bkit-core-engine-commands-workflow-counters-ts-435`, `low-severity`.
- **`closing` text when the code change is unknown:** `912-debug-loop-question-challenge-low-bkit-core-engine-commands-workflow-counters-ts-470`, `low-severity`.
- **`parentSha` dependency in the debug test step:** `58-debug-run-tests-parentsha-advances-only-transitively`, CLOSED, `needs-decision`.

### Advisory only: preconditions and build process steps

- **Comparison of real runs with the baseline** (§ Success Criteria, last item): needs real raised runs after landing. The plan's § Manual Verification makes it an owner-run, advisory check. The fields it reads are recorded.
- **Open owner questions:** `build-decision-1-6.md` Q2 (Task 4) and Q3 (Task 9) ask whether to accept one planned test, `decisions.test.ts:5801`, that has no proven early failure for the planned reason. The test passes. Q1 is answered `Accept (verified)` by the manager in `status.jsonl`. This sweep does not decide Q2 or Q3.
- **Build summary:** `build-summary.md` does not exist yet, because the build's last step waits for those answers.
- **Unticked boxes:** Gates 1 to 4, their mandatory tasks and the § Verification Plan boxes are still unticked in the plan.

### Finds declared out of scope by the merge record

Declared in `merge-dev-1.md` § Out Of Scope Finds. Both are the same on `dev`, neither belongs to a deliverable, and neither has a ledger row.

- `.bkit/core/workflows/bkit-debug.md` § Loop Question records a different decision step for an automatic `Stop` than the engine names.
- `.bkit/core/engine/commands/workflow/steps.ts`: one security-looking point, reported to the caller.

## Lazy Deferrals

None

## Handover Notes

None
