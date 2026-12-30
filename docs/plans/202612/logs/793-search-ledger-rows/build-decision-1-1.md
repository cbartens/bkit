Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202612/793-search-ledger-rows-plan.md

**Q1 — Plan review:** May the build start from this plan, with the protected edits listed below? It adds one keyword search over the project's four record files (the ledgers) and gives the plan reviewers only the records that match, instead of a full copy. Check these two assumptions first. One: the name of the ledger is the only filter by kind of record, so one call searches one ledger. Two: the plan draft names its changed files in task blocks that the engine can read; if it does not, only records that name the issue are added.
Sensitive-file changes:
- `scripts/gate/bkit-text-ceiling.json` (Task 4): `pnpm bkit:text:ceiling lower --worktree` reduces `workflows.ceiling` from the value on `dev` at build time to the new word count of the workflows. The check fails when the count is below the limit too, so a shorter `/bkit-plan` needs this. No limit is raised, and the `prompts` and `rules` limits stay. Approved by the owner on 30 December 2026 ("Q39 A", https://github.com/cbartens/bkit/issues/793#issuecomment-8208168636)
- `.bkit/core/engine/audits/workflows/question-option-format.test.ts` (Task 4): in the test `decision context reaches design and plan readers on every dispatch`, only the plan half changes. The design half and every other test stay. Approved by the owner on 30 December 2026 ("Q39 A", https://github.com/cbartens/bkit/issues/793#issuecomment-8208168636)
  - Replaced: the plan's decisions line is `context ledger-scan` with `--source=docs/decisions.jsonl` and `--status=ACTIVE`, and writes `related-decisions.md`.
  - Dropped: the plan's paging expectation. In its place, Step 5 holds no `ledgers query`, and the `steps finish` of Step 4 requires `related-decisions.md`.
  - Kept: `bkit-plan-review-1` reads `related-decisions.md`, and Step 5 names an unreadable one.
  - Added: Step 5 names an unreadable `related-knowledge.md`, and both reviewer prompts forbid a whole ledger but allow a text search by key or word.
- `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` (Tasks 3 and 4): two tests are added, one for the shipped pending-items line and one for the plan's Step 4 searches. No existing test changes. Approved by the owner on 30 December 2026 ("Q39 A", https://github.com/cbartens/bkit/issues/793#issuecomment-8208168636)
- `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt` (Task 5): regenerated from the changed `/bkit-plan`, as the baseline its render check compares. Approved by the owner on 30 December 2026 ("Q39 A", https://github.com/cbartens/bkit/issues/793#issuecomment-8208168636)
- `.bkit/instructions.md` (Task 5): the store its check compares gets these edits, by hand where `pnpm instructions:sync` cannot make them. No clause text changes. Approved by the owner on 30 December 2026 ("Q39 A", https://github.com/cbartens/bkit/issues/793#issuecomment-8208168636)
  - Under `#### bkit-plan`, delete the entry `Save the active knowledge rows and decisions for the reviewers, who have no shell:`.
  - Under `#### bkit-plan`, delete the entry that starts ``**If** a saved output's `nextCursor` is not null``.
  - Under `#### bkit-plan`, replace the entry that starts ``Scan `docs/deferrals.jsonl` and `docs/failures.jsonl` for `QUERY` overlaps`` with the new Step 4 line, and keep its tags.
  - Under `#### bkit-plan-review-1`, replace the entry that starts `The engine has folded the ledgers and you have no shell` with the new line: ``Read `related-knowledge.md` and `related-decisions.md`, never a whole ledger; then search it for a key or word, highest `ts` wins.``

A) Accept — the plan is recorded as accepted, the listed sensitive-file changes are approved, and the build moves on
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-30):

> Q39 A, Q40 A, Q41 A
