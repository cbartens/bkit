# Run the mirror check and the full lint before a local commit Implementation Plan

## Context

[#1321](https://github.com/cbartens/bkit/issues/1321): the commit hook checks formatting and little else, so hook-mirror drift and lint errors reach local `dev` unseen. The fix is a check that runs before `lint-staged`: `scripts/gate/bkit-check-staged.mjs` lints the staged engine files and checks the staged hook sources in a private copy, without rewriting them ([Q49 A](https://github.com/cbartens/bkit/issues/1321#issuecomment-8208494294)).
This plan does not change `.husky/pre-push`.

## Narrative

The commit hook checks formatting and little else, so two kinds of breakage reach local `dev` unseen.

1. **The formatter changes a hook source after its mirrors were rendered.** `.husky/pre-commit` runs `pnpm bkit:gate:format` (`:16`) and no mirror render or `bkit check`. The rendered mirrors (`.claude/`, `.cursor/`, `.codex/`, `.agents/plugins/bkit/`) are listed in `.prettierignore`, so when the formatter rewraps a long line, only the source changes. The commit then leaves `bkit check` reporting drift.
2. **Commits on local `dev` meet no full lint.** Besides the format gate, `pre-commit` runs only a `dist` check for engine sources (`:23`) and a disk prune (`:29`). With work landing on local `dev` without a push, lint first runs much later.

The fix is in `bkit:gate:format`, which now runs two steps. First, `scripts/gate/bkit-check-staged.mjs` makes a private copy of the staged files under `tmp/`. There it lints the staged engine files and checks the formatting of the staged hook sources, so a refused commit changes nothing in the checkout, and another agent's unstaged file does not decide the result. Then `lint-staged` formats the staged files, as before. `.lintstagedrc.json` leaves the hook sources out, so a commit can no longer change a source after its mirrors were made.

## Success Criteria

- A commit with a lint error in a staged engine file is refused, and the message names the file.
- A commit with a badly formatted hook source is refused, and the source stays as it was, so the author formats it and renders the mirrors again.
- A lint error in a file that is not staged does not block a commit.
- `.husky/pre-commit` and its shipped template are unchanged.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Another agent has an unfinished engine file in the same checkout | It is not staged, so it does not block the commit |
| A staged file could match two entries | Each staged file matches exactly one entry, because lint-staged runs the entries at the same time |
| Another agent saves a file while the check refuses the commit | The edit stays on disk and unstaged |
| The commit only deletes engine files | Nothing to lint; the commit goes on |
| A test file under `.bkit/core/engine/` is staged | Formatted and linted like any other engine file |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A lint error in a staged engine file refuses the commit | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 1 |
| A badly formatted hook source is refused and left unchanged | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 1 |
| An unstaged lint error does not block the commit | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 1 |
| `.lintstagedrc.json` equals the template plus the listed bkit-only edits | unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | 1 |
| refuses a staged engine file with a lint error | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 3 |
| refuses a badly formatted hook source and leaves it unchanged | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 3 |
| ignores a lint error in an unstaged file | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 3 |
| keeps an edit made to another tracked file while it refuses a commit | Integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 4 |
| refuses a badly formatted host hook driver and leaves it unchanged | Integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 5 |
| passes a clean staged test while an unstaged engine file makes its import async | Integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 6 |
| checks only the content of a commit that names its files | Integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 4 |
| Take over lintstagedrc.example.json from TASK 1 | Unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | 8 |
| refuses a bad engine file and a bad hook source in a commit made with literal pathspecs | Integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 9 |

## Breaking Changes & Naming Review

None. The shipped `lintstagedrc.example.json` and `.husky/pre-commit` templates do not change.

**Sensitive-file changes:**

- `.lintstagedrc.json`: add the entry `.bkit/core/engine/**/*.ts`, which runs `prettier --write --ignore-unknown` and then `pnpm bkit:lint:file`; add the entry `.bkit/core/hooks/*.js`, which runs `prettier --check`; change the catch-all entry to `!(docs/{plans,audits}/**/*.md|.bkit/core/engine/**/*.ts|.bkit/core/hooks/*.js)`, with its command unchanged; keep the `docs/{plans,audits}/**/*.md` entry as it is
- `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: replace the empty `edits` list of `lintstagedrc.example.json` with `bkit-only` edits that record exactly those differences from the shipped template; no other entry or assertion changes

### Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Open Questions & Assumptions

- **Q31 — Accept the plan and its protected files ([asked on #1321](https://github.com/cbartens/bkit/issues/1321), 30 December 2026):** the plan edits `.lintstagedrc.json` and `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`, and both change what a check does. Not confirmed yet: the issue records an approval of the first on 27 December, but no decision record of it exists. → The owner answers in the manager's chat.
  - A) Accept the plan and both protected edits. If the plan goes beyond the question, the manager asks again.
  - B) Do not build this now.
  - Recommended: A) Accept — step 4, goal `Checks over instructions`: the check runs when the fault is made.
  - Default if unanswered: the plan waits at the plan review, and nothing is built before the answer is on the branch.
- **Assumption [check this first]:** "a lint error" means an error under the repo's lint rules as they are. `.oxlintrc.json` turns `correctness` off and enables rules only for `**/*.test.ts`, so a floating promise or `debugger` in a non-test engine file passes `pnpm bkit:lint:file`, as it passes `pnpm lint`. → If the owner expects rules on non-test engine files, this plan does not add them, and the lint fixtures of TASK 1 must be `*.test.ts` files.
- **Decided (owner, 2026-12-27): check staged files only.** Several agents share one checkout, and a full lint would let one agent's unfinished file block everyone's commits.
- **Speed did not decide it.** Measured on 2026-12-27: two files lint in 0.9 s, and the full lint takes 1.5 s.
- **Accepted limit:** an error that a commit causes in a file outside the commit is still found later, at the push.

### Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

## Alternative Approaches & Recommendations

- **Smallest approach (taken):** one script, run before `lint-staged`, that lints staged engine files and checks, but never rewrites, staged hook sources in a private copy of the staged files. It leaves out a mirror render and a full lint at commit time. It gives up catching an error in a file outside the commit, or a hook source committed without rendering its mirrors, before the push. Decided at step 4, goal `Checks over instructions`, and by the owner's answer below (step 7).
  - **Owner decision, 27 December 2026:** check staged files only. Several agents share one checkout, so a full lint would let one agent's unfinished file block everyone's commits. Speed did not decide it: two files lint in 0.9 s and the full lint takes 1.5 s.
  - **Changed from the earlier "smallest fix":** the commit hook does not render the mirrors again. It refuses a badly formatted hook source instead of rewriting it, so the source can no longer change after its mirrors were made. A hook source committed without rendering its mirrors is still found by `bkit check` before a push.
  - **How it was found:** Seen on real commits; raised by the 202612 failures audit.
- **Full lint at commit (rejected):** the owner chose staged files only, because of the shared checkout.
- **Render the mirrors in the commit hook (rejected):** refusing the badly formatted source removes the cause, and `.husky/pre-commit` stays unchanged.

## Out of Scope

- A hook source committed without rendering its mirrors at all. `bkit check` at the start of the pre-push hook finds that.
- Linting at commit time in consumer repos. Each repo owns its copy of the lint-staged config.
- Rendered markdown sources (`.bkit/core/workflows/`, `.bkit/core/prompts/`). The failure was seen on hook sources only.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md` § File placement | covered | None. Root configs and git hooks keep the tool's native name, and no file moves. |
| Technology | `docs/technology.md` | yes | `docs/technology.md` § Stack | covered | None. Husky, lint-staged, Prettier and Oxlint are already in the stack. |
| Security | `docs/security.md` | no — no new input, secret, permission or Actions change; protected files follow `.agents/rules.md` § Sensitive files | `docs/security.md` § Trust boundaries | none | None. |
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Where tests live, § Key test files | covered | The new test has no row in § Key test files; TASK 2 adds it. |
| Deployments | `docs/deployments.md` | yes | `docs/deployments.md` § Pre-push checklist (the `Pre-commit:` line), § `dist/` commit policy | partial | The line names formatting only; TASK 2 updates it. |
| Setup | `docs/setup.md` | no — no prerequisite or local setup step changes | `docs/setup.md` § First-time setup | none | None. |
| Data schema | `docs/data-schema.md` | no — no database | none | none | None. |
| Design | `docs/design.md` | no — no UI | none | none | None. |
| Observability | `docs/observability.md` | no — no logging change | none | none | None. |
| Noise | `docs/noise.md` | no — no signal is downgraded | none | none | None. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Lint staged engine files at commit | `.lintstagedrc.json` | Read `.lintstagedrc.json` and `.husky/pre-commit`; `grep` of `package.json` for `bkit:lint:file`; built-in: a lint-staged entry takes a list of commands run in order | `bkit:lint:file` in `package.json`, and the catch-all lint-staged entry, which formats but does not lint | EXTEND | A new entry formats, then runs the existing script. |
| Refuse a badly formatted hook source without rewriting it | `.lintstagedrc.json` | Read `.lintstagedrc.json` and `.prettierignore`; built-in: `prettier --check` | The catch-all entry, which rewrites hook sources | EXTEND | A new entry runs `prettier --check`, and the catch-all excludes the path. |
| Pin the bkit-only difference from the shipped template | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | `grep -n lintstaged` in the test; read its edit operations | The `lintstagedrc.example.json` entry, with no edits today | EXTEND | A `bkit-only` `fill` edit records the new entries. |
| Check staged files without touching the checkout | `scripts/gate/bkit-check-staged.mjs` | Read `scripts/gate/bkit-check-dist.mjs`; tried lint-staged's `--no-stash` and `--no-revert`; built-in: `git checkout-index --prefix` | `bkit-check-dist.mjs` exports staged engine files and compiles them, but does not lint | NEW | Reason (a): its job is the `dist/` comparison, and lint-staged always works in the checkout. Its way of exporting staged files is reused. |
| Prove the commit checks with this repo's config | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | `grep -rn "lint-staged"` over `.bkit/core/engine` test files; `ls` of `audits/repo/` | None runs this repo's `.lintstagedrc.json`. `template-copies.integration.test.ts` runs lint-staged with its own one-entry config, to check installed template copies | NEW | Reason (a): no test exercises this repo's config. Its way of running lint-staged from the repo's `.bin` is reused. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Check staged sources at commit time

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Lint staged engine files and stop rewriting staged hook sources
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

- [x] **TASK 2:** Document the commit checks and close the ledger rows
  - **UPDATE:** `docs/deployments.md`: the `Pre-commit:` line names the staged lint, and what to do when a hook source is refused: format it, run `pnpm tsx .bkit/core/engine/cli.ts upgrade`, then stage the source and its mirrors
  - **UPDATE:** `docs/testing.md`: add one row for the new integration test to § Key test files, and change no other line
  - **UPDATE:** `docs/failures.jsonl`: close `commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift` and `local-dev-commits-skip-full-lint` with `bkit ledgers append`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** both ledger rows are `CLOSED`, and the docs describe what the commit hook checks
  - **TEST FIRST:** n/a — docs

<!-- bkit:task 2 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Scale the new test's time limits

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Scale the time limits of the three lint-staged tests with `localLimit`
  - **UPDATE:** `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts`: change `{ timeout: 120_000 }` to `{ timeout: localLimit(120_000) }` in the three `it(...)` calls, and import `localLimit` from `../../../../../vitest.timeout-budget`; the names, bodies and assertions of the tests stay, and so does the `timeout: 90_000` of the `spawnSync` call, which the rule does not name
  - **UPDATE:** `docs/failures.jsonl`: close `lint-staged-test-sets-bare-test-limits` with `bkit ledgers append`
  - **READ:** `.bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts`: the rule `no test file sets a bare numeric test or hook limit`; it does not change
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the three tests pass; `no test file sets a bare numeric test or hook limit` passes; the only changes to the test file are the three limits and the import; the ledger row is `CLOSED`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a staged engine file with a lint error` fails on the repo's rule against bare time limits, not on its own assertions — TASK 1's test, taken over because this task changes its limit
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a badly formatted hook source and leaves it unchanged` fails on the repo's rule against bare time limits, not on its own assertions — TASK 1's test, taken over because this task changes its limit
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `ignores a lint error in an unstaged file` fails on the repo's rule against bare time limits, not on its own assertions — TASK 1's test, taken over because this task changes its limit

<!-- bkit:task 3 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** One agent's commit is refused for a lint error, and lint-staged's revert wipes an edit that another agent wrote to a tracked file in the same checkout during the run
      **Severity:** HIGH · **Class:** architectural · **Fixable:** true · **Location:** `.lintstagedrc.json:6` · **Round:** 1
  - **CREATE:** `scripts/gate/bkit-check-staged.mjs`: the check on a private copy of the staged files
  - **UPDATE:** `package.json`: `bkit:gate:format` runs `node scripts/gate/bkit-check-staged.mjs` first, then `lint-staged` as today
  - **UPDATE:** `.lintstagedrc.json`: the engine entry and the hook source entry go away; the catch-all formats engine files again and leaves the hook sources out
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: the `bkit-only` edits record the new differences
  - **UPDATE:** `docs/deployments.md`: the `Pre-commit:` line describes the check on the private copy; also the row of the script wherever `scripts/gate/bkit-check-dist.mjs` is listed
  - **READ:** `scripts/gate/bkit-check-dist.mjs`: how it exports staged files with `git checkout-index` and links `node_modules`; reuse that way, and leave the file unchanged
  - **DONE WHEN:** the owner's "Q49 A" is built, with only the protected edits approved in `docs/plans/202612/logs/1321-commit-lint-staged/build-decision-1-3.md` Q1: a refused commit leaves an edit that another agent saves during the check on disk and unstaged; the author's own unstaged edits stay, in a partly staged file too; the staged content is unchanged after a refusal; `git commit -- {path}` checks the content of that commit, not another agent's staged files; a commit that only deletes files goes on; the temporary folder is gone after a pass and after a refusal
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `keeps an edit made to another tracked file while it refuses a commit` fails on the edit missing after the refusal, where the scratch lint changes a tracked, unstaged file and then exits 1
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `checks only the content of a commit that names its files` fails on a commit of one clean file being refused, or a bad one passing, because the check reads the shared index
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a staged engine file with a lint error` fails on running `lint-staged` alone, once the lint has moved to the script; it now runs what `bkit:gate:format` runs, with every assertion kept
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a badly formatted hook source and leaves it unchanged` fails on running `lint-staged` alone, once the format check has moved to the script, with every assertion kept
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `ignores a lint error in an unstaged file` fails on the script not being run, with every assertion kept

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** An agent commits a long line in an OpenCode or Antigravity hook driver after rendering, the commit hook rewraps the source, and the committed mirror no longer matches it
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.lintstagedrc.json:7` · **Round:** 1
  - **DONE WHEN:** staged `.bkit/core/.opencode/plugin/*.js` and `.bkit/core/.agents/plugins/bkit/hooks/*.cjs` files are checked with `prettier --check` by the script of TASK 4 and never rewritten; the catch-all leaves both paths out; the `bkit-only` edits in `dogfood-templates.test.ts` record the change; the `Pre-commit:` line of `docs/deployments.md` names both paths. The owner's "Q49 A" covers both paths (`docs/plans/202612/logs/1321-commit-lint-staged/build-decision-1-3.md` Q2)
  - **DEPENDS ON:** 4
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a badly formatted host hook driver and leaves it unchanged` fails on the catch-all entry rewriting the staged `.bkit/core/.opencode/plugin/` and `.bkit/core/.agents/plugins/bkit/hooks/` files and the run exiting 0

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** Another agent makes an engine function async in an unstaged file, and a commit of a clean test that calls it is refused
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** true · **Location:** `.lintstagedrc.json:6` · **Round:** 1
  - **DONE WHEN:** an unstaged change to an imported engine file no longer decides whether a staged file passes, because the script of TASK 4 lints the private copy (owner, "Q49 A"). The first `Edge Cases` row of this plan stays as it is
  - **DEPENDS ON:** 4
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `passes a clean staged test while an unstaged engine file makes its import async` fails on the run exiting 1 with `no-floating-promises`

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** A refused commit silently deletes an edit that another agent saved in the same checkout while the check ran
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** true · **Location:** `.lintstagedrc.json:7` · **Round:** 1
  - **DONE WHEN:** closed by TASK 4 (owner, "Q49 A"): a refused commit leaves every edit saved during the check in the checkout
  - **DEPENDS ON:** 4
  - **TEST FIRST:** n/a — the same lost edit as TASK 4, whose first test covers it; no change of its own

<!-- bkit:task 7 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Planned tests the build took over

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Take over `lintstagedrc.example.json` from TASK 1
  - **DEPENDS ON:** 7
  - **DONE WHEN:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `lintstagedrc.example.json` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `lintstagedrc.example.json` fails until TASK 7's code exists: build-plan-tasks in group 3 changed the recorded planned test from TASK 1 at blob a8614a827237a6b489150dd561741842c48762ed

<!-- bkit:task 8 end -->

<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 2 findings

<!-- bkit:task 9 start -->

- [x] **TASK 9:** A commit made with `git --literal-pathspecs`, as `bkit ledgers commit --path` makes it, skips the whole staged check without a message, so a lint error or a badly formatted hook source is committed
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-check-staged.mjs:22` · **Round:** 2
  - **DONE WHEN:** the script checks the same staged files whether or not `GIT_LITERAL_PATHSPECS` is set, for example by leaving that variable out of the environment of its `git` calls, and it still inherits `GIT_INDEX_FILE`, so `git commit -- {path}` keeps checking that commit's content
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a bad engine file and a bad hook source in a commit made with literal pathspecs` fails on the commit exiting 0: with the gate as the scratch repo's `pre-commit` hook, run `git --literal-pathspecs commit` once with a staged lint error and once with a staged badly formatted hook source

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** Drop the needless `--no-ignore` flag of the staged check, and test that a check which cannot run refuses the commit (landing review of `bb5cc1c1d..28376f1d0`, two LOW points)
  - **UPDATE:** `scripts/gate/bkit-check-staged.mjs`: remove `--no-ignore` and its comment; `oxlint` skips git-ignored files only when it walks a folder, and the script passes file names
  - **UPDATE:** `docs/knowledge.jsonl`: supersede the wrong row `oxlint-on-a-private-copy-under-a-gitignored-folder-lints-nothing` with a `SUPERSEDED` row of the same key through `bkit ledgers append`; the manager asked for its removal, the edit guard refused that, so removing the line stays with the manager
  - **UPDATE:** `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts`: add one test, `refuses the commit when the staged files cannot be exported`, and change no other test
  - **DEPENDS ON:** 9
  - **DONE WHEN:** the script passes no `--no-ignore`, and the tests that refuse a bad engine file still pass; the row reads `SUPERSEDED`, and no other text of this branch outside `docs/plans/` repeats it; the new test passes, and fails when the `catch` of the script no longer sets exit code 1
  - **TEST FIRST:** n/a — the script already refuses in this case, so the new test cannot fail first; the code step shows that it fails without the `catch`

<!-- bkit:task 10 end -->
<!-- bkit:group 5 end -->
