# Design Brainstorm & Ideas

Lens: Optimal trade-off — best long-term shape, legacy constraints set aside.

## Approach A — Review behavior across hosts with cited evidence ⭐ Recommended

Review each changed behavior across all five hosts, using the existing implementation, tests and canonical limitation documentation as evidence; keep mechanical checks in their existing engine and test owners.

**Decision order:** Step 6, **Quality code out**, decides between this approach and Approach C: checking the same behavior across hosts exposes omissions that independent host checklists can overlook. Approach C costs fewer prompt tokens, so neither dominates under step 5. Approach B would introduce an architectural scope change and is excluded from this change by step 1. The recommendation follows the existing owner decisions on severity, reviewer copies and feature ownership under step 2.

- **Complexity:** `MEDIUM`.
- **Extensibility:** A new feature adds a review obligation against Claude Code, Codex, Cursor, OpenCode and Antigravity. A host difference is explained by implementation evidence or a verified limitation in the existing canonical documentation. The release report holds the candidate-specific conclusions; it does not become a permanent capability database.
- **Risk:** A reviewer can accept a limitation too broadly or mistake a configuration file's existence for evidence that a host reads it. Require evidence for the specific capability, execution surface and tested host version. Cursor IDE and Grok Build need separate evidence within the Cursor assessment. An untested path stays unverified.
- **Maintenance:** Maintain one concise parity step in each of the three existing release reviewers and focused regression tests beside the behavior they check. Keep limitation facts in `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/cloud.md` and `.bkit/core/.bkit/jsonl.md`; the reviewer cites them. This avoids another catalog that can disagree with the code.
- **Friction vs ideal:** The existing release review already owns the release diff, clean-room installation, option matrix and report format. Its missing responsibility is explicitly reconciling every host-facing behavior in `{BASE}..HEAD` and the release milestone issues across the five hosts. Extend `.claude/agents/utility-pre-release-check.md`, `.opencode/agents/utility-pre-release-check.md` and `.codex/agents/utility-pre-release-check.toml` within their existing reporting contract. Separately, the approved Grok advisory requires a narrowly scoped extension of `.bkit/core/engine/checks/after/host-permissions.ts` and its tests, followed by the normal engine build. The current Cursor lookup defaults to JSON and `alignmentFindings` parses non-Codex inputs as JSON, so changing only the file path would not work. Exact sensitive-file approval remains open before implementation.

The audit covers the context-reporting obligation from `688-oos-1283-context-parity-gate`, unknown Cursor hook events, and Grok hook and agent compatibility. A valid Cursor event name does not prove a Grok matcher sees `Shell`, that `cursor_hook_entries` is enabled, or that `.cursor/agents` loads. The template fix stays with #1289; this issue adds the release review obligation. Undocumented partial-host behavior receives `HIGH`; it does not independently change the existing `SHIP` / `HOLD` rule. A separately discovered security defect retains its applicable severity.

Sources: `.claude/agents/utility-pre-release-check.md` § Process, steps 5, 11, 14 and 17; `docs/architecture.md` § Package boundaries; `.bkit/core/.bkit/providers.md` § Guardrails; `.bkit/core/engine/checks/after/host-permissions.ts:244`; `design-input-1.md` § Draft Acceptance Scenario and the supplied field-test revisions.

## Approach B — Declarative capability contract with generated checks

Describe each host capability, its supported execution surfaces and its evidence in one structured contract, then generate mechanical coverage checks and give the release reviewer only the semantic questions that remain.

- **Complexity:** `HIGH`.
- **Extensibility:** Adding a host or capability extends a contract rather than several lists. Deterministic checks could detect missing host branches, unsupported hook events and absent limitation references before a model reviews the release.
- **Risk:** A declaration can say that a capability exists while the runtime ignores its configuration. Static coverage cannot establish that hooks fire or that a particular host version loads agents. Versioned runtime evidence would still be needed.
- **Maintenance:** The contract, its validation, generators and evidence lifecycle become ongoing responsibilities. A sound end state would move facts out of existing documentation and derive the human-readable views from their canonical owner; retaining independent copies would violate **One home per fact**.
- **Friction vs ideal:** This would touch host rendering, installation, checks, documentation generation, tests and release review. It would replace several current ownership boundaries and might change how limitations are recorded. It is a long-term alternative, not an authorized migration for this issue. Step 1 excludes adopting it here: major and scope changes require the human. The existing capability register is a map of implementation ownership, not evidence of tested host support, so merely adding columns there would not establish the contract.

