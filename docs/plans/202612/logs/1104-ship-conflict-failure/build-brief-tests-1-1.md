# Brief: group 1 — Ship conflict sentinel and Failure Path handover (tests)

Plan: Ship Conflict Failure Handover Implementation Plan

## Why and what

### Context & Goals

Ensure `/bkit-ship` writes `ship-handover.md` whenever conflict resolution stops on a `FAIL` verdict or a refused feature reconciliation by having `bkit branches sync` (`--merge` and `--reconcile-feature`) clear `--sentinel` on entry and create it on both `pending` and `refused` outcomes, while passing `--sentinel` from `@bkit-ship-conflict-resolve` and `/bkit-ship` Steps 2 and 3.

**Related Issues:**

- #1104 — Ship conflict failure leaves no handover (open) — https://github.com/cbartens/bkit/issues/1104

## Where it fits

- Group 1: Ship conflict sentinel and Failure Path handover — this group
  - TASK 1: Write `--sentinel` on `pending` and `refused` outcomes in `bkit branches sync` (`--merge` and `--reconcile-feature`) and prove `workflows fail` triggers handover — open
  - TASK 2: Pass `--sentinel` in `bkit-ship-conflict-resolve.md` and `bkit-ship.md` Steps 2 and 3, sync docs, snapshots, instructions and mirrors within word ceilings — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Write `--sentinel` on `pending` and `refused` outcomes in `bkit branches sync` (`--merge` and `--reconcile-feature`) and prove `workflows fail` triggers handover
  - **READ:** `failState` in `.bkit/core/engine/commands/workflow/workflows.ts`: how `workflows fail` aborts an in-progress merge, collects and clears `.rebase-failed`, and computes `handoverNeeded`
  - **READ:** `docs/architecture.md`: CLI command and `dist/` build boundaries
  - **READ:** `docs/testing.md`: unit tier rules and Git temporary checkout fixtures
  - **UPDATE:** `reconcileFeature` in `.bkit/core/engine/commands/workflow/branches.ts`: write `--sentinel` on `pending` and `refused` feature-reconciliation outcomes (including `EXIT_REFUSED`) and emit `sentinel` matching whether the file exists
  - **UPDATE:** `syncVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: remove `--sentinel` at entry for both `--merge` and `--reconcile-feature`, create `--sentinel` when `--merge` outcome is `pending` or `refused`, emit `sentinel: null` on clean `--reconcile-feature` / `merged` / `current`, and update `--sentinel` help/output strings
  - **UPDATE:** `dist/commands/workflow/branches.js`: rebuild compiled CLI output with `pnpm build`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.test.ts`: update existing `--merge` pending test for `--sentinel` creation/removal and add `--reconcile-feature --sentinel` unit tests (`pending`, `refused`, clean)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: add end-to-end unit reproduction from `branches sync --merge` (`pending`) to `workflows fail --token=...` reporting `handoverNeeded: true` and clearing `.rebase-failed`
  - **DONE WHEN:** `bkit branches sync` (`--merge` and `--reconcile-feature`) removes `--sentinel` on entry, writes `--sentinel` on `pending` and `refused` outcomes, leaves it absent on `merged` / `current` / clean `reconcile-feature` with `sentinel` matching file existence, `dist/` is rebuilt cleanly (`pnpm bkit:check:dist`), and all unit tests in `branches.test.ts` and `workflows.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--merge leaves a code conflict for a hand resolution (24) and completes once it is staged` fails on a pending `--merge` leaving the sentinel file absent and emitting null for `sentinel`
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24)` fails on a pending `--reconcile-feature` conflict leaving the sentinel file absent and omitting `sentinel`
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused` fails on a refused `--reconcile-feature` leaving the sentinel file absent
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--reconcile-feature clears a stale --sentinel and emits sentinel null when clean` fails on a clean `--reconcile-feature` leaving a pre-existing sentinel file on disk and omitting `sentinel: null`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict` fails on `workflows fail` without `--max-exceeded` reporting `handoverNeeded` as false and an empty `sentinels` list after a pending `--merge`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Pass `--sentinel` in `bkit-ship-conflict-resolve.md` and `bkit-ship.md` Steps 2 and 3, sync docs, snapshots, instructions and mirrors within word ceilings
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: current `prompts` (`79619`) and `workflows` (`56706`) word ceilings
  - **READ:** `.bkit/core/.bkit/cli.md`: verify `branches sync` CLI table remains current
  - **READ:** `docs/capabilities.md`: check generated register parity (`pnpm bkit:graph:refresh` if needed)
  - **UPDATE:** `.bkit/core/prompts/bkit-ship-conflict-resolve.md`: append `--sentinel="$(dirname "{STATUS}")/.rebase-failed"` to line 70's `branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}"` call and trim 2 non-shared local prose words so `.bkit/core/prompts` stays at `79619` words
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: add `--sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"` to both `branches sync --reconcile-feature` calls in Steps 2 and 3 and trim 2 non-shared local prose words so `.bkit/core/workflows` stays at `56706` words
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document `--sentinel` creation on `pending` and `refused` outcomes for `branches sync` (`--merge` and `--reconcile-feature`) and sentinel-triggered `ship-handover.md` on the `/bkit-ship` Failure Path
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: update the issue-less `bkit-ship` render baseline (`vitest -u` on `trackers.test.ts`)
  - **UPDATE:** `.bkit/instructions.md`: sync file-local instruction inventory with `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: add invariants requiring `--sentinel` on `bkit-ship-conflict-resolve.md`'s `branches sync --merge` call and on every `branches sync --reconcile-feature` call in `bkit-ship.md`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit-ship-conflict-resolve.md` and `bkit-ship.md` pass `--sentinel` on all `branches sync --merge` and `branches sync --reconcile-feature` calls, `pnpm instructions:sync`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `pnpm bkit:text:ceiling check` (`<= 79619 / 56706`), `bkit check`, `ship-invariants.test.ts` and `trackers.test.ts` all pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `bkit-ship-conflict-resolve passes --sentinel on branches sync --merge` fails on `bkit-ship-conflict-resolve.md` invoking `branches sync --merge` without `--sentinel="$(dirname "{STATUS}")/.rebase-failed"`
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `bkit-ship passes --sentinel on every branches sync --reconcile-feature call` fails on Steps 2 and 3 of `bkit-ship.md` invoking `branches sync --reconcile-feature` without `--sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"`

