Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 1, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Decision record `docs/plans/202612/logs/1358-record-owner-answers/build-decision-1-1.md` (`PLAN_REVIEW`, Q1): `Accept` by `owner` (`assumed: false`, `Owner (2026-12-27): Q186 A`).
- Test-first audit (`build-tests-green-1-1.md`): `Enforced: true`, `Verdict: CONCERNS`, `Gaps: 1`, `Unproven: 0`. No `Taken over`, `Updated tests` or `Already landed` entries.
- Task 1 satisfied: removed `decisions-apply-owner` and all owner-answer helpers/branches across `guardrails-tiers.js`, `guardrails-advice.js`, Codex and Antigravity hooks while keeping `PROMPTING_HOSTS` and all other tiers intact (`.bkit/core/.cursor/hooks/bkit-guardrails.cjs` left untouched per plan Open Questions & Assumptions). Verified unit + integration tests (`guardrails-tiers.test.ts`, `guardrails-tiers.integration.test.ts`, `guardrails-parity.integration.test.ts`, `guardrails-antigravity.integration.test.ts`): 4/4 files, 258/258 passed.
- Task 2 not satisfied (1 `Fixable: true` gap): engine changes (`shell-permissions.ts`, `opencode.ts`, `cursor.ts`, `host-permissions.ts`, `manifest.ts`, `upgrade.ts`, `uninstall.ts`) and repo permission files (`.claude/settings.json`, `.opencode/opencode.json`, `.codex/rules/bkit.rules`, `.grok/config.toml` deleted) landed cleanly, and 5/5 other unit + integration test files (`opencode.integration.test.ts`, `host-permissions.test.ts`, `index.integration.test.ts`, `uninstall.integration.test.ts`, `upgrade.integration.test.ts`) passed (447/447). Blocked by planned test `.bkit/core/engine/install/shell-permissions.test.ts` `no generated permission file holds an owner-answer row` (`not-green`, line 821 `/decisions|owner/` matches the unrelated `bkit manage end` justification `"The owner ends it."`), fixable via a takeover task narrowing the regex.
- Task 3 not satisfied (1 `Fixable: true` gap): all five `manage` prompts, `bkit-build.md` and `workflow-shape.test.ts` / `trackers.test.ts` (unit, 2/2 files, 531/531 passed) and `pnpm bkit:text:ceiling check` passed, but in `.bkit/core/workflows/bkit-ship.md:423` (and its mirrors / `bkit-ship.none.txt` snapshot) the `Run decisions answers on {FILE} and show the owner's words beside each recorded outcome.` line is indented 5 spaces inside the `- **Else**` bullet (after `end turn.`) rather than applying to the `Confirm` and `Reject` branches.
- Task 4 not satisfied (1 `Fixable: true` gap): `providers.md`, `workflows.md`, `security.md`, `decisions.jsonl` (3 superseded), `deferrals.jsonl` (3 closed), `failures.jsonl` (3 closed), `dist/**`, `bkit check` (0 writes / 0 drift), `pnpm bkit:lint:prose` (0 errors), `pnpm bkit:text:ceiling check` and `instructions.test.ts` (unit, 150/150 passed) all succeeded, but stale docs still state that bkit prompts for/refuses owner answers or merges `.grok/config.toml` (`.bkit/core/.bkit/prompts.md:488`, `.bkit/core/.bkit/README.md:328`, `docs/testing.md:973-974`, `.bkit/instructions.md`).
- Task 5 satisfied: live packed-tarball scratch-install results for Claude Code 2.1.358 (`Bypass permissions`) and Codex CLI 0.179.0 (`approvals_reviewer = "user"`, `approval_policy = "on-request"`, hooks enabled) and unrun hosts (`Antigravity, OpenCode, Cursor IDE, Grok Build`) are recorded in `.bkit/core/.bkit/providers.md` § Smooth managed runs and mirrored to `.bkit/providers.md`, with `bkit check` reporting 0 drift.

## Identified Gaps Log

TASK 2: `.bkit/core/engine/install/shell-permissions.test.ts` `no generated permission file holds an owner-answer row` — not-green — Fixable: true
TASK 3: `.bkit/core/workflows/bkit-ship.md` Confirm Assumed Items step 3 — `Run \`decisions answers\` on \`{FILE}\` and show the owner's words beside each recorded outcome.` at line 423 is indented 5 spaces inside the `- **Else**` bullet (after `end turn.`) instead of running for recorded `Confirm` / `Reject` answers; move it out of `- **Else**` and refresh `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt` and installed mirrors — Fixable: true
TASK 4: stale docs still state that bkit prompts for or refuses owner answers or writes `.grok/config.toml` — `.bkit/core/.bkit/prompts.md:488`, `.bkit/core/.bkit/README.md:328`, `docs/testing.md:973-974` (`index.integration.test.ts` and `shell-permissions.test.ts` rows), and `.bkit/instructions.md` (`guardrails-ask-owner-answer`, `guardrails-cursor-owner-ask`, `guardrails-decisions-owner`, `guardrails-owner-answer-chain`, `guardrails-owner-answer-standard-form`, `ask-decisions-owner`, `opencode-permission`) still describe the removed owner-answer prompt, refusals, ask rows or Grok TOML merge; update them and refresh mirrors with `bkit upgrade` — Fixable: true
