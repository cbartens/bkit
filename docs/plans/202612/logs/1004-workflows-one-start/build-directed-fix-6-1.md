# Directed fix before the holistic gate

Ordered by the owner with the answer "Q140 A" on 2027-01-02, relayed by the manager of run #1147: https://github.com/cbartens/bkit/issues/1004#issuecomment-8301372318.

## The fault

`/bkit-ship #102` from a checkout on `feat/101-export-csv-report` shipped that branch under issue 102 and only printed a warning.

## The fix

`workflows start` for `ship` asks the branch question when all of these hold:

- The run has an issue, and the prompt names no branch.
- `feat/{FID}` exists neither locally nor on `origin`.
- The checkout is on a `feat/` branch whose name starts with the id of another issue.

The question offers only the run's own `feat/{ISSUE_ID}-` branches. It comes before the lock, so a question leaves no lock behind. Every other case keeps the warning.

For Linear and Jira, an id counts only when its project key is the key of the run's issue. `feat/fix-2-things` therefore stays a hand-made name, and so does a branch of another team's issue.

`branchExists` in `worktrees.ts` is the test that the ship branch rule already made, now shared by both places.

## When the issue has no branch

The existing branch question without branch options is used. It prints:

> **Q1 — Branch:** the checkout is on feat/101-export-csv-report, the branch of another issue, and #102 has no feature branch. Which existing branch did you mean?
> A) Name another branch — reply with its name
> B) Stop — nothing changes; the run can be started again

## Tests

Four new tests in a block of their own; no existing test was changed. Against the code of `24de5da8c`:

<!-- prettier-ignore -->
| Test | Before | After |
| --- | --- | --- |
| `workflows start asks for the ship branch when the checkout belongs to another issue` | fails: ships | passes |
| `workflows start offers no ship branch when the run's issue has none` | fails: ships | passes |
| `workflows start ships without a question from any other checkout` (three cases that must stay) | passes | passes |
| `workflows start takes a hand-made ship branch for no issue of a keyed tracker` | fails: ships from `feat/eng-101-export` | passes |

## Docs

Both sentences in `.bkit/core/.bkit/workflows.md` that promise a warning, not a stop, name this exception. `bkit-ship.md` makes no such promise and did not change.

## Checks

- 13 test files (unit and integration), `workflows.test.ts` among them: 1802 passed, 3 skipped.
- Type check, lint, format, prose, instructions report, word limits and build are clean. The word limits did not change.
- The built command was run in two scratch repositories, and it printed the question with and without a branch for #102.
