build verify: attempt 2 of 2

## Progress

Problems after each round: 4 → 2
Group gate failures after each round: ? → 2
Code changed: unknown
Strategy: STANDARD → next STANDARD
Minutes per round: 23
Trend: unknown
Also red on base d1e2bed89e2ca821a876b59f5c604007a7f1bfc3: 2 of 2 (local run)

**Q1 — Verify:** decide the items below instead of another round? The gate ran in only some of the rounds (not run → ran), so their counts cannot be compared.
A) Try again — the gate runs again first; a fix round runs only if it is still red
B) Stop — the run ends here with a handover; the next run resumes here
Recommended: B) Stop — all 2 failing tests fail on `dev` too, so no round here can fix them. Fix `dev`, then resume. If the gate is still red after `dev` is fixed and the run resumed, the rest comes from this branch, and the gate re-run on resume shows it.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

---

Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1143-guard-refuse-instead-plan.md
Group: 3
Verify attempt: 2

Stopped by the owner (headless); run stays IN_PROGRESS. /bkit-build 1143 resumes at this pause.
