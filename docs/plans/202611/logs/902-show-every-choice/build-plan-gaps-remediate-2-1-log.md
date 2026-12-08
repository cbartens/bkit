Verdict: FAIL
Strategy: STANDARD
Fixed: 5

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: stale bkit-debug.none.txt snapshot — re-recorded after the workflow edits (.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt)
DONE — Gap 2: LOOP_ROUTINE never cleared — cleared in Loop Question step 1 before it is set (.bkit/core/workflows/bkit-debug.md)
DONE — Gap 3: one record per choice, LOOP_ARTIFACT held before step 2 on both arms, --artifact omitted when empty via set -- / "$@" (.bkit/core/workflows/bkit-debug.md)
DONE — Gap 4: record wording now --question="Q1 — Fix|Soak" --chose="B) Try again" (.bkit/core/workflows/bkit-debug.md)
DONE — Gap 5: choiceLine adds the Q{q} — prefix when the question has none (.bkit/core/engine/commands/workflow/summary.ts)
DONE — Gap 6: record fence spells --point=debug.fix / debug.soak, so counter-prose-audit resolves real points (.bkit/core/workflows/bkit-debug.md)
BLOCKED — Planned test rewrite needed: owner-wait-rows.test.ts (4 tests: "records an ask-off Loop Question choice before it narrates", "records on the would-have-asked branch and never on a routine continue", "records the choice when the progress read fails", "finds the record line of every classified point") pins the literal `--point=debug.{LOOP_POINT}` and an unquoted `--artifact={LOOP_ARTIFACT}` on the record line, and a record line with reason `progress could not be read`. counter-prose-audit's "every point a workflow passes by --point= exists" reads `debug.{LOOP_POINT}` as `debug.` and exits 2, and the plan requires a quoted, omittable --artifact, so the two cannot both hold. The tests step must rewrite them to match `--point=debug.fix` / `debug.soak` and one record per choice.
