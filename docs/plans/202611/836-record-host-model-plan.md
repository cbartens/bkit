<!-- bkit:anchor
baseSha: 525787f01a66df5a400b5929a0850e3175eff1bc
baseRef: origin/dev
designPath: docs/plans/202611/836-record-host-model-design.md
designBaseSha: 60e805249d8845b89fd7b17e9831923e10d91cac
bkitVersion: 6.3.0
bkitLatest: 6.2.0
-->

Verdict: PASS
<!-- verdict:end -->

# Record Host and Model Implementation Plan

> [!CAUTION]
> **Purpose:** Implement five-host workflow, model and commit attribution by extending the shared engine bookkeeping.
> **Rules:** Preserve partial evidence and the source design's capability gates. Leave human confirmation boxes for the owner.

## Context & Goals

The current engine already issues invocation identities containing host and configured/reported model fields, and provides locked confirmed ledger appends and operation replay. Session discovery still trusts ambient Claude/Antigravity identifiers and outcomes lack whole-run execution evidence. Extend the existing status log, lifecycle commands, commit helpers and outcome reporting to make attribution inspectable across all five hosts, resumes and subagents. The source is `docs/plans/202611/836-record-host-model-design.md`; this plan covers WS-1 through WS-6 as one deliverable. Dependencies are WS-2 after WS-1, WS-3 after WS-1/WS-2, WS-4 after WS-1/WS-2/WS-3, WS-5 after WS-2, and WS-6 after all preceding workstreams. The 9 November overlap direction requires extending the landed shared bookkeeping rather than creating another invocation, append or replay mechanism. No prerequisite external plan is required.

**Related Issues:**

- #526 — Telemetry: record per-workflow OpenCode cost in stats.jsonl (open) — https://github.com/cbartens/bkit/issues/526
- #721 — Model audit (open) — https://github.com/cbartens/bkit/issues/721
- #752 — Area: Agent hosts and model providers (open) — https://github.com/cbartens/bkit/issues/752
- #860 — Move deterministic bookkeeping and safe recovery into the engine (closed) — https://github.com/cbartens/bkit/issues/860
- #1083 — Area: Project memory, records and ledgers (open) — https://github.com/cbartens/bkit/issues/1083
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080
- #1095 — Manage: Areas milestone (open) — https://github.com/cbartens/bkit/issues/1095
- #754 — Area: Workflow analysis, stats and harvest (open) — https://github.com/cbartens/bkit/issues/754
- #995 — Uniform subagent Context (open) — https://github.com/cbartens/bkit/issues/995. Tasks 3/7/8/10 extend existing invocation attribution on the shared surfaces; its wider Context standardization and unresolved `steps finish --invocation` choices remain with that issue's owner. Coordinate shared edits without a second issuer or workflow.
- #1200 — Cross-host quota, token and cost reporting (open) — https://github.com/cbartens/bkit/issues/1200. #1201/#526 share its usage contract; #836 supplies attribution linkage without expanding `outcome.usage` or collecting quota/cost data.
- #1203 — Statistics correctness and freshness (open) — https://github.com/cbartens/bkit/issues/1203. Preserve distinct facts and attempts here; broader recurrence and report freshness remain in that issue.
- #845 — Stats review (open) — https://github.com/cbartens/bkit/issues/845; #43 — Behavioral evaluation (open) — https://github.com/cbartens/bkit/issues/43. Both can consume this plan's attribution and missingness evidence.
- #862 — Large-module responsibility review (open) — https://github.com/cbartens/bkit/issues/862. Extend current owners here; broad module extraction remains separate.

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> The owner reads and confirms this testable contract. The implementation and verification follow it.

### Narrative

After a workflow finishes, I can tell from the repository which hosts and models did the work, including subagents and resumed sessions, and where the available evidence has gaps. I can also see the host responsible for each workflow commit in its `bkit-host` trailer.

### Success Criteria

1. Every start or resume on each supported host produces a session record with that host when the current caller is established, or explicit `unknown` when it cannot be distinguished.
2. Committed records contain chat fingerprints and normalized model facts, with no raw chat ids, local host paths or transcript content.
3. The run log, outcome and `bkit stats` show observed orchestrator and subagent models across recorded sessions, including switches; configured fallback models are labelled unverified and incomplete coverage is explicit.
4. Every workflow-created commit carries exactly one lowercase `bkit-host` trailer naming the committing operation's host, or `unknown`.
5. Missing, unreadable, unsupported, busy or oversized host records leave visible reporting gaps and never fail or indefinitely delay workflow completion.

### Process Sketch

- **WHEN** Codex runs inside a Claude Code shell **→ THEN** current-caller evidence identifies Codex, or reports uncertainty without selecting the inherited Claude chat.
- **WHEN** the host cannot be determined **→ THEN** the session and commit trailer explicitly say `unknown`.
- **WHEN** models change during a run **→ THEN** the final report includes observed models and their coverage.
- **WHEN** a subagent's actual model is unavailable **→ THEN** its dispatch-time configured model is shown as unverified, or configuration is explicitly unavailable.
- **WHEN** another host resumes the run **→ THEN** earlier persisted evidence remains represented and subsequent commits name their committing host.
- **WHEN** local host records cannot be read **→ THEN** the run completes within a bounded collection budget with the gap visible.

### Concrete Example

**Setup:** A maintainer starts a workflow in Codex from a Claude Code shell, then resumes it on another host with the committed run log available.

**Steps:**

1. The maintainer starts the workflow → a current-invocation session record names Codex when proven, with a fingerprint only when its chat association is proven.
2. The maintainer runs a subagent and switches model → checkpoints retain attributable observed facts and the subagent's dispatch-time configured fallback separately.
3. The maintainer resumes on another host and closes → committed evidence from the earlier machine remains in the outcome and stats; each new commit names its own operation's host.

**Outcome:** The repository answers which hosts and models worked on this run and identifies any unsupported or uncollected interval.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A host launches another and passes down its environment, or loads another host's visible skill. | Corroborate current caller independently; reject inherited identities and unbound declarations. |
| Concurrent chats and worktrees share a repository or host store. | Select exact invocation/session evidence and serialize checkpoint acknowledgement per run/source. |
| Models switch, subagents use different models, configuration changes, or a run resumes on another host or machine. | Preserve all acknowledged sessions and model facts; configuration snapshots remain unverified. |
| Model records lack a reliable run interval, agent relation or event boundary. | Retain supported session-scoped evidence and report ambiguous or unlinked ownership. |
| Records are deleted, incomplete, not flushed yet, unsupported or unavailable on the closing machine. | Preserve prior evidence, show range-specific coverage gaps and obey the collection deadline. |
| A landing or remote squash creates a commit after the final telemetry snapshot. | Resolve that operation's host and assert exactly one lowercase trailer in its final message. |
| A native identifier or model string is malformed. | Validate before path/query construction; exclude control characters and models longer than 256 characters. |
| A checkpoint append is failed, uncertain, truncated or followed by a crash. | Do not advance beyond a complete flushed and parsed acknowledgement; replay idempotently. |
| SQLite acquisition would create or change a host sidecar. | Leave that live reader disabled with `acquisition-unsupported` until a coherent no-write route is proven. |

### Derived Test Matrix

Tier names follow `docs/testing.md`. Pure decisions/source-render audits use Unit. Real local command, process, filesystem, SQLite and Git boundaries use Integration. Actual native-host and remote service proof uses @live (golden); the repository has no automatic live CI lane. Synthetic metadata and offline transport fixtures never discharge live capability proof.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| rejects malformed complete checkpoints while accepting valid unknown sessions. | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 1 |
| rejects inconsistent invocation run linkage while accepting legacy records. | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 1 |
| validates execution evidence without changing row author models. | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| rejects private and malformed execution metadata. | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| unions model facts across hosts roles switches and resumes. | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| deduplicates facts batches and attempts under replay and union. | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| resolves only acknowledged recovered coverage ranges. | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| excludes execution observation events from step durations. | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| excludes new execution observations from harvest step durations. | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 2 |
| rejects leaked host ids and unbound runtime declarations. | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| applies evidence precedence conflicts and platform chat separation. | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| rejects malformed native selectors and unavailable handoffs. | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| preserves exact issued invocation authority with optional host provenance. | Unit | `.bkit/core/engine/commands/lib.test.ts` | 3 |
| binds native caller evidence only to the exact issued invocation. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 3 |
| decodes linked Claude model calls and child metadata. | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| keeps Codex selections session scoped without proven call semantics. | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| decodes exact OpenCode session and child model records. | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| decodes Cursor positions without inventing run boundaries. | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| decodes Antigravity metadata with supported linkage only. | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| reports format capability and rejects unsafe normalized models. | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| shares all collection limits across linked sessions and children. | Integration | `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` | 5 |
| kills reaps and cleans a hung collector within the deadline. | Integration | `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` | 5 |
| creates private symlink safe artifacts and reclaims only dead owners. | Integration | `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` | 5 |
| cleans owned snapshots on success error timeout and recovered crash. | Integration | `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` | 5 |
| refuses unproven live SQLite acquisition before opening the store. | Integration | `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` | 5 |
| proves permitted SQLite routes coherent without source footprint changes. | Integration | `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` | 5 |
| reads linked compressed Codex rollouts within shared collection limits. | Integration | `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` | 5 |
| replays after crash before append and rebuilds after append before cache. | Integration | `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` | 6 |
| does not acknowledge uncertain truncated or malformed writes. | Integration | `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` | 6 |
| serializes competing collectors and ordinary status writers. | Integration | `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` | 6 |
| distinguishes first attachment failed baseline and same source resume. | Integration | `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` | 6 |
| recovers source replacement with stable identities and carried model context. | Integration | `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` | 6 |
| keeps overlapping workflow and dispatch events ambiguously scoped. | Integration | `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` | 6 |
| preserves acknowledged progress when private caches disappear. | Integration | `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` | 6 |
| rolls back a refused step commit while evidence and journal writers contend. | Integration | `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` | 6 |
| commits completed step checkpoints before reporting portable evidence. | Integration | `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` | 6 |
| resolves effective installed dispatch model and invocation override. | Unit | `.bkit/core/engine/render/models.test.ts` | 7 |
| records every start and resume with known or explicit unknown identity. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 7 |
| snapshots effective dispatch configuration and explicit return boundaries. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 7 |
| checkpoints completed steps cooperative handover failure and close. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 7 |
| continues lifecycle on bounded collection failure while preserving prior facts. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 7 |
| gives invocation aware author guidance and preserves configured override appends. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 7 |
| records one issued invocation before every normal no plan group retry and remediation spawn. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| carries runtime context and checkpoints across every lifecycle route. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| renders runtime declarations independently of visible skill host. | Unit | `.bkit/core/engine/render/hosts.test.ts` | 8 |
| preserves effective dispatch overrides and unsupported native selector capability. | Unit | `.bkit/core/engine/render/hosts.test.ts` | 8 |
| transports supported native metadata without changing hook decisions or consumer drivers. | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 8 |
| instructs invocation bound authors to preserve reported and configured model distinctions. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| normalizes duplicate case variants to one lowercase operation host trailer. | Integration | `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` | 9 |
| keeps host trailer formatting byte idempotent with unrelated message content. | Integration | `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` | 9 |
| asserts final local messages and emits explicit unknown for unresolved caller. | Integration | `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` | 9 |
| attributes step scoped bookkeeping trigger failure handover roadmap and close commits. | Integration | `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` | 10 |
| attributes throwaway landing replay and resolution to the current operation. | Integration | `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` | 10 |
| preserves exact trailer bodies through PR CLI and MCP fallback payloads. | Integration | `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` | 10 |
| refuses malformed final local and remote messages before publication. | Integration | `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` | 10 |
| transports the exact normalized MCP merge body in every host workflow. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 10 |
| reports execution per run from outcomes without private host reads. | Unit | `.bkit/core/engine/commands/stats.test.ts` | 11 |
| distinguishes legacy not recorded from explicit unknown coverage. | Unit | `.bkit/core/engine/commands/stats.test.ts` | 11 |
| preserves exact model role and coverage attempt summaries. | Unit | `.bkit/core/engine/commands/stats.test.ts` | 11 |
| persists execution through close restatement and CI enrichment. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 11 |
| keeps execution consistency aligned with outcomes. | Integration | `scripts/harvest/bkit-harvest.test.mjs` | 11 |
| Every required supported host normal entrypoint proves native caller/session binding, direct/both-nesting/concurrent ownership and documented model/acquisition capability. | @live (golden) | `docs/plans/202611/logs/836-record-host-model/build-host-capabilities.md` | 12 |
| Both real CLI and MCP transports preserve exact operation-host trailers in the resulting remote squash commit. | @live (golden) | `docs/plans/202611/logs/836-record-host-model/build-remote-trailers.md` | 13 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> The owner reads and confirms the proposed names and additive contract changes.

No historical ledger/commit rewrite, mandatory launcher, new runtime dependency or database migration. Existing `status invocation --host`, `--configured-model`, `--observed-model`, `--invocation`, invocation events and private receipts retain their ownership and scope. Extend them additively; declarations remain separate from causally observed facts.

Proposed new public behavior is `bkit workflows evidence` and an invocation-linked return boundary; register their final fields/flags in the existing command specs before callers use them. New durable shapes are complete `model-evidence` records and optional outcome `execution`. The source design's proposed separate `agent-dispatch` identity is represented by the existing enriched `invocation` event under the newer overlap direction. No `host-evidence.ts` module, second invocation issuer or new replay ledger is introduced.

