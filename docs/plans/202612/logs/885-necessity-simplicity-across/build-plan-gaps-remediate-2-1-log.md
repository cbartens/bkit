Verdict: FAIL
Strategy: STANDARD
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: Task 8 Grill smaller-change Q1 default — Q1 now ends "`Default if unanswered: the issue as written`, headless or at stop"; store line, workflows snapshot bkit-design.none.txt and mirrors match (.bkit/core/workflows/bkit-design.md, .bkit/instructions.md)
DONE — Gap 2: Task 9 plan-review exemption — line now exempts any plan with a source design outright ("unless a source design exists, an owner decision or that section already settles it"); store line and mirrors match (.bkit/core/prompts/bkit-plan-review-1.md)
BLOCKED — Gap 3 (found by the gate run, not in the verify log): task 10 store clause challenge-security-real-path had one carrier, so instructions.test.ts "every clause reaches the cut-off" failed. I merged it into challenge-low-no-real-path (both challenge prompts, carriers canonicalised by sync to bkit-build-challenge-*; the extra prompt-2 line is gone). instructions.test.ts now passes, but the planned test instructions-coverage.test.ts "bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause" fails: its regex needs a store section whose carriers line names bkit-build-challenge-2 literally, which sync never writes for a clause both challenge prompts carry. Required rewrite for the tests step: match carriers `bkit-build-challenge-*` (or the LOW clause) in that test. Planned test not edited.
BLOCKED — Group gate: not run to exit 0; the only failing local test is the planned test named in Gap 3. Ran instructions.test.ts, instructions-coverage.test.ts, question-option-format.test.ts, workflow-shape.test.ts, trackers.test.ts: 717 passed, 1 failed. Text ceiling check ok (prompts 79691, workflows 56702, unchanged). instructions check clean after sync; upgrade run once.
