Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202611/985-install-settings-merge-plan.md

**Q1 — Task 10 C2-3 [scripts/secrets/bkit-rotate-gh-token.sh:146]:** The owner's token rotation script runs each sibling checkout's own `scripts/secrets/bkit-secrets.mjs` with the owner's `gh` login, right after it writes the new token into every sibling `.bkit/.env`, so a repo cloned only to read gets its code run with that login. The script came into this branch through the `origin/dev` merge and is not part of this feature's work; it is a sensitive file and the owner's own script, and the fix needs the owner to choose which checkouts the rotation may trust. In-goal findings went from 1 in round 1 to 2 in round 2. Should this build leave it to the owner as a recorded deferral instead of fixing it here?
A) Accept — the item is recorded as accepted and the build moves on; the finding is kept as an out-of-goal deferral row for the owner
B) Fix now — one more fix round runs before the build moves on; it edits the owner's sensitive script without his choice of trusted checkouts
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only the owner can approve or decline a change to his sensitive script, and this build's plan does not name it
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q2 — Task 11 C1-5 [.bkit/core/engine/install/write.ts:839]:** The one-line folding this build added strips ASCII line breaks from a hook command, event key or held value taken from the person's file, but it leaves Unicode line and paragraph separators (U+2028, U+2029) and the C1 control codes (U+0080 to U+009F, including U+0085) in place, so a planted hook command can still put a line break into the agent checklist and `.bkit/advisories.md`. In-goal findings went from 1 in round 1 to 2 in round 2. Should this build fold those characters too?
A) Accept — the item is recorded as accepted and the build moves on with the gap open
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: the folding this build added is incomplete, which is incorrect behaviour in this build's own code, and the fix has a failing test already named
Default if unanswered: the run waits for you; taken as B when nobody can be asked

Owner (2026-12-20):
> Q1: Accept it
> (relayed by the manager word for word; option A)
