Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1177-build-challenge-judge-plan.md
Group: 3
Verify attempt: 2

**Q1 — Task 7:** The security reviewer prompt lost its instruction to check the rest of the OWASP Top 10 when the fix round cut words to stay under the text ceiling, so it no longer looks for cryptographic failures, misconfiguration, insecure design or logging failures. Should the build restore that instruction in one more fix round? The plan only marks findings against the goal; it never set out to narrow what the security reviewer looks for. The fix restores the line "The rest of the OWASP Top 10." in `.bkit/core/prompts/bkit-build-challenge-2.md` step 6 and its `.bkit/instructions.md` entry, cuts the same number of words elsewhere so `scripts/gate/bkit-text-ceiling.json` stays unchanged, then re-syncs and re-renders so `bkit check` stays clean.
A) Fix now — one more fix round runs before the build moves on
B) Accept — the item is recorded as accepted and the build moves on
Recommended: A) Fix now — the cut silently narrows the security review, which the plan never asked for, and the fix is small and mechanical
Default if unanswered: the run waits for you; taken as A when nobody can be asked
