Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL` — The Step 2.2 rebase conflict is localised to one adjacent-import hunk in `.bkit/core/engine/install/modules/index.integration.test.ts` with a concrete mechanical resolution, verified clean recovery for `leftovers.patch`, and identified post-rebase test interaction.

## CI Run

NOT CHECKED: Local Step 2.2 (`bkit worktrees setup` → `bkit branches rebase`) conflict during build resume; no remote CI run is involved.

## Prior Attempts Reviewed

None (first diagnosis attempt for Manager Unstick Episode 1 on Step 2.2 rebase refusal; prior Group 1 execution progress and Task 3 blockers recorded in `docs/plans/202612/logs/1236-build-verify-narrower/build-plan-tasks-1-log.md` are audited under `Root Cause`).

## Prior Knowledge

- `467-branch-sync-union-abort-fetch-fatal`: Branch sync merges append-only ledger conflicts by union and aborts on conflicts outside `docs/` — applied as confirming `bkit branches rebase`'s refusal on `.bkit/core/engine/install/modules/index.integration.test.ts` is intended policy, not an engine bug.
- `467-refused-rebase-aborted-in-command`: `bkit branches rebase` aborts a refused rebase itself before writing its log and sentinel — applied as explaining why `feat/1236-build-verify-narrower` is cleanly restored at `e19cf11c7` with no rebase in progress.
- `de-17-bar-169-tiered-rebase-conflict-auto-recovery`: Code and test conflicts route to the Failure Path rather than auto-resolution — applied as confirming the Step 2.2 refusal path.
- `kn-15-sentinel-file-cleanup-must-bracket-the-write-stale-sentine`: Stale `.rebase-failed` sentinels cause false Failure Path on subsequent resumes — applied as checking `docs/plans/202612/logs/1236-build-verify-narrower/.rebase-failed` (confirmed present, 0 bytes) and requiring cleanup after manual rebase resolution.
- Scar tissue (`git log --grep="Revert"` on `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/render/hosts.test.ts`, and `.bkit/core/engine/commands/workflow/`): only unrelated commit `ca85faeab` (`fix(worktrees): link bkit's own .bkit/.env into every worktree`); no prior reverted rebase-conflict resolutions.

## Related Issues

- #1236 — Build verify: narrower re-checks and post-challenge holistic checks (open) — https://github.com/cbartens/bkit/issues/1236
- #1234 — Owner-answer host prompt / shell-permission parity commits (`b5a6d778a`, `3ff2092bc` on `dev`, source of the `../shell-permissions` import expansion in `index.integration.test.ts`)
- #721 — Model catalog bump (`b8f2a14d1` on `dev`, upgrading Claude agents from `claude-opus-5-5` to `claude-opus-5-6`)
- #1300 — Manager answer recording (`16f72336d` on `dev`, updating `.bkit/core/workflows/bkit-build.md` and `bkit-build.none.txt` snapshot)

## Failures

1. **Step 2.2 rebase refusal (`bkit worktrees setup` → `bkit branches rebase`):** Replaying `53108d0bf` (`chore(1236-build-verify-narrower): plan-tests group 1 attempt 1`) onto local `dev` (`ae6295328e940884fb0cffe3a0e4f59657a289e5`) hit `CONFLICT (content): Merge conflict in .bkit/core/engine/install/modules/index.integration.test.ts`. `bkit branches rebase` refused automatic resolution (`NOT_RESOLVABLE` at `.bkit/core/engine/commands/workflow/branches.ts:542-543`), ran `git rebase --abort` restoring `feat/1236-build-verify-narrower` to `e19cf11c7b70ed5f8d47dde071b91d0b04746437`, and wrote `.rebase-failed`.
2. **Set-aside Group 1 work (`leftovers.patch`):** Before attempting the rebase, `bkit worktrees setup` committed the dirty build record (`build-plan-tasks-1-log.md`, `build-tests-red-1-2.md`, `status.jsonl`) as `e19cf11c7` and moved 5 uncommitted in-progress Group 1 files into `/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1236-build-verify-narrower/set-aside/2026-12-27T00-58-16-994Z/leftovers.patch` so the rebase started cleanly. Those edits are currently absent from the working tree and must be restored after rebase.
3. **Silent post-rebase semantic regression (surfaced by branch-vs-dev diff):** Git auto-merges `.bkit/core/engine/render/hosts.test.ts`, but `dev` commit `b8f2a14d1` bumped `.bkit/core/prompts/bkit-build-plan-verify.md` from `model: claude-opus-5-5` to `model: claude-opus-5-6`, which breaks the branch's locked planned test at `hosts.test.ts:92` (`expect(source).toContain("model: claude-opus-5-5")`).

