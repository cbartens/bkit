# Build Skills Installed

## Technologies Identified

- TypeScript
- JavaScript
- Node.js
- Vitest
- Shell scripting
- OpenCode

## Already Installed

`bash-scripting`, `bats-testing-patterns`, `bkit-auto`, `bkit-build`, `bkit-debug`, `bkit-design`, `bkit-plan`, `bkit-ship`, `brainstorming`, `dispatching-parallel-agents`, `executing-plans`, `find-skills`, `finishing-a-development-branch`, `mcp-builder`, `perl-patterns`, `property-based-testing`, `receiving-code-review`, `requesting-code-review`, `setup`, `setup-serena-mcp`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `typescript-advanced-types`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `vitest`, `writing-plans`, `writing-skills`.

## Newly Installed

<!-- prettier-ignore -->
| Folder under `.agents/skills/` | Exact package and source | Verified quality |
| --- | --- | --- |
| `modern-javascript-patterns` | [`wshobson/agents@modern-javascript-patterns`](https://github.com/wshobson/agents/tree/1f81e6c0ec110edb0886e731aefe325604aac4a7/plugins/javascript-typescript/skills/modern-javascript-patterns) | 24.9K reported installs; 44,044 repository stars. The repository already supplies the installed `bats-testing-patterns` and `typescript-advanced-types` skills. |
| `node` | [`mcollina/skills@node`](https://github.com/mcollina/skills/tree/80b0da77af6efaed18e8741d9905cac5b95ead08/skills/node) | 6.8K reported installs; 2,004 repository stars. The official `nodejs/node` README identifies publisher `mcollina` as Matteo Collina. |

Both named project-local installs exited 0. Their folders and `SKILL.md` files exist; `skills-lock.json` has matching sources, commits and nonempty hashes. `npx skills list --agent codex --json` reports both as tracked project skills available to Codex. The installer used the shared `.agents/skills/` location without creating separate host links. It reordered lockfile keys; a parsed comparison verified every existing entry remains unchanged and only these two entries were added. Neither skill was adopted permanently.

Apply the `node` skill only within `.agents/skills.md` § Activation Rules. Its instructions to replace `tsx` with native type stripping, alter imports and use `node:test` or broader test runs do not override the project's existing compiler, runner or test limits. The discovery skill's global-install and separate approval suggestions likewise do not override the assigned project-local installation procedure. No bundled scripts ran.

## Not Found

OpenCode: no accepted skill matching permission rendering and submission classification was established in the returned search results. TypeScript, Vitest and shell scripting matched existing folders; the two installs cover JavaScript and Node.js.

<!-- prettier-ignore -->
| Technology | Candidate evidence and disposition |
| --- | --- |
| OpenCode | `buruviqis88/agent-skills-kit@opencode` has 5.7K reported installs, but the repository returned HTTP 404. `amelnagdy/delegate-skills@opencode-delegate` has 8K reported installs and 2,929 repository stars, but targets delegation rather than permission rendering. `hueyexe/opencode-ensemble`, `nousresearch/hermes-agent@opencode`, `different-ai/openwork@opencode-primitives`, `different-ai/openwork@opencode-bridge`, `different-ai/openwork@opencode-mirror`, `igorwarzocha/opencode-workflows@create-opencode-plugin`, `code-yeongyu/oh-my-openagent@opencode-qa`, `carson2222/skills@opencode-memory` and `tangc/tangzhan-skills@tangzhan-skill-opencodeInsights` each report fewer than 1,000 installs and no official OpenCode publisher was established. Other results do not match this task. |

The initial search failed verbatim:

```text
npm error code EPERM
npm error syscall open
npm error path /Users/christian/.npm/_cacache/tmp/***
npm error errno EPERM
npm error
npm error Your cache folder contains root-owned files, due to a bug in previous versions of npm which has since been addressed.
npm error
npm error To permanently fix this problem, please run:
npm error   sudo chown -R 501:20 "/Users/christian/.npm"
npm error Log files were not written due to an error writing to the directory: /Users/christian/.npm/_logs
npm error You can rerun the command with `--loglevel=verbose` to see the logs in your terminal
```

Retrying with `npm_config_cache="$PWD/tmp/1287-skills-npm-cache"` succeeded. No ownership changes ran. Web opens for candidate metadata returned `Internal Error ()`; the GitHub CLI supplied repository evidence. JavaScript alternatives targeting Jest or framework services were poorer matches than the selected language skill. `mcollina/skills@nodejs-core` targets Node.js internals, so `node` was the closer runtime match. No OpenCode command, implementation, test, protected-file edit or commit ran.
