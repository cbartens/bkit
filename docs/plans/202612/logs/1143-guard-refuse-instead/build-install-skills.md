# Build Skills Installed

## Technologies Identified

- TypeScript: extend the existing host-settings check.
- Vitest: test advisories with synthetic configuration files.
- OpenCode V1 / V2 JSON and JSONC configuration: read top-level permission rules.

The Cursor change records supplied measurements in Markdown; it requires no new host integration or fieldwork. Node.js and pnpm remain the existing execution and build tools.

## Already Installed

`using-git-worktrees`, `bkit-ship`, `bash-scripting`, `test-driven-development`, `systematic-debugging`, `bats-testing-patterns`, `bkit-design`, `vitest`, `property-based-testing`, `using-superpowers`, `dispatching-parallel-agents`, `typescript-advanced-types`, `setup`, `find-skills`, `executing-plans`, `finishing-a-development-branch`, `bkit-plan`, `bkit-build`, `bkit-auto`, `bkit-debug`, `brainstorming`, `setup-serena-mcp`, `perl-patterns`, `writing-plans`, `requesting-code-review`, `receiving-code-review`, `writing-skills`, `mcp-builder`, `verification-before-completion`, `subagent-driven-development`.

`typescript-advanced-types` and `vitest` match the language and test framework. Folder names were inspected without loading their contents.

## Newly Installed

None.

## Not Found

OpenCode: no accepted candidate matches this task's top-level permission-rule parsing. Retained search session `95072` exited `0`. Supporting repository evidence comes from `docs/plans/202612/logs/1287-opencode-subagents-override/build-install-skills.md` § Not Found in the `1287-opencode-subagents-override` worktree; it was assessed for applicability here, without repeating its searches.

<!-- prettier-ignore -->
| Candidate | Disposition |
| --- | --- |
| `buruviqis88/agent-skills-kit@opencode` | 5.7K reported installs; supporting evidence reports HTTP 404 for the repository. Publisher and repository quality remain unverified. |
| `amelnagdy/delegate-skills@opencode-delegate` | 8K reported installs and 2,929 repository stars in supporting evidence; delegation does not match this permission-rule parser change. |
| `hueyexe/opencode-ensemble@opencode-ensemble`, `nousresearch/hermes-agent@opencode`, `different-ai/openwork@opencode-primitives`, `different-ai/openwork@opencode-bridge`, `different-ai/openwork@opencode-mirror`, `igorwarzocha/opencode-workflows@create-opencode-plugin`, `code-yeongyu/oh-my-openagent@opencode-qa`, `carson2222/skills@opencode-memory`, `tangc/tangzhan-skills@tangzhan-skill-opencodeInsights` | Each reports fewer than 1,000 installs; no official OpenCode publisher was established. |
| Other returned results | Their listed capabilities concern other technologies or tasks; none establishes a match for OpenCode top-level permission-rule parsing. |

The initial `npx skills find opencode` exited `1` with this refusal:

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

Before the stop arrived, one retry used `npm_config_cache=/private/tmp/bkit-1143-skills-npm-cache` and completed as session `95072`. After clearance, only its completed output and the named supporting report were read. No further npm search, ownership change, elevation, skill installation or bundled script execution ran.
