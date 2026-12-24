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

The owner answered on 24 December 2026, at about 12:40 UTC, in the manager chat. The manager relayed the answers word for word.

### Q5 — Which owner command form the printed lines show

- Question put to the owner (Q109, manager's recommendation): "Q109 (how the manager tells bkit its host): I recommend B, a small host file the manager writes into the run folder at run start."
- Owner's answer: "ok"
- Applied as: B, adapted. At run start the manager writes its host name into one small file in the run folder, beside the `active` marker: `<git-common>/bkit-outbox/manage/{N}/host`, holding one host name. bkit reads that file and prints the one owner-command form for that host. A run with no host file (one started before this change) prints both forms, each labelled with its host. Workers do not carry the host. `/bkit-manage` (#1073) writes the file in each per-host copy; until then the manual #260 manager prompt writes it. The plan names #1073 as the writer of the file and does not plan #1073's work. Keep the file's format as small as the plan needs.
- Decision: 1300-manager-host-file-picks-owner-command-form

### Q1 — The acceptance scenario has no source text

- Owner's answer: the owner had issue #1300 retyped as a Task. The accepted Narrative and Success Criteria are now in the issue body, word for word, under `### Narrative` and `### Success Criteria`.
- Applied as: the plan's `Acceptance Scenario` cites the #1300 issue body as the source of its Narrative and Success Criteria. Their text does not change.
- Decision: none

The owner answered on 24 December 2026, at about 12:50 UTC, in the manager chat: "Q114 A, Q115 A". The manager relayed the answer word for word. The questions are at https://github.com/cbartens/bkit/issues/1300#issuecomment-8033302510. The manager's Q114 is plan question Q9; Q115 is the plan's `Sensitive-file changes` entry for `.bkit/core/engine/install/version-file.ts`.

### Q9 — Builds paused in other worktrees

- Owner's answer (Q114): "Q114 A"
- Applied as: A. `bkit upgrade` also rewrites the status logs of every other live worktree, as `git worktree list --porcelain` lists them, reusing `activeRoots`. Add the test `migrateDecisionAnswerBy rewrites the status logs of a linked worktree`. A rewritten worktree holds an uncommitted change to its tracked run log until its build commits; a resume keeps the run's own log through the carry commit. Remove Q9 from the open questions and drop the B and C alternatives from Task 1.
- Decision: 1300-old-by-values-migrated-on-upgrade

### Q115 — The protected-file change the migration needs

- Owner's answer (Q115): "Q115 A"
- Applied as: A. The `Sensitive-file changes` entry for `.bkit/core/engine/install/version-file.ts` is approved exactly as written: `mergeCanonicalHashes` also skips `docs/plans/*/logs/*/status.jsonl`, beside the ledgers it skips today. Mark the entry approved, quoting the owner's words "Q115 A" with the date 24 December 2026 and the question link.
- Decision: none
