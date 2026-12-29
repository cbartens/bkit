Verdict: PASS
Failures: 0
Fixable: false
Tasks: 6, 7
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

- Judged on commits `d49fb4949` (tests) and `0d16d77bf` (code). `git log 7166fbbc5..HEAD -- .bkit/core/engine/checks/` lists only those two, so the `dev` merge `9c59bacc6` touched none of the files these tasks change.
- Task 6: `stripUnsafeTipChars` / `stripUnsafeTipPath` moved from `checks/tips/catalogue.ts` to `checks/tips/detect.ts` as exports, and `catalogue.ts` now imports them, so the code is shared, not copied. In `buildGithubProjectAdvisory` (`checks/after/github.ts`), the only file paths that reach `detect` are the `projectsToolsetFiles(cwd).omitting` entries, and each now passes through `stripUnsafeTipPath`. The `TEST FIRST` test exists and passes.
- Task 7: `parseCodexMcpTables` collects `http_headers` in a per-name `headers` map for the whole file, then attaches them after the loop only to names in `tables`. A `tsx` probe on the worktree code gave `detectProjectsToolset` = `missing` and `listMcpServerHeaders` = `[{ file: ".codex/config.toml", value: "context,issues" }]` for all four layouts in the challenge finding: sub-table first with a quoted key, sub-table first with a bare key, root dotted key before `url`, and `[mcp_servers]` dotted `github.http_headers` before `github.url`. A header-only `[mcp_servers.x.http_headers]` gave `unknown` and no server entry. Both `TEST FIRST` tests exist and pass.
- Test run: `pnpm exec vitest run` on `checks/after/github.test.ts`, `checks/tips/detect.test.ts` and `checks/tips/catalogue.test.ts` (the three test files for the changed source files). Result: 3 files, 246 tests passed, exit 0, at load 14.78.
- `dist/checks/after/github.js`, `dist/checks/tips/detect.js` and `dist/checks/tips/catalogue.js` changed in the same commit as their sources and carry the new symbols. `pnpm build` was not run, because this step does not build.
- Test-first audit `build-tests-green-2-1.md`: `Enforced: true`, `Gaps: 0`, `Unproven: 0`, all three tests red then green. It has no `Taken over`, `Updated tests` or `Already landed` section.
- Derived Test Matrix: the Task 6 row and the Task 7 sub-table row are each named in their task's `TEST FIRST`, as group 1 verify also counted them. The second Task 7 test (dotted key) has no matrix row. That is an extra test, not a missing one, so it is no gap.
- Documentation Updates: no row names group 2 work, and observability does not apply. No `bkit-text-ceiling.json` change between `7166fbbc5` and `0d16d77bf`.
- Five-host parity: Task 6 cleans every host's file path the same way. Task 7 fixes Codex-only TOML parsing. No host is left out.
- Decision record `build-decision-1-1.md` (plan accepted, 2026-12-19) has no bearing on group 2. No earlier group 2 verify or remediation logs exist.
- `d49fb4949` also adds six build-challenge deferral rows to `docs/deferrals.jsonl`. They are the challenge step's output, not group 2 tasks, and were not judged here.

## Identified Gaps Log

None

