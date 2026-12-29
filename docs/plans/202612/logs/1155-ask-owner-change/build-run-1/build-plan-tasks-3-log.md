Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 7: Shorten the Sensitive files rule, the block steps and the debug question — rule reworded word for word in .bkit/instructions.md, .bkit/core/.agents/rules.md and the eight prompts via pnpm instructions:sync (old wording moved to retired; check reports no drift); four Process steps trimmed; bkit-debug.md Step 6 sub-step 4 reuses Loop Question steps 3-6; instructions/sensitive-files/owner-wait-rows tests pass; ceiling check prompts 85136 (was 85244, ceiling 84113) and workflows 56593 (was 56657, ceiling 56337), so agent-text-ceiling.test.ts stays red until the owner raises the ceiling (.bkit/core/prompts, .bkit/core/workflows/bkit-debug.md, .bkit/instructions.md)
BLOCKED — bkit:generate: [graph] graphify 0.9.127 is installed; the register is built with 0.9.111.
DONE — TASK 7: Shorten the Sensitive files rule, the block steps and the debug question — follow-up: restored the letter-reply sentence in bkit-debug.md Step 6 sub-step 4 (question-option-format.test.ts requires it), fixed the template-path-refs.test.ts allowance to the new rule wording, re-rendered with bkit upgrade and render snapshots; ceiling check now prompts 85136 / workflows 56607 (ceilings 84113 / 56337); lint, format and typecheck pass; remaining gate reds are agent-text-ceiling (owner raise) and two pre-existing templates-content.test.ts issue-form tests (failures.jsonl key change-form-test-reads-removed-bkit-change-yml) (.bkit/core/workflows/bkit-debug.md, .bkit/core/engine/audits/templates/template-path-refs.test.ts)
