Verdict: FAIL
Failures: 2
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

Source: `docs/plans/202612/1289-cursor-ignores-bkit-plan.md` § Acceptance Scenario (Success Criteria `:29-33`, Edge Cases `:40-45`, Derived Test Matrix `:52-62`) and the `DONE WHEN` lines of Tasks 1-9.

Test runs this sweep (worktree HEAD `ddfb3ee2f`):

- Unit: `node scripts/ci/bkit-test-awake.mjs vitest run --reporter=verbose .bkit/core/engine/install/write.test.ts .bkit/core/engine/checks/before/index.test.ts` → exit 0, 2 files, 186 passed, 0 skipped.
- Integration: `node scripts/ci/bkit-test-awake.mjs vitest run --reporter=verbose .bkit/core/engine/install/write.integration.test.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts -t 'cursor-v1-schema sanity|Cursor hooks file from the da97be38|verification record'` → exit 0, 5 passed; the 297 skipped are tests the `-t` filter left out, not disabled tests.

Items:

- SC1 — Every `hooks` key of `.bkit/shared/.cursor/hooks.json` is a documented Cursor event, and a unit test fails when one is not (`:29`). `Delivered`: `jq '.hooks|keys'` on the template → `beforeShellExecution, preCompact, preToolUse, sessionEnd, sessionStart`; `CURSOR_HOOK_EVENTS` (21 events) at `.bkit/core/engine/install/manifest.ts:374`; `write.test.ts` `every hooks key of the shipped Cursor template is a documented Cursor event` passes.
- SC2 — `bkit upgrade` on a file holding bkit's `sessionStop` echo entry leaves no `sessionStop` key, keeps consumer hooks, and is a no-op the second time (`:30`). `Delivered`: `RETIRED_SETTINGS_ENTRIES` row at `.bkit/core/engine/install/write.ts:661-667`, emptied-key drop in `pruneRetiredSettingsEntries` (`write.ts:987-991`); `core.integration.test.ts` `upgrade from the da97be38 Cursor hooks file leaves only documented events` and `second upgrade of the migrated Cursor hooks file is a no-op` pass; `write.test.ts` `keeps a consumer entry under sessionStop and an edited echo command` passes.
- SC3 — `bkit check` reports any unknown `.cursor/hooks.json` event key, with the fix written in the advisory (`:31`). `Delivered`: `detectCursorHooksUnknownEvent` at `.bkit/core/engine/checks/before/files.ts:227`, called from `runPreflight` (`.bkit/core/engine/checks/before/index.ts:131-132`); its `action` names the rename (`sessionStop` → `sessionEnd`) inline; `index.test.ts` `advises on an unknown Cursor hooks event key` passes.
- SC4 — Fresh install and upgrade from the old shape both write only documented event keys (`:32`). `Delivered`: `write.integration.test.ts` `every hooks key of the installed Cursor template is a documented Cursor event` and the two `core.integration.test.ts` upgrade tests pass; the build's dogfood consumers `/private/tmp/claude-501/s/146131903725/scratchpad/dogfood-fresh` and `dogfood-upgraded` both hold `.cursor/hooks.json` keys `beforeShellExecution, preCompact, preToolUse, sessionEnd, sessionStart`, 0 `sessionStop` hits, and 0 `cursor-hooks-unknown-event` hits in `.bkit/advisories.md`. The live `Customize → Hooks` check is the owner-deferred row (§ Exempt Deferrals).
- SC5 — The guard keeps refusing the owner-answer command on Cursor in a managed run, and Cursor's owner-answer verification row says `not run` (`:33`). `Delivered`: `git diff --stat dev -- .bkit/core/hooks/guardrails-tiers.js` is empty; `.bkit/core/.bkit/providers.md:352` reads `` `not run` | `refuse` ``; `guardrails-parity.integration.test.ts` `the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md` passes. The live re-test is the owner-deferred row.
- EC1 (echo entry only under `sessionStop`) — `Delivered`: `core.integration.test.ts` da97be38 upgrade test asserts no `sessionStop` key and a `sessionEnd` key; `write.test.ts` `prunes the shipped sessionStop echo entry and drops the emptied key` passes.
- EC2 (consumer entry under `sessionStop`) — `Delivered`: `write.test.ts` `keeps a consumer entry under sessionStop and an edited echo command` asserts `sessionStop` = `[consumer, edited]`; `index.test.ts` `advises on an unknown Cursor hooks event key` asserts `detect` names `sessionStop` and `action` names `sessionEnd`.
- EC3 (already renamed to `sessionEnd`) — `Delivered`: the first upgrade leaves exactly that shape, and `second upgrade of the migrated Cursor hooks file is a no-op` asserts the bytes do not change.
- EC4 (edited echo command) — `Delivered`: same `write.test.ts` test keeps the edited command; the advisory test covers the kept unknown key.
- EC5 (fresh install) — `Delivered`: template and installed-template tests above; dogfood-fresh evidence above.
- EC6 (consumer `afterFileEdit` key) — `Delivered`: `index.test.ts` `no advisory when every Cursor hooks key is documented` includes `afterFileEdit` and expects `[]`, with a `sessionStop` control that raises 1.
- TM — the 11 Derived Test Matrix tests (`:52-62`). `Delivered`: each named test is in the verbose output above and passes (`write.test.ts` 4, `write.integration.test.ts` 1, `core.integration.test.ts` 1 row = 2 tests, `index.test.ts` 6).
- T1 DONE WHEN (`:206`) — `Delivered`: both template tests pass; template has `sessionEnd`, no `sessionStop`; `git grep -n sessionStop -- .bkit/shared .bkit/core/engine` prints only the generic merge data (`write.test.ts:1209`, `:1326`), the Task 2 row and tests (`write.ts:661`, `:664`; `write.test.ts:3685-3755`; `core.integration.test.ts:3700`, `:3711`) and the Task 3 advisory text and tests (`files.ts:246`; `index.test.ts:223-235`).
- T2 DONE WHEN (`:224`) — `Delivered`: the five tests pass; `docs/migrations.md:57` row "Retired Cursor `sessionStop` hook entry removed"; `write.test.ts` `prints one retired-entry line for the Cursor sessionStop entry` asserts one removed line naming `hooks.sessionStop` and no `settings.local.json` advice.
- T3 DONE WHEN (`:240`) — `Delivered`: both tests pass, and the `afterFileEdit` case is EC6 above.
- T4 DONE WHEN (`:259`) — `Delivered`: repo `.cursor/hooks.json` keys are the five documented ones; `git grep -n -i "runs no bkit hook\|sessionStop" -- .bkit/core/.bkit` prints only `.bkit/core/.bkit/install.md:234`, the retired-list sentence that Task 4's own `UPDATE` line requires to name the `hooks.sessionStop` row (no Cursor claim); deferral `1198-cursor-hooks-sessionstop-event-unknown` folds to `CLOSED` (`bkit ledgers query --ledger=deferrals`). Outside the plan's checks: `docs/security.md:22` still says "Cursor runs no bkit hook today, so no prompt appears" (see Handover Notes).
- T5 / T6 DONE WHEN (`:271`, `:289`) — `Delivered`: `grep -c 719-live-checks docs/deferrals.jsonl` → 1, row `1289-live-cursor-checks-deferred-to-owner-use` (`docs/deferrals.jsonl:884`), whose `references` hold `1289`, `719-live-checks-deferred-to-owner-use`, the Q126 comment URL and `Q126`; `guardrails-tiers.js` unchanged; the parity test passes.
- T7 DONE WHEN (`:304`) — `Delivered`: `quoteKey` (`files.ts:214-221`) caps each key at 80 characters and escapes C0 controls (through `JSON.stringify`) and U+007F-U+009F, U+2028, U+2029 and U+FEFF; `index.test.ts` `keeps an unknown Cursor hooks event key with line breaks on one line of the advisory` asserts one `## ` heading and one `**Action:**` line. The key goes through `JSON.stringify`, not `oneLine`, because the newer Task 9 needs edge whitespace shown, which `oneLine` trims; the observable result Task 7 names holds.
- T8 DONE WHEN (`:319`) — `Delivered`: `CURSOR_UNKNOWN_EVENTS_SHOWN = 5` and the `and ${rest} more` tail (`files.ts:210`, `:240-241`); `caps the unknown Cursor hooks event keys the advisory names` asserts both texts under 1,200 characters for 200 1,000-character keys.
- T9 DONE WHEN (`:328`) — `Delivered`: every printed key is JSON-quoted inside its code span, so no printed name is a bare documented event; both Task 9 tests (trailing tab, leading U+00A0) pass.

