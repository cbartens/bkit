# Build Skills Installed

## Technologies Identified

- Node.js ECMAScript modules, child processes and the native test runner.
- POSIX shell process and signal handling.
- Vitest repository audits.

## Already Installed

`bash-scripting`, `bats-testing-patterns`, `bkit-auto`, `bkit-build`, `bkit-debug`, `bkit-design`, `bkit-plan`, `bkit-ship`, `brainstorming`, `dispatching-parallel-agents`, `executing-plans`, `find-skills`, `finishing-a-development-branch`, `perl-patterns`, `property-based-testing`, `receiving-code-review`, `requesting-code-review`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `typescript-advanced-types`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `vitest`, `writing-plans` and `writing-skills`.

## Newly Installed

Installed `.agents/skills/node/` from `mcollina/skills@node`. The search reported 6.4K installs, and GitHub reported 1,981 repository stars. This skill covers Node modules, child lifecycle, graceful shutdown and native tests. The installer selected one skill. [Skill source](https://github.com/mcollina/skills/tree/c75d70dbfbe991d8cec42aeda0b64ff14fbb9ac7/skills/node)

Verified the folder, `SKILL.md` and the `skills-lock.json` entry with source `mcollina/skills`, commit `c75d70dbfbe991d8cec42aeda0b64ff14fbb9ac7` and a nonempty `computedHash`. Installation started at one-minute load 7.177.

The installed-list command reports `node` as project-scoped and tracked, with `Codex` in its agents list.

Reviewed the installed instructions as guidance. Its TypeScript tooling replacement, full-suite reruns, load profiling and extra diagnostic dependency suggestions require scope the current build does not grant. Apply only relevant Node guidance under the existing workflow, named runners, deadlines and disposable-process limits. The skill's demand to activate for every Node task does not override `.agents/skills.md` activation rules.

The catalog search and installed-list verification initially failed with sandbox DNS error `ENOTFOUND registry.npmjs.org`. Their approved network retries completed. No bundled skill scripts were executed.

## Not Found

None. Existing Bash and Vitest skills cover the other required technologies.
