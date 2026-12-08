Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1169-cut-hardening-stops-plan.md

**Q1 — Task 17 [`.bkit/core/hooks/shell-lex.js:175`]:** The shell guard no longer looks inside a variable's fallback value. Bash lets you write "use this variable, or if it is empty, run a command and use its output". Before this build the guard read that inner command; now it stops reading at the first closing brace, so whatever command sits inside the fallback is never checked. That is ordinary bash, not a deliberate disguise, so an honest agent's habit or an injected instruction can trigger it. Two examples the guard stopped at the base commit `def5dc777` and lets through now: `echo "${X:-$(git push --force origin main)}"` (a force push) and `TOKEN="${GH_TOKEN:-$(cat .bkit/.env)}"` (reads the secrets file). Task 6 cut this nested reading with your approval at Gate 1, but the plan's goal keeps every guard that an honest mistake or untrusted input would trigger, and `docs/security.md:276` does not list this form as out of scope. The two approved parts of the plan disagree, so only you can settle it: should the guard read commands inside a variable's fallback value again?
A) Accept — the item is recorded as accepted and the build moves on; the guard keeps not reading fallback values, and nothing else changes in this build
B) Fix now — one more fix round runs before the build moves on; the guard learns to read the command inside a fallback value again (counting nested braces), without bringing back the cut decoding of `$'...'` strings, and the two planned tests prove the force push and the secret read are stopped again
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — two parts of the plan you approved disagree (Task 6 cut this reading; the goal keeps guards that honest mistakes and injected input trigger), and which one wins is your call
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-08):
> B) Fix now
