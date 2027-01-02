Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202701/1303-show-owner-answer-plan.md

The first review round found two fixable problems. Both fixes go past the approved wording for protected files, so each file is one question here. No guard changes in any of them.

**Q1 — Task 5 — .bkit/core/engine/commands/workflow/plans.ts — Sensitive files:** May `plans summary` and `plans unreviewed` use one shared check for "the owner has reviewed this plan"? Today a plan that gains another protected file after the owner's Accept is missing from `plans unreviewed`, where the posted comment sends the owner. With the change it comes back on the list. A plan whose Accept covers its protected files stays off the list, and a waiting plan whose plan file cannot be read stays on it.
A) Accept — the file stays as it is, and the gap is recorded as accepted for later
B) Fix now — this change is approved, and one more fix round builds it
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q2 — Task 5 — dist/commands/workflow/plans.js — Sensitive files:** May the built copy of `plans.ts` change with it? `pnpm build` writes it, and it holds nothing of its own.
A) Accept — the file stays as it is, and the gap is recorded as accepted for later
B) Fix now — this change is approved, and one more fix round builds it
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q3 — Task 6 — .bkit/core/engine/commands/workflow/plans.ts — Sensitive files:** May the bkit path in the command that `plans unreviewed` prints go through a shared escaping helper? Today the pasted line fails in a checkout folder named for example `pay$work`, and a folder name that holds a command would run it. A normal path and a path with a space print exactly as today.
A) Accept — the file stays as it is, and the gap is recorded as accepted for later
B) Fix now — this change is approved, and one more fix round builds it
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q4 — Task 6 — dist/commands/workflow/plans.js — Sensitive files:** May the built copy of `plans.ts` change with it? `pnpm build` writes it, and it holds nothing of its own.
A) Accept — the file stays as it is, and the gap is recorded as accepted for later
B) Fix now — this change is approved, and one more fix round builds it
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q5 — Task 6 — .bkit/core/engine/commands/workflow/decisions.ts — Sensitive files:** May the bkit path and the decision file path in the `Owner command:` and `Manager command:` lines go through the same helper? Both paths stand unescaped in double quotes today. The words and flags of the lines stay, and a normal path and a path with a space print exactly as today.
A) Accept — the file stays as it is, and the gap is recorded as accepted for later
B) Fix now — this change is approved, and one more fix round builds it
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q6 — Task 6 — dist/commands/workflow/decisions.js — Sensitive files:** May the built copy of `decisions.ts` change with it? `pnpm build` writes it, and it holds nothing of its own.
A) Accept — the file stays as it is, and the gap is recorded as accepted for later
B) Fix now — this change is approved, and one more fix round builds it
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q7 — Task 6 — .bkit/core/engine/commands/workflow/repo.ts — Sensitive files:** May this file gain the shared helper that escapes a path for double quotes, and may `resolveBkitBinary` return an absolute path when it finds bkit through a relative `PATH` entry? Today it returns such a path as it is, for example `bin/bkit`, and the printed command then works in one folder only. The order in which it looks for bkit stays the same.
A) Accept — the file stays as it is, and the gap is recorded as accepted for later
B) Fix now — this change is approved, and one more fix round builds it
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q8 — Task 6 — dist/commands/workflow/repo.js — Sensitive files:** May the built copy of `repo.ts` change with it? `pnpm build` writes it, and it holds nothing of its own.
A) Accept — the file stays as it is, and the gap is recorded as accepted for later
B) Fix now — this change is approved, and one more fix round builds it
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked
