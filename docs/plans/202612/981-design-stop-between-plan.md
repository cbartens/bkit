<!-- bkit:anchor
baseSha: cac0183e41937ae8f35ed7e960e576ba9468c042
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS

<!-- verdict:end -->

# Design and Plan Landing Exit Routes Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

At the end of `/bkit-design` and `/bkit-plan`, Close Workflow runs `bkit workflows close`, which marks the run `DONE` on `{BRANCH}`, and then `bkit branches land`, which puts the document on `origin/dev`. Three results of `branches land` are treated wrongly:

1. **Exits 18 and 19 count as failures:** Exit `18` (`EXIT_LANDED_UNVERIFIED`) and exit `19` (`EXIT_LOCK_LEFT`) both mean the document is on `origin/dev`. The workflow's `Route:` names only exits `0` and `80`, so both enter **Failure Path** and add `bkit:failed`. Exit `19` is also rarely returned: when removing the lock file throws, `landVerb` stops with an unhandled error after the landing.
2. **Exit 81 is never returned:** The **Commands** contract in both workflows already ends the turn and re-runs a block on exit `81`. `branches land` turns a wait for the tests lock into exit `1` (direct landing) or exit `8` (PR close) instead, so the workflow enters **Failure Path**.
3. **No command to repeat:** When nothing landed, the error text says "re-run the land" at most, without the command.

This plan fixes these three points in `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md` and the landing code. A run stopped between `workflows close` and `branches land` is not detected or resumed: a person or agent finishes it with the `branches land` command.

**Related Issues:**

- #981 — Design: a stop between close and land loses the finished run (open) — https://github.com/cbartens/bkit/issues/981
- #936 — Local landing for design, plan, build, debug and ship (open) — https://github.com/cbartens/bkit/issues/936
- #964 — Tech debt review (open) — https://github.com/cbartens/bkit/issues/964
- #753 — Area: Workflow engine, dispatch and resume (closed) — https://github.com/cbartens/bkit/issues/753
- #750 — Area: Workflows, delegation and decisions (open) — https://github.com/cbartens/bkit/issues/750
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080
- #1094 — Manage: v6.4 milestone (closed) — https://github.com/cbartens/bkit/issues/1094

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When a design or plan is on `dev`, its run ends as landed: a loose end is shown as a warning and never puts `bkit:failed` on the issue. When the landing only waited for the tests lock, the workflow runs it again. When nothing landed, the run shows the exact command that repeats the landing.

### Success Criteria

- Exits `18` and `19` of `branches land` continue Close Workflow as landed, show the loose end as a warning, and never enter **Failure Path**, in both `bkit-design.md` and `bkit-plan.md`.
- `branches land` exits `18` only when the landed commit and the document are on `origin/dev`. When either is missing, it exits `17` and the run enters **Failure Path** (owner, "Q148 B.1", 2 January 2027).
- `branches land` exits `81` when the landing gate or a PR-close push gave up waiting for the tests lock, and the workflow re-runs the block.
- Every other non-zero exit keeps its route: exit `80` goes to the GitHub MCP steps, and the rest enter **Failure Path**.
- When `branches land` stops without a landing, stderr holds the exact `branches land` command to repeat, and the workflow's final message shows it.
- A test proves each changed exit code and each changed route.

### Process Sketch

- **WHEN** `branches land` exits `0` **→ THEN** Close Workflow continues as it does today.
- **WHEN** `branches land` exits `18` or `19` **→ THEN** the workflow holds `CANONICAL_REF` = `origin/dev` and the printed reason as `LAND_WARNING`, finishes Close Workflow, and ends the final message with the warning.
- **WHEN** `branches land` exits `81` because the tests lock stayed held **→ THEN** the workflow ends the turn and re-runs the block.
- **WHEN** `branches land` exits `80` **→ THEN** the workflow opens or merges the PR through the GitHub MCP and re-runs the command, as it does today.
- **IF** `branches land` exits with any other code **→ THEN** the workflow enters **Failure Path** and shows the printed command that repeats the landing.

### Concrete Example

**Setup:** A maintainer runs `/bkit-design` locally. The design passes, `workflows close` marks the run `DONE`, and `branches land` pushes the design to `origin/dev`. The lock file cannot be removed.

**Steps:**

