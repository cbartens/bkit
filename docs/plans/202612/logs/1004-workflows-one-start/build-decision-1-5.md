Question: VERIFY_GAPS
From: holistic
Pause step: 10
Plan: docs/plans/202612/1004-workflows-one-start-plan.md
Holistic attempt: 10

**Q2 — Task 23:** In one rare case, ship still reads a bare number as the name of a feature. Should this be fixed before the build moves on? It needs three things: a tracker, a prompt with a bare number beside another word (`/bkit-ship 101 please`), and a log folder that is named `101`, which an earlier `/bkit-ship feat/101` leaves behind. Ship asks for the branch, as it should. After the answer, for example `claude/x`, it takes the feature id `101` from the prompt. It never ships a wrong branch, but it records the run under the wrong feature, or it stops with exit 3. This was so before the directed fix. It breaks the limit "Ship never starts on a bare number" and the new sentence in `.bkit/core/.bkit/workflows.md` that a bare number is never read as a feature id. The place is the `namedFid` call in `.bkit/core/engine/commands/workflow/workflows.ts:1008`.
A) Accept — the item is recorded as accepted and the build moves on; the case and the untrue sentence stay
B) Fix now — one more fix round runs before the build moves on; ship drops a bare number from the text that it searches for a feature id, with a failing test first, and `GitHub issue: 101` keeps working
Recommended: B) Fix now — step 7: it keeps the owner's answer "Q154 B" and its limit that ship never starts on a bare number
Default if unanswered: the run waits for you; taken as B when nobody can be asked
