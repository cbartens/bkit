Verdict: PASS
Failures: 0
Fixable: false
Tasks: 11, 12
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

- `build-plan-verify-4-1.md`: `CONCERNS`, 3 gaps (two Task 12 test-name gaps, the missing Task 11 `production.json`), Task 13 satisfied.
- `build-plan-gaps-remediate-4-1-log.md`: `PASS`. It created `tests/fixtures/guard-tiers/production.json` and reverted its own retitles of the two Task 12 tests. The engine then gave those retitles to takeover Tasks 26 and 27 (group 8), recorded `taken-over` in `build-tests-red-8-1.md`.

## Notes

Mode `Group`. Judged against `build-diff-4-2.md` and the commits since attempt 1: `11e7d106e` (remediation) and `fbc5a1657` (group 8 tests step). Since the code step `dbd42e9af`, the only non-log changes are the two test titles, the new fixture, and the generated `DETAILS.md`, `docs/capabilities.md`, `.bkit/friction.jsonl` and `docs/failures.jsonl` rows. No hook, engine or `dist/` file changed. The brief has no `Deviations` section. The decision records `build-decision-1-1.md` to `build-decision-1-4.md` cover groups 1 to 3 and accept nothing in this group. Load stayed below 8 for every run.

**Gap 1 and 2 closed (Task 12 test names).** `pnpm bkit:test:file <file> --reporter=verbose`:

- `.bkit/core/engine/shared/settings.test.ts`: 40 of 40 pass. Printed name `readBkitConfig > readBkitConfig › reads bkit.guard and reports a malformed value`, which ends with a space plus the planned name.
- `.bkit/core/engine/checks/before/repo.test.ts`: 30 of 30 pass. Printed name `detectInvalidGuardConfig > detectInvalidGuardConfig › reports bkit-guard-invalid with its fix`, which ends with a space plus the planned name.
- `git diff dbd42e9af fbc5a1657` on both files shows only the `it()` title changed; every assertion is kept. Judged as Task 12's planned tests, they meet its `DONE WHEN`. Tasks 26 and 27 are not judged here.

**Gap 3 closed (Task 11 CREATE).** `tests/fixtures/guard-tiers/production.json` parses as JSON (`jq`: 8 `commands`, 5 `sweeps`, 2 `probes`). Each entry equals, in the same order, `PRODUCTION_COMMANDS` and `PRODUCTION_SWEEPS` in `guardrails-tiers.test.ts` (lines 415-431) and `PRODUCTION_PROBES` in `guardrails-parity.integration.test.ts` (line 1579). No test reads the file yet. Task 17 reads every `tests/fixtures/guard-tiers/*.json`.

**DONE WHEN, re-run now:**

- TASK 11: satisfied. The one `return { tier: "ask" ... }` in `classifyShell` is `.bkit/core/hooks/guardrails-tiers.js:1018`, inside the production branch, behind `guard.mode === "chat" && PROMPTING_HOSTS.includes(host)`. `guardrails-tiers.test.ts`, `guardrails-parity.integration.test.ts`, `guardrails-cursor.integration.test.ts` (T6 included), `guardrails-antigravity.integration.test.ts` and `instructions-sources.test.ts` pass, 287 of 287, all nine planned tests included. `index.integration.test.ts`: 238 of 238 pass. `node dist/cli.js check` in the worktree: `0 write(s) would occur`, so the mirrors match the sources.
- TASK 12: satisfied. All four planned tests pass. `node dist/cli.js check` in a fresh scratch git repo whose `package.json` holds `"bkit": { "guard": { "production": 3 } }` printed `1/9 [advisory] bkit-guard-invalid`, with Detect text "package.json `bkit.guard.production` is not a list of command prefixes, so the shell guard ignores it." That run exits 1 on install drift (`158 write(s) would occur`), which is expected in an uninstalled scratch repo. `pnpm bkit:slop:delta --base=94c5f8e2b`: `passed: true`, added 1, resolved 1, net 0.

**Test-first audit (`build-tests-green-4-2.md`).** `Enforced: true`, `Gaps: 0`, so there is nothing to decide.

- `Unproven`: Task 12 `settings.test.ts` "readBkitConfig › reads bkit.guard and reports a malformed value" and `repo.test.ts` "detectInvalidGuardConfig › reports bkit-guard-invalid with its fix". The owner answers these at the end of the build.
- `Already landed` (with the tests step's reason): Task 11 "a push to a feature branch that tracks main is refused once" (the old `git-push` row already refused every push once); Task 12 "a malformed bkit.guard falls back to the shipped tiers" (no reader existed yet); Task 13 "an edit to bkit's own hook sources, shipped settings or a template copy is not a live file" (no edit tier existed yet).
- `build-tests-red-8-1.md` records both Task 12 tests as `taken-over` by Tasks 26 and 27. The rewrite is title-only, as shown above.

**Observations, not gaps:**

- Task 11's fifth test proves "no ask" over the inline production lists and `refuse-once.json` `recoverable`. It does not loop over `hard.json`, `secret.json`, `lost-work.json` or the other `refuse-once.json` keys. The no-ask claim itself holds by the code read above, so the `DONE WHEN` is met. Task 17's matrix covers every fixture.
- The production probes now exist twice: inline in both test files and in `production.json`. The plan's Test Strategy (line 150) and the advisory Verification Plan box (line 1542) say probes come from the fixtures. No `DONE WHEN` requires the move. Moving them would rewrite recorded planned tests, which makes the engine create another takeover task.
- Still true, not raised again as directed: (1) `slop:delta` without `--base` reports `structure.pass-through-wrappers` at `.bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts:176`. It comes from the stale `origin/dev` base, not this branch. (2) The installed `.cursor/hooks/bkit-gateguard.cjs` still lacks the source's `cwd: Array.isArray(cursorPayload.workspace_roots) ? cursorPayload.workspace_roots[0] : undefined,` line (source `.bkit/core/.cursor/hooks/bkit-gateguard.cjs:104`; installed line 1500 has only the `workspace_roots` path argument). This is recorded as a finding in `build-plan-verify-4-1.md`.
- Host refusal during this run: my first Write to the scratch `package.json` outside the repo got "[bkit GateGuard] `…/scratchpad/guard-invalid-repo/package.json` is a CI workflow file or lies outside the repository, so this first edit call is refused." The identical retry ran. This is Task 13's refuse-once edit tier working live.

## Identified Gaps Log

None
