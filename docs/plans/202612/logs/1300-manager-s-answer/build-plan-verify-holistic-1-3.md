Verdict: FAIL
Failures: 1
Fixable: false
Tasks: 2, 4, 5, 9, 11, 12, 13, 14, 15
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

5 of 5. The plan has 5 groups.

## Integration Gaps

0 logged as `INTEGRATION:` lines. The groups' code fits together:

- Groups 1 and 2: the readers (Task 2) match the values the migration (Tasks 1 and 11) and the writers (Task 3) produce. The one cross-group failure is the status-log drift, logged once under `TASK 1`. It names Tasks 3, 6, 7, 8 and 10, whose `bkit check` clause it breaks.
- Groups 3 and 5: `apply --by=manager` runs three checks before it writes a row: the owner-answered check (Task 13), the `whoMayAnswer` refusal (Tasks 7 and 12) and the `managedRunFor` binding (Tasks 4 and 6). The worker refusal (Task 14) reads the header's point through `headerAskPoint`. Its map restates `MANAGER_ANSWER_POINTS` and `OWNER_ONLY_QUESTIONS` instead of importing them. That is a duplicated fact, not a gap.
- Groups 4 and 5: `handoverShow` (Task 15) is built from the same question lines as the Task 9 `Who may answer` block.
  - `counts` and `check` print it.
  - `bkit-build.md` holds it as `PAUSE_HANDOVER_SHOW` in step 2, clears it with `PAUSE_SHOW`, and quotes it in step 7.
  - The host mirrors, `.bkit/cli.md`, `.bkit/workflows.md` and the render snapshot all match. `bkit check` reports no mirror drift: its only writes are the status logs and the version pin.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: PASS, 0 gaps.
- `build-plan-verify-holistic-1-2.md`: FAIL, 4 gaps.
  - `TASK 1` status-log drift: Fixable: false. It is still open (see below).
  - `TASK 15` word ceiling: fixed in `build-plan-gaps-remediate-holistic-1-2-log.md` by a 9-word trim in `bkit-build.md`.
  - `TASK 15` render snapshot: fixed by regenerating it.
  - `TASK 10` slop: fixed. The `managedRunFor` and `migrateStatusLogs` catches now return only on `ENOENT` / `ENOTDIR` and rethrow other errors.
  - That remediation's holistic gate exited 0.
- After it, `e7fac3a32` restored the 37 other-feature status logs to dev's content again, and `9988e742e` removed the stray `scripts/gate/probe-KeJcOh/` folder that the remediation commit had picked up.

## Notes

- Partial diff coverage. `tmp/bkit-diff-1300-manager-s-answer.md` shows the 20 largest files only. Every engine, workflow and doc file is under `not shown whole`, so those files were read directly and through `git diff 3d97dcd21 HEAD`. Since attempt 2, the only source changes are the two narrowed catches, the `bkit-build.md` trim, its mirrors and snapshot, and `dist/`. `scripts/gate/bkit-text-ceiling.json` has no change on the branch.
- The branch also adds the `nodejs-core` skill (`.agents/skills/nodejs-core/**`, `.claude/skills/nodejs-core`, `skills-lock.json`). The build's install-skills step added it (`build-install-skills.md`), so it is not plan work and not a gap.
- The `bkit-build.md` trim drops "alone" and "full" from "gives that loop alone one more full allowance". The routing comes from `bkit decisions route`, so behaviour does not change, and `instructions.test.ts` passes. This is a wording note only.
- Tests run under a private TMPDIR, load average 5.5 to 10:
  - `migrate.test.ts`, `version-file.test.ts`, `lib.test.ts`, `open-decision.test.ts`, `counters.test.ts`, `summary.test.ts`, `ask-point-authority.test.ts`, `workflow-shape.test.ts`, `owner-wait-rows.test.ts`, `counter-prose-audit.test.ts`, `render/trackers.test.ts`, `render/hosts.test.ts`, `tools/cli-doc.test.ts` and `tools/instructions.test.ts`: 1447 passed.
  - `decisions.test.ts`, `plans.test.ts`, `tasks.test.ts`, `challenge.test.ts`, `checks/tips/index.test.ts`, `ledgers/status.test.ts` and `workflows.test.ts`: 687 passed.
  - `core.integration.test.ts` and `ship-verdict.integration.test.ts`: 194 passed.
  - `workflows.integration.test.ts`, the plan-review and checkout-relative cases: 5 passed, 10 skipped by `-t`.
