Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

The plan is `docs/plans/202612/1046-measure-idle-time-plan.md`. The reviewed head is `eb1031483e738842c4de4754cfd3d02069077675` on `feat/1046-measure-idle-time`, against `dev`. The supplied `tmp/1046-branch.diff` matches `git diff dev...HEAD` byte for byte. The plan's Edge Cases and Task 7 settle the unreadable-host rule: exclude that host's times, retain other hosts' times, and require two remaining timestamps. Any Cursor chat makes idle unmeasured.

<!-- prettier-ignore -->
| Item | State | Intended deliverable and declaration |
| --- | --- | --- |
| D1 | Delivered | Acceptance Scenario lines 24-25, 31-32 and 54-57; Task 1 line 255. `run-facts.ts:893` exports `chatTimestamps`, merges the four measured hosts and filters the run window. `time-split.ts:53` retains the five-minute rule. Enabled Claude, Codex, Antigravity and OpenCode cases in `run-facts.test.ts` exercise those paths. `rg` and independent `git grep` find no `claudeChatTimestamps` in engine, dist or scripts; the known `chatTimestamps` control succeeds. |
| D2 | Delivered | Acceptance Scenario lines 26, 33 and 55-60; Tasks 1, 6 and 7. `run-facts.ts:901` returns `null` for a Cursor host or closing chat; `:974` excludes unreadable hosts; `:984` requires two remaining timestamps. Enabled tests cover empty readers, one timestamp, Cursor-only and mixed-host Cursor, an unreadable member and an unreadable Codex listing. The empty-host warning remains the explicit LOW deferral below. |
| D3 | Delivered | Task 2 line 271. `workflows.ts:581` and `:2011` call the shared function; `:599` and `:2061` feed its stamps into the outcome split. `workflows.test.ts:2772`, `closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise`, checks numeric Codex idle, row validity and a successful empty-reader close with `null`. |
| D4 | Delivered | Acceptance Scenario lines 27, 35 and 61; Task 3 line 286. `analysis.ts:960` counts by first main-model host or `unknown`; `stats.ts:136` renders per-host and overall counts. `analysis.test.ts:1396` checks six runs including unmeasured Cursor and unknown host; `stats.test.ts:489` checks overall and per-host text. |
| D5 | Delivered | Acceptance Scenario line 28; Tasks 4 and 6 lines 299 and 323. `.bkit/core/.bkit/jsonl.md:141` and `.bkit/core/.bkit/workflows.md:118`, plus their installed mirrors at those lines, name the measured hosts, member scope, unreadable-host exclusion, two-timestamp threshold and Cursor limitation. The changed source and mirror hunks agree with Task 7 and the implementation. |
| D6 | Delivered | Task 5 line 314. `run-facts.ts:940` links the closing fingerprint; `:956` reads `countedMembers`; `:1082` selects named members or root plus descendants. The enabled OpenCode test `chatTimestamps leaves out the times of an unnamed root and sibling worker chats` asserts included child times and excluded root/sibling times. |
| D7 | Delivered | Task 7 line 338. `shared/chats.ts:196` records member read failures. Its listing records at `:1072` and predicate `unreadCodexRollout` at `:209` detect known-member or in-window Codex failures. `run-facts.ts:957` adds counted descendant fingerprints, and `:974` excludes all that host's stamps on failure. `docs/observability.md:154` documents the warning. Enabled regressions at `run-facts.test.ts:4744`, `:4766`, `:4785` and `:5275` cover the new window distinction, known descendants, listing failures and unreadable members. |

Source abbreviations: `run-facts`, `workflows` and `time-split` are under `.bkit/core/engine/commands/workflow/`; `analysis` and `stats` under `.bkit/core/engine/commands/`; `shared/chats.ts` under `.bkit/core/engine/`.

The caller supplied two fresh red/green proofs using the real rollout fixture. The unrelated unreadable file modified at minute 45 previously returned `null` instead of the three named-run timestamps. The initial window-only correction then returned five timestamps instead of `null` for an unreadable archived copy of a known descendant. Both cases pass at this head. The enabled window test also checks a file modified before the run, an explicitly named unreadable file outside either boundary, and an unknown file modified exactly at close.

The remaining membership limit is explicit: an unreadable rollout header cannot reveal its parent. A known fingerprint remains in scope regardless of modification time; an unknown unreadable file modified inside the inclusive run window conservatively excludes the host. An unknown file outside that window cannot be connected to the run from its unreadable header alone. This retains the conservative in-window behavior recorded in `build-plan-verify-holistic-1-5.md:32` while fixing the clearly unrelated out-of-window case.

Caller-supplied execution results: `run-facts.test.ts` plus `shared/chats.test.ts` passed 182/182; `workflows`, `steps`, `compaction-advice`, `compaction-parity`, `analysis` and `stats` passed 695/695, exit 0. That is 877 Vitest tests; harvest separately passed 87/87. Build, lint, test typecheck and Prettier passed. The built CLI installed into a fresh Codex scratch consumer and `check` reported zero pending writes and zero blockers. These are supplied results, not fresh executions by this sweep. `build-summary.md` records the completed local gate; `build-plan-verify-holistic-1-5.md` records earlier shared-reader caller checks. No long suite or dogfood build was repeated by this sweep.

