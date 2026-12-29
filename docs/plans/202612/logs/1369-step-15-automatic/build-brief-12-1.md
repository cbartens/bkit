# Brief: group 12 — Holistic Verification Doc & Capability Graph Sync

Plan: Step 15 Automatic Pre-Fix Replay and Independent Test-Proof Review (P-1) Implementation Plan

## Why and what

### Context

When a build reaches Step 15 with a planned `TEST FIRST` test that was rewritten or never recorded red in history, `bkit tests green` currently lists it under `unproven` and pauses the build for a manual owner `TEST EXCEPTION`, even when running the current test against the task's pre-fix commit proves it catches the intended defect.

This plan covers **Suggested Plan P-1** (`WS-1`, `WS-2`, `WS-3`, `WS-4`) from `docs/plans/202612/1333-manager-accept-test-design.md`: automatic Step 15 pre-fix replay (`bkit tests replay`), the shared detached-worktree runner in `tests-base.ts`, the cycle-free `test-identity.ts` leaf, Step 7 structured red-failure capture, engine-only `test-replay-receipt` and `test-proof` status rows with `MARK_ROWS` timing attribution, the dedicated single-pass `@bkit-build-test-proof` reviewer (41st shipped role across all five hosts), automatic `red-replayed` clearance across standalone, managed, and headless runs with zero `TEST EXCEPTION`, side-by-side proof tables in `build-summary.md`, and `outcome.build.testProof` / `[bkit-tests]` observability. It makes zero changes to Group 4 owner-only decision authority (`WS-5` / `P-2` is a separate follow-up plan).

**Workstream dependencies:** `P-1` has no prerequisite plans (`Requires: []`). Internally, `WS-1` and `WS-3` have no prerequisites, `WS-2` requires `WS-1`, and `WS-4` requires `WS-1`, `WS-2`, and `WS-3`. `P-2` (`WS-5`) depends on `P-1`.

**Related Issues:**

- #1333 — Let the manager accept test exceptions it can prove (open) — https://github.com/cbartens/bkit/issues/1333
- #1331 — Feature: Raise weekly issue throughput of managed runs (open) — https://github.com/cbartens/bkit/issues/1331
- #1300 — A manager's answer can only be recorded as headless or owner (closed) — https://github.com/cbartens/bkit/issues/1300
- #260 — Create and refine the bkit-manage prompt (open) — https://github.com/cbartens/bkit/issues/260
- #1341 — Feature: Reduce interruptions in managed runs across hosts (open) — https://github.com/cbartens/bkit/issues/1341
- #1347 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/1347
- #1211 — Unattended runs wait on open questions instead of failing (closed) — https://github.com/cbartens/bkit/issues/1211

---

### Narrative

When a build finishes with a planned test that was rewritten or could not be proved failing in history, the build automatically replays the current test against the task's isolated pre-fix code and asks an independent reviewer to verify the captured failure so genuinely proven tests clear without interrupting anyone. Unsafe or unprovable tests skip cleanly and stay `unproven` for the existing Step 15 pause (managed-run Path 1 `by: manager` closure for remaining history-only gaps ships separately in follow-up Plan `P-2` / `WS-5`).

### Success Criteria