1. `branches land` logs `Lock removal failed` and exits `19` → the workflow holds that line as `LAND_WARNING` and `CANONICAL_REF` = `origin/dev`.
2. Close Workflow goes on → the issue moves to review with its `next:*` label, and the links comment is posted.
3. The maintainer reads the final message → it shows the design summary, then the warning.

**Outcome:** The design is on `origin/dev`, the issue has no `bkit:failed` label, and the maintainer knows which lock file was left behind and can remove it.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `branches land` exits `18` because `{BRANCH}` carries work that `origin/dev` lacks, or because another check of the audit after the landing failed | The workflow finishes as landed and shows the reason. The branch, the worktree and the lock file stay, and local `dev` is not moved. The next workflow reclaims the lock, because the run is `DONE`. |
| Removing the lock file throws (`EACCES` or `EPERM`) after the landing | `landVerb` catches the error, logs it with `Lock removal failed` and exits `19`. |
| The tests lock stays held during the direct landing's gate | `branches land` exits `81` at once, without using another landing attempt, and `origin/dev` is unchanged. Every other caller of `pushToDev` keeps its exit code and its route. |
| The tests lock stays held during a PR-close push: the first push, or the push after `dev` was merged into the PR branch | `branches land` exits `81`. The re-run reuses the open PR when there is one. |
| `branches land` exits `1`, `8`, `10` or `17` | The workflow enters **Failure Path**. The branch and its worktree stay, and the repeat command is shown. |
| The merge commit given with `--merged-sha` cannot be read or is not on `origin/dev`, or the document is missing on `origin/dev` | `branches land` exits `17`, names what is missing, and the workflow enters **Failure Path**. This is checked before every cause of exit `18`. |
| The PR merged, but the fetch of `origin/dev` after the merge fails | `branches land` exits `17` and the workflow enters **Failure Path**, as it does today. |
| The session stops between `workflows close` and `branches land` | Nothing detects it. The branch and its worktree stay, and a person or agent runs the `branches land` command given in `.bkit/workflows.md`. Invoking the workflow again starts a new run, as it does today. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A tests-lock wait in the landing gate makes `pushToDev` throw `LandLockWait` after one attempt, with the exit code other callers get today | Unit | `.bkit/core/engine/commands/land.test.ts` | 4 |
| `branches land` exits `81` when the direct landing's gate waits on the tests lock | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 5 |
| `branches land` exits `81` when the first PR-close push, or the push after merging `dev`, waits on the tests lock | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 5 |
| `branches land` exits `19` when removing the lock file throws after the landing | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 5 |
| `branches land` prints the command to repeat on exits `8`, `17` and `81`, and not on exit `18` | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 5 |
| `bkit-design.md` and `bkit-plan.md` route exits `18` and `19` as landed, and show `LAND_WARNING` in the final message | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| `bkit-design.md` and `bkit-plan.md` carry the same landing routes: the **Commands** contract covers exit `81`, and the **Else** route shows the repeat command | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| The `Locks` bullet and the Close Workflow gate of both workflows accept a lock or worktree left behind by exit `18` or `19` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| does not report a landing when the merged commit's document is missing on origin/dev | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 7 |
| does not report a landing when the merge commit is not on origin/dev | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 7 |
| reports the given merge commit on a --pr re-run only when the branch is gone | Integration | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | 7 |
| a --pr re-run after exit 81 pushes the merge of dev that the first run committed | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 8 |
| a --pr re-run after exit 81 keeps a commit that only the remote PR branch holds | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 9 |
| a re-run without --pr after exit 81 pushes the merge of dev past the skip-token hook | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 10 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2027-01-01)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

No CLI flag, output key or `status.jsonl` row changes. Changed behaviour and new names:

- `bkit branches land` exits `81` for a tests-lock wait, where it exited `1` (direct landing) or `8` (PR close).
- `bkit branches land` exits `19` when removing the lock file throws, where it stopped with an unhandled error.
- `bkit branches land` exits `17` when the merge commit or the document is not on `origin/dev`, where it exited `18` (owner, "Q148 B.1").
- `bkit branches land` prints one more stderr line, with the command to repeat, when it stops without a landing.
- `LAND_WARNING`: a held value in `bkit-design.md` and `bkit-plan.md`, the reason printed on exit `18` or `19`.
- `LandLockWait`: an error class in `.bkit/core/engine/commands/land.ts`.

