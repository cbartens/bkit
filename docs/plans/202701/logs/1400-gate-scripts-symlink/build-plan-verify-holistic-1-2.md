Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2.

## Integration Gaps

0. What was checked between the groups and tasks:

- **Task 1 with Tasks 5 to 7:** group 2 rewrote parts of both changed-files gates after Task 1 changed their start checks. Both gates still hold the approved start check, and `ci-scripts.test.ts`, run again in this step, starts both through a symlinked folder.
- **Task 2 with Tasks 6 and 7:** both gates use the same rule. A file is left out of `named` only when `related` exited 0, the report holds no entry for it that is not passed, and it has at least as many passed entries as `vitest list` prints. The shipped gate applies the rule only with `BKIT_TEST_REPORT_DIR`; bkit's own gate always does.
- **Task 2 with Task 5:** bkit's own gate names the same reporters as `vitest.config.ts` sets (`default`, and `junit` or `github-actions`), so its `--reporter` arguments drop none. The shipped gate without a report folder names none.
- **Task 1 with Task 4:** the 6.3.0 and 6.4.0 text of `bkit-test-awake.mjs` is in `SHIPPED_AWAKE_HASHES`, in `core.ts` and in `dist/`.
- **Templates and own copies:** the five copied scripts are byte-equal to their templates, and `bkit check` reports 0 writes after the merge of `dev`.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (PASS) covered group 1 only, before the challenge added group 2.
- Group 1: `build-plan-verify-1-1.md` (CONCERNS, 2 gaps, both closed) and `build-plan-verify-1-2.md` (PASS).
- Group 2: `build-plan-verify-2-1.md` (PASS).

## Notes

All seven tasks are satisfied.

- **Changed since the earlier reports:**
  - Since the first holistic report, the only changed code files are the two gates, their test file and `.husky/pre-push`.
  - Since the group 2 report, no gate, template script, engine file or test changed. The commits are the revert of `.husky/pre-push` and a merge of `dev` with one documentation edit.
- **Task 1:** the `git grep` in `DONE WHEN` prints nothing now and hits 17 files at `e07ee275d`.
- **Task 4:** the SHA-256 of the fixture equals the new entry and the template at `v6.3.0` and `v6.4.0`.
- **Task 7:** the template holds none of `READ_REPORTERS`, `configuredReporterArgs` or `resolveConfig`, and without a report folder it adds no reporter and calls no list.
- **Checks run in this step:**
  - `pnpm bkit:test:file .bkit/core/engine/audits/templates/ci-scripts.test.ts`: 33 passed, exit 0.
  - `pnpm bkit check`: 0 writes. `pnpm bkit:lint:prose`: 0 errors, 3 warnings.
  - Prettier on six changed files and Oxlint on the two gates and their test file: exit 0.
- **Evidence kept from earlier reports, not repeated:**
  - `scripts/gate/bkit-gate-changed.test.mjs`, 38 of 38 passed, from `build-plan-verify-2-1.md` and `build-tests-green-2-1.md`. Its files have not changed since `3f76f33c8`.
  - `templates-content.test.ts`, `dogfood-templates.test.ts` and `core.integration.test.ts`, and the `slop-scan` probe of Task 3, from `build-plan-verify-holistic-1-1.md`. The files of Tasks 3 and 4 have not changed since.
- **Not run:** the full suite, type check, slop gate, `pnpm build` and `pnpm bkit:generate`. The whole-build gate follows this step.
- **Owner decision Q107 B:** `docs/decisions.jsonl`, key `1400-shipped-gate-skips-nothing-without-a-report-folder`. Without a report folder, the shipped gate still runs a test twice when it both imports and names a changed file. So the plan's success criterion on double runs, and its line "The changed-files gate no longer runs a test twice", hold for the shipped gate only with a report folder. This is accepted, not a gap; release notes should state it.
- **Taken over by Task 7:** `the template gate leaves out only what a passing related run reported` (Task 2) and `both gates leave a file out only when every project passed it` (Task 6). Their template cases now run with a report folder, and each gains assertions for a run without one. The change follows the owner's decision, so it loosens nothing.
- **Sensitive files:**
  - `build-decision-1-2.md`, Q1 Accept by the manager, lists the group 1 edits (assumed, not the owner's acceptance).
  - The list does not word the group 2 edits of the two gates. They leave out fewer files than the approved line allows, and rest on the owner's Q107 B (Task 7) and the manager's recorded instruction in the brief (Task 6). No gap.
- **`.husky/pre-push`:** equal to `dev` again, so the open point of the first holistic report is settled.
- **Open, recorded in `docs/failures.jsonl`:**
  - `gate-changed-test-file-ends-before-its-last-tests`: the gate test file can end early and report tests as not run.
  - `insert-ignore-and-secrets-start-checks-miss-preserve-symlinks-main`: two scripts outside this plan's 17.
- **Limit in this step:** the output stub was written through the shell, not with the write tool. The hook allowed it with a notice.

## Identified Gaps Log

None

