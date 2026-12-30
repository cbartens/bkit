Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1321-commit-lint-staged-plan.md

**Q1 — Task 4 C1-1 [.lintstagedrc.json:6]:** Should a refused commit stop wiping an edit that another agent saved in the same checkout while the check ran? Today it wipes it: when a check fails, lint-staged resets the checkout to a copy it took before the check. I reproduced the loss in a scratch repo. Before this build almost no commit was refused, so this loss is new in practice. The check takes under a second. Severity: HIGH.

The fix is the one the manager asked the owner about as Q49 (https://github.com/cbartens/bkit/issues/1321#issuecomment-8208494294). A small script copies exactly what is staged into a temporary folder under `tmp/`, runs the lint and the format check there, and deletes the folder. After it, `lint-staged` only formats, as it does today. In scratch repos a refused commit then kept the other agent's edit and left it unstaged. "Fix now" approves these protected changes:

- `scripts/gate/bkit-check-staged.mjs` (new, about 30 lines): the check on the private copy. It lints staged engine files and checks the format of staged hook sources
- `package.json`: `bkit:gate:format` runs that script first, then `lint-staged`
- `.lintstagedrc.json`: only formats again. It leaves out the hook sources, which the script checks
- `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: the recorded differences to the shipped template follow

A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on, with the changes listed above
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a protected-file change or accept this risk; on the evidence I would pick B
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q2 — Task 5 C1-2 [.lintstagedrc.json:7]:** Should the commit check also cover the eight hook sources that it misses today? They are the four files in `.bkit/core/.opencode/plugin/*.js` and the four in `.bkit/core/.agents/plugins/bkit/hooks/*.cjs`. The formatter still rewrites them at commit, so their rendered copies can go out of date, which is the fault this issue closes for `.bkit/core/hooks/*.js`. Severity: MEDIUM. Your approval "Q31 A" names only the first folder. "Fix now" approves checking these two paths without rewriting them: in the new script of Q1, left out in `.lintstagedrc.json`, and in the recorded differences in `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on, and covers both paths
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a protected-file change; on the evidence I would pick B
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q3 — Task 6 C1-3 [.lintstagedrc.json:6]:** Is it acceptable that, in a rare case, an unstaged file can still block a commit? The lint reads the types of imported files from the checkout. If another agent makes a function async in an unstaged file, a clean staged test that calls it is refused. The plan says that an unstaged file does not block a commit. Severity: MEDIUM. "Fix now" adds no other change: the script of Q1 reads the types from the private copy, so an unstaged file no longer decides, and the plan keeps its promise.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on, and the fix of Q1 closes this item
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can narrow a promise that the plan makes; on the evidence I would pick B
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q4 — Task 7 C1-4 [.lintstagedrc.json:7]:** This is the same lost edit as Q1, found by the second reviewer. Should it be closed by the fix of Q1? "Fix now" adds no other change: the fix and test of Task 4 cover it. Pick the same letter as in Q1. Severity: MEDIUM.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on, and the fix of Q1 closes this item
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — it follows your answer to Q1
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-30):
> Q49 A