**Sensitive-file changes:** The owner approved the changes listed here on 1 January 2027.

- `.bkit/core/engine/commands/land.ts`: a tests-lock wait in the landing gate is reported as its own error.
- `.bkit/core/engine/commands/workflow/branches.ts`: `branches land` exits `81` on that wait, exits `19` when the lock file cannot be removed, and prints the command to repeat. It exits `17` when the merge commit or the document is not on `origin/dev`, with its help text (owner, "Q148 B.1", 2 January 2027).
- `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`: one expected exit changes from `18` to `17`, with its comment (owner, "Q148 B.1", 2 January 2027).
- `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-plan.md`: the landing routes, the `Locks` bullet, the final message and the Close Workflow gate.
- `.bkit/instructions.md`: the entries that hold those workflow lines.
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the three tests of TASK 6.
- `scripts/gate/bkit-text-ceiling.json`: only when cutting other wording is not enough, a rise of up to 250 words that the manager approves.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above. _(Confirmed by owner on 2027-01-01)_

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption (owner-settled on 2026-12-01):** `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-plan.md` are fixed together, with the same landing routes → if `bkit-plan.md` stayed untouched, `/bkit-plan` would still put `bkit:failed` on a plan that landed.
- **Assumption (owner-settled on 2026-12-01):** `workflows close` stays before `branches land` → if [#936 — Local landing for design, plan, build, debug and ship](https://github.com/cbartens/bkit/issues/936) moved it, #936 would reorder Close Workflow itself.
- **Assumption (owner-settled on 2026-12-01):** This plan lands before [#936 — Local landing for design, plan, build, debug and ship](https://github.com/cbartens/bkit/issues/936) → if #936 landed first, the landing routes in both workflows and `branches.ts` would conflict.
- **Assumption (owner-settled on 2027-01-01):** No confirmed case exists of a run stopped between `workflows close` and `branches land`, so nothing detects or resumes one → if such stops happen, each one has to be finished by hand.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2027-01-01)_

---

## Alternative Approaches & Recommendations

1. **Smallest approach (taken):** Route exits `18` and `19` in the workflow text, return exit `81` where the landing already knows it waited, and print the command to repeat. It leaves out the automatic resume and gives up finishing a run stopped between `workflows close` and `branches land` without a person or agent.
2. **Change the workflow text only (rejected):** `branches land` never returns exit `81` today, and it stops with an unhandled error when the lock file cannot be removed, so the text alone would leave both cases in **Failure Path**.
3. **Add a `lock-wait` result to `DevPush` (rejected):** Every caller of `pushToDev` would need a new branch. An error class that keeps today's exit code changes `branches land` only.
4. **Print the landing result on exits `18` and `19` (rejected):** `canonicalRef` is always `origin/dev`, and the reason is already on stderr, so the workflow needs no new output.
5. **Run `branches land` before `workflows close` (rejected):** The close rows and telemetry travel to `dev` in the landed commit, and the order is shared with #936.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Detecting a run that closed but did not land, and resuming it at `branches land` | `Exempt`: no confirmed case exists, and the command finishes such a run by hand (owner, 2027-01-01) | A new issue, if a confirmed case appears |
| Returning exit `81` from the other callers of `pushToDev` (`workflows close --flush`, `workflows handover`, `roadmap mirror`, `branches push`) | `Exempt`: the goal covers `branches land` in `/bkit-design` and `/bkit-plan` only | A follow-up issue, if one of them should wait as well |
| Exit `17` when the PR merged but the fetch after it failed | `Exempt`: every exit other than `18`, `19` and `81` keeps its route | A follow-up issue, if it is seen in practice |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Local landing for design, plan, build, debug and ship | `#936` — https://github.com/cbartens/bkit/issues/936 | `bkit-design.md` Step 12, `bkit-plan.md` Step 8, `branches.ts` (`landVerb`) | Keep separate; this plan lands first. |
| Pre-push timeout flakes in `land.test.ts` (`pushToDev` cases) | `docs/failures.jsonl` keys `.bkit/core/engine/commands/land.test.ts pushToDev > *` | `.bkit/core/engine/commands/land.ts` | Keep separate; they concern test timeouts, not landing routes. |

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. The printed command repeats the flags of the call, which hold no secret, and `workflows fail` already removes the repo path from stderr before it posts it.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` and `pnpm-lock.yaml` are in sync; no new runtime or dev dependencies are needed.
- [x] **Dependency Versions:** Checked toolchain (`node v24.16.0`, `pnpm 10.34.9`, `git 2.56.0`, `gh 2.102.0`) and ran `pnpm run bkit:deps:outdated` (only minor/dev updates on `vitest`, `oxlint`, `prettier`, `lint-staged`, `@types/node`, `vite`; none blocks build or tests).
- [x] **Existing-Solution Search (reuse over duplicate):** Searched `.bkit/core/engine/commands/workflow/`, `.bkit/core/engine/commands/land.ts`, `.bkit/core/workflows/`, and `docs/capabilities.md`; every change extends existing owners (`Reuse Inventory`).
- [x] **User Context:** Access to all target engine, workflow, doc, and test files in the worktree is confirmed; the owner settled the open questions on 2026-12-01 and the scope on 2027-01-01.
- [x] **Project Context:** Read the active rows of `docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl` and `docs/failures.jsonl` (`467-bkit-noun-verb-commands-json-stdout-exit-codes`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`).
- [x] **Project Documents:** Assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/observability.md`, `docs/deployments.md`, and `docs/capabilities.md` via `.agents/docs.md` (`Documentation Consultation`).
- [x] **Prerequisite Plans:** None (`#981` has zero v6.3 blockers and lands before `#936`).

