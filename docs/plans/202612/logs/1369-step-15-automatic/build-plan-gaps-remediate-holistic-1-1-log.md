Verdict: FAIL
Fixed: 9

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/typescript-advanced-types/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
SKILL — read: `.agents/skills/pnpm/SKILL.md`
DONE — Gap 1: status-holes.ts branchLines() nested If stack — replaced scalar ifIndent with indent stack and added real bkit-build.md Step 15 test (.bkit/core/engine/checks/status-holes.ts, .bkit/core/engine/checks/status-holes.test.ts)
DONE — Gap 2: test-proof.ts testsReplayVerb unproven folding — mirrored tests.ts lockBaselines() takeover propagation, block-null newestBlob locking, and honoured TEST EXCEPTION exclusion (.bkit/core/engine/commands/workflow/test-proof.ts, .bkit/core/engine/commands/workflow/test-proof.test.ts)
DONE — Gap 3: test-proof.ts appendBestEffortToolFailure() — switched to ledgers/journal.ts frictionRow() + appendFrictionRow() for schema-valid .bkit/friction.jsonl rows (.bkit/core/engine/commands/workflow/test-proof.ts, .bkit/core/engine/commands/workflow/test-proof.test.ts)
DONE — Gap 4: outcome.build.testProof dead counters & harvest table — added engine-only test-proof-apply row (registered in ENGINE_ROW_TYPES, owners, MARK_ROWS) written by test-proof.ts --apply and read by run-facts.ts buildBlock() for verdictOwnerRequired/reviewerErrors/hashDriftRefusals, and added Reviewer errors, Hash drift refusals, and Manager closures columns to scripts/harvest/bkit-harvest.mjs (.bkit/core/engine/commands/workflow/test-proof.ts, .bkit/core/engine/ledgers/status.ts, .bkit/core/engine/commands/workflow/status.ts, .bkit/core/engine/commands/workflow/time-split.ts, .bkit/core/engine/commands/workflow/run-facts.ts, .bkit/core/engine/commands/workflow/run-facts.test.ts, scripts/harvest/bkit-harvest.mjs)
DONE — Gap 5: counter-prose-audit.test.ts COUNTER_STEP_MAP — registered build-test-proof -> ["build-test-proof"] (.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts)
DONE — Gap 6: local-gate-audit.test.ts tests red|green site count — updated expected call-site count from 4 to 5 to cover Step 15 post-replay tests green (.bkit/core/engine/audits/workflows/local-gate-audit.test.ts)
DONE — Gap 7: step-table.ts & step-table.test.ts runProgress for shared Step 15 — prioritized step over number in runProgress lookup and passed step alongside number in workflow progress test (.bkit/core/engine/commands/workflow/step-table.ts, .bkit/core/engine/commands/workflow/step-table.test.ts)
DONE — Gap 8: steps.ts ROW_FIELDS — added "build/build-test-proof": ["attempt"] (.bkit/core/engine/commands/workflow/steps.ts)
DONE — Gap 9: steps.test.ts AGENT_STEPS — added "bkit-build-test-proof": ["build", "build-test-proof"] (.bkit/core/engine/commands/workflow/steps.test.ts)
BLOCKED — Gap 10: .bkit/core/engine/commands/analysis.test.ts:2193 vitest(no-conditional-in-test) — line 2193 (`const line = report.reportLines.find((l) => l.includes("Test proof:")) ?? "";`) is inside locked Task 9 planned test `aggregates and surfaces outcome.build.testProof counters in bkit stats output`; requires a planned-test takeover rewrite (remove `?? ""` conditional, e.g., `const line = report.reportLines.join("\n");` or assert `expect(line).toBeDefined()`) because code/remediation steps cannot edit locked planned test blocks (`steps finish` exit 11)
