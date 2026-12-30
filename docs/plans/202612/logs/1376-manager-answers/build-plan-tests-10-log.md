Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 28: the verify pause header `Plan: docs/plans/{YYYYMM}/{FID}-plan.md` and `Task {N}` titles from .bkit/core/workflows/bkit-build.md:229
SOURCE — TASK 28: `guardFiles` on an answer row from .bkit/core/.bkit/jsonl.md:471
SOURCE — TASK 28: hook source and hook test names from .bkit/core/hooks/preflight-tracker.sh:1 and .bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts:1
SOURCE — TASK 31: the debug command's question `Q1 — Sensitive file: {file}` from .bkit/core/workflows/bkit-debug.md:696
SOURCE — TASK 31: the mcp-servers and allowed-domains blocks from .agents/context.md:118 and :136
WROTE — TASK 28: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager compares the cases when only the plan task of the question names a guard file`
WROTE — TASK 28: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager compares the cases when the question names a hook test without its folder`
WROTE — TASK 28: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager compares the cases when the question names a hook source that no list names`
WROTE — TASK 28: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager keeps an unrelated question when a case of the branch changed, and refuses the guard task's`
WROTE — TASK 28: `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager compares the cases for a hook source by any name and stores the guard files`
WROTE — TASK 28: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=owner stores the guard files that the question names`
WROTE — TASK 28: `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix gives FAIL when only the plan task of the question names the guard file and a case went`
WROTE — TASK 28: `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix that names a hook test without its folder gives FAIL when a case went`
WROTE — TASK 28: `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix that names a hook source no list names gives FAIL when a case went`
WROTE — TASK 28: `.bkit/core/engine/commands/workflow/summary.test.ts` `the summary takes the guard files from the answer's row and not from the question's words`
WROTE — TASK 31: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an edit of the mcp-servers block stays with the owner`
WROTE — TASK 31: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an edit of the network allowlist stays with the owner`
WROTE — TASK 31: `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager refuses an edit of the network allowlist`
WROTE — TASK 31: `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager refuses an edit of the mcp-servers block`
WROTE — TASK 31: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a question or a reason that names .agents/context.md`

Existing tests touched (file, name, old and new input):

- `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix that names only a hook test no list knows gives FAIL when a line of it goes`: shared helper `summariseFix` row had no `guardFiles`; now `guardFiles: [target]`.
- `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix that names the shell lexer gives FAIL when a case went`: through `summariseFix`, the same change.
- `.bkit/core/engine/commands/workflow/summary.test.ts` `an edit guard fix gives FAIL when a line of its test went`: through `summariseFix`, the same change.
- `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix gives FAIL when a line of a host's hook command test went`: through `summariseFix`, the same change.
- `.bkit/core/engine/commands/workflow/summary.test.ts` `workflows summary keeps the guard FAIL after debug is started again`: debug row had no `guardFiles`; now `guardFiles: [guard]`.
- `.bkit/core/engine/commands/workflow/summary.test.ts` `an owner answer to a different question with the same title keeps the guard check of an earlier run`: owner rows had no `guardFiles`; the `shell-lex.js` row now holds that path and the same-guard row holds `[guard]`; the unrelated row holds none.
- `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix approved before a restart is still checked when workflows start moved its question away`: unchanged: it has no hand-written answer row, `decisions apply` writes them all.
- `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a reason that names the network allowlist`: question title `Task 2 gap in \`.agents/context.md\``; now `Task 2 gap in \`src/retry.ts\``.
- `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an edit of the network allowlist stays with the owner (takeover)`: old: `.agents/context.md` alone is `manager` for `Fix now` and a plan review's `Accept`; new: `owner` for both, and `.agents/rules.md` does not match.
- `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager refuses an edit of the network allowlist (takeover)`: old: `.agents/context.md` without the block is accepted (exit 0, one row); new: refused (exit 7, no row), and the accepted control is `scripts/gate/bkit-text-ceiling.mjs`.

Restored to their committed lines, and need a takeover (the input change was refused by the finish step):

- `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager-approved guard fix that changed a must-block case gives FAIL`: restored; the row needs `guardFiles: [guard]`.
- `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix that names only a case file or the hook folder gives FAIL when a case went`: restored; the row needs `guardFiles: [target]`.
- `.bkit/core/engine/commands/workflow/summary.test.ts` `an earlier manager answer whose reason alone names a guard file does not fail the next summary`: restored; the debug row needs `guardFiles: [guard]`.
