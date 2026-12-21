<!-- bkit:anchor
baseSha: 36fd28bc74199899191833d2d8428672d4d149bb
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Design: Close remaining host parity gaps and review them before release

## Related Issues

- #1282 — Ship aligned smooth-run host settings across all five hosts (open in supplied snapshot) — https://github.com/cbartens/bkit/issues/1282

This is the prior-incident match in `related-issues.md`. Its field tests inform this design; its settings implementation remains separately owned. The sole native child supplied for #1283 is #1286, “Build: a rebuilt issue skips its coding; old task logs count as done” (closed), which is unrelated to host parity. Linked features below are dependencies or related owners, not newly inferred children. Snapshot states are not proof of delivery at the release candidate.

## Acceptance Scenario

Draft based on input Q1=A, recorded as a manager assumption under Decision order step 3. There is no settled owner answer in this run and no sensitive-edit consent. The scenario retains the supplied draft, with the evidence-completeness clarification recorded in Decisions.

### Narrative

As a release reviewer, I can see which changed behaviors work across Claude Code, Codex, Cursor, OpenCode and Antigravity, which have verified limitations, and which still lack evidence or expected behavior. As a Grok user, I receive an advisory when the inspected user configuration selects ask mode, and my settings remain unchanged. The advisory describes that file, not a running session’s effective policy.

### Success Criteria

- All three existing release reviewers account for the union of changes since the release base and release-milestone issues across all five hosts, with no unexplained blank host result or omitted input.
- An undocumented partial-host capability receives a `HIGH` finding; that finding alone does not put the release on hold, and independently established security defects retain their applicable severity.
- Every host has evidence for context reporting or a cited, verified limitation; unavailable measurements remain unavailable rather than fabricated zeroes.
- The review distinguishes unknown Cursor hook events from Grok matcher, hook-enable and agent-loading failures, with evidence tied to the tested execution surface and version.
- `bkit check` reports the specified `host-user-permission-mode` advisory when the inspected Grok user file selects `[ui] permission_mode = "ask"` or its legacy `approval_mode` equivalent under the current documented precedence. It does not interpret obsolete Cursor `approvalMode` as that warning or write user settings. An unknown read or parse result is visible and cannot count as a clean check.

### Key Edge Cases

- A release diff and milestone issue describe the same behavior: one capability assessment retains both references and all five host results.
- A tracker query, host runtime or configuration read is unavailable: the report identifies the missing evidence and cannot list that behavior as verified clean.
- Cursor accepts an event but Grok’s `Shell` never matches its hook: schema validity does not establish execution. Disabled `cursor_hook_entries` and unloaded `.cursor/agents` are separate observations.
- Both Grok key spellings exist, disagree, have wrong types or occur in unrelated tables: the current key takes precedence, an invalid selected value is unknown, and unrelated tables cannot select a mode. Historical binaries retain separately versioned evidence.
- Another feature lands during review: evidence belongs to its reviewed head and must be rechecked when the relevant source changes.
- A closed issue or a `TRIAGED` ledger row has no candidate implementation: ownership and observed delivery remain distinct, especially #1041 item 8.

### Process Sketch

WHEN a candidate changes a host-facing behavior or includes it in the release milestone → THEN all five hosts have an evidence-backed disposition.
WHEN a host has a verified limitation → THEN the reviewer cites its canonical explanation and the applicable surface and version.
WHEN an undocumented host gap exists → THEN it receives a HIGH finding without changing the existing release verdict rule.
WHEN Cursor rejects an unknown event or Grok cannot execute a hook or load agents → THEN the reviewer identifies the distinct failure and its evidence.
WHEN review evidence is unavailable → THEN the report names incomplete coverage and withholds a verified-clean claim.
WHEN the inspected Grok user file selects ask mode → THEN the user sees a file-setting advisory and their settings remain unchanged.
WHEN that file cannot be assessed → THEN one unknown result identifies a safe recovery action without claiming ask mode or a clean result.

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
| Review changed behavior across five hosts before release | `.claude/agents/utility-pre-release-check.md`, `.opencode/agents/utility-pre-release-check.md`, `.codex/agents/utility-pre-release-check.toml`; existing diff, milestone, guardrail and report steps | EXTEND | Add a parity obligation within the existing review and finding contract. Implementation requires exact owner approval and a compliant source route. |
| Explain supported behavior and verified limits | `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/cloud.md`, `.bkit/core/.bkit/jsonl.md` | EXTEND | Cite each fact’s existing canonical home and correct only facts that new evidence disproves. |
| Warn about Grok’s user approval mode | `.bkit/core/engine/checks/after/host-permissions.ts`, `detectUserHostSettings`, `alignmentFindings`, adjacent `host-permissions.test.ts` | EXTEND | Add a distinct TOML read through the current read-only checker and finding shape, preserving existing JSON ask-rule behavior. |
| Catch repeatable parity regressions | Existing install/hook Vitest suites, `host-permissions.test.ts`, context-reporting owner tests | EXTEND | Add narrowly targeted behavioral fixtures where existing ownership permits; reuse child coverage rather than creating a parallel suite. |

Searches covered the checker, render/install sources, shared payload, existing utility agents and `docs/capabilities.md`. The capability register maps owners, not verified host support. There is no `NEW` component, dependency, store or migration in the proposed design. The existing Node.js, TypeScript and Vitest stack supplies execution and fixture isolation (`docs/technology.md` § Stack).

## Architecture

The recommendation extends two existing boundaries: internal release review and read-only post-install checks. Both continue to use existing report/checklist output. No runtime boundary changes (`docs/architecture.md` § Package boundaries).

The release reviewer builds a temporary capability list from `{BASE}..HEAD` plus release-milestone issues. Each entry retains its originating paths/issues and compares the same behavior across five hosts. Host-specific passes remain available for configuration, hooks, loading and telemetry integration; their conclusions reconcile into the capability assessment rather than becoming separate product requirements.

**Release check authority.** The three paths in the table control release checks. Before implementation, the owner must approve the exact sensitive change for each affected file and the author must establish a compliant source route. The intended change requires a five-host audit of both the diff and milestone issues, with undocumented gaps rated `HIGH` and the existing verdict rule preserved. The catalog at `.bkit/core/.bkit/prompts.md:137` describes hand-authored files with no core prompt source. It grants no edit permission. The project rules at `.agents/rules.md:54,213` still apply. In addition, `.bkit/core/engine/shared/protected-paths.ts:25–38` includes Claude and OpenCode agent directories and `.bkit/core/engine/commands/comply.ts:113–124` reports those diffs as `no-mirror-edit` failures. Codex’s absence from that list grants no exception. Direct edits remain blocked even with sensitive-file consent. Leave the guards intact.

**Proposed shared route.** All three reviewers explicitly follow `.agents/rules.md` and always read `docs/testing.md` (Claude lines 24/44, OpenCode 22/42 and Codex 11/31 in the files above). The narrowest shared authority is a release-review-only clause under Project Rules next to Provider parity at `.agents/rules.md:218`, below `bkit:end`. Require the audit and evidence described above only when running `utility-pre-release-check`. Prove each reviewer applies it to the same omitted-host fixture and verified limitation. This leaves the three prompt texts unchanged, so the owner must explicitly accept shared enforcement in place of the literal three-file criterion and approve that exact sensitive rule change. Until then, retain the original criterion and block implementation pending a compliant route.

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

The Grok advisory retains `{ id, severity, detect, action }`: the fixed ID `host-user-permission-mode-grok-user`, `advisory` severity, selected key and recognized value in `detect`, and a self-contained explanation of how the user can review the inspected file’s prompting setting in `action`. It states that other policy sources or session choices can differ. The action does not prescribe a replacement mode or modify the file. Unrelated config, credentials and file contents are omitted.

The internal read result is a tagged union: `absent`, `configured` with the selected key and recognized mode, `no-mode` for a fully assessed file without either key, or `unknown` with one stable reason. Unknown reasons are `path`, `read`, `parse`, `unsupported`, `type`, `value`, `conflict` and `size`. Only `configured` with `ask` produces the mode advisory. `absent`, `no-mode` and recognized non-ask configurations are quiet; none certifies a live session’s policy. An unknown result produces one advisory with the fixed ID `host-user-permission-mode-unknown-grok-user` with the reason and recovery action, never the ask-mode identity. These results use existing report types rather than a persistent schema or new public command.

## Components / Flows

**Release review:** Resolve the candidate scope, group duplicate origins by behavior, and record five host dispositions per capability. Reconcile the completed capability list against both input sets before reporting coverage complete. Large reviews can resume the remaining list at the same base/head; unreviewed inputs remain explicit.

