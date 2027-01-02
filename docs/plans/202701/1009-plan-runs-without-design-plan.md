# Plan runs without its design when local dev is behind origin/dev Implementation Plan

## Context

`/bkit-design` lands its document on `origin/dev`, but the design lookup reads only the files on disk, so `/bkit-plan` in a checkout whose local `dev` is behind or split plans without the design, and says nothing. Issue [#1009](https://github.com/cbartens/bkit/issues/1009), as made smaller on 1 January 2027.

This branch starts from `feat/1004-workflows-one-start` at `c8c819a52`, where `bkit workflows start` finds the design through `resolvePlanInputs`. The changes of #1009 are only those after `c8c819a52`.

## Narrative

`/bkit-design #N` lands a design document on `origin/dev`. When `/bkit-plan #N` then starts while local `dev` is behind or split from `origin/dev`, the plan still takes the design, read from Git. When there is no design at all, Step 1 says so in one line.

## Success Criteria

- With local `dev` behind or split from `origin/dev` and the design only on `origin/dev`, `bkit fids design` returns it with exit `0`, for the feature's own design and for a `**Parent design:**` link or a named audit report.
  - `bkit workflows start --workflow=plan` takes the same design.
- A finished design always comes before a draft: disk, then the ref, and only then a draft, disk first.
- A plan whose design folder is only on that ref is written to the same month folder, and the next `workflows start` after local `dev` has caught up still exits `0`.
- When no design exists on disk or on that ref, it still exits `1`. It still exits `7` when a named path exists in neither place or is not a file.
- Step 1 of `bkit-plan.md` prints one line when no design was found.
  - `workflows start` puts the line in `advisories`, which Step 1 already emits. [check this first]
- `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, the rendered `bkit-plan.*` snapshots, `dist/` and the installed copies match, within `scripts/gate/bkit-text-ceiling.json`.
  - No workflow or prompt word is added.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The finished design is on disk and on `origin/dev` | The copy on disk wins, as today |
| Only a draft is on disk, and the finished design is on the ref | The finished design wins |
| Drafts are on disk and on the ref, with no finished design | The draft on disk wins |
| The disk has no log folder for the feature id, and the ref has one | `month` is the folder on the ref, the newest when there are several |
| The disk has a log folder for the feature id | `month` comes from the disk, as today, and two folders still exit `7` |
| The repo has no `origin/dev` | The lookup reads `dev` |
| The design exists in several `YYYYMM` folders on the ref | `--month` first, else the newest folder, as on disk |
| A named path is a folder, or is missing in both places | Exit `7` (`EXIT_NO_FILE`) |
| No design in either place and no `**Parent design:**` link | Exit `1`, `PARENT_FID` stays empty, and Step 1 prints one line |
| The ref holds only an unpromoted `design-v{N}-{name}.md` draft | It is returned with `promoted: false`, by the same pick rule as on disk |
| A plan run takes a design that only `origin/dev` holds | Step 2 reads it in the plan worktree: setup cuts a new branch from `origin/dev` and rebases an existing one onto it. Only an adopted branch older than the design lacks the file; there Step 2 stops with exit `13` and names it |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `fids design` returns its own design with exit `0` from `origin/dev` when local `dev` is behind | Unit | `.bkit/core/engine/commands/workflow/fids.test.ts` | 1 |
| `fids design` returns a `Parent design` link and a named audit path with exit `0` from `origin/dev` when missing on disk | Unit | `.bkit/core/engine/commands/workflow/fids.test.ts` | 1 |
| `fids design` exits `1` when no design exists in either place, and `7` when a linked design is absent everywhere; without `origin/dev` it reads `dev` | Unit | `.bkit/core/engine/commands/workflow/fids.test.ts` | 1 |
| A plan `workflows start` takes the design from `origin/dev` when local `dev` is behind, and the plan worktree holds the file | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A plan `workflows start` prints one line in `advisories` when no design was found, and none when one was | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `fids design` takes a finished design on `origin/dev` before a draft on disk, and a draft on disk before one on the ref | Unit | `.bkit/core/engine/commands/workflow/fids.test.ts` | 3 |
| A plan `workflows start` takes the design and its month folder from `origin/dev` when local `dev` is behind | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| workflows start for plan takes the design from origin/dev when the fetch refspec omits dev | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| workflows start for plan takes the design from origin/dev when local dev is behind | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| workflows start for plan fetches dev again in the same session after a failed fetch | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| workflows start for plan says that origin/dev could not be fetched when it finds no design | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| workflows start for plan keeps the month folder of the design after a start that could not reach origin | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| workflows start for plan keeps the log folder of an earlier run after a start that could not reach origin | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |

The Task 2 row replaces the issue's `workflow-shape.test.ts` row: the line now comes from the engine, so the test reads what `workflows start` prints instead of the text of `bkit-plan.md`.

## Out of Scope

- The landing mode and its refs: [#936 — Landing mode and local start base](https://github.com/cbartens/bkit/issues/936).
- How Step 2 passes `--design` to `bkit workflows input`.

## Breaking Changes & Naming Review

No breaking change: no new command, flag, output key or exit code.

- **New line:** `[bkit-plan] no parent design found: this plan is written without one`, in the `advisories` of a plan `workflows start`.
- **Changed behaviour:** `fids design` and a plan `workflows start` now accept a design or named audit report that only `origin/dev` (else `dev`) holds.
- **Changed behaviour:** a `workflows start` for a feature id with no log folder on disk prints, as `month`, the month folder that `origin/dev` (else `dev`) holds for it, instead of the current month.

**Sensitive-file changes:** None

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Alternative Approaches & Recommendations

1. **Smallest approach (taken):** one Git fallback inside `designDoc` and `resolvePlanInputs`, which `fids design` and `workflows start` share, plus one `advise` call in `workflows start`. It leaves out any edit of `bkit-plan.md` and `landingRef(mode)`. It gives up one thing: `bkit fids design` run by hand prints no extra line, and only its exit `1` says there is no design.
2. **Rejected: a sentence in `bkit-plan.md` Step 1** (the issue's Task 2 as written). Since #1004, Step 1 does not call `fids design`, and the engine already knows the fact. A workflow sentence would add words and a branch for an agent to follow (`Engine over agents`, `Fewer tokens`). The manager's instruction for this run prefers the engine.
3. **Rejected: move local `dev` forward before the lookup.** It changes the owner's checkout and cannot work when local `dev` has split from `origin/dev`, which the first success criterion covers.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries | covered | None |
| Technology | `docs/technology.md` | yes | `docs/technology.md` § Stack | covered | None |
| Security | `docs/security.md` | yes | `docs/security.md` § Input validation, § Shell Injection | covered | None. Paths from issue text pass to `git` as one argv entry each. |
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Test data | covered | None |
| Data schema | `docs/data-schema.md` | no — no database | none | none | None |
| Design | `docs/design.md` | no — no UI | none | none | None |
| Observability | `docs/observability.md` | no — no logging or telemetry change | none | none | None |
| Deployments | `docs/deployments.md` | no — no release or CI change | none | none | None |
| Noise and setup | `docs/noise.md`, `docs/setup.md` | no — no signal or local setup change | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Find a design or audit report on `origin/dev`, else `dev` | `.bkit/core/engine/commands/workflow/fids.ts` | `git grep -n -e designDoc -e resolvePlanInputs -e loggedOnDev -- .bkit/core/engine`; `git grep -n -e ls-tree -e cat-file -- .bkit/core/engine/commands`; `docs/capabilities.md` (lists `fids` only as a code-graph node) | `loggedOnDev` picks the ref and lists `docs/plans` on it; `designDoc` and `resolvePlanInputs` read the disk only; `git ls-tree` and `git cat-file -t` are built in | EXTEND | One ref helper shared with `loggedOnDev`; the two lookups fall back to it |
| Pick the newest design draft from the file names on a ref | `.bkit/core/engine/commands/workflow/plan-versions.ts` | `git grep -n highestVersion -- .bkit/core/engine` | `highestVersion` holds the pick rule but reads a folder on disk | EXTEND | The name pick is split out, so disk and ref use one rule |
| Find the month folder of a feature on a ref | `.bkit/core/engine/commands/workflow/workflows.ts` | `git grep -n -e monthBuckets -e resolveMonth -- .bkit/core/engine` | `monthBucketsFromRef` lists them newest first; `waitingVerb` already takes its first when the disk has none | REUSE | The start gets the same rule as `workflows waiting` |
| Say that no design was found | `.bkit/core/engine/commands/workflow/workflows.ts` | `git grep -n -e advisories -e parentFid -- .bkit/core/engine .bkit/core/workflows` | `advise` in `startFromPrompt`; Step 1 of `bkit-plan.md` already says `Emit each advisories line.` | EXTEND | One `advise` call in the plan block |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Find the design in Git, and say when there is none

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Fall back to Git in the design lookup
  - **UPDATE:** `loggedOnDev` in `.bkit/core/engine/commands/workflow/fids.ts`: one helper picks the ref (`origin/dev`, else `dev`), and `loggedOnDev` uses it too
  - **UPDATE:** `designDoc` in `.bkit/core/engine/commands/workflow/fids.ts`: when no design is on disk, list `docs/plans` on that ref with `git ls-tree` and pick as on disk: promoted before draft, `--month` first, else the newest folder
  - **UPDATE:** `resolvePlanInputs` in `.bkit/core/engine/commands/workflow/fids.ts`: check each linked design and named audit path on disk first, then on that ref with `git cat-file -t` (`blob`), and exit `7` only when both miss
  - **UPDATE:** `fidsCommand` in `.bkit/core/engine/commands/workflow/fids.ts`: the `design` verb's summary and exit `7` help name the fallback ref
  - **UPDATE:** `highestVersion` in `.bkit/core/engine/commands/workflow/plan-versions.ts`: split out the pick over file names, for the disk and the ref
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated with `pnpm cli:sync`, never edited by hand
  - **READ:** `docs/security.md`: § Input validation and § Shell Injection: a path from issue text reaches `git` only as one argv entry
  - **READ:** `docs/testing.md`: § Tiers this project has: real Git in a temporary checkout, with no mock of Git
  - **READ:** `startRepo` in `vitest.workflows-start-fixture.ts`: `advanceDev` moves `origin/dev` and leaves local `dev` behind
  - **DONE WHEN:** the four planned tests pass; `fids.test.ts`, `plan-versions.test.ts` and `tools/cli-doc.test.ts` pass; `pnpm build` has rebuilt `dist/` for the same commit
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/fids.test.ts` `fids design returns its own design from origin/dev when local dev is behind` fails on exit 1 for a design only `origin/dev` holds (also asserts the disk copy winning, `--month` then newest on the ref, and a draft on the ref)
    - `.bkit/core/engine/commands/workflow/fids.test.ts` `fids design returns a linked design and a named audit path from origin/dev` fails on exit 7 for files only `origin/dev` holds
    - `.bkit/core/engine/commands/workflow/fids.test.ts` `fids design keeps exit 1 and exit 7 when the file is nowhere, and reads dev without origin/dev` fails on exit 1 for a design only local `dev` holds, with no `origin/dev` (also asserts exit 1 with no design anywhere, and exit 7 for an absent linked design and for a folder)
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan takes the design from origin/dev when local dev is behind` fails on an empty `parentFid`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Print one line when no design was found, and refresh the installed copies
  - **UPDATE:** `startFromPrompt` in `.bkit/core/engine/commands/workflow/workflows.ts`: in the plan block, `advise` the line `[bkit-plan] no parent design found: this plan is written without one` when `inputs.parent` is null
  - **READ:** `.bkit/core/workflows/bkit-plan.md`: Step 1 already emits each `advisories` line, so the file is not edited
  - **READ:** `docs/architecture.md`: § Package boundaries: the routing fact stays in `commands/`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a plan start with no design prints the line once and one with a design does not; `workflows.test.ts` passes; `pnpm build` has rebuilt `dist/`; `pnpm tsx .bkit/core/engine/cli.ts upgrade` has re-rendered the installed copies and `bkit check` reports no drift; `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md` and the `bkit-plan.*` snapshots need no change; `pnpm bkit:text:ceiling check` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan prints one line only when no design was found` fails on `advisories` holding no line about the missing design

<!-- bkit:task 2 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Landing review findings

Added by the manager on 2 January 2027, after the landing review of `c8c819a52..63caf4cc3` (two `MEDIUM` findings, both also on the base commit).

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Prefer a finished design over a draft, and keep the month folder of the design
  - **UPDATE:** `designDoc` in `.bkit/core/engine/commands/workflow/fids.ts`: look for a finished design on disk, then on the ref, then for a draft on disk, then on the ref; `--month` first, else the newest folder, in each look
  - **UPDATE:** `devRef` in `.bkit/core/engine/commands/workflow/fids.ts`: exported, so the month comes from the same ref as the design
  - **UPDATE:** `fidsCommand` in `.bkit/core/engine/commands/workflow/fids.ts`: the `design` verb's summary states the new order
  - **UPDATE:** `startFromPrompt` in `.bkit/core/engine/commands/workflow/workflows.ts`: when `monthBuckets` finds no log folder on disk, take the first month of `monthBucketsFromRef` on `devRef`, else `resolveMonth` as today
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the sentence that defines `{YYYYMM}` names the folder on the ref
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated with `pnpm cli:sync`, never edited by hand
  - **READ:** `resolveMonth` in `.bkit/core/engine/commands/workflow/locks.ts`: not edited; two folders on disk still exit `7`
  - **READ:** `docs/testing.md`: § Tiers this project has: real Git in a temporary checkout, with no mock of Git
  - **DEPENDS ON:** 1
  - **DONE WHEN:** both planned tests pass; `fids.test.ts`, `workflows.test.ts` and `tools/cli-doc.test.ts` pass; `pnpm build` has rebuilt `dist/`; `pnpm tsx .bkit/core/engine/cli.ts upgrade` has re-rendered the installed copies and `bkit check` reports no drift; `pnpm bkit:text:ceiling check` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/fids.test.ts` `fids design takes a finished design on origin/dev before a draft on disk` fails on `promoted: false` and the draft's path (also asserts a finished design on disk winning over one on the ref, and a draft on disk winning over a draft on the ref)
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan takes the design from origin/dev when local dev is behind` fails on `month` being the current month instead of `202607`, with the design's log folder in `202607` on `origin/dev` (keeps every assertion it has; also asserts exit 0 and the same `month` from a new `workflows start` after local `dev` has caught up)

<!-- bkit:task 3 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** In a clone whose fetch refspec omits `dev`, a plan `workflows start` still misses a design that is on `dev` at `origin`, and writes the plan to another month folder
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1205` · **Round:** 1
  - **DONE WHEN:** `workflows start` refreshes `origin/dev` whatever the clone's fetch refspec covers (`fetchDev` from `../land.js`, which `workflows.ts` already imports), before the FID, month and design lookups. A plan start in such a clone prints the design's `parentPath` and month folder and no `no parent design found` line. `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan takes the design from origin/dev when the fetch refspec omits dev` fails on an empty `parentFid` and on `month` being the current month instead of `202607`, with `remote.origin.fetch` set to `+refs/heads/none:refs/remotes/origin/none` before `advanceDev` adds the design and its `status.jsonl`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan takes the design from origin/dev when local dev is behind` fails on `month` being the current month when the start does not read `origin/dev` (taken over from TASK 3 only for its fixture row, which reads `workflow-done` instead of `workflow-completed` as the manager asked on 2 January 2027; no assertion changes, so it already passes before this task's code)

<!-- bkit:task 4 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 5 start -->

- [x] **TASK 5:** When the first fetch of `dev` fails, a plan `workflows start` goes on with the old `origin/dev`, says `no parent design found` and writes the plan without its design, and a re-run in the same session never fetches again
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:873` · **Round:** 2
  - **DONE WHEN:** a failed fetch of `dev` is not recorded as done, so a re-run with the same `--session-dir` fetches again before the FID, month and design lookups. Within one call, a failed fetch is tried exactly once more before those lookups, with no long wait and no new setting. When it still fails and the plan finds no design, an `advisories` line says that `origin/dev` could not be fetched, so a design there may be missing. A start with `--no-fetch`, and a start whose fetch works, print the same as today. The start tests of all five workflows pass, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan fetches dev again in the same session after a failed fetch` fails on an empty `parentFid` and on `month` being the current month instead of `202607`, with the design on `origin/dev`, the prompt `/bkit-plan #101 #102` started while `remote.origin.url` names a missing path, and `#101` answered after the address is restored
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan says that origin/dev could not be fetched when it finds no design` fails on `advisories` holding only the `no parent design found` line, with `remote.origin.url` naming a missing path

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** After a plan `workflows start` that failed because `origin` was out of reach, the next start writes the plan to another month folder than the design, because the empty log folder left on disk counts as the feature's month
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1204` · **Round:** 2
  - **DONE WHEN:** a start that fails after it took the lock removes the `docs/plans/{YYYYMM}/logs/{FID}` folder when nothing else is in it, so the next start takes `month` from `origin/dev` and exits 0 after local `dev` has caught up. A folder with any file in it stays and decides the month as today, and two such folders still exit 7. Only a start that failed removes the folder, and the month folder above it stays when it holds anything else. Choosing the ref's month while the empty folder stays is not enough, because `resolveMonth` then counts two folders. The start tests of all five workflows pass, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan keeps the month folder of the design after a start that could not reach origin` fails on `month` being the current month instead of `202607` in the second start, with the design and its `status.jsonl` on `origin/dev`, a first start made while `remote.origin.url` names a missing path, and a new session after the address is restored

<!-- bkit:task 6 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 3 findings

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** A failed `workflows start` deletes the empty log folder that an earlier, unlanded run left in the main checkout, so the next start in a later month opens a second month folder instead of resuming that run
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:853` · **Round:** 3
  - **DONE WHEN:** a failed start removes the empty `docs/plans/{YYYYMM}/logs/{FID}` folder only when the lock of this start made that folder, or when an earlier call with the same `--session-dir` did. A folder that was there before stays, empty or holding only an idle lock that the start reclaimed, and the next start takes `month` from it. A folder that the failed start made is still removed, as Task 6 asks. `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan keeps the log folder of an earlier run after a start that could not reach origin` fails on `month` being the current month instead of `202607` in the second start, with an empty `docs/plans/202607/logs/{FID}` in the main checkout, no log folder for the feature on `origin/dev`, a first start made while `remote.origin.url` names a missing path, and a new session after the address is restored

<!-- bkit:task 7 end -->
<!-- bkit:group 5 end -->
