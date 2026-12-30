## Session Prompt — this run's, newer than everything below

/bkit-build #1321

  The setup check is accepted. Here is the real task: build issue #1321 — Run the mirror check and the full lint before a local commit, https://github.com/cbartens/bkit/issues/1321. You are a cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.
  
  I cut your branch from the owner's local `dev` and pushed it for you. It holds commits that `dev` on GitHub does not have yet. You build on that branch and push to it. I bring the code back to local `dev`.
  
  First, in this order:
  
  1. `git fetch origin feat/1321-commit-lint-staged:refs/remotes/origin/feat/1321-commit-lint-staged dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/1321-commit-lint-staged` must print 726feefb7c0af82d10fc4839d184f2e8fd7a7b9e. If it does not, stop and say so.
  2. `git switch -c feat/1321-commit-lint-staged --track origin/feat/1321-commit-lint-staged`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
  3. `pnpm install --frozen-lockfile`.
  4. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.
  
  Then invoke the skill `bkit-build` with the arguments `#1321` and work through it. The feature id is `1321-commit-lint-staged`. This is a fresh build: its two tasks in one group are in the issue, and the workflow turns them into the plan. Work in this clone and adopt this branch; do not make another one. The branch is ahead of `origin/dev` by design: never rebase it or reset it to `origin/dev`.
  
  What the owner decided, in the words the manager has on record:
  
  - 29 December 2026, 21:26 UTC: "Q18 A" (https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870): pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are already on the branch. Do not change that file and do not remove the lines. I remove them before the code lands. A reviewer who flags them: answer with that link.
  - NOT confirmed yet: the plan and its two protected files, `.lintstagedrc.json` and `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`. That is question Q31 on the issue. The issue says that the owner approved the first one on 27 December, but no record of that exists. Write the plan, and build nothing before the answer is on the branch.
  
  At the `PLAN_REVIEW` pause, do not record an answer yourself:
  
  1. Check that `Sensitive-file changes` names both files with their exact change, and any other file that controls a check, a guard or the word limits. The convert step tends to write `None` there: correct the plan and rebuild the question if it did.
  2. Push the plan, post an issue comment that names everything in the plan that the issue does not hold (or `nothing`), and end your turn.
  3. I compare the plan with what the owner accepted, record the answer on the branch with `bkit decisions apply --by=owner`, push it and send you the commit. You fetch it, merge it with `--ff-only`, read it with `bkit decisions answers` and go on.
  
  Limits:
  
  - `.bkit/templates/lintstagedrc.example.json`, `.husky/pre-commit` and the pre-commit template do not change.
  - Each staged path must match exactly one entry, because lint-staged runs the entries at the same time. Check this for files under `docs/plans/` and `docs/audits/` too, which have their own entry today.
  - The new integration test runs lint-staged in a scratch Git repository, never in this clone, and clears the `GIT_*` variables that a hook passes on.
  - The commit hook then checks your own commits as well. If it refuses one, fix the file. Never go around the hook.
  - Overlap: #1399 adds rows to `docs/testing.md` and #1395 changes lines there. Change only the lines your tasks need.
  
  Allowed files: those in the issue's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.
  
  This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399): two in `machine-lock.integration.test.ts` and two direnv tests in `husky-pre-push.integration.test.ts`. If a group or holistic gate is red only through those four, start no repair round: commit, push, name the tests in a comment and stop. I repeat that gate on the owner's computer. That is one reason why you stop before the full test run.
  
  Pushing:
  
  - Push after the plan step is settled and after each passed task group: `git push origin feat/1321-commit-lint-staged`, alone in its command. No timestamp or other command in the same call: a plus sign after the push text matches the pattern that blocks force pushes. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
  - The hook must print `trial branch — bkit:gate:min instead of the full gate`. If it does not, let the run finish and report it.
  - If a check refuses a push, do not push again without a fix, and never skip the checks. If the cause is outside your allowed files, stop and report the failing check and the error text.
  - If the remote branch holds a commit you do not have, stop and report it.
  
  The ending: go on through the holistic gate and the Build Challenge rounds, push, and stop before Step 12, the full test run. I repeat it on the owner's computer, where the build also ends. No pull request, no roadmap row, no write to `dev` on GitHub, no other branch.
  
  Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.
  
  Working rules:
  
  - `gh pr`, `gh issue` and GitHub Projects calls are blocked here. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
  - A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
  - Start every agent that a step names, in the foreground, several at once where the step says parallel. If one cannot start, stop and report the exact error.
  - Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
  - At any other question that needs a person, show it word for word and end your turn. The manager answers.
  - Report any refusal word for word, and never try the refused thing another way.
  - Whenever you stop, for any reason, first post an issue comment on #1321 that says why. I see your issue comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.
  
  Keep a short list for #1293 as you go and put it in the last comment: the time at each workflow step, how long each push took, each agent you started and whether its report came back in the same turn, every refusal, and every step that did not fit a branch cut from local `dev`.

