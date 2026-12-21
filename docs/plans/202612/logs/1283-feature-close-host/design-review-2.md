Verdict: CONCERNS

<!-- verdict:end -->

# Design Review

Lens: Operability — failure modes, observability, on-call ergonomics.

## Failure-Mode Enumeration

The new work extends a local release review and a read-only settings check. It adds no service, persistent state or automatic repair. Existing related features retain their implementation and recovery ownership.

<!-- prettier-ignore -->
| Flow | What fails | Detection and recovery | Blast radius |
| --- | --- | --- | --- |
| Candidate inputs | The release base, milestone query, runtime or configuration evidence is unavailable. | The report marks the affected coverage unverified and withholds a verified-clean claim. Reacquire the missing evidence and resume the candidate review. | Assurance for one release candidate; a missed defect could affect consumers of its affected hosts. |
| Review completeness | A large diff exhausts review context, duplicate origins hide a capability, or one host is skipped. | The temporary capability list retains origins, reconciles both input sets and records five dispositions. Resume the remaining list at the same base/head. | One candidate's review coverage. |
| Evidence freshness | Another change lands or a host version differs from the supplied field observation. | Bind evidence to the reviewed head, execution surface and version; recheck relevant changed source. Historical observations do not become fresh live results. | The affected host/version and candidate. |
| Cursor configuration | An unknown event makes the host reject its hook file. | The reviewer checks event names, target version and installed payload, then records the distinct failure. Repair remains with the existing template owner. | Consumers using the affected Cursor configuration. |
| Grok integration | `Shell` fails to match hooks, `cursor_hook_entries` is disabled, or `.cursor/agents` fails to load. | The reviewer records each cause separately with versioned evidence. Recovery requires the corresponding matcher, prerequisite or loading correction by its existing owner. | The affected execution surface and version; disabling hooks affects that user's sessions. |
| Context reporting | A host lacks a context branch, a measurement is unavailable, or a limitation is mistaken for zero usage. | Review the four recording hosts and Cursor's canonical limitation. Preserve unavailable values and report undocumented gaps. | Statistics and release assurance for the affected host. |
| Grok mode detection | The reader selects the wrong table/key, applies unverified legacy precedence or mistakes invalid input for a real mode. | Fixtures cover tables, types, both spellings and conflicts. The advisory reports only an established effective `ask` value; the precedence question remains open. | One user's mode advisory and unattended runs. No setting is changed. |
| Grok read/parse failure | The file is unreadable, malformed, wrongly typed or ambiguous. | The draft promises explicit uncertainty, but does not define the emitted diagnostic or recovery instruction. Current helpers silently skip failed reads and invalid objects. See OPTIONAL. An absent file is an expected non-warning case. | One user's check result; a missed prompting mode may leave later runs waiting for that user. |
| Configuration resource use | An accidentally oversized TOML file makes the synchronous read or parser consume excessive memory or time. | No input limit or distinct resource diagnostic is specified. The caller would first see a slow or failed check. See OPTIONAL. | One local check process or CI invocation. |

No new partially written application state exists in these flows. The retained advisory checklist is regenerated through the existing check path. The design does not repair hooks, change home settings or close a linked feature merely because its issue is closed.

## Observability Coverage

`docs/observability.md` § Scope describes files, terminal output, tracker records and CI evidence as the project's monitoring stack. It has no hosted collector or distributed tracing service. The existing release report and numbered advisory checklist are the appropriate primary signals here.

<!-- prettier-ignore -->
| Failure modes | Logs and `[Context]` prefix | Metric or counter | Correlation |
| --- | --- | --- | --- |
| Candidate inputs, completeness and stale evidence | The design specifies report dispositions and explicit incomplete coverage. It does not add a structured runtime failure log. Existing command failures remain with their command's diagnostic prefix. | Findings and host dispositions make per-review outcomes countable; no recurring failure counter is specified. | Resolved base/head, originating paths/issues, host, execution surface and observed version are explicit conceptual report fields. Tracker reads remain associated with the candidate assessment; no new trace span is proposed. |
| Cursor hooks and the three Grok integration failures | Separate findings retain defect, impact, fix, evidence and live-reproduction status. A new hook-runtime log is outside this design's audit-only responsibility. | Findings are counted by the existing report; no new hook-failure metric is specified. | Capability origins plus host/surface/version identify the affected integration. |
| Missing context reporting | The report distinguishes missing implementation from a cited limitation and unavailable measurements. No new log prefix is proposed. | Existing context data remains with its feature owner; this design adds review findings, not another telemetry producer. | Candidate, host and cited implementation/test or limitation. |
| Confirmed effective Grok `ask` | The existing `{ id, severity, detect, action }` checklist is the specified human signal. Raw settings and credentials are excluded. No additional structured log is specified. | One path-derived finding identity supports counting and avoids a separate metric store. No cumulative advisory counter is proposed. | The selected key, recognized value and configuration identity suffice for this single-process read; no cross-service span is needed. |
| Grok read/parse/type/conflict uncertainty | The precise diagnostic, prefix, identity and action are unspecified. Existing helpers do not supply the promised uncertainty signal automatically. | No separate unknown/skipped result count is defined. | A failure reason and configuration identity need to be retained without echoing file contents. See OPTIONAL. |
| Configuration resource use | No bounded-read or parse-budget failure signature is specified. | No skipped-for-size count is specified. | A local check invocation is sufficient; distributed tracing would add no useful context. See OPTIONAL. |

