Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 10, 12, 13
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-4-1.md` (attempt 1): CONCERNS, 5 gaps, Tasks 12 and 13. Since then `build-plan-gaps-remediate-4-1-log.md` (commit 8d03a3298) fixed the Task 9 providers.md / security.md wording and the Task 10 `tsx` forms; the owner's hand-applied patch (commit 3eebb5e7e, refusals in `build-host-refusals-4-1.md`) removed the 8 leading-`*` rows; commit 1ae85dc3f restored a backtick in the Cursor record row. The Task 9 test-order gap and the Task 11 Cursor headline gap stay open (routed to fix tasks by the run manager).

## Notes

- Partial diff coverage: `build-diff-4-2.md` shows 20 of 111 files over `8e503f72b...HEAD` (a span that includes a `dev` merge), so the group was judged from commits 8369d9cce, 8d03a3298, 3eebb5e7e and 1ae85dc3f, the current tree and local test runs. No `bkit-text-ceiling.json` change is in the group.
- Local run (2026-12-20, by file): `guardrails-tiers.test.ts`, `shell-permissions.test.ts`, `host-permissions.test.ts`, `files.integration.test.ts`, `settings-ask-rules.test.ts`, `opencode.integration.test.ts`: 175 passed, 1 failed (the Task 9 planned test, ReferenceError). `settings-ask-rules.test.ts` `.claude/settings.json has no curl/wget ask row` now passes. `guardrails-parity.integration.test.ts` was not re-run; its results come from `build-tests-green-4-2.md` (109 passed, 1 failed: the Task 11 test on the Cursor `user_message`; the Task 9 `"$B"` and record tests pass).
- Task 10: the installed `.claude/settings.json` holds 240 owner-answer ask rows, none starting with `*`, 96 of them `tsx` forms; `.opencode/opencode.json` holds 240 ask globs, the last at entry 240, all before the first deny glob at 241 (Task 6 order holds). A probe script over both files (`/private/tmp/claude-501/s/094979892417/scratchpad/probe-tsx.mjs`, phrase built inside the file) found every bare, relative, quoted absolute, `node …/cli.js`, `tsx`, `pnpm tsx`, `pnpm exec tsx` and `npx` form asked on both hosts, with and without `cd … &&`, in both flag spellings, and no ask for the `echo`, `git commit --allow-empty -m`, `gh issue comment --body` and `printf` quote-only commands. The providers.md Owner answers row and `"$B"` paragraph describe the anchored rows and Cursor's `sessionStop` state with no issue number (`rg '#1289|#1282|issues/12'` on the source finds none). `.bkit/core/.bkit/providers.md` § Guardrails and the rendered `.bkit/providers.md` match.
- Task 9: `MANAGED_OWNER_ASK_HOSTS = ["claude"]` (`.bkit/core/hooks/guardrails-tiers.js:1297`) gates the managed-run refusal and `PROMPTING_HOSTS` is unchanged; the record row reads `ran silently` / `refuse` with the field-test facts; decision row `1234-cursor-keeps-managed-run-owner-answer-refusal` exists. Open: the planned test's declaration order, and the two docs in the third gap.
- Task 11: `composeAdvice` gives the owner-answer text on Claude and the Cursor `agent_message`; `.bkit/instructions.md` has `guardrails-ask-owner-answer` and the `guardrails-ask` fires line names the production tier only. Open: the Cursor `user_message` literal.
- Tasks 12 and 13: unchanged since attempt 1; their planned tests pass. Decision row `1234-owner-answer-ask-rows-anchored-on-bkit-program-forms` exists for Tasks 10 and 13.
- Decision records: `build-decision-1-2.md` (Q1-Q4 `Fix now`, recorded by the owner's own command) directs Tasks 9, 10, 11 and 13; `build-decision-1-1.md` covers plan review only. Neither accepts any open gap.
- Test-first audit (`build-tests-green-4-2.md`, Enforced: true, Gaps: 2): both gaps carry `Fixable: true` and stand. Taken over: the same eight entries attempt 1 judged (Task 9 from Tasks 1 and 3; Task 10 from Tasks 8, 2 and 7); each line diff matches its task's DONE WHEN, apart from the Task 9 test's declaration order. No `Unproven`, `Updated tests` or `Already landed` entries.
- The Task 2 planned test owned by takeover Task 14 (group 5) is outside this group.
- The gap log entries were added with the Edit tool, not `echo >>`, because they quote the owner-answer phrase, which this run's rules bar from any Bash command line.

## Identified Gaps Log

Gaps: 3
TASK 9: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity` — not-green (still `ReferenceError: Cannot access 'classifyShell' before initialization`: the planned test's new Cursor lines call `classifyShell` before its `const { classifyShell } = loadParts(...)`; the code under test gives the expected Cursor managed-run hard deny; routed by the run manager to a fix task at the decision pause) — Fixable: true
TASK 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the owner-answer ask reason names an owner answer, not a production command` — not-green (cursor chat: `user_message` still reads "bkit Cursor guardrails: confirm this production command (...)" from the literal in `decideShell` `case "ask"` of `.bkit/core/.cursor/hooks/bkit-guardrails.cjs:115`, unchanged since group 4 started; the owner approved that change on 2026-12-20, plan `Sensitive-file changes` line 136; routed by the run manager to a fix task at the decision pause) — Fixable: true
TASK 9: two docs still describe the owner-answer verdict as before Task 9, against DONE WHEN "No doc says Cursor asks or prompts for an owner answer in a chat or a workflow" and the `Documentation Updates` row for `.bkit/instructions.md`: `.bkit/core/.bkit/prompts.md:487` (rendered `.bkit/prompts.md:487`) Guardrails row says "the owner-answer ask (`decisions apply --by=owner`, eight generated `permissions.ask` rows) fires in every mode on Claude and Cursor" (Cursor now refuses in a bkit-manage run and runs no bkit hook today; the eight-row count is also stale after Task 10's 240 anchored rows), and the `.bkit/instructions.md` `guardrails-decisions-owner` entry's fires line names only "Codex, OpenCode, Antigravity" as the hosts that get the managed-run refusal, leaving out Cursor. Fix within the decided direction: reword both to match `.bkit/core/.bkit/providers.md:323` (Owner answers row), then re-render the mirrors — Fixable: true

