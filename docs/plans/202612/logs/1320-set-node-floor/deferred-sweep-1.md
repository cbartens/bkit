Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

The bar is `docs/plans/202612/1320-set-node-floor-plan.md`: its `Success Criteria` and the `DONE WHEN` lines of tasks 1 to 4. "Run here" marks a check this sweep ran, on macOS with Node 24.24.0 unless another version is named. "On record" marks a result taken from the build logs.

- `Delivered` — **The floor and the development version (tasks 1 and 4):** `package.json:44` says `>=24.22.0`, `.nvmrc:1` says `24.24.0` and `pnpm-workspace.yaml:1` says `engineStrict: true`.
- `Delivered` — **pnpm refuses below the floor (task 1):** run here, `pnpm bkit` on Node 24.16.0 exits 1 with `ERR_PNPM_UNSUPPORTED_ENGINE` and `Expected version: >=24.22.0`, and its script never starts. On Node 24.22.0 the same script starts. This sweep may not run a gate script, so the refusal of `pnpm bkit:gate:format` itself is on record: `build-plan-verify-holistic-1-2.md`, on Node 24.16.0 and 22.24.0.
- `Delivered` — **The frozen install passes (task 1):** on record for Node 24.22.0 in `build-plan-tasks-1-log.md`; not re-run here. Run here, all 131 `engines.node` ranges in `pnpm-lock.yaml` admit 24.22.0, 24.22.2 and 24.24.0.
- `Delivered` — **The cloud Node pins satisfy the full floor (task 1):** `.bkit/shared/.claude/bkit-cloud.md:55`, `.cursor/Dockerfile:30` and `.bkit/templates/.cursor/Dockerfile:30` pin 24.22.2. The test at `.bkit/core/engine/install/cloud-env.test.ts:547` compares the full version of the pin in `bkit-cloud.md`.
- `Delivered` — **Every doc that states the floor says 24.22.0 (task 2):** `.bkit/core/.bkit/README.md:98`, `.bkit/README.md:98`, `README.md:10` and `:34`, `DETAILS.md:10` and `:620`, `CONTRIBUTING.md:12`, `.bkit/shared/.claude/bkit-cloud.md:52`, and line 19 of both Cursor Dockerfiles. `docs/setup.md:22` says that `.nvmrc` pins the development version. Two searches outside the ledgers, plans, audits, changelog and `dist/` found no leftover `24+` or `>=24` as bkit's floor.
- `Delivered` — **No drift (task 2):** run here, `bkit check` reports `0 write(s) would occur`.
- `Delivered` — **The crash row is closed (tasks 2 and 4):** the latest row of `vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun` in `docs/failures.jsonl` is `CLOSED` and says that `.nvmrc` pins 24.24.0. Its evidence is on record: 6 of 6 reproduction runs passed on macOS on Node 24.22.0 and again on 24.24.0. This sweep did not repeat those runs, because other builds had the machine at a load of about 58.
- `Delivered` — **Cursor's `install` runs pnpm on the pinned Node (task 3):** line 5 of `.cursor/environment.json` and of its template starts with the approved `export PATH` prefix, the rest of the command is unchanged and the two files are identical. `.cursor/Dockerfile:31-35` unpacks Node into `/usr/local`. The test in `.bkit/core/engine/audits/templates/templates-content.test.ts` proves the choice of Node with stand-ins; no real Cursor build was run.
- `Delivered` — **The floor test accepts newer versions and rejects older ones (task 4):** run here, `compareSemver` against 24.22.0 accepts 24.22.0 and 24.24.0, and rejects 24.21.0, 24.16.0, `24` and `lts/*`. The rewritten test was never seen failing; `build-tests-green-final.md` lists it as taken over from task 1.
- `Delivered` — **The two `.nvmrc` deferrals are closed (task 4):** the latest rows of `1320-set-node-floor-challenge-out-of-goal-nvmrc-1-a154007e` and `1320-set-node-floor-challenge-low-nvmrc-1-77b2ed91` are `CLOSED`.

**Tests:** run here, the five test files around these changes pass, 502 of 502: `package-json`, `cloud-env`, `templates-content`, `runtime` and `dogfood-templates`. On record, `pnpm bkit:gate:static-unit-integration` passed on commit `40ddfba53`. Only ledgers, run logs and `docs/roadmap.md` differ between that commit and `HEAD`, so the result covers the current source.

**Edits made after the last plan verification:**

- `.husky/pre-push` is identical to the one on `dev`, so the four trial lines are gone.
- The new clause at `.bkit/core/.bkit/cloud.md:286` describes the `install` command correctly. `.bkit/cloud.md` differs from it only in the managed marker, and its hash matches `.bkit/version`.
- The failures row `guardrails-tiers-unreadable-folder-test-fails-under-root` was added and removed on this branch and never reached `dev`. The row `permission-based-vitest-cases-fail-under-uid-0` covers its cause, but lists only test files under `.bkit/core/engine/commands`, not `guardrails-tiers.test.ts`. The knowledge row `permission-tests-fail-when-the-test-run-is-root` names that file and the workaround, so nothing is lost.

