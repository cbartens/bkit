Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1289-cursor-ignores-bkit-plan.md

**Q1 — Task 8 C2-1 [.bkit/core/engine/checks/before/files.ts:227]:** The second challenge round found more in-goal problems than the first (1 → 2), so the build asks before fixing them. This one: the new `bkit check` warning lists every unknown key in a Cursor hooks file, twice, with no limit on how many. A hooks file from a pull request or another person's repo with hundreds of junk keys therefore writes an unlimited amount of outside text into the advisories file that AI agents are told to act on. The fix lists only the first few keys and says how many more there are, as the nearby drift check already does. Fix it now, before the build moves on?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: leaving it lets outside text of any length reach a file agents act on, which loosens the protection Task 7 added (`Completeness over shortcuts`); the fix is small and mirrors the existing five-item cap in the same file
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 9 C2-3 [.bkit/core/engine/checks/before/files.ts:227]:** The warning trims each key before printing it, so a key that is a real event name plus a stray tab, space, byte-order mark or non-breaking space prints as the bare real name. The warning then says Cursor does not know `beforeShellExecution` (the event bkit's shell guard runs under) and tells the agent to rename or remove it, and an agent that follows it can delete the real guard entry. The fix prints such a key in a form that shows the stray character, for example quoted and escaped. Fix it now, before the build moves on?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: as written the warning is incorrect for these keys and can lead an agent to remove bkit's own shell guard (`Completeness over shortcuts`)
Default if unanswered: the run waits for you; taken as B when nobody can be asked
