Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Establish the canonical question and its shared carriers — rule added under Basic Principles after End-state; same bullet in all six Rules blocks (before Improve/Scope, after End-state in generate and review-1); instructions.md entry; instructions, coverage and sources tests pass (.bkit/core/.agents/rules.md)
DONE — TASK 2: Carry smallest-fix and discovery evidence from intake into direct conversion — "Smallest fix" and "How it was found" added to all six forms, shape guide, templates.md, audit Step 3, converter new-plan and refresh; updated label arrays; templates-content.test.ts 139 passed (red-to-green on the discovery case)
DONE — TASK 3: Put the undecided smaller choice first in design and review unsupported parts — Q1 of first Grill turn (settled, skip, headless routes unchanged), necessity caveat in design-review-1 step 8 and verdict line; workflows.md and prompts.md aligned (.bkit/core/workflows/bkit-design.md)
DONE — TASK 4: Close the no-design planning gap and retain decisions through review — plan template first-entry shape, plan-generate Smallest alternative rule (design, earlier decision, or open question), plan-review-1 CRITICAL for an unrejected smaller alternative; prompts.md and instructions.md aligned
BLOCKED — TASK 5: Apply real-path classification and deliver synchronized contracts on all hosts — content and delivery done (LOW rule in both challengers, prompts.md aligned, instructions:sync clean, build and upgrade run, none-render baseline refreshed, hosts/trackers/core.integration/index.integration tests pass), but pnpm bkit:text:ceiling check fails (see open question) so agent-text-ceiling.test.ts and bkit:gate:changed fail
OPEN QUESTION — text ceiling: pnpm bkit:text:ceiling check fails after tightening my own new lines; prompts 79822 vs ceiling 79385 (over by 437 words), workflows 56704 vs 56663 (over by 41 words). Both folders sat exactly at the ceiling before my edits, so any added word overruns. The six-copy rule alone is about 230 words. I cut no other wording; the owner decides whether to raise the ceiling or trim elsewhere.
