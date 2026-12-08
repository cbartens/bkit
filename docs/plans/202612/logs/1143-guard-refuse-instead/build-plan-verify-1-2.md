Verdict: CONCERNS
Failures: 4
Fixable: true
Tasks: none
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

- `build-plan-verify-1-1.md` (round 1: CONCERNS, 7 gaps), fixed in `build-plan-gaps-remediate-1-1-log.md` (commit 72f613b1e).

## Notes

- Judged against the group diff `0b3ed0517..HEAD` and `build-brief-1-1.md` (no `Deviations` section). No test, build or slop run here (caller instruction); passes come from the remediation gate log `tmp/build-plan-gaps-remediate-1-1-gate.log` (run after the last code edit, before commit 72f613b1e).
- Test-first audit `build-tests-green-1-2.md`: `Enforced: true`, `Verdict: PASS`, 0 gaps, no `Taken over`, `Unproven`, `Updated tests` or `Already landed` section, so nothing to decide from it. The Derived Test Matrix rows for Tasks 1-3 each map to a TEST FIRST test in their task's `DONE WHEN`.
- Round 1 gaps closed in the code: (1) Q1 A lock rule: `guardLockLive` skips a candidate with a `.worktrees/{candidate}` folder when `fid` is null (`guardrails-context.js:106-107`), matching plan :624; the new test `context › a live lock whose FID has a worktree leaves the main checkout a chat` exists and the suite ran 14/14 green. (6) `.bkit/instructions.md:1399` names `deny-no-verify` and the stale drift item is gone; `instructions-coverage.test.ts` passed. (3, 5) both fixtures exist, but no test reads them (new gaps for Tasks 2 and 3). (7) mirrors re-rendered in 72f613b1e (`.claude/`, `.codex/`, `.cursor/`, `.opencode/`, `.agents/plugins/`); every Task 3 DONE WHEN file passed in the gate log: `guardrails-cursor` (127), `gateguard-dogfood` (39), `guardrails-antigravity` (27), `shell-permissions.test.ts` (4), `modules/index.integration` (238), `upgrade.integration` (89), `settings-ask-rules` (2), `instructions-sources` (23), `guardrails-parity` (103); `gateguard-parity.integration` (370) for Task 2. The opencode/index test edits only move lease, `sudo` and `gh repo delete` expectations from ask to deny, and the one row removed from the opencode ask loop gains a deny assertion, so nothing was loosened. (2, 4) slop:delta is still red; see the gap lines.
- Known item (a), slop:delta: logged `Fixable: true`, not false. The five `defensive.error-obscuring` findings come from catches that `return` a literal default; the plan already prescribes "an empty commented catch" (Task 1 DONE WHEN) and grants the `defensive.empty-catch` opt-out for exactly these two files, and the catches in the same files that are already empty or `continue` (`guardrails-context.js:99-104`, :112-114) raised no finding. So the rewrite stays inside the plan and needs no new owner-approved opt-out.
- Known item (b), `.bkit/core/engine/render/parts.test.ts` `every part is used by at least two hosts`: a group-2 dependency, not a group-1 gap. The plan splices `guardrails-context.js` and `guardrails-retry.js` into the host drivers only in Task 5 (plan :1026-1044, DONE WHEN "every guardrails driver splices ...") and Task 6, and no group-1 `DONE WHEN` or `TEST FIRST` names `parts.test.ts`. Owner attention: the group-1 gate cannot go green on this test until Task 5 lands, so the workflow's gate routing has to carry it.
- Known item (c), `structure.pass-through-wrappers` at `.bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts:176`: baseline. The file is not in the group diff (checked with `git diff --name-only` and the full `--stat`); its last commit 5baecce2e is an ancestor of the group base 0b3ed0517. slop:delta counts it because `origin/dev` lacks that commit, so the default merge-base predates it.
- `.bkit/instructions.md:1423` (`### force-push` rule text, retired copy at :1427) still allows `--force-with-lease` on a personal branch while `deny-force-push` now denies it. This is a Task 19 item only: Task 19 rewrites `.bkit/core/.agents/rules.md` § Force push so it "no longer allows `--force-with-lease`" (plan :1399), and `instructions:sync` carries it into this entry.
- Not a group-1 gap: the re-rendered `.claude/settings.json` lists the moved rows (`--no-verify`, `commit -n`, `sudo`, `doas`, publish, `gh repo delete`) under `deny` and again at the end of `ask` (:304-314), because upgrade keeps previously shipped rows as consumer rows. Claude's deny wins over ask, so the hard tier holds. Task 14 registers every v6.2.0 ask row for pruning (plan :558, :1265-1292). OpenCode's mirror has them as `deny` only.
- `docs/failures.jsonl` was not written: the caller allows edits to this report only.

## Identified Gaps Log

Gaps: 4
TASK 1: DONE WHEN not met: `pnpm bkit:slop:delta` fails on four `defensive.error-obscuring` findings in `.bkit/core/hooks/guardrails-context.js` (the catches at :34-39, :57-62, :68-73 and :90-95 each `return false`), and those catches are not the "empty commented catch" the DONE WHEN names. The fix is within the plan: make each one an empty commented catch, which the plan's own `defensive.empty-catch` override for this file allows, and let the value set before the `try` (`parents = []`, `raw = ""`, `months = []`) carry the fail-open result; for the `JSON.parse` catch at :68 keep "a malformed log shows no run" by leaving `row` unset in the catch and returning false right after the `try`. No new slop opt-out is needed. Prove it with `SLOP_BASE_REF=0b3ed0517 pnpm bkit:slop:delta` (the `base` flag of `bkit ci slop` is positional, `.bkit/core/engine/commands/ci/ci.ts:936-940`), because the default base (merge-base with `origin/dev`) also counts the baseline `structure.pass-through-wrappers` finding at `.bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts:176` (commit 5baecce2e, an ancestor of 0b3ed0517 but not of `origin/dev`) — Fixable: true
TASK 2: DONE WHEN not met: `pnpm bkit:slop:delta` fails on one `defensive.error-obscuring` finding in `.bkit/core/hooks/guardrails-retry.js` (`retryManagedDirs`, catch at :48-53 returns `[]`). Same fix as Task 1: an empty commented catch (covered by the plan's `defensive.empty-catch` override) that leaves `parents = []` to flow into the `return`, then prove it with `SLOP_BASE_REF=0b3ed0517 pnpm bkit:slop:delta` — Fixable: true
TASK 2: `tests/fixtures/guard-tiers/refuse-once.json` exists but no test reads it: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:15-49` (`RETRY`, `REDACTION`) and `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:19-22` keep the same probes as inline constants (the unit file's header says "Probe commands are plain constants below"), while the plan says every hook-level probe case is read from a fixture under `tests/fixtures/guard-tiers/` (plan :150, :877, :1480). The fixture is a dead second copy that will drift as Tasks 4 and 17 update it. Fix: load these constants from the fixture with `fs.readFileSync` + `JSON.parse`, keeping every expectation unchanged — Fixable: true
TASK 3: `tests/fixtures/guard-tiers/hard.json` exists but no test reads it: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:51-84` (`HARD`) holds the same rows inline, against plan :150, :877 and :1480. Fix: load `HARD` from the fixture, keeping every expectation unchanged — Fixable: true
