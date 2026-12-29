Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1320-set-node-floor-plan.md

**Q1 — Task 3 C1-1 [.cursor/environment.json:5]:** May the build make Cursor's cloud machine always use our pinned Node? Cursor has its own older Node, and pnpm now refuses it, so a new Cursor build might stop at `pnpm install`. That is possible, not proven. The change covers exactly three edits. In `.cursor/environment.json` and in its template `.bkit/templates/.cursor/environment.json`, `install` starts with `export PATH="/usr/local/bin:$PATH" && ` and the rest of the command stays the same. One new test in `.bkit/core/engine/audits/templates/templates-content.test.ts` checks it.
A) Fix now — these three edits are approved, and one more fix round runs before the build moves on
B) Accept — the item is recorded as accepted and the build moves on; someone checks a real Cursor build after the next release
Recommended: A) Fix now — step 6: it is one line, and it makes sure that our Node is used
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q2 — C1-5 [.nvmrc:1]:** Should `.nvmrc` name Node 24.24.0 instead of 24.22.0, while the supported minimum stays `>=24.22.0`? CI and the cloud agent jobs install exactly the version in `.nvmrc`, and 24.22.0 lacks the fixes of three later security releases. No usable attack on these jobs was shown. The test that compares the two values then accepts any `.nvmrc` version at or above the minimum, and still fails for one below it. CI no longer runs on the lowest supported version.
A) Fix now — `.nvmrc` becomes `24.24.0`, and one more fix round runs before the build moves on
B) Accept — `.nvmrc` stays `24.22.0`, the missing fixes are accepted and the build moves on
Recommended: A) Fix now — step 2: the later version has the security fixes
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-29):

> Q9 A, Q11 A, Q12 A, Q15 A, Q16 A

> Q10 A, Q13 A, Q14 A

Relayed by the manager of run #1147 from the owner's chat of 29 December 2026, 21:18 UTC. The questions are in https://github.com/cbartens/bkit/issues/1320#issuecomment-8190102340. Q13 A is Q1 A here, and Q14 A is Q2 A here. Q15 A allowed the plain push of this branch.
