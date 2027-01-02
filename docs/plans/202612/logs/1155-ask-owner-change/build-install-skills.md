# Build Skills Installed

## Technologies Identified

- TypeScript (`.bkit/core/engine/commands/workflow/*.ts`, `.bkit/core/engine/audits/workflows/*.ts`)
- Node.js / ESM & `tsx` (`node dist/cli.js`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`)
- Vitest (unit and integration tests: `plans.test.ts`, `decisions.test.ts`, `sensitive-files.test.ts`, `workflows.integration.test.ts`)
- pnpm (`pnpm build`, `pnpm instructions:sync`, `pnpm bkit:*`)
- Vale prose linting (`pnpm bkit:lint:prose` on edited workflow, prompt, and doc Markdown files)

## Already Installed

- `.agents/skills/typescript-advanced-types/`
- `.agents/skills/node/`
- `.agents/skills/vitest/`
- `.agents/skills/pnpm/`
- `.agents/skills/fix/` (Vale lint-fix skill)
- `.agents/skills/setup/` (Vale setup skill)
- `.agents/skills/test-driven-development/`
- `.agents/skills/verification-before-completion/`

## Newly Installed

None.

## Skills by Group

- Group 1: `.agents/skills/typescript-advanced-types/SKILL.md`, `.agents/skills/node/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/pnpm/SKILL.md`, `.agents/skills/fix/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

None.
