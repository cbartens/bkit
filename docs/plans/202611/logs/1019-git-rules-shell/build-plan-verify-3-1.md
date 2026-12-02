Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- TASK 6: code side is in place. `tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt` is byte-identical to `git show 7f6cdbdad:.codex/hooks/bkit-guardrails.cjs`; the sha256 of its driver text (`driverText(..., "slash-comment")`) is `ec25ae76...af19`, the value added to `RETIRED_DRIVER_HASHES`. `EDITED_DRIVER_FIXES` Codex entry, the lease row in `RETIRED_SETTINGS_ENTRIES` and both `docs/migrations.md` rows exist. 116 of 117 tests in `write.test.ts` pass (rerun 2026-11-20), including "no retired hash matches the driver of the template bkit ships today". Not satisfied: the test-first audit gap `not-green` (fixable `true`, stands) on "an unedited 6.2.0 Codex driver is replaced...". Its first line `expect(...).not.toContain("hold")` cannot pass on the real 6.2.0 file, whose comments contain "hold" / "holding" / "holds" (4 hits). The fixture must stay byte-identical for the hash to match real installs, so the fix is in the test precondition (for example `not.toContain('"hold"')`, which matches the `isStale` check), not in the fixture. The replacement, `HOLD_TEST` and idempotency assertions after it have not run yet. The execute log's `BLOCKED` line does not satisfy the task.
- TASK 7: DONE WHEN holds literally. The last `claude-sessions-stay-in-accept-edits-with-no-shell-network-ask-row` row has no "PROHIBITED list" text. The last `guardrail-tiers-parsed-on-script-hosts-globs-on-permission-tables` row names hold-once on Codex. No listed doc calls the Codex ask an advisory; the remaining Codex "advisory" mentions are the network and `.env` secret tiers, which the plan keeps. The task still has a doc-accuracy gap in the Claude buckets it updates: the `ask` Purpose cell contradicts the `git -\*` rows listed in the same cell.
- TASK 8: `pnpm bkit:check:dist` exits 0. `node dist/cli.js check` exits 0. `pnpm bkit:text:ceiling check` prints prompts 83837, workflows 57977. `dist/install/write.js` carries the new hash and lease row.
- Test-first audit (`build-tests-green-3-1.md`): Enforced true, 1 gap, no Unproven, Taken over, Changed by a code step, Updated tests or Already landed sections.
- `build-decision-1-1.md` (group 2, git-option rows asking on message text) is recorded as assumed, not the owner's acceptance. It covers no group 3 gap.

## Identified Gaps Log

TASK 6: `.bkit/core/engine/install/write.test.ts` `an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command` — not-green — Fixable: true
TASK 7: `.bkit/core/.bkit/workflows.md` line 1625 (Claude `ask` bucket) lists `git -\* reset \*`, `git -\* stash \*` and `git -\* push \*` but its Purpose cell still says "a git global option before the subcommand (`git -C dir reset --hard`) is not matched"; line 1624 starts a sentence with a lowercase "a `--force-with-lease` push" — Fixable: true
