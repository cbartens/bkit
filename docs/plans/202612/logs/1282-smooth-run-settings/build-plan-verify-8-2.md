Verdict: PASS
Failures: 0
Fixable: false
Tasks: 18
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 8

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-8-1.md`: `CONCERNS`, one gap. Comment lines inside the removed `bkit` profile stayed in the file.
- `build-plan-gaps-remediate-8-1-log.md`: reports that gap as fixed. Confirmed here: with a comment above `"~/.npm" = "write"`, the strip returns the project's own text, and null for a file that holds nothing else.

## Notes

- Task 18 meets its `DONE WHEN`:
  - The strip removes every assignment and header of the `bkit` profile, empty headers included, unless a remaining line names it; then the profile stays whole, comments included.
  - Lines outside the profile stay. A file with neither the profile nor bkit's values comes back byte-identical.
  - The sentence is in `.bkit/core/.bkit/providers.md` and its mirror, and the hash in `.bkit/version` matches the mirror.
  - The last row of `codex-config-uninstall-leaves-permissions-without-selector` is `CLOSED`.
- Checks run: `codex-config.test.ts` passed 19 of 19, `uninstall.test.ts` passed 123 of 123, and `pnpm bkit:text:ceiling check` is ok. `dist/install/codex-config.js` and its source gave the same output on the same sample texts; no rebuild was done. The real Codex program was not run.
- Test-first audit: `Enforced: true`, 0 gaps, 0 unproven, no `Updated tests` or `Already landed` section.
- Taken over: six tests from Tasks 1, 7 and 13. Their diffs change only what the strip leaves inside the `bkit` profile, as the `DONE WHEN` allows, and every merge assertion stays. The fix round only added lines to the test file.
- Decision record: `build-decision-1-6.md` (`Q71 B`, owner) orders this change. It accepts no gap.
- No gap: a comment below the last entry of the profile's last section stays, because it cannot be told apart from a comment that belongs to the next table. When the file holds nothing else, that comment also keeps uninstall from deleting the file. A comment does not affect how Codex loads the file.
- No gap: a profile written inside a root inline table (`permissions = { bkit = { ... } }`) stays after the strip. The `DONE WHEN` names lines under `[permissions.bkit]` and its sub-tables, and that form has none.
- Outside this task, still open: a file with `default_permissions = ":workspace"` and its own `[permissions.mine]` loses its selector through install and uninstall. By the knowledge row `codex-default-permissions-wins-over-sandbox-mode-in-one-file`, Codex 0.179.0 does not load such a file. It is recorded `OPEN` in `docs/failures.jsonl` as `codex-uninstall-own-permissions-profile-left-without-selector`. `Q71 B` covers only the `bkit` profile's own lines, so it needs its own decision.
- The fix round also corrected the uninstall reason texts in `uninstall.ts` and a comment in `manifest.ts`, which the first attempt had listed as untrue. Neither changes behaviour.

## Identified Gaps Log

None

