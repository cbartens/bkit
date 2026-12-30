# Brief: group 1 — Check staged sources at commit time

Plan: Run the mirror check and the full lint before a local commit Implementation Plan

## Why and what

### Context

[#1321](https://github.com/cbartens/bkit/issues/1321): the commit hook checks formatting and little else, so hook-mirror drift and lint errors reach local `dev` unseen. The fix is in `.lintstagedrc.json`: lint staged engine files, and check hook sources without rewriting them.
The four added lines in `.husky/pre-push` on this branch are the owner's trial setting ([Q18 A](https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870)). This plan does not touch them.

### Narrative

The commit hook checks formatting and little else, so two kinds of breakage reach local `dev` unseen.

1. **The formatter changes a hook source after its mirrors were rendered.** `.husky/pre-commit` runs `pnpm bkit:gate:format` (`:16`) and no mirror render or `bkit check`. The rendered mirrors (`.claude/`, `.cursor/`, `.codex/`, `.agents/plugins/bkit/`) are listed in `.prettierignore`, so when the formatter rewraps a long line, only the source changes. The commit then leaves `bkit check` reporting drift.
2. **Commits on local `dev` meet no full lint.** Besides the format gate, `pre-commit` runs only a `dist` check for engine sources (`:23`) and a disk prune (`:29`). With work landing on local `dev` without a push, lint first runs much later.

The fix is in `.lintstagedrc.json`, the file that says what `bkit:gate:format` does with each staged file. Staged engine files are linted as well as formatted. Staged hook sources are only checked for formatting and never rewritten, so a commit can no longer change a source after its mirrors were made.

### Success Criteria

- A commit with a lint error in a staged engine file is refused, and the message names the file.
- A commit with a badly formatted hook source is refused, and the source stays as it was, so the author formats it and renders the mirrors again.
- A lint error in a file that is not staged does not block a commit.
- `.husky/pre-commit` and its shipped template are unchanged.

### Out of Scope

- A hook source committed without rendering its mirrors at all. `bkit check` at the start of the pre-push hook finds that.
- Linting at commit time in consumer repos. Each repo owns its copy of the lint-staged config.
- Rendered markdown sources (`.bkit/core/workflows/`, `.bkit/core/prompts/`). The failure was seen on hook sources only.

## Where it fits

- Group 1: Check staged sources at commit time — this group
  - TASK 1: Lint staged engine files and stop rewriting staged hook sources — open
  - TASK 2: Document the commit checks and close the ledger rows — open

### Skills to read

- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/node/SKILL.md`
  - `.agents/skills/node/rules/typescript.md`
  - `.agents/skills/node/rules/graceful-shutdown.md`
  - `.agents/skills/node/rules/error-handling.md`
  - `.agents/skills/node/rules/flaky-tests.md`
  - `.agents/skills/node/rules/stuck-processes-and-tests.md`
  - `.agents/skills/node/rules/profiling.md`
  - `.agents/skills/node/rules/performance.md`
  - `.agents/skills/node/rules/streams.md`
  - `.agents/skills/node/rules/caching.md`
  - `.agents/skills/node/rules/async-patterns.md`
  - `.agents/skills/node/rules/modules.md`
  - `.agents/skills/node/rules/testing.md`
  - `.agents/skills/node/rules/node-modules-exploration.md`
  - `.agents/skills/node/rules/logging.md`
  - `.agents/skills/node/rules/environment.md`
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Lint staged engine files and stop rewriting staged hook sources
  - **UPDATE:** `.lintstagedrc.json`: for `.bkit/core/engine/**/*.ts`, run `prettier --write --ignore-unknown`, then `pnpm bkit:lint:file`; for `.bkit/core/hooks/*.js`, run `prettier --check`; exclude both from the catch-all entry, which becomes `!(docs/{plans,audits}/**/*.md|.bkit/core/engine/**/*.ts|.bkit/core/hooks/*.js)`; the `docs/{plans,audits}` entry stays
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: record the new entries as `bkit-only` edits of `lintstagedrc.example.json`
  - **CREATE:** `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts`: run lint-staged with this repo's config in a scratch git repo
  - **READ:** `package.json`: the `bkit:lint:file` and `bkit:gate:format` scripts
  - **READ:** `.oxlintrc.json`: lint rules are enabled for `**/*.test.ts` only, so the lint-error fixtures are `*.test.ts` files
  - **READ:** `repoBinOnPath` in `.bkit/core/engine/install/template-copies.integration.test.ts`: how a test runs the repo's lint-staged in a scratch git repo
  - **READ:** `.bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts`: a test must not symlink `node_modules` into a scratch folder
  - **DONE WHEN:** the four tests pass; the refusal of a lint error names the file; each path under `.bkit/core/engine/`, `.bkit/core/hooks/`, `docs/plans/` and `docs/audits/` matches exactly one entry; the new test runs lint-staged only in a scratch git repo, never in this clone, with every `GIT_*` variable cleared and no `node_modules` symlink; `.husky/pre-commit`, its template and `.bkit/templates/lintstagedrc.example.json` are unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a staged engine file with a lint error` fails on the run exiting 0
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a badly formatted hook source and leaves it unchanged` fails on the source being rewritten
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `ignores a lint error in an unstaged file` fails on the config having no lint entry that names the staged files
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `lintstagedrc.example.json` fails on the listed bkit-only edits missing from `.lintstagedrc.json`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Document the commit checks and close the ledger rows
  - **UPDATE:** `docs/deployments.md`: the `Pre-commit:` line names the staged lint, and what to do when a hook source is refused: format it, run `pnpm tsx .bkit/core/engine/cli.ts upgrade`, then stage the source and its mirrors
  - **UPDATE:** `docs/testing.md`: add one row for the new integration test to § Key test files, and change no other line
  - **UPDATE:** `docs/failures.jsonl`: close `commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift` and `local-dev-commits-skip-full-lint` with `bkit ledgers append`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** both ledger rows are `CLOSED`, and the docs describe what the commit hook checks
  - **TEST FIRST:** n/a — docs

<!-- bkit:task 2 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Lint staged engine files at commit | `.lintstagedrc.json` | Read `.lintstagedrc.json` and `.husky/pre-commit`; `grep` of `package.json` for `bkit:lint:file`; built-in: a lint-staged entry takes a list of commands run in order | `bkit:lint:file` in `package.json`, and the catch-all lint-staged entry, which formats but does not lint | EXTEND | A new entry formats, then runs the existing script. |
| Refuse a badly formatted hook source without rewriting it | `.lintstagedrc.json` | Read `.lintstagedrc.json` and `.prettierignore`; built-in: `prettier --check` | The catch-all entry, which rewrites hook sources | EXTEND | A new entry runs `prettier --check`, and the catch-all excludes the path. |
| Pin the bkit-only difference from the shipped template | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | `grep -n lintstaged` in the test; read its edit operations | The `lintstagedrc.example.json` entry, with no edits today | EXTEND | A `bkit-only` `fill` edit records the new entries. |
| Prove the commit checks with this repo's config | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | `grep -rn "lint-staged"` over `.bkit/core/engine` test files; `ls` of `audits/repo/` | None runs this repo's `.lintstagedrc.json`. `template-copies.integration.test.ts` runs lint-staged with its own one-entry config, to check installed template copies | NEW | Reason (a): no test exercises this repo's config. Its way of running lint-staged from the repo's `.bin` is reused. |

## Deviations

Limits:
  
  - `.bkit/templates/lintstagedrc.example.json`, `.husky/pre-commit` and the pre-commit template do not change.
  - Each staged path must match exactly one entry, because lint-staged runs the entries at the same time. Check this for files under `docs/plans/` and `docs/audits/` too, which have their own entry today.
  - The new integration test runs lint-staged in a scratch Git repository, never in this clone, and clears the `GIT_*` variables that a hook passes on.
  - The commit hook then checks your own commits as well. If it refuses one, fix the file. Never go around the hook.
  - Overlap: #1399 adds rows to `docs/testing.md` and #1395 changes lines there. Change only the lines your tasks need.
  
  Allowed files: those in the issue's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.
  
  This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399): two in `machine-lock.integration.test.ts` and two direnv tests in `husky-pre-push.integration.test.ts`. If a group or holistic gate is red only through those four, start no repair round: commit, push, name the tests in a comment and stop. I repeat that gate on the owner's computer. That is one reason why you stop before the full test run.
  
  **Two tests that cannot pass on this machine:** if a gate over changed files reaches `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts`, its two direnv tests fail here with exit 127.

  **Never take Claude Code's `rm` stand-in off `PATH`,** for no test and in no helper agent. Put that sentence into the brief of every agent that runs tests.