Review coverage: the supplied diff's complete file inventory, all changed engine source/test hunks, the contract-doc source and mirror hunks, and the observability changes were read. Generated JavaScript and diagrams, ledger context and historical gate-log bodies were not re-audited line by line. Deployment documentation was read for the local gate and ship contracts; unrelated deployment sections and truncated portions of the pre-push discussion were not used as evidence.

## Blocking Deferrals

None.

## Test Coverage Review

None. `node_modules/.bin/bkit branches scan-diff --disabled-tests --base=dev` exited 0 with `found: false`, `paths: []`, `disabled: []`. The known-hit control with `--paths=.bkit/core/engine/commands/workflow/run-facts.test.ts` found that changed file. Independent inspection of the full `git diff --unified=0 dev...HEAD -- '*.test.ts'` found no removed `expect` or `assert` lines and no added disabling or exclusive markers, including `skipIf` and `runIf`; the assertion control succeeded. All four changed test files were included.

The former B1 coverage gap remains resolved: `run-facts.test.ts:4785`, `A Codex rollout that cannot be read while listing makes the host's idle null`, is unconditional and still asserts both `toBeNull()` and the host-named warning. Plain JSONL renamed to `.jsonl.zst` reaches the real listing-time decode failure regardless of uid. The window and archived-descendant regressions are additive; no prior assertion was removed and no retirement is claimed. The prior report is preserved in commit `08f686ee6`.

Runner entry point: `pnpm bkit:test:file .bkit/core/engine/commands/workflow/run-facts.test.ts`, through `scripts/ci/bkit-test-file.mjs:76` and `:99` to `vitest run`, with this file included by `vitest.config.ts:21`. The caller's fresh test results and red/green evidence are recorded above.

## Exempt Deferrals

- `Exempt` — Changing the five-minute idle definition or other time kinds. Declared before implementation in the plan's Out of Scope table, line 124. Reason: `scope-declared`; this cycle extends the existing calculation.
- `Exempt` — Host file formats and Antigravity packed step indices. Declared before implementation in the plan's Out of Scope table, line 125. Reason: `scope-declared`; shared-reader format work belongs elsewhere. Task 7, line 338, explicitly brings unreadable-member reporting into scope, assessed as D7.
- `Exempt` — Cursor idle-gap measurement. Declared in the plan's Out of Scope table, line 126, and its pre-implementation Cursor assumption. Reason: `hard-blocked`; the local files lack per-call timestamps. Returning `null` remains a deliverable.
- `Exempt` — Token, quota and cost collection. Declared before implementation in the plan's Out of Scope table, line 127. Reason: `scope-declared`; these are separate collection tasks.
- `Exempt` — Unticked human confirmations, preflight/gate boxes, test-first and verification-process conditions. Sources: plan lines 84-108, 142-163 and 346-381. These are advisory process conditions under this sweep's contract. This report grants no owner approval.
- `Exempt` — `952-idle-time-non-claude-hosts`, reason `scope-declared`, declared by the earlier Claude-first decision before this plan and linked to this follow-up. Triage: `bounded-remediation=false`, `in-scope-surface=false`, `no-external-blocker=true`, `own-declaration=true`. The row remains `TRIAGED`; D1-D3 deliver the measured-host part, while Cursor retains its stated limitation.
- `Exempt` — `1198-compaction-advice-antigravity-workers`, reason `scope-declared`, declared in the earlier compaction design's Out of Scope sections (`design-v1-draft.md` and `design-v2-reviewed.md` under `docs/plans/202612/logs/1198-use-one-compaction/`). Worker context-size recommendations remain outside this idle-measurement plan. Triage: `bounded-remediation=true`, `in-scope-surface=false`, `no-external-blocker=true`, `own-declaration=false`. The row remains `OPEN`.
- `Exempt` — `1046-measure-idle-time-challenge-low-bkit-core-engine-commands-stats-ts-137-b631c7d8`, reason `low-severity`, declared during the first build challenge. `.bkit/core/engine/commands/stats.ts:137` still interpolates host names without one-line escaping. The row remains `OPEN`; the explicit LOW exception exempts it from the four triage tests.
- `Exempt` — `1046-measure-idle-time-challenge-low-bkit-core-engine-commands-workflow-run-facts-ts-916-9d240849`, reason `low-severity`, declared during the second build challenge. An empty host listing can be omitted without a host-named warning when another host supplies times. The row remains `OPEN`; the explicit LOW exception exempts it from the four triage tests.

`node_modules/.bin/bkit ledgers triage --fid=1046-measure-idle-time --plan=docs/plans/202612/1046-measure-idle-time-plan.md` exited 0: four `Exempt` rows, zero written unjustified. Full rows were read with `ledgers query --ledger=deferrals --key=...`; every query reported clean coverage, no diagnostics and `nextCursor: null`. No ledger rows were appended.

## Lazy Deferrals

None.

## Handover Notes

None.