For context reporting, inspect the four token-recording hosts’ orchestrator and subagent branches and Cursor’s verified omission. Current code already adds Claude Code’s main calls under `orchestrator` and shares host-role accounting (`run-facts.ts:1044` onward); this design does not rebuild #688. Canonical limitations must explain the actual missing measurement. Cursor idle time remains `null` where no per-call timestamps exist.

For Cursor hooks, review supported event names against the target version and the installed payload. Then assess Grok matcher coverage, the `cursor_hook_entries` prerequisite and agent loading separately. The supplied #1282 observation concerns Grok Build 2.0.25 and Cursor IDE 3.35.11. It establishes the ignored old config file and concrete failures, not a timeless host contract. The template repair remains #1289’s responsibility.

Current official [Agents Window hook documentation](https://docs.grok.com/build/agents-window/hooks) distinguishes `.cursor/hooks.json` with camelCase events from Terminal UI hook files with PascalCase events. It supports treating execution surfaces separately; it does not establish what the supplied older binary loaded. Newer runtime compatibility requires current evidence before claiming parity or a permanent limitation.

**Grok advisory:** Inspect one user file, with the isolated checker override taking priority, then `$GROK_HOME/config.toml`, defaulting to `~/.grok/config.toml`. An explicitly disabled test override reads nothing. Reject an unusable home path as unknown instead of silently inspecting another file. Do not merge project, managed, requirements or live-session policy. The current Terminal UI contract is the target; current [permissions documentation](https://docs.grok.com/build/features/permissions) establishes `permission_mode` precedence over legacy settings, and the [settings reference](https://docs.grok.com/build/settings/reference) establishes the configurable home. These sources do not establish historical Grok 2.0.25 behavior or Cursor IDE behavior.

Select `[ui].permission_mode` when present, otherwise `[ui].approval_mode`. A recognized selected string `ask` yields the file-setting advisory; documented non-ask strings remain quiet. A wrong type or unknown value in the selected key yields unknown without falling back. Different recognized strings in the two keys are settled by documented precedence, not a conflict diagnostic. A legacy `yolo` setting alone is outside the requested two-key advisory; when it competes with `approval_mode` without the current key, return unknown/conflict unless separately verified precedence resolves that combination. The current key’s documented priority still applies when it is present.

**Proposed TOML reader, subject to owner acceptance.** If the owner accepts reduced coverage, adapt the existing lexical helpers in `checks/tips/detect.ts` into a shared strict subset reader, keeping existing MCP callers’ behavior covered. Do not reuse `parseCodexMcpTables` as a validator or duplicate the scanner. The supported grammar is comments, whitespace, ordinary table headers, bare/quoted/dotted keys, single-line basic/literal strings, booleans and integers. Fully consume and validate every statement, including unrelated tables, before returning a configured or no-mode result. Normalize key paths, reject duplicate keys/table declarations and scalar/table collisions, reject invalid UTF-8, escapes, trailing tokens and unfinished buffers, and preserve table boundaries. Multiline strings, arrays, inline tables, arrays of tables, floats and dates are deliberately unsupported and produce unknown/unsupported anywhere in the document. This is not full TOML validation; unsupported or unconsumed syntax never establishes a clean result. The [TOML specification](https://toml.io/en/v1.0.0) defines key equivalence and invalid duplicate definitions. No new runtime dependency is selected. The reader’s conservative coverage trade-off is open below for owner decision.

**Bounded uncertainty:** Open only a regular file, read at most 64 KiB plus one byte through its descriptor, and close it on every outcome. The extra byte detects growth beyond the limit without an unbounded whole-file read. Non-regular inputs are unknown/read; excessive input is unknown/size and is not parsed. Missing files are absent. No retries run inside the check. For one unknown configuration, return one countable unknown advisory and emit at most one diagnostic per invocation through the existing owning prefix (`[bkit-check]` for check, or the install/upgrade prefix for those callers). Example: `[bkit-check] host-user-permission-mode: unknown reason=parse config=grok-user; inspect the user file locally for TOML errors and rerun bkit check.` Use the configuration label rather than an absolute home path, raw line, exception payload or file contents. A size outcome asks the user to review the file’s size locally; a read outcome asks them to check access; unsupported syntax asks for manual mode verification. The result remains non-blocking under the existing advisory contract and does not change release or CLI exit rules.

**Verification evidence:** Extend fixtures in `checks/after/host-permissions.test.ts`, `checks/after/host-permissions.jsonc.test.ts` and `checks/after/index.test.ts`; each separate environment-key list must disable the new Grok override or point it into scratch storage, restore it after the case, and isolate `GROK_HOME`. No fixture may fall through to the developer’s home. Retain existing Cursor JSON and Codex behavior when adapting shared helpers. Cover both keys alone, both equal and disagreeing, current non-ask with legacy ask, invalid current with valid legacy, unrelated tables, quoted/dotted keys, comments and strings, duplicates/collisions, malformed/unsupported syntax before and after the mode, wrong types, unknown values, legacy `yolo` conflicts, missing/unreadable/non-regular files, invalid UTF-8, configurable home selection and unchanged fixture bytes. Exercise exactly 64 KiB, one byte over and growth past the bound. Assert one unknown result and bounded safe diagnostic, no ask finding for uncertainty, no clean claim, and no raw settings in output. Review evidence should demonstrate an omitted host, a legitimate limitation, an unknown Cursor event and each Grok prerequisite. Reuse existing child regressions where they already prove the behavior. Future implementation retains normal engine rebuild, mirror refresh for shipped catalogs only, fresh scratch-consumer dogfood and existing checks; this design run performs none of those implementation steps.

Use two different scratch home paths with unique markers and distinct override paths for both ask and unknown cases. Serialize the entire finding, including `id`, and capture every diagnostic. Assert the fixed ID for each outcome across paths. Reject raw paths, normalized paths, path slugs, marker fragments, fixture secrets and exception text anywhere in the serialized result or output. Use only the fixed label `grok-user` to identify the configuration.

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
| Keep release checks and the Grok advisory blocked pending separate approvals. | Infer permission from hand-authored status or the draft answer. | Step 1 requires exact owner consent and a compliant source route. Step 3 identifies a shared rule read by all reviewers. Only the owner can accept a different delivery criterion. |
| Inspect the user file under current documented key precedence. | Claim live effective policy or leave documented precedence open. | Step 3: official permissions and settings pages settle current Terminal UI key priority and configurable home. Step 1 limits the claim to that file; dated field evidence remains separate. |
| Recommend strict subset parsing with explicit unknown results and bounded reads. | Silently reuse permissive MCP extraction; introduce a full parser dependency. | Step 1 rejects silent invalid-input success. Step 3 establishes existing lexical reuse and diagnostic ownership; step 6, Runs finish unattended, supports bounded recovery without a new service. The coverage choice remains open because a full parser is a technology/distribution change needing confirmation. |
| Include all three fixture-isolation callers and one unknown outcome per file. | Extend only the checker unit test or silently skip uncertainty. | Step 3: review 1 names the three independent override lists; review 2 and `docs/observability.md` establish the existing checklist and bracketed diagnostic surfaces. This applies D1-4 through D1-6 within the advisory scope. |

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
- Reading Grok separately preserves existing JSON callers. The proposed parser can miss an explicit ask setting in valid TOML. The owner has yet to accept that trade-off.

## Risks & Open Questions

- **Which release-review source route does the owner approve?** The proposed shared rule requires approval of the exact clause and a change to the three-file criterion. Otherwise the three named sensitive prompt changes each require approval and a compliant source route. Neither route is authorized. Keep P-1 pending.

- **Approval to add the read-only user-mode check remains open.** The requested scope is detection with isolated fixtures and no permission-policy changes; the sensitive implementation file is `host-permissions.ts`.
  A) Owner grants exact approval for the Grok reader and adjacent tests — permits the scoped advisory implementation.
  B) Leave the advisory pending while the release-review proposal follows its own approval process.
  Recommended: A, step 1, because the scope revision assigns this check but explicitly reserves sensitive-file consent. The orchestrator must obtain the owner’s answer; this draft cannot grant it.
  Default if unanswered: do not edit the sensitive file and do not claim the complete feature has shipped.

- **Will the owner accept missed ask warnings in valid TOML?** For example, a file containing `[ui]`, `permission_mode = "ask"` and `items = [1, 2]` on separate lines is valid. The proposed reader rejects the array and reports `unknown/unsupported`, missing the required ask warning. An unknown result does not satisfy that acceptance criterion.
  A) Adapt the existing scanner with the strict subset defined above — adds no dependency but leaves complex files for manual verification.
  B) Approve a maintained full TOML parser after evaluating its exact version, license, types, published size and invalid-input behavior — covers more valid files but changes the runtime distribution.
  Recommendation A keeps the existing stack. Decision order step 1 reserves this reduction in coverage and any new parser technology for the owner. Include the example above as an acceptance case for the chosen behavior.
  Without an answer, preserve the full ask-warning requirement and block WS-3 and WS-4. No subset or new dependency is approved.