## Issue description — oldest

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

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Another agent has an unfinished engine file in the same checkout | It is not staged, so it does not block the commit |
| A staged file could match two entries | Each staged file matches exactly one entry, because lint-staged runs the entries at the same time |
| The commit only deletes engine files | Nothing to lint; the commit goes on |
| A test file under `.bkit/core/engine/` is staged | Formatted and linted like any other engine file |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| A lint error in a staged engine file refuses the commit | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` |
| A badly formatted hook source is refused and left unchanged | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` |
| An unstaged lint error does not block the commit | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` |
| `.lintstagedrc.json` equals the template plus the listed bkit-only edits | unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Check staged sources at commit time
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Lint staged engine files and stop rewriting staged hook sources
  - **UPDATE:** `.lintstagedrc.json`: for `.bkit/core/engine/**/*.ts`, run `prettier --write --ignore-unknown`, then `pnpm bkit:lint:file`; for `.bkit/core/hooks/*.js`, run `prettier --check`; exclude both from the catch-all entry
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: record the new entries as `bkit-only` edits of `lintstagedrc.example.json`
  - **CREATE:** `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts`: run lint-staged with this repo's config in a scratch git repo
  - **READ:** `package.json`: the `bkit:lint:file` and `bkit:gate:format` scripts
  - **DONE WHEN:** the four tests pass, and each path under `.bkit/core/engine/` and `.bkit/core/hooks/` matches exactly one entry
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a staged engine file with a lint error` fails on the run exiting 0
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a badly formatted hook source and leaves it unchanged` fails on the source being rewritten
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `ignores a lint error in an unstaged file` fails on the config having no lint entry that names the staged files
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `lintstagedrc.example.json` fails on the listed bkit-only edits missing from `.lintstagedrc.json`
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Document the commit checks and close the ledger rows
  - **UPDATE:** `docs/deployments.md`: the `Pre-commit:` line (`:613`) names the staged lint, and what to do when a hook source is refused: format it, run `pnpm tsx .bkit/core/engine/cli.ts upgrade`, then stage the source and its mirrors
  - **UPDATE:** `docs/testing.md`: add the new integration test
  - **UPDATE:** `docs/failures.jsonl`: close `commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift` and `local-dev-commits-skip-full-lint` with `bkit ledgers append`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** both ledger rows are `CLOSED`, and the docs describe what the commit hook checks
  - **TEST FIRST:** n/a — docs
<!-- bkit:task 2 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

None open.

- **Decided (owner, 2026-12-27): check staged files only.** Several agents share one checkout, and a full lint would let one agent's unfinished file block everyone's commits.
- **Speed did not decide it.** Measured on 2026-12-27: two files lint in 0.9 s, and the full lint takes 1.5 s.
- **Accepted limit:** an error that a commit causes in a file outside the commit is still found later, at the push.
- **Sensitive-file change the owner approved with that answer:** `.lintstagedrc.json`, as written in TASK 1.

### Breaking Changes & Naming

None. The shipped `lintstagedrc.example.json` and `.husky/pre-commit` templates do not change.

### Out of Scope

- A hook source committed without rendering its mirrors at all. `bkit check` at the start of the pre-push hook finds that.
- Linting at commit time in consumer repos. Each repo owns its copy of the lint-staged config.
- Rendered markdown sources (`.bkit/core/workflows/`, `.bkit/core/prompts/`). The failure was seen on hook sources only.

### How it was found

Seen on real commits; raised by the 202612 failures audit.

### References

**Audit reports:** docs/audits/202612/failures.md (findings failures-29, failures-35)

- Audit parent: [#345 — Failures triage](https://github.com/cbartens/bkit/issues/345)
- Related: [#818 — Decide pre-push lint/typecheck scope: CI push base or whole repo](https://github.com/cbartens/bkit/issues/818) (the push hook, not the commit hook)
- `docs/failures.jsonl` key `commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift`
- `docs/failures.jsonl` key `local-dev-commits-skip-full-lint`

## Issue comment — posted 2026-12-27T02:31:14.000Z

Ready to build (27 December 2026): the description now has task blocks, and `next:design` became `next:build`.

**Owner decision, 27 December 2026:** check staged files only. Several agents share one checkout, so a full lint would let one agent's unfinished file block everyone's commits. Speed did not decide it: two files lint in 0.9 s and the full lint takes 1.5 s.

**Changed from the earlier "smallest fix":** the commit hook does not render the mirrors again. It refuses a badly formatted hook source instead of rewriting it, so the source can no longer change after its mirrors were made. A hook source committed without rendering its mirrors is still found by `bkit check` before a push.

## Issue comment — posted 2026-12-30T00:49:51.000Z

**Q31 — Do you accept the plan of [#1321 — Run the mirror check and the full lint before a local commit](https://github.com/cbartens/bkit/issues/1321), including its one protected file?**

**Background:** the commit hook checks little more than formatting today. So a lint error (a code fault that the lint tool finds) can reach local `dev` unnoticed. The formatter can also change a hook file after its installed copies were made, and `bkit check` then reports a difference. This build closes both gaps. It is small: two tasks, and no source file shared with a running build. It takes a free cloud place, to use the weekly allowance before its reset.

**What changes with A:**

1. **`.lintstagedrc.json`** (protected, because it controls a check). This file says what happens to each file in a commit:
   - Engine files (`.bkit/core/engine/**/*.ts`) are formatted as today, and then linted. A lint error stops the commit.
   - Hook files (`.bkit/core/hooks/*.js`) are only checked. A badly formatted one stops the commit and is no longer rewritten.
   - Every other file is treated as today.
2. **`.bkit/core/engine/audits/repo/dogfood-templates.test.ts`** (protected): the list of bkit's own differences from the shipped template gets these new entries.
3. A new integration test, two docs and two ledger rows.

**Why only you can decide:** both edits change what a check does. The issue says that you approved the first one on 27 December with your answer "check staged files only". I found no decision record of it, and I don't count an issue text as your answer, so I'm asking here.

**What it does not do:** nothing changes for consumers. The shipped template and `.husky/pre-commit` stay as they are. An error that a commit causes in a file outside the commit is still found only at the push.

- A) Accept the plan and both protected edits. If the plan that the build writes goes beyond this, I ask again.
- B) Do not build this now.

Recommended: A) Accept — step 4, goal `Checks over instructions`: the check runs when the fault is made. Two files lint in 0.9 s, measured on 27 December.
Default if unanswered: the build writes its plan, then waits at the plan review.

**Who can answer:** only you, in the manager's chat.
