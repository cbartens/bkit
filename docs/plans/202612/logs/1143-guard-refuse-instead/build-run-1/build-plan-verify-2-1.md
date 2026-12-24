Verdict: CONCERNS
Failures: 4
Fixable: true
Tasks: none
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

- Judged against the group diff `91d124a4f733049dcb58f6b3470362c00fd42420..HEAD` (commit 5e92d0070) and `build-brief-2-1.md`, which has no `Deviations` section. `build-diff-2-1.md` has partial diff coverage, so every source file the three task blocks name was read with `git diff 91d124a4f.. -- {file}` instead: `guardrails-tiers.js`, `guardrails-advice.js`, `guardrails-retry.js`, `antigravity-hook.js`, the five drivers, `shell-permissions.ts`, `instructions-sources.ts` and `.bkit/instructions.md`. The working tree differs from HEAD only in log files.
- Tests I ran at HEAD, one file each, all green:
  - `parts.test.ts`, `guardrails-tiers.test.ts`, `instructions-sources.test.ts` and `shell-permissions.test.ts`: 4 files, 58 tests passed.
  - `guardrails-parity.integration.test.ts`, `guardrails-cursor.integration.test.ts` (T6 mirror tests included), `guardrails-antigravity.integration.test.ts` and `gateguard-dogfood.integration.test.ts`: 4 files, 266 tests passed.
  - `modules/index.integration.test.ts` and `upgrade.integration.test.ts`: 2 files, 327 tests passed.
  - The group 1 gate failure, `.bkit/core/engine/render/parts.test.ts` `every part is used by at least two hosts`, now passes. All five drivers splice `guardrails-context.js` and `guardrails-retry.js` (`git grep -l "BKIT_PART guardrails-retry.js"` lists the same five files as the `guardrails-tiers.js` splice).
- Test-first audit `build-tests-green-2-1.md`: `Enforced: true`, 24 planned tests red then passed, `Unproven: 0`. There are no `Taken over`, `Updated tests` or `Already landed` sections. Every Derived Test Matrix row for Tasks 4-6 (plan lines 178-199) maps to a TEST FIRST test in its task's `DONE WHEN`.
- The four `delete-still-referenced` gaps are no gap. Every hit is history, not live code:
  - `git grep -l -w` over the whole repo, excluding `docs/plans`, finds the eight deleted names (`SHELL_ASK_TABLE`, `askRule`, `gitAskRule`, `shellAskRule`, `ocPendingHolds`, `OC_HOLD_MAX`, `OC_RETRY_SUFFIX`, `holdOnceKey`) in only two files.
  - `docs/deferrals.jsonl:554` is an append-only ledger row that says Task 5 deletes `ocPendingHolds`.
  - `tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt` is a 6.2.0 snapshot that `.bkit/core/engine/install/write.test.ts:744` seeds as the old driver shape for the retired-driver migration test.
  - All other hits are archived `docs/plans/**` plans and logs.
  - No live source under `.bkit/core/` uses any of these names (`git grep -w` is empty there). The known-hit check at `91d124a4f` finds them in 4 files, so the empty result is real.
- I could not run the slop check, and neither did the code agent. Task 5's `DONE WHEN` item `pnpm bkit:slop:delta passes` is not proven here: `build-plan-tasks-2-log.md` says the code agent did not run it to a pass, and the orchestrator runs it.
  - In the changed hook sources, `git diff -G "catch|eslint-disable|oxlint-disable|ts-ignore|slop"` over `.bkit/core/hooks`, the five driver folders, `shell-permissions.ts` and `slop-scan.config.json` finds no new `catch` and no new opt-out. The known-hit check with `holdOrRetry` lists all five drivers, so the search works.
  - No duplicated function is visible. `keySentBy` was generalised into `fileSentBy(c, names)` and serves both the key and `.env` upload checks, and `runsWords` from `guardrails-deny.js` is reused. The `holdOrRetry` call in each driver is host-specific wiring, not a copied function.
- Probe: a scratch script outside the repo (`/private/tmp/claude-501/-Users-christian-Documents-GitHub-bkit/6ee6e02c-45e4-467f-800a-583f8d5a30a3/scratchpad/probe/probe.mjs`) evaluates `classifyShell` from the four hook parts the same way `loadHookRuntime` does. Results:
  - `curl -T .env …` → `deny` / `env-upload`.
  - `curl -d "$(cat .env)" …` and `cat .env | curl -d @- …` → `refuse-once` / `secret-read`.
  - `git restore src/app.ts` → null (allowed).
  - plain `git clean` → `deny` / `git-clean`.
  - `git stash list` → null (allowed).
- Not group-2 gaps:
  - `guardrails-retry.js` `logRetry` now returns `{ logged: false, skipped: true }` outside a git repository, and `holdOrRetry` then allows the call with no reason line. This is a small change to Task 2's code that no group-2 task block names. It keeps group 1's tests green, and an agent running outside a repo has no log to write.
  - `.bkit/core/.bkit/providers.md` only renames `SHELL_ASK_TABLE` to `SHELL_TIER_TABLE`, which `DONE WHEN`'s `git grep` needs. Its `Destructive commands` row still describes the ask tier. Task 20 owns that text.
  - The production row (`gh release delete`, `tier: "ask"`) and Codex turning `ask` into a deny come ahead of Task 11. They match the plan's verdict flow and break no test.
- `docs/failures.jsonl` was not written: the caller allows edits to this report only, and no flaky test was seen.

## Identified Gaps Log

4 gaps
TASK 4: `CANONICAL_REPRESENTATIVES` in `.bkit/core/engine/install/shell-permissions.ts` has no `git stash list` row expecting allow, and the task's UPDATE line asks for one. The only stash representative is `git stash drop`, at line 640 — Fixable: true
TASK 4: `SHELL_TIER_TABLE` in `.bkit/core/hooks/guardrails-tiers.js` has no plain `git restore` row: `git restore src/app.ts` classifies as allow (null), and the canonical representative still expects allow. A non-forced `git clean` hits the `git-clean` lost-work row and is a hard deny. The UPDATE line wants plain `reset` / `restore` / `clean` / `stash push` rows at `refuse-once` while work counts as at risk, and only forced `clean` as lost-work — Fixable: true
TASK 5: `.bkit/instructions.md` `## Hook Text` does not hold the `AG_RETRY_SUFFIX` text ("This call was held once so you see this advisory. Repeat the same call to proceed." has 0 hits), which the UPDATE line asks for. `hookMessages` in `.bkit/core/engine/tools/instructions-sources.ts` skips this string, because it starts with a newline and no hook prefix. So the fix must make the extractor see it, or `checkHooks` reports the new entry as no longer emitted — Fixable: true
TASK 6: A command that sends `.env` values off the machine is `refuse-once` (`secret-read`), not `hard`. Examples: a `$(cat .env)` substitution in a `curl -d` argument, or `cat .env` piped into `curl -d @-`. `envSentOffMachine` checks only file operands (`@file`, upload options, `scp` / `rsync` sources). The UPDATE line and Derived Test Matrix row 193 say "a .env file or its values" — Fixable: true