1. At Step 15 of every build (managed, standalone, and headless), each `unproven` planned test is automatically replayed against the original task's isolated `groupStartSha` and candidate; when the mechanical floor passes and `@bkit-build-test-proof` confirms the replay failure exercised the task's `fails on` behaviour, the engine records `red-replayed` with a side-by-side evidence row without rewriting the original red row.
2. Unsafe or impossible replays (missing test file, `bkit:test:file` undeclared, no safe `groupStartSha`, shared local stack for non-unit tiers, or timeout/lock refusal) skip cleanly with no opt-out flag and leave the test `unproven`.
3. `red-replayed` rows invalidate automatically on post-replay edits to the proven test and `/bkit-ship` reads verified `red-replayed` rows without re-asking the owner.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| **WS-5 / Suggested Plan P-2 (conditional Group 2 `workflow:build.test-proof-equivalent` manager authority, attended `UNPROVEN` `--by=worker` guard, canonical `UNPROVEN` title validation, `by: manager` `verified: true`/`assumed: false`/`proofRef`, `[bkit-decisions]` refusal diagnostics)** | `Exempt` — explicitly split into Suggested Plan `P-2` (`WS-5`) by parent design `docs/plans/202612/1333-manager-accept-test-design.md` § Suggested Plans and owner decision Q190 A; `P-1` makes zero changes to Group 4 owner-only decision authority. Mirrored to `docs/deferrals.jsonl` (`1369-ws5-managed-run-history-equivalence-authority`). | Follow-up Plan `P-2` (`WS-5`, requires `P-1`) |
| **`/bkit-debug` test-exception plumbing** | `Exempt` — declared out of scope in `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope because `/bkit-debug` has no `TEST FIRST`, `UNPROVEN`, or `TEST EXCEPTION` pause; sharing the detached-worktree runner in `tests-base.ts` keeps replay reusable without speculative debug code. Mirrored to `docs/deferrals.jsonl` (`1369-debug-test-exception-replay-plumbing`). | Parent design `Out of Scope` / future `/bkit-debug` cycle |
| **Standalone opt-out config flags or AST-level test slicing** | `Exempt` — explicitly excluded by owner Q182 A constraint 2 and `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope; whole-file overlay failing closed on `red-not-loaded` stays stack-agnostic. Mirrored to `docs/deferrals.jsonl` (`1369-standalone-replay-opt-out-or-ast-test-slicing`). | Parent design `Out of Scope` |
| **Retiring plan-file `TEST EXCEPTION` lines or creating a separate `test-proofs.jsonl` ledger** | `Exempt` — owner-settled Q3 A and `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope keep proof rows in `status.jsonl` and retain owner-only `TEST EXCEPTION` lines for actual waivers. Mirrored to `docs/deferrals.jsonl` (`1369-retire-plan-test-exception-or-separate-proof-ledger`). | Parent design `Out of Scope` |
| **Other Group 4 owner-only ask points, owner wait attribution (#1331), and managed-run `active` marker liveness overhaul** | `Exempt` — declared out of scope in `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope and tracked elsewhere (#1331, `1300-manager-answers-honoured-only-in-bound-runs`). Mirrored to `docs/deferrals.jsonl` (`1369-other-group4-owner-only-and-active-marker-liveness`). | #1331 and existing `1300-*` decisions |

### Sensitive-file changes

**Sensitive-file changes:** None

## Where it fits

- Group 1: Shared Replay Primitives, Test Identity, Red-State Ledger & Replay Engine (WS-1 & WS-2) — done
  - TASK 1: Extract cycle-free `test-identity.ts` leaf (including pure red/green classifiers) and extend `plan-blocks.ts` test-tier parsing — done
  - TASK 2: Register engine-only proof status rows (`ENGINE_ROW_TYPES`, `owners`, `MARK_ROWS`), handle `load-high` spans in `time-split.ts`, capture Step 7 red failures, and fold `red-replayed` in `tests.ts` — gaps carried by TASK 11 — done
  - TASK 3: Extend `junit.ts`, `worktrees.ts`, and `tests-base.ts` with shared bounded-timeout detached-worktree runner — done
  - TASK 4: Create cycle-free `test-proof.ts` replay preparation, safe-skip classifier, takeover origin resolution, canonical fence reuse, and CLI doc sync (`bkit tests replay`) — done
  - TASK 5: Implement `bkit tests replay --apply` verdict verification, live-hash commitment, and fail-closed exit contract — gaps carried by TASK 12 — done
- Group 2: Group 1 Planned-Test Fixture Takeovers — done
  - TASK 11: Take over Task 2 planned test fixture in `tests.test.ts` to seed an unconsumed `DONE` `build-plan-tests` `step-done` row for group 1 — done
  - TASK 12: Take over Task 5 planned integration test fixture in `test-proof.integration.test.ts` to test `history-equivalent` staying `unproven` and `bkit decisions pending --fid --month` — done
- Group 3: Independent Reviewer Prompt, Step 15 Integration, Summary, Telemetry, Harvest & Mirrors (WS-3 & WS-4) — done
  - TASK 6: Create `@bkit-build-test-proof` reviewer prompt (41st role) and update catalog, pipeline docs, and 40-to-41 parity/install tests — done
  - TASK 7: Wire Step 15 automatic replay, single-pass `@bkit-build-test-proof` review, retry cap, `build-test-proof` step registration, and `status-holes.ts` / `untrusted-fence.test.ts` support — done
  - TASK 8: Render side-by-side `## Test Proofs` table in `summary.ts` — done
  - TASK 9: Add `outcome.build.testProof` telemetry, `load-high` `testsLock` attribution, validation, `bkit stats` reporting, and observability documentation — done
  - TASK 10: Update `bkit-harvest.mjs` for `outcome.build.testProof`, hand-register and sync `.bkit/instructions.md`, rebuild `dist/`, re-render all five host mirrors, refresh working-tree capability graph, and verify packed tarball — done
- Group 4: Holistic Lint Takeover for `analysis.test.ts` — done
  - TASK 13: Take over Task 9 planned test in `analysis.test.ts` to remove `?? ""` conditional on line 2193 (`vitest(no-conditional-in-test)`) — done
- Group 5: Challenge round 1 findings — done
  - TASK 14: Sibling `red-replayed` proof advances `newestBlob` in `lockBaselines`, silently clearing unproved or `OWNER_REQUIRED` `block === null` tests in the same file — done
  - TASK 15: `bkit tests replay --apply` silently accepts empty verdict bodies, unparsed headings, and omitted tests with `repairable: false` and zero diagnostics or retry — done
  - TASK 16: `steps finish --step=build-test-proof` exits `EXIT.NO` (`PENDING left`) when an exhausted reviewer retry leaves `PENDING` or when untrusted evidence in `build-unproven-evidence-{RUN}.md` contains `PENDING` or triple backticks — gaps carried by TASK 27 — done
  - TASK 17: `resolveOriginGroupStart` falls back to the takeover group's own `build-group-start` SHA instead of safe-skipping `no-safe-base` when the originating task lacks an active-run `build-tests-red` row — done
  - TASK 18: Unvalidated `test` paths in `test-proof.ts`, `test-identity.ts`, `tests.ts`, and `tests-base.ts` allow path traversal and symlink escape to read arbitrary out-of-repo files, exfiltrate file contents into committed `status.jsonl` and `build-unproven-evidence-{RUN}.md`, and pass out-of-repo paths to `bkit:test:file` — done
- Group 6: Group 5 Planned-Test Takeover for Task 16 — done
  - TASK 27: Take over Task 16 planned test in `test-proof.test.ts` to anchor the negative fence regex to `### replayFailureDetail\n` — done
- Group 7: Challenge round 1 findings — done
  - TASK 19: `bkit tests replay --apply` ignores top-level `Verdict: FAIL` and still commits `red-replayed` and `history-equivalent` proofs from a review aborted for unreadable or prompt-injected evidence — done
  - TASK 20: `bkit tests replay --apply` persists unscrubbed, unbounded reviewer `failingAssertion` and `rationale` text into committed `status.jsonl` and `build-summary.md`, allowing leaked credentials or local paths to enter public git history — done
  - TASK 21: `distinctShas` budget in `testsReplayVerb` counts skipped tests (`shared-stack`, `file-missing`) before `classifyReplaySkip`, falsely skipping eligible unit checkouts as `replay-budget-exceeded` — done
  - TASK 22: `proveAtParent` aborts the entire `preFixSha` batch on the first file timeout or lock refusal, and `testsReplayVerb` discards completed red replay results for sibling files in that batch — gaps carried by TASK 28 — done
  - TASK 23: `run-facts.ts` `ownerWaivers` checks `r.question === "UNPROVEN"`, which `bkit decisions apply --by=owner` never writes on `decision-answer` rows, so real owner waivers always count as `0` — done
- Group 8: Group 7 Planned-Test Takeover for Task 22 — done
  - TASK 28: Take over Task 22 planned test in `tests-base.test.ts` to assert `state: "failure"` on `JunitCase` instead of nonexistent `passed: false` — done
- Group 9: Challenge round 1 findings — done
  - TASK 24: `scripts/harvest/bkit-harvest.mjs` `renderReport` aggregates `testProof` over raw unfolded `ledgerRows` and mixes `outcome`, `run`, and `utility` rows, double-counting CI-dispatched build runs — done
  - TASK 25: `sealEvidencePacket` interpolates unsanitized `test`/`testName` above the untrusted fence and omits fence-marker and code-block breakout protection inside the untrusted payload, enabling prompt-injection and metadata spoofing against `@bkit-build-test-proof` — done
  - TASK 26: Duplicate or conflicting per-test verdict blocks in `build-test-proof-{RUN}.md` allow `REPLAY_PROVEN` to override `OWNER_REQUIRED` in `bkit tests replay --apply` — done
- Group 10: Challenge round 2 findings — done
  - TASK 29: `parseVerdictArtifact` slices task chunks to the next valid `headingRe` match instead of the next heading, letting an incomplete block steal `Proof: REPLAY_PROVEN` from a following unparsed `###` heading and commit an unauthorized `red-replayed` proof — done
  - TASK 30: `sealEvidencePacket` rewrites `testName` and `test` via `sanitizeTableCell` (`|` to `\|`, backticks to `'`, `scrubSecrets`) in section headings while `runApplyMode` keys receipts on raw `rec.testName`, causing valid verdicts for tests with `|`, backticks, or secret-shaped tokens in their names to fail permanently as `missing-receipt` and `omitted active receipt` — done
  - TASK 31: `runApplyMode` checks every active-run `test-replay-receipt` without excluding receipts already settled by a live `test-proof` row, falsely flagging previously cleared `red-replayed` tests as `omitted active receipt` on resumed or second Step 15 passes — done
  - TASK 32: `resolveContainedPath` accepts existing directories inside the repository, causing unhandled `EISDIR` crashes across `testsReplayVerb`, `runApplyMode`, `tests green`, `tests red`, and `proveAtParent` when a planned test path names a directory — done
  - TASK 33: `buildBlock` and `runApplyMode` corrupt `outcome.build.testProof.verdictOwnerRequired` on reviewer retries (keeping stale `ownerRequired` after a clean retry or wiping it to `0` after a malformed retry) and double-count superseded `test-proof` rows keyed by `proofId` — done
- Group 11: Challenge round 2 findings — done
  - TASK 34: `parseVerdictArtifact` and `runApplyMode` still commit `red-replayed` proofs when `build-test-proof-{RUN}.md` carries duplicate `Verdict:` headers, duplicate `- **Proof:**` lines, or a valid block paired with a malformed duplicate block for the same test — done
  - TASK 35: `scrubSingleLine` in `sealEvidencePacket` runs `sanitizeFenceToken` before collapsing newlines to spaces, allowing newline-split fence markers in failure messages or test names to synthesize literal `===== END UNTRUSTED =====` and `===== BEGIN UNTRUSTED =====` tokens inside and above the untrusted fence — done
- Group 12: Holistic Verification Doc & Capability Graph Sync — this group
  - TASK 36: Refresh `docs/capabilities.md` and `DETAILS.md` capability graph after Group 11 edits — open
  - TASK 37: Document `test-proof-apply` `malformed` boolean field and always-emitted semantics in schema docs and mirror — open

### Skills to read

None.

## The work

<!-- bkit:task 36 start -->

- [ ] **TASK 36:** Refresh `docs/capabilities.md` and `DETAILS.md` capability graph after Group 11 edits
  - **UPDATE:** `docs/capabilities.md`: run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm prettier --write docs/capabilities.md DETAILS.md` so `pnpm bkit:graph:check` passes at HEAD
  - **UPDATE:** `DETAILS.md`: refreshed alongside `docs/capabilities.md` by `bkit-graphify.sh register`
  - **DEPENDS ON:** 10, 35
  - **DONE WHEN:** `pnpm bkit:graph:check` exits 0 at HEAD and `bkit ci prose --glob=docs/capabilities.md --glob=DETAILS.md` exits 0 with 0 errors
  - **TEST FIRST:** n/a (generated capability graph documentation verified by `pnpm bkit:graph:check`)

<!-- bkit:task 36 end -->

<!-- bkit:task 37 start -->

- [ ] **TASK 37:** Document `test-proof-apply` `malformed` boolean field and always-emitted semantics in schema docs and mirror
  - **UPDATE:** `docs/data-schema.md`: update `test-proof-apply` row description (line 58) to reflect Task 33's always-emitted review counters and `malformed` boolean field
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: update `test-proof-apply` row description (line 508) to match `docs/data-schema.md` and re-render `.bkit/jsonl.md` via `node dist/cli.js upgrade`
  - **DEPENDS ON:** 9, 33
  - **DONE WHEN:** `docs/data-schema.md`, `.bkit/core/.bkit/jsonl.md`, and `.bkit/jsonl.md` document `test-proof-apply` with its `malformed` boolean field and always-emitted semantics, `node dist/cli.js check` exits 0 (`0 write(s)`), `pnpm bkit:text:ceiling check` exits 0, and `pnpm bkit:lint:prose` exits 0
  - **TEST FIRST:** n/a (schema documentation verified by `node dist/cli.js check` and `pnpm bkit:lint:prose`)

<!-- bkit:task 37 end -->

### Earlier tasks this group depends on

- TASK 9 (group 3, done): Add `outcome.build.testProof` telemetry, `load-high` `testsLock` attribution, validation, `bkit stats` reporting, and observability documentation — `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`, `.bkit/core/engine/commands/analysis.ts`, `docs/observability.md`, `docs/data-schema.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/engine/commands/workflow/run-facts.test.ts`, `.bkit/core/engine/ledgers/telemetry.test.ts`, `.bkit/core/engine/commands/analysis.test.ts`
- TASK 10 (group 3, done): Update `bkit-harvest.mjs` for `outcome.build.testProof`, hand-register and sync `.bkit/instructions.md`, rebuild `dist/`, re-render all five host mirrors, refresh working-tree capability graph, and verify packed tarball — `scripts/harvest/bkit-harvest.mjs`, `scripts/harvest/bkit-harvest.test.mjs`, `.bkit/instructions.md`, `docs/capabilities.md`, `DETAILS.md`
- TASK 33 (group 10, done): `buildBlock` and `runApplyMode` corrupt `outcome.build.testProof.verdictOwnerRequired` on reviewer retries (keeping stale `ownerRequired` after a clean retry or wiping it to `0` after a malformed retry) and double-count superseded `test-proof` rows keyed by `proofId`
- TASK 35 (group 11, done): `scrubSingleLine` in `sealEvidencePacket` runs `sanitizeFenceToken` before collapsing newlines to spaces, allowing newline-split fence markers in failure messages or test names to synthesize literal `===== END UNTRUSTED =====` and `===== BEGIN UNTRUSTED =====` tokens inside and above the untrusted fence
