Step 10 (Summary) sub-step 5: `bkit workflows summary` printed verdict FAIL (failures 1).

Reasons it printed:

- design-spike FAIL
- design-apply-review CONCERNS
- design-organise CONCERNS
- 8 deferral(s) from this run remain open

The spike's FAIL records claims of the first draft that the live and local tests disproved: `claude --cloud` does not start without an interactive terminal; a cloud machine as cloned could not pass the push checks; the change-set base was wrong without a full clone and a local `dev`; and a fenced session could still push after fetching the fence. `design-v2-reviewed.md` and `design-v3-organised.md` revised the design to that evidence (D13, D17, D22, D25, D26).

The summary clears a spike FAIL only when the later `design-apply-review` verdict is exactly PASS (`.bkit/core/engine/commands/workflow/summary.ts:735-740`). This run's verdict was CONCERNS, because one OPTIONAL finding was narrowed (D28) and part of another was skipped (D29). No CRITICAL finding is left unapplied.
