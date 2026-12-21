# Design: Close remaining host parity gaps and review them before release

## Related Issues
- #1282 — Ship aligned smooth-run host settings across all five hosts (open in supplied snapshot) — https://github.com/cbartens/bkit/issues/1282

This is the prior-incident match in `related-issues.md`. Its field tests inform this design; its settings implementation remains separately owned. The sole native child supplied for #1283 is #1286, “Build: a rebuilt issue skips its coding; old task logs count as done” (closed), which is unrelated to host parity. Linked features below are dependencies or related owners, not newly inferred children. Snapshot states are not proof of delivery at the release candidate.

## Acceptance Scenario
Draft based on input Q1=A, recorded as a manager assumption under Decision order step 3. There is no settled owner answer in this run and no sensitive-edit consent. The scenario retains the supplied draft, with the evidence-completeness clarification recorded in Decisions.

### Narrative
As a release reviewer, I can see which changed behaviors work across Claude Code, Codex, Cursor, OpenCode and Antigravity, which have verified limitations, and which still lack evidence or expected behavior. As a Cursor CLI user, I receive an advisory when Grok’s user configuration requests approval, and my settings remain unchanged.

### Success Criteria
- All three existing release reviewers account for the union of changes since the release base and release-milestone issues across all five hosts, with no unexplained blank host result or omitted input.
- An undocumented partial-host capability receives a `HIGH` finding; that finding alone does not put the release on hold, and independently established security defects retain their applicable severity.
- Every host has evidence for context reporting or a cited, verified limitation; unavailable measurements remain unavailable rather than fabricated zeroes.
- The review distinguishes unknown Cursor hook events from Grok matcher, hook-enable and agent-loading failures, with evidence tied to the tested execution surface and version.
- `bkit check` reports the specified `host-user-permission-mode` advisory for Grok’s effective `[ui] permission_mode = "ask"` or legacy `approval_mode` equivalent, without interpreting obsolete Cursor `approvalMode` as that warning or writing user settings.

### Key Edge Cases
- A release diff and milestone issue describe the same behavior: one capability assessment retains both references and all five host results.
- A tracker query, host runtime or configuration read is unavailable: the report identifies the missing evidence and cannot list that behavior as verified clean.
- Cursor accepts an event but Grok’s `Shell` never matches its hook: schema validity does not establish execution. Disabled `cursor_hook_entries` and unloaded `.cursor/agents` are separate observations.
- Both Grok key spellings exist, disagree, have wrong types or occur in unrelated tables: effective host semantics need evidence before precedence is implemented.
- Another feature lands during review: evidence belongs to its reviewed head and must be rechecked when the relevant source changes.
- A closed issue or a `TRIAGED` ledger row has no candidate implementation: ownership and observed delivery remain distinct, especially #1041 item 8.

### Process Sketch
WHEN a candidate changes a host-facing behavior or includes it in the release milestone → THEN all five hosts have an evidence-backed disposition.
WHEN a host has a verified limitation → THEN the reviewer cites its canonical explanation and the applicable surface and version.
WHEN an undocumented host gap exists → THEN it receives a HIGH finding without changing the existing release verdict rule.
WHEN Cursor rejects an unknown event or Grok cannot execute a hook or load agents → THEN the reviewer identifies the distinct failure and its evidence.
WHEN review evidence is unavailable → THEN the report names incomplete coverage and withholds a verified-clean claim.
WHEN Grok’s effective user configuration requests approval → THEN the user sees an advisory and their settings remain unchanged.

