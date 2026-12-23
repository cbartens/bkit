Verdict: PASS
Failures: 0
Fixable: false
Tasks: 20, 21, 22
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

- `build-plan-verify-8-1.md`: CONCERNS, 1 gap (TASK 22 live-check record missing), Tasks 20 and 21 satisfied.
- `build-plan-gaps-remediate-8-1-log.md` (commit 2a7fff188): PASS, 3 fixed (the live-check record, the comment above `BKIT_OWNER_ASK_ROW`, the `opencode-permission` `- source:` line).

## Notes

- Brief: group 8 is Tasks 20, 21 and 22 (`build-brief-8-2.md`, option E). `build-brief-8-1.md` is the replaced row-shrink version and was not judged. No brief has `Deviations`. The decision records `build-decision-1-1.md` to `build-decision-1-4.md` concern groups 1 to 7 and settle no group 8 item.
- Task 20 satisfied. The attempt 1 judgement stands; no Task 20 file changed since. Re-run on HEAD 2a7fff188: `guardrails-tiers.test.ts`, `guardrails-parity.integration.test.ts` and `guardrails-tiers.integration.test.ts` all pass (part of the 3-file 127-test run and the 5-file 199-test run below).
- Task 21 satisfied. The attempt 1 judgement stands. The owner-applied removal of the 2012 stale rows from each of `.claude/settings.json` and `.opencode/opencode.json` is approved in the plan's sensitive-file list. `shell-permissions.test.ts --testTimeout=5000` passes (in the 127-test run).
- Task 22 satisfied:
  - `build-live-checks.md` (commit 7cff15e26) records results for live check (a), Claude auto mode, and live check (b), OpenCode order: date, CLI version, setup, probe, observed output and verdict for each. (a) states its limit: print mode cannot show the prompt box itself, so it shows that auto mode held the guard's `ask` the same as default mode. The DONE WHEN asks only that results be recorded, so this meets it. Live check (c), the Codex result, belongs to group 9's Task 23 per the orchestrator, and was not judged here.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0 with no output.
  - `instructions-sources.test.ts` passes (in the 127-test run).
  - `files.integration.test.ts`, `host-permissions.test.ts` and `settings-ask-rules.test.ts` pass (in the 199-test run). The named `index.integration.test.ts` test passed: 1 passed, 239 skipped.
  - The `providers.md` § Guardrails judgement from attempt 1 stands.
- Fix round (commit 2a7fff188), each fix judged correct and complete:
  - The comment above `BKIT_OWNER_ASK_ROW` (`.bkit/core/engine/checks/after/host-permissions.ts:171-178`) now names the four standard-form rows and the regex's wider match: program text not starting with `*` that ends in `bkit` or `cli.js` / `cli.ts` with an optional closing quote, an optional `* ` before the flag, and the `--by owner`, quoted and `$*` value spellings. This matches the regex on line 179, which is unchanged. The `dist/checks/after/host-permissions.js` comment matches, and both files are committed.
  - The `opencode-permission` `- source:` line in `.bkit/instructions.md` now names `buildOpencodeShellPermissions` in `.bkit/core/engine/install/shell-permissions.ts`. This matches `checkSources` (`.bkit/core/engine/tools/instructions-sources.ts:841-851`), which extends the shared `bash` map with that function. Its "ask globs, then deny globs" order matches the function body (`shell-permissions.ts:462-467`).
  - The other changes in the commit are generated or ledger output: `DETAILS.md` and `docs/capabilities.md` symbol counts, and a `.bkit/friction.jsonl` row.
- Manager note on two texts the fixer left alone: this build did not make either wrong, so neither is a gap for this build.
  - The texts are the `checkPermissions` message in `.bkit/core/engine/tools/instructions-sources.ts:580` (`differs from \`.bkit/shared/.opencode/opencode.json\` \`permission\``) and the opening paragraph of `.bkit/instructions.md` `## Permissions` (line 10230: "opencode: `.bkit/shared/.opencode/opencode.json` `permission`, gate parity asserted in …"). `checkPermissions` is in `instructions-sources.ts`, not `instructions.ts`.
  - Both name only the shared file, while the compared map also holds the generated globs. That was already true at the merge base 0094b9a05. There, `.bkit/shared/.opencode/opencode.json` `bash` held only `"*": "allow"`; the `opencode-permission` entry already listed the generated deny globs; `checkSources` already merged `buildOpencodeShellPermissions(baseBash)`; and the `## Permissions` paragraph read word for word as it does now.
  - `git diff 0094b9a05 HEAD -- .bkit/core/engine/tools/instructions-sources.ts` is empty. This build only added ask globs to a map that was already generated.
  - Proposed separately, outside this build: make both texts name the generated `bash` map, as the fixed `- source:` line now does.
- Test-first audit (`build-tests-green-8-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, with no `Updated tests` or `Already landed` section. Its only difference from `build-tests-green-8-1.md` is one removed `<!-- prettier-ignore -->` line. The `Taken over` entries are the same ones attempt 1 judged consistent with each task's DONE WHEN and TEST FIRST: the nine Task 20 tests, the ten Task 21 tests and the three Task 22 tests.
- Two tests now belong to group 10 and were not judged here:
  - TASK 24's takeover of `host-permissions.test.ts` `bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory`, which accounts for the group diff lines in that file.
  - TASK 25's takeover of the sudo test. It passes in the current tree.
- Outside group 8 in the supplied diff: the `package.json` change is commit 0666d5926 (`chore(config)`).
- Runs: the 5-file integration run took 377 s and passed on its first try, with no exit 81 or 75. The `index.integration.test.ts` filter used a regex dot, not the literal owner-answer text.

## Identified Gaps Log

None