## Blocking Deferrals

None

## Test Coverage Review

`bkit branches scan-diff --disabled-tests --base=dev` completed and returned two hits, both at `.bkit/core/engine/install/cloud-env.test.ts:555` in the test `pins a Node major that satisfies package.json engines.node`. Its exit code 1 means that it found hits, not that it failed (`.bkit/cli.md`, the `scan-diff` row). `dev` has moved to `456951358`, which adds one docs commit; the merge base is still `d385ff183`.

Task 1 renames this test to `pins a Node version that satisfies the full package.json engines.node floor` (`cloud-env.test.ts:547`). It is enabled, reads the same two inputs and passed here. It runs through `pnpm test:coverage:unit`, which `bkit:gate:static-unit` calls.

- `Preserved` — removed `expect(minMajor).toBeGreaterThan(0)`, which failed when `engines.node` named no usable major. `expect(floor, …).toBeDefined()` in the renamed test now fails unless `engines.node` is `>=` and a full version. `expect(pkg.engines?.node).toBe(">=24.22.0")` in `.bkit/core/engine/audits/repo/package-json.test.ts`, test `the Node floor excludes the worker crash and pnpm enforces it`, rules out a major of 0.
- `Preserved` — removed `expect(Number(nodeVersion?.split(".")[0])).toBeGreaterThanOrEqual(minMajor)`, which failed when the cloud pin was missing or its major was below the floor's. `expect(nodeVersion).toBeDefined()` and `expect([0, 1]).toContain(compareSemver(nodeVersion!, floor!))` in the renamed test fail in both cases, and also when only the minor or patch version is too low.

## Exempt Deferrals

**Declared in the plan before the work started:**

- `Exempt` — The test suite itself is not changed beyond the planned tests. Declared in the issue and the plan, § Out of Scope.
- `Exempt` — bkit gives no advisory about a consumer's Node version, so a consumer on Node 24.0 to 24.21 gets only what its own package manager does. Declared in the issue and the plan, § Out of Scope and § Edge Cases.
- `Exempt` — No test detects the crash itself, because it is random. Declared in the plan, § Out of Scope, and in the issue comment of 27 December 2026 that dropped this success criterion.
- `Exempt` — `.github/workflows/release.yml:48` still asks for Node `24`. Declared in the plan, § Edge Cases. pnpm would refuse that job's install if the runner resolved `24` to a release below 24.22.0.
- `Exempt` — The decision row `619-node-floor-24` in `docs/decisions.jsonl` still records `>=24` as `ACTIVE`. Declared as a follow-up in the plan, § Alternative Approaches & Recommendations, item 3. No row in `docs/deferrals.jsonl` tracks this follow-up.

**Rows in `docs/deferrals.jsonl`, all bucketed `Exempt` by `bkit ledgers triage` (6 rows, 0 written):**

- `OPEN`, `low-severity` — `1320-set-node-floor-challenge-low-bkit-core-engine-commands-workflow-tests-ts-3181-e961bdf4`: `bkit tests run` on an older Node reports pnpm's refusal as a failing gate. Declared by build challenge round 1, 29 December 2026.
- `OPEN`, `low-severity` — `1320-set-node-floor-challenge-low-pnpm-workspace-yaml-1-947044b3`: `pnpm exec vitest run` still starts below the floor, so a test run typed by hand can hit the crash. Declared by build challenge round 1, 29 December 2026.
- `OPEN`, `low-severity` — `1320-set-node-floor-challenge-low-docs-knowledge-jsonl-186-9538a93e`: the shell guard does not look behind `setpriv`. Declared by build challenge round 1, 29 December 2026.
- `OPEN`, `low-severity` — `1320-set-node-floor-challenge-low-cursor-environment-json-5-88081f38`: the cloud machines stay on Node 24.22.2, which lacks later security fixes, until the owner decides or the pin is next updated. Declared by build challenge round 2, 29 December 2026.
- `CLOSED`, `low-severity` — `1320-set-node-floor-challenge-low-nvmrc-1-77b2ed91`: resolved by task 4.
- `CLOSED`, `out-of-goal` — `1320-set-node-floor-challenge-out-of-goal-nvmrc-1-a154007e`: resolved by task 4.

**Advisory conditions in the plan:**

- The `Breaking Changes confirmed` box in the plan is not ticked. The owner's answers in `build-decision-1-1.md` (`Q8 A`) and `build-decision-1-2.md` (`Q13 A`, `Q14 A`) approve every sensitive-file change it lists.
- The plan assumes that each machine that runs this repo's pnpm scripts has Node 24.22.0 or newer. This holds on this Mac: its default is 24.22.0, and a fresh shell in the worktree selects 24.24.0 and finds `pnpm`. Other machines were not checked.

## Lazy Deferrals

None

## Handover Notes

None