## Out of Scope
- Reimplementing linked fixes: #1041, #1046, #985, #1143, #688, #543, #787, #1121, #1123, #1234, #1192 and #1289 retain their existing feature owners. This design reviews candidate delivery and owns the newly assigned Grok advisory, not those features’ remaining implementation.
- Tracker installation under #1041 item 8: its accepted plan explicitly keeps #1041 open for another plan after #1282 (`1041-host-neutral-install-plan.md:215`). Deferral `1041-codex-antigravity-tracker-mcp-install` remains with that work; a reference to #1283 transfers neither ownership nor proof of completion. Reconcile its proposed install writes with #1282’s consumer-owned tracker configuration before that work starts.
- Moving v6.5 work into v6.4, including #1258, #1167, #1130, #1200/#1201 and #983/#1010: preserve the supplied milestone boundaries and review their issue scope when applicable.
- New Cursor or Antigravity release-reviewer copies: the owner selected the three existing internal reviewers.
- A generated capability registry, new release service, persistent evidence store or public command: rejected alternatives would change architecture and duplicate existing fact ownership.
- Writing home settings, obtaining credentials, live destructive probes or changing permission policy: this scope detects and reports. Existing host access and supplied field evidence bound validation.
- Speculative pruning, dropped cloud preflight expansion and CLI GUI launchers: the supplied owner revisions exclude them.

These exclusions preserve existing scope and ledger records; no new follow-up implementation is proposed. The context-audit and Grok-advisory rows (`688-oos-1283-context-parity-gate`, `1143-cursor-grok-config-permission-mode-check`) remain in scope and can close only with their own delivery evidence. This draft does not close any ledger row.

## Reuse & Prior Art
<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| Review changed behavior across five hosts before release | `.claude/agents/utility-pre-release-check.md`, `.opencode/agents/utility-pre-release-check.md`, `.codex/agents/utility-pre-release-check.toml`; existing diff, milestone, guardrail and report steps | EXTEND | Add a parity obligation within the existing review and finding contract. Producer-only edit authority remains an approval question below. |
| Explain supported behavior and verified limits | `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/cloud.md`, `.bkit/core/.bkit/jsonl.md` | EXTEND | Cite each fact’s existing canonical home and correct only facts that new evidence disproves. |
| Warn about Grok’s user approval mode | `.bkit/core/engine/checks/after/host-permissions.ts`, `detectUserHostSettings`, `alignmentFindings`, adjacent `host-permissions.test.ts` | EXTEND | Add a distinct TOML read through the current read-only checker and finding shape, preserving existing JSON ask-rule behavior. |
| Catch repeatable parity regressions | Existing install/hook Vitest suites, `host-permissions.test.ts`, context-reporting owner tests | EXTEND | Add narrowly targeted behavioral fixtures where existing ownership permits; reuse child coverage rather than creating a parallel suite. |

Searches covered the checker, render/install sources, shared payload, existing utility agents and `docs/capabilities.md`. The capability register maps owners, not verified host support. There is no `NEW` component, dependency, store or migration in the proposed design. The existing Node.js, TypeScript and Vitest stack supplies execution and fixture isolation (`docs/technology.md` § Stack).

## Architecture
The recommendation extends two existing boundaries: internal release review and read-only post-install checks. Both continue to use existing report/checklist output. No runtime boundary changes (`docs/architecture.md` § Package boundaries).

The release reviewer builds a temporary capability list from `{BASE}..HEAD` plus release-milestone issues. Each entry retains its originating paths/issues and compares the same behavior across five hosts. Host-specific passes remain available for configuration, hooks, loading and telemetry integration; their conclusions reconcile into the capability assessment rather than becoming separate product requirements.

The three producer-only utility files currently contain the release reviewer. Search found no corresponding `utility-pre-release-check` source in `.bkit/core/prompts/`, shared payload or render/install ownership. The blanket source-only rule conflicts with editing those paths directly. The design preserves the intended three-file footprint but leaves its authoring authority open below; it does not silently create a renderer or permit mirror edits.

The Grok check belongs in `detectUserHostSettings`/`alignmentFindings`, before the non-Codex JSON-only path. A file-path substitution alone would fail because current Cursor handling parses JSON. Read the Grok TOML separately so existing Cursor JSON ask-rule checks and their overrides keep their current callers. Use the existing read/check and fixture-override patterns; do not repurpose the JSON override to change formats without inspecting its callers.

