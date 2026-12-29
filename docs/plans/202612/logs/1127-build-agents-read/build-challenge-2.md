Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A possible security weakness in how code-writing agents follow a skill's links: told privately
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/prompts/bkit-build-plan-tasks.md:97` · **Goal:** in · **Confidence:** possible · **Evidence:** told privately.
  - **DONE WHEN:** The owner picks how a linked skill read stays inside `.agents/skills/<skill>/`, and that form is in source, `.bkit/instructions.md` and all five host renders. Either `bkit context brief` lists, under each `Skills to read` path, the linked `.md` files whose resolved real path stays inside that skill folder and the writers open only listed paths, or the `build-skill-reads` clause refuses any link with a `..` segment, an absolute path or a target outside the skill folder. No agent can settle it: the first reshapes the owner's Q1 A read policy, and the second edits `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, a sensitive file whose plan approvals (Q99 A, Q140 B, Q147 B) cover other wording only.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build writers open linked skill files only inside the skill folder` fails on told privately

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** An installer that maps an orchestration skill such as `find-skills` or `finishing-a-development-branch` to a task group gets it into every writer's brief, so a code-writing agent is told to follow skill text that installs more third-party skills without Step 6's quality bar, or merges and pushes branches, because the engine drops only `bkit-*` names
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1212` · **Goal:** in · **Confidence:** possible · **Evidence:** `parseGroupSkills` (`.bkit/core/engine/commands/workflow/context.ts:1212`) and the `## Skills` given filter (`.bkit/core/engine/commands/workflow/summary.ts:1278`) reject only `bkit-*` folder names; the exclusion of "planning or orchestration skills" lives only in installer prose (`.bkit/core/prompts/bkit-build-install-skills.md:57`); `.agents/skills.md:75` says the workflow controls the isolation, integration and delegation skills, and `.agents/skills.md:76` and `:86` list `find-skills`, the skill-discovery utility that installs skills; all of them are installed permanent skills under `.agents/skills/`, so `fs.existsSync` passes; `docs/security.md:131` names prose as defence-in-depth only, and the Step 6 quality bar lives only in `bkit-build-install-skills.md`.
  - **DONE WHEN:** `parseGroupSkills` in `context.ts` and the given filter in `summary.ts` drop the planning, isolation, delegation and skill-discovery skills that `.agents/skills.md` § Activation Rules leaves to the workflow (`brainstorming`, `writing-plans`, `executing-plans`, `using-git-worktrees`, `finishing-a-development-branch`, `dispatching-parallel-agents`, `subagent-driven-development`, `using-superpowers`, `find-skills`) the same way they drop `bkit-*`, so no brief lists one, and the existing `context.test.ts` brief tests still pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `drops planning and orchestration skills from Skills by Group` fails on `brief` emitting `skills` with `.agents/skills/find-skills/SKILL.md` and `.agents/skills/finishing-a-development-branch/SKILL.md` and writing both under `### Skills to read` when the group line maps them and both files exist

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A possible security weakness in how `skills recommend` and `skills prune` handle `--artifact`: told privately
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/skills.ts:179` · **Goal:** in · **Confidence:** likely · **Evidence:** told privately. · **Prior:** C1-10
  - **DONE WHEN:** `skills recommend` and `skills prune` exit with a usage error, write nothing and uninstall nothing when `--artifact` resolves outside the repository top (`git rev-parse --show-toplevel`), checked before any removal; the Step 7 path `docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md` and the existing `skills.test.ts` artifact cases still write their report.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `refuses an --artifact that resolves outside the repository` fails on told privately

<!-- bkit:task 3 end -->

