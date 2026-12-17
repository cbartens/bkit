## Owner answers

Answered by the owner on 2026-12-17, relayed by the v6.5 preparation session.

### Q1 — Narrative and success criteria

**Question:** No design exists, and the issue is an idea-shaped issue, so it has no Narrative and no change-shaped Success Criteria for the plan to copy. A) You write a one-to-two-sentence Narrative and at most five criteria. B) Adopt the issue's Outcome and all six criteria word for word.

**Answer:** A, with this text word for word.

Narrative: As the owner, I want every value, count and gate tick that a workflow step needs to be stored and printed back by a bkit command, so a run that is compacted or resumed in a new session takes the same route as one that never stopped.

Success criteria:

1. No step routes on a value or count that exists only in the orchestrator's memory. A command prints each value in the step that tests it, and returns each count or refuses the extra attempt.
2. Every gate box is either checked by a command or gone.
3. `workflows fail` needs no input the orchestrator has to remember.
4. When `gh` is missing, each file the orchestrator writes by hand has its shape written down, or a command takes the MCP output and writes the file.
5. For each workflow, a test resumes a run after every step that sets a stored value, and reaches the same next step.

Decision: none

### Q2 — Which reads to leave to sibling issues

**Question:** A) Build every reader here, including a small print of ship's coverage rows and `FEATURE_CODE_STATE` from `status route` that #982 can later replace. B) Leave ship's coverage-row read to #982. C) Also leave the merge-gate values to #1003 and the debug loop values to #1013.

**Answer:** A confirmed. Build every reader here, including ship's coverage-row print.

Decision: 910-build-every-reader-including-ship-coverage-print

### Q3 — Grill turn counter without #908

**Question:** A) Pull the turn counter in. B) Leave the turn counter out and file a new issue.

**Answer:** A confirmed. Pull the Grill's turn counter into #910.

Decision: 910-grill-turn-counter-in-910

### Q4 — Keeping the word ceiling exact during the build

**Question:** A) You lower the record yourself after each box-deleting task. B) The task that lowers the count writes the new, lower total into `scripts/gate/bkit-text-ceiling.json` itself, lowering only, approved here as a sensitive-file change. C) First change the build in a separate issue.

**Answer:** B. The build task may write a LOWER total into `scripts/gate/bkit-text-ceiling.json` itself, and only lower, never raise. This is the owner's approval of exactly that sensitive-file change; record it in the plan's Sensitive-file changes. Raising stays the owner's, through `pnpm bkit:text:ceiling update`.

Decision: 910-build-lowers-text-ceiling-only

### Q5 — Retiring the shared wording of deleted gate boxes

**Question:** A) #910 carries out #1014's gate-box scope, including the approved retirement of the `workflow-gate-*` clauses, in Tasks 13-17. B) #910 adds only the `steps gate` checks; the box deletions and clause retirement stay with #1014's build.

**Answer:** A. #910 does #1014's gate-box work, including retiring the `workflow-gate-*` shared clauses. The owner's 19 November approval now covers #910's build too.

Decision: 910-carries-1014-gate-box-scope

### Issue question 2 — One store or many

**Question:** Do the stored values go on existing status rows or a new store?

**Answer:** Confirmed: fields on the existing `workflow-meta` rows, no new store.

Decision: 910-run-state-fields-on-workflow-meta-rows

### Issue question 3 — Polling when `gh` is missing

**Question:** How does the run poll when `gh` is missing?

**Answer:** Confirmed: a missing `gh` exits 80 and the orchestrator switches to MCP; the poll moves into `runs gate --wait`.

Decision: 910-retry-and-poll-counts-kept-by-their-commands

### From #995 — `bkit steps finish --invocation`

**Question:** #995 left `steps finish --invocation` to #910 (deferral `995-oos-steps-finish-invocation-flag`). Add it to this plan?

**Answer:** Add it to the plan's `steps.ts` task (Task 9). `steps finish` writes the invocation id onto the `step-done` row, and the `steps gate --invocation` check reads it. Deferral `995-oos-steps-finish-invocation-flag` is closed naming #910.

Decision: 910-steps-finish-records-invocation

### From #995 — repeated run flags

**Question:** #995 left the repeated `--workflow`, `--step` and `--file` flags to #910 (deferral `995-oos-repeated-run-context-flags`). Take them up here?

**Answer:** Drop them. The owner keeps the 17 November decision: the id stays explicit on every call. Deferral `995-oos-repeated-run-context-flags` is closed with that reason, and decision `995-repeated-run-context-flags-left-to-910` is superseded.

Decision: 910-repeated-run-context-flags-dropped