## Root Cause

### 1. Proximate Cause — Single Adjacent-Import Conflict in `index.integration.test.ts`

- **Divergence:** `feat/1236-build-verify-narrower` (`HEAD` `e19cf11c7`, 11 commits ahead of merge-base `c864a31583b3e365e734776e70f0dc653efc59ff`) and local `dev` (`ae6295328`, 137 commits ahead of `c864a3158`) overlap on exactly 3 files:
  1. `.bkit/core/engine/install/modules/index.integration.test.ts` — **1 conflict hunk** (lines 31–41 in simulated `git merge-tree --write-tree --messages dev HEAD`).
  2. `.bkit/core/engine/render/hosts.test.ts` — **clean auto-merge** (`dev` edited lines 31, 53, 75, 1327 for `gpt-6.3-astra` / `gpt-6.2-sol` / Claude 5.6; branch inserted `disabledCandidateVerifiers` and its tests at lines 24–142).
  3. `.bkit/friction.jsonl` — **clean auto-merge** (append-only ledger; both sides appended disjoint rows, and `bkit branches rebase` also supports `union` resolution on `*.jsonl` ledgers).
- **Exact conflict at `index.integration.test.ts:31`:**
  - Merge-base (`c864a3158`) had single-line `import { buildCodexRules } from "../shell-permissions";`.
  - `dev` (`b5a6d778a`, `3ff2092bc`) expanded line 31 to a 6-line import (`buildCodexRules`, `buildGrokAskRows`, `evaluateCodexShellVerdict`, `verifyShellPermissionParity`).
  - Branch commit `53108d0bf` kept line 31 unchanged and inserted `import * as candidateContext from "../../commands/workflow/context";` immediately below it at line 32.
  - Subsequent commit `e826c0174` only edited lines 179–191 inside the new `describe("installed disabled candidate lifecycle")` block and does not conflict.
- **Policy refusal:** `.bkit/core/engine/commands/workflow/branches.ts:542-543` (`NOT_RESOLVABLE`) intentionally refuses auto-resolution for test/source files and aborts the rebase cleanly.

### 2. Contributing Factors & Complete Audit of `leftovers.patch`

Path: `/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1236-build-verify-narrower/set-aside/2026-12-27T00-58-16-994Z/leftovers.patch` (42,764 bytes, 1,114 lines, base `e826c0174ac0a491b93c94bfa6335add853c9d65`; `git apply --check` exits 0 against `HEAD` `e19cf11c7`).

<!-- prettier-ignore -->
| File in `leftovers.patch` | Change summary | Overlap with `c864a3158..dev` | Group 1 status (from `build-plan-tasks-1-log.md`) |
| --- | --- | --- | --- |
| `.bkit/core/engine/commands/workflow/context.ts` | +840/-1 lines: adds Tasks 1 & 3 candidate selection, coverage parsing, completion checks, and durable pending-full-review handover (`selectCandidateReview`, `readCandidateCoverage`, `candidateCompletionProblem`, `persistCandidateFullReview`, `pendingCandidateFullReviews`, `candidateFullCompletionProblem`, `clearCandidateFullReview`) | **None** (0 diff vs `dev`) | Task 1 `DONE` (6 integration cases passed); Task 3 awaiting re-verification |
| `.bkit/core/engine/commands/workflow/steps.ts` | +126 lines: adds Task 2 `validateCandidateCoverage` and wires Task 2/3 candidate-completion refusal + pending-full-review gate/clearing into `finish()` | **None** (0 diff vs `dev`) | Task 2 `DONE` (11 integration cases passed); Task 3 awaiting re-verification |
| `.bkit/core/engine/commands/workflow/tasks.ts` | +4 lines: imports `candidateCompletionProblem` and rejects candidate reports in `preparePlanTick` | **None** (0 diff vs `dev`) | Task 2 `DONE` |
| `.bkit/core/engine/commands/workflow/status.ts` | +21/-4 lines: makes `status resume` `run` `async`, dynamically imports `(await import("./context.js")).pendingCandidateFullReviews(root, file)`, and prioritizes pending full review recovery | **None** (0 diff vs `dev`) | Task 3 `BLOCKED` earlier on circular ESM import TDZ at `fids.ts:878` (`Cannot access 'WORKFLOW_FLAG' before initialization`); dynamic import fix is already in this patch, awaiting verification |
| `.bkit/core/engine/render/hosts.test.ts` | +4/-3 lines: imports `parseModelLookupForColumn` and updates `disabledCandidateVerifiers()` helper (outside locked `it(...)` blocks) to use the `"Anthropic"` column for `claude` and `parseModelLookup` (`Cursor`) for `cursor` | **Disjoint** (`dev` changed lines 31, 53, 75, 1327) | Preparatory helper fix for Task 4 (preserving locked test `block` hashes) |

