Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 6: old driver shape and hold handling from .bkit/core/.codex/hooks/bkit-guardrails.cjs (driver below bkit:end) and git show 7f6cdbdad:.codex/hooks/bkit-guardrails.cjs:2344
SOURCE — TASK 6: fixture tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt is a CREATE of the task, not written by me; the three Codex tests fail until the code step adds it
WROTE — TASK 6: `.bkit/core/engine/install/write.test.ts` `an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command`
WROTE — TASK 6: `.bkit/core/engine/install/write.test.ts` `an edited Codex driver is kept and gets a printed fix`
WROTE — TASK 6: `.bkit/core/engine/install/write.test.ts` `an edited Codex driver that already handles hold is kept with no warning`
WROTE — TASK 6: `.bkit/core/engine/install/write.test.ts` `removes the retired force-with-lease allow row and keeps the person's entries`
WROTE — TASK 6: `.bkit/core/engine/install/write.test.ts` `shipped list holds mcp__claude_ai_Linear__* for .claude/settings.json permissions.allow`