Canonical host facts remain in the provider, cloud and JSONL catalogs. Candidate findings remain in the existing release report. User-mode advisories use `PreflightFinding` and the existing checklist; raw user settings never enter logs or committed evidence (`docs/observability.md` § Advisory Checklist Output; `docs/security.md` § Trust boundaries and § Secrets).

## Data Model
No persistent schema changes. `docs/data-schema.md` identifies the existing checkout ledgers and private runtime records; none needs a new field or migration here.

The temporary review assessment has the following conceptual fields within the existing report:

<!-- prettier-ignore -->
| Field | Meaning |
| --- | --- |
| Capability and origins | User-visible behavior and every relevant changed path or milestone issue. |
| Candidate | Resolved release base and reviewed head. |
| Host and surface | One of the five supported hosts, plus IDE, CLI or cloud and observed version when relevant. |
| Disposition | Implemented with evidence; verified limitation with citation; confirmed gap; unverified. |
| Evidence | Implementation/test location, supplied dated field observation, or canonical limitation section; evidence kind stays explicit. |
| Finding or recovery | Existing finding fields and responsible feature owner, or the missing evidence needed to complete review. |

This is report content, not a new machine-parsed artifact. Keep the existing `severity`, `location`, defect, impact, fix and `reproduced live` fields. Supplied historical observations do not become fresh live reproductions.

The Grok advisory retains `{ id, severity, detect, action }`: a path-derived `host-user-permission-mode` identity, `advisory` severity, selected key and recognized value in `detect`, and a self-contained explanation of how the user can review the prompting setting in `action`. The action does not prescribe an unverified replacement mode or modify the file. Unrelated config, credentials and file contents are omitted.

## Components / Flows
**Release review:** Resolve the candidate scope, group duplicate origins by behavior, and record five host dispositions per capability. Reconcile the completed capability list against both input sets before reporting coverage complete. Large reviews can resume the remaining list at the same base/head; unreviewed inputs remain explicit.

For context reporting, inspect the four token-recording hosts’ orchestrator and subagent branches and Cursor’s verified omission. Current code already adds Claude Code’s main calls under `orchestrator` and shares host-role accounting (`run-facts.ts:1044` onward); this design does not rebuild #688. Canonical limitations must explain the actual missing measurement. Cursor idle time remains `null` where no per-call timestamps exist.

For Cursor hooks, review supported event names against the target version and the installed payload. Then assess Grok matcher coverage, the `cursor_hook_entries` prerequisite and agent loading separately. The supplied #1282 observation concerns Grok Build 2.0.25 and Cursor IDE 3.35.11. It establishes the ignored old config file and concrete failures, not a timeless host contract. The template repair remains #1289’s responsibility.

