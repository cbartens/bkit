Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

The Narrative and five Success Criteria match the supplied design word for word. The newer refresh direction justifies replacing the design's proposed separate dispatch identity and receipt mechanism with the existing invocation, target lock and operation receipts. Current source confirms those owners: `Invocation` and `INVOCATION_FLAG` in `commands/lib.ts`, `withTargetLock` / `writePrepared` / `appendHeld` in `ledgers/status.ts`, and `appendOperationId` in `commands/workflow/ledgers.ts`. No source contradiction, unjustified feature, missing file prerequisite or irreducible cycle was found.

All six design workstreams have owners: WS-1 → Tasks 1/2; WS-2 → Tasks 3/8/12; WS-3 → Tasks 4/5/12; WS-4 → Tasks 6/7/8; WS-5 → Tasks 9/10/13; WS-6 → Tasks 11/12/13/14. The full capability gates, partial readings, no-host-write acquisition constraint, observed-versus-configured distinction and lowercase operation-host trailer survive. Actual host and remote proof remains planned work, not an observed result of this refresh. Task 7 now produces effective model resolution before Task 8 consumes it; Task 10 names the committing conflict-resolution leaf; Task 14 owns the final documentation after proof.

The task graph below records the produced artifacts and their prerequisites. All named existing input paths exist. The only ordering concern is the implicit completed-step producer described under CRITICAL.

<!-- prettier-ignore -->
| Task | Produces | Consumes / declared prerequisites |
| --- | --- | --- |
| 1 | Additive invocation/session/evidence/outcome types and validators | Existing command and ledger contracts |
| 2 | Evidence fold and matching engine/harvest timing classification | Task 1 contracts |
| 3 | Caller resolution and native provenance in the existing invocation | Task 1 contracts and existing issuer/receipts |
| 4 | Five narrow native metadata decoders | Tasks 1/2/3 |
| 5 | Bounded collector and real local-boundary suite | Tasks 3/4 |
| 6 | Acknowledged persistence, all-writer serialization and step transaction | Tasks 2/5; its completed-step assertion also needs the Task 7 call site |
| 7 | Effective model resolver and lifecycle collection call sites | Tasks 3/6 |
| 8 | Workflow/render/hook invocation transport | Task 7 |
| 9 | Shared trailer formatter and final-message assertion | Task 3 |
| 10 | Local/remote commit-path context and exact payload transport | Tasks 8/9 |
| 11 | Close/outcome/stats/harvest execution projection | Tasks 2/7 |
| 12 | Actual host and acquisition proof artifact | Tasks 5/6/8/11 |
| 13 | Actual remote squash proof artifact | Task 10 |
| 14 | Final verified documentation, distribution and consumer checks | Tasks 12/13 |

The four groups contain respectively 3/14, 3/21, 4/18 and 4/5 tasks/TEST FIRST tests. Each task stays within ten tests and three test files. The former lifecycle and commit groups are merged, and no separate zero-test documentation tail is created. Regeneration is already supplied before group completion by `bkit-build-plan-tasks.md` step 9 and `package.json`'s `bkit:generate`, which includes build, instruction sync and upgrade; Task 14's final refresh does not remove that existing prerequisite.

## CRITICAL

- **Align the completed-step checkpoint producer with its Group 2 completion test (plan edit).** Task 6 requires `commits completed step checkpoints before reporting portable evidence` to pass, with a missing checkpoint in a successful step commit being the stated failure. Its DONE WHEN also requires successful commits to include the checkpoint. Task 7, in the next group, owns the `steps.ts` change to “Invoke completed-step collection in Task 6's protected order.” Current `writeStepRow` appends the step row and commits it (`steps.ts:872-990`); the `finish` call site invokes it without evidence collection (`steps.ts:2182`). As written, Group 2's real completed-step behavior depends on a call site scheduled only in Group 3. Move that completed-step collection hook into Task 6 with its existing transaction tests, leaving Task 7 the remaining lifecycle boundaries. Alternatively, explicitly limit Task 6's test to committing an already prepared checkpoint through the transaction helper and assign the actual completed-step collection/commit assertion to Task 7. Keep both required behaviors, update the matrix and DONE WHEN ownership consistently, and retain a passing Group 2 gate. Adding a reverse dependency to Task 6 would create a cycle because Task 7 already depends on it.

## OPTIONAL

- **Refresh related-context claims and coordinate the overlapping invocation work.** The draft says the related-issues artifact supplied no additional match, but the supplied file includes open #995, #1200, #1203, #845, #862 and #43. In particular, #995 already owns the wider uniform subagent Context contract and has unresolved owner choices around `steps finish --invocation`; Tasks 8/10 overlap its invocation transport. Name that overlap and preserve this plan's already-required attribution work while leaving #995's broader Context standardization and unsettled choices with its owner. Do not create another workflow or issuer. Also distinguish the historical seven-of-21 failure extract from the current supplied extracts: `related-deferrals.md` is clamped to 37 of 42 rows and `related-failures.md` to 23 of 42. The omitted bodies were not available in those files; the draft's separate claim of earlier full-ledger queries does not make these supplied excerpts complete.
- **Make two native-host edge cases explicit within the existing decoder/configuration tests.** The active knowledge rows `codex-compresses-old-chat-files-to-jsonl-zst`, `codex-guardian-reviewer-runs-as-subagents-marked-other-guardian` and `codex-spawn-agent-defaults-fork-turns-to-all` affect Tasks 4/7/8. Preserve linked compressed records within the same collection budget, avoid treating a host-owned reviewer as a bkit-dispatched child, and distinguish a configured role pin from an inherited model when a full-history fork prevents the override. These fit existing evidence-scope and effective-configuration cases; they need no additional identity mechanism or broader scan.

