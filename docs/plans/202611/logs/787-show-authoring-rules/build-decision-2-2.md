Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202611/787-show-authoring-rules-plan.md

**Q1 — Task 34 C2-1 [.bkit/core/hooks/gateguard-engine.js:47]:** The last challenge round found that the guard can still hang. Round 1's fix copes with a `package.json` that cannot be parsed, but not with one that never finishes reading: a named pipe, or a committed link to a device such as `/dev/zero`. A cloned repository can carry such a file. Then an edit under `.bkit/templates/` makes the hook wait forever. OpenCode's whole session would freeze, and on the other hosts the hook times out and the host lets an off-allowlist download run with no hold. The security reviewer reproduced the hang on the Cursor hook and the OpenCode plugin. The same in-goal finding count stayed at 2 across both rounds (2->2), so the run asks before a fix round past the challenge limit. Fix it now? Tasks 34 and 35 describe the same fix, so one fix round closes both.
A) Accept — the item is recorded as accepted and the build moves on, leaving the hang in place
B) Fix now — one more fix round runs before the build moves on: `isBkitRepo` opens `package.json` without blocking, checks it is a regular file, and reads a bounded size, as `.bkit/core/hooks/session-rules-advisory.js:79-89` already does
Recommended: B) Fix now — step 1: accepting it leaves a known way for an outside party's repository to drop the outbound-fetch hold, which loosens security and breaks `docs/security.md:274` and `:278`
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 35 C1-4 [.bkit/core/hooks/gateguard-engine.js:47]:** This is the same hang as Q1, reported by the bug reviewer as round 1's finding C1-4 coming back: a named pipe or device link at `package.json` still lets the off-allowlist download run unheld, so C1-4 is only half fixed. Fix it now, together with Q1?
A) Accept — the item is recorded as accepted and the build moves on, leaving C1-4 half fixed
B) Fix now — one more fix round runs before the build moves on, in the same change as Q1
Recommended: B) Fix now — step 1: the round-1 finding is not closed until a device or pipe at `package.json` also leaves the fetch hold in place
Default if unanswered: the run waits for you; taken as B when nobody can be asked
