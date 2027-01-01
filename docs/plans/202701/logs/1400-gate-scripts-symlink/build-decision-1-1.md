Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202701/1400-gate-scripts-symlink-plan.md

**Q1 — Plan review:** Is the plan right, and may the build make the protected edits listed below? They make a check run also when it is called through a linked folder, stop the changed-files gate from running a test twice, and keep throwaway spike code out of the slop check. Check two assumptions first. One: nobody starts these scripts with Node's option `--preserve-symlinks-main`, because with that option a call through a linked folder runs today and would end with exit 0 without running after the approved line. Two: whatever imports one of these scripts was itself started from an existing file, because with any other value the import now fails with an error. The plan's own Open Questions Q1 and Q2 offer a wider edit for each of two gaps. Accept takes their option A, no wider edit. To choose option B of either, change the plan's list of protected edits before you accept.
Sensitive-file changes:
- `.bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs`: in the start check, `path.resolve(process.argv[1])` becomes `fs.realpathSync(process.argv[1])`.
- `.bkit/templates/scripts/ci/bkit-check-capstone.mjs`: in the start check, `path.resolve(process.argv[1])` becomes `fs.realpathSync(process.argv[1])`; `import path from "node:path"`, used nowhere else, becomes `import fs from "node:fs"`.
- `.bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs`: in the start check, `path.resolve(process.argv[1])` becomes `fs.realpathSync(process.argv[1])`.
- `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: in the start check, `path.resolve(process.argv[1])` becomes `fs.realpathSync(process.argv[1])`. A test file that a passing `related` run has reported is left out of `named`; if `related` fails or reports no file list, `named` runs everything, as today.
- `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: in the start check, `pathToFileURL(process.argv[1])` becomes `pathToFileURL(realpathSync(process.argv[1]))`; `realpathSync` joins the existing `node:fs` import.
- `.bkit/templates/scripts/ci/bkit-unit-budget.mjs`: in the start check, `pathToFileURL(process.argv[1])` becomes `pathToFileURL(fs.realpathSync(process.argv[1]))`; `import fs from "node:fs"` is added.
- `.bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs`: in the start check, `pathToFileURL(process.argv[1] ?? "")` becomes `pathToFileURL(fs.realpathSync(process.argv[1] ?? ""))`.
- `.bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs`: in the start check, `path.resolve(process.argv[1])` becomes `fs.realpathSync(process.argv[1])`.
- `scripts/ci/bkit-check-capstone.mjs`: the same bytes as its template.
- `scripts/ci/bkit-check-dependency-audit.mjs`: the same bytes as its template.
- `scripts/ci/bkit-test-awake.mjs`: the same bytes as its template.
- `scripts/ci/bkit-test-file.mjs`: in the start check, `path.resolve(process.argv[1])` becomes `fs.realpathSync(process.argv[1])`.
- `scripts/ci/bkit-test-powers.mjs`: in the start check (line 49), `path.resolve(process.argv[1])` becomes `fs.realpathSync(process.argv[1])`.
- `scripts/ci/lanes/bkit-resolve-push-base.mjs`: the same bytes as its template.
- `scripts/cleanup/bkit-tmp-prune.mjs`: the same bytes as its template.
- `scripts/gate/bkit-gate-changed.mjs`: in the start check, `path.resolve(process.argv[1])` becomes `fs.realpathSync(process.argv[1])`. A test file that a passing `related` run has reported is left out of `named`; if `related` fails or reports no file list, `named` runs everything, as today.
- `scripts/harvest/bkit-harvest.mjs`: in the start check, `path.resolve(process.argv[1])` becomes `fs.realpathSync(process.argv[1])`.
- `.bkit/templates/slop-scan.config.json`: `ignores` gains `docs/plans/**/spike/**`.
- `slop-scan.config.json`: `ignores` gains `docs/plans/**/spike/**`.

Accept also approves these sensitive-file changes.
A) Accept — the plan and its sensitive-file changes are approved, and the build starts
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked
