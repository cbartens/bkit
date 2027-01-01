Verdict: FAIL
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
BLOCKED — Gap 1: move latestProgress to latest-progress.ts — the move is made and staged, but conventions.test.ts fails 'each export a command, and every exported command is in COMMANDS (reachable)' with 'commands/workflow/latest-progress.ts: exports no command'; it passes only with one HELPER_SOURCES entry, path.join("commands", "workflow", "latest-progress.ts"), in .bkit/core/engine/commands/conventions.test.ts, a per-file opt-out in a check that no recorded decision approves (Fix code not gates forbids it without one), so it was not added; pnpm bkit:graph:check is green, check-at HEAD needs the caller's commit
Gap 2 red before the fix (status.test.ts at the time, now latest-progress.test.ts): 'exits 3 on a directory' threw EISDIR from readStatusRows (exit 1 on the CLI); 'on a link to itself' and 'on a byte that is not UTF-8' failed with 'expected +0 to be 3'. Already exit 3 before the fix: a line that is not JSON.
DONE — Gap 2: status progress exits 3 on an unreadable or invalid status.jsonl — directory, self-link and non-UTF-8 now exit 3, a missing file still prints nothing (.bkit/core/engine/commands/workflow/latest-progress.ts)
DONE — Gap 3: test for two debug-failure-remediate rows — pins the newer row with Attempt 2, today's behaviour (.bkit/core/engine/commands/workflow/step-table.test.ts)
BLOCKED — Holistic gate: not run; conventions.test.ts is red for Gap 1 until its HELPER_SOURCES entry is approved, so the gate cannot exit 0
