Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4 (Groups 1–4, Tasks 1–9)

## Integration Gaps

0 — all cross-group contracts align:

- **Group 1 ↔ Group 2 (pre-push hints vs widened ask tier):** `.bkit/templates/.husky/pre-push` and `.husky/pre-push` recommend `git commit --allow-empty -m "chore: trigger CI" && pnpm bkit branches push --mode=feature`, which triggers neither ask nor deny on any of the five hosts (parsed hooks ignore non-`git` commands; Claude and OpenCode globs do not match `git commit ...` or `pnpm bkit branches push`).
- **Group 2 ↔ Group 3 ↔ Group 4 (Codex hold-once, retired Claude allow row, migration & takeover):** Task 4's Codex driver (`result.verdict === "deny" || result.verdict === "hold"`) pairs cleanly with Task 6's `RETIRED_DRIVER_HASHES[".codex/hooks/bkit-guardrails.cjs"]` (matching `tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt`), `EDITED_DRIVER_FIXES` (`!driver.includes('"hold"')`), and Task 9's taken-over test assertion (`not.toContain('"hold"')`). Task 2's removal of `Bash(git push --force-with-lease:*)` from `.bkit/shared/.claude/settings.json` pairs with Task 6's `RETIRED_SETTINGS_ENTRIES` entry — verified end-to-end by Task 8's `bkit upgrade` pruning that row from this repo's `.claude/settings.json`. OpenCode keeps `"git push --force-with-lease*": "ask"` last so `deepMergeJson` overrides an old consumer's `"allow"` while `git push --force` / `-f` still ends on `"deny"`.
- **Group 2 ↔ Group 3 (hooks, instruction index, docs, mirrors & `dist/`):** `composeAdvice` (`.bkit/core/hooks/gateguard-engine.js`), `.bkit/instructions.md`, `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/workflows.md`, `docs/decisions.jsonl`, `docs/migrations.md`, `docs/testing.md`, `docs/deployments.md`, all rendered host mirrors, and `dist/install/write.js` agree on the widened ask tier, unchanged force-push deny, Codex hold-once delivery (with secret tier still advisory), `.agents/rules.md § Git, CI & Merges` message text, and `bkit branches push` hints.

## Previously Attempted

None (holistic attempt 1; per-group verification reports reviewed: `build-plan-verify-1-1.md`, `build-plan-verify-2-1.md`, `build-plan-verify-3-3.md`, `build-plan-verify-4-1.md`, plus `build-plan-gaps-remediate-3-2-log.md`).

## Notes

