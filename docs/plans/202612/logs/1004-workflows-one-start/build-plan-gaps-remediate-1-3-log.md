Verdict: PASS
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/typescript-advanced-types/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
NOTE — the skill files above were read after the edits, not before them; the new tests were appended to `workflows.test.ts` with a shell heredoc, not with the edit tool; this log was created at the end, not as a stub at the start
DONE — Gap 1: TASK 3, a refused worktree setup exits 7 or 13 instead of 3 — every `CommandError` from the setup and the rebase now exits 3 with its message, the ship refusal on `dev` or `main` unchanged; two new cases red (7, 13) then green, `workflows.test.ts` 262 of 262, `workflows.integration.test.ts` 25 of 25, lock-snippet 48 passed and 5 skipped, `bkit tests changed` PASS, `bkit:generate` exit 0 (.bkit/core/engine/commands/workflow/workflows.ts)
NOTE — other exit codes, by reading: 7 outside the setup comes only from `resolveMonth` and `resolvePlanInputs`, and 13 only from `--answer-file`, each with its own meaning; a thrown 3, 4, 5, 14 or 80 already exits 3
NOTE — `EXIT.USAGE` (2): the `start` handler still rethrows it before `releaseStartLock`; the setup's usage checks now exit 3, and no input was found that reaches another usage throw while the lock is held (`commitDirtyCoreLedgers` gets engine-built values only), so no change
NOTE — corrected the shifted `wf:N` references in `build-start-conditions.md`
