Verdict: PASS
Strategy: STANDARD
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
DONE — Gap 1: question-option-format "every recommendation line names a letter" at bkit-build.md:214 — reworded to `A `forbids it` gap → hard blocker, `Recommended: none — {why}`; one file and rule; `Fix now` adds opt-out.` (same word count: 56709 workflows; mirrored local entry in .bkit/instructions.md:10491 changed to match) (.bkit/core/workflows/bkit-build.md, .bkit/instructions.md)
DONE — Headless check: sample pause under scratchpad (Accept/Fix now/Stop, Recommended: none — only the owner can confirm the opt-out) -> `decisions apply --by=headless --point=build.verify` printed hardBlockers: [1], applied: [], exit 4 (nothing left in repo)
DONE — Local checks: vitest question-option-format + instructions 193 passed; bkit-text-ceiling check ok (workflows 56709); instructions.ts clean. Mirrors: .claude/.opencode/.codex rendered copies of bkit-build.md still carry the old line 214 and are stale until the orchestrator runs upgrade
DONE — Gap 2: render baseline .bkit/core/engine/render/__snapshots__/bkit-build.none.txt:187 carried the old line 214 (first gate run failed trackers.test.ts on it) — updated to the new wording (.bkit/core/engine/render/__snapshots__/bkit-build.none.txt)
DONE — Holistic gate: exit 0 (/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1151-rules-say-workflow/build-plan-gaps-remediate-holistic-2-2-gate.log)
