Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 21: warn on unusable group mappings — parseGroupSkills collects warnings, context brief logs them naming build-install-skills.md and the group (.bkit/core/engine/commands/workflow/context.ts)
DONE — TASK 22: Holistic Read line supplies the highest-n build-brief-{group}-{n}.md of each gap group; workflows.md note, mirrors and .bkit/version regenerated (.bkit/core/workflows/bkit-build.md)
DONE — TASK 23: steps finish keeps pinned Newly Installed bullets from the committed build-install-skills.md (keepPinnedInstalls in skills.ts, called in steps.ts)
DONE — TASK 24: brief lists in-folder linked .md files under each skill path; build-skill-reads clause and three writer prompts narrowed to one listed linked file (context.ts, .bkit/instructions.md, prompts)
DONE — TASK 25: parseGroupSkills and summary.ts given filter share isGivableSkillPath, dropping the nine workflow-owned skills like bkit-* (context.ts, summary.ts)
NOTE: pnpm bkit:text:ceiling check fails — prompts 86731 words vs ceiling 86716 (+15, over by 15); workflows 58587 vs 58578 (over by 9); rules not reported over. Not trimmed, ceiling not updated.
NOTE: render snapshot step (vitest .bkit/core/engine/render -u) and bkit tests changed gate could not get the machine tests lock within the wait (queue behind other runs); tsc and prettier on changed files pass; context, summary, steps, skills and workflow-shape tests pass.
