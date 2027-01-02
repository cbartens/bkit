# Directed fix after the landing review of group 6

Ordered by the manager of run #1147 on 2027-01-02, after the landing review of `a93295180..91d7ef733` (one MEDIUM finding).

## The fault

Task 23 kept a bare number away from the branch lookup only when it was the whole prompt. Beside another word, the lookup still ran. With a branch named `101` or `feat/101`, `/bkit-ship 102-import 101` and `/bkit-ship #102 101` shipped that branch or asked nothing about the number.

## The fix

With a tracker, a word of digits that is not part of a reference goes to the issue words in `readShipPrompt`. It is never looked up as a branch or a feature id. `branch=101` still names the branch, and without a tracker nothing changes. The three engine files together have 10184 lines; before group 6 they had 10186.

## Tests

One new block with four tests in `workflows.test.ts`. No existing test was changed.

<!-- prettier-ignore -->
| Test | Before | After |
| --- | --- | --- |
| `workflows start never ships a branch that a bare number names beside another word` | fails: ships the branch | passes |
| `workflows start ships the named feature beside its own bare number, not a branch of that name` | fails | passes |
| ``workflows start asks when a bare number beside another word is also a `feat/` branch`` | fails | passes |
| `workflows start still ships a branch named as a number after branch= and without a tracker` | passes | passes |

## Docs and ledgers

- `.bkit/core/.bkit/workflows.md` § Branch eligibility says that, with a tracker, a bare number is never read as a branch or a feature id.
- `docs/failures.jsonl`: the closed row `ship-lone-bare-number-asks-branch-not-issue-reference` no longer says "and ship does not know it".
- `docs/deferrals.jsonl`: one new LOW row, `workflow-start-exits-3-on-feature-id-of-another-issue`. It is not built.

## Checks

- `workflows.test.ts`: 508 passed. The question format, workflow shape, feature id and ledger tests: 787 passed.
- Type check, lint, format, prose, word limits, build, upgrade and `bkit check` are clean. The word limits did not change.