### Conditional

- [x] **Secrets & Env Vars:** Not applicable — no new secrets, tokens, or environment variables.
- [x] **Schema State:** Not applicable — no ledger, row format or output field changes.
- [x] **Architecture & UI:** Confirmed against `docs/architecture.md` — CLI mechanics stay in `.bkit/core/engine/commands/`, workflow sources in `.bkit/core/workflows/`, and host mirrors regenerate via `bkit upgrade`; no UI exists.
- [x] **Observability:** Confirmed against `docs/observability.md` — the new stderr lines use the existing `[bkit-branches]` prefix.
- [x] **Deployments & Setup:** Confirmed against `docs/deployments.md` § Autonomous phase-close prerequisites — direct-push and PR squash-merge landing semantics and `bkit [skip ci]` commit subjects remain unchanged.
- [x] **Notifications:** Not applicable — bkit has no toast or alert notification tier beyond CLI stderr and tracker comments.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [x] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [x] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [x] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes — engine command and workflow mirror boundaries | `docs/architecture.md` § Package boundaries, § File placement | covered | None. |
| Technology | `docs/technology.md` | yes — `dist/` build and canonical sources | `docs/technology.md` § Build & Output, § Conventions | covered | None. |
| Security | `docs/security.md` | yes — text printed to stderr and posted by **Failure Path** | `docs/security.md` § Input validation, § Workflow comment ownership | covered | None. |
| Testing | `docs/testing.md` | yes — test tier, runner, tests lock and test runs as `root` | `docs/testing.md` § Tiers this project has, § Where tests live, § Tests lock, § Local test sleep prevention | covered | None. |
| Observability | `docs/observability.md` | yes — `[bkit-branches]` prefix | `docs/observability.md` § Log Format | covered | None. |
| Deployments | `docs/deployments.md` | yes — direct and PR landings | `docs/deployments.md` § Autonomous phase-close prerequisites | covered | None. |
| Workflows and instructions | `.bkit/workflows.md`, `.bkit/instructions.md` | yes — landing bullets, `Locks` clause, text ceiling | `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md` § Clauses, `.bkit/authoring.md` § Workflows Only | covered | Update both in TASK 6. |
| Capabilities | `docs/capabilities.md` | yes — reuse search | `docs/capabilities.md` § Register | partial | No row covers landing or the tests lock; the `git grep` searches in `Reuse Inventory` stand in. |
| Data schema, UI, setup, noise and areas | `docs/data-schema.md`, `docs/design.md`, `docs/setup.md`, `docs/noise.md`, `docs/areas.md` | no — no row, UI, setup, signal or responsibility change | `none` | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database tables, and this plan changes no ledger row.

### Data Schema Usage

