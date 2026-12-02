# Ship Conflict Failure Handover Implementation Plan

## Context & Goals

Ensure `/bkit-ship` writes `ship-handover.md` whenever conflict resolution stops on a `FAIL` verdict or a refused feature reconciliation by having `bkit branches sync` (`--merge` and `--reconcile-feature`) clear `--sentinel` on entry and create it on both `pending` and `refused` outcomes, while passing `--sentinel` from `@bkit-ship-conflict-resolve` and `/bkit-ship` Steps 2 and 3.

**Related Issues:**

- #1104 — Ship conflict failure leaves no handover (open) — https://github.com/cbartens/bkit/issues/1104

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes — CLI command, compiled `dist/` and host mirror boundaries | `docs/architecture.md` § Package boundaries and § File placement | covered | None. |
| Technology | `docs/technology.md` | yes — TypeScript engine build, Vitest unit suite and text/table gates | `docs/technology.md` § Stack and § Conventions | covered | None. |
| Security | `docs/security.md` | no — local Git merge sentinel and workflow state only; no auth, secrets or untrusted network input | `docs/security.md` § Trust boundaries and § Input validation | covered | None. |
| Testing | `docs/testing.md` | yes — unit tier rules for Git repository fixtures and workflow audit invariants | `docs/testing.md` § Stack, § Where tests live and § Test data | covered | None. |
| Observability | `docs/observability.md` | no — no new log signals, telemetry rows or correlation spans | `docs/observability.md` § Signals | covered | None. |
| Data schema | `docs/data-schema.md` | no — `.rebase-failed` is an existing transient sentinel file, not a persistent record schema change | `docs/data-schema.md` § Checkout records | covered | None. |
| Deployments | `docs/deployments.md` | no — no CI workflow, branch-protection or release-pipeline change | `docs/deployments.md` § Environments and § Release path | covered | None. |
| Capabilities | `docs/capabilities.md` | yes — generated register checked after engine edits (`pnpm bkit:graph:refresh` if needed) | `docs/capabilities.md` § Reading the register and § Register | covered | None. |
| Workflows catalog | `.bkit/core/.bkit/workflows.md` | yes — Tier-3 conflict sentinel contract and `/bkit-ship` Failure Path notes | `.bkit/core/.bkit/workflows.md` § Conflict Resolution and § Ship | partial | Update `.bkit/core/.bkit/workflows.md` where it currently states `--merge` writes no sentinel on `pending` (exit 24) and omits sentinel-triggered `ship-handover.md` in TASK 2. |
| CLI catalog | `.bkit/core/.bkit/cli.md` | yes — `bkit branches sync` and `bkit workflows fail` flag contracts | `.bkit/core/.bkit/cli.md` § `branches` and § `workflows` | covered | Keep generated region current with `pnpm cli:sync` if `branches sync` spec summary/flags move. |