- **Remaining Task 3 blocker recorded in `build-plan-tasks-1-log.md` (pre-existing, unrelated to rebase):** `review.integration.test.ts:653` (`only applicable completed full report clears pending expansion`) asserts `expect(resumed.json?.step).not.toBe("build-plan-verify")` after `build-plan-verify` finishes without recording a passing `build-group-gate` (Step 8), whereas `step-table.ts:87-89` / `resumePoint` keeps Step 8 until that gate passes.
- **Tasks 4 & 5 not yet in `leftovers.patch`:** No edits yet to `.bkit/core/prompts/bkit-build-plan-verify.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/.bkit/{prompts,workflows}.md`, `docs/*`, or `dist/*`.

### 3. Design Fragility Surfaced on the Rebase Path

- `.bkit/core/engine/render/hosts.test.ts:92` hardcodes `expect(source).toContain("model: claude-opus-5-5")` even though `disabledCandidateVerifiers()` already reads `prompts.md` catalog pins. Because `dev` (`b8f2a14d1`) upgraded `bkit-build-plan-verify.md` to `model: claude-opus-5-6`, Git auto-merges `hosts.test.ts` cleanly while introducing a guaranteed test failure on Group 1 resume.

## Rot Signals

`tests` — `.bkit/core/engine/render/hosts.test.ts:92` hardcodes literal `model: claude-opus-5-5` instead of deriving the Claude pin from `.bkit/core/.bkit/prompts.md`, causing a silent post-rebase failure against `dev` commit `b8f2a14d1` (`claude-opus-5-6`) despite a clean Git auto-merge.

## Recommended Remediation

Note on protected test files: `.bkit/core/engine/install/modules/index.integration.test.ts` and `.bkit/core/engine/render/hosts.test.ts` are owner-approved protected test edits in `docs/plans/202612/1236-build-verify-narrower-plan.md` § Sensitive-file changes (Q54 A). Resolving the rebase import conflict and restoring `leftovers.patch` edits only imports/helpers outside locked `it(...)` blocks and preserves all 23 planned-test `block` hashes enforced by `.bkit/core/engine/commands/workflow/tests.ts:953-1028`.

1. **Rebase `feat/1236-build-verify-narrower` (`e19cf11c7`) onto local `dev` (`ae6295328`):**
   - Run `git rebase dev` in `/Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower`.
   - When commit `53108d0bf` (`plan-tests group 1 attempt 1`) pauses on `.bkit/core/engine/install/modules/index.integration.test.ts` line 31, resolve the single conflict hunk by keeping BOTH imports:
     ```ts
     import {
       buildCodexRules,
       buildGrokAskRows,
       evaluateCodexShellVerdict,
       verifyShellPermissionParity,
     } from "../shell-permissions";
     import * as candidateContext from "../../commands/workflow/context";
     ```
   - Stage `.bkit/core/engine/install/modules/index.integration.test.ts` and run `git rebase --continue`. Verify commits `e826c0174` and `e19cf11c7` replay cleanly with `.bkit/core/engine/render/hosts.test.ts` and `.bkit/friction.jsonl` auto-merged.
2. **Clear stale `.rebase-failed` sentinel (`kn-15`):**
   - Remove `docs/plans/202612/logs/1236-build-verify-narrower/.rebase-failed` once the rebase completes (so a subsequent `/bkit-build` resume does not falsely re-enter Failure Path).
