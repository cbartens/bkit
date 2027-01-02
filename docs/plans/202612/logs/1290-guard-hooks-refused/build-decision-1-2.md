Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1290-guard-hooks-refused-plan.md
Group: 1
Verify attempt: 2

**Q2 — Task 1 — Antigravity plan file path:** Nobody has yet found where the Antigravity App's `/swarm` coordinator writes its plan file, because finding it needs a person working in the app; no headless route exists. Without that path, GateGuard (the hook that holds a first edit outside the repo once) keeps holding Antigravity's own plan writes once, while Claude's are now let through. The plan's limits say an unproven host path comes back to you. Accept leaving Antigravity without the exemption for now, or have a person run the probe so a fix task can add it? A person would: install this build into a scratch Antigravity workspace with synthetic files, start `/swarm` on a small task, find the coordinator's `plan.json` on disk, and record its absolute path and the app version in `.bkit/core/.bkit/providers.md` (exact steps are in `build-plan-tasks-1-log.md`).
A) Accept — the gap is recorded as accepted; Antigravity plan writes stay held once and the build moves on
B) Fix now — one more fix round runs before the build moves on: after a person records the path, a new task adds the Antigravity exemption with its test
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can decide whether to wait for a person in the app or ship without the Antigravity exemption
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q3 — Task 1 — Cursor subagent payload:** Nobody has checked live whether a Cursor subagent's hook calls carry the parent's conversation id plus a field that tells them apart, because the only `cursor-agent` on this machine is a different product (Grok Build 2.0.25), not Cursor. Cursor's published hook docs name `subagent_id` only on the subagent-start hook, not on shell or tool calls. Until it is checked, Cursor's refused-once holds stay keyed per conversation, so a Cursor subagent can still inherit its parent's hold. Accept leaving Cursor unchanged for now, or have a person run the probe in Cursor so a fix task can follow?
A) Accept — the gap is recorded as accepted; Cursor stays keyed per conversation and the build moves on
B) Fix now — one more fix round runs before the build moves on: after a person records the Cursor payload, Task 5 is built from the result
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can decide whether to wait for a live Cursor check
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q4 — Task 2 — example-file repeat reads untested:** The change that stops ReadGuard logging `.env` reads works, but nothing tests the other half of your Q29 A limit: that reading an example file such as `.env.example` twice still gets the repeat-read note. The plan says an existing test covers it; none does. Add that test now?
A) Accept — the gap is recorded as accepted and the build moves on with the example-file case untested
B) Fix now — one more fix round runs before the build moves on: a test reads `.env.example` twice on every host in `readguard-parity.integration.test.ts` and expects the note on the second read
Recommended: B) Fix now — step 1: your Q29 A limit keeps repeat detection on example files, and leaving it untested is an incomplete change
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q5 — Task 3 — other outside-repo edits still held, no named test:** Claude's plan-file writes are no longer held, and the plan's check that every other outside-repo edit on Claude is still held once rests on a named test that was never written; today it is only one assertion inside the new plan-mode test. Add the named test now?
A) Accept — the gap is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on: `gateguard-claude.integration.test.ts` gets `other out-of-repo edits are still held once`, which shows a Claude write outside the repo and outside `~/.claude/plans/` is refused once and its retry runs
Recommended: B) Fix now — step 1: the exemption must stay narrow, and the plan's own completion check names this test
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q6 — Task 4 — parent's retry still runs, no named test:** Codex subagents now get their own refused-once hold, and the plan's check that the parent's identical retry still runs rests on a named test that was never written; today it is only the last assertion inside the new subagent test. Add the named test now?
A) Accept — the gap is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on: `codex-hook-commands.integration.test.ts` gets `the parent's identical retry still runs`, which shows the parent's `cat .env` is held once and its identical retry is not denied
Recommended: B) Fix now — step 1: the plan's own completion check names this test, and a regression here would block the parent's legitimate retry
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q7 — Task 5 — Cursor subagent test not written:** The planned Cursor test (a subagent's first `cat .env` is held after the parent's hold) was never written, because it needs a Cursor field that tells a subagent from its parent, and the plan forbids guessing one. It can only be written once Q3's live check finds such a field. Accept that it stays unwritten, or keep it open for a fix round?
A) Accept — the gap is recorded as accepted and the build moves on without the Cursor test
B) Fix now — one more fix round runs before the build moves on, which can write the test only if Q3's check has found a field
Recommended: A) Accept — step 3: Cursor's published hook docs name no subagent field on shell calls, so the test cannot be written without a guess the plan forbids; Q3 decides whether a live check changes that
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q8 — Task 5 — Cursor change neither made nor proved unneeded:** Task 5 is finished only if Cursor gets the per-subagent hold, or if a check proves Cursor has no field to key it on. Neither happened: Cursor was never checked, and "not checked" is not "proved absent". The task says to stop and ask you in this case. Accept closing Task 5 with Cursor unchanged and the gap written down, or keep it open?
A) Accept — the gap is recorded as accepted; Task 5 closes with no Cursor code change and the build moves on
B) Fix now — one more fix round runs before the build moves on, building Task 5 from Q3's live check
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can decide whether Cursor ships unchanged without a live check
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-26, via manager):
> Q162 B, Q163 B, Q164 B