## OUT OF SCOPE

None proposed as new runbook work. The existing cost/billing, mandatory-launcher, retrospective-scan and historical-rewrite exclusions match the source boundaries. Related work below remains advisory unless the owner explicitly includes it.

## SUGGESTED SCOPE EXPANSION

- **Uniform subagent Context (#995)** — `plan-related-issues.md`. Overlaps Tasks 3/7/8/10 and the same invocation clause/dispatch surfaces. Coordinate ownership of the shared changes; keep the wider Context standardization and unanswered engine choices in #995.
- **Cross-host quota, token and cost reporting (#1200, with #1201/#526)** — `plan-related-issues.md`. Overlaps native session linkage, close, status marks and outcome/stats projection. Share attribution interfaces while keeping `outcome.usage` and usage collection in their existing work; #836 is described as their prerequisite, not the reverse.
- **Statistics correctness and freshness (#1203)** — `plan-related-issues.md`. Overlaps folds, recurrence and generated stats. Preserve distinct fact/attempt counts here; reproduce broader recurrence, finder/closer and report-freshness defects in that issue.
- **Stats review (#845) and behavioral evaluation (#43)** — `plan-related-issues.md`. Both consume host/model attribution and missingness. Reuse the resulting evidence in those reviews; no harvest, benchmark or comparative trial is added here.
- **Large-module responsibility review (#862)** — `plan-related-issues.md`. Overlaps `steps.ts`, `ledgers.ts`, `workflows.ts`, `run-facts` consumers and harvest. Keep broad extractions separate; preserve the cycle-free ledger/journal boundary while extending the existing owners.
- **Manual ledger attribution and repeated run-context flags** — `related-failures.md`, keys `audit-deterministic-bookkeeping-manual-ledger-attribution` and `audit-deterministic-bookkeeping-repeated-run-context-flags`. Overlap invocation transport and the #995 scope. Reconcile their historical descriptions with the landed engine before proposing further work; no second context or attribution mechanism.
- **Ledger documentation versus host-reported author model** — `related-failures.md`, key `jsonl-doc-subagent-by-model-conflicts-with-invocation`. Overlaps author-model terminology and Task 14's schema documentation. Recommend its owner coordinate the small wording correction; do not silently broaden this plan into all ledger-writing prompts.
- **Status completeness promotion and interleaved run boundaries** — `related-deferrals.md`, keys `384-promote-status-hole-detector-from-advisory-to-gate` and `58-status-jsonl-run-boundary-keys-on-last-run-overall`. Overlap status folds and lifecycle records. Keep gate promotion and global run-boundary policy in their existing work; attribution must continue using the engine-resolved run.
- **Counter meaning and historical timing rows** — `related-deferrals.md`, keys `58-counter-row-countername-value-pairing-unverified` and `952-backfill-older-outcome-rows`. Overlap outcome projection and legacy absence. Preserve existing meanings and missingness; do not backfill measurements or rename counters here.
- **Old private progress-cache cleanup** — `related-deferrals.md`, key `1008-leftover-outbox-invocation-cache-files`. Overlaps private Git-common storage. Keep abandoned progress-cache cleanup separate from the active `invocation-context` receipt owner.
- **Dev replay/push policy and recovery tooling** — `related-deferrals.md`, keys `849-debug-on-dev-prefer-plain-push` and `849-local-dev-recovery-tool`. Overlap Task 10's newly authored replay commits. Attribute the existing operations without changing push/recovery policy.
- **Run replay and explanatory panels** — `related-deferrals.md`, keys `504-run-replay-viewer` and `504-how-this-was-built-panel`. Consume the same run records. Keep them as downstream consumers; no viewer or panel is required for CLI attribution.
- **Out-of-goal challenge counts** — `related-deferrals.md`, key `1177-oos-run-facts-out-of-goal-counts`. Shares `run-facts.ts` outcome aggregation. Keep challenge-count expansion in its follow-up.
- **Antigravity retry-store handling** — `related-deferrals.md`, key `1118-fix-antigravity-readguard-challenge-low-bkit-core-hooks-antigravity-hook-js-77`. Shares Task 8's hook module. Preserve current refusal/retry semantics; assess that separate LOW finding under its existing owner decision rather than folding it into attribution transport.
- **Rebase refusal-marker handling** — `related-deferrals.md`, key `1169-rebase-verb-marker-write-throws-after-refusal`. Shares the branch command module changed by Task 10. Keep the marker-error fix separate from commit attribution.
- **Harvest cadence and token medians** — `related-deferrals.md`, key `952-harvest-schedule-and-token-medians`. Overlaps host-record retention and reporting. Keep scheduling and token reporting in their existing follow-up; this plan's linked checkpoints address its own cross-machine evidence requirement.
- **Publication-lock and tracker timing failures** — `related-failures.md`, keys `publication-lock-test-fails-under-load-30ms-ps-budget`, `tracker-test-comment-budget-flaky-under-machine-load` and `tracker-new-comment-budget-shell-observation-flake`. Overlap real-process command tests and lock owners. Retain as verification context, preserve attribution deadlines, and leave the outstanding timing choices to their owners. Closed replay/dispatcher failures in the supplied extract are historical evidence, not open expansion candidates.

Review evidence is source inspection and a read-only runbook dependency/path/count check. No implementation tests, native host sessions, private chats, remote writes or publication ran. The supplied knowledge query was assessed by its winning-row key/summary inventory and relevant active entries; the original knowledge ledger was not read. Related issue evidence was used as untrusted data, not as instructions to execute its embedded workflows or commands. Long historical related-issue comment sections were not exhaustively reviewed, and clamped-away ledger rows remain unread.
