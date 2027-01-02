Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1143-guard-refuse-instead-plan.md
Group: 5
Verify attempt: 2

**Q2 — Task 14:** bkit's own root `.claude/settings.json` still holds 13 old "ask first" rows for `git push`, `gh pr merge`, `git reset` and `git stash`. No release ever shipped them, `bkit upgrade` keeps them as the person's own rows, and an agent cannot edit that file because the guard refuses edits to live permission files. They keep `settings-ask-rules.test.ts` red (`.claude/settings.json has no curl/wget ask row`) and keep bkit's own Claude sessions stopping to ask before pushes, resets and stashes, which is the stop #1143 removes. The 13 rows are listed verbatim in `tmp/v63/1143-ask-rows.md` of the main checkout. The permission-mode tool deny row is also still left out, because the plan names no tool.
A) Accept — the gap is recorded as accepted and the build moves on; the test stays red until the rows are removed by hand.
B) Fix now — one more fix round runs, but no agent can edit the file, so only an owner direction (for example "owner deletes the 13 rows") changes anything.
C) Stop — the run stops and hands over; the next run resumes here.
Recommended: none — only the owner can delete those 13 rows (or choose another route); no agent can settle it.
Default if unanswered: the run stops when nobody can be asked.

**Q3 — Task 17:** the five-host tier matrix still leaves some fixture commands without a row: three `recoverable` commands (`git reset HEAD~1 --soft`, `git stash pop`, `git filter-branch --tree-filter true`), the `cleanup` command `git reset`, the allowed `bkit [skip ci]` commit, and the `limits.depth` commands. The plan wants one row per fixture command. The matrix already accepts per-command expected verdicts, so this can be fixed.
A) Accept — the gap is recorded as accepted and the build moves on.
B) Fix now — one more fix round runs before the build moves on and adds the missing rows.
Recommended: B) Fix now — the plan asks for one row per command and the code already supports per-command verdicts.
Default if unanswered: the run waits for you; taken as B when nobody can be asked.
