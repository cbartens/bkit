# Directed fix after the gate of group 5

Ordered by the manager of run #1147 on 2027-01-02, after the independent review of group 4 and within the owner's answer Q127 B.

## The fault

`MERGE_TARGET` did not know the word `branch` between `to`, `into` or `onto` and the name. `/bkit-ship #101 to branch release/2.0` and `/bkit-ship #101 into the branch release/2.0` shipped `release/2.0`, the branch named only as the target.

## The fix

- The pattern in `.bkit/core/engine/commands/workflow/workflows.ts` ends in an optional `branch`.
- The number of words set aside comes from the match, not from a fixed 1 or 2.
- `.bkit/core/.bkit/workflows.md` states the rule for `to`, `into` and `onto`, for `switch`, `change` and `set`, and for `branch={name}`.
- No other word rule was added, and no existing test was changed.

## The new test

`workflows start reads branch between to and a merge target`, with four prompts. Run against the code of `e706d4458`, it fails on all four:

<!-- prettier-ignore -->
| Prompt | Before | After |
| --- | --- | --- |
| `#101 to branch release/2.0` | ships `release/2.0` | ships the feature branch |
| `#101 into the branch release/2.0` | ships `release/2.0` | ships the feature branch |
| `#101 switch to branch claude/fix-login` | ships `claude/fix-login` | asks the branch question |
| `#101 change the base to branch release/2.0` | ships `release/2.0` | asks the branch question |

The first form of the test used `??`, which the lint rule on conditionals refuses. It was rewritten and recorded failing again against the old code.

## Ledger rows

- `ship-start-drops-or-repeats-on-rare-branch-word-forms`: seven more word forms.
- `ship-start-repeats-branch-name-in-feature-id`: new, `LOW`.

## Checks

- `workflows.test.ts`, `workflow-shape.test.ts`, `workflows.integration.test.ts` and 12 audit files: 1782 passed, 3 skipped.
- Type check, lint, format, prose, instructions report and build are clean. The word limits did not change.
