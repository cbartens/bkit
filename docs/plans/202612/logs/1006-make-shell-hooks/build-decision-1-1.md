Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1006-make-shell-hooks-plan.md
Group: 6
Verify attempt: 2

**Q2 — Task 19:** The hook fix is in and behaves correctly, but the five installed copies of the guardrails hook (`.claude/hooks/bkit-guardrails.cjs`, `.codex/hooks/bkit-guardrails.cjs`, `.cursor/hooks/bkit-guardrails.cjs`, `.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.opencode/plugin/bkit-guardrails.js`) were written before the formatter reflowed the `xargs` line in the source, so they differ from the source only in line wrapping. `pnpm bkit check` reports drift and four mirror-matches-template tests in `guardrails-cursor.integration.test.ts` fail.
A) Accept — the gap is recorded as accepted and the build moves on with the copies out of date; the drift tests stay red until someone regenerates them.
B) Fix now — one more fix round runs: a new task regenerates the copies from the committed source and the four drift tests are its red-then-green proof.
Recommended: B) Fix now — it is a mechanical regeneration, and the Step 12 test gate would otherwise fail on the same four tests.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 23:** Same cause for the `env` line: the installed copies keep the old wrapping while the source has it on one line, so "all rendered guardrails mirrors are refreshed" is not met.
A) Accept — the gap is recorded as accepted and the build moves on with the copies out of date.
B) Fix now — one more fix round runs: the same regeneration task covers this gap.
Recommended: B) Fix now — one regeneration closes both gaps.
Default if unanswered: the run waits for you; taken as B when nobody can be asked
