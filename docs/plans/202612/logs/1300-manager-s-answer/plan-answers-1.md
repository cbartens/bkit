## Owner answers

The owner answered on 24 December 2026, at about 12:35 UTC, in the manager chat. The manager relayed the answers word for word. The owner's question numbers Q106-Q112 map to plan questions Q1, Q2, Q3, Q5, Q6, Q7 and Q8. Q113 is the manager's test-trim question: https://github.com/cbartens/bkit/issues/1300#issuecomment-8030943247

### Q1 — The acceptance scenario has no source text

- Owner's answer (Q106): "why not change to type task and write proper plan? wording accepted either way"
- Applied as: A. Adopt the proposed Narrative and Success Criteria as written. The manager handles the owner's question about changing the issue type. It does not change the plan text.
- Decision: none

### Q2 — Rows written before the rename

- Owner's answer (Q107): "no, use migration to translate once on upgrade"
- Applied as: B. An idempotent migration rewrites the old `decision-answer` rows (`by: headless` becomes `by: worker`, `by: rerun` becomes `by: owner` with `why: rerun`) once, during `bkit upgrade`. It follows `.agents/rules.md` § Repo Authoring **bkit migrations**: it sits in the install / upgrade path, is tested on the old shape and has a `docs/migrations.md` row. The read-time mapping in `parseStatusLines` and its tests leave the plan, and the migration and its old-shape test replace them. The plan must say how a run paused in another worktree is covered: whether the upgrade reaches other worktrees' status logs (`git worktree list`), or what happens there. If the code cannot settle that, the plan keeps it as an open question.
- Decision: 1300-old-by-values-migrated-on-upgrade

### Q3 — Who a re-run answer names inside a managed run

- Owner's answer (Q108): "B"
- Applied as: B. Record `by: manager` with `why: rerun` when an active managed run lists the FID, else `by: owner` with `why: rerun`.
- Decision: 1300-rerun-answers-only-through-route

### Q5 — Which owner command form the printed lines show

- Owner's answer (Q109): "could the manager not find out what the host is or we pass into bkit-manage as context and manager passes that to workers as context?"
- Applied as: not answered yet. The owner asked a follow-up question, and the manager is answering it. Q5 stays open in this round.
- Decision: none

### Q6 — Two additions beyond the issue's smallest fix

- Owner's answer (Q110): "A"
- Applied as: A. Keep both: `bkit decisions record` rows say `by: worker`, and each `## Decisions Taken Without You` line names who decided.
- Decision: 1300-by-names-who-decided

### Q7 — Where the engine keeps the who-may-answer rules

- Owner's answer (Q111): "A"
- Applied as: A. Keep the point lists in `.bkit/core/engine/shared/settings.ts` beside `ASK_POINTS`, and extend `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` so it fails when they disagree with the authority table.
- Decision: 1300-who-may-answer-rules-in-engine-with-parity-test

### Q8 — A leftover managed-run marker

- Owner's answer (Q112): "A"
- Applied as: A. Accept that the engine cannot tell a leftover marker from a live one. Reword the boundary sentence in `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority so that removing a finished run's marker is the manager's job.
- Decision: 1300-manager-answers-honoured-only-in-bound-runs

### Q113 — Trim the planned tests

- Owner's answer (Q113): "A"
- Applied as: A. Apply the eight test trims listed in the Q113 comment, and update the `Derived Test Matrix` rows to match. Item 3 (`a gate re-run answered by manager with why rerun`) stays in, because Q3 is B.
  1. Task 1: drop the `UNSETTLED` skip for `why: rerun` in `counters.ts` and its test.
  2. Task 2: drop the new `in-session Try again by worker` and `…by manager` tests, and add `manager` to the existing `it.each` table instead.
  3. Task 2: keep `a gate re-run answered by manager with why rerun`.
  4. Task 3: merge the two refusal tests for `--by=rerun` and `--by=headless` into one parameterised test.
  5. Tasks 6 and 8: keep one binding test per caller instead of two, because `lib.test.ts` (Task 4) already covers the case, and drop the line-break test that re-tests `lineFlag`.
  6. Task 6: replace the two built-CLI integration tests in `ship-verdict.integration.test.ts` with two unit fixtures in `summary.test.ts`.
  7. Tasks 7 and 9: fold the `UNSETTLED` and `CHECK_HARM` cases into one `it.each`, drop `refuses an unclassified pause question` (Task 5 already proves it), and drop `counts shows a plan review as owner only`.
  8. Task 10: in `docs/testing.md` § Key test files, update only the rows whose description is now wrong, and add no rows that copy test names.
- Decision: none