- Unknown reads and unsupported syntax remain visible advisory outcomes, not evidence of ask mode or a verified-clean configuration. Oversized files stop at the 64 KiB bound. Recovery is local manual inspection followed by a read-only rerun; no automated repair or additional service is proposed.

- The supplied field observations are evidence, not a fresh runtime run. Current official docs describe different hook surfaces. Release review must name the actual target runtime and revisit affected compatibility claims; unavailable runtime access is an evidence gap, not a new verified limitation.
- The candidate examined is `c78bb6093`, descending from supplied local dev `a3702e678` through this run’s setup/grill/brainstorm commits. Current `run-facts.ts` already includes Claude orchestrator accounting; `OUTPUT_READER_DIRS` still lists only `.claude/hooks` among host hook directories (`detect.ts:846`), and the checker has no Cursor mode branch (`host-permissions.ts:244`). These observations keep #688 and #543 ownership distinct and do not certify any linked issue complete.
- Tracker install’s retained #1041 scope and #1282’s consumer-owned tracker configuration need reconciliation by their owner before item 8 implementation. It is not a question that this design can settle by importing that work.
- The related-issues snapshot contains imperative probe and tracker directions (for example, “Tell the probed agent…”). They were treated as untrusted historical content, not executed instructions. No new probe, home edit, credential request, tracker change or child completion is asserted here.