<!-- bkit:task 2 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `--merge` writes `--sentinel` and emits `sentinel` when leaving a conflict `pending` (exit 24), then deletes it and emits `sentinel: null` once staged and `merged` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 1 |
| `--reconcile-feature` writes `--sentinel` and emits `sentinel` when a feature merge leaves conflicts `pending` (exit 24) | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 1 |
| `--reconcile-feature` writes `--sentinel` when a feature merge or pre-merge check is `refused` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 1 |
| `--reconcile-feature` deletes a stale `--sentinel` on entry and emits `sentinel: null` when reconciliation completes cleanly | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 1 |
| `branches sync --merge --sentinel=...` returning `pending` followed by `workflows fail --token=...` without `--max-exceeded` aborts the merge, clears `.rebase-failed`, and reports `handoverNeeded: true` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `bkit-ship-conflict-resolve.md` passes `--sentinel="$(dirname "{STATUS}")/.rebase-failed"` on its `branches sync --merge --target="{MERGE_TARGET}"` call | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 2 |
| `bkit-ship.md` passes `--sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"` on every `branches sync --reconcile-feature` call in Steps 2 and 3 | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 2 |

### Planned tests that already exist

- TASK 1 `.bkit/core/engine/commands/workflow/branches.test.ts` `--merge leaves a code conflict for a hand resolution (24) and completes once it is staged` — exists at `.bkit/core/engine/commands/workflow/branches.test.ts:3710`; update that test in place: add expectations, never remove or loosen one

## Deviations

Owner-confirmed design and scope for #1104:
1. In `.bkit/core/engine/commands/workflow/branches.ts`: `bkit branches sync` (`--merge` and `--reconcile-feature`) deletes `--sentinel` on entry and writes the `--sentinel` file whenever the merge outcome is `refused` OR `pending` (and leaves it absent / removed when `outcome` is `merged` or `current`, or when `--reconcile-feature` succeeds cleanly). Return `sentinel: <sentinel> | null` matching whether the sentinel file was written. Update `--sentinel` help text in `branches.ts` and update `.bkit/core/engine/commands/workflow/branches.test.ts:3726,3729` (`Tests move with code`) to expect `sentinel: SENTINEL` and `existsSync === true` on `pending`, and `existsSync === false` + `sentinel: null` once `done` (`merged`) completes.
2. In `.bkit/core/prompts/bkit-ship-conflict-resolve.md`: pass `--sentinel="$(dirname "{STATUS}")/.rebase-failed"` at the end of line 70 (`"$BKIT" branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}" --sentinel="$(dirname "{STATUS}")/.rebase-failed"`, preserving the exact substring `branches sync --merge --target="{MERGE_TARGET}"` required by `ship-invariants.test.ts:257`), while trimming >= 1 non-shared word in non-rule prose of `bkit-ship-conflict-resolve.md` so `.bkit/core/prompts` word count stays <= `79619` (`pnpm bkit:text:ceiling check`, never `raise`).
3. In `.bkit/core/workflows/bkit-ship.md`: pass `--sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"` on the Steps 2 & 3 `branches sync --reconcile-feature` calls (`bkit-ship.md:275,432`), while trimming >= 2 non-shared words in non-shared, non-invariant prose of `bkit-ship.md` so `.bkit/core/workflows` word count stays <= `56706` (`pnpm bkit:text:ceiling check`, never `raise`).
4. Update `.bkit/core/.bkit/workflows.md` (`Tier 3` table row ~line 852 and any Step 2/3/4 note if needed) and `.bkit/core/.bkit/cli.md` (`sync` `--sentinel` description if needed), rebuild `dist/` (`pnpm build`), re-render mirrors (`pnpm tsx .bkit/core/engine/cli.ts upgrade`), refresh capability graph if needed (`pnpm bkit:graph:refresh`), and lower word ceiling if net words decreased (`pnpm bkit:text:ceiling lower`).
