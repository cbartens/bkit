# Brief: group 5 — Challenge round 2 findings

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
- Group 3: Challenge round 1 findings — done
  - TASK 4: One agent's commit is refused for a lint error, and lint-staged's revert wipes an edit that another agent wrote to a tracked file in the same checkout during the run — done
  - TASK 5: An agent commits a long line in an OpenCode or Antigravity hook driver after rendering, the commit hook rewraps the source, and the committed mirror no longer matches it — done
  - TASK 6: Another agent makes an engine function async in an unstaged file, and a commit of a clean test that calls it is refused — done
  - TASK 7: A refused commit silently deletes an edit that another agent saved in the same checkout while the check ran — done
- Group 4: Planned tests the build took over — done
  - TASK 8: Take over `lintstagedrc.example.json` from TASK 1 — done
- Group 5: Challenge round 2 findings — this group
  - TASK 9: A commit made with `git --literal-pathspecs`, as `bkit ledgers commit --path` makes it, skips the whole staged check without a message, so a lint error or a badly formatted hook source is committed — open
  - TASK 10: Drop the needless `--no-ignore` flag of the staged check, and test that a check which cannot run refuses the commit (landing review of `bb5cc1c1d..28376f1d0`, two LOW points) — open

### Skills to read

None.

## The work

<!-- bkit:task 9 start -->
- [ ] **TASK 9:** A commit made with `git --literal-pathspecs`, as `bkit ledgers commit --path` makes it, skips the whole staged check without a message, so a lint error or a badly formatted hook source is committed
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-check-staged.mjs:22` · **Round:** 2
  - **DONE WHEN:** the script checks the same staged files whether or not `GIT_LITERAL_PATHSPECS` is set, for example by leaving that variable out of the environment of its `git` calls, and it still inherits `GIT_INDEX_FILE`, so `git commit -- {path}` keeps checking that commit's content
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a bad engine file and a bad hook source in a commit made with literal pathspecs` fails on the commit exiting 0: with the gate as the scratch repo's `pre-commit` hook, run `git --literal-pathspecs commit` once with a staged lint error and once with a staged badly formatted hook source
<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Drop the needless `--no-ignore` flag of the staged check, and test that a check which cannot run refuses the commit (landing review of `bb5cc1c1d..28376f1d0`, two LOW points)
  - **UPDATE:** `scripts/gate/bkit-check-staged.mjs`: remove `--no-ignore` and its comment; `oxlint` skips git-ignored files only when it walks a folder, and the script passes file names
  - **UPDATE:** `docs/knowledge.jsonl`: remove the row `oxlint-on-a-private-copy-under-a-gitignored-folder-lints-nothing`, which exists only on this branch and is wrong
  - **UPDATE:** `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts`: add one test, `refuses the commit when the staged files cannot be exported`, and change no other test
  - **DEPENDS ON:** 9
  - **DONE WHEN:** the script passes no `--no-ignore`, and the tests that refuse a bad engine file still pass; the row is gone, and no other text of this branch outside `docs/plans/` repeats it; the new test passes, and fails when the `catch` of the script no longer sets exit code 1
  - **TEST FIRST:** n/a — the script already refuses in this case, so the new test cannot fail first; the code step shows that it fails without the `catch`

<!-- bkit:task 10 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Check staged files without touching the checkout | `scripts/gate/bkit-check-staged.mjs` | Read `scripts/gate/bkit-check-dist.mjs`; tried lint-staged's `--no-stash` and `--no-revert`; built-in: `git checkout-index --prefix` | `bkit-check-dist.mjs` exports staged engine files and compiles them, but does not lint | NEW | Reason (a): its job is the `dist/` comparison, and lint-staged always works in the checkout. Its way of exporting staged files is reused. |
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

---

## Manager's message of 30 December 2026, about 04:15 UTC (landing review of `bb5cc1c1d..28376f1d0`: PASS), verbatim

Three LOW points. Build the first two as **one** small task together with whatever the Build Challenge finds, or alone if it finds nothing (manager, `Decision order` step 6, inside Q49 A):

1. **The reason given for `--no-ignore` is wrong.** `oxlint` 1.98.0 skips git-ignored files only when it walks a folder. A file given by name is checked, also with `--no-error-on-unmatched-pattern` (repeated here: `oxlint tmp/x/a.js` reports the error, `oxlint .` says "No files found"). The script passes file names. So remove the flag and its comment in `scripts/gate/bkit-check-staged.mjs`, and check that the tests which refuse a bad engine file still pass. Remove your own row `oxlint-on-a-private-copy-under-a-gitignored-folder-lints-nothing` from `docs/knowledge.jsonl` too: it exists only on this branch and teaches a false fact. Correct any other text of this branch that repeats it.
2. **No test covers "the check could not run".** With the `catch` that sets exit code 1 removed, all 7 tests pass, although a failed export would then let the commit through. Add one test in the script's own test file: the export of the staged files fails, and the script exits 1.
3. **An interrupted check leaves its copy (about 23 MB) in `tmp/check-staged-*`.** No fix now. Write one deferral row (`LOW`, reason `low-severity`).

Change nothing else in the script. Push after the checks and before every stop, and stop before Step 12. An existing test that must change its assertion, or a `TEST EXCEPTION`, stays a question for the owner.
