Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1308-serena-lookups-fail-plan.md
Group: 4
Verify attempt: 2

**Q2 — Task 12:** An older test in the test suite still expects the locked language-server context to enable single-project mode, which now fails because we disabled single-project mode to stop project files from overriding excluded tools. The remediation step could not edit that test file directly because it is locked during code execution, so updating it needs a takeover task. Should we fix this now by creating a takeover task for `.bkit/core/engine/audits/templates/templates-content.test.ts:1180` (`ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary`)?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: leaving the older `single_project` assertion broken fails `templates-content.test.ts` (1/148)
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 13:** The same older single-project test expectation also keeps Task 13's verification open even though the launcher script's YAML override guard is already complete and passing. The remediation step could not edit the locked test file directly. Should we fix this now via the same takeover task for `.bkit/core/engine/audits/templates/templates-content.test.ts:1180`?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: taking over the outdated `single_project` expectation clears the remaining Task 13 failure
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q4 — Task 16:** The workflow restoration test suite verifies handover and stop exits, but it does not yet explicitly assert that the failure path restores the main checkout in the build, debug, and ship workflows. The remediation step could not edit the locked test file directly. Should we fix this now by adding a task to extend `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` with `Failure Path` restoration assertions?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: verifying `Failure Path` restoration in `bkit-build.md`, `bkit-debug.md`, and `bkit-ship.md` completes Task 16's requirement
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q5 — Task 16 — `scripts/gate/bkit-text-ceiling.json` — Sensitive files:** Adding the required language-server restoration lines to the build, debug, and ship workflows increased the workflows word count by 32 words (from ceiling 59325 to 59357: `bkit-debug.md` +16, `bkit-build.md` +8, `bkit-ship.md` +8). Updating `scripts/gate/bkit-text-ceiling.json` requires your explicit approval because it is a sensitive gate file not named in the plan (blocked as `Sensitive files: scripts/gate/bkit-text-ceiling.json not named in the plan`). Do you approve raising the `workflows` word ceiling from 59325 to 59357 in `scripts/gate/bkit-text-ceiling.json`?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — approves raising the `workflows` word ceiling from 59325 to 59357 in `scripts/gate/bkit-text-ceiling.json` and runs one more fix round before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-27):
> Q211 B (Q5=B Fix now — approves raising the `workflows` word ceiling from 59325 to 59357 in `scripts/gate/bkit-text-ceiling.json`)
