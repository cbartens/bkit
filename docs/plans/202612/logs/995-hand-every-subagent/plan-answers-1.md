## Owner answers

Answered by the owner on 2026-12-17, relayed by the v6.5 preparation session.

### Q1 — Should finishing a step also record which agent run produced it?

**Question:** Today only ledger appends and the `bkit runs` commands take the invocation id; the step-finished row cannot point back at the agent run (gap 5). A) Leave it out of this plan; #910 takes it up. B) Add `--invocation` to `bkit steps finish` here.

**Answer:** A. `steps finish --invocation` is left to #910. Deferral `995-oos-steps-finish-invocation-flag` stays and matches this answer.

Decision: 995-steps-finish-invocation-left-to-910

### Q2 — Should a ledger row written without any invocation carry an explicit "no run" mark?

**Question:** A) No mark; `by.workflow` / `by.step` already say who wrote it. B) The engine stamps a "no run" field.

**Answer:** A. No "no run" mark.

Decision: 995-no-runless-ledger-stamp

### Q3 — Should this plan also stop workflow commands from repeating the same run facts on every line?

**Question:** A) No; leave the repeated `--workflow`, `--step` and `--file` flags to #910. B) Fold a run-context file or env into this plan.

**Answer:** A. Repeated run flags are left to #910. Deferral `995-oos-repeated-run-context-flags` stays and matches this answer.

Decision: 995-repeated-run-context-flags-left-to-910

### Q4 — Where does the fixed Context wording live?

**Question:** A) One shared clause, `workflow-subagent-run-context` in `.bkit/instructions.md`. B) The engine prints the whole Context line from `bkit status invocation`.

**Answer:** A. The Context sentence is a shared clause.

Decision: 995-run-context-shared-clause

### Word ceiling

**Answer:** The owner has agreed that a new feature may raise the word limit. Keep the two stops (§ Owner ceiling raise) where the owner runs `pnpm bkit:text:ceiling update` himself, and do not cut wording elsewhere to fit.

Decision: none