## Blocking Deferrals

- BD1 — Blocked scanner hit, removed assertion: `.bkit/core/engine/install/write.integration.test.ts:90` (base `dev`), `expect(Array.isArray(doc.hooks.sessionStop)).toBe(true);` in `template has version===1, hooks.sessionStart/sessionStop arrays, no __bkit__`. Test applied: step 8, a hit with neither preserved coverage nor a proven retirement. Evidence: § Test Coverage Review. The array check for bkit's echo entry was dropped, not moved to `sessionEnd`; no enabled test asserts `Array.isArray(doc.hooks.sessionEnd)` on `.bkit/shared/.cursor/hooks.json`, and `.bkit/core/.bkit/install.md:236` still documents `"sessionEnd": [...]`.
- BD2 — Blocked scanner hit, removed assertion: `.bkit/core/engine/install/write.test.ts:2745` (base `dev`), the same line in `parsed template has version===1, hooks.sessionStart/sessionStop arrays, no __bkit__, no flat-array hooks`. Test applied and evidence: as BD1.

## Test Coverage Review

Scan: `bkit branches scan-diff --disabled-tests --base=dev --json` → exit 1 (hits found), complete result, 2 hits, both removed assertions; no added skip marker.

- Hit 1 — `.bkit/core/engine/install/write.integration.test.ts:90` (base `dev`), test `template has version===1, hooks.sessionStart/sessionStop arrays, no __bkit__` in `describe("cursor-v1-schema sanity")`. Removed assertion: `expect(Array.isArray(doc.hooks.sessionStop)).toBe(true);`. Now the test is `template has version===1, hooks.sessionStart array, no __bkit__` (`write.integration.test.ts:84`), with the new sibling `every hooks key of the installed Cursor template is a documented Cursor event` (`:95`). Disposition: `Blocked`.
- Hit 2 — `.bkit/core/engine/install/write.test.ts:2745` (base `dev`), test `parsed template has version===1, hooks.sessionStart/sessionStop arrays, no __bkit__, no flat-array hooks` in `describe("cursor-v1-schema")`. Removed assertion: `expect(Array.isArray(doc.hooks.sessionStop)).toBe(true);`. Now the test is `parsed template has version===1, hooks.sessionStart array, no __bkit__, no flat-array hooks` (`write.test.ts:2737`), with the new sibling `every hooks key of the shipped Cursor template is a documented Cursor event` (`:2748`). Disposition: `Blocked`.