None.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Recognise a tests-lock wait in the landing gate | `.bkit/core/engine/commands/land.ts` | `git grep -n "lock-wait" .bkit/core/engine/`, `git grep -n "pushToDev(" .bkit/core/engine/` | `underTestsLock` in `.bkit/core/engine/commands/workflow/junit.ts` — classifies a run from the lock's status file, which `runPushGate` already passes on; `checkLanding` does not use it | EXTEND | `checkLanding` runs the gate inside `underTestsLock` and throws `LandLockWait` on a wait. |
| Exit `81`, exit `19` and the repeat command | `.bkit/core/engine/commands/workflow/branches.ts` | `git grep -n "EXIT_LOCK_LEFT\|AGENT_WAIT\|releaseLock" .bkit/core/engine/` | `landVerb`, `landDirect`, `landPr` and `mergeDevIntoPrBranch` in `branches.ts`; `resolveBkitBinary` in `.bkit/core/engine/commands/workflow/repo.ts` — `pushBranch` already returns `81`, and the landing turns it into `8` | EXTEND | Pass the wait on, catch a failed lock removal, and print the command. |
| Landing routes of both workflows | `.bkit/core/workflows/bkit-design.md` | `git grep -n "branches land" .bkit/core/workflows/`, `git grep -n "exit 81" .bkit/core/workflows/` | The Close Workflow `Route:` of `bkit-design.md` and `bkit-plan.md`; the **Commands** contract already covers exit `81` | EXTEND | Add one route for exits `18` and `19`, and show the repeat command on **Else**. |

## Architecture & Component Changes

The changes cover the landing code (`land.ts`, `branches.ts`), the two workflows, and the instruction store, catalogue, snapshots and generated copies that follow them.

**Ledger rows:** `981-landed-exits-fixed-no-automatic-resume`

### Database Migrations

None.

### Workflow Engine & Definitions

#### [MODIFY] `.bkit/core/engine/commands/land.ts`

- **Existence Check:** `.bkit/core/engine/commands/land.ts` exists.
- Export `LandLockWait`, a `CommandError` with code `EXIT.NO`. In `checkLanding`, run `runPushGate` inside `underTestsLock`, and throw `LandLockWait` when the result is `lock-wait`. The throw leaves `pushToDev` at once, without another attempt. Because the code stays `EXIT.NO`, the other callers of `pushToDev` behave as they do today.

#### [MODIFY] `.bkit/core/engine/commands/workflow/branches.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/branches.ts` exists.
- `landDirect`: turn `LandLockWait` into `Stop(EXIT.AGENT_WAIT, …)`.
- `landPr` and `mergeDevIntoPrBranch`: when `pushBranch` returns `EXIT.AGENT_WAIT`, throw `Stop(EXIT.AGENT_WAIT, …)`. Every other push failure stays `EXIT_PUSH_FAILED`.
- `landVerb`: catch an error thrown by `releaseLock`, log it, and treat the lock as left behind, so the command exits `EXIT_LOCK_LEFT`.
- `landVerb`: when it stops with any error other than `EXIT_LANDED_UNVERIFIED`, log one line with the command to repeat. The command changes into the main checkout, calls the binary from `resolveBkitBinary`, and carries the flags this call was given.

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`

- **Existence Check:** `.bkit/core/workflows/bkit-design.md` exists.
- Step 12, `Route:` of `branches land`: add one route for exit `18` **or** `19` after exit `0`. It holds `CANONICAL_REF` = `origin/dev` and the printed reason as `LAND_WARNING`, and continues with the next sub-step. Add to **Else** that the final message shows the printed command. Exit `81` needs no route, because the **Commands** contract covers it.
- Step 12, final return: show `{LAND_WARNING}` when held.
- `**Locks:**`: a lock left in place after the landing is a warning, not **Failure Path**.
- Gate 12: the worktree item also passes when `LAND_WARNING` names what was kept.

#### [MODIFY] `.bkit/core/workflows/bkit-plan.md`

- **Existence Check:** `.bkit/core/workflows/bkit-plan.md` exists.
- Make the same changes in Step 8, its final return, `**Locks:**` and Gate 8, word for word.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** `.bkit/instructions.md` exists.
- Update the entries that hold the changed workflow lines, then run `pnpm instructions:sync`.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

- **Existence Check:** `.bkit/core/.bkit/workflows.md` exists.
- Add `bkit branches land` to the **Tests-lock wait** bullet.
- Beside the `bkit branches land` bullets, state that exits `18` and `19` count as landed, and give the command that finishes a run stopped between `workflows close` and `branches land`.

#### [MODIFY] `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`

- **Existence Check:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt` exists.
- Regenerate it from `bkit-design.md`.

