## Session Prompt — this run's, newer than everything below

/bkit-plan https://github.com/cbartens/bkit/issues/1156

## Issue description — oldest

From finding Q1 of [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012). Filed on the owner's go, 2026-12-04.

### Problem

In design and plan, the agent that applies the reviewers' findings also decides whether it applied them. `bkit-design-update.md:81` and `bkit-plan-update.md:124` set PASS to mean "every `CRITICAL` item applied". The same agent judges that, and nothing records what happened to each finding. In the runs the audit read, the update step said PASS in 10 of 12 runs while the reviewers had raised concerns in 11. Two auditors found this separately.

### Outcome

The engine gives each review finding an id. The update agent's result lists every id as either applied (with the line it changed) or skipped (with the reason). The engine works out the verdict from that list. It refuses a result that leaves an id out.

### Success criteria

- Each finding in the review reports carries an engine-given id.
- The update result is refused when an id is missing, or when an "applied" entry names no changed line.
- The engine, not the agent, sets PASS or FAIL. A skipped `CRITICAL` finding can't produce PASS.
- The run summary lists the skipped findings and their reasons.

### Constraints and non-goals

- Design and plan update steps only. Build's fix loop has its own route ([#1000](https://github.com/cbartens/bkit/issues/1000), [#1013](https://github.com/cbartens/bkit/issues/1013)).

### References

- [#1082 — Area: Workflow reviews, gates and checks](https://github.com/cbartens/bkit/issues/1082)
- `.bkit/core/prompts/bkit-design-update.md`, `.bkit/core/prompts/bkit-plan-update.md`