Current official [Agents Window hook documentation](https://docs.grok.com/build/agents-window/hooks) distinguishes `.cursor/hooks.json` with camelCase events from Terminal UI hook files with PascalCase events. It supports treating execution surfaces separately; it does not establish what the supplied older binary loaded. Newer runtime compatibility requires current evidence before claiming parity or a permanent limitation.

**Grok advisory:** Read only the user TOML at `~/.grok/config.toml` (or the checker’s isolated test input), recognize the `[ui]` keys, and emit the advisory for the effective string value `ask`. Keep absent files and recognized non-ask values non-warning. Wrong types, malformed content, read failures and conflicting keys cannot establish an effective mode; avoid a fabricated mode warning and preserve explicit uncertainty through existing diagnostic conventions. Exact effective precedence remains unresolved below. A complete TOML parse or an existing compatible section reader must honor comments, quoted values and table boundaries; a global text match is insufficient. No parser dependency is selected without first checking existing helpers and approved scope.

**Verification evidence:** Existing fixtures should cover current and legacy keys, both together, unrelated tables, missing/invalid inputs, non-ask values and unchanged settings. Review evidence should demonstrate an omitted host, a legitimate limitation, an unknown Cursor event and each Grok prerequisite. Reuse existing child regressions where they already prove the behavior. Future implementation retains normal engine rebuild, mirror refresh where applicable, fresh scratch-consumer dogfood and existing checks; this design run performs none of those implementation steps.

## Decisions
<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Recommend behavior-by-host evidence with focused regressions in current owners. | Independent host checklists; manual review alone. | Step 6, Quality code out: comparing the same behavior exposes omissions. Step 5 does not decide because separate host passes can find integration failures and manual-only review costs fewer initial changes. Checks over instructions supports repeatable regressions. |
| Preserve three internal reviewer copies and HIGH parity findings; CRITICAL alone yields HOLD. | Five reviewer copies; parity-specific release hold. | Step 2: supplied owner decision and current reviewer Process 17. Step 1 prevents lowering independently established security severity to HIGH. “Gate” means required audit coverage here, not a new verdict mapping. |
| Use Grok’s current and legacy UI keys for the new advisory; retire the obsolete Cursor-mode recommendation. | Read approvalMode in the old Cursor JSON file. | Step 3 overturns step 2 pointer `1143-cursor-approval-mode-allowlist-user-advisory`: latest #1283 revision and #1282 field evidence identify Grok TOML; `1143-guard-refuse-instead-plan.md:140` explicitly removes the old check. The snapshot marking that pointer ACTIVE is stale evidence. |
| Retain input Q1=A as a manager assumption. | Attribute acceptance to the owner. | Step 3: Grill decisions explicitly states assumed, not confirmed. No settled owner answer is departed from. |
| Clarify the draft’s first criterion and add incomplete evidence to edge cases/process. | Treat absent evidence as a documented limitation or completed review. | Step 6, Quality code out: all three lenses show that blank or inaccessible evidence can conceal missing behavior. The draft’s intended coverage, severity and read-only advisory remain intact. |
| Keep linked fixes and #1041 item 8 with their existing owners. | Absorb work or close ledgers from issue status alone. | Step 1, scope discipline, then step 2 accepted #1041 Q2. Its plan-sized installation work remains recorded under its existing deferral; this design does not invent a duplicate feature. |
| Preserve host-native mechanisms and verified limits. | Force identical hooks or lower every host to the weakest. | Step 2: `build-on-the-host-feature-is-base-bkit-raises-weaker-hosts` retains each native feature and feasible additions. |
| Reject a declarative registry and generated evidence platform for this scope. | Replace current fact ownership with a new architecture. | Step 1: major architectural/scope changes need human confirmation and are unnecessary to deliver the requested review/advisory. This is a rejected approach, not proposed deferred work. |
| Tie field evidence to versions and distinguish it from current official guidance. | Treat Grok 2.0.25 as current universal behavior. | Step 3: supplied observations and fetched official hook documentation cover different surfaces. Neither proves the other’s runtime behavior. |
| Leave sensitive-checker edits and utility-file authoring authority open. | Infer permission from design acceptance or existing #1143 approvals. | Step 1: exact sensitive approval and source-only authoring rules apply. The #1143 approval covers its narrowed change, not this new Grok reader. |

## Approaches Considered
<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| Extend existing reviewers with capability-by-host evidence and focused deterministic regressions | KEPT | Pragmatic A, optimal A and premortem A preserve current architecture while exposing missing behavior. Recommended by step 6, Quality code out. |
| Review each host as an integrated experience and reconcile by capability | KEPT | Premortem B remains a useful complementary review method for matchers, hooks, config and agent loading. It uses the same obligations and evidence, not separate competing conclusions. |
| Maintain independent host checklists or rely entirely on manual parity review | MERGED | Keep concise host prompts and judgment for semantic equivalence; focused regressions handle known repeatable failures. Alone these approaches leave avoidable reviewer omissions. Step 6, Quality code out. |
| Introduce a declarative capability registry with generated checks and evidence lifecycle | REJECTED | Step 1 excludes a new architecture and fact migration from the authorized remainder. |

Premortem safeguards apply to both kept approaches: reconcile coverage at scale, cite versioned limitations, separate failure causes and keep ownership recoverable from current artifacts.

## Trade-offs Accepted
- Comparing capabilities across five hosts costs more review context than independent short checklists. It makes an omitted host visible and avoids a second long-lived capability catalog.
- Optional host integration passes repeat some source reading. They catch valid-looking configurations that fail together; findings reconcile once per behavior with all affected hosts.
- Focused regressions add fixture maintenance and cannot establish live host behavior. They catch deterministic omissions earlier while the release reviewer retains semantic judgment.
- Keeping HIGH separate from HOLD means a release can retain a parity finding under the existing verdict contract. An independently CRITICAL defect still holds it.
- Reading Grok separately preserves existing JSON checker callers but adds one format-specific path. Its parsing contract and exact edit approval must be settled before implementation.

## Risks & Open Questions
- **Approval to add the read-only user-mode check remains open.** The requested scope is detection with isolated fixtures and no permission-policy changes; the sensitive implementation file is `host-permissions.ts`.
  A) Owner grants exact approval for the Grok reader and adjacent tests — permits the scoped advisory implementation.
  B) Continue with release-review work and leave the advisory pending — delays one acceptance criterion.
  Recommended: A, step 1, because the scope revision assigns this check but explicitly reserves sensitive-file consent. The orchestrator must obtain the owner’s answer; this draft cannot grant it.
  Default if unanswered: do not edit the sensitive file and do not claim the complete feature has shipped.