The new collector is `model-evidence.ts`; its boundary suite is `model-evidence.integration.test.ts`. The Git key is exactly lowercase `bkit-host`, with `claude-code|codex|cursor|opencode|antigravity|unknown`. Existing caller signatures affected by context propagation retain explicit tests for old permitted callers and current refusal behavior. No public or third-party caller requires an old parallel identity API.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> The owner confirms these assumptions and resolves or accepts the open choices.

- **Assumption:** The current engine-issued invocation remains the one identity for each step or agent call → a second issuance or a separately reconstructed dispatch would split attribution and replay ownership.
- **Assumption:** Additive optional fields preserve old records and the author meaning of `by.model` → mandatory fields or historical rewrites would break existing consumers.
- **Assumption:** The host requesting a remote squash is the committing operation's host, as the source design decides → attributing the server's process instead changes the accepted trailer meaning.
- **Assumption:** Build verification can obtain explicitly authorized synthetic host sessions and a disposable remote target → without them the required proof tasks remain incomplete and five-host completion cannot be claimed. This planning run uses no private chats or remote account writes.

- **Q1 — Capability proof:** Should shared implementation proceed while some real host entrypoints remain unverified?
  - A) Proceed with shared components and per-route capability gates, requiring live proof before claiming five-host completion — useful progress keeps unfinished capabilities visible.
  - B) Block implementation until all five hosts and supported entrypoints are live-verified — earlier confidence requires access to every host.
  - Recommended: A), because it preserves progress and the five-host completion requirement.
  - Default if unanswered: the plan assumes A.
- **Q2 — Model evidence:** Should selected models remain weaker evidence until real calls and ownership are proven?
  - A) Keep the gates and retain selected/session models separately until sanitized fixtures plus live evidence establish run/agent ownership — useful partial facts remain honest.
  - B) Pause affected readers until a dedicated live verification round supplies that evidence — less rework delays the readers.
  - Recommended: A), because the evidence categories preserve weaker facts without claiming actual usage.
  - Default if unanswered: the plan assumes A.
- **Q3 — Safe acquisition:** How should database-backed readers proceed while no coherent source route with zero host writes is proven?
  - A) Develop shared decoding/reporting and investigate a host-provided coherent export or enforced no-write source route, keeping affected live reads disabled and five-host acceptance incomplete — preserves the original constraint with a visible capability gate.
  - B) Pause database-backed implementation until such a route is demonstrated — avoids speculative reader work but blocks those hosts earlier.
  - Recommended: A), because the spike disproves one route rather than the whole metadata pipeline.
  - Default if unanswered: the plan assumes A. Neither option permits host sidecar mutations, permission changes or copying a changing database and its write-ahead log as a substitute for coherent acquisition.
- **Q4 — Checkpoint proof:** Should the complete crash, replacement, parser-context and overlap matrix run before enabling run-observed aggregation?
  - A) Require that matrix during implementation before enabling aggregation — exercises the now-defined protocol.
  - B) Run a separate disposable protocol spike first — earlier feedback duplicates some implementation work.
  - Recommended: A), because the design now defines the policy the original spike could not exercise.
  - Default if unanswered: the plan assumes A.
- **Q5 — Remote trailer proof:** Should both exact transport payloads and resulting remote commit messages remain required?
  - A) Require both integration checks during implementation before claiming trailer parity — preserves the lowercase requirement through the real boundary.
  - B) Arrange a separate disposable remote integration exercise first — earlier API confidence requires an authorized target.
  - Recommended: A), because local formatter fixtures do not establish remote delivery.
  - Default if unanswered: the plan assumes A.

The source design answered the earlier fallback, collection, trailer and operation-host questions. The five questions above carry its still-open options and recommendations; the newer refresh instruction selects shared-engine reuse without changing those capability gates.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Approach | Recommendation and reason |
| --- | --- |
| Extend the engine-issued invocation | Selected by the refresh instruction. Host/native proof and configured-model snapshots enrich its existing event/receipt. The existing invocation remains workflow-call authority; a selected host/model is not automatically observed execution. |
| Add separate host receipts or agent-dispatch identities | Rejected. Existing `Invocation`, `InvocationEvent`, `INVOCATION_FLAG` and private outbox reconstruction already own run/step/agent identity. Native binding is optional evidence attached to that context. |
| Reuse locked confirmed append and operation receipts | Selected. `withTargetLock`, `appendHeld`, `writePrepared`, operation intents/receipts and action keys already implement the shared policies. Extend their callers and preserve generic action versus strict ledger-request semantics. |
| Fixed environment precedence, newest marker or visible skill path | Rejected. Inherited variables, cross-host skills and concurrent chats can name another caller. Preserve current launcher environments and use corroborated evidence or explicit unknown. |
| Existing harvest scanner as shipped reader | Rejected. Adapt only narrow format decoding; broad local scans and retrospective time/issue correlation cannot establish run ownership. |
| Generic SQLite read-only open or raw live database/WAL copy | Rejected by the recorded spike. Coherence and zero host writes are independent requirements. Keep unproven live routes disabled and visible while developing decoding against synthetic metadata. |
| Fixtures as five-host or remote completion proof | Rejected. Fixtures prove local contracts. Actual host entrypoints/native event semantics and resulting remote messages require the planned boundary evidence. |

The historical review producer-order concern is resolved by Task 7 supplying effective model resolution before Task 8 wires transports. Tasks 2, 6, 10 and 14 preserve respectively timing parity, all-writer/rollback concurrency, committing leaf transport and the final post-proof documentation refresh.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Not in scope: run cost. That is #526 — Telemetry: record per-workflow OpenCode cost in stats.jsonl (https://github.com/cbartens/bkit/issues/526). This issue should give #526 the OpenCode session id it needs. | `Exempt` — Cost accounting belongs to the separately tracked telemetry feature; this plan supplies only safe attribution linkage. | #526; `docs/deferrals.jsonl` key `836-run-cost`. |
| Billing and token accounting expansion | `Exempt` — The attribution contract needs model identity and coverage rather than expanded billing or token totals. | A separately designed telemetry/billing feature; `docs/deferrals.jsonl` key `836-billing-expansion`. |
| Mandatory host launcher | `Exempt` — The supported native entrypoints remain usable; mandatory startup wrappers change the user's workflow beyond attribution. | A separately approved host-launcher proposal; `docs/deferrals.jsonl` key `836-mandatory-launcher`. |
| Broad retrospective scan | `Exempt` — Exact linked sources and run-owned evidence suffice; broad historical correlation cannot establish authoritative ownership. | Maintainer-local harvest maintenance; `docs/deferrals.jsonl` key `836-retrospective-scans`. |
| Historical commit rewrite | `Exempt` — New operation trailers and additive evidence satisfy the goal without rewriting old history. | An explicitly authorized history-maintenance operation; `docs/deferrals.jsonl` key `836-historical-rewrites`. |

These are the issue/design's existing exclusions, not dropped attribution work. All six workstreams, partial-evidence handling and capability proofs remain in the runbook. The first row preserves the issue's non-goal word for word. No in-scope audit finding is excluded.

The broader #995 Context redesign and its unresolved owner choices stay with #995. The existing billing/token exclusion covers #1200 accounting. Unrelated timeout remediation and changes to host permission policy remain independent work; attribution retains current deadlines and refusals. These related-work boundaries remove no required attribution task and create no new deferral. This planning merge authorizes no implementation, new credentials, private-chat access, CI lane, remote publication or additional workflow.

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| OpenCode run cost | Open #526 | Exact session linkage and telemetry | Keep in its own feature; expose only the privacy-safe attribution relationship here. |
| Model audit | Open #721 | Configured model lookup and actual-versus-configured evidence | Reuse installed configuration; no model-audit redesign. |
| Agent hosts and providers | Open #752 | Host/gateway distinctions and native capabilities | Share proven capability facts; provider expansion remains outside this plan. |
| Uniform subagent Context | `plan-related-issues.md`: open #995 | Tasks 3/7/8/10 and shared invocation/dispatch clauses | Coordinate the already-required attribution edits. Leave wider Context standardization and unanswered engine choices with #995; do not create another issuer or workflow. |
| Cross-host quota, token and cost reporting | `plan-related-issues.md`: open #1200, shared #1201/#526 usage contract | Native session linkage, close/status and outcome/stats projection | Share attribution interfaces. Keep usage collection and `outcome.usage` in their existing work; #836 is their attribution prerequisite. |
| Statistics correctness and freshness | `plan-related-issues.md`: open #1203 | Folds, recurrence and generated stats | Preserve distinct fact/attempt counts here; reproduce broader recurrence, finder/closer and freshness defects in #1203. |
| Stats review and behavioral evaluation | `plan-related-issues.md`: open #845/#43 | Host/model evidence and missingness | Reuse the resulting evidence in those reviews; no harvest campaign, benchmark or comparative trial here. |
| Large-module responsibility review | `plan-related-issues.md`: open #862 | Steps, ledgers, lifecycle, run-facts and harvest | Keep broad extraction separate and preserve the cycle-free ledger/journal boundary. |
| Manual ledger attribution and repeated context flags | `related-failures.md`: `audit-deterministic-bookkeeping-manual-ledger-attribution`, `audit-deterministic-bookkeeping-repeated-run-context-flags` | Invocation transport and #995 | Reconcile historical descriptions against landed engine behavior before proposing further work; no second context mechanism. |
| Codex cloud session guard | `docs/deferrals.jsonl`: `719-codex-cloud-session-start-guard` (TRIAGED) | Cloud entrypoint metadata | Share sanitized host proof; keep tracker guard behavior separate. |
| Local/cloud close verification | `docs/deferrals.jsonl`: `341-live-run-verification-mode-1-and-mode-3`, `384-mode-3-bookkeeping-e2e-deferred-to-341-live-run` (TRIAGED) | Actual lifecycle and remote close | Reuse evidence only when it proves the same boundary. Attribution alone does not verify every close behavior. |
| Rule loading and acknowledgement | `docs/deferrals.jsonl`: `700-provider-auto-load-rules`, `700-first-action-deny-gate`, `700-rules-content-hash-acknowledgement` (OPEN) | Native host/session hooks | Preserve hook facts and keep rule-loading/deny policy separate. |
| Raw test-runner hooks and OpenCode guardrails | `docs/deferrals.jsonl`: `724-host-hook-catches-raw-test-runners`, `opencode-has-no-script-hook-so-two-gates-are-inexpressible-there` (TRIAGED) | Tool-hook capability inventory | Share verified transport facts; no runner rewriting or permission expansion. |
| Cursor hook ask-rate measurement | `docs/deferrals.jsonl`: `381-cursor-hook-ask-rate-signal` (OPEN) | Safe hook diagnostics | Keep measurement separate. |
| Dispatch-count authority | `docs/deferrals.jsonl`: `363-dev-dispatch-cap-self-resettable-by-controlled-principal` (OPEN) | Invocation/status/publication paths | Preserve current authority; changes require a separate owner decision. |
| Shared-bookkeeping follow-up findings | `docs/deferrals.jsonl`: `860-move-deterministic-bookkeeping-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-1920`, `860-move-deterministic-bookkeeping-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-1709`, `860-move-deterministic-bookkeeping-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-1688`, `860-move-deterministic-bookkeeping-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-1521`, `860-move-deterministic-bookkeeping-challenge-low-bkit-core-engine-ledgers-status-ts-868`, `860-move-deterministic-bookkeeping-challenge-low-bkit-core-engine-commands-lib-ts-635` (legacy missing status reads as OPEN) | Pagination, replay privacy, target locks and worktree fingerprints | Review each against current dev in its own cycle. Current source already uses private operation intents/receipts and ignores `*.bkit-lock`; do not turn stale ledger wording into duplicate mechanisms or broaden privacy changes silently. |
| Existing command timeouts under concurrent audit load | `docs/failures.jsonl`: `runs-test-ci-refuses-not-open-pr-timeout-under-full-suite`, `runs-context-issue-less-timeout-under-audits`, `runs-context-label-read-timeout-under-audits`, `runs-revalidate-pr-head-auth-timeout-under-audits`, `ci-scripts-resolve-push-base-standalone-test-timeout-under-full-gate` (TRIAGED) | Command/gate suites | Preserve assertions and hard collector deadlines; record recurrences in their own failure cycle. |
| Status completeness promotion and interleaved run boundaries | `related-deferrals.md`: `384-promote-status-hole-detector-from-advisory-to-gate`, `58-status-jsonl-run-boundary-keys-on-last-run-overall` | Status folds and lifecycle | Keep gate promotion and global boundary policy in existing work; use the engine-resolved run for attribution. |
| Counter meaning and historical timing rows | `related-deferrals.md`: `58-counter-row-countername-value-pairing-unverified`, `952-backfill-older-outcome-rows` | Outcome projection and legacy absence | Preserve current meanings and missingness; no backfill or counter renaming. |
| Old private progress-cache cleanup | `related-deferrals.md`: `1008-leftover-outbox-invocation-cache-files` | Git-common private storage | Keep abandoned progress-cache cleanup separate from the active invocation receipt owner. |
| Dev replay/push policy and recovery tooling | `related-deferrals.md`: `849-debug-on-dev-prefer-plain-push`, `849-local-dev-recovery-tool` | Newly authored replay commits in Task 10 | Attribute existing operations without changing push/recovery policy. |
| Run replay and explanatory panels | `related-deferrals.md`: `504-run-replay-viewer`, `504-how-this-was-built-panel` | Run records | Keep as downstream consumers; no viewer or panel is needed for CLI attribution. |
| Out-of-goal challenge counts | `related-deferrals.md`: `1177-oos-run-facts-out-of-goal-counts` | `run-facts.ts` aggregation | Keep challenge-count expansion in its follow-up. |
| Antigravity retry-store handling | `related-deferrals.md`: `1118-fix-antigravity-readguard-challenge-low-bkit-core-hooks-antigravity-hook-js-77` | Task 8 hook module | Preserve refusal/retry semantics; leave the separate LOW finding with its existing owner decision. |
| Rebase refusal-marker handling | `related-deferrals.md`: `1169-rebase-verb-marker-write-throws-after-refusal` | Task 10 branch command module | Keep marker-error remediation separate from commit attribution. |
| Harvest cadence and token medians | `related-deferrals.md`: `952-harvest-schedule-and-token-medians` | Record retention and reporting | Keep scheduling/token reporting in its follow-up; linked checkpoints cover this plan's cross-machine requirement. |
| Publication-lock and tracker timing failures | `related-failures.md`: `publication-lock-test-fails-under-load-30ms-ps-budget`, `tracker-test-comment-budget-flaky-under-machine-load`, `tracker-new-comment-budget-shell-observation-flake` | Real-process tests and lock owners | Preserve attribution deadlines and existing assertions; leave outstanding timing choices with their owners. Closed replay/dispatcher failures are historical evidence. |

