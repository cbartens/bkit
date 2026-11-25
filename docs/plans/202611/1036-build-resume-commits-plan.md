# A build resume commits the failed run's record, not its refused edits Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

When a build fails, its worktree is left as it was. On the next run `bkit worktrees setup` resumes it, and `carryLeftovers` (`.bkit/core/engine/commands/workflow/worktrees.ts`) commits everything left in the tree, so edits the engine refused ride into the carry commit and move `HEAD` past the recorded red. The fix: the carry commit holds the run's record only; every other leftover is saved as one patch in the feature's outbox and taken out of the tree.

Every line number in the issue is stale; this plan names each place by symbol, and each was confirmed to exist in the tree on 2026-11-20: `carryLeftovers`, `addAllButCopied`, `hasLeftovers`, the `carryLeftovers(wt, …)` call and the two `hasLeftovers(wt)` calls after it (the `journalRowsAppended` guard and the `--autostash` choice) in the resume branch of the `worktrees setup` run, `droppedLogsDir` and `keepAside` (the outbox helpers), the `worktrees setup` verb's `output` spec in `worktreesCommand`, `APPEND_LEDGERS` in `.bkit/core/engine/ledgers/telemetry.ts`, and the existing resume case `build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases` in `worktrees.integration.test.ts`, which expects `a.txt` in the carry commit.

**Constraints (files this change must not touch):**