### Derived Test Matrix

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
| bkit-ship-conflict-resolve restores .rebase-failed on FAIL after verify-gate failure | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 3 |
| --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 4 |
| --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 4 |
| --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 6 |
| --merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 7 |
| --reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 7 |
| sync rejects --sentinel resolving outside the repository root before deleting or writing | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 7 |
| sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2 | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 8 |
| sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 9 |
| bkit-ship-conflict-resolve Step 11 refuses to follow a symlink at .rebase-failed outside the repository | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 10 |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Sentinel lifecycle on `bkit branches sync` (`--merge` and `--reconcile-feature`) | `.bkit/core/engine/commands/workflow/branches.ts` | `git grep -n "sentinel" .bkit/core/engine/commands/workflow/`, read `reconcileFeature` and `syncVerb` in `.bkit/core/engine/commands/workflow/branches.ts`, read `docs/capabilities.md` | `.bkit/core/engine/commands/workflow/branches.ts` (`syncVerb` and `reconcileFeature`) — already accepts `--sentinel` for `--merge` and writes it on `refused`, missing `pending` and `--reconcile-feature` coverage | EXTEND | Remove `--sentinel` at the start of both `--merge` and `--reconcile-feature`, create it whenever merge/reconcile outcome is `pending` or `refused` (leaving it absent on `merged`, `current` and clean `reconcile-feature`), and emit `sentinel: <sentinel> \| null` matching file existence. |
| Failure Path handover detection from `.rebase-failed` | `.bkit/core/engine/commands/workflow/workflows.ts` | `git grep -n "handoverNeeded\|rebase-failed" .bkit/core/engine/commands/workflow/`, read `failState` in `.bkit/core/engine/commands/workflow/workflows.ts` | `.bkit/core/engine/commands/workflow/workflows.ts` (`failState`) — already aborts an in-progress merge, clears `.rebase-failed` in the worktree/status log dir and sets `handoverNeeded: true` when `sentinels.length > 0` | EXTEND | Existing `workflows fail` implementation already handles `.rebase-failed`; add the end-to-end unit reproduction in `.bkit/core/engine/commands/workflow/workflows.test.ts` pairing `branches sync --merge` (`pending`) with `workflows fail --token=...`. |
| Ship conflict resolver and reconciliation `--sentinel` wiring + catalog docs | `.bkit/core/prompts/bkit-ship-conflict-resolve.md`, `.bkit/core/workflows/bkit-ship.md`, `.bkit/core/.bkit/workflows.md` | `git grep -n "branches sync" .bkit/core/prompts/ .bkit/core/workflows/ .bkit/core/.bkit/workflows.md`, read `ship-invariants.test.ts` | `.bkit/core/prompts/bkit-ship-conflict-resolve.md` (Step 6) and `.bkit/core/workflows/bkit-ship.md` (Steps 2, 3, 4) — Step 4 passes `--sentinel`, while Step 2, Step 3 and the conflict-resolver prompt omit it | EXTEND | Append `--sentinel` to the resolver prompt's `branches sync --merge` call and both `branches sync --reconcile-feature` calls in `bkit-ship.md`, trim offsetting local prose to stay at or below the agent-text word ceilings, update `.bkit/core/.bkit/workflows.md`, sync instructions/snapshots, and re-render host mirrors via `upgrade`. |

## Architecture & Component Changes

**Ledger rows:** None

### CLI Engine & Unit Tests

#### [MODIFY] `.bkit/core/engine/commands/workflow/branches.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/branches.ts` exists (`reconcileFeature` and `syncVerb`).
- In `syncVerb`: delete `sentinelPath` (`fs.rmSync(sentinelPath, { force: true })`) at entry when `(merge || reconcile) && sentinelPath`.
- Extract a small helper writing `sentinelPath` (`fs.mkdirSync(path.dirname(sentinelPath), { recursive: true }); fs.writeFileSync(sentinelPath, "");`) when `sentinelPath` is defined.
- In `syncVerb` `--merge`: create `sentinelPath` when `m.outcome === "refused" || m.outcome === "pending"` (leaving it removed/absent on `merged` and `current`), and emit `sentinel: wroteSentinel ? sentinel! : null` so `sentinel` always matches whether the file exists on disk.
- In `reconcileFeature` and `syncVerb` `--reconcile-feature`: pass `sentinel` / `sentinelPath` into `reconcileFeature`; when `merge(target, false)` exits non-zero, create `sentinelPath` if `m.outcome === "refused" || m.outcome === "pending"` and include `sentinel: wroteSentinel ? sentinel! : null` in the `ctx.emit(...)` object; when `reconcileFeature` returns `EXIT_REFUSED` directly (pre-merge refusal, not `EXIT_FETCH_FAILED` or `EXIT.USAGE`), also create `sentinelPath`; when `reconcileFeature` succeeds cleanly, include `sentinel: null` alongside `remoteHead` and `reconciledHead` in `syncVerb`'s `out` object (leaving `sentinelPath` absent).
- Update `branchesCommand.verbs.sync` `--sentinel` flag `help` and `output.sentinel` descriptions to name both `--merge` and `--reconcile-feature` and both `pending` and `refused` outcomes, then run `pnpm build` so `dist/commands/workflow/branches.js` matches.

