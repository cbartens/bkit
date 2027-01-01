# Directed fix: a later stop that wrote no handover

## The fault

`failedRunHandover` left out the failed run's handover after any later `question-handover` or `failure-handover` row of the workflow, also when that row recorded no new handover.

## What changed

- `.bkit/core/engine/commands/workflow/workflows.ts`, lines 3856-3858: a later handover row hides the failed run's handover only when it names a `handover` and its `blob` is missing or differs from that of the failed run's row.
- `.bkit/core/engine/commands/workflow/workflows.ts`, lines 3820-3826: the doc comment of `failedRunHandover` states this rule.
- `.bkit/core/engine/commands/workflow/workflows.test.ts`, line 5612: the new test `the next input keeps the failed run's handover after a later stop that wrote none`. No existing test or helper changed.
- `.bkit/core/.bkit/workflows.md`, line 672: the **Inputs** bullet says "recorded another handover text" and gives the link rule for the copy in the checkout.

## Red on the old code

Both runs used `pnpm bkit:test:file .bkit/core/engine/commands/workflow/workflows.test.ts -t "keeps the failed run's handover after a later stop"`. Each result was 1 failed and 229 skipped, with `AssertionError: expected '## Session Prompt …' to be '## Session Prompt …'`.

<!-- prettier-ignore -->
| Kept case | Run | Failing assertion | Section expected and missing |
| --- | --- | --- | --- |
| Build started again, later row without `handover` or `blob` | The test as it stands in the file | `expect((await inputOf(again, "debug")).text).toBe(…)` | `## Handover — docs/plans/202607/logs/12-export-csv/build-run-1/build-handover.md — written 2026-07-01T04:00:00Z` |
| Plan started again, later row with the same `handover` and `blob` | One run with this case placed first, then removed again | `expect((await inputOf(swapped, "debug")).text).toBe(…)` | `## Handover — docs/plans/202607/logs/12-export-csv/plan-handover.md — written 2026-07-01T04:00:00Z` |

## Checks

<!-- prettier-ignore -->
| Check | Result |
| --- | --- |
| `pnpm bkit:test:file .bkit/core/engine/commands/workflow/workflows.test.ts` (unit and integration tests of this file) | 230 passed, 0 failed, 0 skipped |
| `pnpm typecheck` | Exit 0 |
| `pnpm bkit:lint:file` on `workflows.ts` and `workflows.test.ts` | Exit 0 |
| `prettier --check` on the three changed files | Passed, after one line-wrap fix in the new test |

## Not done

- `upgrade` and `pnpm build` were not run, so the installed `.bkit/workflows.md` does not hold the new wording yet. The knowledge row `dogfood-template-mirrors-need-install-after-a-core-template-or-core-bkit-doc-edit` says the unit gate fails on such a difference until the install runs.
- No gate and no test file other than `workflows.test.ts` was run.
- Nothing was committed.
