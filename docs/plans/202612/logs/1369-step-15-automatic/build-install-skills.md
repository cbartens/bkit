# Build Skills Installed

## Technologies Identified

- TypeScript (`.bkit/core/engine/` CLI engine modules, compiler to `dist/`)
- Node.js ESM (`.ts` / `.mjs` scripts, `node:crypto`, `node:child_process`, `node:fs`, `node:os`, `node:path`)
- Vitest (unit, static, and integration test suites; snapshots)
- pnpm and npm CLI (`pnpm build`, `pnpm cli:sync`, `pnpm instructions:sync`, `pnpm bkit:lint:prose`, `pnpm bkit:graph:check`, `worktrees.ts` offline-preferred install, `npm pack --ignore-scripts`)
- Git and detached Git worktrees (`git worktree add --detach`, `git merge-base --is-ancestor`, `dropLandTree`)
- Vale prose linting (`pnpm bkit:lint:prose` on `.bkit/core/prompts/`, `.bkit/core/workflows/`, `.bkit/core/.bkit/`, and `docs/*.md`)
- JUnit XML parsing (`junit.ts` failure message and detail extraction)
- JSONL ledgers (`status.jsonl`, `.bkit/stats.jsonl`, `.bkit/friction.jsonl`)

## Already Installed

- `.agents/skills/node/`
- `.agents/skills/typescript-advanced-types/`
- `.agents/skills/vitest/`
- `.agents/skills/test-driven-development/`
- `.agents/skills/verification-before-completion/`
- `.agents/skills/systematic-debugging/`
- `.agents/skills/property-based-testing/`
- `.agents/skills/using-git-worktrees/`
- `.agents/skills/setup/` (Vale setup)

## Newly Installed

- `.agents/skills/pnpm/` — `antfu/skills@pnpm` ([https://skills.sh/antfu/skills/pnpm](https://skills.sh/antfu/skills/pnpm); 24.2K installs, 6,180 GitHub stars; note: Skills CLI security summary reported Gen Safe, Socket 0 alerts, Snyk Critical — review under `.agents/skills.md` § Activation Rules before use)
- `.agents/skills/fix/` — `vale-cli/agent-tools@fix` ([https://skills.sh/vale-cli/agent-tools/fix](https://skills.sh/vale-cli/agent-tools/fix); official `vale-cli` publisher)

## Skills by Group

- Group 1: `.agents/skills/node/SKILL.md`, `.agents/skills/typescript-advanced-types/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`, `.agents/skills/pnpm/SKILL.md`
- Group 2: `.agents/skills/node/SKILL.md`, `.agents/skills/typescript-advanced-types/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`, `.agents/skills/pnpm/SKILL.md`, `.agents/skills/fix/SKILL.md`

## Not Found

- **JUnit XML parsing:** `npx skills find junit` returned Java JUnit 4/5 framework skills (`github/awesome-copilot@java-junit`, `lambdatest/agent-skills@junit-5-skill`, etc.) rather than JUnit XML report parsing; `testland/qa@junit-xml-analysis` has only 13 installs (below the 1,000-install threshold).
- **JSONL:** `npx skills find jsonl` returned no qualifying JSON Lines schema or parsing skill (`finom/vovk@jsonlines` has 15 installs, below threshold; remaining hits were JSON-LD SEO or unrelated agent workflows).
- **Git (CLI internals):** Detached worktree management is already covered by `.agents/skills/using-git-worktrees/`; remaining `npx skills find git` candidates (`github/awesome-copilot@git-commit`, `addyosmani/agent-skills@git-workflow-and-versioning`, `wshobson/agents@git-advanced-workflows`) target commit/branching workflows rather than programmatic `git` subprocess plumbing.
