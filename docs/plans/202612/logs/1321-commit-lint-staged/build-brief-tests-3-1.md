# Brief: group 3 — Challenge round 1 findings (tests)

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

- Group 1: Check staged sources at commit time — done
  - TASK 1: Lint staged engine files and stop rewriting staged hook sources — done
  - TASK 2: Document the commit checks and close the ledger rows — done
- Group 2: Scale the new test's time limits — done
  - TASK 3: Scale the time limits of the three lint-staged tests with `localLimit` — done
- Group 3: Challenge round 1 findings — this group
  - TASK 4: One agent's commit is refused for a lint error, and lint-staged's revert wipes an edit that another agent wrote to a tracked file in the same checkout during the run — open
  - TASK 5: An agent commits a long line in an OpenCode or Antigravity hook driver after rendering, the commit hook rewraps the source, and the committed mirror no longer matches it — open
  - TASK 6: Another agent makes an engine function async in an unstaged file, and a commit of a clean test that calls it is refused — open
  - TASK 7: A refused commit silently deletes an edit that another agent saved in the same checkout while the check ran — no tests to write (code step still open)

### Skills to read

None.

## The work

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** One agent's commit is refused for a lint error, and lint-staged's revert wipes an edit that another agent wrote to a tracked file in the same checkout during the run
      **Severity:** HIGH · **Class:** architectural · **Fixable:** true · **Location:** `.lintstagedrc.json:6` · **Round:** 1
  - **CREATE:** `scripts/gate/bkit-check-staged.mjs`: the check on a private copy of the staged files
  - **UPDATE:** `package.json`: `bkit:gate:format` runs `node scripts/gate/bkit-check-staged.mjs` first, then `lint-staged` as today
  - **UPDATE:** `.lintstagedrc.json`: the engine entry and the hook source entry go away; the catch-all formats engine files again and leaves the hook sources out
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: the `bkit-only` edits record the new differences
  - **UPDATE:** `docs/deployments.md`: the `Pre-commit:` line describes the check on the private copy; also the row of the script wherever `scripts/gate/bkit-check-dist.mjs` is listed
  - **READ:** `scripts/gate/bkit-check-dist.mjs`: how it exports staged files with `git checkout-index` and links `node_modules`; reuse that way, and leave the file unchanged
  - **DONE WHEN:** the owner's "Q49 A" is built: a refused commit leaves an edit that another agent saves during the check on disk and unstaged; the author's own unstaged edits stay, in a partly staged file too; the staged content is unchanged after a refusal; `git commit -- {path}` checks the content of that commit, not another agent's staged files; a commit that only deletes files goes on; the temporary folder is gone after a pass and after a refusal
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `keeps an edit made to another tracked file while it refuses a commit` fails on the edit missing after the refusal, where the scratch lint changes a tracked, unstaged file and then exits 1
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `checks only the content of a commit that names its files` fails on a commit of one clean file being refused, or a bad one passing, because the check reads the shared index
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a staged engine file with a lint error` fails on running `lint-staged` alone, once the lint has moved to the script; it now runs what `bkit:gate:format` runs, with every assertion kept
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a badly formatted hook source and leaves it unchanged` fails on running `lint-staged` alone, once the format check has moved to the script, with every assertion kept
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `ignores a lint error in an unstaged file` fails on the script not being run, with every assertion kept

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** An agent commits a long line in an OpenCode or Antigravity hook driver after rendering, the commit hook rewraps the source, and the committed mirror no longer matches it
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.lintstagedrc.json:7` · **Round:** 1
  - **DONE WHEN:** staged `.bkit/core/.opencode/plugin/*.js` and `.bkit/core/.agents/plugins/bkit/hooks/*.cjs` files are checked with `prettier --check` by the script of TASK 4 and never rewritten; the catch-all leaves both paths out; the `bkit-only` edits in `dogfood-templates.test.ts` record the change; the `Pre-commit:` line of `docs/deployments.md` names both paths. The owner's "Q49 A" covers both paths
  - **DEPENDS ON:** 4
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a badly formatted host hook driver and leaves it unchanged` fails on the catch-all entry rewriting the staged `.bkit/core/.opencode/plugin/` and `.bkit/core/.agents/plugins/bkit/hooks/` files and the run exiting 0

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Another agent makes an engine function async in an unstaged file, and a commit of a clean test that calls it is refused
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** true · **Location:** `.lintstagedrc.json:6` · **Round:** 1
  - **DONE WHEN:** an unstaged change to an imported engine file no longer decides whether a staged file passes, because the script of TASK 4 lints the private copy (owner, "Q49 A"). The first `Edge Cases` row of this plan stays as it is
  - **DEPENDS ON:** 4
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `passes a clean staged test while an unstaged engine file makes its import async` fails on the run exiting 1 with `no-floating-promises`

<!-- bkit:task 6 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A lint error in a staged engine file refuses the commit | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 1 |
| A badly formatted hook source is refused and left unchanged | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 1 |
| An unstaged lint error does not block the commit | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 1 |
| refuses a staged engine file with a lint error | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 3 |
| refuses a badly formatted hook source and leaves it unchanged | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 3 |
| ignores a lint error in an unstaged file | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 3 |
| keeps an edit made to another tracked file while it refuses a commit | Integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 4 |
| refuses a badly formatted host hook driver and leaves it unchanged | Integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 5 |
| passes a clean staged test while an unstaged engine file makes its import async | Integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 6 |
| checks only the content of a commit that names its files | Integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 4 |

### Planned tests taken over from earlier tasks

- TASK 4 `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a staged engine file with a lint error` — taken over from TASK 3; rewrite that test case so it fails until this task's code exists
- TASK 4 `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a badly formatted hook source and leaves it unchanged` — taken over from TASK 3; rewrite that test case so it fails until this task's code exists
- TASK 4 `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `ignores a lint error in an unstaged file` — taken over from TASK 3; rewrite that test case so it fails until this task's code exists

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

Manager's answer on 30 December 2026 about the timeout option: "A, yes. Decided by the manager, not by the owner". Change only `{ timeout: 120_000 }` to `{ timeout: localLimit(120_000) }` on the three `it(...)` lines, and import `localLimit` from `vitest.timeout-budget` as the neighbouring tests do. The names, bodies and assertions of the three tests stay. "If the engine asks for a test exception (`TEST EXCEPTION`), or refuses, stop and post its exact text."

Fix round after the owner's answer "Q49 A" (30 December 2026), from the manager. TASK 3 is done; the answer above about the timeout option is built.

- **Protected edits approved, nothing beyond:** `scripts/gate/bkit-check-staged.mjs` (new), `package.json` (`bkit:gate:format` only), `.lintstagedrc.json`, `dogfood-templates.test.ts` (the recorded differences only). If a check asks for another protected file, stop and name the exact edit.
- **Existing tests:** the three recorded tests of `lint-staged.integration.test.ts` run `lint-staged` alone. They must now run what `bkit:gate:format` runs. TASK 4 names them as takeovers: keep every assertion.
- **Tests:** give new ones the same scaled time limit as the others, `{ timeout: localLimit(120_000) }`.
- **What must hold:** a refused commit keeps another agent's edit, unstaged; a partly staged file keeps both of its versions; an accepted commit takes in no other file; a good staged version passes while the checkout holds a bad one; a badly formatted hook source is refused unchanged; another agent's unstaged change to an imported file does not decide; the same change staged is refused; a commit that only deletes passes; `git commit -- {path}` ignores another agent's staged bad file and refuses its own; the temporary folder is gone afterwards.
- **One limit to record,** as a row in `docs/failures.jsonl` (search for an existing one first): `lint-staged` can still wipe an edit when the formatter itself fails, for example on a syntax error. That is older than this build, and the shipped template has it too.

Prototype, for the way it works, not as finished code (`bkit-check-dist.mjs` shows the repo's style; leave that file unchanged):

```js
import { spawnSync } from "node:child_process"; import fs from "node:fs"; import path from "node:path";
const git=(a,o={})=>spawnSync("git",a,{encoding:"utf8",maxBuffer:1<<26,...o});
const staged=git(["diff","--cached","--name-only","--no-renames","--diff-filter=ACMR","-z","--",":(glob).bkit/core/engine/**/*.ts",":(glob).bkit/core/hooks/*.js",":(glob).bkit/core/.opencode/plugin/*.js",":(glob).bkit/core/.agents/plugins/bkit/hooks/*.cjs"]).stdout.split("\0").filter(Boolean);
if(!staged.length) process.exit(0);
const ts=staged.filter(f=>f.endsWith(".ts")), js=staged.filter(f=>!f.endsWith(".ts"));
fs.mkdirSync("tmp",{recursive:true}); const dir=fs.mkdtempSync(path.resolve("tmp/bkit-staged-"));
let bad=0;
try{
  const need=git(["ls-files","-z","--",".bkit/core","*.json",".oxlintrc.json",".prettierrc.json",":(top,glob)*.ts"]).stdout;
  const c=git(["checkout-index","-z","--stdin",`--prefix=${path.relative(process.cwd(),dir)}/`],{input:need}); if(c.status) {console.error(c.stderr);process.exit(1)}
  const run=(cmd,args)=>{ if(spawnSync(cmd,args,{cwd:dir,stdio:"inherit"}).status!==0) bad=1; };
  if(ts.length) run("oxlint",["-c",".oxlintrc.json","--no-ignore","--type-aware","--tsconfig","tsconfig.test.json","--deny-warnings",...ts]);
  if(js.length) run("prettier",["--check","--ignore-path","/dev/null",...js]);
} finally { fs.rmSync(dir,{recursive:true,force:true}); }
process.exit(bad);
```