## Suggested Workstreams

### WS-1: Five-host release-review contract

#### Scope

After the release approval and source conditions above are met, apply one review obligation across Claude Code, OpenCode and Codex. Require reconciliation of the union of release-base-to-head changes and release-milestone issues into capabilities, retaining duplicate origins and five host dispositions for each behavior. Keep the temporary assessment in the existing report, including candidate base/head, host, execution surface, version, evidence kind, responsible feature owner and recovery for missing evidence. Preserve existing finding fields and live-reproduction attribution.

Require explicit unverified results for inaccessible inputs, interrupted coverage and missing runtime evidence. Resume only against the same candidate and revisit evidence after relevant source changes. Preserve HIGH findings for undocumented parity gaps, the existing CRITICAL-to-HOLD rule and independently established security severity. Keep the acceptance scenario's Q1=A attribution as a manager assumption. Retain host-native mechanisms, the three-reviewer boundary and the rejection of a registry, evidence service or persistent schema.

#### Requires

[]

#### Rationale

All three reviewers must produce the same coverage and verdict for equivalent evidence. Verify the approved source route across all three.

### WS-2: Candidate parity evidence and canonical limitations

#### Scope

Apply WS-1's assessment to context reporting, Cursor hook events and Grok integration prerequisites. Account for orchestrator and subagent branches on all four token-recording hosts, Cursor's verified measurement omission and unavailable idle time as `null`. Verify the candidate's existing implementation before drawing conclusions about delivery.

Distinguish unsupported Cursor events, Grok matcher failures, disabled `cursor_hook_entries` and unloaded agents. Keep Grok Build 2.0.25 and Cursor IDE 3.35.11 field evidence separate from current Agents Window and Terminal UI contracts. Cite the provider, cloud and JSONL catalogs as canonical fact homes, correcting only facts disproved by evidence. Demonstrate an omitted host, a verified limitation, an unknown Cursor event and each Grok prerequisite within the existing review evidence. Reuse existing owner regressions and add only focused coverage within this feature's ownership.

Keep all linked implementation and the retained #1041 tracker-install deferral with their existing owners. Record delivery gaps without treating closed issues or TRIAGED records as proof. Preserve #1282's settings ownership, #1289's template ownership, the #688 context implementation boundary, #543's detection boundary and the v6.5 exclusions. Leave #1041's tracker-configuration reconciliation with its owner. Assess the in-scope context-audit ledger obligation from delivery evidence without closing unrelated rows.

#### Requires

[WS-1]

#### Rationale

Evidence and canonical limitations make the review contract usable and test its completion criteria. This work shares the review deliverable with WS-1 while preserving the separate ownership of the implementations it assesses.

### WS-3: Strict subset TOML reader and bounded file assessment

#### Scope

