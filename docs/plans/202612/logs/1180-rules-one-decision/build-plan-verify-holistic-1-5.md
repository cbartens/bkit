Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

7 of 7 plan groups (Group 1: Tasks 1-5; Group 2: Tasks 6-10; Group 3: Tasks 11-12; Group 4: Tasks 13-17; Group 5: Tasks 18-20; Group 6: Task 21; Group 7: Tasks 22-25).

## Integration Gaps

0 integration gaps. Group 7 against the earlier groups:

- Task 22 (in-run decision appends get an engine-issued operation) vs Task 5's run journal and Task 17's `--invocation` callers: the operation id hashes the ledger, the rows and the invocation id (`appendOperationId`, `ledgers.ts:1778-1788`), so two runs never share one, and the build Decision Pause accept, `bkit-plan-update` step 13 and `bkit-debug-failure-remediate` step 11 all hold one invocation value, so "repeat the identical call" replays. Design and plan close still pass their own `--operation` (`bkit-design.md:630`, `bkit-plan.md:535`), which the engine keeps.
- Task 23 (live-session `apply --by=headless` exits 4 with `hardBlockers: [1]`) matches the build route at `bkit-build.md:245,253-254`: exit 4 in a live session goes to step 4, which asks only the printed questions. Debug and ship use `decisions record`, which Task 23 does not touch, and their Task 13 prose still holds.
- Task 24 (an agent revision over a `decided.by: owner` winner is refused) vs Task 11's corrector line (`bkit-utility-update-decisions.md:67`, now a `Left` finding), `bkit-debug-failure-remediate.md:98` ("owner departures stay open") and the ship confirm path (engine-internal `decidedBy: "owner"`, not checked, since the check runs only for `agent` rows).
- Task 25 (a standalone invocation named for a shipped prompt needs `--agent`) vs every standalone caller: all four ledger utilities now carry their `Add --agent={name}` bullet (sources and all four host mirrors); `bkit-audit-generate` passes an audit slug; the utility orchestrator row in `.bkit/core/.bkit/jsonl.md:100` passes a direct chat's own name. `getPromptsRoot()` resolves inside the package (`.bkit/core` is in `package.json` `files`), so the check runs in a consumer install too.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: CONCERNS, 2 gaps, fixed by `build-plan-gaps-remediate-holistic-1-1-log.md`.
- `build-plan-verify-holistic-1-2.md`: PASS, Tasks 1-12 (groups 1-3).
- `build-plan-verify-holistic-1-3.md`: CONCERNS, 1 integration gap (corrector attribution), fixed by `build-plan-gaps-remediate-holistic-1-3-log.md`; its test assertion moved to takeover Task 21.
- `build-plan-verify-holistic-1-4.md`: PASS, Tasks 1-21 (groups 1-6).
- After that, challenge round 2 added group 7: `build-plan-verify-7-1.md` CONCERNS (3 gaps, fixed by `build-plan-gaps-remediate-7-1-log.md`), `build-plan-verify-7-2.md` PASS (Tasks 22-25).

## Notes