Why neither hit is `Preserved` or `Retired`:

- The removed line checked two things about bkit's echo entry in the shipped template: that its event key is `sessionStop`, and that the event's value is an array (Cursor's v1 keyed-object schema, which both test titles name: "sessionStart/sessionStop arrays").
- The key name is retired with owner approval: plan § Breaking Changes & Naming Review (`:75-77`, "by: owner, via: manager, 2026-12-20", covering "`.bkit/shared/.cursor/hooks.json`: the echo entry's event key renamed from `sessionStop` to `sessionEnd`"), its ticked box (`:84`), and § Open Questions (`:91`, owner "ok", 2026-12-20).
- The array shape is not retired. It is still a current requirement for the same entry under its new key: `.bkit/core/.bkit/install.md:236` documents `"hooks": {"sessionStart": [...], "sessionEnd": [...]}`, and plan Edge Case `:40` says the echo entry sits under `sessionEnd`.
- No enabled test covers that shape. `git grep -n -E 'Array\.isArray\([a-zA-Z.]*hooks\.[a-zA-Z]+\)' -- '*.test.ts'` finds only `sessionStart` / `SessionStart` checks (`write.integration.test.ts:89`, `write.test.ts:2744`, `upgrade.integration.test.ts:3700`, `session-rules-advisory.integration.test.ts:566`). No hook test loops over every event value (`git grep -E 'Object\.(values|entries)\([^)]*\.hooks\b'` over the 24 test files naming `hooks.json`: no hit; the same files' `Object.keys(doc.hooks)` uses were found, so the search works).
- The nearest surviving checks have other failure conditions. `every hooks key ... is a documented Cursor event` fails only on an unknown key name. `core.integration.test.ts:3705` (`toContain("sessionEnd")`) fails only when the key is missing. Shipping `"sessionEnd": { "command": "echo '[bkit] session stopped'" }` (an object, not an array) would pass every current test.
- The plan's Task 1 `UPDATE` lines (`:202-203`) asked for this replacement, but the plan's Acceptance Scenario box (`:66`) is unticked, so they are not an owner-approved retirement of the shape check.

## Exempt Deferrals

Declared in the plan `docs/plans/202612/1289-cursor-ignores-bkit-plan.md`:

- `Exempt` — Grok Build: the two `preToolUse` hooks (`Read|TabRead`, `Write|Delete`) never take Grok's `Shell` tool. Where: plan § Out of Scope row 1 (`:118`). When: plan-convert attempt 1, `e15856c8b`, 2026-12-20, before the build started. Why: a Grok Build finding from the same field-test comments; it belongs to #1283.
- `Exempt` — Grok Build: `cursor_hook_entries` is off by default, so Grok runs no Cursor hook entry. Where: plan § Out of Scope row 2 (`:119`). When: `e15856c8b`, 2026-12-20. Why: a Grok Build finding; belongs to #1283.
- `Exempt` — `.cursor/agents` does not load. Where: plan § Out of Scope row 3 (`:120`). When: `e15856c8b`, 2026-12-20. Why: a Grok Build finding; belongs to #1283.
- `Exempt` — No CI check against a real Cursor binary; the pinned `CURSOR_HOOK_EVENTS` list needs a manual refresh when Cursor adds events. Where: plan § Open Questions & Assumptions (`:94`) and § Alternative Approaches (`:107`, "It leaves out a live Cursor check in CI"). When: `e15856c8b`, 2026-12-20. Why: no Cursor binary in CI; the cross-host pre-release gate belongs to #1283.

Advisory plan conditions (step 6):

- `Exempt` — The plan's Acceptance Scenario (`:66`) and Open Questions & Assumptions (`:101`) Human Confirmation boxes are unticked; the build took the plan review as "A) Accept" without the owner (`build-summary.md:11`, `:28`, "Needs your confirmation: ship asks"). This is a merge condition for the ship workflow to ask the owner about, not a deliverable.

Deferral rows of `1289-cursor-ignores-bkit` (`bkit ledgers triage --fid=1289-cursor-ignores-bkit --plan=docs/plans/202612/1289-cursor-ignores-bkit-plan.md --json` → exit 0, 7 rows, all `Exempt`, 0 written; ledger read clean: 907 winners, 5 pages, `coverage.status` `clean`):

- `1198-cursor-hooks-sessionstop-event-unknown` — `CLOSED`, `scope-declared`; Task 4 closed it. Leaves nothing uncovered: the fix is this feature. Triage: settled row, not tested.
- `1289-live-cursor-checks-deferred-to-owner-use` — `OPEN`, `hard-blocked`. Leaves uncovered: the live Cursor IDE `Customize → Hooks` listing of the 7 bkit hooks with the `git push --force` hard deny, and the six owner-answer probes of #1282 comment 7879524096 in Cursor IDE and CLI. Declared: plan § Open Questions `:97` and Success Criteria `:32-33`, owner decision Q126 D dated 2026-12-24, committed `cf869c267` on 2026-12-25; row `docs/deferrals.jsonl:884`. Triage: `bounded-remediation` holds, `in-scope-surface` holds, `no-external-blocker` fails (a person must click Cursor's approval card), `own-declaration` holds.
- `1289-cursor-ignores-bkit-challenge-low-bkit-core-engine-commands-install-uninstall-ts-812-f24d6ba5` — `OPEN`, `low-severity`. Leaves uncovered: `bkit uninstall` without a prior `bkit upgrade` keeps bkit's echo entry under `sessionStop`. Declared by `bkit challenge merge`, round 1. Triage: `low-severity`, not tested.
- `1289-cursor-ignores-bkit-challenge-out-of-goal-bkit-core-engine-checks-before-files-ts-226-b5c7f1c0` — `OPEN`, `out-of-goal`. Declared by `bkit challenge merge`, round 1. Triage: not tested. The work it names is done by Task 7 (`build-summary.md:88`), but the row is still `OPEN`.
- `1289-cursor-ignores-bkit-challenge-low-bkit-core-engine-checks-before-files-ts-227-a35b42b4` — `OPEN`, `low-severity`. Declared by `bkit challenge merge`, round 2. Triage: not tested. Task 9's JSON-quoted key form (`files.ts:214-221`) meets its done-when, but the row is still `OPEN`.
- `1289-cursor-ignores-bkit-challenge-low-bkit-core-engine-checks-before-files-ts-227-bd5a9731` — `OPEN`, `low-severity`. Leaves uncovered: a key holding backticks closes the advisory's single-backtick code span early (`files.ts:239` wraps `quoteKey` output in single backticks; `JSON.stringify` does not escape backticks). Declared by `bkit challenge merge`, round 2. Triage: not tested.
- `1289-cursor-ignores-bkit-challenge-out-of-goal-bkit-core-engine-checks-before-files-ts-227-983d22c5` — `OPEN`, `out-of-goal`. Declared by `bkit challenge merge`, round 2. Triage: not tested. The work it names is done by Task 8 (`build-summary.md:89`), but the row is still `OPEN`.

## Lazy Deferrals

None. Every intended deliverable is `Delivered` (step 7 left no `Planned` item to mark `Lazy`), and triage bucketed all 7 deferral rows of `1289-cursor-ignores-bkit` as `Exempt`, writing 0 `unjustified` rows.

## Handover Notes

Resolve before the next ship:

- BD1 and BD2 (one fix covers both) — Restore the lost array-shape check for bkit's echo entry under its new key. In `.bkit/core/engine/install/write.integration.test.ts` (`template has version===1, hooks.sessionStart array, no __bkit__`, `:84`) and `.bkit/core/engine/install/write.test.ts` (`parsed template has version===1, hooks.sessionStart array, no __bkit__, no flat-array hooks`, `:2737`), add `expect(Array.isArray(doc.hooks.sessionEnd)).toBe(true);` next to the `sessionStart` check. Asserting that every value under `hooks` in `.bkit/shared/.cursor/hooks.json` is an array also works. Missing evidence today: an enabled test that fails when the shipped template's `sessionEnd` value is not an array (for example `{ "command": "echo '[bkit] session stopped'" }`). Then re-run `bkit branches scan-diff --disabled-tests --base=dev`; the two hits stay listed, and the next sweep can mark them `Preserved` by citing the new assertion.

Outside the plan, proposed separately (not blocking, not edited here):

- `docs/security.md:22` still says the owner-answer standard form "has the verdict `ask` in a chat or workflow on Cursor (Cursor runs no bkit hook today, so no prompt appears)". This feature makes that false. No Task 4 `UPDATE` line or `DONE WHEN` grep covers `docs/`, so the ship workflow's doc sync on landing should rewrite it.
- Deferral rows `...-files-ts-226-b5c7f1c0` (out-of-goal, fixed by Task 7), `...-files-ts-227-983d22c5` (out-of-goal, fixed by Task 8) and `...-files-ts-227-a35b42b4` (LOW, met by Task 9) are still `OPEN` although the work they name has landed. A same-`key` `CLOSED` row for each would stop them being counted among the "6 deferral(s) from this run remain open".
