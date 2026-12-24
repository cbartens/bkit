Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 45, 46, 47
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 14

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Mode `Group`: tasks 43-47 judged against `build-diff-14-1.md` (hook sources `guardrails-retry.js`, `gateguard-engine.js`, `guardrails-tiers.js`, `guardrails-shell.js`; `guard.ts`, `local-asks.ts`, `upgrade.ts`; four test files; `docs/data-schema.md`; and the expected `pnpm bkit:generate` refresh of the five host mirrors, `dist/` and `.bkit/version`).
- Task 43: `holdOrRetry` (`.bkit/core/hooks/guardrails-retry.js:96-97`) returns `{ allow: false }` for `entry.rule === "analysis-deadline"` before it touches the hold-once store, so a repeated deadline hit is never an allowed retry. All five drivers send every `refuse-once` shell verdict through `holdOrRetry` with `rule` set to the verdict id: Claude (`.bkit/core/.claude/hooks/bkit-guardrails.cjs:115`, `rule: v.id` at `:126`), Codex (`.bkit/core/.codex/hooks/bkit-guardrails.cjs:111`, `:121`), Cursor (`.bkit/core/.cursor/hooks/bkit-guardrails.cjs:97`, `:102`), Antigravity (`.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs:129`, `rule: tier.id` at `:140`) and OpenCode (`.bkit/core/.opencode/plugin/bkit-guardrails.js:134`, `rule: v.id` at `:139`). The OpenCode plugin has no hold path of its own (its other `holdOrRetry` call, `:89`, is `webfetch` with `rule: "fetch"`). The rendered `holdOrRetry` change is in all five guardrails hooks and all five gateguard hooks. An identical retry whose analysis passes is classified again, so it gets the verdict its parsed text earns. DONE WHEN met in the code; one gap logged (the refusal text still promises the retry runs).
- Task 44: the cursor is now `{ lines, extra }` and moves only past counted lines (`guard.ts:124-139`); `docs/data-schema.md:65` and the `rollupGuardRetries` comment describe it. DONE WHEN met for the `--since` case; one gap logged for the unparsable-`at` case the task names and for the field column.
- Task 45: `package.json` is `unshift`ed to the front of `writes` (`local-asks.ts:195`), every write goes through `writeAtomic` (temp file plus `renameSync`), the first failed write returns `failure` and moves the unwritten files' entries to `kept`, and `upgrade.ts:816-820` prints the failure with `console.error` after the moved and kept lines instead of throwing. Satisfied.
- Task 46: `codexRuleFiles` reads every `.codex/rules/*.rules` file (sorted), `stripPromptRules` matches any `prefix_rule(...)` call with `decision="prompt"` in any argument order (quote-aware `callEnd`), and a pattern that is not a plain string list is reported as kept. `findLocalAsks` uses the same dry run. Satisfied.
- Task 47: `EDIT_LIVE_PATTERNS` (`gateguard-engine.js:382`) and `LIVE_FILE_PATTERNS` (`guardrails-tiers.js:1053`) carry the same five patterns, now with `rules\/.+` under `.codex/` and `(?:hooks\.json|hooks\/.+)` under `.agents/plugins/[^/]+/`; the existing test `edit tiers › the live-file pattern lists of gateguard-engine.js and guardrails-tiers.js are identical` passes. Every path plan line 645 lists is covered. Satisfied.
- Test runs (this verify, one file per run, all exit 0): `.bkit/core/engine/commands/workflow/guard.integration.test.ts` 7/7; `.bkit/core/engine/install/local-asks.test.ts` 7/7; `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` 38/38; `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` 377/377; `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` 104/104 (158 s, run in the background while the other files ran). All six planned `TEST FIRST` tests are in those files.
- Test-first audit `build-tests-green-14-1.md`: `Enforced: true`, `Verdict: PASS`, Gaps 0, Unproven 0; all six tests red then passed; no `Taken over`, `Updated tests` or `Already landed` sections.
- Owner-made test change, not a loosened test: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` around line 623 (OpenCode splices the shell-write guard). Not logged.
- `Derived Test Matrix`: rows at plan lines 291-296 map to tasks 43-47, and each is the task's `TEST FIRST` test. `Documentation Updates`: no row belongs to tasks 43-47. `docs/observability.md`: the new `upgrade.ts` failure line goes to `console.error` with `LOG_PREFIX`.
- Decision records `build-decision-1-1.md` to `build-decision-1-8.md` (read with `bkit decisions answers`): none answers a question on tasks 43-47.
- `build-plan-current.md`: `Affected: 0`. Task 49 (group 15) is not in this group.
- Out of scope, not a gap: plan line 565 still describes `rollup.json` as `{ "offset", "at" }`, which no group's code writes.

## Identified Gaps Log

TASK 43: `.bkit/core/hooks/guardrails-advice.js:64` — the refusal text for an `analysis-deadline` verdict (a `refuse-once` verdict without `kind`) still says "An identical retry in this session runs and is logged for review.", but `holdOrRetry` (`.bkit/core/hooks/guardrails-retry.js:97`) now refuses every call whose analysis hits the deadline and never logs it; an agent whose long command keeps hitting the deadline is told on each refusal that the retry will run, so it retries instead of splitting the command — give `analysis-deadline` its own text (refused while its analysis hits the deadline; split or shorten the command) — Fixable: true
TASK 44: `.bkit/core/engine/commands/workflow/guard.ts:125` — a `retries.jsonl` line whose `at` does not parse is still never counted into friction (`!(Date.parse(at) >= sinceMs)` is true for every `--since`), so the finding's second case stays open; the line also pins `lines` below it for good, so every later counted index goes into `extra` and `rollup.json` grows by one index per retry forever; and the `docs/data-schema.md:65` field column still names only `lines`, not `extra` — count or drop such a line explicitly (or treat it as before every `--since`) so the cursor can move past it, and name `extra` in the field column — Fixable: true
