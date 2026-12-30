# Build Skills Installed

## Technologies Identified

TypeScript, Node.js (file system, symbolic links, child processes), Git, GitHub CLI, GitHub, Linear and Jira issue state queries, Vitest, pnpm and Markdown docs.

## Already Installed

`bash-scripting`, `bats-testing-patterns`, `bkit-auto`, `bkit-build`, `bkit-debug`, `bkit-design`, `bkit-plan`, `bkit-ship`, `brainstorming`, `dispatching-parallel-agents`, `executing-plans`, `find-skills`, `finishing-a-development-branch`, `hook-development`, `manage`, `mcp-builder`, `node`, `perl-patterns`, `property-based-testing`, `receiving-code-review`, `requesting-code-review`, `setup`, `setup-serena-mcp`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `typescript-advanced-types`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `vitest`, `writing-plans`, `writing-skills`

## Newly Installed

None.

## Skills by Group

- Group 1: `.agents/skills/node/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

- GitHub CLI: `github/awesome-copilot@gh-cli` met the acceptance rule, but `npx skills add github/awesome-copilot@gh-cli -y` exited 1 with `[SKILLS_NO_MATCHING_SKILLS] No matching skills found for: gh-cli`. Nothing was installed. `github/awesome-copilot@github-issues` was skipped: the plan only reads one issue's state through the existing tracker adapter.
- Git: `github/awesome-copilot@git-commit` skipped (the plan fixes the commit message format). `addyosmani/agent-skills@git-workflow-and-versioning` skipped (personal repo). `using-git-worktrees` is already installed and is orchestration.
- Linear: `openai/skills@linear` and `linear/linear-release@linear-release-setup` skipped (ticket or release work, not an issue state query in engine code). `schpet/linear-cli@linear-cli` skipped (personal repo).
- Jira: `atlassian/atlassian-mcp-server@triage-issue` skipped (triage, not an issue state query). `buruviqis88/agent-skills-kit@jira` skipped (unverified personal repo). `affaan-m/ecc@jira-integration` skipped (personal repo).
- pnpm: `antfu/skills@pnpm` skipped (personal repo; the plan only runs existing package scripts).