No new failure mode is established as `CRITICAL`: the new checks are read-only, manual inspection and review resumption remain available, and independently severe defects retain their existing release severity. Missing cumulative metrics therefore do not trigger the role's mandatory `CRITICAL` rule. The report does not claim complete structured-log coverage where only a human report is designed.

## On-Call Ergonomics

<!-- prettier-ignore -->
| Signal | Runbook and recovery | Noise control |
| --- | --- | --- |
| Undocumented partial-host capability | Existing finding fields identify location, impact, fix and live evidence. Route repair to the existing feature owner, then repeat the affected candidate checks. This needs reviewer judgment. | Deduplicate by capability while retaining every origin. `HIGH` alone does not produce `HOLD`; independently `CRITICAL` defects still do. No paging threshold is added. |
| Incomplete review evidence | The report must identify the unavailable evidence and leave the capability unverified. Reacquiring evidence and resuming the same candidate is safe; changed relevant source requires rechecking. | A transient tracker or runtime failure remains unavailable evidence rather than a false parity defect or a verified-clean result. The design does not add an alert retry loop. |
| Grok effective `ask` advisory | The payload names the setting and explains that the user can review it. The user decides whether prompting is intentional. bkit leaves settings untouched; rerunning the check is read-only and repeatable. | Missing files and recognized non-ask values are quiet. Correct precedence is required to avoid warning about an ignored legacy key. |
| Grok uncertainty or oversized input | The recovery payload is not specified. It should identify why the check was skipped, give a safe manual verification or rerun action, and preserve the result as unknown. | Define at most one bounded diagnostic per configuration per invocation. Avoid repeated messages for the same failed parse. See OPTIONAL. |

`Risks & Open Questions` covers unavailable field evidence, version drift, settings precedence, sensitive-edit approval and retained ownership. All three explicit questions have options on separate lines, a lettered recommendation and a default if unanswered. The uncertainty-diagnostic contract and configuration resource limit are the remaining gaps in that section.

## Operational Dependencies

- Extend the existing release-review report to retain five host dispositions, incomplete coverage and versioned evidence, and resume unfinished coverage at the reviewed candidate.
- Maintain canonical host-limit citations and revisit them when the target host surface or version changes.
- Maintain a short triage action for the new Grok advisory and its unknown/skipped outcomes in the existing checklist/diagnostic surfaces.
- Keep the behavior of the three existing internal reviewer copies aligned through the eventual authorized authoring path.

No new dashboard, paging alert, hosted collector or operational service is introduced. These maintenance and review duties are operational dependencies, not blockers.

## Verdict Reasoning

`CONCERNS`: the release report and advisory checklist fit the project's existing monitoring stack, candidate correlation is explicit, and the design provides recoverable handling for missing evidence and version drift. It preserves feature ownership and avoids automatic settings changes. Two local failure paths still need concrete detection and recovery contracts: uncertain configuration reads and excessive configuration input. Both have manual workarounds and are addressable within the proposed read-only checker.

The design's unresolved sensitive-edit approval and utility-authoring authority remain implementation prerequisites. This operability review grants neither. The chosen release severity mapping remains intact.

## CRITICAL

None.

## OPTIONAL

- **Specify how an unknown Grok mode is reported.** Define a bounded diagnostic with the existing owning `[Context]` prefix, a stable reason such as read/parse/type/conflict, one countable unknown result per configuration, and a safe manual-check or rerun action. Add that failure path to `Risks & Open Questions`; the current phrase “existing diagnostic conventions” does not identify an implementation that preserves this uncertainty.
  **Location:** `docs/plans/202612/logs/1283-feature-close-host/design-v1-draft.md:98`
  **Confidence:** likely
  **Evidence:** The draft distinguishes absence from malformed, unreadable and conflicting values but specifies only the confirmed-mode `PreflightFinding` shape. `.bkit/core/engine/checks/after/host-permissions.ts:83` collapses a failed read to `null`, `:88` collapses invalid objects to `null`, and `:322` skips a failed read. `docs/observability.md:109` defines bracketed subsystem prefixes; `:308` defines the checklist rather than an unknown-mode diagnostic.

- **Bound the new configuration read and parse work.** Specify an input-size limit and a non-blocking skipped/unknown outcome with a concise recovery message, so a large accidental file cannot monopolize the check process. Include this resource failure in the risks and verification cases without adding a monitoring service.
  **Location:** `docs/plans/202612/logs/1283-feature-close-host/design-v1-draft.md:98`
  **Confidence:** likely
  **Evidence:** The draft permits a complete TOML parser or compatible reader and reuses existing read/check patterns, but gives no input bound. The current `.bkit/core/engine/checks/after/host-permissions.ts:83` calls `readTextFile`; `.bkit/core/engine/shared/json.ts:26` reads the complete file synchronously. `docs/observability.md` requires observability not to block business logic. No oversized-file incident was reproduced in this review.

## OUT OF SCOPE

Implementation and recovery changes in the separately owned hook, context, idle-time, tracker-install and permission-policy features remain outside this review. Their runtime behavior is assessed here only as evidence consumed by the proposed release audit.

Utility authoring authority is an implementation-governance question rather than an operability finding. Discovery found only the three host-local utility copies under the searched payload/agent roots. `docs/decisions.jsonl:977` (key `1168-bkit-repo-links-point-at-core-sources`) calls those copies “hand-authored,” while the current `.agents/rules.md` § Repo Authoring imposes source-only edits. The orchestrator should reconcile that evidence with the draft's explicit authority question; this review does not infer approval or alter the utility files.
