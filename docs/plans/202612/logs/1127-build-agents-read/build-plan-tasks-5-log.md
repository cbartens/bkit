Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 17: Restore unverified-personal-repo rule — Step 6 accepts only official publishers or >=1000 installs and >=100 stars, never a personal repo; instructions.md and five mirrors regenerated; pinned test passes; `pnpm bkit:text:ceiling check` still fails by words until the owner runs `pnpm bkit:text:ceiling update` (.bkit/core/prompts/bkit-build-install-skills.md)
DONE — TASK 18: Holistic remediation reads group-brief `Skills to read` only — raw `Skills by Group` read removed; pinned test passes; the older test in workflow-shape.test.ts still passes because line 87 names `Skills by Group` as the engine source. Decision row `1127-build-skills-read-by-path-via-brief` NOT updated: `bkit ledgers append` refuses decision rows from this step (needs --invocation and a decision writer); owner or the plan-update writer must refresh its description (.bkit/core/prompts/bkit-build-plan-gaps-remediate.md)
BLOCKED — TASK 20: Hand the Holistic fix agent the gap's group briefs instead of raw build-install-skills.md — Step 10 sub-step 9 Read line now supplies glob build-brief-*.md (if present); workflows.md note, mirrors, .bkit/version and bkit-build.none.txt snapshot regenerated; the pinned workflow-shape test passes (424/424); but `pnpm bkit:text:ceiling check` fails: workflows 58578 words, ceiling 58577, over by 1 (.bkit/core/workflows/bkit-build.md +1, the word "glob" in the owner-approved Q148 wording). Not trimmed and the ceiling not updated, per instructions; the owner must run `pnpm bkit:text:ceiling update`. `.bkit/instructions.md` needed no change (instructions:sync produced no diff). `bkit tests changed --fallback=bkit:gate:static` did not run: machine load 41.68 above the limit 30 for 1200 s
