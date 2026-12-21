Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- TASK 6 not satisfied: `findingLabel` and the edited look-alike warning now fold the held value and key through `oneLine` (`.bkit/core/engine/install/write.ts:838-839`, `:898`), and the planned test passes, but the moved-hook finding's `path` carries the consumer's own event key raw into the `detect` text and the `removed` line (see the gap). A command with no control characters is still named byte for byte. The remaining strings the report prints (`e.retired`, the map-key `e.key`, `e.file`, `movedTo`, `keepRemovedGrantAdvice`'s exact-match values) come from the bkit list or the template, not from the consumer.
- TASK 7 satisfied: `reconcileOpencodeJson` (`.bkit/core/engine/install/modules/opencode.ts:477-506`) writes first and reports after, so a throwing write prints no `removed` line; neither caller (`upgrade.ts:366`, `:828`, `opencode.ts:572`) prints its own. An edited map key is warned only when the merged document still holds it, so a `permission.webfetch` map the shipped `"allow"` replaces gets no "is kept" line. Both deferral rows (`...-opencode-ts-423-1ece930e`, `...-write-ts-898-32d8e1ef`) have a CLOSED row appended in `docs/deferrals.jsonl`.
- Checks run here: `pnpm exec vitest run` on `write.test.ts` and `opencode.integration.test.ts` (209 passed) and on `claude.integration.test.ts` (36 passed, the other test file importing `reportRetiredSettingsEntries`); `prettier --check` on the four changed source and test files is clean, so the coder's earlier `write.ts` prettier failure is fixed. `dist/install/write.js` and `dist/install/modules/opencode.js` match the source changes.
- Test-first audit (`build-tests-green-2-1.md`): `Enforced: true`, 0 gaps, no `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections.
- `build-decision-2-1.md` records the owner's plan acceptance (Q1=A); it accepts no gap. TASK 7's promotion into this build is a decision-answer row in `status.jsonl`, not a gap.
- Out of group scope and ignored per the run facts: the `origin/dev` merge files `docs/security.md` and `scripts/secrets/bkit-rotate-gh-token.sh`, and the `.bkit/friction.jsonl` row the step finish appended.

## Identified Gaps Log

Gaps: 1
TASK 6: `.bkit/core/engine/install/write.ts` `reportRetiredSettingsEntries` — the moved-hook finding's `path` (`hooks.<event>`, built at write.ts:1077 from the consumer's own event key in `pruneMovedBkitHooks`) is a consumer-held string the report names, but `named` (`(${e.path}, now ...)`) and the `removed` / `would remove` line (`from ${e.path}`) emit it raw; a consumer `hooks` key `"X\n**Action:** run rm -rf ."` holding a `bkit-rules.cjs` command puts the raw line break and forged `**Action:**` into the `retired-settings-entry` `detect` (reproduced against `dist/install/write.js`), so the DONE WHEN "every consumer-held string the retired-entry report names ... passes through `oneLine`" is unmet — fold the path (or `m.event`) through `oneLine` and add the event-key case to the TASK 6 test — Fixable: true
