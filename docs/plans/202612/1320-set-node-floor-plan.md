# Set a Node floor that excludes the worker crash Implementation Plan

## Context

Issue [#1320 — Set a Node floor that excludes the worker crash](https://github.com/cbartens/bkit/issues/1320): Vitest workers crash with SIGSEGV on Node 24 releases below 24.22.0, and the test passes on a rerun, so it looks like a flaky test. `engines.node` still says `>=24` and `.nvmrc` says `24`, so nothing stops a local gate from running on an affected release.

## Narrative

Vitest workers crash with SIGSEGV on Node 24 releases below 24.22.0; the test passes on a rerun, so it looks like a flaky test. The fix is a Node upgrade. But `package.json` (`:44`) still says `engines.node` `>=24` and `.nvmrc` says `24`, so nothing stops a local gate from running on an affected 24.x and failing at random.

This issue raises the floor to 24.22.0 and makes pnpm refuse to run this repo's scripts below it, so a machine on an affected version is told before the crash and not after a red gate.

## Success Criteria

- `package.json` `engines.node` is `>=24.22.0`, and `.nvmrc` is `24.24.0`, a version at or above that floor.
- In this repo, `pnpm bkit:gate:format` on a Node version below the floor exits non-zero before the gate starts, and the error names the required version.
- The Node versions pinned for the cloud machines satisfy the full floor, not only its major version.
- Every doc that states the Node floor says 24.22.0.
- Cursor's `install` command runs pnpm on the pinned Node, whatever `PATH` Cursor sets.

Dropped (issue comment, 27 December 2026): "The guard fails if the crash comes back on a supported version". The crash is random, so the tests check that the affected versions are excluded.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| bkit is installed in another repo on Node 24.0 to 24.21 | The package manager applies its own `engines` setting: a warning by default, a refusal where strict engines are on |
| A dependency's own `engines.node` excludes Node 24.22 | `pnpm install --frozen-lockfile` would now fail. The build checks that it passes |
| CI reads `.nvmrc` | CI runs on exactly 24.24.0, which has the later security fixes, and not on the lowest supported version |
| `.github/workflows/release.yml` pins `node-version: 24` | Unchanged: it resolves to the newest 24.x |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `engines.node` is the 24.22.0 floor, `.nvmrc` satisfies it and `engineStrict` is on | unit | `.bkit/core/engine/audits/repo/package-json.test.ts` | 1 |
| The pinned cloud Node version satisfies the full `engines.node` floor | unit | `.bkit/core/engine/install/cloud-env.test.ts` | 1 |
| the Cursor install command runs pnpm on the pinned Node when another Node comes first on PATH | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 3 |
| the Node floor excludes the worker crash and pnpm enforces it | Unit | `.bkit/core/engine/audits/repo/package-json.test.ts` | 4 |

## Out of Scope

- The test suite itself.
- A bkit advisory about a consumer's Node version.
- A test that detects the crash itself. It is random, so the tests check that the affected versions are excluded.

## Breaking Changes & Naming Review

- `engines.node` of the published package rises from `>=24` to `>=24.22.0`. `engineStrict` is a setting of this repo and does not ship.

**Sensitive-file changes:**

- `package.json`: `engines.node` becomes `>=24.22.0`
- `.nvmrc`: becomes `24.24.0` (first approved as `24.22.0` in `Q8 A`, changed by `Q14 A`)
- `pnpm-workspace.yaml`: add `engineStrict: true`
- `.bkit/shared/.claude/bkit-cloud.md`: the floor number in the comment on line 52 becomes 24.22.0; nothing else changes
- `.bkit/templates/.cursor/Dockerfile`: the floor number in the comment on line 19 becomes 24.22.0; nothing else changes
- `.cursor/Dockerfile`: the floor number in the comment on line 19 becomes 24.22.0; nothing else changes
- `.cursor/environment.json`: `install` starts with `export PATH="/usr/local/bin:$PATH" && `; the rest of the command stays the same (`Q13 A`)
- `.bkit/templates/.cursor/environment.json`: the same change, so the two files stay identical (`Q13 A`)

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Open Questions & Assumptions

None open.

- **Decided (owner, 2026-12-27): raise the floor and refuse.** Set `engines.node` and `.nvmrc`, and add `engineStrict: true` to this repo's `pnpm-workspace.yaml`.
- **Why the extra setting:** tested with pnpm 10.34.9 on 2026-12-27. With a raised `engines.node` alone, `pnpm run` and `pnpm install` print `Unsupported engine` as a warning and carry on. With `engineStrict: true`, both stop.
- **Decided (owner, 2026-12-29, `Q8 A`, [comment](https://github.com/cbartens/bkit/issues/1320#issuecomment-8187181569)):** the plan is accepted as the issue describes it, with three corrections. The `.bkit/core/.bkit/cloud.md` edit is dropped, because the two lines it names no longer exist. `CONTRIBUTING.md` is added. The floor number in the comment in `.bkit/shared/.claude/bkit-cloud.md`, `.bkit/templates/.cursor/Dockerfile` and `.cursor/Dockerfile` becomes 24.22.0, and nothing else in those three files changes.
- **Decided (owner, 2026-12-29, `Q13 A` and `Q14 A`, [comment](https://github.com/cbartens/bkit/issues/1320#issuecomment-8190102340)):** Cursor's `install` command puts `/usr/local/bin` first on `PATH` (task 3). `.nvmrc` becomes 24.24.0, and the supported minimum stays `>=24.22.0` (task 4). `Q14 A` replaces the `.nvmrc` value of `Q8 A`.
- **Decided (manager of run #1147, 2026-12-29, [question](https://github.com/cbartens/bkit/issues/1320#issuecomment-8200405062)):** an existing test that the approved edits break may change as far as the edit needs, with every assertion kept. This covers the one test in `runtime.test.ts` (task 3).
- **Assumption:** no dependency's own `engines.node` excludes Node 24.22 → `pnpm install --frozen-lockfile` fails once `engineStrict` is on. [check this first]
- **Assumption:** each machine that runs this repo's pnpm scripts has, or switches to, Node 24.22.0 or newer → pnpm refuses its gates and pushes after this lands (the owner's computer also has 24.16.0 installed). [check this first]

## Alternative Approaches & Recommendations

1. Smallest approach: raise `engines.node` and `.nvmrc` only. It leaves out `engineStrict: true`, the two tests and the docs. It gives up the refusal, because pnpm then only warns, so it misses the second success criterion. Not taken: `Decision order` step 4 (Quality code out), and the owner chose to raise the floor and refuse on 2026-12-27.

   Input suggestion, verbatim: "Seen on real runs (a guardrails tiers test that passed on rerun); raised by the 202612 failures audit."

2. Turn Sparkplug off in the Vitest workers instead of raising the floor. Not taken: the ledger row for this crash records that it hides the crash and is not the fix (`Decision order` step 4, Quality code out).
3. Recommendation, not part of this plan: `docs/decisions.jsonl` key `619-node-floor-24` still records `>=24` as `ACTIVE`. Correct it in a follow-up (`Decision order` step 4, Quality code out).

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes — placement of the engine tests | `docs/architecture.md` § File placement | covered | None. No boundary or placement rule changes. |
| Technology | `docs/technology.md` | yes — Node runtime pin | `docs/technology.md` § Stack | covered | None. It points to `.nvmrc` and `package.json` and states no number. |
| Security | `docs/security.md` | no — no auth, input, secret or release-path change | `docs/security.md` § Release & Distribution | covered | None. |
| Testing | `docs/testing.md` | yes — two unit tests | `docs/testing.md` § Which tier does a behaviour need?, Test first | covered | None. Both tests extend existing files. |
| Setup | `docs/setup.md` | yes — developer prerequisites | `docs/setup.md`, the Node.js prerequisite row | partial | "selects the development major" becomes inexact. Task 2 corrects it. |
| Deployments | `docs/deployments.md` | yes — CI reads `.nvmrc` | none; `.github/workflows/bkit-ci.yml` (`node-version-file: .nvmrc`) and `release.yml` (`node-version: 24`) | partial | None. No workflow file changes. |
| Data schema, design, observability, noise | `docs/data-schema.md`, `docs/design.md`, `docs/observability.md`, `docs/noise.md` | no — no database, UI, logging or signal change | none | covered | None. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Refuse to run this repo's scripts below the floor | `pnpm-workspace.yaml` | `git grep -l -E "engineStrict\|engine-strict"` over the engine, `scripts`, `package.json` and `pnpm-workspace.yaml`; pnpm's built-in `engineStrict` setting, tested with 10.34.9 per the issue | `package.json` `engines.node` and pnpm's engine check, which only warns today | EXTEND | Turn on the built-in setting and raise `engines.node` and `.nvmrc`; no script or guard of our own. |
| Keep the three floor settings in agreement | `.bkit/core/engine/audits/repo/package-json.test.ts` | `git grep -l -E "engines" -- .bkit/core/engine scripts`; `docs/testing.md` file inventory | The manifest invariants suite in this file | EXTEND | Add one test to the suite. |
| Check the cloud Node pin against the full floor | `.bkit/core/engine/install/cloud-env.test.ts` | `git grep -n -E "function (compareVersions\|compareSemver\|semver...)"` over the engine and `scripts` | The test `pins a Node major that satisfies package.json engines.node`; `compareSemver` in `.bkit/core/engine/shared/bkit-latest.ts` | EXTEND | Compare the full version with `compareSemver` instead of the major number only. |
| State the floor to readers | `.bkit/core/.bkit/README.md` | `git grep -n` for `24+`, `>=24` and the badge form, outside `dist`, plans and ledgers | The existing `Node` row, badges, requirement lines and file comments | EXTEND | Change the number where each already stands. |
| Record that the crash is excluded | `docs/failures.jsonl` | `grep -n "vitest-worker-sigsegv" docs/failures.jsonl` | The row `vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun` | EXTEND | Close the existing row with `bkit ledgers append`. |

## Architecture & Component Changes

**Ledger rows:** None

- [MODIFY] `package.json`, `.nvmrc`, `pnpm-workspace.yaml`: the floor and its enforcement.
- [MODIFY] `.bkit/core/engine/audits/repo/package-json.test.ts`, `.bkit/core/engine/install/cloud-env.test.ts`: the two tests.
- [MODIFY] `.bkit/core/.bkit/README.md` and its installed copy, `README.md`, `DETAILS.md`, `CONTRIBUTING.md`, `docs/setup.md`, and one comment each in `.bkit/shared/.claude/bkit-cloud.md`, `.bkit/templates/.cursor/Dockerfile` and `.cursor/Dockerfile`.
- [MODIFY] `docs/failures.jsonl`: the closed row.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Raise and enforce the Node floor

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Raise the floor to 24.22.0 and make pnpm refuse below it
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

- [x] **TASK 2:** State the new floor in the docs and close the ledger row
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 3 start -->

- [x] **TASK 3:** A new Cursor Cloud Build may stop at `pnpm install`, because Cursor's own Node 22.24.0 can come first on the search path and pnpm now refuses it
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.cursor/environment.json:5` · **Round:** 1
  - **UPDATE:** `.bkit/templates/.cursor/environment.json`: `install` starts with `export PATH="/usr/local/bin:$PATH" && ` (the quotes escaped for JSON); the rest of the command stays the same
  - **UPDATE:** `.cursor/environment.json`: the same edit, so it stays identical to the template
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: add the test under `TEST FIRST`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runtime.test.ts`: only the test `the Cursor template's install command turns LOCAL into CLOUD_CURSOR`: before it runs the command, it replaces `/usr/local/bin` in the command text with its own stand-in folder, and it fails loudly when that text is missing. Every assertion stays as it is (approved by the manager, 2026-12-29)
  - **DONE WHEN:** the `install` command in both files starts with `export PATH="/usr/local/bin:$PATH" && `, the rest of the command is unchanged, the two files are identical, and pnpm starts on the pinned Node when another Node comes first on `PATH`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `the Cursor install command runs pnpm on the pinned Node when another Node comes first on PATH` fails on the command setting no `PATH`, so a stub Node placed first is the one pnpm starts on

<!-- bkit:task 3 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Pin the development Node to a security release

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Move `.nvmrc` to 24.24.0 and keep the supported minimum at 24.22.0
  - **UPDATE:** `.nvmrc`: `24.24.0`
  - **UPDATE:** `.bkit/core/engine/audits/repo/package-json.test.ts`: the floor test accepts any full `.nvmrc` version at or above the `engines.node` minimum and fails for one below it
  - **UPDATE:** `docs/failures.jsonl`: in the row `vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun`, the closing text no longer names `.nvmrc` as part of the 24.22.0 floor, with `bkit ledgers append`
  - **UPDATE:** `docs/deferrals.jsonl`: close `1320-set-node-floor-challenge-out-of-goal-nvmrc-1-a154007e` (the version moved) and `1320-set-node-floor-challenge-low-nvmrc-1-77b2ed91` (a newer `.nvmrc` no longer fails the test), with `bkit ledgers append`
  - **READ:** `compareSemver` in `.bkit/core/engine/shared/bkit-latest.ts`: the full-version comparison to reuse
  - **READ:** `.bkit/jsonl.md`: § Write Idiom
  - **DONE WHEN:** `.nvmrc` is `24.24.0`, `engines.node` is still `>=24.22.0`, the floor test passes for 24.22.0 and 24.24.0 and fails for 24.21.0 in `.nvmrc`, and no doc or comment names 24.22.0 as the `.nvmrc` version
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/package-json.test.ts` `the Node floor excludes the worker crash and pnpm enforces it` fails on `.nvmrc` naming a version below the `engines.node` minimum — TASK 1's test, taken over because this task changes what it asserts

<!-- bkit:task 4 end -->
<!-- bkit:group 3 end -->