#### [MODIFY] `.bkit/core/engine/commands/workflow/branches.test.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/branches.test.ts` exists.
- Update `"--merge leaves a code conflict for a hand resolution (24) and completes once it is staged"` so `first` (and `again`) assert `sentinel: SENTINEL` and `fs.existsSync(path.join(clone, SENTINEL)) === true` while `outcome` is `"pending"`, and `done` asserts `sentinel: null` and `fs.existsSync(path.join(clone, SENTINEL)) === false` once `outcome` is `"merged"`.
- Add unit tests in `describe("branches sync feature reconciliation", ...)` covering `--reconcile-feature --sentinel=${SENTINEL}` on `pending` (exit 24 code conflict: `sentinel: SENTINEL`, file exists), `refused` (failed lockfile regenerate during diverged feature merge with `outcome: "refused"`, `sentinel: SENTINEL`, file exists, plus pre-merge `EXIT_REFUSED` writing the sentinel file), and clean reconciliation (a pre-existing stale sentinel is deleted and output carries `sentinel: null`).

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.test.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/workflows.test.ts` exists.
- Add an end-to-end unit reproduction calling `branchesCommand` (`branches sync --merge --fid=${FID} --sentinel=${REL}/.rebase-failed`) in a conflicted feature worktree so it exits 24 with `outcome: "pending"`, then calling `workflows fail --workflow=ship --fid=${FID} --month=${M} --token=t` without `--max-exceeded`, and asserting `rebaseAborted: true`, `sentinels: [{ name: ".rebase-failed", path: path.join(wt, REL, ".rebase-failed") }]`, `handoverNeeded: true`, and `.rebase-failed` removed from disk.

### Prompt, Workflow, Docs & Mirrors

#### [MODIFY] `.bkit/core/prompts/bkit-ship-conflict-resolve.md`

- **Existence Check:** `.bkit/core/prompts/bkit-ship-conflict-resolve.md` exists.
- Append `--sentinel="$(dirname "{STATUS}")/.rebase-failed"` at the end of line 70 (`"$BKIT" branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}" --sentinel="$(dirname "{STATUS}")/.rebase-failed"`), preserving the exact substring `branches sync --merge --target="{MERGE_TARGET}"` asserted by `ship-invariants.test.ts`.
- Note on word ceiling: `scripts/gate/bkit-text-ceiling.mjs` counts whitespace-delimited tokens (`text.split(/\s+/).filter(Boolean).length`), so `--sentinel="$(dirname "{STATUS}")/.rebase-failed"` adds **2 words** to `.bkit/core/prompts` (currently at ceiling `79619` with 0 slack). Trim >= 2 non-shared, non-invariant local prose words in `bkit-ship-conflict-resolve.md` (for example in the file-local explanation on line 66 or line 80 — never touching shared clauses in `.bkit/instructions.md` § Clauses or strings matched by `ship-invariants.test.ts` / `local-gate-audit.test.ts`), then run `pnpm instructions:sync` and `pnpm bkit:text:ceiling check` (and if net words shrank below `79619`, stage text edits or keep exact word parity; never raise the ceiling).

#### [MODIFY] `.bkit/core/workflows/bkit-ship.md`

