# Build Skills Installed

## Technologies Identified

- TypeScript on Node.js (the `bkit` engine commands `counters.ts`, `runs.ts` and `prs.ts`).
- Vitest (unit tests, workflow invariant audits and the render snapshot).
- Markdown workflow authoring with fenced bash (`bkit-ship.md`).
- Repository tooling the tasks run: pnpm, `tsc`, Prettier, oxlint and Git / GitHub.

## Already Installed

`bash-scripting`, `bats-testing-patterns`, `node`, `typescript-advanced-types`, `vitest`, `test-driven-development`, `property-based-testing`, `systematic-debugging`, `verification-before-completion` (all under `.agents/skills/`).

## Newly Installed

None.

## Skills by Group

- Group 1: `.agents/skills/node/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

No skill was installed for the tooling gaps below. No task needs their technique (`.agents/skills.md` § Activation Rules, **Task match**): the tasks only run existing `pnpm` scripts, and no task changes dependencies, lint or format configuration, or calls `gh` directly. Install counts are as `npx skills find` printed them; repository stars were not checked, because no candidate was taken further.

<!-- prettier-ignore -->
| Gap | Best match | Reason skipped |
| --- | --- | --- |
| pnpm | `antfu/skills@pnpm` (24.2K installs) | No package or workspace change. |
| GitHub CLI | `cli/cli@gh` (3.8K installs) | Ship merges through `bkit prs merge`; no task writes a `gh` call by hand. |
| oxlint | `oxc-project/oxc@migrate-oxlint` (8.1K installs) | A migration skill; this feature migrates no linter. |
| Prettier | None suitable | The search returned setup and migration skills only. |