- Every `Derived Test Matrix` name, every `TEST FIRST` name and every test a `DONE WHEN` names exists in its file. A control search with a made-up name returned 0. The Task 2 `it.each` is now three named `it` cases (`owner`, `worker`, `manager`), which covers both Task 2 `TEST FIRST` names.
- `DONE WHEN` searches. Each printed nothing, and each has a control search that hits:
  - Task 3: the code search and the test search.
  - Task 11: `activeRoots` in `core.ts`, and the test search. `activeRoots` is not exported from `plans.ts`.
  - Task 12: the task-marker regex.
  - Task 10: the catalog search.
  - The exception is Task 1's status-log search, which lists the 37 restored logs (the gap).
- Other checks:
  - `node scripts/gate/bkit-check-dist.mjs --ref=HEAD` exits 0.
  - `pnpm bkit:text:ceiling check` passes (workflows 58512, at the ceiling).
  - `.bkit/version` holds no `status.jsonl` hash.
  - Every `[dry-run]` rename line from `node dist/cli.js check` names a path in this checkout, so Task 11's last clause holds.
  - `docs/migrations.md` names the checkout the upgrade runs in only.
  - `cli.md` and `workflows.md` name `handoverShow`.
- Slop: the manager's `tmp/1300-slop-delta.txt` (base `d470d0d3`, which is the current merge-base with `origin/dev`) reports 0 added findings. Not run here: `pnpm bkit:slop:delta` and `pnpm bkit:gate:static`, per the local-test rule. The static gate would fail anyway on `bkit check`.
- Tasks 1, 3, 6, 7, 8 and 10 are left off the `Tasks` line only because of the `bkit check` clause (the one `TASK 1` gap). Every other `DONE WHEN` item of those tasks holds. Task 15 is satisfied now: the ceiling and snapshot gaps from attempt 2 are closed.
- The `TASK 1` gap stays `Fixable: false`. It comes from the manager's direction (status row `directed-fix`, episode `1300-restore-other-logs`), not from code. The manager's run note says the decision is still pending. No decision record accepts the drift, and a manager status row is not an owner decision.
- Test-first audits: none was supplied as input this attempt, so step 8 had nothing to decide.
- Decision records: `build-decision-1-1.md` to `build-decision-1-6.md` accept no gap. 1-1 Q1 is the owner's plan acceptance. 1-6 Q1 is the owner's `Fix now` on route 1, which Task 15 follows. Every other answer is a worker `Fix now`, `Decide` or `Try again`.
- The uncommitted `status.jsonl` change for this run (5 `engine-call` rows) belongs to the orchestrator. It was left untouched.

## Identified Gaps Log

Gaps: 1
TASK 1: the 37 other-feature `docs/plans/**/status.jsonl` logs on the branch still hold 222 `"by":"headless"` / `"by":"rerun"` rows, because the manager-directed restore to dev's content (status row `directed-fix`, episode `1300-restore-other-logs`) was repeated after holistic remediation 2 (`e7fac3a32`), so `git grep -l -E '"by":"(headless|rerun)"' -- 'docs/plans/**/status.jsonl'` lists 37 files and `node dist/cli.js check` exits 1 with `38 write(s) would occur — DRIFT DETECTED` (37 `decision-answer row(s) renamed` lines plus the `.bkit/version` pin write); Task 1's DONE WHEN (the grep prints nothing, `bkit check` passes) fails, and so do the `bkit check` clauses of Tasks 3, 6, 7, 8 and 10 (Task 10 through `pnpm bkit:gate:static`), and the `pnpm bkit check` steps in `.husky/pre-push` and `.github/workflows/bkit-ci.yml`; closing it means either committing the upgrade's rewrites, which reverses the manager's direction, or accepting the drift until landing; the manager has not decided, and no decision record accepts the drift — Fixable: false
