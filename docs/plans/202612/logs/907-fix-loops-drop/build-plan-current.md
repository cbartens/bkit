Verdict: CONCERNS
Affected: 1

<!-- verdict:end -->

# Plan Currency

## Affected Tasks

- **TASK 2: Remove fix-loop `Strategy` from workflows, specialist and utility prompts, `.bkit/core/.agents/context.md`, and `.bkit/instructions.md`, lower `scripts/gate/bkit-text-ceiling.json`, and update workflow, notation, and instruction tests**
  - **Class:** `Reword`
  - **Landed changes:**
    - `.bkit/core/workflows/bkit-debug.md:653-660` (Step 7 sub-steps 1–2, `status invocation` / `INVOCATION`, `SENSITIVE_APPROVED`) — `feat(1180): one decision order for all agents, Project Goals break ties` and `feat(1155-ask-owner-change): require owner approval before changing CI and sensitive project files`: Step 7 sub-step 1 now also issues `INVOCATION` via `status invocation`, and sub-step 2 `Context:` carries `Your invocation id: {INVOCATION}` and `Approved sensitive files: {SENSITIVE_APPROVED}`, so removing sub-step 1 and renumbering sub-steps 1–2 (plan § Architecture) would drop `INVOCATION`.
    - `.bkit/core/workflows/bkit-build.md:1018-1045` (Step 10 sub-steps 8–10, `build-plan-gaps-remediate-holistic`) and `.bkit/core/workflows/bkit-build.md:1237-1250` (Step 14 sub-steps 1–2, `INVOCATION`, `APPROVED_SENSITIVE`) — `fix(1216-holistic-fix-edits): count plan-only verify/holistic fixes as progress and fold verify task ticking into steps finish`, `feat(1180): one decision order for all agents, Project Goals break ties`, and `feat(1155-ask-owner-change): require owner approval before changing CI and sensitive project files`: holistic gaps-remediate shifted from sub-steps 9–11 to 8–10, and Step 14 sub-step 1 gained `status invocation` and `APPROVED_SENSITIVE` alongside `TEST_ATTEMPT`.
    - `.bkit/core/prompts/bkit-debug-failure-remediate.md:85` (`strategy's framing` sentence) and `.bkit/core/prompts/bkit-utility-compress-markdown.md:46` (`**Strategy:**` example label) — `feat(1239-auto-compact-window): configure Claude and host compaction window from package.json` and `feat(1155-ask-owner-change): require owner approval before changing CI and sensitive project files`: cited lines moved from `:84` to `:85` and `:47` to `:46`.
  - **What a re-run of the plan must resolve:** In `bkit-debug.md` Step 7, keep sub-step 1 as the `status invocation` (`INVOCATION`) step and preserve 1–3 numbering (dropping only its `status route` strategy read and `Hold strategy as STRATEGY.`) while keeping `INVOCATION` and `SENSITIVE_APPROVED` in sub-step 2 `Context:`; in `bkit-build.md`, target Step 10 sub-steps 8–10 (not 9–11) and keep `INVOCATION` and `APPROVED_SENSITIVE` alongside `TEST_ATTEMPT` in Step 14 sub-steps 1–2; and apply the prompt edits at `bkit-debug-failure-remediate.md:85` and `bkit-utility-compress-markdown.md:46`.
