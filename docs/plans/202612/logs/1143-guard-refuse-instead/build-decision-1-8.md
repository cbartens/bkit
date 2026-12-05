Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1143-guard-refuse-instead-plan.md
Group: 13
Verify attempt: 2

**Q2 — Task 40:** two lines in the hooks guide still say the OpenCode guardrails plugin leaves out the shell-write guard (`.bkit/core/.bkit/providers.md` line 338 lists the hosts that use `guardrails-shell.js` without OpenCode, and line 355 lists `guardrails-shell.js` as omitted). The fix in this group made OpenCode use it, so the guide now says something false about what ships. Nothing in the code is wrong.
A) Accept — the gap is recorded as accepted and the build moves on; the guide stays wrong about OpenCode until someone fixes it.
B) Fix now — one more fix round runs: two edits to the one doc source, adding OpenCode to the line 338 host list and moving `guardrails-shell.js` from the omitted list to the spliced list on line 355.
Recommended: B) Fix now — it is two small edits, and a doc that contradicts the shipped hook is what agents act on.
Default if unanswered: the run waits for you; taken as B when nobody can be asked