#### [MODIFY] `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`

- **Existence Check:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt` exists.
- Regenerate it from `bkit-plan.md`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/instructions.md` | The entries that hold the changed workflow lines (TASK 6). |
| `.bkit/core/.bkit/workflows.md` | The tests-lock wait, the landed exits and the command to finish by hand, copied to `.bkit/workflows.md` by `upgrade` (TASK 6). |

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Landing exit codes and their routes

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Report a tests-lock wait in the landing gate as its own error in `land.ts`
  - **UPDATE:** `checkLanding` in `.bkit/core/engine/commands/land.ts`: run the gate inside `underTestsLock`, pass its environment to `runPushGate` in `env` beside `BKIT_ENGINE_JOURNAL` so the lock's status file is handed back, and throw the new exported `LandLockWait` (code `EXIT.NO`) on `lock-wait`
  - **UPDATE:** `.bkit/core/engine/commands/land.test.ts`: add the unit test below, with a fixture gate that writes `lock=tests` and `outcome=gave-up` to `LOCAL_STACK_LOCK_STATUS_FILE` and exits 75
  - **READ:** `underTestsLock` in `.bkit/core/engine/commands/workflow/junit.ts`: how a wait is told from a failed gate
  - **READ:** `runPushGate` in `.bkit/core/engine/commands/ci/push-gate.ts`: how `env` forwards the status file
  - **READ:** `docs/testing.md`: unit tests with temporary Git repositories
  - **DONE WHEN:** a tests-lock wait makes `pushToDev` throw `LandLockWait` after one attempt with `origin/dev` unchanged, a failed gate still throws the error it throws today, and `land.test.ts` passes via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/land.test.ts` `throws LandLockWait with exit code 1 after one attempt when the landing gate waits on the tests lock` fails on `pushToDev` throwing a plain gate-failure error

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Return exits 81 and 19 from `branches land`, and print the command to repeat, in `branches.ts`
  - **UPDATE:** `landDirect` in `.bkit/core/engine/commands/workflow/branches.ts`: turn `LandLockWait` into exit `81`
  - **UPDATE:** `mergeDevIntoPrBranch` in `.bkit/core/engine/commands/workflow/branches.ts`: pass on `EXIT.AGENT_WAIT` from `pushBranch`
  - **UPDATE:** `landPr` in `.bkit/core/engine/commands/workflow/branches.ts`: pass on `EXIT.AGENT_WAIT` from the first `pushBranch`
  - **UPDATE:** `landVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: exit `19` when `releaseLock` throws, with a `Lock removal failed` line that names the lock file. Log the command to repeat when the landing stops with an error other than exit `18`, including the plain `CommandError` (exit `1`) that `checkLanding` throws and `landVerb` re-throws
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches-sync.test.ts`: add the four unit tests below to `describe("branches land")`. For the lock removal, make the log folder read-only and run the test for every user, without the `unlessRoot` helper, which skips as `root`; `bkit:test:file` drops the `root` permission powers, so the removal is refused there too. For a PR push wait, a `pre-push` hook writes the lock status file: one case waits on the first push, one on the push after merging `dev`, with a `gh` stub that refuses the first merge as the `PR merge refused` case does. The repeat-command test also covers exit `1` from a failed landing gate
  - **READ:** `resolveBkitBinary` in `.bkit/core/engine/commands/workflow/repo.ts`: the binary the printed command calls
  - **READ:** `EXIT` in `.bkit/core/engine/commands/lib.ts`: the shared exit codes, `AGENT_WAIT` among them
  - **READ:** `docs/architecture.md`: package boundaries and file placement
  - **READ:** `docs/security.md`: what reaches a tracker comment, because **Failure Path** posts stderr
  - **READ:** `docs/observability.md`: § Log Format
  - **READ:** `docs/deployments.md`: § Autonomous phase-close prerequisites, the direct and PR landings
  - **READ:** `docs/testing.md`: unit tests with temporary Git repositories and stubbed binaries, and test runs as `root`
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `branches land` exits `81` on a tests-lock wait in the direct landing and in both PR-close pushes, and exits `19` when the lock removal throws. It prints the command to repeat, quoted so it runs as printed in a POSIX shell, on each stop without a landing, and not on exits `0`, `18`, `19` or `80`. A failed fetch after a direct landing still exits `0`, exit `18` still keeps the branch and worktree, and all tests in `branches-sync.test.ts` pass via `pnpm bkit:test:file`, the existing exit `8`, `17` and `18` cases included
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `returns exit 81 when the direct landing waits on the tests lock` fails on `branches land` exiting 1
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `returns exit 81 when a PR-close push waits on the tests lock` fails on `landPr` and `mergeDevIntoPrBranch` exiting 8
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `returns exit 19 when removing the workflow lock throws after the landing` fails on `branches land` stopping with an unhandled "EACCES" error
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `prints the command to repeat when nothing landed, and not on exit 18` fails on stderr holding no `branches land` command

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Route exits 18 and 19 as landed in `bkit-design.md` and `bkit-plan.md`, and update the docs and generated copies
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: the Step 12 landing routes and final return, `**Locks:**` and Gate 12
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same changes in Step 8, `**Locks:**` and Gate 8
  - **UPDATE:** `.bkit/instructions.md`: the entries that hold those lines, then `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Tests-lock wait** bullet, the landed exits and the command to finish a stopped run by hand, after which the issue's labels and closing comment are also done by hand
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: regenerate with `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: regenerated by the same command; then run `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the three tests below
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Workflows Only and § Docs
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: the `workflows` word limit. Cut other wording first. If that is not enough, stop and report the old and the new count, because only the manager approves a rise, of at most 250 words
  - **READ:** `docs/technology.md`: `dist/` freshness and generated copies
  - **DEPENDS ON:** 5
  - **DONE WHEN:** both workflows carry the same landing routes, no step of either detects or resumes a stopped run (so a finished run still starts fresh), `pnpm instructions:sync`, `pnpm bkit:text:ceiling check`, `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade` and `node dist/cli.js check` exit 0, and `workflow-shape.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `agent-text-ceiling.test.ts`, `trackers.test.ts` and `close-squash.integration.test.ts` pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design and plan route branches land exits 18 and 19 as landed with a warning` fails on both workflows sending exits 18 and 19 to **Failure Path**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design and plan carry the same landing routes and show the command to repeat on Failure Path` fails on the **Else** route naming no command
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design and plan accept a lock or worktree left behind after the landing` fails on `Locks` sending every left-over lock to **Failure Path**

