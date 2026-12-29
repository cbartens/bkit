# Design Brainstorm & Ideas

Lens: Risk premortem — failure modes, scale, time, handover.

## Approach A — Prevent missing hosts with capability evidence ⭐ Recommended

Review each host-facing capability in the union of `{BASE}..HEAD` and release milestone issues against all five hosts, recording implementation evidence or a verified limitation for each, while adding the narrowly scoped Grok advisory through the existing checker.

**Recommendation:** Decision order step 6, **Quality code out**, prefers this approach because adjacent host results make an accidentally omitted host visible before the reviewer accepts a capability. Step 5 does not settle the choice: Approach B can expose integration failures more clearly. Step 2 preserves the existing three-reviewer footprint and severity contract; step 3 supersedes the older Cursor configuration decision with the newer field evidence in `design-input-1.md`.

**Boundary:** This is a review method inside the existing three release prompts, not a new engine, persistent capability database or five-host live-test service. The Grok advisory is shared by both approaches. Existing child features remain with their owners; #1041 item 8 stays a separate installation dependency. The draft acceptance scenario remains a manager assumption, not owner approval.

### Premortems

<!-- prettier-ignore -->
| Scenario | What breaks | Observability | Recovery |
| --- | --- | --- | --- |
| 10x scale | A large milestone overwhelms the review context; duplicate issues and changed paths consume the budget before less visible hosts are checked. A missing capability classification affects all five hosts at once. | Each reviewed capability names its originating changed path or milestone issue, all five host dispositions, and evidence. The report explicitly lists unreviewed inputs and missing milestone access. | Group repeated changes under their owning capability without dropping their source references. Resume the remaining capability set against the same base and head. Reconcile the completed set against both input lists before declaring coverage complete. |
| 6 months later | A documented host limitation becomes an unexamined exemption, or Grok changes the effective key while old fixtures remain green. An event-name allowlist can become a magic constant detached from its source. | Limitation claims point to their canonical section and supporting host/version evidence. Unknown Cursor event names, supported-but-unmatched Grok tools, and disabled hook entries are separate observations. | Recheck only evidence affected by a host or capability change. Replace disproven limitations at their canonical home and report any remaining unsupported behavior. Resolve conflicting Grok keys from evidence before fixing precedence in the checker. |
| On-call at 3am | The reviewer reports “Cursor hooks broken” without distinguishing whole-file rejection, unmatched `Shell`, disabled `cursor_hook_entries`, or missing agents. An unreadable Grok config appears indistinguishable from a healthy value. | A finding identifies host, affected behavior, exact location, observed failure, evidence and recovery action. The advisory names the selected config key without dumping file contents. Coverage uncertainty remains visible. | Repair the responsible surface: event schema, matcher, user prerequisite or agent loading. Rerun that behavior, then the affected parity review. The checker leaves user settings unchanged; unavailable evidence never counts as a verified limitation. |
| Author leaves | The next maintainer cannot tell which owner implements a gap, why Cursor lacks context metrics, or whether a “closed” child landed in the reviewed checkout. | The release report links capability evidence to the existing child issue or plan and names the reviewed head. Limitation explanations live in the provider/cloud/JSONL catalog, not only in a chat. | Follow the existing child ownership and inspect landed behavior. Keep #1041 item 8 outstanding until its owning work supplies evidence. Reconstruct missing facts from the code and canonical limitation sections instead of adopting historical issue status as proof. |

### Risk-mitigation guidance

- Give each host disposition one meaning: implemented with evidence, verified limitation with citation, confirmed gap, or unverified. A blank cell or inaccessible tracker is not a pass.
- Review all `outcome.context` host branches or their verified limitations. Cursor's lack of source measurements remains a documented omission; fabricated zeroes or inferred idle time do not satisfy parity.
- Exercise the audit against a deliberately missing host, a legitimate documented limitation, an unknown Cursor event and the distinct Grok hook prerequisites. These are review acceptance cases, not a proposal to build a new testing framework.
- Keep undocumented partial-host findings `HIGH`. Preserve independent `CRITICAL` findings and the existing `CRITICAL` → `HOLD` rule; a parity classification must not downgrade an independently severe defect.
- Test the Grok advisory with isolated config fixtures: current key, legacy key, absent config, non-ask values, wrong types, malformed content, and both keys present. Verify that obsolete Cursor `approvalMode` alone does not emit the new advisory. Settle precedence from the effective host behavior rather than a convenient fallback expression.
- Keep config contents, unrelated settings and credentials out of diagnostics. The requested behavior is detection only. Exact approval for editing `host-permissions.ts` remains a build prerequisite.
- Require the three reviewer copies to express the same coverage and severity rules. Locate their authoritative edit path before implementation; generic mirror-edit rules and these producer-only utility files need reconciliation in the design.

## Approach B — Prevent integration blind spots with host-by-host review

Run five explicit host passes over the same diff and milestone scope, then reconcile their findings by capability so each host's configuration, hooks, agent loading and telemetry are evaluated as a connected user experience.

**Trade-off:** Host passes better expose failures between otherwise valid pieces, such as a recognized event whose matcher never sees the host's tool. They repeat shared evidence and make omissions harder to compare until reconciliation. This approach stays within the existing three release reviewers and adds no new infrastructure.

### Premortems

