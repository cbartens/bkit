Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** One agent's commit is refused for a lint error, and lint-staged's revert wipes an edit that another agent wrote to a tracked file in the same checkout during the run
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.lintstagedrc.json:6` · **Goal:** in · **Confidence:** proven · **Evidence:** `package.json:57` runs `pnpm lint-staged` with its default revert. When a task fails, `restoreOriginalState` in `node_modules/lint-staged/lib/gitWorkflow.js` runs `git reset --hard HEAD`, applies the stash made before the tasks, and `cleanup` drops that stash. An edit that reached a tracked file in between is in neither. Run in scratch git repos with lint-staged 17.7.0: a line added to a tracked, unstaged file during a refused run was gone afterwards, and a new file that was `git add`ed during the run was deleted from disk. With the config of `726feefb7`, a staged lint error and a badly formatted hook source exit 0 with no revert, so this change makes the revert a normal outcome. The plan's `Decided` line says several agents share one checkout
  - **DONE WHEN:** a refused commit leaves an edit made to another tracked file during the run on disk. No agent can settle how, because each route has a cost and changes a sensitive file (`package.json` `bkit:gate:format`, and a config file for route A), so the owner decides: A) run the two checks (`pnpm bkit:lint:file`, `prettier --check`) in a lint-staged pass of their own with `--no-stash`, apart from the formatting pass: in scratch it exited 1, kept the edit and restored a partially staged file; B) add `--no-revert` to the one pass: in scratch it kept the edit, but with `--continue-on-error` it left conflict markers in a partially staged file whose formatting changed; C) accept the loss window. Recommended: A
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `keeps an edit made to another tracked file while it refuses a commit` fails on the edit missing after the refusal, where the scratch `bkit:lint:file` script appends a line to a tracked, unstaged file and then exits 1

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** An agent commits a long line in an OpenCode or Antigravity hook driver after rendering, the commit hook rewraps the source, and the committed mirror no longer matches it
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.lintstagedrc.json:7` · **Goal:** in · **Confidence:** proven · **Evidence:** the check-only entry covers `.bkit/core/hooks/*.js` only. The 4 files in `.bkit/core/.opencode/plugin/*.js` and the 4 in `.bkit/core/.agents/plugins/bkit/hooks/*.cjs` are hook sources too (`docs/architecture.md:127`, `.bkit/core/engine/render/parts.ts:3-8`), rendered into `.opencode/plugin/` and `.agents/plugins/bkit/hooks/`. `.prettierignore` skips those mirrors but not the sources, because a pattern with a middle slash matches at the repo root only: `prettier --file-info` prints `ignored: false` for all 8. In a scratch git repo with this config, lint-staged rewrote a badly formatted file at both paths through the catch-all entry and exited 0
  - **DONE WHEN:** staged `.bkit/core/.opencode/plugin/*.js` and `.bkit/core/.agents/plugins/bkit/hooks/*.cjs` files are checked with `prettier --check` and never rewritten; the catch-all leaves both paths out, so each staged file still matches exactly one entry; the `bkit-only` edits in `dogfood-templates.test.ts` record the change; the `Pre-commit:` line of `docs/deployments.md` names both paths. `.lintstagedrc.json` and `dogfood-templates.test.ts` are sensitive files, and the owner's `Q31 A` covers only the globs the plan lists, so the edit needs the owner's approval of these two paths
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a badly formatted host hook driver and leaves it unchanged` fails on the catch-all entry rewriting the staged `.bkit/core/.opencode/plugin/` and `.bkit/core/.agents/plugins/bkit/hooks/` files and the run exiting 0

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Another agent makes an engine function async in an unstaged file, and a commit of a clean test that calls it is refused
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.lintstagedrc.json:6` · **Goal:** in · **Confidence:** proven · **Evidence:** `pnpm bkit:lint:file` (`package.json:68`) lints with `--type-aware --tsconfig tsconfig.test.json`, which reads the types of imported files from the working tree, not from the index. In a scratch git repo, a staged test calling `helper()` passed; after an unstaged edit changed `helper` to `async`, the same staged test was refused with `typescript(no-floating-promises)` (exit 1). An unstaged syntax error, an untracked broken file and a missing import did not block it. The plan's first `Edge Cases` row says another agent's unfinished engine file does not block the commit
  - **DONE WHEN:** an unstaged change to an imported engine file no longer decides whether a staged file passes. No agent can settle how, because the two success criteria pull apart, so the owner decides: A) accept the limit, and narrow the first `Edge Cases` row and the `Pre-commit:` line of `docs/deployments.md` to say so; B) lint without `--type-aware` at commit, so a floating promise in a staged test is found only at the push; C) lint a copy of the staged tree, as `scripts/gate/bkit-check-dist.mjs` does for `dist/`. Recommended: A, because the case is rare and the push gate runs the same rule
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `passes a clean staged test while an unstaged engine file makes its import async` fails on the run exiting 1 with `no-floating-promises` (routes B and C; route A needs no test)

<!-- bkit:task 3 end -->