3. **Restore in-progress Group 1 edits from `leftovers.patch` (do NOT drop silently):**
   - Verify clean applicability against the rebased `HEAD` with `git apply --check "/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1236-build-verify-narrower/set-aside/2026-12-27T00-58-16-994Z/leftovers.patch"` (if `hosts.test.ts` has a line-offset shift from `dev`'s lines 31–75 edits, use `git apply --3way` or apply the 4 zero-diff workflow files and port the 5-line `disabledCandidateVerifiers()` `parseModelLookupForColumn` edit cleanly).
   - Leave the restored edits in the working tree (or hand them directly to resumed Group 1 `build-plan-tasks`), preserving Task 1–2 completed code and Task 3's dynamic-import fix in `status.ts`.
4. **Do NOT mutate locked `it(...)` test blocks during rebase unstick:**
   - Leave `.bkit/core/engine/render/hosts.test.ts:92` (`claude-opus-5-5` vs `claude-opus-5-6`) and `.bkit/core/engine/commands/workflow/review.integration.test.ts:653` (`build-group-gate` resume expectation) untouched during rebase unstick so all 23 recorded `block` hashes in `status.jsonl` remain valid; address both through the resumed Group 1 planned-test takeover / `bkit tests red` workflow.

## Out-of-Scope Recommendations

- `.bkit/core/engine/render/hosts.test.ts:92` — During resumed Group 1 (Task 4 / planned-test takeover), replace the hardcoded `expect(source).toContain("model: claude-opus-5-5")` with the catalog-derived pin (`expect(source).toContain(\`model: ${verifierModelPin(claude.get("bkit-build-plan-verify"), "claude")}\`)`) or `claude-opus-5-6` per `dev` commit `b8f2a14d1`; never downgrade `.bkit/core/prompts/bkit-build-plan-verify.md`.
- `.bkit/core/engine/commands/workflow/review.integration.test.ts:653` — During resumed Group 1 (Task 3 / planned-test takeover), align `only applicable completed full report clears pending expansion` with Step 8's `build-group-gate` requirement recorded in `build-plan-tasks-1-log.md`.
- `.bkit/core/workflows/bkit-build.md` & `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` — Task 4 should author its edits against the post-rebase `dev` versions incorporating `#1300` (`16f72336d`: `--by=worker`, `PAUSE_HANDOVER_SHOW`).

## Blast Radius

- **Planned-test lock enforcement (`.bkit/core/engine/commands/workflow/tests.ts:953-1028`):** **Compatible.** Every one of the 23 planned tests in `status.jsonl` (`build-tests-red` attempt 2) carries a per-test `block` hash. Resolving `index.integration.test.ts:31` and restoring `leftovers.patch`'s `hosts.test.ts` helper edit occur outside all `it(...)` blocks and preserve every recorded `block` hash.
- **Model catalog bump on `dev` (`b8f2a14d1`, `.bkit/core/prompts/bkit-build-plan-verify.md` & `.bkit/core/.bkit/prompts.md`):** **Handled (deferred to Group 1 takeover).** Rebasing brings in `model: claude-opus-5-6`; `hosts.test.ts:92` will fail until updated in Group 1's planned-test takeover path. No production code is broken.
- **Workflow / snapshot updates on `dev` (`16f72336d`, `.bkit/core/workflows/bkit-build.md`):** **Compatible.** Task 4 has not edited `bkit-build.md` yet, so rebasing avoids future drift and lets Task 4 build directly on `--by=worker` and `PAUSE_HANDOVER_SHOW`.
- **Workflow engine files in `leftovers.patch` (`context.ts`, `status.ts`, `steps.ts`, `tasks.ts`):** **Compatible.** Zero diff between `c864a3158` and `dev` (`ae6295328`).
- **Append-only ledger (`.bkit/friction.jsonl`):** **Compatible.** Clean auto-merge preserves both `dev` and branch rows.

## Suggested Tests

- No new test is needed for the mechanical rebase conflict itself.
- After rebase + `leftovers.patch` restoration, re-run the existing Group 1 targeted tests (`review.integration.test.ts`, `index.integration.test.ts`, `hosts.test.ts`) to confirm (a) `index.integration.test.ts` compiles with both `../shell-permissions` and `candidateContext` imports, (b) `status.ts` dynamic import resolves the `fids.ts:878` `WORKFLOW_FLAG` TDZ crash, and (c) only the two expected Group 1 test-contract items (`hosts.test.ts:92` Opus 5.6 pin and `review.integration.test.ts:653` Step 8 gate) remain for Group 1 execution.

## Verification Commands

Run from `/Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower` after remediation:

```bash
cd "/Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower" && git merge-base --is-ancestor dev HEAD && git status --short --branch
```

```bash
cd "/Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower" && test ! -e docs/plans/202612/logs/1236-build-verify-narrower/.rebase-failed
```

```bash
cd "/Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower" && git diff --stat -- .bkit/core/engine/commands/workflow/context.ts .bkit/core/engine/commands/workflow/status.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/tasks.ts .bkit/core/engine/render/hosts.test.ts
```

```bash
cd "/Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower" && pnpm bkit:test:file .bkit/core/engine/commands/workflow/review.integration.test.ts
```

```bash
cd "/Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower" && pnpm bkit:test:file .bkit/core/engine/install/modules/index.integration.test.ts .bkit/core/engine/render/hosts.test.ts
```

## Hypotheses

### Hypothesis 1: Step 2.2 failed because `bkit branches rebase` intentionally refused a non-ledger content conflict in `.bkit/core/engine/install/modules/index.integration.test.ts`

#### Reason

`build-error.md`, `build-stderr.md`, and `rebase-resolve-log.md` report `CONFLICT (content): Merge conflict in .bkit/core/engine/install/modules/index.integration.test.ts` while replaying `53108d0bf` (`plan-tests group 1 attempt 1`) onto local `dev` (`ae6295328`), followed by `[bkit-rebase] REFUSE` and `git rebase --abort`. Under decisions `467-branch-sync-union-abort-fetch-fatal` and `467-refused-rebase-aborted-in-command`, code/test conflicts are never auto-resolved.

#### Act

Inspected `git merge-base dev HEAD` (`c864a31583b3e365e734776e70f0dc653efc59ff`), `comm -12` of changed files on both sides, `git show 53108d0bf -- .bkit/core/engine/install/modules/index.integration.test.ts`, `git diff c864a31583..dev -- .bkit/core/engine/install/modules/index.integration.test.ts`, `git merge-tree --write-tree --messages dev HEAD`, and `.bkit/core/engine/commands/workflow/branches.ts:542-543`.

#### Observe

```text
Auto-merging .bkit/core/engine/install/modules/index.integration.test.ts
CONFLICT (content): Merge conflict in .bkit/core/engine/install/modules/index.integration.test.ts
Auto-merging .bkit/core/engine/render/hosts.test.ts
Auto-merging .bkit/friction.jsonl
```

Exact conflict hunk from `git merge-tree` (`cc37ad8076:.bkit/core/engine/install/modules/index.integration.test.ts`, lines 31–41, the sole conflict hunk in the file):

```ts
<<<<<<< dev
import {
  buildCodexRules,
  buildGrokAskRows,
  evaluateCodexShellVerdict,
  verifyShellPermissionParity,
} from "../shell-permissions";
=======
import { buildCodexRules } from "../shell-permissions";
import * as candidateContext from "../../commands/workflow/context";
>>>>>>> HEAD
```

#### Result

CONFIRMED — Single adjacent-import conflict at line 31 of `.bkit/core/engine/install/modules/index.integration.test.ts` between `dev` (`#1234`, `b5a6d778a`/`3ff2092bc`) expanding the `../shell-permissions` import and `53108d0bf` inserting `import * as candidateContext from "../../commands/workflow/context";` on the adjacent line. `bkit branches rebase` refused and aborted as designed.

### Hypothesis 2: Other overlapping files (`hosts.test.ts`, `.bkit/friction.jsonl`) or `leftovers.patch` files also have hidden textual merge conflicts with `dev`

#### Reason

`comm -12` showed 3 overlapping files between `c864a3158..HEAD` and `c864a3158..dev` (`.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/render/hosts.test.ts`, `.bkit/friction.jsonl`), and `leftovers.patch` holds 5 uncommitted Group 1 edits (`context.ts`, `status.ts`, `steps.ts`, `tasks.ts`, `hosts.test.ts`) that must be restored after rebase.

#### Act

Ran `git merge-tree --write-tree --messages dev HEAD`, `git diff --stat HEAD..dev -- .bkit/core/engine/commands/workflow/{context,status,steps,tasks}.ts`, `git diff c864a3158..dev -- .bkit/core/engine/render/hosts.test.ts`, `git show e826c0174 -- .bkit/core/engine/install/modules/index.integration.test.ts .bkit/core/engine/render/hosts.test.ts`, and `git apply --check .../leftovers.patch`.

#### Observe

- `git merge-tree` reported clean `Auto-merging` for `.bkit/core/engine/render/hosts.test.ts` and `.bkit/friction.jsonl`, with no other conflicts.
- `git diff --stat HEAD..dev -- .bkit/core/engine/commands/workflow/{context,status,steps,tasks}.ts` returned empty (0 changes on `dev` to all four workflow command files in `leftovers.patch`).
- `git diff c864a3158..dev -- .bkit/core/engine/render/hosts.test.ts` touched lines 31, 53, 75, and 1327 (`gpt-6-astra` -> `gpt-6.3-astra`, `gpt-6.1-sol` -> `gpt-6.2-sol`, Claude 5.6 entries), disjoint from `leftovers.patch`'s hunks in `disabledCandidateVerifiers()` and imports.
- `git apply --check` on `leftovers.patch` against `HEAD` (`e19cf11c7`) exited 0.

#### Result

REFUTED — No additional textual merge conflicts exist in `hosts.test.ts`, `.bkit/friction.jsonl`, `e826c0174`, or the four workflow command files in `leftovers.patch`.

### Hypothesis 3: Rebasing onto `dev` (`ae6295328`) introduces a silent post-rebase semantic breakage in `.bkit/core/engine/render/hosts.test.ts` despite Git auto-merging the file

#### Reason

`git log c864a3158..dev` includes `b8f2a14d1` (`feat(models): run Claude agents and the manager on Opus 5.6 and Sonnet 5.6`), which changed `.bkit/core/prompts/bkit-build-plan-verify.md`, while the branch's new test in `hosts.test.ts` checks `bkit-build-plan-verify.md` frontmatter.

#### Act

Inspected `git show dev:.bkit/core/prompts/bkit-build-plan-verify.md | head -n 20`, `git show dev:.bkit/core/.bkit/prompts.md | command grep -n "bkit-build-plan-verify"`, `git diff c864a3158..HEAD -- .bkit/core/engine/render/hosts.test.ts`, and `.bkit/core/engine/commands/workflow/tests.ts:638,953-1028`.

#### Observe

`dev:.bkit/core/prompts/bkit-build-plan-verify.md` line 5:

```yaml
model: claude-opus-5-6
```

`HEAD:.bkit/core/engine/render/hosts.test.ts` line 92 (inside locked planned test `production full contract remains in every rendered verifier`, block hash `a52cdcc0a89be508271082f5572112f6c3a18fb2`):

```ts
    expect(source).toContain("model: claude-opus-5-5");
```

#### Result

CONFIRMED — Git auto-merges `hosts.test.ts` cleanly, but after rebasing onto `dev` (`b8f2a14d1`), `hosts.test.ts:92` will fail against `dev`'s `model: claude-opus-5-6`. Because `tests.ts:953-1028` enforces per-test `block` hashes, resolving the rebase import conflict and re-applying `leftovers.patch` (outside `it(...)` blocks) keeps all 23 planned-test locks valid, whereas updating `hosts.test.ts:92` must follow the normal Group 1 planned-test takeover flow rather than downgrading `bkit-build-plan-verify.md`.

### Hypothesis 4: A stale `.rebase-failed` sentinel currently remains on disk and could trigger a false Failure Path if not cleared after manual rebase resolution

#### Reason

Prior knowledge `kn-15-sentinel-file-cleanup-must-bracket-the-write-stale-sentine` warns that an unremoved `.rebase-failed` sentinel causes subsequent `/bkit-build` resume runs to route immediately to Failure Path even after the rebase is manually fixed.

#### Act

Ran `ls -la docs/plans/202612/logs/1236-build-verify-narrower/`.

#### Observe

```text
-rw-r--r--@  1 christian  staff        0 Dec 27 10:58 .rebase-failed
```

#### Result

CONFIRMED — `.rebase-failed` is present (0 bytes, written at `2026-12-27T00:58Z`). After manually resolving the rebase, remove `.rebase-failed` (or verify `bkit worktrees setup` clears it on resume).
