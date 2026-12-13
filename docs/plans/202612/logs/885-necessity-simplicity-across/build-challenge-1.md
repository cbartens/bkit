Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A headless design run (`GRILL_ASK` = false, a `bkit-cloud.yml` dispatch) or an owner "stop" records each unanswered Grill question as its literal `Default if unanswered` text, `the design assumes A`; the option text lives in no artifact, so `design-grill-{RUN}.md`, its `decision-answer` row and the summary line `the design assumes the design assumes A` no longer say what was assumed for the owner
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-design.md:319` · **Goal:** in
  - **DONE WHEN:** Step 3 sub-step 5 records an unanswered question under `Assumed, not confirmed` as the option text its `Default if unanswered` names (`- Q2 Storage: keep one JSONL file per export`; the smaller-change `Q1` as `the issue as written`), never the default's own wording. Today the line reads "Unanswered at stop → `Assumed, not confirmed` (`Default if unanswered`)", and the step 2 format makes every other default `Default if unanswered: the design assumes A`. The grill file keeps only `- Q{n} {title}: {answer}` lines, not the lettered options, so a literal `A` cannot be resolved later. The engine already expects option text: `assumedGrillLines` (`.bkit/core/engine/commands/workflow/decisions.ts:398`) copies the answer into `chose`, and `choiceLine` (`.bkit/core/engine/commands/workflow/summary.ts:563`) renders it as `the design assumes {chose}`; `summary.test.ts` `renders a grill row as the design assumes` pins `chose` = `keep one JSONL file per export`. In a headless run every question takes this route, so the design and ship `Decisions Taken Without You` sections, the owner's only view of what an unattended run assumed, lose every answer. `decisions record --from-grill` refuses, with exit 2 naming the line, an assumed answer that is only an option letter or starts with `the design assumes`. The `.bkit/core/.bkit/workflows.md` Step 3 row ("with its `Default if unanswered`"), `.bkit/core/.bkit/cloud.md:35` (a dispatched `design` still "records each recommended answer as `Assumed, not confirmed`", so for the smaller-change `Q1` it names the scope cut, not the issue as written), the `bkit-design` store lines in `.bkit/instructions.md`, `bkit-design.none.txt` and every host copy match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `--from-grill refuses an assumed answer that only repeats the default's option letter` fails because `assumedGrillLines` accepts `- Q2 Storage: the design assumes A`, the command exits 0 and writes a `decision-answer` row with `chose` = `the design assumes A`.

<!-- bkit:task 1 end -->