<!-- bkit:task 6 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 7 start -->

- [x] **TASK 7:** A close whose document is not on `origin/dev` is finished as landed, because exit 18 also covers that case
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/workflows/bkit-design.md:701` · **Round:** 1
  - **Owner's decision:** "Q148 B.1" (2 January 2027): fix it now, when the merge commit is not on `origin/dev` or the document is missing there.
  - **DONE WHEN:** After the landing, `landVerb` in `.bkit/core/engine/commands/workflow/branches.ts` exits `17` (`EXIT_LAND_STOPPED`) when the merge commit cannot be read, when it is not on `origin/dev`, or when the document is missing on `origin/dev`. It checks this before every cause of exit `18` and writes no `close-transport` row then. The message names the commit or the document. The help text of exits `17` and `18` says the same. Every other cause of exit `18` stays, and neither workflow file changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `does not report a landing when the merged commit's document is missing on origin/dev` fails on `branches land --pr=5 --merged-sha={a branch commit never merged}` exiting 18, the code both workflows route as landed
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `does not report a landing when the merge commit is not on origin/dev` fails on exit 18 for a commit that was never merged, while an older version of the document is on `origin/dev`
    - `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `reports the given merge commit on a --pr re-run only when the branch is gone` fails on exit 18 for the branch tip, where it now expects 17 (an existing test, updated)

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** After exit 81 on the push that follows the merge of `dev`, a re-run with `--pr` never pushes that merge
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:3418` · **Round:** 1
  - **DONE WHEN:** A `branches land --pr={n}` re-run pushes a merge of `dev` that the PR branch holds locally and the remote branch lacks, before it tries the PR merge again. A branch with nothing to push is still not pushed.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `a --pr re-run after exit 81 pushes the merge of dev that the first run committed` fails on the remote `feat/{FID}` still lacking `origin/dev`, with a `gh` stub that refuses the merge until the remote branch contains `dev`