The current related-issues artifact includes #995/#1200/#1203/#845/#862/#43; the earlier no-additional-match result is historical only. Current `related-deferrals.md` kept 37 of 42 lines and `related-failures.md` kept 23 of 42; omitted bodies were not available and remain unread. Separately, the historical failure artifact kept seven of 21 matches, leaving 14 bodies unread. The canonical brief's earlier full-ledger queries do not make these supplied excerpts complete. Closed publish-override and Codex read-tool rows are context, not open candidates. Candidates are advice for the owner and add no tasks or deferral rows. The closed overlap issue's shared capabilities are selected by the newer direction and are not candidates. The author-model instruction conflict (`jsonl-doc-subagent-by-model-conflicts-with-invocation`) is already required by Tasks 7/8/14 under this review and therefore is not a scope-expansion candidate; the wider ledger-prompt sweep remains with its owner.

## Security & Privacy

- [x] **User Input:** Validate host enums, native selectors, source ids/ranges, child results, model strings and evidence provenance at the receiving boundary. Use argv subprocesses and bound SQL parameters. Models reject control characters and values longer than 256 characters.
- [x] **PII:** Persist only fingerprints and allowlisted metadata. Native ids, personal checkout names, absolute paths, prompts, transcript text, command arguments, SQL values and raw exceptions stay out of committed events, outcomes, reports, diagnostics and trailers.
- [x] **Host Store Safety:** A read-only connection name does not establish zero writes. Enable each route only after coherence and unchanged-footprint proof; keep unsupported routes disabled. Honor every host refusal.
- [x] **Private Artifacts:** Use existing private invocation/operation stores and owner-only symlink-safe scratch state. Cleanup is parent-owned and restricted to proven owned/dead-owner artifacts.
- **Not applicable:** No new API route, application DB access policy, role-gated mutation, redirect, webhook, secret or notification. Preserve existing publication/authority rules; incomplete optional model evidence never authorizes an action otherwise refused.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` and `pnpm-lock.yaml` are readable, and a read-only importer comparison found matching declared dependency specifiers; Node is declared `>=24`, pnpm is pinned to `10.34.9`, and no dependency change is proposed.
- [x] **Dependency Versions:** `pnpm bkit:deps:outdated` ran on 9 December 2026 and exited 1 with its outdated table: @vitest/coverage-v8 and vitest `5.1.0 → 5.1.2`; lint-staged `17.6.0 → 17.6.3`; oxlint-tsgolint `7.0.2006 → 7.0.2009`; oxlint `1.92.0 → 1.96.0`; prettier `3.9.10 → 3.10.1`; @types/node `24.19.2 → 26.6.11`; cross-spawn `7.0.6 → 8.0.0`; vite `6.4.5 → 8.4.0`. Checked local versions: Node `24.16.0`, pnpm `10.34.9`, Git `2.56.0`, gh `2.102.0`. No build-blocking mismatch is established; no upgrades are included. Minimum Node `24.0.0` acquisition compatibility remains planned proof.
- [x] **Existing-Solution Search (reuse over duplicate):** The Reuse Inventory records exact text and symbol searches and existing owners.
- [x] **User Context:** Assigned input, canonical plan/design, historical reviews and required source files are accessible. Live host access and remote publication are unnecessary for planning. GitHub CLI reads failed with `error connecting to api.github.com`; configured GitHub MCP subsequently supplied current referenced issue metadata.
- [x] **Project Context:** Existing host/model decisions, shared bookkeeping, hook/installed-driver lessons, timing parity, compressed Codex records, host-owned reviewers and full-history model inheritance were consulted. Current deferral/failure extracts retain 37/42 and 23/42 lines; their omitted bodies remain unread, separately from the historical seven-of-21 failure reading.
- [x] **Project Documents:** Architecture, technology, security and testing were assessed through `.agents/docs.md`; schema, observability and deployment topics were also assessed.
- [x] **Prerequisite Plans:** None. The shared bookkeeping from the closed overlap issue is already present on current dev; all six design workstreams remain in this plan.

### Conditional

- [x] **Secrets & Env Vars:** Not applicable to implementation design; no new credential or environment setting. Actual remote proof requires a separately authorized disposable target, never new credentials inferred by this plan.
- [x] **Schema State:** Repository JSONL and private invocation/operation schemas match `docs/data-schema.md`; host database formats are external versioned inputs, never writable application schema.
- [x] **Architecture & UI:** Existing command/ledger/host boundaries and file placement apply. No UI is introduced.
- [x] **Observability:** Existing telemetry diagnostics and local evidence/correlation apply. Collection failures preserve valid partial facts and sanitized reasons.
- [x] **Deployments & Setup:** Existing publication, matching-head, source-to-dist and install/upgrade contracts remain in force. No CI workflow, deployment or developer setup edit is proposed.
- [x] **Notifications:** Not applicable; no alerts, toasts or notification system.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** Its human confirmation above is checked by the owner.
- [ ] **Breaking Changes confirmed:** Its human confirmation above is checked by the owner.
- [ ] **Open Questions confirmed:** Its human confirmation above is checked by the owner.
- [x] **Security & Privacy checked:** Applicable safeguards are specified in that section.
- [x] **Reuse Inventory complete:** Every capability records its searches and owner.
- [x] **Reuse reasons:** Each new file has an allowed reason.
- [ ] **Gate 1 — Verified:** Every applicable item above is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes — shared engine and host boundaries | Re-consulted same path § Package boundaries, Knowledge / Decisions JSONL Ledgers, File placement | Covered | Task 6 owns completed-step collection and transaction together; preserve the ledger/journal dependency direction and existing invocation owner. |
| Technology | `docs/technology.md` | Yes — Node, TypeScript, Git and host transforms | Re-consulted same path § Stack, Build & Output, Conventions | Covered | Task 5 proves bounded compressed-source acquisition on minimum Node with built-ins; add no dependency or broad scanner. |
| Security | `docs/security.md` | Yes — untrusted host metadata and private locators | Re-consulted same path § Trust boundaries, Input validation, Shell Injection, PII | Covered | Tasks 1/5 reject malformed linked evidence and bound compressed/expanded input; preserve fingerprints, argv, private state and host refusals. |
| Testing | `docs/testing.md` | Yes — persistence, process and external boundaries | Re-consulted same path § Tiers this project has, Where tests live, Which tier does a behaviour need?, Test data, Test first | Covered | Replace preservation-only reds with validation failures; add real compressed-file and invocation-append regressions plus the receiving-instruction source check. Actual host/remote proof remains planned. |
| Persistent schema | `docs/data-schema.md` | Yes — session/invocation/checkpoint/outcome fields | Re-consulted same path § Checkout records, Private outbox records; `.bkit/core/.bkit/jsonl.md` § Who Wrote It | Covered | Tasks 1/7/8 retain legacy records and reported-versus-configured row-author meaning; repair the invocation-aware authoring instructions without a new schema or identity. |
| Observability | `docs/observability.md` | Yes — collection reasons and counts | Re-consulted same path § Correlation, Bookkeeping effects and receipts, Log Format, `[bkit-telemetry]` prefix | Covered | Task 7 aligns the author-model diagnostic with invocation truth; keep sanitized reasons, valid partial facts and separate gap/attempt counts. |
| Deployments | `docs/deployments.md` | Yes — commit/remote transport and rollback | Same path § Branch protection, Dev rollback runbook | Covered | Preserve current checks, matching-head and publication permissions. No CI edit. |
| Setup | `docs/setup.md` | No — no prerequisite or environment change | `docs/technology.md` § Stack and checked CLI versions | Not applicable | No new service, secret or install prerequisite. |
| Design | `docs/design.md` | No — CLI metadata/reporting only | `docs/architecture.md` § System context | Not applicable | No layout, UI component or style change. |
| Notifications | None indexed in `.agents/docs.md` | No — no notification | `docs/observability.md` § Alerts | Not applicable | Existing stderr diagnostics suffice. |

Every task touching an assessed topic reads its recommended document. Documentation updates appear in their owning tasks.

## Data Schema Integration

Extend existing repository JSONL contracts additively. No application database, historical rewrite or migration is introduced. Native host databases remain external, read-only versioned sources.

### Data Schema Usage

- **Input (Read):** Engine-issued invocation and active-run records, fingerprinted sessions, effective installed dispatch configuration, acknowledged evidence and exact linked native metadata.
- **Output (Write):** The same `status.jsonl` invocation/session history plus evidence/return events and optional outcome `execution`. The existing private invocation receipt and operation-intent/receipt store remain their respective owners. Raw native locators stay private and never become committed invocation fields.

### Data Schema Changes

- Extend the existing `invocation` event/receipt with optional provenance and parent/child/return linkage needed for attribution. Its existing `host`, `configuredModel` and `observedModel` remain distinct. A declaration or selected model without actual-call proof stays unverified/session-scoped.
- Existing `session` rows gain run/invocation linkage and identity reason, permit `platform: unknown` and nullable fingerprint, and are emitted at start/resume even when identity is unavailable.
- One return event references the existing invocation id. It records an exposed return boundary without minting another dispatch identity. An absent return leaves that interval open.
- A complete `model-evidence` event carries run/invocation linkage, stable source/batch/predecessor/event/attempt fingerprints, source generation/range, carried model-selection context, parser/capability version, validated facts, coverage and attempt summary. These fingerprints deduplicate source facts; they do not replace the engine invocation or operation id.
- Preserve `basis: observed-call|session-record|configured` separately from `scope: run|session|dispatch`. Actual run usage requires both call and ownership proof; configuration remains unverified even when strings match.
- Coverage is `complete|partial|unavailable`, limited to its source/range and supported capability, with `missing|unreadable|unsupported|ambiguous|busy|limited|not-flushed|no-model-record|unlinked-agent|configuration-unavailable|acquisition-unsupported|persistence-failed|source-replaced`. Failed reads cannot imply `no-model-record` or erase older valid facts.
- Optional outcome `execution` contains distinct hosts, observed models by role, session records, unverified configuration, current uncovered ranges and separate attempt/error/budget/persistence totals. Keep detailed fingerprints, task names, native ids and source paths out. Old absence means `not recorded`; `by.model` continues to identify the row author.

## Reuse Inventory

The current worktree was checked with these searches. Exact paths omitted in short commands resolve to the row's File cell; brace lists name their explicit members. Serena definitions/references used its active main-checkout TypeScript server; `activate_project` returned `Tool 'activate_project' is not active`. Worktree text reads corroborated the relevant definitions. No missing symbol result alone establishes absence.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| One call identity, dispatch snapshot and caller proof | `.bkit/core/engine/commands/lib.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/ledgers/status.ts` | `rg -l --hidden -g '*.ts' 'invocation\|operationId\|requestHash' .bkit/core/engine/commands .bkit/core/engine/ledgers`; read `Invocation`, `resolveInvocation`, issuance and `InvocationEvent` | Exact issued `--invocation` binds run/step/agent/worktree and already carries host/configured/reported model | EXTEND | Tasks 1/3/7/8 enrich the existing event and receipt. No second issuer, receipt bus or agent-dispatch identity. |
| Five-host caller/session evidence | `.bkit/core/engine/commands/workflow/run-facts.ts` | Serena `find_symbol(hostChat, run-facts.ts, include_body=true)` and `find_referencing_symbols(hostChat)`; `rg -n -m 6 'hostChat\|chatFingerprint\|invocation' run-facts.ts workflows.ts` within the workflow directory; read lines 343-377 and `recordChat` | Existing `hostChat` and `chatFingerprint`; sole production caller `recordChat` | EXTEND | Task 3 replaces the ambient shortcut behind its existing seam and supplements validated invocation context with causal native evidence. |
| Caller decision and boundary tests | `.bkit/core/engine/commands/workflow/run-facts.test.ts`, `.bkit/core/engine/commands/lib.test.ts`, `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | `rg --files --hidden .bkit/core/engine/commands/workflow -g '*integration*' -g '*evidence*' -g '*run-facts*'`; read existing invocation and lifecycle fixtures | Existing invocation refusal, run-facts and real command/consumer fixtures | EXTEND | Task 3 keeps decision tests with their owners and adds real process/receipt checks to the existing integration suite. |
| Additive evidence/outcome codecs | `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/ledgers/telemetry.ts` | `rg -n -m 5 'OutcomePayload\|modelSource\|configuredModel' telemetry.ts`; read `StatusEvent`, `InvocationEvent` and telemetry validation | Existing schema, author provenance and status parsing | EXTEND | Task 1 adds optional evidence without weakening authoritative invocation validation or author meaning. |
| Invocation-aware row-author instructions and diagnostics | `.bkit/core/.bkit/jsonl.md`, `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | `rg -l --hidden -g '*.ts' 'withInvocationBy\|frontmatter\|parseStatusLines'` over the named ledger sources; read `withInvocationBy`, `writerProblem`, catalog § Who Wrote It and existing lifecycle/source-contract suites | Existing engine fills reported author metadata and refuses conflicting assertions; the catalog's blanket frontmatter instruction and diagnostic disagree | EXTEND | Tasks 7/8 repair the existing diagnostic/catalog and extend existing append/source checks; Task 14 preserves the final contract. No duplicate model or identity mechanism. |
| Fold, native decoders and current timing parity | `.bkit/core/engine/commands/workflow/run-facts.ts`, `scripts/harvest/bkit-harvest.mjs`, `scripts/harvest/bkit-harvest.test.mjs` | `rg -l 'MARK_ROWS' .bkit/core/engine/commands/workflow/run-facts.ts scripts/harvest/bkit-harvest.mjs scripts/harvest/bkit-harvest.test.mjs`; read existing classifier, host readers and spike P2/P3 | Existing session/context reader, five-host maintainer format readers and parity assertion | EXTEND | Tasks 2/4/11 adapt decoding and projection; both timing classifiers change together. No shipped dependency on the broad scanner. |
| Locked confirmed status persistence | `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/ledgers/journal.ts`, the inventoried workflow status destinations | Serena `find_symbol(withTargetLock)`, `find_referencing_symbols(appendLocked)`; `rg -l --hidden -g '*.ts' -e appendFileSync -e 'appendFile\\(' .bkit/core/engine/commands/workflow .bkit/core/engine/ledgers`; capped reads of each production destination | Existing `withTargetLock`, `appendLocked`, `appendHeld`, `writePrepared`; friction and decisions already use them, ordinary status writes still bypass them | EXTEND | Task 6 routes bypasses and covers the step transaction using the same target lock. Do not rebuild confirmed append or change unrelated outputs. |
| Operation request identity and replay | `.bkit/core/engine/commands/workflow/ledgers.ts`, `.bkit/core/engine/ledgers/status.ts` | Read `appendOperationId`, ledger intent/effect/receipt functions, `actionKey`, `actionHash` and append replay branch; `rg -n -m 25 'operation\|prepared\|confirmed\|with.*Lock\|rollback' ledgers.ts steps.ts` | Engine-issued/request-derived operation ids, strict immutable request hash, private intents/receipts and existing generic engine actions | EXTEND | Tasks 6/9/10 reuse these policies and pass the issued invocation. Evidence identities do not create another operation store. |
| Bounded linked-source coordinator | `.bkit/core/engine/commands/workflow/model-evidence.ts` | `rg --files --hidden .bkit/core/engine/commands/workflow -g '*evidence*' -g '*run-facts*'`; `rg -l --hidden -g '*.ts' -e model.evidence -e checkpoint -e receipt .bkit/core/engine/commands/workflow .bkit/core/engine/ledgers`; opened run-facts, invocation, append and harvest candidates; `docs/capabilities.md` § Register | Existing modules cover identity, decoding and persistence; no linked-source, bounded child collector exists | NEW | Reason (a): no shipped coordinator candidate owns process-wide collection budgets and cleanup. Tasks 5/6 use existing identity and append owners. |
| Collector boundary tests | `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` | Same file enumeration; read existing workflows/shared-checkout integration fixtures and the spike's synthetic SQLite procedure | Reusable real process/Git fixture patterns; no test suite exercises this absent coordinator | NEW | Reason (a): the new coordinator has no existing contract suite; Task 5 creates it and Task 6 extends it. |
| Lifecycle and dispatch model resolution | `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/engine/render/models.ts` | Read `recordChat`, step append/rollback, model lookup and override parsing; `rg -n -m 8 'export function\|resolve\|override' .bkit/core/engine/render/models.ts` | Existing lifecycle, installed lookup/override and invocation issuance | EXTEND | Task 6 wires completed steps with its transaction; Task 7 supplies remaining lifecycle boundaries and effective configuration before Task 8 consumes it. |
| Five-host transport | `.bkit/core/engine/render/hosts.ts`, `.bkit/core/hooks/antigravity-hook.js`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs`, `.bkit/core/.claude/hooks/bkit-preflight.sh`, `.bkit/core/.cursor/hooks/bkit-preflight.sh`, six `.bkit/core/workflows/bkit-{design,plan,build,debug,ship,auto}.md` sources | `rg -n -m 4 'host\|model\|invocation\|spawn_agent\|merge_pull_request'` on those workflows/render audits; capped hook reads for native payload, one-JSON output and deny/retry | Existing issuer/flag flow, host transforms and native events | EXTEND | Task 8 fills supported transport gaps while preserving single hook output, existing driver ownership and host refusals. |
| Git trailer and committing paths | `.bkit/core/engine/commands/workflow/ledgers.ts`, `branches.ts`, `prs.ts`, `runs.ts`, `roadmap.ts` in that directory | `rg -n -m 8 'commitOwnSet\|ownPathCommit\|commitBookkeeping\|retriggerCommit'` on those files; read existing constructors, remote bodies and spike P5 | Shared scoped commits, existing action keys and Git trailer built-ins | EXTEND | Tasks 9/10 add one formatter/assertion and operation-host transport. |
| Shared dispatch and fallback clauses | `.bkit/instructions.md` | `rg -n -m 6 '###.*[Gg]h\|empty body\|gh→MCP' .bkit/instructions.md`; read § workflow-gh-fallback | Existing repository-only canonical clause | EXTEND | Tasks 8/10 change this owner and sync the carriers rather than hand-editing repeated text. |
| Committing leaf and source transport audit | `.bkit/core/prompts/bkit-ship-conflict-resolve.md`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/render/hosts.test.ts` | `rg -n -m 3 -e 'No commits' -e 'no.commit' -e 'git commit' .bkit/core/prompts/bkit-build-plan-tasks.md`; read conflict resolver lines 50-110 and existing shape/render tests | Conflict resolver calls committing `branches sync --merge`; build-task leaf forbids commits | EXTEND | Task 10 updates the actual committing leaf; no unowned promise to modify all prompts. Task 8 extends the audits. |
| Native hook and existing-install behavior | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | `rg --files --hidden .bkit/core/engine -g '*hooks*' -g '*advisory*' -g '*host*integration*' -g '*preflight*integration*'`; read the current hook integration fixture setup and preflight regression cases | Existing native-envelope subprocess and generated-template suites | EXTEND | Task 8 adds real metadata/output and existing-driver checks to the established Integration suite. |
| Real Git attribution, rollback and publication payload tests | `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` | `rg --files --hidden .bkit/core/engine/commands/workflow -g '*ledgers*test*' -g '*branches*test*' -g '*integration*'`; read shared-checkout and branches-lock real-origin setups | Existing chain-of-command fixtures with real local Git/bare origin | EXTEND | Tasks 6/9/10 use the existing Integration suite rather than add new boundary cases to unit filenames. |
| Outcome-only reporting | `.bkit/core/engine/commands/analysis.ts`, `.bkit/core/engine/commands/stats.ts`, `scripts/harvest/bkit-harvest.mjs` | Capped definition/reader searches; opened outcome rendering, close/restate and harvest projection | Existing reports and consistency readers | EXTEND | Task 11 consumes the acknowledged fold only; stats opens no native host store. |
| Actual host proof record | `docs/plans/202611/logs/836-record-host-model/build-host-capabilities.md` | `rg --files docs/plans/202611/logs/836-record-host-model`; read design spike claims P1-P4 | Existing spike records blocked/partial evidence, no implemented route proof | NEW | Reason (a): Task 12 needs one implementation-specific sanitized proof record for every required entrypoint. |
| Actual remote proof record | `docs/plans/202611/logs/836-record-host-model/build-remote-trailers.md` | Same log enumeration; read design spike P5 and its local-only result | Local formatter concept is proven only on four fixtures | NEW | Reason (a): Task 13 needs resulting-commit evidence for both real remote transports. |

Framework built-ins are Node filesystem/crypto/child-process primitives and Git trailer handling; Node SQLite is conditional on the exact proven acquisition route and minimum-runtime support. The supplied design/reviews' public vendor references and recorded spike evidence establish the prior-art boundary; no new external package survey is claimed. No dependency can infer native ownership merely from selected model names.

## Architecture & Component Changes

Existing files are extended unless marked `[NEW]`. No whole existing artifact is superseded.

**Ledger rows:** `836-host-model-design-01`, `836-host-model-design-02`, `836-host-model-design-03`, `836-host-model-design-04`, `836-host-model-design-05`, `836-host-model-design-06`, `836-host-model-design-07`, `836-host-model-design-08`, `836-host-model-design-09`, `836-host-model-design-10`, `836-host-model-design-11`, `836-host-model-design-12`, `836-host-model-design-13`, `836-host-model-design-14`, `836-host-model-design-15`, `836-host-model-design-16`, `836-host-model-design-17`, `836-host-model-design-18`, `836-host-model-status-transaction`, `836-host-model-shared-bookkeeping`, `836-run-cost`, `836-billing-expansion`, `836-mandatory-launcher`, `836-retrospective-scans`, `836-historical-rewrites`.

### Database Migrations

None. Additive JSONL fields require no migration. Any later required installed-driver migration needs an owner decision based on exact code-read shape and rewrite count; this plan authorizes none.

### Caller and dispatch context

#### [MODIFY] `.bkit/core/engine/commands/lib.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts` and `.bkit/core/engine/ledgers/status.ts`

Keep `Invocation`, `InvocationEvent`, `status invocation`, `INVOCATION_FLAG` and `ctx.invocation` as the one call identity. Extend issuance/reconstruction/validation together for optional attribution provenance, effective configuration and parent/return relationships. Preserve runless audit/utility authority and stale, cross-worktree, scope and conflict refusals.

Native proof supplements that existing private receipt with an exact exposed native session/tool selector, command/workspace relation and live process marker when supported. It creates no alternate invocation file or issuer. Only fingerprints and safe provenance enter committed events. Receipt reconstruction cannot recreate missing raw native proof: keep that linkage unavailable until independently revalidated. An engine-issued context proves bkit's declared call scope; it does not alone prove which native host/chat executed it.

Extend `hostChat` behind its existing caller to resolve bound native evidence, corroborated current-runtime declaration, unique bounded ancestry, then `unknown`. Equal-strength conflict yields unknown. Keep independently known platform when chat ownership is unavailable. Use only native ids for that established platform and causally proven command; reject inherited ids/nonces, rendered-source paths, newest markers and time/repository overlap. Read executable names/parent ids only, at most 16 ancestors and 250 ms, verify continuity and retain no arguments. No launcher environment cleanup.

#### [MODIFY] `.bkit/core/engine/render/models.ts`, lifecycle, renders, hooks and workflow sources in Reuse Inventory

Resolve installed role/gateway, configured override and known per-call override before issuance/spawn. Extend the existing invocation snapshot rather than write a second `agent-dispatch` record. A return references that invocation; a spawn without a proven child or return remains explicit incomplete configuration evidence. Cover normal, resume, no-plan, groups, retries, review re-asks, parallel dispatch and remediation routes without creating an invocation for a nonexistent spawn.

For Codex, retain the existing `fork_turns: "none"` render behavior for model overrides. A full-history fork can inherit the parent model despite a role pin: distinguish the configured pin, effective inheritance and host-reported model; none alone proves an observed call. Native host-owned reviewers marked `other: guardian` are not bkit-dispatched children without an issued invocation and causal child linkage.

The invocation-bound ledger append already supplies row-author attribution and refuses conflicting assertions. Task 7 preserves that behavior and corrects its diagnostic; Task 8 corrects the catalog instruction that currently tells every subagent to copy frontmatter `model:`. With an invocation, let the engine fill reported `by.model`, keep the pin in `by.configuredModel`, and leave unavailable reported models absent; the existing unbound fallback stays explicit. Do not promote author attribution to run-observed usage or adopt #995's broader unresolved Context choices.

Hook metadata uses only supported causal transport. Preserve one native JSON output, control-character safety, Antigravity deny-once/identical-retry semantics and consumer-owned driver regions. Exercise fresh and existing installs. If correct delivery needs a migration or unsupported host action, stop that route for the owner rather than silently overwrite a driver or count unknown-only support as completion.

### Evidence collection and persistence

#### [MODIFY] `.bkit/core/engine/commands/workflow/run-facts.ts` and `.bkit/core/engine/ledgers/telemetry.ts`

Add the schema, five narrow decoders and one acknowledged evidence fold. Keep exact gateway-qualified models and explicit child relations. Codex turn selection remains `session-record` until actual-call semantics are proven. Preserve useful partial readings when later sources fail or a bound is exhausted. A later success clears only the source/range it actually recovers. Distinct gaps and attempt/error/budget counts are separate and replay-safe. Engine and harvest timing classifiers change in the same task.

Task 1 adds validation for new complete-checkpoint shapes and consistent run/invocation linkage at their consuming boundary; the generic status parser remains permissive for legacy/unrelated rows. Reject incomplete declared-complete records, malformed ranges and mismatched linkage. Valid unknown/null sessions and old records retain byte-equivalent field round trips as companion assertions, rather than preservation-only red tests.

Retain the known Codex compressed-rollout fix: exact linked sources may be `.jsonl` or `.jsonl.zst`. Task 4 decodes the decompressed stream with carried model-selection and ownership context; Task 5 selects and reads a real linked compressed fixture through bounded acquisition. Compressed input and expanded bytes share the existing byte budget, records share the record cap, and decompression shares the child deadline. Corrupt/truncated or over-budget input retains prior valid facts and a sanitized partial gap; this permits no broader retrospective scan.

#### [NEW] `.bkit/core/engine/commands/workflow/model-evidence.ts`

Reuse reason (a): no shipped linked-source collector candidate exists. Use existing identity, operation replay and persistence owners. One child process shares 8 seconds total, 2 seconds per adapter, 256 candidates, 32 MiB source bytes, 10,000 model-bearing records and 1,000 normalized entries across all linked sessions/children. At the first exhausted bound retain valid facts and return partial/limited. At deadline terminate, allow 250 ms, then kill and reap. No deadline is enlarged to accommodate test load.

The parent owns symlink-safe scratch directories under repo `tmp/` (`0700`, files `0600`) and cleanup on success/error/timeout. Ownership ties to the existing invocation plus a private artifact ownership token, not another workflow identity. Reclaim only this feature's artifacts after proving the owner process dead; never another live invocation or a host store.

No live SQLite open occurs until its exact route proves coherent contents and unchanged database/WAL/SHM hashes and directory inventory, with absent/existing sidecars and concurrent checkpoints on Node 24.0.0 and current runtime. Generic `readOnly`, existing sidecars, coherent backup samples or copying a changing database/WAL pair are insufficient. A safe host export or proven immutable/coherent snapshot may qualify. Unproven routes remain disabled with `acquisition-unsupported`; preserve earlier facts. No permission changes or host checkpoint requests.

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/ledgers/journal.ts` and the status destinations inventoried in Task 6

Reuse `withTargetLock`, `appendHeld`, `writePrepared` and the existing private operation intent/receipt policy. `appendLine` remains a formatter. Use the existing target lock for predecessor checks and complete evidence appends; no separate source-lock or confirmation implementation. The collector calls the existing lock with at most 250 ms, bounded by its remaining total deadline, and uses the held append to avoid nested locking. Ordinary callers keep their established wait/error policies.

Validate the entire child result, re-read the acknowledged predecessor under that lock, reuse/reconcile the operation's prepared bytes and request hash, append and flush through the existing helper, then parse-confirm the expected complete record before advancing a disposable cursor. If another collector advanced the predecessor, recognize its acknowledged batch or recollect from it within the remaining budget. The existing strict request policy refuses the same operation with different bytes; changed facts use a deliberate new operation under the same invocation. Do not mint another replay store.

First attachment excludes earlier calls by trustworthy time or successfully captured baseline while carrying selection context. Failed baseline retains its uncovered interval. Resume uses the last acknowledged source position, not the current end. Source replacement/shrink invalidates its generation and retains unrecoverable gaps; stable event identities prevent duplication. Shared-chat overlap without explicit ownership stays session-scoped. Cache loss reconstructs only acknowledged progress. Failed, uncertain or truncated append never advances progress or rewrites old bytes.

The same target lock covers step append through commit or exact rollback, preserving prior acknowledged evidence and the current attempt. Order same-command journal writes outside the held region, and use held helpers within it. A refused commit removes only this transaction's exact suffix and leaves the retry to record one attempt. A checkpoint rolled back with that transaction is not acknowledged in the private cache. Only a successful commit carrying the checkpoint makes it portable; a local flush alone is not publication.

Task 6 owns the actual completed-step collector call in `steps.ts` as well as that transaction. It calls the existing coordinator directly with the already-issued invocation, without waiting for Task 7's public evidence command or effective-model resolver. Its real `steps finish` test must pass at the Group 2 gate. Keep low-level ledger/journal helpers independent of command-layer tests/steps; preserve the prior fix preventing a ledgers → tests → steps import cycle.

### Commit attribution and reporting

#### [MODIFY] Existing commit helpers, operation callers and committing prompt in Reuse Inventory

Extend shared Git trailer formatting/assertion in `ledgers.ts`; reuse the current invocation and existing action/operation context. Do not replace generic changed-hash action semantics with strict ledger-request semantics. Resolve the host of each newly authored operation, independently of the run-host union. Preserve existing commits.

Normalize only `bkit-host` to one lowercase allowlisted key/value, preserving subject/body, co-authors, unrelated trailers, CI semantics and stable final newline. Assert the final local message or exact CLI/printed MCP body immediately before submission. Cover scoped/step/bookkeeping/trigger/failure/handover/close/roadmap/landing/replay/resolution and remote squash. `bkit-ship-conflict-resolve.md` invokes committing `branches sync --merge` and must carry the current leaf invocation. Remote squash names its requesting workflow host, or unknown.

#### [MODIFY] Existing outcome, stats, analysis and harvest readers in Reuse Inventory

Close checkpoints before projecting optional `execution`. Restatement/CI enrichment preserves it. Stats reads outcomes only and distinguishes observed role models, session records, unverified configuration, partial coverage and legacy absence. Keep `by.model` as row author. The maintainer scanner remains unshipped.

#### [NEW] `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` and both build proof artifacts named in Reuse Inventory

