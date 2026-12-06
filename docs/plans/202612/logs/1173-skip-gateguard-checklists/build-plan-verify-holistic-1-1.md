Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1 (the plan has one group).

## Integration Gaps

0. The edit-tool side (`isScratchPath` in `prepareAdvice`, task 1 and 2) and the shell side (`scratchTarget` in `addEvidenceTarget`, task 3) apply the same rule: outside the repository, or the repo-root `tmp` folder or under it, compared on real paths. Both find the same root in a normal checkout and a linked worktree: `editRepoRoot` takes the nearest folder holding `.git`, and `checkoutTop` takes the guard's `git` top. Shell per-file checklists go through `shellTargetBlocks` → `prepareAdvice`, so a mixed command's repo target keeps its block and the scratch target gets none on both sides. The edit-tier refuse-once (`editTier` / `editTierGate`) still uses the shared `editRepoRelative` resolution, and its tiers and text did not change. The task 4 docs (`.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/prompts.md`) and their rendered copies match the code. All five gateguard bundles carry `isScratchPath`, and all five guardrails bundles (OpenCode's plugin included) carry `scratchTarget` and `realPathOf`.

## Previously Attempted

- `build-plan-verify-1-1.md` (group 1, attempt 1): CONCERNS, 1 gap (a missing space in the `addEvidenceTarget` doc comment). `build-plan-gaps-remediate-1-1-log.md` fixed it.
- `build-plan-verify-1-2.md` (group 1, attempt 2): PASS, Tasks 1-5.
- This is the first holistic attempt.

## Notes

- Mode `Holistic`, judged against `tmp/bkit-diff-1173-skip-gateguard-checklists.md` (the full feature diff). No `build-decision-*.md` records exist.
- Test-first audit (`build-tests-green-1-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. All 13 planned tests went red, then green. The audit has no `Taken over`, `Unproven`, `Updated tests` or `Already landed` section. The renamed `edit tiers › a write outside the repo is refused once, then runs with no checklist` tightens the old `onceThenRuns(host)` expectation to `[true, false, false, false]` with empty retry advisories, so it is not loosened.
- Test run (verifier, `bash scripts/ci/bkit-machine-lock.sh run "verify-1173-holistic" --lock tests`, exit 0): `guardrails-tiers.test.ts`, `gateguard-parity.integration.test.ts`, `guardrails-parity.integration.test.ts` and `gateguard-dogfood.integration.test.ts` all passed: 4 files, 576 tests, 0 failed. Log: `/private/tmp/claude-501/s/843882968971/scratchpad/verify-holistic-tests.log`.
- `pnpm tsx .bkit/core/engine/cli.ts check` exited 0 with "0 write(s) would occur" and 0 blockers (14 advisories). Log: `/private/tmp/claude-501/s/843882968971/scratchpad/verify-holistic-check.log`.
- Task 5 fresh-consumer check: the verifier's mandate rules out builds and installs, so it did not repeat `pnpm build` and `node dist/cli.js install --claude`. Instead it piped `Write` payloads from a fresh `git init` folder into the worktree's rendered `.claude/hooks/bkit-gateguard.cjs`. `tmp/notes.md` printed nothing, and `src/notes.ts` printed "New file". The execute log records the full fresh-install run. No engine `.ts` changed, so `dist/` has nothing to commit.
- Task 3 stays on the `Tasks` line because its `DONE WHEN` holds: the four shell tests and the existing suites pass. The logged gap is about test strength. The TEST FIRST names the command `echo x > /opt/bkit-scratch/notes.ts`, but the test writes to a path under `os.tmpdir()` instead. On macOS that path resolves to `/private/var/folders/...`, which `isQuietLiteral` does not silence, so the case proves the rule locally. On the Linux CI runners the path is under `/tmp/`, which `isQuietLiteral` already silences, so the outside-repository case there passes even without `scratchTarget`. The fix round should swap in the planned literal.
- Mandatory checks: each of the 13 `Derived Test Matrix` rows maps to one task's `TEST FIRST` test that its `DONE WHEN` covers. The plan has no `Documentation Updates` section. `docs/observability.md` needs nothing, because the change adds no error path.

## Identified Gaps Log

Gaps: 1

TASK 3: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout` — the TEST FIRST names `echo x > /opt/bkit-scratch/notes.ts`, but the test writes to `${outside}` under `os.tmpdir()`; on the Linux CI runners (`runs-on: ubuntu-latest`, `os.tmpdir()` = `/tmp`) that literal already matches `isQuietLiteral` (`^/tmp/`), so the outside-repository case passes there without `scratchTarget`; use the planned `/opt/bkit-scratch/notes.ts` literal (missing paths resolve through `realPathOf` as-is) — Fixable: true