- **The approved review footprint needs a lawful authoring path.** Only the three internal utility files were found; generic rules require edits in canonical sources and prohibit editing host mirrors.
  A) Owner confirms these three producer-only utility files may be maintained directly for this change — preserves the requested footprint with a narrow explicit exception.
  B) Owner approves canonical source/render ownership first — adds architecture and scope to resolve the general mismatch.
  Recommended: A, step 1, as the narrowest explicit resolution of the rule conflict; repository discovery under step 3 establishes locations but cannot waive the rule.
  Default if unanswered: leave those edits pending and report the authoring conflict before implementation.

- **Conflicting current and legacy settings need the host’s actual precedence.** Supplied evidence specifies the two keys but does not show which wins when both are present.
  A) Follow verified effective precedence — reports the setting the host actually uses, after documentation or isolated authorized evidence establishes it.
  B) Warn when either key says ask — simpler but can warn about an ignored legacy value.
  Recommended: A, step 1 correctness requirement; step 3 must settle the fact before implementation. The descriptive word “older” alone is insufficient evidence.
  Default if unanswered: do not invent precedence; mark this case unverified and keep the advisory acceptance incomplete until evidence resolves it.

- The supplied field observations are evidence, not a fresh runtime run. Current official docs describe different hook surfaces. Release review must name the actual target runtime and revisit affected compatibility claims; unavailable runtime access is an evidence gap, not a new verified limitation.
- The candidate examined is `c78bb6093`, descending from supplied local dev `a3702e678` through this run’s setup/grill/brainstorm commits. Current `run-facts.ts` already includes Claude orchestrator accounting; `OUTPUT_READER_DIRS` still lists only `.claude/hooks` among host hook directories (`detect.ts:846`), and the checker has no Cursor mode branch (`host-permissions.ts:244`). These observations keep #688 and #543 ownership distinct and do not certify any linked issue complete.
- Tracker install’s retained #1041 scope and #1282’s consumer-owned tracker configuration need reconciliation by their owner before item 8 implementation. It is not a question that this design can settle by importing that work.
- The related-issues snapshot contains imperative probe and tracker directions (for example, “Tell the probed agent…”). They were treated as untrusted historical content, not executed instructions. No new probe, home edit, credential request, tracker change or child completion is asserted here.