- **Diff coverage:** `tmp/bkit-diff-1019-git-rules-shell.md` has partial diff coverage due to the merge of local `dev` (`615aa9131`) at `81d171b56`; verified `#1019`'s exact net changes against `dev` via `git diff 615aa9131..HEAD` and direct file reads across all 93 changed files (9 tasks across 4 groups).
- **Fast non-lock checks run here (no test suite run per holistic Step 10):**
  - `pnpm bkit:check:dist` — exit 0.
  - `pnpm -s bkit:text:ceiling check` — exit 0 (`[bkit:text:ceiling] ok — prompts 79619, workflows 56706`, matching the merged `dev` ceiling; zero files under `.bkit/core/workflows/` or `.bkit/core/prompts/` changed in `615aa9131..HEAD`).
  - `BKIT_ENGINE_JOURNAL=off node dist/cli.js check` — exit 0 (`0 write(s) would occur.`, no mirror drift).
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` — exit 0 (no drift).
  - `git grep -n "PROHIBITED list"` across `.bkit/core/hooks/`, `.bkit/core/.codex/`, `.claude/hooks/`, `.codex/hooks/`, `.cursor/hooks/`, `.opencode/plugin/`, `.agents/plugins/bkit/hooks/` — zero matches (corroborated with a known-hit `git grep` on `Git, CI & Merges` hitting `.bkit/core/hooks/gateguard-engine.js:429`).
- **Task summary (Tasks 1–9 satisfied):**
  - **TASK 1:** Exactly three hint lines updated in `.bkit/templates/.husky/pre-push` (209, 214, 246) and `.husky/pre-push` (266, 271, 303) to end in `pnpm bkit branches push --mode=feature`; no `git push` hint remains; 3 `TEST FIRST` tests (6 cases across both hooks) verified in `build-plan-verify-1-1.md`.
  - **TASK 2:** `gitAskRule` in `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/shared/.claude/settings.json`, and `.bkit/shared/.opencode/opencode.json` ask on every `git reset`, `git stash`, and non-denied `git push` (`--force-with-lease` included) while keeping force-push deny intact; all 10 `TEST FIRST` tests landed and verified in `build-plan-verify-2-1.md`.
  - **TASK 3:** `composeAdvice` ask text names `.agents/rules.md § Git, CI & Merges` and drops "PROHIBITED list"; both `TEST FIRST` tests landed and verified.
  - **TASK 4:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs` includes `crypto` and `antigravity-hook.js`, returns `hold` via `adviseOnceDelivery("codex-ask", ...)`, driver emits `permissionDecision: "deny"` for `deny` and `hold`, secret stays `additionalContext`, `noPrompt` kept for secret tier only, `codexVerdict` reads hold as `ask`; all 5 `TEST FIRST` tests landed and verified.
  - **TASK 5:** `.bkit/instructions.md` updated only in the permitted generated blocks (`guardrails-ask`, `ask-destructive-git`, OpenCode rows, removal of `allow-force-with-lease` and its `- applies:` carrier line); no drift; mirrors and `dist/` clean.
  - **TASK 6:** `tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt` created (matching `Reuse Inventory` `NEW` row); `RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, and `RETIRED_SETTINGS_ENTRIES` (12 entries) updated in `.bkit/core/engine/install/write.ts`; `docs/migrations.md` updated (new Codex driver row + row 49 lease allow entry with `Releases: up to 6.2.0`); all 5 `TEST FIRST` tests landed and verified in `build-plan-verify-3-3.md` / `build-plan-verify-4-1.md`.
  - **TASK 7:** Latest `docs/decisions.jsonl` rows for `claude-sessions-stay-in-accept-edits-with-no-shell-network-ask-row` (no "PROHIBITED list") and `guardrail-tiers-parsed-on-script-hosts-globs-on-permission-tables` (Codex hold-once, widened ask tier) appended; `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/workflows.md`, `docs/testing.md`, and `docs/deployments.md` updated with no remaining doc calling Codex's ask tier an advisory.
  - **TASK 8:** `dist/install/write.js` and mirrors (`.bkit/providers.md`, `.bkit/workflows.md`, `.claude/settings.json`, `.codex/hooks/bkit-guardrails.cjs`, `.opencode/opencode.json`, etc.) rebuilt and clean under `bkit:check:dist`, `bkit check`, and `bkit:text:ceiling check`.
  - **TASK 9:** Takeover of TASK 6's `write.test.ts` test (`an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command`) updated line 654 to `.not.toContain('"hold"')`, preserving the genuine 6.2.0 fixture and verifying replacement, empty warning, and idempotency (`build-plan-verify-4-1.md`).
- **Decision records:**
  - `docs/plans/202611/logs/1019-git-rules-shell/build-decision-1-1.md`: accepts the Group 2 Task 2 edge-case gap (Claude Code and OpenCode global-option globs also asking on commit/grep text after a git global option). `bkit decisions answers` reports `by: owner`, `assumed: false`, `Accept`, while the record body explicitly notes it is the orchestrator's answer under the owner's away rule — `assumed, not the owner's acceptance` — so no gap is logged here and the owner reviews it in the wave report.
  - `docs/plans/202611/logs/1019-git-rules-shell/build-decision-1-2.md`: authorised the Group 3 remediation round leading to takeover TASK 9 (waives no gap).
- **Test-first audit notes from per-group reports (no gaps):**
  - **Unproven (Group 2, `build-plan-verify-2-1.md`):** 4 Task 2 `index.integration.test.ts` tests and 1 Task 4 `index.integration.test.ts` test whose names contain escaped backticks (plan parser truncation, recorded in `.bkit/friction.jsonl` `1019-plan-test-names-with-escaped-backticks-read-as-missing`).
  - **Already landed (Group 2, `build-plan-verify-2-1.md`):** Task 4 `guardrails-parity.integration.test.ts` `the Codex hook still denies a force push on every call` and `the Codex hook keeps an .env read advisory` (both pin existing behaviour).
  - **Taken over (Group 4, `build-plan-verify-4-1.md`):** Task 9 took over Task 6's `write.test.ts` `an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command`; satisfies Task 9 `DONE WHEN` and its `Derived Test Matrix` rows.
- **Mandatory checks:** All 25 `Derived Test Matrix` rows map to implemented `DONE WHEN` / `TEST FIRST` tests; all 6 `Documentation Updates` rows are done; `.agents/docs.md` requires no new row; `docs/observability.md` does not apply (no logging change).

## Identified Gaps Log

None
