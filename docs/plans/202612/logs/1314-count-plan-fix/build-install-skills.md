# Build Skills Installed

## Technologies Identified

- TypeScript: existing `typescript-advanced-types`.
- Node.js filesystem and path APIs: no new matching skill retained.
- Vitest: existing `vitest`.
- Git fixtures and checkout boundaries: existing `using-git-worktrees`.

## Already Installed

using-git-worktrees, bkit-ship, bash-scripting, test-driven-development, systematic-debugging, bats-testing-patterns, bkit-design, vitest, property-based-testing, using-superpowers, dispatching-parallel-agents, typescript-advanced-types, setup, find-skills, executing-plans, finishing-a-development-branch, bkit-plan, bkit-build, bkit-auto, bkit-debug, brainstorming, setup-serena-mcp, perl-patterns, writing-plans, requesting-code-review, receiving-code-review, writing-skills, mcp-builder, verification-before-completion, subagent-driven-development.

## Newly Installed

None retained. `mcollina/skills@nodejs-core` was initially installed, but it targets contributions to Node.js itself and does not match this task. The parent agent reports setting the skill and generated lockfile aside under `tmp/1314-unused-skill` and verifying that the original `skills-lock.json` was restored. No bundled script was executed.

The first discovery attempt failed: `npm error code EPERM`, `npm error syscall open`, `npm error errno EPERM`. npm reported: `Your cache folder contains root-owned files, due to a bug in previous versions of npm which has since been addressed.` The retry using `/private/tmp/bkit-1314-skills-cache` exited 0.

Installer assessment, verbatim: `nodejs-core · Snyk · WARN · MEDIUM`, `Risk: MEDIUM · 2 issues`. This installation step did not activate the installed guidance.

## Not Found

Node.js filesystem and path APIs: `mcollina/skills@nodejs-core` was rejected after installation because it targets Node.js core contributions. No replacement was installed during this correction.
