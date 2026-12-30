Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

9 of 9 groups in the plan (19 of 19 tasks). Task Group 9 was checked in this attempt. The judgement of Tasks 1 to 18 and of the integration between Groups 1 to 8 rests on attempts 2 and 3, because the files they judged are the same, apart from the Group 9 changes named in Notes.

## Integration Gaps

0 integration gaps. What was checked between Group 9 and the rest:

- **Landing and `syncLocalDev` (Groups 1, 2, 3 and 8):** a re-run that finds an earlier landing goes through the same audit, lock release and sync as a first run, and emits the same fields. The sync gets the earlier landing's commit, so its line names the right commit even when `dev` has moved on.
- **Trial with a real stop:** the current `dist/cli.js` ran in scratch repositories with a bare remote and an offline package runner. The script sent SIGTERM to its own `branches land` process during the install in the main checkout, for a design and a plan close. Every re-run exited 0 with the first landing as `landedSha`, `canonicalRef` `origin/dev`, 0 pushes and an unchanged remote, and never said "nothing landed". `localDev` followed the state of the checkout:
  - Nothing else happened: `equal`.
  - Another landing followed: `fast-forwarded`, with one install.
  - Another landing followed, and the main checkout has an edit to the same file: `blocked`, `edited-files`, and the line says 1 behind.
  - The owner made a local commit: `ahead`, with `dev` left where it was.
- **Workflows that call `branches land` (Group 6):** `bkit-design.md` and `bkit-plan.md` did not change. They read `canonicalRef` and `localDev.line` at exit 0, and a recognised landing prints both. Their re-run line after an MCP merge (`--pr`, `--merged-sha`) is covered by a passing test.
- **Reachability contract (Group 5):** `land` still reports `localDev`; `local-dev-reachability.test.ts` passes.
- **Docs and help:** the `land` help, both `cli.md` copies, both `workflows.md` copies and `docs/testing.md` state the decided rule and match the code. The two pairs of copies differ only in their marker line.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `PASS`, 7 groups, 15 tasks.
- `build-plan-verify-holistic-1-2.md`: `CONCERNS`, 8 groups, 18 tasks, 1 gap, fixed in `build-plan-gaps-remediate-holistic-1-2-log.md`.
- `build-plan-verify-holistic-1-3.md`: `PASS`, 8 groups, 18 tasks.
- Group 9 was verified in `build-plan-verify-9-1.md` to `9-4`; the last one is `PASS`.

## Notes

**What changed since attempt 3** (`git diff f1fe4db14 HEAD`, outside `docs/plans`): 13 files, all from Group 9 or written beside it.

- `branches.ts` and its `dist/` file, `close-squash.integration.test.ts`, both copies of `cli.md` and `workflows.md`, `.bkit/version` (two checksums) and `docs/testing.md` (one row).
- New rows only in `docs/deferrals.jsonl` (5), `docs/failures.jsonl` (2), `docs/knowledge.jsonl` (6) and `.bkit/friction.jsonl` (10, all about an unavailable tracker comment source, with no effect on the feature).
- The plan gained Task Group 9 and two rows in the `Derived Test Matrix`.
- Not changed: the workflow sources and their installed copies, `local-dev.ts`, `ledgers.ts`, `workflows.ts`, `worktrees.ts`, `.husky`, `scripts`, `docs/observability.md`, `docs/deployments.md` and `docs/decisions.jsonl`.

**Checks run in this attempt, all exit 0:**

- `vitest run`, two named files at a time: `close-squash.integration` and `local-dev-reachability` (28 passed), `branches-sync` and `local-dev` (149), `workflow-shape` and `skip-ci-subject-audit` (473), `ledger-integrity` and `cli-doc` (38), `conventions` and `shipped-docs-refs` (336).
- `bkit-check-dist.mjs --ref=HEAD`, `bkit-text-ceiling.mjs check`, `bkit check`, the read-only runs of `instructions.ts` and `cli-doc.ts`, `format:tables:check`, `bkit:lint:prose` (0 errors, 3 warnings) and Prettier on the changed source and doc files.
- `devHoldsBranch`, `carriesInOrder`, `handLines`, `pruneOnly` and `fastForwardDev` appear nowhere in the source or `dist/`. The deferral `849-publish-dev-advice-stays-with-842` is `CLOSED`, and both ship decisions are `SUPERSEDED`.

**Taken from earlier reports, not repeated:** the other test files of the feature, the search for the 81 earlier `TEST FIRST` entries by title, and the review of the code of Groups 1 to 8 (attempts 2 and 3); the kept-branch stops and the comparison with the build before Group 9 (`build-plan-verify-9-3.md`); the group gate (`build-group-gate-9-4.md`, whose file is truncated and ends with "every stage passed").

**LOW, no gap:**

- The `land` help for exit 10 says "(nothing landed)". On a re-run whose fetch fails, that is not known; the message at run time correctly says that it cannot tell. The help for exit 17 does not name an unreadable history of `origin/dev`. `build-plan-verify-9-3.md` already named the first point. No ledger row covers either.
- When only the `branches land` process gets the stop signal, the install it started runs on; the eight stub installs of those trials did. When the whole process group got the signal, the stub install ended. The comment on `install` in `local-dev.ts` describes this. A re-run after a further landing can then start a second install beside the first, which is the overlap in the open deferral whose key ends in `local-dev-ts-240-5aa8734c`.
- The other known limits of the re-run are in the open deferral `849-land-rerun-recognition-limits`.

**Not run:**

- The full test suite, `bkit tests changed` and the `bkit:gate:*` scripts, because the gate runs afterwards.
- `pnpm build`, `pnpm instructions:sync` and `pnpm cli:sync`, because they write.
- A real GitHub merge.
- Manual Verification Steps 1 to 4: not run, because they are the manager's, on the owner's computer.

**To do before landing:** remove the four added lines in `.husky/pre-push`, as the earlier holistic reports say. The file has not changed since commit `457767e23`.

**Accepted or left as instructed:**

- `build-decision-1-1.md` (`PLAN_REVIEW`, owner answer "Q36 A") covers the protected edits. Its approval of `branches.ts` names only wording; the caller classes the Task 19 edits there as ordinary engine work.
- `build-decision-1-2.md` accepts the two gaps of Group 9 attempt 3: assumed, not the owner's acceptance. This verdict does not rest on it, because both gaps were closed by commits.
- The manager's rule for Task 19: an earlier landing counts only when the branch is gone.
- `bkit-text-ceiling.json`: `workflows` lowered from 59159 to 59156 earlier, unchanged by Group 9.
- The "12 steps" comments in `.husky/pre-push` and its template, `docs/capabilities.md`, and the rows in `docs/deferrals.jsonl` whose key starts with `849-`.

**Test-first audit:** no holistic audit report was supplied. The last Group 9 audit has `Enforced: true`, 0 gaps and 0 unproven. This report wrote no ledger row.

**Reading limits:** the supplied diff has partial diff coverage, so only its header was read; the feature was read with `git diff` over the ranges above. Of the group reports, only those of Group 9 were read in full.

## Identified Gaps Log

None