<!-- bkit:task 8 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 9 start -->

- [x] **TASK 9:** A `--pr` re-run that still holds an unpushed merge of `dev` overwrites commits that only the remote PR branch has
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:3397` · **Round:** 2
  - **DONE WHEN:** A `branches land --pr={n}` re-run stops with the existing exit 17 and names the branch when `origin/{branch}` holds a commit that the local branch lacks, and the remote branch keeps that commit. The message says what to do: bring the remote commits into the checkout, then repeat the command. A failed fetch of the branch, or a remote branch that is gone, ends as it did before this task, and a branch with nothing to push is not pushed. A remote branch whose tip is an ancestor of the local branch still gets the unpushed merge of `dev`, as TASK 8 of the plan requires. The older fetch in `landPr` (`branches.ts:3477`) is not part of this task and stays under the failure row, because a local branch that bkit rebased is also not a descendant of its remote copy there.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `a --pr re-run after exit 81 keeps a commit that only the remote PR branch holds` fails on the remote `feat/{FID}` no longer containing a commit that a second clone pushed between the two runs, with the `gh` stub that refuses the merge until the remote branch contains `dev`

<!-- bkit:task 9 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 3 findings

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** After exit 81 on the push that follows the merge of `dev`, the re-run without `--pr` puts a `[skip ci]` commit on top of that merge, and the pre-push hook bkit ships refuses the push
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:3505` · **Round:** 3
  - **DONE WHEN:** A `branches land` re-run without `--pr` after exit 81 on the push that follows the merge of `dev` gets that merge onto the remote PR branch with the shipped pre-push hook active, and tries the PR merge again. The hook's rule stays as it is, and the first push of a landing still carries the roadmap row. In `landPr`, the roadmap commit leaves out `[skip ci]` only when the branch holds a merge of `dev` that the remote branch lacks, as the existing `holdsUnpushedDevMerge` reports it. Every other landing keeps its commit message exactly as it is now. The task adds no second check of that fact, no flag and no exit code, and it does not change the pre-push hook or its template. **If** the planned test does not fail on the code before this task → change nothing and stop, because the finding was only read in the code.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `a re-run without --pr after exit 81 pushes the merge of dev past the skip-token hook` fails on exit 8 and a remote `feat/{FID}` that still lacks `origin/dev`, with a protected `dev` that gained a code file, a `gh` stub that reuses the open PR, and a `pre-push` hook that refuses a `[skip ci]` HEAD whose push changes a code file

<!-- bkit:task 10 end -->
<!-- bkit:group 4 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Plan & Ledger Validation:** `node dist/cli.js tests plan-check --plan=docs/plans/202612/981-design-stop-between-plan.md --existence=refuse --ledger-rows --log=docs/plans/202612/logs/981-design-stop-between/plan-update-check.md` passes.
- [ ] **Unit & Audit Tests (`.bkit/core/engine/commands/land.test.ts`, `.bkit/core/engine/commands/workflow/branches-sync.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/tools/{instructions,instructions-coverage,instructions-sources}.test.ts`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` and `.bkit/core/engine/render/trackers.test.ts`):** each file passes via `pnpm bkit:test:file`.
- [ ] **Integration Tests (`.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`):** the existing cases, which run the landing line of both workflows, pass after `pnpm build`.
- [ ] **Build Configuration, Ceiling & Drift Checks:** `tsconfig.json` keeps test files out of `dist/`; `pnpm instructions:sync`, `pnpm bkit:text:ceiling check`, `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `pnpm bkit:check:dist` and `node dist/cli.js check` pass.
- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script (`pnpm bkit:gate:static-unit-integration`) and `bkit check` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1 (exit 19):** In a scratch checkout with a bare `origin` remote, close a design run, make the folder that holds its `.lock` read-only, and run `node dist/cli.js branches land`. Confirm exit `19`, `Lock removal failed` on stderr, and the design on `origin/dev`.
- [ ] **Step 2 (repeat command):** In the same checkout, make `origin` unreachable, run `node dist/cli.js branches land`, restore `origin`, and run the printed command. Confirm that the design lands.
