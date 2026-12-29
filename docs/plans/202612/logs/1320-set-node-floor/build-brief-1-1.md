# Brief: group 1 — Raise and enforce the Node floor

Plan: Set a Node floor that excludes the worker crash Implementation Plan

## Why and what

### Context

Issue [#1320 — Set a Node floor that excludes the worker crash](https://github.com/cbartens/bkit/issues/1320): Vitest workers crash with SIGSEGV on Node 24 releases below 24.22.0, and the test passes on a rerun, so it looks like a flaky test. `engines.node` still says `>=24` and `.nvmrc` says `24`, so nothing stops a local gate from running on an affected release.

### Narrative

Vitest workers crash with SIGSEGV on Node 24 releases below 24.22.0; the test passes on a rerun, so it looks like a flaky test. The fix is a Node upgrade. But `package.json` (`:44`) still says `engines.node` `>=24` and `.nvmrc` says `24`, so nothing stops a local gate from running on an affected 24.x and failing at random.

This issue raises the floor to 24.22.0 and makes pnpm refuse to run this repo's scripts below it, so a machine on an affected version is told before the crash and not after a red gate.

### Success Criteria

- `package.json` `engines.node` is `>=24.22.0` and `.nvmrc` is `24.22.0`.
- In this repo, `pnpm bkit:gate:format` on a Node version below the floor exits non-zero before the gate starts, and the error names the required version.
- The Node versions pinned for the cloud machines satisfy the full floor, not only its major version.
- Every doc that states the Node floor says 24.22.0.

Dropped (issue comment, 27 December 2026): "The guard fails if the crash comes back on a supported version". The crash is random, so the tests check that the affected versions are excluded.

### Out of Scope

- The test suite itself.
- A bkit advisory about a consumer's Node version.
- A test that detects the crash itself. It is random, so the tests check that the affected versions are excluded.

## Where it fits

- Group 1: Raise and enforce the Node floor — this group
  - TASK 1: Raise the floor to 24.22.0 and make pnpm refuse below it — open
  - TASK 2: State the new floor in the docs and close the ledger row — open

### Skills to read

- `.agents/skills/node/SKILL.md`
  - `.agents/skills/node/rules/typescript.md`
  - `.agents/skills/node/rules/graceful-shutdown.md`
  - `.agents/skills/node/rules/error-handling.md`
  - `.agents/skills/node/rules/flaky-tests.md`
  - `.agents/skills/node/rules/stuck-processes-and-tests.md`
  - `.agents/skills/node/rules/profiling.md`
  - `.agents/skills/node/rules/performance.md`
  - `.agents/skills/node/rules/streams.md`
  - `.agents/skills/node/rules/caching.md`
  - `.agents/skills/node/rules/async-patterns.md`
  - `.agents/skills/node/rules/modules.md`
  - `.agents/skills/node/rules/testing.md`
  - `.agents/skills/node/rules/node-modules-exploration.md`
  - `.agents/skills/node/rules/logging.md`
  - `.agents/skills/node/rules/environment.md`
- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Raise the floor to 24.22.0 and make pnpm refuse below it
  - **UPDATE:** `package.json`: `engines.node` becomes `>=24.22.0`
  - **UPDATE:** `.nvmrc`: `24.22.0`
  - **UPDATE:** `pnpm-workspace.yaml`: add `engineStrict: true`
  - **UPDATE:** `.bkit/core/engine/install/cloud-env.test.ts`: the test `pins a Node major that satisfies package.json engines.node` is renamed as under `TEST FIRST` and compares the full version, not only the major
  - **UPDATE:** `.bkit/core/engine/audits/repo/package-json.test.ts`: add the floor test
  - **READ:** `compareSemver` in `.bkit/core/engine/shared/bkit-latest.ts`: the full-version comparison to reuse
  - **READ:** `.bkit/shared/.claude/bkit-cloud.md`: the cloud `NODE_VERSION` pin the test checks
  - **READ:** `docs/technology.md`: § Stack, `.nvmrc` pins the development runtime
  - **READ:** `docs/testing.md`: § Test first
  - **DONE WHEN:** `pnpm install --frozen-lockfile` passes on Node 24.22.0, and `pnpm bkit:gate:format` on a Node 24 release below 24.22.0 (for example 24.16.0, installed outside the repo) exits non-zero before the gate starts with an error that names `>=24.22.0`; if the network blocks getting such a release, that one check is reported as not run
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/package-json.test.ts` `the Node floor excludes the worker crash and pnpm enforces it` fails on `engines.node` being `>=24`
    - `.bkit/core/engine/install/cloud-env.test.ts` `pins a Node version that satisfies the full package.json engines.node floor` fails on `engines.node` naming no minor version

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** State the new floor in the docs and close the ledger row
  - **UPDATE:** `.bkit/core/.bkit/README.md`: the `Node` row says `>= 24.22.0`
  - **UPDATE:** `.bkit/README.md`: the installed copy, re-rendered with `pnpm tsx .bkit/core/engine/cli.ts upgrade`, never edited by hand
  - **UPDATE:** `README.md`: the Node badge and the requirements line say 24.22.0
  - **UPDATE:** `DETAILS.md`: the Node badge and the requirements line say 24.22.0
  - **UPDATE:** `CONTRIBUTING.md`: the Node.js line under Development setup says `>=24.22.0`
  - **UPDATE:** `docs/setup.md`: in the Node.js row, `.nvmrc` pins the development version instead of selecting the development major; nothing else changes
  - **UPDATE:** `.bkit/shared/.claude/bkit-cloud.md`: only the floor number in the comment above `NODE_VERSION` becomes 24.22.0
  - **UPDATE:** `.bkit/templates/.cursor/Dockerfile`: only the floor number in the Node comment becomes 24.22.0
  - **UPDATE:** `.cursor/Dockerfile`: the same one-number comment edit, so it stays identical to the template
  - **UPDATE:** `docs/failures.jsonl`: close `vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun` with `bkit ledgers append`
  - **READ:** `.bkit/jsonl.md`: § Write Idiom
  - **READ:** `docs/knowledge.jsonl`: key `dogfood-template-mirrors-need-install-after-a-core-template-or-core-bkit-doc-edit`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** no file listed above states `24+` or `>=24` as bkit's Node floor (the ledger history aside), `bkit check` reports no drift, and the ledger row is `CLOSED` after the check its `remediation` names (the crash reproduction, 6 of 6 runs) passes on Node 24.22.0 or newer
  - **TEST FIRST:** n/a — docs and comments, no behaviour change

<!-- bkit:task 2 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Refuse to run this repo's scripts below the floor | `pnpm-workspace.yaml` | `git grep -l -E "engineStrict\|engine-strict"` over the engine, `scripts`, `package.json` and `pnpm-workspace.yaml`; pnpm's built-in `engineStrict` setting, tested with 10.34.9 per the issue | `package.json` `engines.node` and pnpm's engine check, which only warns today | EXTEND | Turn on the built-in setting and raise `engines.node` and `.nvmrc`; no script or guard of our own. |
| Keep the three floor settings in agreement | `.bkit/core/engine/audits/repo/package-json.test.ts` | `git grep -l -E "engines" -- .bkit/core/engine scripts`; `docs/testing.md` file inventory | The manifest invariants suite in this file | EXTEND | Add one test to the suite. |
| Check the cloud Node pin against the full floor | `.bkit/core/engine/install/cloud-env.test.ts` | `git grep -n -E "function (compareVersions\|compareSemver\|semver...)"` over the engine and `scripts` | The test `pins a Node major that satisfies package.json engines.node`; `compareSemver` in `.bkit/core/engine/shared/bkit-latest.ts` | EXTEND | Compare the full version with `compareSemver` instead of the major number only. |
| State the floor to readers | `.bkit/core/.bkit/README.md` | `git grep -n` for `24+`, `>=24` and the badge form, outside `dist`, plans and ledgers | The existing `Node` row, badges, requirement lines and file comments | EXTEND | Change the number where each already stands. |
| Record that the crash is excluded | `docs/failures.jsonl` | `grep -n "vitest-worker-sigsegv" docs/failures.jsonl` | The row `vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun` | EXTEND | Close the existing row with `bkit ledgers append`. |

## Deviations

- Q8 A (https://github.com/cbartens/bkit/issues/1320#issuecomment-8187181569): the plan is accepted as the issue describes it, with three corrections:
  1. Task 2's edit of `.bkit/core/.bkit/cloud.md` is dropped, because the two lines it names no longer exist.
  2. `CONTRIBUTING.md:12` is added to Task 2.
  3. In `.bkit/shared/.claude/bkit-cloud.md:52`, `.bkit/templates/.cursor/Dockerfile:19` and `.cursor/Dockerfile:19`, the number in the comment becomes 24.22.0. Nothing else in these files changes.
- Q7 A (https://github.com/cbartens/bkit/issues/1293#issuecomment-8187179527): pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are already on the branch. Do not change that file, do not extend the lines and do not remove them. I remove them before the code lands. A reviewer who flags them: answer with this link.
- Protected edits the owner approved, and nothing beyond them: `package.json` (`engines.node` becomes `>=24.22.0`), `.nvmrc` (`24.22.0`), `pnpm-workspace.yaml` (`engineStrict: true`), and the three comment edits above.

Allowed files: the six protected files above, `CONTRIBUTING.md`, `README.md`, `DETAILS.md`, `.bkit/core/.bkit/README.md` (the `Node` row), `.bkit/core/engine/install/cloud-env.test.ts`, `.bkit/core/engine/audits/repo/package-json.test.ts`, the installed copies that `pnpm tsx .bkit/core/engine/cli.ts upgrade` renders from these, `dist/` where a build changes it, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Anything else: stop and report the file, the exact change and the reason.

The check of the refusal needs a Node 24 release below 24.22.0. Install one in a scratch folder outside the repo, for example `npx --yes node@24.16.0` or a tarball from nodejs.org checked against its SHASUMS256.txt. If the network here blocks both, report that check as not run: I run it on the owner's computer, where 24.16.0 is installed.
Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

From the manager's answer to the plan review:

3. The extra check in Task 2 stays: the failure row itself says that it closes only after its reproduction passes 6 of 6 runs on Node 24.22.0 or newer. Run it with `--execArgv=--stress-incremental-marking` as the row describes, and report the Node version and the operating system. The crash was recorded on macOS, so I repeat the six runs on the owner's computer before landing.
4. `docs/setup.md` line 22 is added to the allowed files, for one change: `.nvmrc` no longer "selects the development major", it pins the development version. Add it to Task 2. This is a docs correction that follows from the approved change, not a protected edit.
