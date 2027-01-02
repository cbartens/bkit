# Directed fix before verify attempt 3 of group 4

Ordered by the manager of run #1147 on 2027-01-02, within the owner's answer Q127 B. The owner's answer Q132 A covers the changed planned test.

## The rule

- A name after `to`, `into` or `onto` (also with `the`) is the merge target and is never shipped without a question.
- When the whole word `switch`, `change` or `set` stands anywhere before such a name, and the name is not `dev` or `main`, ship asks the branch question. This holds with and without a `/`, and with and without an issue.
- `dev` and `main` stay a plain target: `ship the CSV change to dev` ships the feature branch without a question.
- Accepted: `set the branch name to X` and `switch ship to X` now ask.

`SWITCH_TO`, `NOUN_MARK`, `CLAUSE_BREAK` and `endsInSwitchTo` are removed from `.bkit/core/engine/commands/workflow/workflows.ts`. One word list, `SWITCH_WORD`, replaces them.

## Planned test changed (Q132 A)

`workflows start asks about a branch word after switch, change or set`: only the last case, `#101 switch to claude/fix-login`, changed. It now expects the question with both branches. The failing run is in `build-tests-red-4-2.md`.

## New tests, failing before the code

- `workflows start offers a name with a slash after set, and ships the one picked`
- `workflows start asks about a switch in the middle of a sentence`

## Extra tests that now expect the question

These rows expected a silent choice. They moved from `workflows start reads a merge target after to` to `workflows start asks about the name after to`:

- `#101 merge the last change to staging`
- `#101 ship the CSV change to release/2.0`
- `#101 ship the feature switch to release/2.0`
- `#101 set auto-merge and ship to release/2.0`

`workflows start ships the branch after the verb in` is now `workflows start asks about the name with a slash after the verb in`, with the same 11 rows:

- `#101 set branch to claude/fix-login`
- `#101 change branch to claude/fix-login`
- `#101 now switch to claude/fix-login`
- `#101 can you switch to claude/fix-login`
- `#101 but switch to claude/fix-login`
- `#101 ship it but change the branch to claude/fix-login`
- `now switch to claude/fix-login`
- `#101 switch branches to claude/fix-login`
- `#101 first switch to claude/fix-login`
- `#101 change this to claude/fix-login`
- `#101 set the ship branch to claude/fix-login`

## Checks

- Before the code: 18 failed (the planned test, the 2 new tests and the 15 rows above), 50 passed in the four blocks on branch words.
- After the code: `workflows.test.ts` and `workflow-shape.test.ts`, 892 passed. Type check, lint, format and build are clean.