- `.bkit/core/engine/commands/workflow/steps.ts`, `tests.ts`, `tasks.ts`, `summary.ts`, `workflows.ts`, `branches.ts`, `prs.ts`, `ledgers.ts` and their tests; `.bkit/core/engine/commands/land.ts`; `.bkit/core/engine/commands/lib.ts`.
- Every hook file; every file under `.bkit/core/engine/install/`, `.bkit/templates/`, `.husky/`, `.bkit/core/workflows/` and `.bkit/core/prompts/`; `.bkit/instructions.md`; `.github/workflows/*`.
- `.bkit/core/engine/ledgers/telemetry.ts`: `APPEND_LEDGERS` is read, never changed.
- `addAllButCopied` stays exported from `worktrees.ts` and unchanged: `steps.ts` imports it (lines 777 and 1006). TASK 1 replaces only the `addAllButCopied(wt)` call inside `carryLeftovers`.
- The rendered `.bkit/workflows.md` is never edited by hand; its source is `.bkit/core/.bkit/workflows.md`, re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`.
- No workflow or prompt text changes: `pnpm bkit:text:ceiling check` must still pass (prompts 83,837, workflows 57,977); never `raise`.
- Tests use temporary repositories only. No step runs the new set-aside against the main checkout or against another build's worktree under `.worktrees/`.

**Related Issues:**

- #1036 — A build resume commits the failed run's record, not its refused edits (open)
- #1028 — Gate fails when workflow and prompt text grows past its record (hit the bug)
- #1002 — Build: one planned-test lock instead of four mechanisms (owns the `bkit-build.md` re-ask sentence)

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

A build run fails and leaves edits in its worktree, some of them edits the engine refused. On the next run, setup commits only the run's own record, saves every other leftover as one patch in the outbox, and puts the tree back to `HEAD`, so the step that redoes the work starts from the last finished step's tree.

### Success Criteria

- A build resume whose worktree holds edits outside the run's record commits only the record, and its carry commit's file list holds no other path.
- Each tracked file outside the record is back at `HEAD`'s content after setup, and each untracked one is gone from the tree.
- One patch under `.git/bkit-outbox/{FID}/set-aside/{time}/leftovers.patch` holds every set-aside change, binary and untracked files included, and `git apply` of it on the pre-carry `HEAD` gives back the tree as the failed run left it.
- Setup prints `carriedAside` (the set-aside paths) and `asidePatch` (the patch path, or null), and logs one line naming them.
- A resume whose leftovers are record-only behaves as today: one carry commit, `carriedAside` = `[]`, `asidePatch` = null.

### Process Sketch

- **WHEN** a resume finds source or test edits beside the run's record **→ THEN** the patch is written and read back, the record is committed, and each set-aside path is restored or removed.
- **WHEN** the leftovers are record-only **→ THEN** one carry commit, no patch, `carriedAside` = `[]`, `asidePatch` = null.
- **IF** the patch cannot be written **→ THEN** nothing is removed or committed, and setup exits 9 naming the reason.

### Concrete Example

**Setup:** Build 1028's worktree after run 1 failed: the plan, the logs and `.bkit/friction.jsonl` changed, plus an edited test file and an edited script that the engine refused.

**Steps:**

1. Run 2 starts and calls `bkit worktrees setup` → the patch `set-aside/{time}/leftovers.patch` holds the test and script edits; the carry commit holds the plan, the logs and the friction row only.
2. The tests step compares the planned test with the lines recorded at its red → `HEAD` and the record agree, so the refusal no longer fires on a carried edit.

**Outcome:** `git status` is clean apart from the copied `.env` entries and the rebase's own `status.jsonl` row; `git apply` of the patch on the commit before the carry commit gives back the failed run's edits.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Leftovers are logs, plan and ledger rows only | Committed as today; nothing set aside. |
| A refused step left a test file and a source file edited | Both set aside in one patch; record committed; tree clean apart from the copied entries. |
| An untracked new source file | Copied into the patch, then removed from the tree. |
| A binary leftover file | Held byte for byte in the patch (binary patch), restored to `HEAD`'s content or removed. |
| A leftover in a path with a space | Named, patched, restored or removed like any other path. |
| The owner edited the plan by hand and did not commit | The plan is record, so it is committed. |
| The owner edited a source file by hand and did not commit | Set aside like any other leftover; the log line and `asidePatch` name it, so nothing is lost. |
| A failed ship left a doc edit (`a.txt` in the existing test) | Set aside (owner decision 2026-11-20, one rule); the next ship's update-docs step writes it again. |
| The patch cannot be written (outbox not writable) | Nothing is set aside or committed, the tree stays as found; setup exits 9 as for a refused carry commit, naming the reason. |
| A leftover is never removed before the patch holding it is written and readable | Order: write the patch, read it back, then restore and remove, then commit the record. |
| Only the copied `.env` entries differ | Not leftovers (unchanged); nothing committed or set aside. |
| `debug` and `ship` resumes | Unchanged: neither calls `carryLeftovers`. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| build: a resume after a refused step commits the run record only and sets the source edits aside | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| build: an untracked source file left by a failed run is set aside and removed from the tree | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| build: a leftover binary file is held byte for byte in the patch and restored | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| build: a leftover in a path with a space is set aside | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| build: a resume with no leftover outside the record writes no patch and says so | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| build: a patch that cannot be written stops the resume with the tree as it found it | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| works in the main checkout on its own branch: no worktree, no copy, no install | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 1 |
| build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 3 |
| build: a leftover with a textconv diff driver is set aside byte for byte | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 3 |
| build: a staged leftover deleted from the tree never rides into the carry commit | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 4 |
| build: a staged edit whose tree copy is back at HEAD is set aside, not committed | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 4 |
| build: a leftover nested git repository never crashes the resume and keeps its files | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 5 |
| build: a failed HEAD listing stops the set-aside before any tracked file is touched | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| build: a staged edit outside the record never rides into the carry commit | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 7 |
| build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 8 |
| build: a failed index listing stops the set-aside before any unstaged edit is lost | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 9 |
| build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 10 |
| build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 11 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

`bkit worktrees setup` gains two output fields, `carriedAside` and `asidePatch`, named after `carriedSha` / `carriedDropped`. The outbox gains `set-aside/{time}/leftovers.patch`, named after `dropped-logs/{time}/`. No workflow reads the new fields. No migration: the change applies from the next resume, and the outbox lives in `.git/`.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Resolved (2026-11-20):** a failed ship's leftover doc edits are set aside too, under one rule; there is no second rule that keeps the whole-tree commit after a failed ship. Source: the issue's newest comment and `docs/decisions.jsonl` row `1036-build-resume-sets-aside-every-leftover-outside-the-run-record`. The existing test `build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases` changes accordingly (TASK 1).
- **Assumption:** the record is the log folder `docs/plans/{month}/logs/{FID}/**`, the feature's `docs/plans/{month}/{FID}-plan.md` and `{FID}-design.md`, and the files of `APPEND_LEDGERS` → a run's takeover tasks (written into the plan by a refused finish) or ledger rows would be set aside and lost to the next run if the list were too narrow.
- **Assumption:** setting edits aside is better than refusing the resume ("Runs finish unattended"; the patch keeps every byte) → a refused resume would stop for the owner on every failed run that left code behind.
- **Assumption (to be checked in the code during the build, without changing code for it):** a resume re-runs the step whose finish was refused. Build 1028's run 2 went to the takeover group (group 3), not back to Step 9 of group 2 → if it does not, the set-aside edits are lost work, and the build stops and tells the orchestrator before building further.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- A refused resume when edits sit outside the record: rejected, it stops every failed run that left code behind for the owner.
- A second rule that keeps the whole-tree commit after a failed ship only: rejected by the owner (2026-11-20).
- Rewording the `bkit-build.md` re-ask sentence ("back as it was committed") is #1002's job; after this change `HEAD` holds no refused edit, so it is no longer wrong.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| How the planned-test lock refuses edits, and the takeover | `Exempt`: this change only keeps `HEAD` and the recorded red in agreement | #1002 |
| The Failure Path's handover from a `dev` / `main` / detached checkout (`carryOwnBook`) | `Exempt`: it already carries the record only, and its file is not to be touched | none |
| Re-applying the patch automatically | `Exempt`: the patch keeps every byte for a human or a later step | a follow-up if wanted |

## Suggested Scope Expansion

None

## Security & Privacy

- [ ] **User Input** — the set-aside paths come from `git status` output and go to git as pathspecs or null-separated file lists, never through a shell string (a path with a space or a leading dash stays one path).
- [ ] **PII / secrets** — the patch can hold any leftover file's bytes, so it is written to the private outbox under `.git/bkit-outbox/` (outside committed content, `docs/security.md` § Workflow comment ownership names the outbox as private) with file mode 0600; the copied `.env` entries are never leftovers and never enter it.

No new routes, DB writes or secrets.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** no package added.
- [x] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [x] **Project Context:** `docs/decisions.jsonl` row `1036-build-resume-sets-aside-every-leftover-outside-the-run-record` read.
- [x] **Project Documents:** assessed in `Documentation Consultation`.
- [x] **Prerequisite Plans:** None

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — the outbox and the engine layer | `docs/architecture.md` § Tracker reporting boundary, § Package boundaries (the Git-common outbox) | partial | The set-aside folder is not described there; the outbox is already named, and no change is needed beyond the `workflows.md` source. |
| technology | `docs/technology.md` | yes — TypeScript engine conventions | `docs/technology.md` (read as a whole, 81 lines) | covered | None |
| security | `docs/security.md` | yes — the patch holds leftover bytes | `docs/security.md` § Workflow comment ownership (outbox is private, 0600 files) | covered | None; the patch follows the private-outbox rule (mode 0600). |
| testing | `docs/testing.md` | yes — Integration tier with real git | `docs/testing.md` row for `worktrees.test.ts` / `worktrees.integration.test.ts` | covered | The row's description of the failed ship's leftovers is rewritten in TASK 2. |
| data-schema | `docs/data-schema.md` | no — no database | none | none | Not applicable: no schema change. |
| design | `docs/design.md` | no — no UI | none | none | Not applicable: no UI. |
| observability | `docs/observability.md` | yes — one log line | `docs/observability.md` § 96 (outbox and diagnostics) | covered | None; the line goes to stderr like the existing carry lines. |
| deployments | `docs/deployments.md` | no — no release or CI change | none | none | Not applicable: `.github/workflows/*` is untouched. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Documentation Warnings

None

## Data Schema Integration

None — no database. The only persisted shape added is a patch file in the outbox.

### Data Schema Usage

None

### Data Schema Changes

None

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Commit the run's record only on a resume; save every other leftover as one patch and take it out of the tree | `.bkit/core/engine/commands/workflow/worktrees.ts` | `grep -n 'carryLeftovers\|addAllButCopied\|hasLeftovers\|droppedLogsDir\|keepAside' worktrees.ts`; `grep -rn 'carryOwnBook' .bkit/core/engine/commands/workflow/`; `grep -rl 'addAllButCopied' .bkit/core/engine/` | `carryLeftovers` — already carries and drops duplicate logs, missing the split and the patch; `droppedLogsDir` / `keepAside` — the outbox folder helpers to follow; `carryOwnBook` in `workflows.ts` — a different, shared-checkout record (not to be touched) | EXTEND | Extend `carryLeftovers` in place: split the leftovers, write the patch, restore, then stage the record paths; `addAllButCopied` stays for `steps.ts` |
| The set-aside folder in the outbox | `.bkit/core/engine/commands/workflow/worktrees.ts` | `grep -n 'dropped-logs' worktrees.ts`; `grep -rn 'bkit-outbox' .bkit/core/engine/commands/workflow/worktrees.ts` | `droppedLogsDir` — gives `{outbox}/dropped-logs/{time}` | EXTEND | Add a sibling helper beside it in the same file for `{outbox}/set-aside/{time}` |
| The record path list | `.bkit/core/engine/ledgers/telemetry.ts` | `grep -n 'APPEND_LEDGERS' telemetry.ts worktrees.ts` | `APPEND_LEDGERS` — the ledger files; already imported by `worktrees.ts` | EXTEND | Read only: the ledger files come from it; the log folder, plan and design paths are written beside it in `worktrees.ts` |
| `carriedAside` / `asidePatch` output | `.bkit/core/engine/commands/workflow/worktrees.ts` | `grep -rn 'carriedSha\|carriedDropped' .bkit/core/engine .bkit/core/.bkit`; `grep -n 'output' .bkit/core/engine/tools/cli-doc.ts` | `output` spec of the `worktrees setup` verb in `worktreesCommand` and the `ctx.emit` call | EXTEND | Add the two keys next to `carriedSha` / `carriedDropped` in the spec and the emit |
| The `workflows.md` description of the carry | `.bkit/core/.bkit/workflows.md` | `grep -n 'carriedSha\|uncommitted tree' .bkit/core/.bkit/workflows.md` | the `resumed` row of the worktree-setup mode table | EXTEND | Reword the row; the rendered copy comes from `upgrade` |

## Architecture & Component Changes

**Ledger rows:** `1036-build-resume-sets-aside-every-leftover-outside-the-run-record` (already written to `docs/decisions.jsonl`; no new row).

### Database Migrations

None

### Engine

#### [MODIFY] `.bkit/core/engine/commands/workflow/worktrees.ts`

- **Existence Check:** the file exists; `carryLeftovers`, `addAllButCopied`, `hasLeftovers`, `droppedLogsDir`, `keepAside` and the `worktrees setup` `output` spec are in it.
- `carryLeftovers`: after the `dropped` step, split the leftovers into record and the rest; write the rest as one binary patch (tracked changes and untracked files) to `{outbox}/set-aside/{time}/leftovers.patch`, read it back and check it applies on `HEAD`, only then restore tracked paths to `HEAD` and remove untracked ones, then stage the record paths only and commit. Return `aside` and `patch` next to `sha` and `dropped`.
- The `ctx.emit` call and the `output` spec: `carriedAside`, `asidePatch`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`, `.bkit/core/engine/commands/workflow/worktrees.test.ts`

- **Existence Check:** both files exist.
- New and changed cases as in TASK 1; the other resume cases that leave `a.txt` or `left.txt` for the carry commit move to a record path.

### Documentation

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `docs/testing.md`

- **Existence Check:** both exist.
- The `resumed` row and the `worktrees` test row describe the record-only carry and the set-aside patch.

### Cron Jobs & Scheduled Tasks

None

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| The `addAllButCopied(wt)` call inside `carryLeftovers` (the whole-tree commit of a failed run's source and test edits) | The record-only staging in `carryLeftovers` | DELETE | The call is replaced; the function stays exported and unchanged for `steps.ts` |
| The sentence in the `resumed` row of `.bkit/core/.bkit/workflows.md` that an uncommitted tree is committed first | The record-only carry and set-aside patch wording | DELETE | The whole-tree rule is gone |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | The `resumed` row: record-only carry, the set-aside patch, `carriedAside`, `asidePatch` (TASK 2) |
| `docs/testing.md` | The `worktrees.test.ts` / `worktrees.integration.test.ts` row: a failed ship's leftovers are set aside, not committed; the set-aside cases (TASK 2) |
| `docs/decisions.jsonl` | None: row `1036-build-resume-sets-aside-every-leftover-outside-the-run-record` is already on `dev` |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None | No database change. |
| **Code** | `git revert {COMMIT}` | Code-only. A patch already written in `.git/bkit-outbox/` stays there, harmless. |
| **Risk window** | None | Applies from the next resume. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Carry the record, set the rest aside

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Commit only the run's record on a resume, and save every other leftover as a patch
  - **READ:** `APPEND_LEDGERS` in `.bkit/core/engine/ledgers/telemetry.ts`: the ledger files that count as the run's record (read only, never changed)
  - **READ:** `docs/security.md`: the outbox is private, so the patch is written with mode 0600
  - **UPDATE:** `carryLeftovers` in `.bkit/core/engine/commands/workflow/worktrees.ts`: after the `dropped` step, split the leftovers into record paths (`docs/plans/{month}/logs/{FID}/**`, `docs/plans/{month}/{FID}-plan.md`, `docs/plans/{month}/{FID}-design.md`, and each `file` in `APPEND_LEDGERS`) and the rest; write the rest as one binary patch (tracked changes, deletions and untracked files, paths passed as null-separated lists so a space or a dash stays one path) to `{outbox}/set-aside/{time}/leftovers.patch`; read the patch back and check it applies on `HEAD` before anything leaves the tree; then restore each tracked path to `HEAD` and remove each untracked one by path (never a whole-tree clean); then stage the record paths only, in place of the `addAllButCopied(wt)` call; return `aside` and `patch` next to `sha` and `dropped`; a patch that cannot be written leaves the tree untouched, commits nothing, narrates the reason and lets the existing refused-carry path exit 9
  - **UPDATE:** `addAllButCopied` in `.bkit/core/engine/commands/workflow/worktrees.ts`: NOT changed and still exported (`steps.ts` imports it); only the call inside `carryLeftovers` is replaced
  - **UPDATE:** `droppedLogsDir` in `.bkit/core/engine/commands/workflow/worktrees.ts`: a sibling helper for `{outbox}/set-aside/{time}` follows its pattern
  - **UPDATE:** `worktreesCommand` in `.bkit/core/engine/commands/workflow/worktrees.ts`: the `setup` verb's `output` spec and its `ctx.emit` call gain `carriedAside` (`[]` when none) and `asidePatch` (null when none) next to `carriedSha` / `carriedDropped`, and one log line naming the paths and the patch
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`: the new cases inside `describe("bkit worktrees setup — mint (resume)")`; the case `build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases` now expects `a.txt` set aside, back at `HEAD`'s content and named in `carriedAside`; the other resume cases the code change breaks (`resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it`, `commits leftovers when a copy entry points outside the checkout`, `never commits the entries setup copies in from the main checkout`, `never commits bkit's own .bkit/.env, even where .gitignore lost its line`, `a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code`, and the `hookDirtiedResume` / `hookDirtiedFriction` helpers with the case `puts friction rows back after a rebase onto a dev that appended to the same file`) leave their uncommitted file at a record path (for example `docs/plans/{MONTH}/{FID}-plan.md`) instead of `a.txt` / `left.txt`, keeping every other assertion
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.test.ts`: the adopt-in-place output expectation gains `carriedAside: []` and `asidePatch: null`
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/commands/workflow/worktrees.integration.test.ts .bkit/core/engine/commands/workflow/worktrees.test.ts` passes; `addAllButCopied` is unchanged and still exported; `steps.ts` and every other file in the constraints list is untouched (`git diff --stat` shows none); the cli-doc check test (`.bkit/core/engine/tools/cli-doc.test.ts`) still passes (`pnpm cli:sync` renders no `output` keys into `cli.md`, so it changes nothing there); and `pnpm build && git add dist/` has run
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a resume after a refused step commits the run record only and sets the source edits aside` fails on the carry commit holding the edited test and source file, no patch being written, and the tree not being clean
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: an untracked source file left by a failed run is set aside and removed from the tree` fails on the untracked file being committed
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree` fails on no patch being written, so the `git apply` of "leftovers.patch" finds no file
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases` fails on `a.txt` being in the carry commit and in `HEAD` instead of set aside, with `carriedAside` missing — the existing test, changed here
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a leftover binary file is held byte for byte in the patch and restored` fails on the binary file being committed instead of held in the patch
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed` fails on the file and its directory being committed
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a leftover in a path with a space is set aside` fails on the file with a space in its name being committed, not named in `carriedAside`
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a resume with no leftover outside the record writes no patch and says so` fails on `carriedAside` and `asidePatch` being missing from the output, where `[]` and null are expected, and on no `set-aside` folder being checked
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a patch that cannot be written stops the resume with the tree as it found it` fails on the leftover being committed or removed although the patch was never written, and the exit being 0 instead of 9
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `works in the main checkout on its own branch: no worktree, no copy, no install` fails on the output lacking `carriedAside` and `asidePatch` — the existing test, changed here
  - **Test assertions (every new set-aside test above):** what the carry commit holds (`git show --name-only` lists the record paths only); what the patch restores (`git apply` of `leftovers.patch` on the commit before the carry commit gives the failed run's bytes, binary and untracked files included, in a scratch clone or a detached checkout of that commit inside the temporary repository); and `git status --porcelain` after the resume shows nothing but the copied `.env` and the rebase's own `status.jsonl` row. The patch-failure test makes `{outbox}/set-aside` a regular file in the temporary repository, then asserts the pre-resume status snapshot, every leftover's bytes and `HEAD` are unchanged, and the stderr names the reason. All tests use temporary repositories only.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Describe the record-only carry
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `resumed` row of the worktree-setup mode table: the carry commit holds the run's record only (log folder, plan and design files, ledger files), every other leftover goes to `set-aside/{time}/leftovers.patch` in the outbox (`carriedAside`, `asidePatch`); drop "an uncommitted tree … is committed first" as the whole-tree rule; add one sentence that a refused fix step (Step 9 or the holistic fix) is re-reached through the verify before it, and that this re-run counts as one verify round; the row's net word count does not grow, so the text ceiling holds (no change to `step-table.ts` or the verify counting)
  - **UPDATE:** `docs/testing.md`: the `commands/workflow/worktrees.test.ts`, `worktrees.integration.test.ts` row: a failed ship's uncommitted leftovers outside the record are set aside in a patch, not committed; names the set-aside cases
  - **READ:** `.bkit/core/engine/commands/workflow/worktrees.ts`: the final `carriedAside` / `asidePatch` field wording to match
  - **DEPENDS ON:** 1
  - **DONE WHEN:** no line in `.bkit/core/.bkit/workflows.md` says a resume commits the whole uncommitted tree; `pnpm tsx .bkit/core/engine/cli.ts upgrade` has re-rendered `.bkit/workflows.md` (never hand-edited); `pnpm bkit:text:ceiling check` passes without a `raise`; and the `docs/testing.md` row matches the tests
  - **TEST FIRST:** n/a — docs only; no behaviour change

<!-- bkit:task 2 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 3 start -->

- [x] **TASK 3:** A consumer whose git config sets `diff.external` (difftastic's documented global setting), `diff.noprefix=true`, `color.diff=always` or a textconv driver on a leftover gets a set-aside patch that `git apply` rejects, so every resume with a code leftover stops at exit 9
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:682` · **Round:** 1
  - **DONE WHEN:** `setAside` builds the patch with plumbing that ignores porcelain diff config (`git diff-index --cached --binary -p --no-renames HEAD`, or `git diff` with `--no-ext-diff --no-textconv --no-color --src-prefix=a/ --dst-prefix=b/`), and the read-back check runs `git apply --cached --check --whitespace=nowarn`, so a repo with `diff.external`, `diff.noprefix`, `color.diff=always`, a `diff.<driver>.textconv` attribute or `apply.whitespace=error` still writes a patch that applies on the pre-carry `HEAD` and the resume exits 0. Reproduced in a scratch repo: each of `diff.external=/bin/echo`, `diff.noprefix=true`, `color.diff=always` and a textconv driver makes `git apply --cached --check` of the porcelain patch exit 128 or 1, while the `diff-index` patch built under the same config exits 0. Cross-ref: `.agents/rules.md` § Project Goals (Runs finish unattended); the plan's Success Criteria (the patch applies on the pre-carry `HEAD`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff)` fails on setup exiting 9 with "does not apply on HEAD", where the test sets those three keys with `git config` in `f.repo`, edits a tracked `src/app.ts` beside a record file, and expects exit 0 and `applyOn(f, before, r.json.asidePatch)` giving back the edit
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a leftover with a textconv diff driver is set aside byte for byte` fails on setup exiting 9, where the test commits `.gitattributes` with `*.lockb diff=lockb`, sets `diff.lockb.textconv` to a script that upper-cases its input, edits a tracked `deps.lockb`, and expects exit 0 and the patch giving back the exact edited bytes

<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->

- [x] **TASK 4:** A failed step that staged a source file and then deleted or reverted its tree copy (`AD` or `MM` with the tree at `HEAD`) gets that staged edit committed in the carry commit, because the leftover list reads only `git diff HEAD` and the commit takes the whole index
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:823` · **Round:** 1
  - **DONE WHEN:** the carry commit can only hold record paths: `carryLeftovers` adds `git diff --cached -z --name-only --no-renames HEAD` to the leftover list (so an index-only change is set aside, staged content included, or the resume exits 9 naming it), checks the result of the record `git add`, and commits with the record as pathspec (`git commit -m … -- <record>` or `--only`), so no staged non-record path reaches `HEAD`; a resume whose only leftover is index-only no longer returns `sha: null` with nothing logged. Reproduced in a scratch repo: a record file plus `src/staged.ts` staged then deleted (`AD`) gives a leftover list of the record file alone, and `git add -A -- <record>` then `git commit -m carry` commits both files. Cross-ref: the plan's Success Criteria ("its carry commit's file list holds no other path"); `.bkit/core/.bkit/workflows.md` `resumed` row ("a refused edit never moves `HEAD`").
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a staged leftover deleted from the tree never rides into the carry commit` fails on `git show --name-only --format= HEAD` listing `src/staged.ts` beside the record file, where the test writes `src/staged.ts`, runs `git add` on it, deletes it, writes a record file, and expects the carry commit to hold the record path only and `git ls-files src/staged.ts` to be empty after setup
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a staged edit whose tree copy is back at HEAD is set aside, not committed` fails on the carry commit holding `src/app.ts` with the staged text, where the test commits `src/app.ts` as "one", stages "two", writes "one" back to the tree, and expects `git show HEAD:src/app.ts` to be "one" and "two" to be in `r.json.asidePatch`

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** A leftover nested git repository (an untracked folder holding its own `.git`, listed by git as `vendor/lib/`) makes `fs.rmSync` throw `ERR_FS_EISDIR` after the tracked leftovers were already restored, so setup crashes with no JSON, no sentinel and no exit 9, and does so again on every resume
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:725` · **Round:** 1
  - **DONE WHEN:** a folder entry from `git ls-files --others` (a path ending in `/`) never reaches `fs.rmSync` or the patch: it is left in place, named in the log, and kept out of `carriedAside` (an untracked folder does not block `git rebase`), and any removal error in the untracked loop (`rmSync`, `readdirSync`, `rmdirSync`) is caught and returned as `{ error }` so the resume exits 9 instead of throwing. Reproduced: `git ls-files -z --others --exclude-standard` lists a nested repository as `nested/`; `git add` of it fails (exit 128) when it has no commit, and with a commit stages only a gitlink, so the patch holds `Subproject commit <sha>` and none of its files; Node's `fs.rmSync("<wt>/nested/", { force: true })` throws `ERR_FS_EISDIR`. The dispatcher in `.bkit/core/engine/commands/lib.ts` rethrows any error that is not a `CommandError`. Cross-ref: `docs/observability.md` (a failing command prints a structured error with `effects`), which an uncaught throw skips.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a leftover nested git repository never crashes the resume and keeps its files` fails on `setup` rejecting with `ERR_FS_EISDIR`, where the test runs `git init` in `vendor/lib`, commits one file there, leaves an uncommitted `vendor/lib/wip.txt`, edits a tracked `src/app.ts` beside a record file, and expects exit 0, `vendor/lib/wip.txt` unchanged on disk, `carriedAside` equal to `["src/app.ts"]`, and stderr naming `vendor/lib/`

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** When the `git ls-tree` that sorts tracked from untracked leftovers fails, its result is not checked, so every tracked leftover is treated as untracked: it is removed from the index and deleted from the tree, and the carry commit then records those deletions in `HEAD`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:702` · **Round:** 1
  - **DONE WHEN:** `setAside` checks `ok` on the `ls-tree -r -z --name-only HEAD` call and returns `{ error }` before the first `restore`, `rm --cached` or `fs.rmSync`, so a failed listing leaves the tree, the index and `HEAD` as found and the resume exits 9 naming the reason; the `rm --cached` result in the untracked loop is checked the same way. Today a failed call yields `stdout` = empty, so `inHead` = `{""}`, `tracked` = `[]`, and each tracked path goes through `git rm --cached` plus `fs.rmSync`; the commit that follows (no pathspec) commits the staged deletions. The patch still holds the edits, but the fail-open happens before a destructive step that must fail closed.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a failed HEAD listing stops the set-aside before any tracked file is touched` fails on `src/app.ts` being deleted and its deletion committed, where the test puts first on `PATH` a `git` wrapper that exits 1 for `ls-tree -r -z --name-only HEAD` and passes every other call to the real git, edits a tracked `src/app.ts` beside a record file, and expects exit 9, `src/app.ts` still holding the edit, `git ls-files src/app.ts` non-empty and `HEAD` unchanged

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** A staged leftover outside the record rides into the record-only carry commit while `carriedAside` reports it set aside
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:805` · **Round:** 1
  - **DONE WHEN:** The carry commit holds the record paths only, whatever the index held: a staged change outside the record (a staged edit whose working copy equals `HEAD`, a staged new file edited or deleted after staging) goes into the patch and out of the index, or the commit is limited to the record paths (`git commit` with the record as pathspec); a refused `git rm --cached` at `worktrees.ts:724` stops the set-aside instead of being ignored; and `carriedAside` names only paths the carry commit does not hold.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a staged edit outside the record never rides into the carry commit` fails on `git show --name-only --format= HEAD` listing `src/app.ts` (edit staged, then its working copy put back to `HEAD`'s bytes, so `git diff HEAD` never lists it) and `src/new.ts` (staged new, then edited again, so `git rm --cached` refuses) beside the record file

<!-- bkit:task 7 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 8 start -->

- [x] **TASK 8:** A resume whose only non-record leftover is a file staged and then deleted from the tree gets a set-aside patch that holds the whole tree, the run's record and the copied `.env` (`SECRET=1`) included, because an empty path list makes `git add -A --pathspec-from-file=-` stage everything
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:687` · **Round:** 2
  - **DONE WHEN:** `setAside` runs the scratch-index `git add -A --pathspec-from-file=- --pathspec-file-nul` only when the filtered path list is non-empty, so the patch holds the `rest` paths and nothing else: no record path (it is committed by the carry commit) and no `bkit.workflows.worktree.copy` or `BKIT_OWN_COPY` entry. Today a `rest` made only of staged-then-deleted (`AD`) paths is filtered to an empty list (neither in the `HEAD` scratch index nor on disk), and git reads an empty pathspec file under `-A` as "the whole tree": reproduced in a scratch repo, `printf '' | git --literal-pathspecs add -A --pathspec-from-file=- --pathspec-file-nul` against a `read-tree HEAD` scratch index exits 0 and stages the untracked record file and the modified `.env`. The patch then copies the main checkout's secret into the outbox and duplicates the record, so `git apply` of it on the post-carry `HEAD` fails on the record files that already exist. Cross-ref: the plan's Security & Privacy row ("the copied `.env` entries are never leftovers and never enter it"); `copyExcludes` in `worktrees.ts` ("no bkit commit may carry them"); `docs/security.md` § Workflow comment ownership (the outbox is private, but the plan promises the entry never reaches it).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry` fails on the patch text containing `SECRET=1` (the fixture's untracked, unignored `.env` that setup copied in) and `build-notes.md`, where the test writes `src/staged.ts`, runs `git add` on it, deletes it, writes `${recordRel}/build-notes.md`, moves dev, runs setup, and expects exit 0, the patch to contain `src/staged.ts`, and the patch to contain neither `SECRET=1` nor `build-notes.md`

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** A transient failure of the unchecked `git diff-index --cached -z --name-only` listing in `setAside` drops every unstaged edit and untracked file from the patch, and the restore and removal that follow wipe them from the tree while setup exits 0 and `carriedAside` names them as saved
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:695` · **Round:** 2
  - **DONE WHEN:** every git listing that `setAside` and `carryLeftovers` read before a destructive step checks `ok` and returns `{ error }` (or, in `carryLeftovers`, stops before `setAside`) when it fails: the `ls-files -z` that builds `held` (line 673), the `diff-index --cached -z --name-only --no-renames HEAD` that builds `wtChanged` (line 695), and the three `rawList` calls (line 854). A failed listing leaves the tree, the index and `HEAD` as found, and the resume exits 9 naming the reason. Today a failed `wtChanged` call gives `stdout` = empty, so `wtChanged` = `{""}` and every path counts as index-only: each path's real-index entry overwrites the scratch index (the `HEAD` blob for an unstaged edit, a removal for an untracked file), so the patch keeps only the staged changes. When at least one leftover is staged, the patch is non-empty, `git apply --check` passes, `git restore --source=HEAD` puts the unstaged edits back at `HEAD` and the untracked loop deletes the untracked files, and neither is in the patch. Same class as the plan's TASK 6 (an unchecked listing feeding a destructive step), at the listings that task did not cover. Cross-ref: the plan's Edge Cases ("A leftover is never removed before the patch holding it is written and readable"); `.agents/rules.md` § Project Goals (Runs finish unattended does not excuse a fail-open delete).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a failed index listing stops the set-aside before any unstaged edit is lost` fails on exit 0 with `src/app.ts` back at "one" and "+two" missing from `r.json.asidePatch`, where the test commits `src/app.ts` ("one") and `src/b.ts` ("B1"), writes "two" to `src/app.ts` unstaged, writes and `git add`s "B2" to `src/b.ts`, writes a record file, moves dev, puts first on `PATH` a `git` wrapper (the pattern of the plan's TASK 6 test) that exits 1 for `diff-index --cached -z --name-only --no-renames HEAD` and passes every other call to the real git, and expects exit 9, `src/app.ts` still "two" and `HEAD` unchanged

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** A nested git repository folder that setup leaves in place still counts as a leftover after the carry commit, so the journal-row cut and `--autostash` are both switched off: with the shipped pre-commit template (its `bkit disk prune` appends an `engine-call` row to `status.jsonl` during the carry commit) every resume stops at exit 9, and the rebase error names `status.jsonl`, not the folder
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1707` · **Round:** 2
  - **DONE WHEN:** the post-carry checks in the resume branch (`journalRowsAppended` at line 1707 and the `--autostash` choice at line 1712, both through `hasLeftovers`) ignore an untracked folder entry ending in `/` (a nested repository `carryLeftovers` left in place), so engine-call and friction rows a hook appended are still cut and put back, and a tracked copy entry setup copied over is still stashed by `--autostash`. Today `git status --porcelain --untracked-files=all` lists the folder as `?? vendor/lib/` (checked in a scratch repo); `journalRowsAppended` returns null on that line, `hasLeftovers` is true, the rebase runs without `--autostash` on a tree with an unstaged `status.jsonl` (or `.env`), and git refuses it. The folder is never set aside, so the next resume stops the same way until a human removes it. The plan's TASK 5 stopped the crash; its DONE WHEN says an untracked folder does not block `git rebase`, which is true of git but not of setup's own checks. Cross-ref: the `.bkit/core/.bkit/workflows.md` `resumed` row ("a nested git repository folder stays, logged"; `engine-call` rows "cut from those files before the rebase and appended again after it"); `.husky/pre-commit` (the template's `bkit disk prune` block).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended` fails on exit 9 (rebase refused on the unstaged `status.jsonl` row), where the test commits a `workflow-started` row to the run's `status.jsonl`, installs the `hookDirtiedResume` pre-commit hook that appends an `engine-call` row, runs `git init` in `vendor/lib` and commits one file there, writes the record plan file, moves dev, and expects exit 0, the tip of dev to be an ancestor of `HEAD`, and the `engine-call` row back at the end of `status.jsonl`

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** A `.worktrees/{FID}` symlink to the main checkout (or to another feature's worktree) passes the resume guard, so the new set-aside reverts and removes every uncommitted file there, other agents' in-flight work included
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1578` · **Round:** 2
  - **DONE WHEN:** `bkit worktrees setup` treats `.worktrees/{FID}` as a resumable worktree only when the path itself is not a symbolic link and is a linked worktree of `root`'s repository (its git dir differs from its common dir, and its common dir is `root`'s); anything else exits 10 (`EXIT_NOT_A_WORKTREE`) before any fetch, carry, set-aside or rebase, so `setAside` never restores, unstages or removes a file outside the feature's own worktree. Reproduced: with `.worktrees/42-thing` a symlink to the main checkout, `git rev-parse --show-toplevel` run there prints the main checkout's real path and `fs.realpathSync` of the link prints the same path, so the check at `worktrees.ts:1578` passes, `mode` becomes `resumed`, and `carryLeftovers` runs `git restore --source=HEAD --staged --worktree` and `fs.rmSync` on the main checkout's leftovers (the git dir there is `.git`, not a linked worktree). A symlink to another feature's worktree passes the same way. The agent deny-list bars `git restore .` and `git clean`, but an agent may create the symlink, and the engine then makes the destructive change for it. Cross-ref: `.agents/rules.md` § Universal Rules (Other parallel agents: NEVER revert their changes; Destructive git); `.bkit/workflows.md` `resumed` row ("A plain directory at the path → exit 10, never rebases the main checkout"); the plan's Constraints ("No step runs the new set-aside against the main checkout or against another build's worktree"); `docs/security.md` § Trust boundaries (the CLI validates repository paths).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside` fails on setup taking `mode` `resumed` (exit 0 or 9, never 10) and the main checkout's tracked `a.txt` being put back to `base`, its edit held only in a `set-aside/` patch under the outbox, where the test mints no worktree, writes `owner edit` to `a.txt` in `f.repo`, makes `.worktrees/42-thing` a symlink to `f.repo`, advances `dev`, and expects exit 10, `a.txt` still holding `owner edit`, no `set-aside` folder in the outbox and `f.repo`'s `HEAD` unchanged

<!-- bkit:task 11 end -->
<!-- bkit:group 3 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row (none planned).
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, and the full suite passes.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script and `bkit check` pass.
- [ ] **Test Synchronization:** the other `worktrees` setup tests that leave a non-record file for the carry commit are re-pointed (TASK 1).
- [ ] **Run all tests:** `pnpm vitest run .bkit/core/engine/commands/workflow/worktrees.integration.test.ts .bkit/core/engine/commands/workflow/worktrees.test.ts` and the cli-doc check pass.
- [ ] **Text ceiling:** `pnpm bkit:text:ceiling check` passes at prompts 83,837 and workflows 57,977.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch clone (never the main checkout or another build's worktree), leave an edited source file beside a log file in a resumed worktree, run `bkit worktrees setup`, and confirm the carry commit holds the log only and the patch under `.git/bkit-outbox/{FID}/set-aside/` applies on the commit before it.