Sources: `docs/architecture.md` § Containers and Package boundaries; `docs/capabilities.md`; `.agents/rules.md` § Project Goals, **Engine over agents**, **Checks over instructions** and **One home per fact**.

## Approach C — Independent host checklists in the existing reviewers

Add a compact checklist for each host to the three release reviewers and retain the same focused Grok advisory extension as Approach A.

- **Complexity:** `LOW`.
- **Extensibility:** A new host gets another checklist. New behaviors must be reflected in every applicable checklist, making growth proportional to both hosts and features.
- **Risk:** Every checklist can appear complete while no reviewer asks whether all hosts implement the same new behavior. Checklist wording also tends to blur Cursor IDE and Grok Build, or preserve obsolete configuration guidance after a host changes.
- **Maintenance:** Few initial moving parts and fewer tokens per review, but repeated host lists require reconciliation whenever a feature changes. Existing canonical limitation docs remain authoritative.
- **Friction vs ideal:** This touches the same three reviewer files and Grok check surfaces as Approach A. It fits the current architecture, adds no persistent format and preserves existing verdicts. Its main cost is repeated editorial work and weaker detection of capabilities omitted from a checklist entirely.

Source: `.claude/agents/utility-pre-release-check.md` § Process, steps 11 and 14, already supplies the host-option and guardrail checks that this approach would expand.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Recommend Approach A for the remaining scope. | Independent host checklists; a new capability contract. | Step 6, **Quality code out**, favors comparing each behavior across hosts. Step 1 excludes adopting the broader contract without scope approval. |
| Keep the manager's Q1 draft acceptance assumption as the starting point. | Treat it as owner approval; replace the draft. | Step 3: the latest supplied revision and field evidence support its behavior. It remains a manager assumption and grants no sensitive-edit consent. |
| Read Grok's `[ui] permission_mode` and older `ui.approval_mode` for the specified `ask` advisory; keep user settings unchanged. | Implement the earlier Cursor `approvalMode` advisory. | Step 3 overturns the step 2 pointer `1143-cursor-approval-mode-allowlist-user-advisory`: the latest supplied #1283 revision and #1282 evidence identify `~/.grok/config.toml` and state that `~/.cursor/cli-config.json` is ignored. The current key's precedence when both Grok keys exist needs verified parsing semantics; this brainstorm does not invent them. |
| Preserve `HIGH` parity findings and the existing release verdict mapping. | Automatically hold a release for every parity gap. | Step 2: the recorded owner decision fixes `HIGH`; the existing reviewer holds for `CRITICAL`. This does not downgrade independently established security findings. |
| Review all five hosts from the three existing reviewer copies. | Add release reviewers for Cursor and Antigravity. | Step 2: the owner explicitly selected the three existing copies. The hosts audited and the hosts running the internal reviewer are different responsibilities. |
| Track #1041 item 8 separately without implementing or declaring it complete here. | Absorb its tracker installation changes or close its deferral through this review. | Steps 1 and 2: the accepted #1041 plan keeps it open for another plan after #1282. Its install ownership and the consumer-owned tracker configuration constraint remain separate. A `TRIAGED` deferral pointing at #1283 does not establish that the behavior shipped. |
| Keep other parity fixes with their existing feature owners. | Reimplement them under #1283. | Steps 1 and 2: the input forbids duplication. The release review checks current evidence and records gaps; it does not absorb #688, #1046, #985, #543, #787, #1234, #1192 or #1289. |
| Leave exact approval for editing `host-permissions.ts` open before build. | Infer consent from draft acceptance or the scope revision. | Step 1: the supplied revision identifies this sensitive file and requires exact approval. Design work can describe the read-only advisory without making that edit. |

Decision sources: `design-input-1.md` § Grill decisions, § Draft Acceptance Scenario and the issue revision dated 2026-12-21; `related-decisions.md` entries `1143-cursor-approval-mode-allowlist-user-advisory` and `688-non-claude-context-records-orchestrator-and-subagents`; `docs/plans/202612/1041-host-neutral-install-plan.md` § Open Questions & Assumptions, Q2.
