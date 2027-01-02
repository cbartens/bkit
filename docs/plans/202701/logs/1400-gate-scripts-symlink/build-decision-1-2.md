Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202701/1400-gate-scripts-symlink-plan.md

**Q1 — Plan review:** The list below replaces the one in `build-decision-1-1.md`. Only the name of the sample file changes: it now ends in `.mjs.txt`, so that the slop check does not read it as code. Is the corrected plan right, and may the build make the protected edits listed below? They make a check run also when it is called through a linked folder, with and without Node's option `--preserve-symlinks-main`. They stop the changed-files gate from running a test twice, keep throwaway spike code out of the slop check, and let `bkit upgrade` replace an unedited older copy of `bkit-test-awake.mjs`. Check one assumption first: whatever imports one of these scripts was itself started from an existing file, because with any other value the import now fails with an error.
Sensitive-file changes:
- `.bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`.
- `.bkit/templates/scripts/ci/bkit-check-capstone.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`; `import path from "node:path"`, used nowhere else, becomes `import fs from "node:fs"`.
- `.bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`.
- `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`. A test file that a passing `related` run has reported is left out of `named`; if `related` fails or reports no file list, `named` runs everything, as today.
- `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: the start check becomes `if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {`; `realpathSync` joins the existing `node:fs` import; in the `node:url` import, `pathToFileURL`, used nowhere else, becomes `fileURLToPath`.
- `.bkit/templates/scripts/ci/bkit-unit-budget.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`; `import fs from "node:fs"` is added; in the `node:url` import, `pathToFileURL`, used nowhere else, becomes `fileURLToPath`.
- `.bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs`: the start check becomes `if (fs.realpathSync(process.argv[1] ?? "") === fs.realpathSync(fileURLToPath(import.meta.url))) {`; in the `node:url` import, `pathToFileURL`, used nowhere else, becomes `fileURLToPath`.
- `.bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`.
- `scripts/ci/bkit-check-capstone.mjs`: the same bytes as its template.
- `scripts/ci/bkit-check-dependency-audit.mjs`: the same bytes as its template.
- `scripts/ci/bkit-test-awake.mjs`: the same bytes as its template.
- `scripts/ci/bkit-test-file.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`.
- `scripts/ci/bkit-test-powers.mjs`: the start check (line 49) becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`.
- `scripts/ci/lanes/bkit-resolve-push-base.mjs`: the same bytes as its template.
- `scripts/cleanup/bkit-tmp-prune.mjs`: the same bytes as its template.
- `scripts/gate/bkit-gate-changed.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`. A test file that a passing `related` run has reported is left out of `named`; if `related` fails or reports no file list, `named` runs everything, as today.
- `scripts/harvest/bkit-harvest.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`.
- `.bkit/templates/slop-scan.config.json`: `ignores` gains `docs/plans/**/spike/**`.
- `slop-scan.config.json`: `ignores` gains `docs/plans/**/spike/**`.
- `.bkit/core/engine/install/modules/core.ts`: `SHIPPED_AWAKE_HASHES` gains the entry `"4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8"`, the text of releases 6.3.0 and 6.4.0.
- `dist/install/modules/core.js`: rebuilt by `pnpm build` from that change, with the same entry.
- `.bkit/core/engine/install/modules/core.integration.test.ts`: one new test, `replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, once`. No existing test changes.
- `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt`: new, byte for byte `.bkit/templates/scripts/ci/bkit-test-awake.mjs` of tag `v6.4.0`.
- `docs/migrations.md`: in the row `Machine-lock copies without the hold limit`, the versions `6.1.0-6.2.x` become `6.1.0-6.4.x`.

Accept also approves these sensitive-file changes.
A) Accept — the plan and its sensitive-file changes are approved, and the build starts
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked
