Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 5 deferral(s) from this run remain open

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202611/logs/836-record-host-model/plan-input-2.md` |
| plan-generate | - | - | 1 | `docs/plans/202611/logs/836-record-host-model/plan-v1-draft.md`, `docs/plans/202611/logs/836-record-host-model/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202611/logs/836-record-host-model/related-deferrals.md`, `docs/plans/202611/logs/836-record-host-model/related-failures.md`, `docs/plans/202611/logs/836-record-host-model/plan-related-issues.md` |
| plan-review | CONCERNS | 6 | 1 | `docs/plans/202611/logs/836-record-host-model/plan-review-1.md`, `docs/plans/202611/logs/836-record-host-model/plan-review-2.md`, `docs/plans/202611/logs/836-record-host-model/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202611/logs/836-record-host-model/plan-v2-reviewed.md`, `docs/plans/202611/logs/836-record-host-model/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202611/logs/836-record-host-model/plan-input-2.md` |
| plan-generate | - | 1 | `docs/plans/202611/logs/836-record-host-model/plan-v1-draft.md`, `docs/plans/202611/logs/836-record-host-model/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202611/logs/836-record-host-model/related-deferrals.md`, `docs/plans/202611/logs/836-record-host-model/related-failures.md`, `docs/plans/202611/logs/836-record-host-model/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202611/logs/836-record-host-model/plan-review-1.md`, `docs/plans/202611/logs/836-record-host-model/plan-review-2.md`, `docs/plans/202611/logs/836-record-host-model/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202611/logs/836-record-host-model/plan-v2-reviewed.md`, `docs/plans/202611/logs/836-record-host-model/plan-update-check.md` |

## Acceptance Scenario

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

## Open Questions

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

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #836
```

Or, to address the reasons first: `/bkit-plan #836`
