Verdict: CONCERNS
Failures: 5
Fixable: true
Tasks: 12, 13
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

None

## Notes

- Partial diff coverage: `build-diff-4-1.md` shows 20 of 111 files and spans a `dev` merge, so the group was judged from `git diff 8369d9cce^ 8369d9cce` (the group 4 code commit), the current tree and local test runs.
- Local run (2026-12-20, by file): `guardrails-tiers.test.ts`, `shell-permissions.test.ts`, `host-permissions.test.ts`, `files.integration.test.ts`, `settings-ask-rules.test.ts`: 125 passed, 2 failed (the Task 9 planned test, and `settings-ask-rules.test.ts` `.claude/settings.json has no curl/wget ask row`). `guardrails-parity.integration.test.ts` was not re-run (186 s); its results come from `build-tests-green-4-1.md` (Task 9 record and `"$B"` tests pass, the Task 11 test fails).
- Task 12: hard deny with the own-call fix lands before the managed-run refusal in `classifyShell`; both planned tests pass.
- Task 13: `verifyShellPermissionParity` takes `extraAsk` and runs `QUOTE_ONLY_OWNER_ANSWER_COMMANDS`; the planned test passes and the generated rows report no finding. The decision row `1234-owner-answer-ask-rows-anchored-on-bkit-program-forms` exists (`decided.by: owner`).
- Task 9: `MANAGED_OWNER_ASK_HOSTS = ["claude"]` keeps `PROMPTING_HOSTS` for other tiers; the providers.md record row reads `ran silently` / `refuse (needs the hook file to load)`. The decision row `1234-cursor-keeps-managed-run-owner-answer-refusal` exists, so the earlier BLOCKED line about it is resolved.
- Task 10: generated rows (from `buildClaudeShellPermissions` / `buildOpencodeShellPermissions`) give `ask` on both hosts for bare, `./node_modules/.bin/bkit`, absolute, quoted absolute, `node …/dist/cli.js`, `node --import tsx …/cli.ts`, `pnpm bkit`, `pnpm exec bkit`, `npx bkit`, each also after `cd … &&`, in both flag spellings. The `tsx`, `pnpm tsx` and `pnpm exec tsx` program words with a `…/cli.ts` script get no row on either host, against the DONE WHEN's "`node …/cli.ts` through `tsx`"; that is logged as a Task 10 gap (re-checked at the coordinator's request).
- Decision records: `build-decision-1-2.md` (Q1-Q4 `Fix now`, recorded by the owner's own command) directs Tasks 9, 10, 11 and 13; `build-decision-1-1.md` covers plan review only. The plan's `Sensitive-file changes` line 136 approves the `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` change Task 11 needs, so the Task 11 gap is Fixable: true.
- Test-first audit (`build-tests-green-4-1.md`, Enforced: true): both of its gaps carried Fixable: true and stand. Taken over: Task 9 `guardrails-tiers.test.ts` (from Task 1: adds the Cursor managed-run refusal and chat ask; matches the DONE WHEN, but its new lines use `classifyShell` before declaring it), Task 9 parity `"$B"` test (from Task 1) and record test (from Task 3: Cursor expects `refuse` and a result other than `not run`), Task 10 `the generated permissions carry only …` (from Task 8), `writes the decisions apply --by=owner ask row for every CLI form` and `generated host patterns match classifyShell …` (from Task 2: anchored rows; `"$B"` gets `allow` from the Claude rows, per the owner's kept `$B` trade) and the `host-permissions.test.ts` and `files.integration.test.ts` tests (from Tasks 7 and 2). Each line diff matches its task's DONE WHEN. No `Unproven`, `Updated tests` or `Already landed` entries.
- The Task 2 planned test `writes a prompt prefix rule for Codex and an ask glob for OpenCode …`, which Task 10's change breaks, is owned by takeover Task 14 in group 5, not a group 4 gap.
- The gap log entries were added with the Edit tool, not `echo >>`, because they quote the owner-answer phrase, which this run's rules bar from any Bash command line.

## Identified Gaps Log

Gaps: 5
TASK 9: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity` — not-green (ReferenceError: Cannot access 'classifyShell' before initialization at line 1432; the planned test calls `classifyShell` before its `const { classifyShell } = loadParts(...)`; the code under test gives the expected Cursor managed-run hard deny, so a takeover task moves the declaration above its first use) — Fixable: true
TASK 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the owner-answer ask reason names an owner answer, not a production command` — not-green (cursor chat: `user_message` reads "bkit Cursor guardrails: confirm this production command (bkit decisions apply --by=owner)." from the literal in `decideShell` `case "ask"` at `.bkit/core/.cursor/hooks/bkit-guardrails.cjs:115`; the owner approved that change on 2026-12-20, plan `Sensitive-file changes` line 136, so the code step adds the owner-answer headline when `v.id === "decisions-apply-owner"` and nothing else in that file) — Fixable: true
TASK 9: docs still say Cursor asks for an owner answer in a chat or workflow, against DONE WHEN "No doc says Cursor asks or prompts for an owner answer in a chat or a workflow": `.bkit/core/.bkit/providers.md:323` Owner answers row ("Cursor: the hook asks in a direct chat and a workflow", with no word that Cursor runs no bkit hook while `.cursor/hooks.json` names `sessionStop`), `.bkit/core/.bkit/providers.md:356` `"$B"` paragraph ("Claude Code and Cursor ask through the hook") and `docs/security.md:22` ("asks in a chat or workflow on Cursor"). Fix within the decided direction: state the hook's `ask` verdict on Cursor together with the fact that Cursor runs no bkit hook while `.cursor/hooks.json` names `sessionStop`, so no prompt shows today (keeps Task 10's "left to the guard hook's ask (Claude Code and Cursor)" true), then re-render the mirrors — Fixable: true
TASK 10: this repo's installed `.claude/settings.json` (`permissions.ask`, 152 rows) and `.opencode/opencode.json` (`permission.bash`) still carry the 8 leading-`*` owner-answer rows and globs from group 1 (`Bash(*decisions apply --by=owner)` … `*decisions apply * --by owner *`): the regenerate kept them as non-bkit rows. In `.opencode/opencode.json` they sit at entries 239-246, after the first deny glob at 145, so the Task 6 order does not hold there: `sudo bkit` and a force push chained with an owner answer evaluate to `ask` instead of `deny`, and a quote-only `git commit --allow-empty -m` naming the phrase still gets `ask` on both hosts. `.bkit/core/engine/audits/templates/settings-ask-rules.test.ts` `.claude/settings.json has no curl/wget ask row` fails (152 rows vs 144 generated). The rows never shipped in a release (no tag contains commit 6eb030814), so no migration applies; the fix deletes the 8 stale entries from both files, covered by the approved host-permission-file entry for Tasks 10 and 13 — Fixable: true
TASK 10: the DONE WHEN (plan line 504) lists "`node …/dist/cli.js` and `node …/cli.ts` through `tsx`" among the forms that must still get `ask` from both the Claude rows and the OpenCode globs, but `askProgramForms` in `.bkit/core/engine/install/shell-permissions.ts` writes only `node */${script}` for the `cliScripts`, so no row or glob matches a `tsx` program word: `tsx …/cli.ts`, `pnpm tsx …/cli.ts` and `pnpm exec tsx …/cli.ts` (relative and absolute script paths), each also after `cd … &&`, in both flag spellings, get `allow` from `buildClaudeShellPermissions` and `buildOpencodeShellPermissions` (32 of 32 probe commands; only `node --import tsx …/cli.ts` gets `ask`). On OpenCode outside a managed run these forms run with no prompt. The fix adds `tsx`, `pnpm tsx` and `pnpm exec tsx` forms for each `cliScripts` entry (anchored, never a bare `*`, kept before the first deny glob) and adds them to the Task 10 planned test's still-ask list — Fixable: true