Reason (a) applies to each listed new path: no collector contract suite or implemented host/remote proof record exists. Existing unit, command integration and real Git suites are extended for the other behaviors. Fixtures and prior spikes are not reported as observed feature behavior.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None. Existing `hostChat`, invocation issuance, confirmed append, operation replay, commit helpers and reporting are extended in place. The historical proposal for a new host-evidence module, duplicate dispatch identity, new append helper and separate operation context never became existing artifacts to delete. Their planned duplication is removed from this runbook; no deprecated parallel path is retained.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/jsonl.md` | Task 8 fixes invocation-aware row-author instructions and configured/reported model distinctions; Task 14 documents the final additive provenance/return/session/evidence/execution and replay contracts without restoring the conflict. |
| `.bkit/core/.bkit/cli.md` | Task 14 runs `pnpm cli:sync` from registered specs; existing invocation flags remain existing. |
| `.bkit/core/.bkit/workflows.md` | Tasks 8/10 update its workflow index with each source transport/commit edit; Task 14 completes the final verified contract. |
| `.bkit/instructions.md` | Tasks 8/10 change shared dispatch/context and fallback clauses in its repository-owned canonical home and syncs its workflow carriers. |
| `.bkit/core/.bkit/prompts.md` | Task 10 updates its conflict-resolver index for the actual committing leaf's input contract. |
| `.bkit/core/.bkit/providers.md` | Task 14 records versioned proven/unsupported entrypoint, native linkage and acquisition capabilities after Tasks 12/13. |
| `docs/architecture.md` | Task 14 records the existing context/append/replay owners, new bounded coordinator and private-versus-committed evidence boundary. |
| `docs/data-schema.md` | Task 14 records additive invocation/session/evidence/outcome fields and links their canonical detailed schema. |
| `docs/testing.md` | Task 14 records new suites, synthetic data, minimum-runtime/acquisition proof and actual host/remote procedures. |
| `docs/observability.md` | Task 14 records the full source-design reason-to-action table, safe correlation and current-gap versus attempt/error/budget counts. |
| `.agents/docs.md` | Existing topic rows cover these docs; Task 14 preserves their accuracy if a scope description changes. |

Planning decisions and exclusions are recorded during planning, with keys listed above. No build task writes or checks ledger rows. Edit shipped catalogs in their named sources; project documents are now project-owned (see `docs/architecture.md` § Project documents boundary). If an adopted document still has a managed block, put project additions below its `bkit:end`. Preserve other writers' provider-document edits. No new scheduled task or scheduling document applies.

## Rollback Strategy

Code-only — `git revert` is sufficient. Revert source, matching `dist/` and rendered payload together through the existing branch/review process. New optional records remain historical evidence; preserve old readable rows and avoid rewriting commits/ledgers. Disabling an adapter retains acknowledged facts and reports its gap. Do not roll back by changing a host store, deleting unowned private state or adding an unsafe acquisition path. There is no database deployment risk window.

## Agent Execution Runbook

One PR for the complete deliverable is sufficient. Groups express build order, not merge or release units. Each logic task lands its own tests and fixes tests it breaks. Existing unit filenames retain their current regression coverage; new real-boundary cases use the named Integration suites. Build orchestration keeps matching generated `dist/` with engine edits. No build task writes or checks a ledger row.

The former adjacent lifecycle and commit groups are one group: four tasks and 20 TEST FIRST tests. Groups 1-4 contain respectively 3/14, 3/22, 4/20 and 4/5 tasks/tests. Group caps are five tasks/25 tests; task caps are ten tests/three test files. Task 6 owns completed-step collection before the Group 2 gate; Task 7 produces model resolution before Task 8 consumes it. Tasks 12/13 gather authorized real-boundary proof; Task 14 performs the final capability documentation and one mirror refresh after proof-driven source corrections.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Evidence contracts, fold and caller identity

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Extend existing invocation, session and outcome contracts additively
  - **UPDATE:** `.bkit/core/engine/commands/lib.ts`: Extend Invocation attribution/linkage fields and its reconstruction contract without another issuer.
  - **UPDATE:** `.bkit/core/engine/ledgers/status.ts`: Extend InvocationEvent/session/evidence/return types and the existing parseStatusLines validation path for malformed new complete-checkpoint shapes and inconsistent linkage, keeping legacy/unrelated rows readable.
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.ts`: Add optional normalized execution and preserve existing author provenance.
  - **UPDATE:** `.bkit/core/engine/ledgers/status.test.ts`: Cover mixed legacy/new records and invocation-linked evidence.
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: Cover evidence meaning, privacy and bounds.
  - **READ:** `docs/architecture.md`: Preserve component ownership and file placement.
  - **READ:** `docs/technology.md`: Keep the approved runtime, built-ins and source-to-dist conventions.
  - **READ:** `docs/security.md`: Preserve metadata validation, private state and subprocess boundaries.
  - **READ:** `docs/testing.md`: Use the lowest sufficient tier and retain real boundary ground truth.
  - **READ:** `docs/data-schema.md`: Match current checkout and private receipt records.
  - **DONE WHEN:** New shapes represent the design's complete Data Model through the existing invocation identity, reject unsafe metadata, and all four named tests pass. Old rows remain unchanged, legacy absence remains not recorded, and configured/reported author metadata is never automatically promoted to run-observed execution.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/status.test.ts` `rejects malformed complete checkpoints while accepting valid unknown sessions` fails on the existing parseStatusLines path accepting a declared-complete checkpoint with missing batch fields, malformed ranges or invalid facts; companion assertions preserve valid unknown/null sessions, return linkage and complete fields without relying on a new import to fail
    - `.bkit/core/engine/ledgers/status.test.ts` `rejects inconsistent invocation run linkage while accepting legacy records` fails on the existing parseStatusLines path accepting a new checkpoint/return whose run or invocation linkage conflicts with its declared context; companion assertions preserve mixed legacy/new round trips and never fabricate a historical observation
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validates execution evidence without changing row author models` fails on basis/scope/coverage being conflated or by.model becoming a run model union
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `rejects private and malformed execution metadata` fails on raw locators, control characters, overlong models or unsupported evidence shapes being accepted

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Fold whole-run evidence and update both timing classifiers together
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.ts`: Add one run/invocation/source fold with conservative evidence scope, recovered ranges and separate fact/attempt totals.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: Cover union, retries, role distinctions and timing.
  - **UPDATE:** `scripts/harvest/bkit-harvest.mjs`: Change its observation classifier in the same task as engine MARK_ROWS.
  - **UPDATE:** `scripts/harvest/bkit-harvest.test.mjs`: Preserve exact classifier parity and elapsed-duration behavior.
  - **READ:** `docs/architecture.md`: Preserve component ownership and file placement.
  - **READ:** `docs/technology.md`: Keep the approved runtime, built-ins and source-to-dist conventions.
  - **READ:** `docs/security.md`: Preserve metadata validation, private state and subprocess boundaries.
  - **READ:** `docs/testing.md`: Use the lowest sufficient tier and retain real boundary ground truth.
  - **READ:** `docs/data-schema.md`: Preserve additive evidence and legacy absence.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** All five named cases pass; earlier facts survive later failures, only recovered ranges close gaps, replay/union does not inflate facts or attempts, and engine/harvest elapsed step totals remain unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `unions model facts across hosts roles switches and resumes` fails on earlier sessions, exact model names or role/evidence distinctions being lost
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `deduplicates facts batches and attempts under replay and union` fails on duplicate evidence or inflated attempt/error totals
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `resolves only acknowledged recovered coverage ranges` fails on failed or unrelated later reads erasing gaps or known observations
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `excludes execution observation events from step durations` fails on new return/evidence observations changing elapsed step totals
    - `scripts/harvest/bkit-harvest.test.mjs` `excludes new execution observations from harvest step durations` fails on new observations changing harvest durations or exact classifier parity diverging

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Establish the current caller through the existing invocation context
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.ts`: Extend hostChat behind its existing seam with causal evidence ordering and platform/chat separation.
  - **UPDATE:** `.bkit/core/engine/commands/lib.ts`: Validate/rebuild optional provenance with the existing receipt and exact INVOCATION_FLAG; never reconstruct lost native proof from a fingerprint.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: Enrich existing issuance with validated host/native proof and safe committed summaries.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: Cover pure resolution and malformed native inputs.
  - **UPDATE:** `.bkit/core/engine/commands/lib.test.ts`: Extend existing invocation refusal/reconstruction coverage.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: Add real process/receipt ownership checks with synthetic metadata.
  - **READ:** `docs/architecture.md`: Preserve component ownership and file placement.
  - **READ:** `docs/technology.md`: Keep the approved runtime, built-ins and source-to-dist conventions.
  - **READ:** `docs/security.md`: Preserve metadata validation, private state and subprocess boundaries.
  - **READ:** `docs/testing.md`: Use the lowest sufficient tier and retain real boundary ground truth.
  - **READ:** `docs/data-schema.md`: Keep native locators private and committed invocation fields safe.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** One engine-issued invocation remains authoritative for each call. Inherited ids, stale/cross-worktree scopes and unbound declarations cannot establish caller/chat ownership. Independently known platform survives missing chat proof; unknown is explicit. Named tests pass with at most 16 ancestors/250 ms, no process arguments and no new invocation receipt directory.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `rejects leaked host ids and unbound runtime declarations` fails on selecting an inherited chat or a visible skill as current caller proof
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `applies evidence precedence conflicts and platform chat separation` fails on guessing equal-strength conflicts or discarding a proven host without a chat
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `rejects malformed native selectors and unavailable handoffs` fails on unsafe path/query construction or unsupported selector transport being accepted
    - `.bkit/core/engine/commands/lib.test.ts` `preserves exact issued invocation authority with optional host provenance` fails on provenance permitting stale/cross-worktree scope or rebuilding absent native binding as verified
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `binds native caller evidence only to the exact issued invocation` fails on a real process/receipt mismatch, inherited nonce, symlink, concurrent chat or reused pid being accepted, or the ancestry budget being exceeded

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Native readers and acknowledged bounded checkpoints

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Extend narrow five-host metadata decoders
  - **READ:** `scripts/harvest/bkit-harvest.mjs`: Adapt current format knowledge without importing its broad scanner or acquisition policy.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.ts`: Decode only allowlisted linked Claude/Codex/OpenCode/Cursor/Antigravity model metadata and explicit child relationships. Feed decompressed linked Codex streams through the same decoder with carried selection context; distinguish native host-owned reviewers from bkit-issued children.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: Use synthetic in-memory format/version fixtures, including decompressed Codex continuation and host-owned reviewer metadata; Task 5 owns real compressed-file acquisition proof.
  - **READ:** `docs/architecture.md`: Preserve component ownership and file placement.
  - **READ:** `docs/technology.md`: Keep the approved runtime, built-ins and source-to-dist conventions.
  - **READ:** `docs/security.md`: Preserve metadata validation, private state and subprocess boundaries.
  - **READ:** `docs/testing.md`: Use the lowest sufficient tier and retain real boundary ground truth.
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** All six decoder cases pass, preserve exact gateway-qualified model ids, supported event boundaries and carried selection context, including a linked Codex compressed-stream continuation, and retain existing Claude/Antigravity context semantics. Selected models and unlinked events stay at their proven basis/scope. Host-owned reviewers are not invented bkit dispatches. Recognized lack of model capability is distinct from a failed read; Task 5 must pass its real compressed-file case before Group 2 completes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `decodes linked Claude model calls and child metadata` fails on losing explicit child relations or existing context semantics
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `keeps Codex selections session scoped without proven call semantics` fails on promoting a selected turn model or timestamp alone to actual run usage, losing carried context from a decompressed continuation, or counting a native other: guardian reviewer as a bkit-dispatched child without causal issuance
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `decodes exact OpenCode session and child model records` fails on including unrelated sessions or losing native gateway/model names
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `decodes Cursor positions without inventing run boundaries` fails on full-chat models becoming run-observed without a valid baseline
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `decodes Antigravity metadata with supported linkage only` fails on inventing run/agent ownership from an unlinked model field
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `reports format capability and rejects unsafe normalized models` fails on malformed/unsupported metadata becoming observed facts or failed reads becoming no-model-record

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Add bounded child collection using existing identity and persistence owners
  - **CREATE:** `.bkit/core/engine/commands/workflow/model-evidence.ts`: Coordinate exact linked sources, budgets, acquisition gates and parent-owned cleanup; include bounded linked `.jsonl.zst` selection/decompression using the existing Codex format decoder, never a broad scan. NEW reason (a), no shipped coordinator candidate.
  - **CREATE:** `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts`: Exercise real synthetic files, databases and child processes; NEW reason (a), no collector contract suite.
  - **READ:** `docs/architecture.md`: Preserve component ownership and file placement.
  - **READ:** `docs/technology.md`: Keep the approved runtime, built-ins and source-to-dist conventions.
  - **READ:** `docs/security.md`: Preserve metadata validation, private state and subprocess boundaries.
  - **READ:** `docs/testing.md`: Use the lowest sufficient tier and retain real boundary ground truth.
  - **READ:** `docs/observability.md`: Use safe diagnostics and preserve facts on collection failure.
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** All seven named Integration cases pass. Limits match Architecture, partial valid readings survive exhaustion/failure, and parent termination/cleanup stays within 8 seconds plus 250 ms grace. Real linked compressed Codex records retain model/ownership facts and carried context, with compressed/expanded bytes, records and decompression inside the same shared limits; corruption or exhaustion preserves prior facts and a partial gap. Each enabled acquisition route passes coherent-content and unchanged-footprint checks on Node 24.0.0 and current runtime; unproven live routes remain disabled.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` `shares all collection limits across linked sessions and children` fails on fanout multiplying bounds or a later failure discarding valid partial readings
    - `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` `kills reaps and cleans a hung collector within the deadline` fails on source work surviving the total budget and termination grace
    - `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` `creates private symlink safe artifacts and reclaims only dead owners` fails on loose permissions, path escapes or deletion of another live invocation's artifacts
    - `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` `cleans owned snapshots on success error timeout and recovered crash` fails on parent-owned snapshots being abandoned or private data entering diagnostics
    - `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` `refuses unproven live SQLite acquisition before opening the store` fails on generic readOnly, existing sidecars or a changing DB/WAL copy bypassing the acquisition gate
    - `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` `proves permitted SQLite routes coherent without source footprint changes` fails on changed DB/WAL/SHM hashes or inventory, incoherent concurrent samples, or use of an API unavailable on Node 24.0.0
    - `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` `reads linked compressed Codex rollouts within shared collection limits` fails on a real linked .jsonl.zst fixture being ignored, losing model/ownership or carried context, decompression escaping shared byte/record/deadline limits, or corrupt/truncated/oversized input erasing prior valid facts instead of returning a partial gap

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Integrate acknowledged checkpoints and all status writers with the existing target lock
  - **UPDATE:** `.bkit/core/engine/commands/workflow/model-evidence.ts`: Reuse target-lock/prepared-write/replay primitives; validate and parse-confirm full batches before cursor changes.
  - **UPDATE:** `.bkit/core/engine/ledgers/status.ts`: Extend existing withTargetLock/appendHeld/writePrepared use for bounded evidence and status action writes; do not replace appendLine or add another append helper.
  - **UPDATE:** `.bkit/core/engine/ledgers/journal.ts`: Route engine-call status writes through the same boundary, preserving its nonfatal result policy and existing friction writer.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: Route its active-status append/reconciliation destinations through the existing held/locked helpers; preserve unrelated outputs, prior operation semantics and caller errors.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runtime.ts`: Route its active-status append/reconciliation destinations through the existing held/locked helpers; preserve unrelated outputs, prior operation semantics and caller errors.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.ts`: Route its active-status append/reconciliation destinations through the existing held/locked helpers; preserve unrelated outputs, prior operation semantics and caller errors.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: Route its active-status append/reconciliation destinations through the existing held/locked helpers; preserve unrelated outputs, prior operation semantics and caller errors.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.ts`: Route its active-status append/reconciliation destinations through the existing held/locked helpers; preserve unrelated outputs, prior operation semantics and caller errors.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/prs.ts`: Route its active-status append/reconciliation destinations through the existing held/locked helpers; preserve unrelated outputs, prior operation semantics and caller errors.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runs.ts`: Route its active-status append/reconciliation destinations through the existing held/locked helpers; preserve unrelated outputs, prior operation semantics and caller errors.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: Route its active-status append/reconciliation destinations through the existing held/locked helpers; preserve unrelated outputs, prior operation semantics and caller errors.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.ts`: Route its active-status append/reconciliation destinations through the existing held/locked helpers; preserve unrelated outputs, prior operation semantics and caller errors.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.ts`: Route its active-status append/reconciliation destinations through the existing held/locked helpers; preserve unrelated outputs, prior operation semantics and caller errors.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/ledgers.ts`: Route its active-status append/reconciliation destinations through the existing held/locked helpers; preserve unrelated outputs, prior operation semantics and caller errors.
  - **READ:** `.bkit/core/engine/commands/workflow/decisions.ts`: Preserve the already-confirmed appendStatusRows path and avoid nested locking.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: Invoke completed-step collection directly through the existing coordinator and issued invocation before the protected step append/commit. Hold the same target lock through append, commit and exact rollback, with journal activity outside the held region and checkpoint/cache order explicit. This call site lands here, without depending on Task 7's later public command/model resolver.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts`: Cover the full acknowledgement and crash/replay matrix.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts`: Exercise real refused commit, concurrent writers and successful portable checkpoint ordering.
  - **READ:** `docs/architecture.md`: Preserve component ownership and file placement.
  - **READ:** `docs/technology.md`: Keep the approved runtime, built-ins and source-to-dist conventions.
  - **READ:** `docs/security.md`: Preserve metadata validation, private state and subprocess boundaries.
  - **READ:** `docs/testing.md`: Use the lowest sufficient tier and retain real boundary ground truth.
  - **READ:** `docs/data-schema.md`: Retain existing invocation/operation authority and additive evidence.
  - **READ:** `docs/observability.md`: Distinguish persistence failures, unknown effects and recoverable gaps.
  - **DEPENDS ON:** 2, 5
  - **DONE WHEN:** All nine named Integration cases pass at the Group 2 gate, including the actual steps finish collector call and successful checkpoint-bearing commit. Ordinary status writers cannot interleave evidence bytes or the step transaction. Existing operation intents reconcile interrupted exact bytes; no new replay store exists. Complete flushed/parsed acknowledgement precedes cache advancement; uncertain/truncated writes preserve prior progress and repair policy. Refused commits preserve acknowledged facts and attempt identity, retry once, and do not deadlock the journal. Successful commits include the checkpoint before portable durability is reported. The low-level ledger/journal modules do not introduce the prior ledgers/tests/steps import cycle.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` `replays after crash before append and rebuilds after append before cache` fails on skipped/duplicated facts across either crash boundary or private-cache reconstruction
    - `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` `does not acknowledge uncertain truncated or malformed writes` fails on advancing a cursor, silently rewriting history or bypassing exact request replay after uncertain persistence
    - `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` `serializes competing collectors and ordinary status writers` fails on interleaved/lost rows or stale predecessor acknowledgement while real journal/runtime/counter/test/challenge/invocation/reconciliation writers contend, or collector lock wait exceeding 250 ms
    - `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` `distinguishes first attachment failed baseline and same source resume` fails on counting pre-attachment calls, erasing the initial gap or resetting a resumed cursor to source end
    - `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` `recovers source replacement with stable identities and carried model context` fails on trusting stale generation, losing model-selection context or hiding unrecoverable truncated ranges
    - `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` `keeps overlapping workflow and dispatch events ambiguously scoped` fails on counting time-overlapping calls in two runs without explicit ownership
    - `.bkit/core/engine/commands/workflow/model-evidence.integration.test.ts` `preserves acknowledged progress when private caches disappear` fails on invalidating persisted facts or inflating attempt totals after cache loss
    - `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` `rolls back a refused step commit while evidence and journal writers contend` fails on advanced attempt, lost acknowledged facts, duplicate retry row, tail-only repair or same-command deadlock
    - `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` `commits completed step checkpoints before reporting portable evidence` fails on the real steps finish call omitting collection, a successful step commit missing its checkpoint, or local flush being reported as committed durability; exercise the actual call site before Group 2 passes