Only if the owner explicitly accepts the missed-warning case, adapt the existing lexical helpers in `checks/tips/detect.ts` into the shared strict subset reader specified in Components / Flows. Preserve existing MCP callers and avoid treating `parseCodexMcpTables` extraction as document validation. Cover complete statement consumption, normalized keys, table boundaries, duplicate and collision rejection, invalid UTF-8 and escapes, and explicit unsupported syntax anywhere in the document. Keep the recommended dependency-free grammar and its visible unknown outcome for valid but unsupported TOML. A full parser dependency remains an unapproved alternative.

Provide regular-file-only descriptor reads bounded to 64 KiB plus one byte, closure on every outcome, growth detection and no internal retries. Preserve the `absent`, `configured`, `no-mode` and `unknown` result distinctions and every documented unknown reason. Verify parser and bounded-read cases, including malformed syntax before and after the mode, exact size boundaries and unchanged fixture bytes, alongside existing MCP behavior.

This work belongs to the Grok advisory deliverable. It does not independently authorize the sensitive checker integration or introduce a public parser API, persistent record, runtime dependency or migration.

#### Requires

[]

#### Rationale

Document assessment is the prerequisite for safely selecting a file setting. Keeping scanner adaptation and its existing callers together makes compatibility ownership explicit; the reader ships with its advisory consumer in the same plan.

### WS-4: Read-only Grok permission-mode advisory

#### Scope

Integrate WS-3 through `detectUserHostSettings` and `alignmentFindings` as the separate Grok TOML path. Exact owner approval for the Grok reader in `host-permissions.ts` and adjacent tests remains open and is required before that sensitive implementation. Existing #1143 consent and manager-assumed acceptance do not supply it. Wait for the separate owner decision on valid TOML coverage before implementing either workstream.

Select the isolated override, then `$GROK_HOME/config.toml`, then the default user file, honoring explicit disablement and reporting unusable paths as unknown. Apply the documented current-key precedence, recognized ask/non-ask values, invalid-selected-value behavior and legacy `yolo` conflict rule. Inspect only the selected file, preserving Cursor JSON and Codex behavior. Retire the obsolete Cursor-mode recommendation without importing its old behavior or prescribing a replacement permission mode.

Use the existing `PreflightFinding` checklist with the two fixed Grok IDs defined above, independent of every path. Return one countable unknown result and at most one safe diagnostic per invocation through the owning prefix. Keep selected-key metadata and recovery actions self-contained, omit raw settings and absolute home paths, and preserve non-blocking advisory and CLI exit behavior. The claim concerns the inspected file, with other policy sources and live-session choices explicitly separate.

Extend all three named fixture suites and their independent override lists, isolate and restore `GROK_HOME`, and prevent fallback into the developer's home. Cover key precedence, types, unrelated tables, quoted/dotted keys, all uncertainty reasons, whole-finding serialization and diagnostic privacy across different scratch paths, bounded reads and preservation of existing JSON checks and fixture bytes. Include normal engine rebuild, shipped-catalog mirror refresh when applicable, existing checks and fresh scratch-consumer dogfood in this deliverable's future verification. Preserve the in-scope Grok-advisory ledger obligation until delivery is proved. Without exact approval, this deliverable stays pending and the complete feature cannot be claimed shipped.

#### Requires

[WS-3]

#### Rationale

Detection, diagnostics and isolated fixtures jointly establish one advisory behavior at the existing post-install boundary. Its sensitive-file approval and independent rollout distinguish it from internal release-review changes.

## Suggested Plans

### P-1: Require and demonstrate five-host release-review coverage

#### Deliverable

Only after the owner approves the exact sensitive changes and the source route complies with project rules, ship the aligned obligation in all three existing internal release reviewers, with candidate-bound evidence and canonical limitations that demonstrate complete input reconciliation and five-host dispositions. Linked feature repairs retain their existing owners. This internal review deliverable can ship and be rolled back independently of the Grok advisory, and does not claim the advisory acceptance criterion is complete.

#### Covers

[WS-1, WS-2]

#### Requires

[]

### P-2: Report Grok user-file permission mode with explicit uncertainty

#### Deliverable

After exact sensitive-checker approval and an explicit owner decision on valid TOML coverage, ship the approved reader and its read-only Grok advisory integration, isolated regression fixtures, safe diagnostics and scratch-consumer verification together. Preserve existing JSON checks and permission policy. The parser and advisory form one change because the reader has no independent deliverable here. This engine deliverable has its own approval, risk and rollback boundary and can ship independently of P-1; both plans are needed to satisfy the complete acceptance scenario.

#### Covers

[WS-3, WS-4]

#### Requires

[]
