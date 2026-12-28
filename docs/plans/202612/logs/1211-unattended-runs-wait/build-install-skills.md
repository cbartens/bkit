# Build Skills Installed

## Technologies Identified

TypeScript; Node.js; pnpm; Vitest; Bash; Git worktrees; GitHub Actions; YAML; Markdown; JSON Lines (JSONL).

## Already Installed

- bash-scripting
- bats-testing-patterns
- bkit-auto
- bkit-build
- bkit-debug
- bkit-design
- bkit-plan
- bkit-ship
- brainstorming
- dispatching-parallel-agents
- executing-plans
- find-skills
- finishing-a-development-branch
- mcp-builder
- perl-patterns
- property-based-testing
- receiving-code-review
- requesting-code-review
- setup
- setup-serena-mcp
- subagent-driven-development
- systematic-debugging
- test-driven-development
- typescript-advanced-types
- using-git-worktrees
- using-superpowers
- verification-before-completion
- vitest
- writing-plans
- writing-skills

## Newly Installed

None.

## Not Found

Installation is incomplete for the gaps below. The assignment's scope restriction is: “Do not add unrelated skills, host links, or lockfile changes.” The skills registry requires installer-generated lock entries and host links to accompany installed files. No candidate was accepted or installed under this restriction. Publisher identity and repository stars were not verified, so install counts alone are not a quality verdict.

<!-- prettier-ignore -->
| Technology | Shortlisted search candidate | Search result | Why skipped |
| --- | --- | --- | --- |
| Node.js | `mcollina/skills@nodejs-core` | 2.2K installs | Publisher identity and stars unverified; installation would require excluded ancillary changes. |
| pnpm | `antfu/skills@pnpm` | 24.1K installs | Publisher identity and stars unverified; installation would require excluded ancillary changes. |
| GitHub Actions | `github/awesome-copilot@create-github-action-workflow-specification` | 11.1K installs | Installation would require excluded ancillary changes; no acceptance recorded. |
| YAML | `vercel-labs/json-render@yaml` | 1.2K installs | General YAML suitability unverified; installation would require excluded ancillary changes. |
| Markdown | `github/awesome-copilot@update-markdown-file-index` | 9K installs | Index maintenance is narrower than the planned workflow authoring; installation would require excluded ancillary changes. |
| JSON Lines | `finom/vovk@jsonlines` | 15 installs | Below 1000 installs; publisher identity unverified. |

Each gap was searched with `npx skills find`: `nodejs`, `pnpm`, `github actions`, `yaml`, `markdown` and `jsonl`. These are shortlists from the returned results, not an exhaustive catalogue review. Other returned application, deployment, security-review and document-conversion skills did not match the assigned technology use.

The first search failed with `npm error code EPERM` and `npm error Your cache folder contains root-owned files, due to a bug in previous versions of npm which has since been addressed.` Retrying with `/private/tmp/bkit-1211-skills-npm-cache` succeeded. Subsequent searches used worktree-local `tmp/1211-skills-npm-cache` as directed. All six searches completed with exit 0. No skill-bundled scripts, installation commands, tests or commits ran.
