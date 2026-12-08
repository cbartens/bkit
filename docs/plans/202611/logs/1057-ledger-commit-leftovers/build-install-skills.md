# Build Skills Installed

## Technologies Identified

TypeScript, Node.js ECMAScript modules, Vitest, Git subprocess arguments, Bash, JSON Lines and Markdown.

## Already Installed

`bash-scripting`, `bats-testing-patterns`, `bkit-auto`, `bkit-build`, `bkit-debug`, `bkit-design`, `bkit-plan`, `bkit-ship`, `brainstorming`, `dispatching-parallel-agents`, `executing-plans`, `find-skills`, `finishing-a-development-branch`, `perl-patterns`, `property-based-testing`, `receiving-code-review`, `requesting-code-review`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `typescript-advanced-types`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `vitest`, `writing-plans` and `writing-skills`.

The existing TypeScript, Vitest, Bash and Git skills cover the corresponding techniques. The repository's ledger and authoring contracts cover JSON Lines and Markdown.

## Newly Installed

Installed `.agents/skills/node/` from `mcollina/skills@node`. Discovery reported 6.4K installs, and GitHub repository metadata reported 1,981 stars. The installer created the folder and the `skills-lock.json` entry with a nonempty hash at source commit `c75d70dbfbe991d8cec42aeda0b64ff14fbb9ac7`. [Skill source](https://github.com/mcollina/skills/tree/c75d70dbfbe991d8cec42aeda0b64ff14fbb9ac7/skills/node)

The skill covers Node.js modules, error handling, filesystem work and tests. Its type-stripping recommendation would change the established compiler and `tsx` setup. Apply the repository's existing toolchain under `.agents/skills.md` § Activation Rules. Its Node test-runner examples also yield to the declared Vitest scripts.

The discovery commands initially failed with `ENOTFOUND registry.npmjs.org` inside the sandbox and succeeded with approved network access. The initially selected `mcollina/skills@nodejs-core` proved focused on Node.js internals after content review. The installer removed it before installing the general `node` skill. Its folder and lock entry are absent.

## Not Found

None.
