# Build Skills Installed

## Technologies Identified

- TypeScript implements the decision command and its output contract.
- Node.js runs the CLI and the subprocess integration fixture.
- Vitest runs the named unit and integration tests.
- Markdown carries the workflow instructions, catalog and generated CLI documentation.
- JSON Lines carries the existing decision and gate status rows.

## Already Installed

The TypeScript, Vitest, test-first, verification and workflow techniques are covered by `typescript-advanced-types`, `vitest`, `test-driven-development`, `verification-before-completion` and the managed bkit skills. The repository's authoring rules and existing tooling govern Markdown and JSON Lines.

The installed skill folders are `bash-scripting`, `bats-testing-patterns`, `bkit-auto`, `bkit-build`, `bkit-debug`, `bkit-design`, `bkit-plan`, `bkit-ship`, `brainstorming`, `dispatching-parallel-agents`, `executing-plans`, `find-skills`, `finishing-a-development-branch`, `perl-patterns`, `property-based-testing`, `receiving-code-review`, `requesting-code-review`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `typescript-advanced-types`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `vitest`, `writing-plans` and `writing-skills`.

## Newly Installed

None.

## Not Found

- The matching Node.js core skill remains uninstalled. `npx skills find nodejs` returned `mcollina/skills@nodejs-core` with 2.1K installs. The GitHub repository read returned 1,982 stars. Automatic approval rejected `npx skills add mcollina/skills@nodejs-core -y` because it downloads and executes a third-party installer and adds files beyond the dispatch's report-only edit scope. The installer did not run. The parent was informed, and installation requires resolution of that scope and approval block. [Candidate source](https://skills.sh/mcollina/skills/nodejs-core)
- `npx skills find markdown` returned product-specific Markdown skills, conversion tools, diagram tools and formatting tools. None matched this change's repository-specific workflow prose closely enough to add a skill. The existing authoring rules and Prettier cover the required edits.
- JSON Lines uses the existing repository schema and ledger commands. The plan adds command output fields and keeps the stored row schemas, so it requires no separate JSON Lines skill.

The first two discovery attempts failed with `ENOTFOUND registry.npmjs.org`. Their approved network retries succeeded. No skill installation or bundled skill script ran.
