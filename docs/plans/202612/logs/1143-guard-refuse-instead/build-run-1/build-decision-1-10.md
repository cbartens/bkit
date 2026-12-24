Question: VERIFY_GAPS
From: holistic
Pause step: 10
Plan: docs/plans/202612/1143-guard-refuse-instead-plan.md
Holistic attempt: 3

**Q2 — Task 35 (broke Task 14):** the new rule that treats `git checkout <name>` as a possible file restore makes the generated-permissions check think `git checkout feature-branch` is a hard deny, when the table says it is allowed. Four tests in `.bkit/core/engine/install/shell-permissions.test.ts` fail, one of them on Task 14's done-when list. The shipped permission files are not affected; only the check that compares them to the guard's verdict reads the wrong answer, because it passes the guard no list of tracked files (`.bkit/core/hooks/guardrails-tiers.js:447-451`, `.bkit/core/engine/install/shell-permissions.ts:453`).
A) Accept — the gap is recorded as accepted and the build moves on; four tests stay red.
B) Fix now — one more fix round runs: the check gives the guard what it needs to tell a branch from a tracked file, the four tests pass with their assertions unchanged.
Recommended: B) Fix now — it is a regression this run introduced and it leaves a red test in the suite.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 6 (Codex advisory text):** `bkit check` still tells every Codex user that `.env` shell reads "stay advisory: the command runs with a note". Since Task 6 the first such read is refused and the identical retry runs. The sentence is in `.bkit/core/engine/install/modules/codex.ts:244`; Task 31 already corrected the same claim in `providers.md`.
A) Accept — the gap is recorded as accepted and the build moves on; users keep reading the old description.
B) Fix now — one more fix round runs: the sentence is reworded to the refuse-once behaviour and `dist/` is rebuilt.
Recommended: B) Fix now — it is one sentence and it tells users the wrong protection level.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q4 — Task 43 (deadline refusal bypassed by an earlier refuse-once):** when a long chained command runs out of analysis time, the guard is meant to refuse it for its unread tail. If an earlier part of the chain is itself a refuse-once command (`git push origin feat`, `cat .env`, a consumer refuse-once prefix), that earlier verdict wins, so the identical retry runs with the unread tail never checked, force push to `main` included (`.bkit/core/hooks/guardrails-tiers.js:1632-1663`, `.bkit/core/hooks/guardrails-retry.js:97`). A probe confirmed it.
A) Accept — the gap is recorded as accepted and the build moves on; a long command with a refuse-once opener can hide an unchecked tail.
B) Fix now — one more fix round runs: a deadline hit is decided before the refuse-once and secret-read verdicts, with a chained case added to the Claude parity test.
Recommended: B) Fix now — it defeats the deadline refusal Task 43 exists to add, and it follows the ordering Task 36 already used.
Default if unanswered: the run waits for you; taken as B when nobody can be asked
