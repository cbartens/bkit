Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (the plan has 3 groups).

## Integration Gaps

1. The skipped-prune report and the ship summary do not fit together (TASK 8 in group 2, TASK 2 in group 1). When `.agents/skills.md` is missing, `skills recommend --artifact` writes one `Skipped:` line with no heading to `ship-prune-skills.md`. `skills prune` returns before it rewrites the report. Step 7 then passes the non-empty file to `steps finish`. `buildSummary` copies the file body as it is, so `ship-summary.md` gets no `## Pruned Skills` heading, and the `Skipped:` line ends up under `## Risks and Action Items`. A tsx probe on `buildSummary` reproduced this. TASK 2's field requires `## Pruned Skills` whenever the file exists. Fixable.

Other cross-group contracts were checked and hold:
- `## Skills by Group` written by the installer prompt is read by `parseGroupSkills` (brief) and by `buildSummary` (build summary). Both accept `None.`.
- Writer prompts log a column-0 ``SKILL — read: `{path}` `` line. `readSkillsInBuild` (ship) and `buildSummary` (build) read that same line.
- The installer's pinned `## Newly Installed` bullet is the only shape `priorBuildInstalls` reads.
- Step 10 Holistic gives `build-install-skills.md` to the gaps-remediate prompt, which uses it in Holistic mode.
- Status rows carry the install log and the tests/tasks log artifacts that the summary looks up.
- `{PR_NUMBER}` is held before ship Step 7.

## Previously Attempted

None for holistic verification. Earlier group reports: `build-plan-verify-1-1.md` and `build-plan-verify-1-2.md` (Group 1, CONCERNS, gaps carried by Tasks 6-11 through `build-decision-1-2.md`), `build-plan-verify-2-1.md` (Group 2, PASS), and `build-plan-verify-3-1.md` (Group 3, FAIL on the word ceiling).

## Notes

- Checks run in the worktree:
  - All 11 `DONE WHEN` test files ran once through `pnpm bkit:test:file`: `context.test.ts`, `summary.test.ts`, `skills.test.ts`, `cli-doc.test.ts`, `workflow-shape.test.ts`, `hosts.test.ts`, `agent-text-ceiling.test.ts`, `instructions-coverage.test.ts`, `instructions.test.ts`, `ship-invariants.test.ts` and `local-gate-audit.test.ts`. Result: `Test Files  11 passed (11)`, `Tests  1247 passed | 3 skipped (1250)`, exit 0 (`tmp/1127-holistic-verify-tests.log`).
  - `pnpm bkit:text:ceiling check` printed `ok — rules 5751, prompts 86107, workflows 58577` and exited 0.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0.
  - `node dist/cli.js check` exited 0 with `0 write(s) would occur` and 0 blockers.
  - `ledgers query` shows `build-installs-skills-that-no-code-writing-agent-is-told-to-open` as `status: CLOSED`.
  - `dist/` has no change against HEAD.
  - `pnpm bkit:generate` and `bkit:check:dist` were not run, because this verifier does not build. TASK 5's generation pass is taken from the build logs.
- `scripts/gate/bkit-text-ceiling.json`: commit `448760c47` raises prompts to 86107 and workflows to 58577 and changes both `reason` values. This is the owner's raise, and `build-decision-1-3.md` records the owner's Q1 `Fix now` (owner, 2026-12-25). So the Group 3 ceiling gap is closed, and TASK 11's `DONE WHEN` is met.
- Decision records: `build-decision-1-1.md` accepts the plan. `build-decision-1-2.md` routes the Group 1 gaps to Tasks 6-11 (answered `by: worker`, not assumed). Tasks 1, 2, 4 and 5 are judged satisfied because Tasks 6-11 closed those gaps:
  - The ship lifecycle test now passes.
  - Recommend is optional-artifact with evidence lists.
  - The failure row is CLOSED.
  - Dotted and bare group paths are accepted.
- TASK 11's plan checkbox is still `[ ]`. That is left over from the Group 3 FAIL. This report judges TASK 11 from the codebase.
- No test-first audit report was supplied, so step 8 did not apply. No test is logged `test-loosened`.
- Observations that are not gaps:
  - `## Skills` in the build summary is a `| Group | Given | Read |` table with `None.` cells, not the `- Group {N}: given ...; read ...` bullets the Architecture describes. No `DONE WHEN` or test pins the format.
  - `## Pruned Skills` is placed before `## Recommended Next Step`, not straight after `## Pull Request`.
  - The build summary counts only `SKILL.md` reads. Linked `.md` reads appear only in the logs and in ship evidence.
  - The reason strings differ from the Architecture wording, as Group 2 already noted.
  - The `DONE WHEN` fields of Tasks 6-10 describe behaviour without naming their test files. Each Derived Test Matrix row's test is named in its task's `TEST FIRST` and passes.
- Errors and warnings go through `ctx.log` (`[bkit-skills]`, `[bkit-context]`), as `docs/observability.md` requires.
- Every `Documentation Updates` row is done: the catalogs, `cli.md`, `instructions.md`, `docs/testing.md`, the plan-time decision and deferral rows, and the CLOSED failure row.

## Identified Gaps Log

INTEGRATION: TASK 8 (group 2) and TASK 2 (group 1) — with `.agents/skills.md` missing, `skills recommend --artifact` writes only `Skipped: .agents/skills.md missing — skill prune skipped.` to `ship-prune-skills.md` (`skills.ts:192`, `prune` returns before its artifact rewrite), Step 7 passes the non-empty file to `steps finish`, and `buildSummary` (`summary.ts:1296-1302`) pushes the raw file body with no heading, so `ship-summary.md` has no `## Pruned Skills` section and the skip line lands under `## Risks and Action Items` (reproduced with a tsx probe on `buildSummary`). TASK 2's field requires `## Pruned Skills` whenever `ship-prune-skills.md` exists, and the Architecture lists the `Skipped:` line as that section's body; give the skip artifact the heading or have `buildSummary` add it, and extend `summary.test.ts` `renders ship Pruned Skills section from ship-prune-skills.md` through a takeover task with the skip-line case. — Fixable: true
