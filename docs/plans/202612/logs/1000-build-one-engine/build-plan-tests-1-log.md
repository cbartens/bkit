Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
BLOCKED — TASK 1: `.bkit/core/engine/commands/workflow/loop-defs.test.ts` `loop-defs exports all five LOOPS entries and helpers with zero command-module imports` — Mandate forbids creating any file named by a task CREATE field; this test file is explicitly named there.
SOURCE — TASK 1: COMMANDS registry and CommandSpec convention checks from .bkit/core/engine/commands/conventions.test.ts:48
WROTE — TASK 1: `.bkit/core/engine/commands/conventions.test.ts` `registered commands include bkit loops next with workflow conventions`
SOURCE — TASK 1: LOOPS entries and helper outputs from .bkit/core/engine/commands/workflow/loops.ts:29
SOURCE — TASK 1: step row schema from .bkit/core/engine/ledgers/status.ts:277; frozen allowance fields from .bkit/core/engine/commands/workflow/counters.ts:890; plan path from .bkit/core/engine/commands/workflow/open-decision.ts:978
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/loop-defs.test.ts` `loop-defs exports all five LOOPS entries and helpers with zero command-module imports`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows`
SOURCE — TASK 2: gateRerunAtCounts pre-answer rows from .bkit/core/engine/commands/workflow/open-decision.ts:691; recovery shape from .bkit/core/engine/commands/workflow/status.ts:625
SOURCE — TASK 3: persisted decision fixtures and task blocks from .bkit/core/engine/commands/workflow/decisions.test.ts:5030; supersession timestamps and attempt comparison from .bkit/core/engine/commands/workflow/open-decision.ts:1293
SOURCE — TASK 4: workflow sections and condition syntax from .bkit/core/workflows/bkit-build.md:805; stepBody parser from .bkit/core/engine/audits/workflows/workflow-shape.test.ts:275
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/status.test.ts` `status resume suppresses gate rerun during verification recovery`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/status.test.ts` `status resume reruns the gate after a lone rerun answer before build-decision finish`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/step-table.test.ts` `resumePoint places holistic retry decisions at Step 9 Plan Gaps Remediate and runProgress keeps holistic fixes ungrouped after all groups`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `openDecision parses Holistic attempt from a holistic pause header for gateRerun resume`
PASSES — TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route recovers missing verification commits without an allowance or tick`: decisions.ts:1796 already returns recovery before allowances and task ticking for these persisted cases
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `openDecision preserves same-attempt holistic pauses and same-second headerless pauses`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 10 deletes sub-steps 8-11, HOLISTIC_ATTEMPT resume checks, GATE_VERDICT resume read-backs, and dead Gate rerun overrides`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `bkit-build routes verify, holistic, and tests via loops next with zero counters route calls while keeping ask points, exhausted-limit pauses, and attempt counters live`
