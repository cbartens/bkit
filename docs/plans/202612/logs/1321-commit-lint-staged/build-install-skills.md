# Build Skills Installed

## Technologies Identified

Git commit hooks (Husky), lint-staged, Prettier, Oxlint, Vitest, TypeScript, Node.js.

## Already Installed

- `vitest`
- `node`
- `test-driven-development`
- `verification-before-completion`
- `typescript-advanced-types` (not mapped: the plan has no complex type work)

## Newly Installed

None. This run's allowed files do not include new skill installs.

## Skills by Group

- Group 1: `.agents/skills/vitest/SKILL.md`, `.agents/skills/node/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

No new skill is judged necessary: the plan changes one lint-staged config, adds tests and updates docs. Results of `npx skills find`:

- lint-staged: best match `lint-staged/lint-staged.sh@lint-staged` (17 installs; publisher taken from the GitHub organisation name, not checked further). Not installed.
- Husky: no acceptable candidate; the results seen have low install counts or unverified publishers.
- Prettier: no acceptable candidate; `patricio0312rev/skills@eslint-prettier-config` (1.1K installs) is a personal repo.
- Oxlint: `oxc-project/oxc@migrate-oxlint` (official publisher, 8.1K installs) covers migration to Oxlint, not this task. Skipped.
- Commit hook setup: `mattpocock/skills@setup-pre-commit` (619K installs) is a personal repo and a setup skill. Skipped.

Only the first 30 lines of each search result were read.
