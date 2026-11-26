## Session Prompt — this run's, newer than everything below

/bkit-build #1054 publish=false

## Issue description — oldest

### Failing test or CI run

No failing test or CI run is identified separately. See **What happened** for the original evidence.

### What happened

In the plan run `1008-plan-design-owner`, `@bkit-plan-review-2` used all 100 of its turns reading code and stopped before it wrote its result file. Its review file was partly written. The orchestrator sent it one message to finish from what it had found, and it wrote the result on the resumed turn.

Friction row: `review-agent-turn-limit/plan-review-2` in `.bkit/friction.jsonl`.

### What should happen

A review agent writes its result before its turns run out, or the run handles a review agent that stopped at its limit without the orchestrator improvising a resume.

### How bad

Low. Seen once. An unattended run would have no result file and would take the Failure Path.

### Possible fix

- In the reviewer's prompt, write the result file's header and first findings early and append as it goes, so a stop at the limit leaves a usable file.
- Or give the workflow one named route for "agent stopped with no result file": one resume message, then Failure Path.

Check first whether the other review agents (`bkit-plan-review-1`, the design reviewers, the build challengers) share the same shape, and fix them the same way.

### Removes

Nothing known.

### Steps to reproduce

Use the conditions and observations in **What happened**. No separate reproduction sequence was recorded.

## Issue comment — posted 2026-11-24T07:48:32.000Z

2026-11-24 · Tracker organisation

Filed [#1054 — Plan review 2 can use all 100 turns before it writes its result](https://github.com/cbartens/bkit/issues/1054) as a **Bug** under [#750 — Area: Design, Plan, Build, Debug and Ship](https://github.com/cbartens/bkit/issues/750) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

Status: Backlog · Priority: Low · Size: S.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T23:37:53.000Z

2026-11-25 · Aligned this description with the bug report headings in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080). The original evidence and discussion remain available here.

<!-- bkit-guide-form-alignment-20261125 -->