<!-- prettier-ignore -->
| Scenario | What breaks | Observability | Recovery |
| --- | --- | --- | --- |
| 10x scale | Five passes repeatedly read shared changes and milestone text; later hosts receive a compressed or incomplete review. The fan-out is five reviews per capability. | Each host pass states its covered inputs and remaining gaps. Reconciliation exposes capabilities present in only some host reports and records repeated findings once with all affected hosts. | Share source references between passes, retain per-host outcomes and resume omitted inputs. A complete host summary still requires reconciliation against the original capability scope. |
| 6 months later | Each host checklist drifts independently; one keeps the obsolete Cursor file or treats a version-specific Grok failure as permanent. | The five passes cite the same canonical limitation sections and distinguish current observations from supplied historical field evidence. | Update the one canonical fact, then revisit every pass that relied on it. Keep both current and legacy Grok key fixtures tied to the evidence supporting their effective behavior. |
| On-call at 3am | A report has five versions of the same defect or conflicting conclusions, with no owner able to choose a fix. | Reconciled findings identify the common capability and host-specific reproduction. User-mode advisories remain separate from shipped hook defects and incomplete audit evidence. | Fix the shared source once, then repeat affected host checks. Route genuinely host-specific failures to their existing owner and retain unaffected evidence only when the relevant surface is unchanged. |
| Author leaves | A specialist's host knowledge disappears, and the next reviewer mechanically checks file presence instead of effective behavior. | Each host pass records the behavior being verified, the evidence needed and the limitation cited. A configuration file's existence alone cannot prove that the host loads it. | Re-run the documented behavior using approved isolated fixtures or existing field evidence. Report unverified behavior explicitly when the host cannot be exercised, rather than substituting another host's result. |

### Risk-mitigation guidance

- Apply the same severity, evidence, privacy, Grok-fixture and approval safeguards described for Approach A.
- Use one common list of capability obligations for all five passes. Add host-specific prerequisites as evidence, not independent copies of the product requirement.
- Reconcile host passes before writing the final verdict. A disagreement requires a named unresolved fact or stronger evidence, not majority voting.
- Keep runtime checks within available authorized environments. A release review must not silently become a request to edit home settings, obtain credentials or implement unfinished child work.

## Approach C — None

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Recommend capability-by-host evidence within the existing release review. | Five host passes followed by capability reconciliation. | Step 6, Quality code out: missing implementations are visible beside their peer results. Host passes remain useful for integration-sensitive evidence. Neither dominates all step-5 criteria. |
| Keep the three existing release reviewers and `HIGH` parity findings. | Add Cursor/Antigravity reviewer copies; make every parity gap hold the release. | Step 2: supplied owner decisions retain three internal reviewer copies and `HIGH`. Current prompts reserve `HOLD` for `CRITICAL` (`.claude/agents/utility-pre-release-check.md:126`, OpenCode `:124`, Codex `:113`). |
| Read Grok's documented current and legacy UI mode keys for the new advisory. | Implement the older Cursor `approvalMode` check. | Step 3 overrides step 2's `1143-cursor-approval-mode-allowlist-user-advisory` in `related-decisions.md`: the newer 2026-12-21 revision and supplied field evidence identify the effective Grok file and ignored Cursor file. |
| Preserve native host capabilities and verified limits. | Force identical mechanisms or remove functionality from stronger hosts. | Step 2: `build-on-the-host-feature-is-base-bkit-raises-weaker-hosts` in `related-decisions.md` retains native features and feasible additions. The supporting goal is Build on the host. |
| Keep child implementation ownership, especially #1041 item 8, separate. | Absorb tracker installation and other unfinished children into this change. | Step 1, scope discipline; the supplied input explicitly retains the installation dependency. A ledger row pointing at this umbrella does not prove delivery or transfer ownership. |
| Carry sensitive-file approval as open. | Treat draft acceptance or manager direction as owner consent. | Step 1: the newest input explicitly states exact approval is still required before editing `host-permissions.ts`. Design acceptance cannot grant that permission. |

## Cross-Approach Risks

- The scope word “gate” can imply a release hold, while the approved parity outcome is `HIGH` and the current verdict holds only on `CRITICAL`. The final design must state this plainly.
- Current and legacy Grok keys can disagree. Effective precedence, malformed-file behavior and diagnostic identity need a concrete contract before implementation; the issue only fixes the intended ask-mode advisory.
- Cursor hook schema validity does not prove Grok runs those hooks. Matchers, enabled hook entries and agent loading need distinct evidence.
- Existing child work can change during the design. Reconcile landed code and its tests at the reviewed head; issue closure and stale snapshot text are insufficient proof. No child completion is asserted by this brainstorm.
- Tracker installation remains subject to #1041 item 8 and its consumer-ownership boundary. Leave its deferral open until the owning change supplies acceptance evidence.
- A limitation must be verified and relevant to the behavior under review. Missing credentials or unavailable host access establish an evidence gap, not a host limitation.
- The obsolete Cursor decision remains marked active in the supplied decision snapshot. The final design must explicitly record the newer evidence that supersedes it so downstream work cannot revive it.
- This brainstorm uses the supplied issue/field-test snapshot, repository guidance and the existing release prompts. It does not claim fresh live-host validation, implementation, owner approval or branch landing.