- **Existence Check:** `.bkit/core/workflows/bkit-ship.md` exists.
- Append `--sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"` to both `"{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}"` calls in Step 2 (line 275) and Step 3 (line 432). This adds **2 words** to `.bkit/core/workflows` (currently at ceiling `56706` with 0 slack).
- Trim >= 2 non-shared, non-invariant local prose words in `bkit-ship.md` (for example in Step 4 sub-step 1's local prose on line 464 or line 473, updating line 473's local prose accurately while keeping **Failure Path** — never touching shared clauses or strings matched by `ship-invariants.test.ts` or `workflow-shape.test.ts`) so `.bkit/core/workflows` stays `<= 56706` words (`=== 56706` passes `pnpm bkit:text:ceiling check` directly without staging).
- Refresh `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt` (`pnpm vitest run -u .bkit/core/engine/render/trackers.test.ts`), `.bkit/instructions.md` (`pnpm instructions:sync`), and installed host mirrors (`pnpm tsx .bkit/core/engine/cli.ts upgrade`).

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

- **Existence Check:** `.bkit/core/.bkit/workflows.md` exists.
- Update the Tier 3 table row (line 852) and `/bkit-ship` Failure Path note (line 1165) to state that `bkit branches sync` (`--merge` and `--reconcile-feature`) writes `.rebase-failed` on both `pending` (exit 24) and `refused` outcomes and deletes it when a subsequent merge or reconciliation completes cleanly, so a conflict `@bkit-ship-conflict-resolve` refuses leaves `.rebase-failed` in place and triggers `ship-handover.md` via `bkit workflows fail`.

#### [MODIFY] `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`

- **Existence Check:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` exists.
- Add invariant unit tests asserting that `bkit-ship-conflict-resolve.md` passes `--sentinel="$(dirname "{STATUS}")/.rebase-failed"` on its `branches sync --merge --target="{MERGE_TARGET}"` invocation and that every `branches sync --reconcile-feature` invocation in `bkit-ship.md` (Steps 2 and 3) passes `--sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"`.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Ship conflict sentinel and Failure Path handover

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Write `--sentinel` on `pending` and `refused` outcomes in `bkit branches sync` (`--merge` and `--reconcile-feature`) and prove `workflows fail` triggers handover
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

- [x] **TASK 2:** Pass `--sentinel` in `bkit-ship-conflict-resolve.md` and `bkit-ship.md` Steps 2 and 3, sync docs, snapshots, instructions and mirrors within word ceilings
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Verify-gate failure in `@bkit-ship-conflict-resolve` leaves `.rebase-failed` deleted after Step 8 commits the merge, causing `/bkit-ship` Failure Path to skip `ship-handover.md`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-ship-conflict-resolve.md:70` · **Round:** 1
  - **DONE WHEN:** Step 11 (`If Verdict = FAIL`) of `.bkit/core/prompts/bkit-ship-conflict-resolve.md` ensures `"$(dirname "{STATUS}")/.rebase-failed"` is written on disk (restoring it when Step 8's `branches sync --merge --sentinel=...` deleted it upon commit before Step 9's verify gate failed, or when Step 5 failed without a sentinel), `.bkit/core/prompts` stays within its word ceiling, `.bkit/instructions.md` and host mirrors are synced, and `ship-invariants.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `bkit-ship-conflict-resolve restores .rebase-failed on FAIL after verify-gate failure` fails on Step 11 of `.bkit/core/prompts/bkit-ship-conflict-resolve.md` only telling the agent to leave `.rebase-failed` in place rather than creating `"$(dirname "{STATUS}")/.rebase-failed"` after Step 8's `branches sync --merge --sentinel=...` deleted it

<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->

