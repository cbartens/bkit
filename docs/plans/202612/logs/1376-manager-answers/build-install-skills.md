# Build Skills Installed

## Technologies Identified

TypeScript, Node.js (including the `.mjs` word-ceiling script), Vitest, Git (merge-base comparison), pnpm scripts, JSON and JSON Lines records, and Markdown agent instructions.

## Already Installed

`.agents/skills/typescript-advanced-types/`, `.agents/skills/node/`, `.agents/skills/vitest/`, `.agents/skills/test-driven-development/`, `.agents/skills/verification-before-completion/`, `.agents/skills/systematic-debugging/`, `.agents/skills/using-git-worktrees/` (worktree isolation only, not merge-base comparison), `.agents/skills/writing-skills/` (skill authoring only).

## Newly Installed

None.

## Skills by Group

- Group 1: `.agents/skills/node/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`
- Group 2: `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

No candidate was installed for the gaps below. Searches: `npx skills find` for `git`, `pnpm`, `prompt engineering` and `jsonl`, reading the first 30 non-blank output lines of each. Repo star counts were not checked, because every candidate was skipped on fit or publisher.

- Git merge-base comparison: `github/awesome-copilot@git-commit` covers commit messages, which this build's agents do not need. `addyosmani/agent-skills@git-workflow-and-versioning` and `mattpocock/skills@git-guardrails-claude-code` are personal repos about workflow and guardrails.
- pnpm: `antfu/skills@pnpm` (24.2K installs) is a personal repo, and the plan only runs existing `pnpm` scripts.
- Markdown agent instructions: `wshobson/agents@prompt-engineering-patterns` (26.4K installs) covers model prompting patterns, not this repo's authoring rules (`.bkit/authoring.md`).
- JSON and JSON Lines records: no result met the install threshold and matched the need.