- Partial diff coverage: `tmp/bkit-diff-1180-rules-one-decision.md` shows the 20 largest of 339 files (15683 diff lines since `98b0e2648`). The changes since holistic attempt 4 (`a0cddbfbc..HEAD`, 43 files outside `docs/plans`) were read with `git diff`; the four engine source diffs and the four prompt diffs were read whole.
- Checks run here. The load never fell under 8 in 20 tries x 30s (field 2 last read 11.22); the tests ran anyway at `{ 9.78 11.30 13.29 }`.
  - `pnpm bkit:test:file` on 15 files, 1786 of 1786 passed, none skipped, exit 0: `instructions-sources`, `instructions`, `instructions-coverage`, `decisions`, `summary`, `telemetry`, `ledgers`, `counters`, `status`, `question-option-format`, `counter-prose-audit`, `ship-invariants`, `agent-wording`, `ship-verdict.integration` and `workflow-shape`. This covers every `DONE WHEN` / `TEST FIRST` test of Tasks 1-25.
  - `pnpm bkit:text:ceiling check`: "ok — prompts 83543, workflows 56870".
  - The no-write `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: 0 bytes, exit 0.
  - `pnpm tsx .bkit/core/engine/cli.ts check`: "0 write(s) would occur".
  - `dist/` has no uncommitted change, and its last commit is the last non-test engine source commit (`cda9d05f0`).
  - Not run: `pnpm build`, the fresh scratch install/upgrade and the full `bkit:gate:static-unit-integration` (outside this mandate; affected files only). No holistic gate has run since group 7 landed; it covers the full suite.
- Tasks 24 and 25 stay off the `Tasks` line only for the plan matrix gaps logged below; the code meets both DONE WHEN fields and their planned tests pass. Both gaps are plan text in the `Derived Test Matrix`, written by the challenge round 2 merge (`1c569f428`).
- The group 7 prompts ceiling raise (83527 to 83543, commit `cda9d05f0`) has no decision file, no `owner-directed-fix` status row and no commit-message note; the group 2 and group 3 raises have `owner-directed-fix` rows (status lines 168 and 286). Its `reason` text and the unchanged `workflows` reason fit the owner-only `raise` script (terminal and typed confirmation, `scripts/gate/bkit-text-ceiling.mjs:466-475`), so this verify reads it as the owner's raise, as attempts 3 and 4 did for group 4's. The plan's instruction meter (plan line 450) allows only the owner to raise; if the owner did not run it, the raise needs the owner's review. No task's DONE WHEN depends on it.
- Observation, not a gap: `docs/observability.md:103` and `docs/architecture.md:105` describe the journal-link retry only as "the same `--operation`", and do not say that the engine now issues the operation itself for an in-run decision append. Both statements stay true; the error message names the issued id. Group verifies 7-1 and 7-2 noted the same.
- Observations carried over from attempt 4, none a gap: `.bkit/core/.bkit/workflows.md:316` says "its subagent appended"; `docs/data-schema.md:42` can be read as one combined condition; `docs/architecture.md:105` says "from the writer kind".
- No test-first audit report was supplied for the holistic scope.
- Decision records: `build-decision-1-1.md` (owner answer B, not assumed) covers the group 1 prompts raise and is the owner's standing raise instruction; `build-decision-1-2.md` and `-1-3.md` cover the group 2 route fixes; `build-decision-1-4.md` (owner, design 1) sets Tasks 13 and 23's direction. None accepts a gap logged here.
- Mandatory tasks: every Derived Test Matrix row except row 138 maps to a test in its task's `DONE WHEN` or `TEST FIRST`, and those tests pass. Every Documentation Updates row is done.
- No entry was added to `docs/failures.jsonl`: no code bug or flaky test was found, and both gaps are plan text.

## Identified Gaps Log

Gap count: 2
TASK 25: Derived Test Matrix row at plan line 138, "a standalone invocation named for a shipped subagent carries that agent" (`.bkit/core/engine/commands/workflow/status.test.ts`), names no test that exists, and it describes the opposite of Task 25's DONE WHEN ("The engine never infers the agent from `--name`"). The planned test is `a standalone invocation named for a shipped subagent without --agent is refused` (`status.test.ts:2060`, Task 25 TEST FIRST), and it passes. The row came in with the challenge round 2 merge (commit `1c569f428`), whose TEST FIRST line already used the refusal name. Fix: reword the row to the planned test's name and behaviour; no code change — Fixable: true
TASK 24: the planned test `.bkit/core/engine/audits/repo/agent-wording.test.ts` `the decisions corrector reports a stale owner decision as a finding and writes nothing` (line 415, Task 24 TEST FIRST) has no Derived Test Matrix row; row 136 covers only the `ledgers.test.ts` refusal test. Behaviour tests come only from matrix rows. Fix: add a matrix row for that test with Task 24; no code change — Fixable: true
