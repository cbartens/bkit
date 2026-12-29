# Brief: group 3 — Pin the development Node to a security release

Plan: Set a Node floor that excludes the worker crash Implementation Plan

## Why and what

### Context

Issue [#1320 — Set a Node floor that excludes the worker crash](https://github.com/cbartens/bkit/issues/1320): Vitest workers crash with SIGSEGV on Node 24 releases below 24.22.0, and the test passes on a rerun, so it looks like a flaky test. `engines.node` still says `>=24` and `.nvmrc` says `24`, so nothing stops a local gate from running on an affected release.

### Narrative

Vitest workers crash with SIGSEGV on Node 24 releases below 24.22.0; the test passes on a rerun, so it looks like a flaky test. The fix is a Node upgrade. But `package.json` (`:44`) still says `engines.node` `>=24` and `.nvmrc` says `24`, so nothing stops a local gate from running on an affected 24.x and failing at random.

This issue raises the floor to 24.22.0 and makes pnpm refuse to run this repo's scripts below it, so a machine on an affected version is told before the crash and not after a red gate.

### Success Criteria

- `package.json` `engines.node` is `>=24.22.0`, and `.nvmrc` is `24.24.0`, a version at or above that floor.
- In this repo, `pnpm bkit:gate:format` on a Node version below the floor exits non-zero before the gate starts, and the error names the required version.
- The Node versions pinned for the cloud machines satisfy the full floor, not only its major version.
- Every doc that states the Node floor says 24.22.0.
- Cursor's `install` command runs pnpm on the pinned Node, whatever `PATH` Cursor sets.

Dropped (issue comment, 27 December 2026): "The guard fails if the crash comes back on a supported version". The crash is random, so the tests check that the affected versions are excluded.

### Out of Scope

- The test suite itself.
- A bkit advisory about a consumer's Node version.
- A test that detects the crash itself. It is random, so the tests check that the affected versions are excluded.

## Where it fits

- Group 1: Raise and enforce the Node floor — done
  - TASK 1: Raise the floor to 24.22.0 and make pnpm refuse below it — done
  - TASK 2: State the new floor in the docs and close the ledger row — done
- Group 2: Challenge round 1 findings — done
  - TASK 3: A new Cursor Cloud Build may stop at `pnpm install`, because Cursor's own Node 22.24.0 can come first on the search path and pnpm now refuses it — done
- Group 3: Pin the development Node to a security release — this group
  - TASK 4: Move `.nvmrc` to 24.24.0 and keep the supported minimum at 24.22.0 — open

### Skills to read

None.

## The work

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Move `.nvmrc` to 24.24.0 and keep the supported minimum at 24.22.0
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

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Keep the three floor settings in agreement | `.bkit/core/engine/audits/repo/package-json.test.ts` | `git grep -l -E "engines" -- .bkit/core/engine scripts`; `docs/testing.md` file inventory | The manifest invariants suite in this file | EXTEND | Add one test to the suite. |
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

From the manager's message of 29 December 2026, 21:18 UTC (owner's answers Q13 A, Q14 A, Q15 A). Where it differs from the text above, this newer text wins:

- Q13 A: the owner approves exactly these three edits. In `.cursor/environment.json` and in its template `.bkit/templates/.cursor/environment.json`, `install` starts with `export PATH="/usr/local/bin:$PATH" && ` and the rest of the command stays the same. One new test in `.bkit/core/engine/audits/templates/templates-content.test.ts` checks it.
- Q14 A: `.nvmrc` becomes `24.24.0`. The supported minimum stays `>=24.22.0` everywhere. The test that compares the two values then accepts any `.nvmrc` version at or above the minimum, and still fails for one below it. Correct every doc and comment that would now name the wrong `.nvmrc` version. Do not raise the minimum, and do not change the Node version of this machine: 24.22.2 satisfies the minimum.
- Any other protected file, or any wider change to these files, is not approved: report the file, the exact change and the reason.
- Run every `bkit tests ...` and `vitest` command with this prefix: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Never put it in front of a git command.

From the manager's next message (29 December 2026; the manager's answer, not the owner's):

- Allowed: in `.bkit/core/engine/commands/workflow/runtime.test.ts`, only the test "the Cursor template's install command turns LOCAL into CLOUD_CURSOR": before it runs the command, it replaces `/usr/local/bin` in the command text with its own stand-in folder. Every assertion stays as it is. The replacement must fail loudly if the text `/usr/local/bin` is not in the command, so that the test can never start the real pnpm unnoticed.
- The same rule covers any other existing test that the approved edits break: change only what the edit needs, keep every assertion, and name it in the log. Stop only for a protected file, a changed assertion or a wider change.
- The crash check on Node 24.24.0 is done on the owner's computer (macOS, Darwin 27.2.0, 29 December 2026, 21:21 UTC): 6 of 6 runs of `guardrails-tiers.test.ts` with `--execArgv=--stress-incremental-marking` passed, 75 of 75 tests each, no new crash report. Use it for the crash row in Task 4.