- [x] **TASK 4:** `bkit branches sync` (`--merge` and `--reconcile-feature`) deletes `--sentinel` on entry and leaves it absent when `bkit:generate` fails (`EXIT_GENERATE_FAILED` 25), skipping `ship-handover.md`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2814` · **Round:** 1
  - **DONE WHEN:** Both `reconcileFeature` (`branches.ts:2580-2581`) and `syncVerb --merge` (`branches.ts:2814-2815`) write `--sentinel` and emit `sentinel: <path>` on any non-zero merge outcome (`m.code !== EXIT.OK`, covering `pending`, `refused`, and `EXIT_GENERATE_FAILED`), flag/output help text and `dist/commands/workflow/branches.js` match, and `branches.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25)` fails on `branches sync --merge --sentinel=...` exiting 25 with `outcome: "merged"`, emitting `sentinel: null`, and leaving the sentinel file absent on disk
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25)` fails on `branches sync --reconcile-feature --sentinel=...` exiting 25 with `outcome: "merged"`, emitting `sentinel: null`, and leaving the sentinel file absent on disk

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** `bkit branches sync --reconcile-feature` bypasses `writeSentinel` when `assertShipEligible` throws a pre-merge refusal for unpublished local `dev` ancestry, leaving `.rebase-failed` absent and skipping `ship-handover.md`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2729` · **Round:** 1
  - **DONE WHEN:** `syncVerb` / `reconcileFeature` writes `--sentinel` whenever `assertShipEligible` refuses local `HEAD` or fetched `origin/feat/{FID}` (throwing `CommandError` with `worktrees.EXIT_REFUSED` = 7) before rethrowing, `dist/commands/workflow/branches.js` is rebuilt, and `branches.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry` fails on `reconcileFeature` throwing `CommandError` from `assertShipEligible` without creating `--sentinel` on disk

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** `syncVerb` deletes an existing `--sentinel` before `--target` validation, branch checks, and `fetchDev`, erasing a live `.rebase-failed` sentinel if fetch or validation fails while a conflict merge is in progress
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2713` · **Round:** 1
  - **DONE WHEN:** `syncVerb` validates `topLevel`, `--target`, branch/shared-branch state, and `fetchDev` before removing `--sentinel` (and preserves an existing sentinel when `mergeInProgress(top)` is true and preflight or fetch fails, deleting it only once the merge/reconciliation proceeds past preflight or completes cleanly), `dist/commands/workflow/branches.js` is rebuilt, and `branches.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge` fails on `syncVerb` deleting `.rebase-failed` before `fetchDev` returns `EXIT_FETCH_FAILED` or `--target` throws `EXIT.USAGE`

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** A merge target committing a symlink at the `--sentinel` path (or a symlinked ancestor directory / out-of-repo `--sentinel` path) lets `bkit branches sync` (`--merge` or `--reconcile-feature`) truncate or delete arbitrary writable files outside the repository
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2470` · **Round:** 1
  - **DONE WHEN:** `syncVerb` resolves `top = topLevel(ctx.cwd)` before touching `--sentinel`, rejects an empty `--sentinel`, a path resolving outside `fs.realpathSync(top)` (or equal to it), or any symlink along the path segments from `top` to `sentinelPath` with `EXIT.USAGE` before `fs.rmSync`, and `writeSentinel` re-verifies parent-directory containment against `fs.realpathSync(top)` with no symlinked ancestors and writes without following leaf symlinks (`fs.lstatSync` check plus `O_NOFOLLOW`, refusing a symlink or non-regular file checked out by `git merge` during a `pending` conflict without touching its target, aligning with `docs/security.md` § Trust boundaries / § Input validation and the `inside`/`O_NOFOLLOW` pattern in `branches.ts` and `workflows.ts`), `dist/commands/workflow/branches.js` is rebuilt, and all three new tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict` fails on `writeSentinel` calling `fs.writeFileSync` through a git-checked-out symlink at `--sentinel` during a pending merge (exit 24) and truncating an external target file to 0 bytes
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict` fails on `writeSentinel` calling `fs.writeFileSync` through a git-checked-out symlink at `--sentinel` during a pending feature reconciliation (exit 24) and truncating an external target file to 0 bytes
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `sync rejects --sentinel resolving outside the repository root before deleting or writing` fails on `syncVerb` calling `fs.rmSync` on an out-of-repo `--sentinel` path before validating repository containment and deleting the external file

<!-- bkit:task 7 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 8 start -->

- [x] **TASK 8:** `resolveSentinelPath` crashes with an unhandled `ENOTDIR` / `ELOOP` exception instead of `EXIT.USAGE` when `--sentinel` traverses a regular-file ancestor or symlink loop
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2493` · **Round:** 2
  - **DONE WHEN:** `resolveSentinelPath` in `.bkit/core/engine/commands/workflow/branches.ts` resolves containment without calling `fs.lstatSync` bottom-up across unvalidated descendants (handling `ENOTDIR`/`ELOOP` or walking segments top-down from `realTop`), throwing `CommandError(EXIT.USAGE, ...)` (exit 2) when `--sentinel` traverses a regular-file ancestor, a symlink-to-file ancestor, or a symlink loop (making line 2513's `!st.isDirectory()` check reachable and upholding `docs/security.md` § Input validation and `branches sync`'s exit-code contract), `dist/commands/workflow/branches.js` is rebuilt, and the new unit test passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2` fails on `resolveSentinelPath` throwing an uncaught `ENOTDIR` (for a regular-file or symlink-to-file ancestor) or `ELOOP` (for a symlink loop) from `fs.lstatSync(cur, { throwIfNoEntry: false })` at `branches.ts:2493` through `runCommand` instead of returning exit 2 with `CommandError(EXIT.USAGE)`

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** `resolveSentinelPath` rejects valid relative `--sentinel` paths with `EXIT.USAGE` when `bkit branches sync` runs from a symlinked checkout root or its subdirectory
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2489` · **Round:** 2
  - **DONE WHEN:** `resolveSentinelPath` in `.bkit/core/engine/commands/workflow/branches.ts` resolves relative `--sentinel` paths against `fs.realpathSync(cwd)` while validating every segment beneath `realTop` top-down against symlinks and non-directory ancestors, so `bkit branches sync --merge` and `--reconcile-feature` accept valid in-repo relative `--sentinel` paths when invoked from a symlinked checkout root or subdirectory (while still rejecting out-of-repo paths and in-repo symlinks per `docs/security.md` § Input validation), `dist/commands/workflow/branches.js` is rebuilt, and the new unit test passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root` fails on `resolveSentinelPath` walking `path.resolve(cwd, raw)` up to the symlinked checkout root, skipping it because `st.isSymbolicLink()` is true at `branches.ts:2494`, and throwing `CommandError(EXIT.USAGE, "--sentinel must resolve inside ...")` (exit 2) for a valid relative `--sentinel`

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** Step 11 of `bkit-ship-conflict-resolve.md` runs raw `mkdir -p` and `touch` on `"$(dirname "{STATUS}")/.rebase-failed"`, letting a merge-target symlink create or touch arbitrary writable files outside the repository
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-ship-conflict-resolve.md:122` · **Round:** 2
  - **DONE WHEN:** Step 11 of `.bkit/core/prompts/bkit-ship-conflict-resolve.md` writes `.rebase-failed` without following leaf or ancestor symlinks outside the repository (either via a repo-contained, `O_NOFOLLOW` `bkit` command/flag reusing `resolveSentinelPath` and `writeSentinel` in `.bkit/core/engine/commands/workflow/branches.ts`, or a guard rejecting any symlinked leaf/ancestor and out-of-repo resolution before creating the sentinel without unguarded `touch` or `>`, aligning with `docs/security.md` § Trust boundaries / § Input validation), `.bkit/core/prompts` stays within its word ceiling, `.bkit/instructions.md` and all host mirrors are synced (`pnpm instructions:sync` and `pnpm tsx .bkit/core/engine/cli.ts upgrade`), and `ship-invariants.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `bkit-ship-conflict-resolve Step 11 refuses to follow a symlink at .rebase-failed outside the repository` fails on executing Step 11's bash block with `{STATUS}` inside a temp repo where `.rebase-failed` is a dangling symlink pointing outside the repo, because raw `touch "$(dirname "{STATUS}")/.rebase-failed"` follows the symlink and creates the external target file

<!-- bkit:task 10 end -->
<!-- bkit:group 3 end -->
