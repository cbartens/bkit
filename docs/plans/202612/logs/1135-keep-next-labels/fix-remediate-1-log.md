# Fix remediate round 1 (1135-keep-next-labels)

## Files changed

- `.bkit/core/workflows/bkit-{build,debug,design,plan,ship}.md`: every `{LABEL_FLAGS}` definition now reads `--label='<name>'` (`'`→`'\''`) per `LABELS` entry (the "one" is dropped to keep the word count). Phase-start hold line: "Null → hold `--label` snapshot as `LABELS`." Dropped "current" in most definitions, "and" in two hold lines, "whole" in two tracker sentences, to stay at the ceiling.
- `.bkit/core/workflows/bkit-auto.md`: Linear and Jira tracker lines add ", except the failure fallback" to the non-empty assertion; "rejects the whole call" and "replaces the whole set" lose "whole".
- `.bkit/instructions.md`: quoting in clauses `workflow-close-labels-reread`, `workflow-label-flags` and the three inline clauses (close, CI trigger, merge); existing clause `workflow-phase-start-labels-null` text updated (old text moved to retired); tracker Linear/Jira clauses gain `{{exempt?}}` slot after "non-empty before tool calls" and lose "whole" in the same two sentences.
- `.bkit/core/engine/render/__snapshots__/bkit-{build,debug,design,plan,ship}.none.txt`: updated with `vitest -u`; diff holds only the LABEL_FLAGS lines.
- Mirrors (`.agents`, `.claude`, `.cursor`, `.opencode`, `.bkit/version`) rendered by `cli.ts upgrade`.

## Ceiling

Workflows: 56663 before, 56663 after (`bkit:text:ceiling check` ok; ceiling file untouched). The quoting plus new wording first reached 56683 (+20) and was trimmed back inside changed lines and the two tracker sentences.

## Instructions check

First check (after clause edits) showed only the expected auto/tracker near-copy and new-shared-sentence findings. The first sync attempt reverted my auto carrier change (clause is `required` for all workflows), so I used a `{{exempt?}}` slot instead. After syncing, `instructions.ts` check reports nothing. One test finding (`workflow-phase-start-labels-null` underused) came from adding a duplicate clause; fixed by editing the existing clause.

## Tests

- `workflow-shape.test.ts`, `instructions.test.ts`, `auto-route-marker.integration.test.ts`: 3 files passed, 535 of 535 tests.
- `render/trackers.test.ts`: 5 snapshot mismatches, updated; then 109 of 109 passed.
- `cli.ts check`: ran with no drift errors (advisories only).