<!-- bkit:task 6 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Lifecycle, dispatch and commit operation attribution

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Integrate lifecycle collection and produce effective dispatch resolution
  - **UPDATE:** `.bkit/core/engine/render/models.ts`: Resolve effective installed role/gateway plus explicit invocation overrides before dispatch, distinguishing configured role pins from inherited model behavior when full-history forks prevent overrides.
  - **UPDATE:** `.bkit/core/engine/render/models.test.ts`: Cover dispatch-time override precedence and unavailable configuration.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: Register evidence/return inputs on existing command specs; record every start/resume and collect bounded checkpoints before handover/failure/close.
  - **READ:** `.bkit/core/engine/commands/workflow/steps.ts`: Preserve Task 6's completed-step collection and protected transaction; remaining lifecycle wiring must not postpone or bypass it.
  - **READ:** `.bkit/core/engine/commands/workflow/ledgers.ts`: Preserve withInvocationBy model filling, configuredModel separation and explicit conflict refusal.
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.ts`: Correct writerProblem's frontmatter-only author-model guidance to explain invocation-supplied reported attribution and the unbound fallback, without changing writer authority or conflict refusal.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: Cover real command lifecycle using the same issued invocation and synthetic native metadata.
  - **READ:** `docs/architecture.md`: Preserve component ownership and file placement.
  - **READ:** `docs/technology.md`: Keep the approved runtime, built-ins and source-to-dist conventions.
  - **READ:** `docs/security.md`: Preserve metadata validation, private state and subprocess boundaries.
  - **READ:** `docs/testing.md`: Use the lowest sufficient tier and retain real boundary ground truth.
  - **READ:** `docs/data-schema.md`: Use the same existing invocation and additive session/return records.
  - **READ:** `docs/observability.md`: Preserve bounded collection and status failure distinctions.
  - **DEPENDS ON:** 3, 6
  - **DONE WHEN:** All six named cases pass. The effective-model interface exists before Task 8 consumes it; every actual dispatch snapshots configuration once into its invocation before spawn, distinguishing effective inheritance from a role pin. Start/resume always emits known or explicit unknown session state. Every specified collection boundary is reached while collection errors remain bounded/nonfatal, status-authority errors retain their existing policy, and prior-machine facts survive. Real append coverage preserves reported by.model when the configured pin differs, omits unavailable reported models, refuses conflicting assertions and receives invocation-aware guidance instead of an unconditional frontmatter instruction.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/models.test.ts` `resolves effective installed dispatch model and invocation override` fails on using a later registry reconstruction, ignoring a known runtime override, or presenting a role pin as the effective model when a full-history fork inherits its parent
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `records every start and resume with known or explicit unknown identity` fails on missing session row, wrong active run or inherited host attribution
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `snapshots effective dispatch configuration and explicit return boundaries` fails on duplicated call identity, late configuration lookup or invented child/return linkage
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `checkpoints completed steps cooperative handover failure and close` fails on omitting a lifecycle boundary or describing uncommitted checkpoints as remotely durable
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `continues lifecycle on bounded collection failure while preserving prior facts` fails on failed host reads blocking close or erasing valid cross-machine/partial evidence
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `gives invocation aware author guidance and preserves configured override appends` fails on the real append diagnostic recommending only frontmatter model instead of invocation-supplied attribution; companion real appends retain reported by.model distinct from configuredModel, unavailable-model omission and explicit conflict refusal

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Carry the issued invocation and effective configuration through all host routes
  - **UPDATE:** `.bkit/core/engine/render/hosts.ts`: Extend existing host-specific transforms for supported current-runtime context.
  - **UPDATE:** `.bkit/core/hooks/antigravity-hook.js`: Preserve shared native envelope/deny-retry semantics while exposing only supported causal metadata.
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs`: Integrate supported metadata inside the current managed plugin region; preserve SessionStart and fallback behavior.
  - **UPDATE:** `.bkit/core/.claude/hooks/bkit-preflight.sh`: Preserve one-JSON output and add only causally supported native metadata.
  - **UPDATE:** `.bkit/core/.cursor/hooks/bkit-preflight.sh`: Preserve control-character-safe native output and supported metadata.
  - **READ:** `.bkit/core/.codex/hooks/bkit-rules.cjs`: Preserve native session and parent-id limitations; a startup advisory is not command proof.
  - **READ:** `.bkit/core/.opencode/plugin/bkit-rules.js`: Preserve current 1.x/2.x tool/event contracts and consumer-owned driver.
  - **READ:** `.bkit/core/hooks/session-rules-advisory.js`: Reuse the current shared advisory boundary without a new session marker.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: Extend existing invocation transport through every actual normal/resume/retry/group/remediation/re-ask spawn without a second dispatch record.
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: Extend existing invocation transport through every actual normal/resume/retry/group/remediation/re-ask spawn without a second dispatch record.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Extend existing invocation transport through every actual normal/resume/retry/group/remediation/re-ask spawn without a second dispatch record.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: Extend existing invocation transport through every actual normal/resume/retry/group/remediation/re-ask spawn without a second dispatch record.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: Extend existing invocation transport through every actual normal/resume/retry/group/remediation/re-ask spawn without a second dispatch record.
  - **UPDATE:** `.bkit/core/workflows/bkit-auto.md`: Extend existing invocation transport through every actual normal/resume/retry/group/remediation/re-ask spawn without a second dispatch record.
  - **UPDATE:** `.bkit/instructions.md`: Change repeated dispatch/context wording only in its canonical shared clause and sync its carriers.
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: Fix the unconditional frontmatter-model instruction in Who Wrote It. Invocation-bound authors let the existing engine fill reported attribution, keep configured pins separate, and preserve the explicit unbound fallback; resolve the supplied author-model conflict without expanding into #995's wider Context redesign.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: Update its workflow index in the same change.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: Audit each actual spawn and supported lifecycle context path.
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: Test host-rendered context independently of a visible skill's path.
  - **UPDATE:** `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`: Drive rendered hooks and fresh/existing install fixtures with synthetic envelopes and real subprocess output.
  - **READ:** `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts`: Preserve existing single-JSON, control-character and fail-closed preflight regression coverage.
  - **READ:** `docs/architecture.md`: Preserve component ownership and file placement.
  - **READ:** `docs/technology.md`: Keep the approved runtime, built-ins and source-to-dist conventions.
  - **READ:** `docs/security.md`: Preserve metadata validation, private state and subprocess boundaries.
  - **READ:** `docs/testing.md`: Use the lowest sufficient tier and retain real boundary ground truth.
  - **DEPENDS ON:** 7
  - **DONE WHEN:** All six named source/render/hook cases pass for five hosts. Every actual spawn has one pre-spawn effective invocation snapshot and required return/checkpoint transport. Invocation-aware authoring no longer instructs an overridden model to assert its configured pin as by.model; actual conflict refusal and row-author meaning remain intact. Existing Codex fork_turns: none/followup_task rendering and fresh/existing install driver ownership stay covered, with single JSON output and existing hook retry/control-character suites passing. Unsupported causal selectors stay unavailable. If a driver migration is necessary, report exact shape/rewrite count for owner approval; do not claim that route complete or silently perform one.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `records one issued invocation before every normal no plan group retry and remediation spawn` fails on a missing pre-spawn snapshot, second dispatch identity or collision between parallel calls
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `carries runtime context and checkpoints across every lifecycle route` fails on a handover/return route missing context or checkpoints
    - `.bkit/core/engine/render/hosts.test.ts` `renders runtime declarations independently of visible skill host` fails on rendered file location being treated as caller proof or managed runtime context being omitted
    - `.bkit/core/engine/render/hosts.test.ts` `preserves effective dispatch overrides and unsupported native selector capability` fails on guessing unavailable configuration, dropping existing Codex fork_turns: none/followup_task rendering, confusing an inherited model with a configured override, or claiming a session-wide hook proves a later command
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `transports supported native metadata without changing hook decisions or consumer drivers` fails on missing causal metadata on a supported route, extra or invalid JSON output, changed deny/retry semantics or overwritten existing-install driver logic
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `instructs invocation bound authors to preserve reported and configured model distinctions` fails on the receiving catalog/shared-context instruction still requiring an invocation-bound author to copy frontmatter model into by.model; check both invocation-aware guidance and the explicit unbound fallback, not an exact replacement sentence

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Normalize and assert the lowercase trailer in the shared commit helpers
  - **UPDATE:** `.bkit/core/engine/commands/workflow/ledgers.ts`: Add one Git-based bkit-host formatter/assertion to existing scoped/bookkeeping/trigger helpers using current invocation/action context.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts`: Assert actual local Git messages and replay/request policy with real temporary repositories.
  - **READ:** `docs/architecture.md`: Preserve component ownership and file placement.
  - **READ:** `docs/technology.md`: Keep the approved runtime, built-ins and source-to-dist conventions.
  - **READ:** `docs/security.md`: Preserve metadata validation, private state and subprocess boundaries.
  - **READ:** `docs/testing.md`: Use the lowest sufficient tier and retain real boundary ground truth.
  - **READ:** `docs/deployments.md`: Preserve commit, CI marker and publication behavior.
  - **DEPENDS ON:** 3
  - **DONE WHEN:** All three named Integration cases pass. New operation messages contain exactly one lowercase allowlisted bkit-host, including explicit unknown, and repeated formatting is byte-identical. Subject, body, co-authors, unrelated trailers, final newline and CI behavior are preserved. Existing invocation/action/operation IDs are reused and their strict-versus-generic replay policy remains intact. Shared helpers preserve the ledger/journal dependency direction and do not close a ledgers/tests/steps command-layer cycle.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` `normalizes duplicate case variants to one lowercase operation host trailer` fails on duplicate/mixed-case host keys or borrowed run-host attribution
    - `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` `keeps host trailer formatting byte idempotent with unrelated message content` fails on subject/body/co-author/other-trailer/CI/final-newline drift
    - `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` `asserts final local messages and emits explicit unknown for unresolved caller` fails on missing/invalid final trailer reaching git commit or another operation replay mechanism being introduced

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Propagate operation attribution through every committing and remote payload path
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.ts`: Carry the current issued invocation through its local/remote commit surface; assert the final message/exact submitted or printed body while preserving existing authority and matching-head checks.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/prs.ts`: Carry the current issued invocation through its local/remote commit surface; assert the final message/exact submitted or printed body while preserving existing authority and matching-head checks.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runs.ts`: Carry the current issued invocation through its local/remote commit surface; assert the final message/exact submitted or printed body while preserving existing authority and matching-head checks.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/roadmap.ts`: Carry the current issued invocation through its local/remote commit surface; assert the final message/exact submitted or printed body while preserving existing authority and matching-head checks.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: Carry the current issued invocation through its local/remote commit surface; assert the final message/exact submitted or printed body while preserving existing authority and matching-head checks.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: Carry the current issued invocation through its local/remote commit surface; assert the final message/exact submitted or printed body while preserving existing authority and matching-head checks.
  - **UPDATE:** `.bkit/instructions.md`: Change the workflow-gh-fallback shared clause to transport the exact normalized nonempty merge body; sync its carriers.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: Carry direct commit context and the shared exact CLI/MCP message body through ordinary/failure/close paths.
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: Carry direct commit context and the shared exact CLI/MCP message body through ordinary/failure/close paths.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Carry direct commit context and the shared exact CLI/MCP message body through ordinary/failure/close paths.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: Carry direct commit context and the shared exact CLI/MCP message body through ordinary/failure/close paths.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: Carry direct commit context and the shared exact CLI/MCP message body through ordinary/failure/close paths.
  - **UPDATE:** `.bkit/core/prompts/bkit-ship-conflict-resolve.md`: Pass the current leaf invocation into the existing committing branches sync --merge boundary.
  - **READ:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: Preserve the existing no-commit leaf contract; no parallel direct commit path.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: Update changed workflow index rows in the same task.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: Update the conflict-resolver input/commit-transport contract in its index.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts`: Cover all local commit surfaces and exact CLI/MCP payloads using real local Git and offline command transport fixtures.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: Verify every rendered fallback carries the exact body.
  - **READ:** `docs/architecture.md`: Preserve component ownership and file placement.
  - **READ:** `docs/technology.md`: Keep the approved runtime, built-ins and source-to-dist conventions.
  - **READ:** `docs/security.md`: Preserve metadata validation, private state and subprocess boundaries.
  - **READ:** `docs/testing.md`: Use the lowest sufficient tier and retain real boundary ground truth.
  - **READ:** `docs/deployments.md`: Preserve matching-head, branch/publication and CI marker contracts.
  - **DEPENDS ON:** 8, 9
  - **DONE WHEN:** All five named cases pass and every source-design Commit surface has actual local message or exact offline payload evidence. Newly authored landing/replay/resolution commits name their current operation; existing carried commits retain attribution. CLI/MCP payloads preserve subject, matching-head, CI behavior and unrelated trailers. The actual committing leaf is covered, no empty-body fallback remains, and every final message/body is asserted immediately before submission.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` `attributes step scoped bookkeeping trigger failure handover roadmap and close commits` fails on any local surface omitting or borrowing operation attribution
    - `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` `attributes throwaway landing replay and resolution to the current operation` fails on copying a source trailer or inferring host from worktree location
    - `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` `preserves exact trailer bodies through PR CLI and MCP fallback payloads` fails on empty/different bodies, changed subject, lost matching-head or requesting-host attribution
    - `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts` `refuses malformed final local and remote messages before publication` fails on last-minute altered message bypassing the shared assertion
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `transports the exact normalized MCP merge body in every host workflow` fails on a rendered fallback using an empty body or dropping current operation context

<!-- bkit:task 10 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Reporting, boundary proof and final documentation

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Project acknowledged evidence into close outcomes, stats and harvest consistency
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.ts`: Project the acknowledged evidence fold and retain execution on restatement.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: Construct execution only after the final bounded checkpoint.
  - **UPDATE:** `.bkit/core/engine/commands/analysis.ts`: Build per-run figures from outcomes only.
  - **UPDATE:** `.bkit/core/engine/commands/stats.ts`: Render observed role models, session records, unverified configuration and honest coverage/legacy absence.
  - **UPDATE:** `scripts/harvest/bkit-harvest.mjs`: Align execution consistency projection while retaining its unshipped scanner boundary.
  - **UPDATE:** `.bkit/core/engine/commands/stats.test.ts`: Cover new pure report projection and safe outcome-only inputs.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: Cover real close plus CI restatement round trip.
  - **UPDATE:** `scripts/harvest/bkit-harvest.test.mjs`: Cover consistency for synthetic execution outcomes.
  - **READ:** `docs/architecture.md`: Preserve component ownership and file placement.
  - **READ:** `docs/technology.md`: Keep the approved runtime, built-ins and source-to-dist conventions.
  - **READ:** `docs/security.md`: Preserve metadata validation, private state and subprocess boundaries.
  - **READ:** `docs/testing.md`: Use the lowest sufficient tier and retain real boundary ground truth.
  - **READ:** `docs/data-schema.md`: Keep optional execution compatible with existing outcome rows.
  - **READ:** `docs/observability.md`: Expose safe range coverage and separate attempt counts.
  - **DEPENDS ON:** 2, 7
  - **DONE WHEN:** All five named cases pass. Real close writes execution from acknowledged evidence; restatement/CI enrichment retains it. Stats opens no private host source and distinguishes legacy not-recorded, explicit unknown and partial ranges. Observed role models, selected/session models and configured fallbacks stay separate, harvest consistency matches, and the existing timing-parity tests remain passing.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/stats.test.ts` `reports execution per run from outcomes without private host reads` fails on private-file access or loss of observed/session/configured distinctions
    - `.bkit/core/engine/commands/stats.test.ts` `distinguishes legacy not recorded from explicit unknown coverage` fails on fabricated historical unknowns or hidden partial intervals
    - `.bkit/core/engine/commands/stats.test.ts` `preserves exact model role and coverage attempt summaries` fails on alias merging, role loss or gap counts being confused with attempts
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `persists execution through close restatement and CI enrichment` fails on missing new close projection, lost cross-session evidence or private data in the outcome
    - `scripts/harvest/bkit-harvest.test.mjs` `keeps execution consistency aligned with outcomes` fails on harvest projection diverging from the engine's evidence meanings

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** Prove actual supported host entrypoints and native model capabilities
  - **CREATE:** `docs/plans/202611/logs/836-record-host-model/build-host-capabilities.md`: Record versioned sanitized actual-host ground truth; NEW reason (a), no implemented capability proof record exists.
  - **READ:** `docs/architecture.md`: Preserve component ownership and file placement.
  - **READ:** `docs/technology.md`: Keep the approved runtime, built-ins and source-to-dist conventions.
  - **READ:** `docs/security.md`: Preserve metadata validation, private state and subprocess boundaries.
  - **READ:** `docs/testing.md`: Use the lowest sufficient tier and retain real boundary ground truth.
  - **READ:** `docs/data-schema.md`: Inspect safe committed facts rather than raw private locators.
  - **READ:** `docs/observability.md`: Record evidence limits and incomplete intervals explicitly.
  - **DEPENDS ON:** 5, 6, 8, 11
  - **DONE WHEN:** The record maps every source-design entrypoint row to observed platform/session selection, direct/both-nesting/concurrent ownership and model call-versus-session capabilities, and proves a working required normal path on all five hosts. Every enabled database route has actual schema, minimum Node, coherent-content and unchanged-footprint evidence. Required unavailable or refused proof keeps this task incomplete; unknown-only support cannot clear acceptance. If proof requires a source correction, its owning earlier task changes/tests/gates are rerun before this task can pass.
  - **TEST FIRST:** n/a — @live (golden) host boundary proof. Use explicitly authorized synthetic sessions and allowlisted metadata; actual native session/event linkage and resulting status/outcome/stats are ground truth. Unavailable private records are not read or simulated as verified.

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** Prove real CLI and MCP resulting squash messages
  - **CREATE:** `docs/plans/202611/logs/836-record-host-model/build-remote-trailers.md`: Record sanitized submitted body, result SHA and inspected resulting message for each authorized disposable transport; NEW reason (a), local fixtures have no remote-result evidence.
  - **READ:** `docs/architecture.md`: Preserve component ownership and file placement.
  - **READ:** `docs/technology.md`: Keep the approved runtime, built-ins and source-to-dist conventions.
  - **READ:** `docs/security.md`: Preserve metadata validation, private state and subprocess boundaries.
  - **READ:** `docs/testing.md`: Use the lowest sufficient tier and retain real boundary ground truth.
  - **READ:** `docs/deployments.md`: Use the existing publication authorization and matching-head rules.
  - **DEPENDS ON:** 10
  - **DONE WHEN:** Both real CLI and MCP exercises on an explicitly authorized disposable remote target preserve subject/matching-head/CI behavior and yield exactly one lowercase allowlisted bkit-host naming the requesting operation. Result commits and inspected messages are recorded. Missing access or authorization keeps this task incomplete and triggers an owner decision; it authorizes no production/account write. Source corrections return to Task 10 with its tests/gates repeated.
  - **TEST FIRST:** n/a — @live (golden) remote API proof; the resulting remote commit message is the boundary-only signal.

<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** Finalize proof-based documentation and regenerate the distribution
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: Match verified schema, commands, current capability results and changed workflow/prompt contracts; generate the CLI region from specs.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: Match verified schema, commands, current capability results and changed workflow/prompt contracts; generate the CLI region from specs.
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: Match verified schema, commands, current capability results and changed workflow/prompt contracts; generate the CLI region from specs.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: Match verified schema, commands, current capability results and changed workflow/prompt contracts; generate the CLI region from specs.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: Match verified schema, commands, current capability results and changed workflow/prompt contracts; generate the CLI region from specs.
  - **READ:** `.bkit/instructions.md`: Preserve shared clause ownership and preview instruction sync before writing its carriers.
  - **UPDATE:** `docs/architecture.md`: Implement its Documentation Updates row from the proven final source behavior.
  - **UPDATE:** `docs/data-schema.md`: Implement its Documentation Updates row from the proven final source behavior.
  - **UPDATE:** `docs/testing.md`: Implement its Documentation Updates row from the proven final source behavior.
  - **UPDATE:** `docs/observability.md`: Implement its Documentation Updates row from the proven final source behavior.
  - **READ:** `.agents/docs.md`: Preserve the existing topic index.
  - **UPDATE:** `.agents/docs.md`: Keep topic scope rows accurate if the documented boundaries change.
  - **READ:** `docs/architecture.md`: Preserve component ownership and file placement.
  - **READ:** `docs/technology.md`: Keep the approved runtime, built-ins and source-to-dist conventions.
  - **READ:** `docs/security.md`: Preserve metadata validation, private state and subprocess boundaries.
  - **READ:** `docs/testing.md`: Use the lowest sufficient tier and retain real boundary ground truth.
  - **READ:** `docs/data-schema.md`: Keep the detailed field contract in its existing catalog home.
  - **READ:** `docs/observability.md`: Include all source-design reason-to-action rows and safe diagnostic correlation.
  - **READ:** `docs/deployments.md`: Preserve distribution/branch procedures without CI edits.
  - **DEPENDS ON:** 12, 13
  - **DONE WHEN:** Every Documentation Updates row is implemented after capability proof and any source corrections; descriptions separate observed behavior from unsupported/planned routes. Shared-instruction/index checks pass, pnpm cli:sync matches specs, pnpm build produces matching dist, and one final source-CLI upgrade refreshes installed copies. A fresh scratch consumer built/installed through node dist/cli.js has the documented five-host command/payload footprint and passes bkit check; an existing-install fixture preserves owned driver regions and receives managed changes. The deepest declared static/unit/integration gate remains intact and passes through the build workflow.
  - **TEST FIRST:** n/a — documentation, configuration and generated artifacts; behavior tests land with Tasks 1-11, and fresh/existing consumer checks inspect the generated distribution.

<!-- bkit:task 14 end -->

<!-- bkit:group 4 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** Every new file traces to its Reuse Inventory reason.
- [ ] **Extensions landed:** Existing invocation, append/confirmation and operation replay owners remain the single shared mechanisms.
- [ ] **No gate weakened:** Existing authority, host refusal, matching-head and publication checks remain intact.
- [ ] **Red before code:** Each planned Unit/Integration test has its red or existing-test update recorded before its logic task runs.
- [ ] **Tests unchanged:** Planned cases match the recorded red lines; a later change to an earlier test repeats its TEST FIRST ownership.
- [ ] **Unproven tests:** Only an owner-approved committed exception clears a planned test without proven red.
- [ ] **Gate 2 — Verified:** Every applicable item above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] Match every Derived Test Matrix row to its owning task's passing completion evidence.
- [ ] Preserve and fix existing tests affected by these changes; run the deepest declared local gate.
- [ ] Verify bounded sanitized diagnostics, partial evidence, private-artifact cleanup and all Documentation Updates.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** Every Documentation Updates row is implemented in its owning task.
- [ ] **Docs index accurate:** Existing topic rows match the final boundaries.
- [ ] **Gate 3 — Verified:** Every applicable item above is checked.

## Verification Plan

### Automated Tests

Planning verification is limited to repository/source inspection, successful canonical ledger read-back, matching manifest/lockfile specifiers, checked local CLI versions and the dependency-outdated report. No implementation, feature tests, live host reads or remote merge exercise ran in this refresh.

This review merge also ran `bkit tests plan-check` with existence refusal: zero plan problems and zero existence findings. That validates the plan's structure and named paths, not any planned feature behavior.

The supplied historical spike observed Codex executable lineage and exact native metadata/child-link fields on one desktop route, and four local trailer fixtures passed. Its causal command/session join and actual per-call model semantics were not proven. Generic SQLite read-only/backup acquisition was disproven by source SHM mutation/creation. The checkpoint protocol and remote transport/results were not executed there. These are evidence limits; every feature proof below is planned work.

- [ ] **Full Local Gate Suite:** The build workflow runs `pnpm bkit:gate:static-unit-integration` and `bkit check`, retains actual tier output and preserves the existing gate chain. Planning uses no machine test slot.
- [ ] **Unit:** Tasks 1-4/7/8/10/11 exercise new codecs, invocation/caller decisions, folds, native decoding, effective model resolution, source/render transport and outcome projection through their named cases.
- [ ] **Integration:** Tasks 3/5-11 exercise actual local process, native-envelope subprocess, private filesystem, SQLite, command, Git and close/restate boundaries. Assert source hashes/inventory, exact persisted rows, resulting commit messages and prepared replay bytes rather than only exit status.
- [ ] **Test Synchronization:** Each logic task fixes affected existing tests. Task 2 changes both timing classifiers together; Tasks 3/6/7 retain invocation authority, receipt replay and compatibility coverage; Task 8 retains Codex fork/followup and named hook/preflight suites; Tasks 9/10 retain matching-head/refusal, foreign-index preservation and generic-versus-strict replay checks. Keep those existing results visible in implementation evidence. Preserve the cycle-free ledger/journal boundary in shared-helper changes. Run `pnpm test:harvest` for the maintainer Node suite, retaining its actual result.
- [ ] **Minimum Runtime:** Every enabled acquisition API and storage route is proven on Node 24.0.0 and current runtime. Passing on the installed newer runtime or against newer typings alone is insufficient.
- [ ] **Actual Boundaries:** Tasks 12/13 retain actual host/native event and resulting remote-message evidence. Missing access, host refusal, unsupported causal selectors or safe acquisition leave the owning required task incomplete; fixtures do not replace them.
      Documentation and distribution evidence belongs to Task 14's DONE WHEN: generated contract checks, matching `dist/`, refreshed mirrors and inspected fresh/existing consumer footprints. File footprint alone does not prove a host capability.
- [ ] **Build Configuration:** Preserve `tsconfig.json` exclusion of `**/*.test.ts`, `tmp` and `.worktrees`; do not ship test-only/scratch/private evidence. New integration files follow the repository suffix convention.

There is no application database migration, browser/mobile UI, deployed-service smoke test or new CI workflow in this plan. The repository has no automated @live lane; required external/native proof is held in Tasks 12/13. A future CI lane needs an explicit owner decision. These verification boxes are advisory; the runbook's checkable DONE WHEN conditions govern completion.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** Applicable automated checks have their actual output or boundary evidence retained. This checklist is advisory and does not replace a runbook completion condition.

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** Unticked boxes here do not block approval or merge. Required boundary proof is already in Tasks 12/13.

- [ ] Start a synthetic workflow in a nested host, change model and dispatch a child; inspect safe session/invocation/checkpoint/outcome/stats records for proven versus configured/session evidence.
- [ ] Resume on another machine/host with earlier private stores unavailable; confirm acknowledged facts survive and missing intervals remain visible.
- [ ] Inspect ordinary, failure, landing, leaf resolution and remote squash messages for one lowercase operation-host trailer.
- [ ] Make a synthetic linked source unavailable, busy, unsupported or slow; confirm bounded completion preserves partial readings and reports safe reason/count information.

Stop this planning phase after the draft is written. The build phase supplies the planned tests and actual-boundary proof.
