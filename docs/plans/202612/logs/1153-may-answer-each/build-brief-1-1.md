# Brief: group 1 — Canonical Ask-Point Inventory, Group 2/3 Rule & Prompt Sync, Parity Audit & `#260` Reconciliation

Plan: Managed-Run Ask-Point Authority Implementation Plan

## Why and what

### Context

**Workstreams covered:** `WS-1`, `WS-2`, `WS-3`, `WS-4` (single `P-1` plan from `docs/plans/202612/1153-may-answer-each-design.md`). **Workstream dependencies:** `WS-1` requires `[]`; `WS-2` requires `[WS-1]`; `WS-3` requires `[WS-1, WS-2]`; `WS-4` requires `[WS-1]`.

Rules in `.agents/rules.md`, workflows in `.bkit/core/workflows/*.md`, and prompts in `.bkit/core/prompts/*.md` bind every agent, including the `/bkit-manage` manager. Several rules already allow orchestrator action inside `/bkit-*` workflows, while others ask a human with no managed-run clause, and paired build/debug prompt clauses still hardcode `by` = `owner`. This plan settles every ask-the-human point into one canonical four-group table (`1` Already covered, `2` Manager may answer, `3` Standing permission, `4` Owner only) inside `.bkit/core/.bkit/workflows.md`, applies the owner's settled design decisions (`Q1:A` and `Q2:A`), updates only Group 2 and Group 3 rules plus paired Group 2 prompt clauses word-neutrally across all five host mirrors, adds a CI Vitest parity audit registered in `docs/testing.md`, and reconciles `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` with zero runtime `dist/` code.

**Related Issues:**

- #260 — Feature: Coordinate milestone workstreams with `/bkit-manage` (open, referenced) — https://github.com/cbartens/bkit/issues/260
- #1073 — `/bkit-manage` with PR landing (open, referenced) — https://github.com/cbartens/bkit/issues/1073
- #1074 — Local landing and batch push for managed runs (open, referenced) — https://github.com/cbartens/bkit/issues/1074
- #1143 — Guard: refuse once instead of asking; manager reviews retries (closed, prerequisite landed on `dev`) — https://github.com/cbartens/bkit/issues/1143
- #1151 — Rules: say what to do in a workflow when a rule asks a person (closed, prerequisite landed on `dev`) — https://github.com/cbartens/bkit/issues/1151
- #1164 — Feature: one-time owner passes for confirm-only actions in workflows (open, downstream consumer of this table) — https://github.com/cbartens/bkit/issues/1164
- #1180 — Rules: one decision order for all agents, Project Goals break ties (closed, prerequisite landed on `dev`) — https://github.com/cbartens/bkit/issues/1180
- #1193 — Status rows: one set of types for owner and manager directions (closed, settled attribution schema landed on `dev`) — https://github.com/cbartens/bkit/issues/1193

---

### Narrative

As the repository owner running `/bkit-manage` across multiple issues, I want every ask-the-human rule and pause across `.agents/rules.md`, the workflows, and the prompts to state clearly whether the manager may answer it (as its own assumption or under a run-start standing permission) or whether it always requires me. Workers and the manager can then keep multi-issue runs moving without contradicting the written rules or crossing owner-only boundaries, while ad hoc sessions and standalone `/bkit-*` runs keep their exact current behaviour.

### Success Criteria

- Every ask-the-human point across `.agents/rules.md` (including rules added by `#1143`, `#1151`, and `#1180`), `.bkit/core/workflows/*.md`, and `.bkit/core/prompts/*.md` (including shared prompt clauses) is inventoried in one canonical table inside `.bkit/core/.bkit/workflows.md`, sorted into the four authority groups (`1` Already covered, `2` Manager may answer, `3` Standing permission, `4` Owner only), and signed off by the owner before any rule wording changes land.
- The canonical table uses stable row keys and consumer-clean prose so `#1164` can append its one-time-pass column directly to the same table without duplicating the inventory or leaking internal identifiers.
- Only Group 2 and Group 3 rules (plus paired Group 2 prompt-body clauses in `.bkit/instructions.md` and two diagnosis/remediation prompts) gain managed-run exception wording, explicitly tied to an active managed run (`<git-common>/bkit-outbox/manage/*/active`), while Group 1 and Group 4 rules remain unweakened and standalone `/bkit-*` runs and ad hoc chats behave identically to today.
- The `#260` design document, `/bkit-manage` expectations, live `#1193` status row shapes (`owner-answer.by`, `directed-*` `by` / `via` / `words`, `decision-answer` `step` / `goal`), planned `#260` WS-5/WS-11 additions (`decisions apply --by=manager`, `manage-permission`), and the rules name the exact same manager-answerable points and attribution rules with no contradiction on paper, backed by an automated parity check.
- A `docs/decisions.jsonl` row (confirmed as `decided.by: owner`) records the four groups, who answers in each, the active-run boundary, and the bkit-repo-only Group 4 classifications (`bkit migrations` and `bkit:text:ceiling update`).

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Building the manager's answer command and downstream attribution readers (`bkit decisions apply --by=manager`, `owner-answer` / `DecisionAnswerRow` `via` / `words` validation, `summary.ts` `## Decisions Taken Without You`, `bkit-harvest.mjs` + `commands/workflow/status.ts` wait/friction separation, `docs/observability.md`) | `Exempt` (`scope-declared` in design § Out of Scope and issue § Constraints and non-goals; `docs/deferrals.jsonl` key `1153-manager-answer-command-and-attribution-readers`) — `#1153` decides who may answer each ask point; `#260` WS-5, WS-14, and `#1073` implement the runtime command and attribution readers. | `#260` WS-5, WS-14, and `#1073` |
| Building the managed-run guard tier, permission verb, and stale-`active` diagnostics (`#260` WS-7 hook tier, `guardrails-tiers.js` diagnostics, `bkit manage record --permission` in WS-11, `bkit doctor` / `bkit check` stale-`active` check) | `Exempt` (`scope-declared` in design § Out of Scope and issue § Constraints and non-goals; `docs/deferrals.jsonl` key `1153-managed-run-guard-tier-permission-verb-and-stale-active-diagnostics`) — base rules stay complete across all five hosts (`rules-are-the-base-guard-hooks-add-to-them-never-replace-them`); hook enforcement and permission commands belong to their own workstreams. | `#260` WS-7, WS-11, and `#1073` |
| Wiring managed-run ask-point flows into phase workflows (`.bkit/core/workflows/*.md`, `manage say`, retrospective post-startup `by: manager` attribution for Q2=A) | `Exempt` (`scope-declared` in design § Out of Scope; `docs/deferrals.jsonl` key `1153-wire-managed-run-ask-flows-into-phase-workflows`) — workflows already read `.agents/rules.md` at run time; wiring unbuilt `bkit manage` commands violates `Verify symbols first` and grows workflow word count. | `#260` WS-14 and `#1073` |
| One-time owner passes and their engine check (`One-time pass` 7th column: `` `pass\|manual\|hard-deny` ``) | `Exempt` (`scope-declared` in design § Out of Scope and issue § Constraints and non-goals; `docs/deferrals.jsonl` key `1153-one-time-owner-passes-and-engine-check`) — `#1164` builds pass verification directly on top of `#1153`'s canonical table in its own cycle. | `#1164` |
| Runtime TypeScript ask-policy registry in `.bkit/core/engine/shared/` | `Exempt` (`scope-declared` in design § Out of Scope; `docs/deferrals.jsonl` key `1153-runtime-typescript-ask-policy-registry`) — zero production callers exist until WS-5, WS-7, or `#1164` land (`489-no-code-without-a-production-caller`, `No speculative scope`). | Future `#260` WS-5 / WS-7 or `#1164` when a runtime caller exists |
| In-flight sibling ask points (`#1155` configured protected files, `#1188` escalate cap) | `Exempt` (`scope-declared` in design § Out of Scope; `docs/deferrals.jsonl` key `1153-in-flight-sibling-ask-points-1155-1188`) — neither has landed in `.bkit/core/workflows/*.md` on this branch yet; `ask-point-authority.test.ts` will require their Group 4 rows automatically when they merge. | `#1155` and `#1188` |
| Adding a managed-run guardrails hard-deny rule in `.bkit/core/hooks/guardrails-tiers.js` for `bkit status row --type=owner-answer --field=by=owner` | `Exempt` (`scope-declared` from `#1188` deferral re-pointed out of `#1153`'s zero-runtime-code policy scope; `docs/deferrals.jsonl` key `1188-guardrails-hard-deny-owner-answer-in-managed-run`) — hook-tier runtime additions belong to `#260` WS-7 rather than `#1153`. | `#260` WS-7 |

## Where it fits

- Group 1: Canonical Ask-Point Inventory, Group 2/3 Rule & Prompt Sync, Parity Audit & `#260` Reconciliation — this group
  - TASK 1: Add the canonical managed-run ask-point authority inventory to `.bkit/core/.bkit/workflows.md` and create `ask-point-authority.test.ts` — open
  - TASK 2: Update Group 2 and Group 3 rules and paired prompt clauses word-neutrally and sync all five host mirrors — open
  - TASK 3: Register `ask-point-authority.test.ts` in `docs/testing.md` — open
  - TASK 4: Reconcile `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` across all twenty-four affected sites — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add the canonical managed-run ask-point authority inventory to `.bkit/core/.bkit/workflows.md` and create `ask-point-authority.test.ts`
  - **CREATE:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: Vitest markdown-invariant parity audit reusing `catalogSection`, `parseRuleEntries`, and `ruleBullets` from `.bkit/core/engine/tools/instructions-sources.ts`, `ASK_POINTS` from `.bkit/core/engine/shared/settings.ts`, a `tableRowsUnder`-style escaped-pipe parser preserving literal `—` and `\|` with exact heading/line diagnostics, and an inline `PRE_STATUS_WAIT` literal verified against `owner-wait-rows.test.ts`, enforcing all six authority invariants (exempting synthetic `rule:project-rules-confirm` from `parseRuleEntries` lookup; reading Group 4 rows from rendered `.bkit/workflows.md` for Task 2's negative check and permitting `build orchestrator after the owner approves it` in the `TEST EXCEPTION` prompt clause) and structured CI failure payloads. Note on test-first locking: `@bkit-build-plan-tests` writes and formats the complete file (all six planned tests and helpers) before `bkit tests red` locks it; `@bkit-build-plan-tasks` must not touch or run `prettier --write` over `ask-point-authority.test.ts`, turning Tasks 1-2 green solely through `.bkit/core/.bkit/workflows.md`, `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`, `instructions:sync`, and `bkit upgrade`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: add a brief cross-reference at line 1027 (`Fixer reads the answer`) pointing to `§ Managed-run ask-point authority` for managed-run manager answers, and add `#### Managed-run ask-point authority` immediately after `#### Ask points` with the current-state four-group (`1-4`) schema header, runtime authority resolution flow, strict active-run boundary (`<git-common>/bkit-outbox/manage/*/active` and a session dispatched for a child FID registered under `<git-common>/bkit-outbox/manage/{PARENT_FID}/active`), and the complete 43-row `<!-- prettier-ignore -->` six-column table (`8` Group 1, `17` Group 2, `1` Group 3, `17` Group 4) specified in `Architecture & Component Changes` (`Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why`), incorporating owner-settled Q1=A (`rule:commit-only-your-files` and `workflow:debug.foreign-path` in Group 2), Q2=A (`workflow:startup.pre-status` in Group 2), generic fail-closed consumer `rule:project-rules-confirm` in Group 4, and current-state consumer-clean prose per `.bkit/core/.bkit/authoring.md` (zero `#NNNN` issue IDs, zero ledger keys, zero consumer names, zero bkit-repo-only rules or scripts, zero unimplemented roadmap prose, zero non-starter `docs/*.md §` headings, zero bare `Recommended: none` tails, zero `;` chaining, zero en-dash ranges, and zero `agent-wording.test.ts` banned phrases)
  - **READ:** `docs/plans/202612/1153-may-answer-each-design.md`: audited 43-row authority baseline and design contracts
  - **READ:** `ASK_POINTS` in `.bkit/core/engine/shared/settings.ts`: authoritative list of the 8 configurable workflow ask points
  - **READ:** `PRE_STATUS_WAIT` in `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: pre-status wait literal for lockstep parity check
  - **READ:** `catalogSection` in `.bkit/core/engine/tools/instructions-sources.ts`: fence-aware markdown section slicer
  - **READ:** `parseRuleEntries` in `.bkit/core/engine/tools/instructions-sources.ts`: parser for `.bkit/instructions.md` `## Rules` IDs
  - **READ:** `ruleBullets` in `.bkit/core/engine/tools/instructions-sources.ts`: parser for `.bkit/core/.agents/rules.md` managed-block bullets
  - **READ:** `tableRowsUnder` in `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`: markdown doc-table row parsing pattern
  - **READ:** `.bkit/core/.agents/rules.md`: source rules for Group 1-4 classification and `Other parallel agents` / `New worktree` non-ask verification
  - **READ:** `.bkit/core/workflows/bkit-design.md`: `owner-pause` reasons, prose `reason=draft`, Step 1 `PRE_STATUS_WAIT`, and post-summary open questions
  - **READ:** `.bkit/core/workflows/bkit-plan.md`: Step 1 `PRE_STATUS_WAIT` and post-summary open questions
  - **READ:** `.bkit/core/workflows/bkit-build.md`: `owner-pause`, `UNPROVEN`, and `TEST EXCEPTION` stops
  - **READ:** `.bkit/core/workflows/bkit-debug.md`: Step 1 `PRE_STATUS_WAIT` (`Q1 — Branch`), Step 2 `workflow:debug.ci-run`, `foreign-path`, and `loop` stops
  - **READ:** `.bkit/core/workflows/bkit-ship.md`: Step 1 `PRE_STATUS_WAIT`, `Confirm Assumed Items` (`reason=assumed`), and `reason=merge`
  - **READ:** `.bkit/core/.bkit/authoring.md`: prose, notation, current-state, and consumer-clean rules
  - **READ:** `docs/architecture.md`: audit test file placement under `.bkit/core/engine/audits/workflows/`
  - **READ:** `docs/security.md`: base safety rules and consumer-clean public content boundaries
  - **READ:** `docs/testing.md`: markdown-invariant guard design rules (mechanism-anchored assertions, red-proofed negative controls)
  - **DONE WHEN:** `.bkit/core/.bkit/workflows.md` holds `#### Managed-run ask-point authority` with all 43 classified rows (`8` Group 1, `17` Group 2, `1` Group 3, `17` Group 4) and the line 1027 cross-reference, `pnpm format:tables:check` and `pnpm bkit:lint:prose` pass on it, and the three table, `ASK_POINTS` / wait, and rule-coverage tests in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose` fails on missing `#### Managed-run ask-point authority` section in `.bkit/core/.bkit/workflows.md`
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `every ASK_POINTS entry and workflow wait maps to a classified row` fails on unclassified `ASK_POINTS` keys and workflow wait sites before the authority table exists
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist` fails on unclassified ask-bearing `.bkit/core/.agents/rules.md` bullets before `rule:*` rows exist

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Update Group 2 and Group 3 rules and paired prompt clauses word-neutrally and sync all five host mirrors
  - **UPDATE:** `.bkit/core/.agents/rules.md`: apply the exact `.bkit/core/.bkit/authoring.md`-compliant sentences from `Architecture & Component Changes` ONLY to the five Group 2/3 rules — `Tracker issue creation` (Group 3, line 85, `<git-common>/bkit-outbox/manage/*/active`, bound child FID, run-start `manage-permission` grant), `Commit only your files` (Group 2 per owner Q1=A, line 101, `<git-common>/bkit-outbox/manage/*/active`, bound child FID, no `universalWorkflowSentences` match), `Fix code not gates` (Group 2, line 125, exact `31 → 31` word replacement preserving spaced `per-file / per-rule` and no `;` chaining: `Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.`), `Decide or ask` (Group 2, line 165, `<git-common>/bkit-outbox/manage/*/active`, bound registered child FID, cites `.bkit/workflows.md` § Managed-run ask-point authority, `by: manager` with `step` and `goal`, `via: manager` on directed status rows, Group 4 stays owner-only, no paired em-dashes or `;` chaining), and `Auto-apply` (Group 2, line 166, `<git-common>/bkit-outbox/manage/*/active`, bound registered child FID, cites `.bkit/workflows.md` § Managed-run ask-point authority, routes Group 2 stops under `Decide or ask` and escalates Group 4 stops to the owner, preserving both fallback branches); leave Group 1 rules, Group 4 rules, and `.bkit/core/workflows/*.md` untouched
  - **UPDATE:** `.bkit/instructions.md`: add `- refs:` entry ``- `.bkit/workflows.md` § Managed-run ask-point authority`` to `### decide-or-ask` and `### auto-apply`; update `### gate-opt-out-forbidden` (``by `owner` `` → ``by `owner|manager` ``, `; refuse` → `. Refuse`, `; downgrades` → `. Downgrades`, exact `42 → 42` words, `0` net words, moving prior text into `retired`); hand-edit `## Local Instructions` → `#### bkit-build-plan-tests` at line `11607` with the exact same `### gate-opt-out-forbidden` sentence (because `refreshLocal` at `instructions.ts:1701-1708` skips line `90`); update slotted `### decision-record-owner-words` (``its `by` = `owner` answers`` → ``its `by` = `owner|manager` answers``, exact `30 → 30` words, `0` net words, moving prior text into `retired`); then run `pnpm tsx .bkit/core/engine/cli.ts upgrade`, dry-run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm instructions:sync` (checking for duplicate `retired` entries per `instructions-sync-retires-current-wording-and-duplicates`), final `pnpm tsx .bkit/core/engine/cli.ts upgrade`, and final dry-run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: updated via `pnpm instructions:sync` (`Fix code not gates` and `### gate-opt-out-forbidden`, exact `0` net word delta)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: updated via `pnpm instructions:sync` (`Fix code not gates` and `### gate-opt-out-forbidden`, exact `0` net word delta)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: updated via `pnpm instructions:sync` (`Fix code not gates`, `### gate-opt-out-forbidden`, and `### decision-record-owner-words`, exact `0` net word delta)
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md`: updated via `pnpm instructions:sync` (`### decision-record-owner-words`, exact `0` net word delta)
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-remediate.md`: updated via `pnpm instructions:sync` (`Fix code not gates`, exact `0` net word delta)
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-reproduce.md`: updated via `pnpm instructions:sync` (`Fix code not gates`, exact `0` net word delta)
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-soak.md`: updated via `pnpm instructions:sync` (`Fix code not gates`, exact `0` net word delta)
  - **UPDATE:** `.bkit/workflows.md`: re-rendered mirror of `.bkit/core/.bkit/workflows.md` via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.agents/rules.md`: re-rendered managed block (plus all five host mirrors `.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/plugins/bkit/`) via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/version`: refreshed `canonicalHashes` written by `pnpm tsx .bkit/core/engine/cli.ts upgrade` (note: `bkit steps finish` auto-runs `pnpm bkit:generate`; verify idempotency and raise `LOCAL_STACK_LOCK_WAIT_S` if the render snapshot step hits the 60s tests-lock wait)
  - **READ:** `universalWorkflowSentences` in `.bkit/core/engine/tools/instructions-sources.ts`: guard prohibiting `/bkit-*` workflow-exception phrasing in Universal Rules
  - **READ:** `syncClauses` in `.bkit/core/engine/tools/instructions.ts`: confirms slotted clauses require prior text in `retired` before sync and `refreshLocal` skips out-of-order line `90` in `bkit-build-plan-tests`
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: recorded prompt (`84055`) and workflow (`56196`) word ceilings (never modify; maintain exact `0` net word delta during unstaged build steps)
  - **READ:** `.bkit/core/prompts/bkit-plan-update.md`: Group 4 human-confirmation checkbox guard checked by negative audit
  - **READ:** `.bkit/core/prompts/bkit-utility-update-decisions.md`: Group 4 `decided.by: owner` immutability guard checked by negative audit
  - **READ:** `.bkit/core/engine/audits/repo/rules-sync.test.ts`: managed-block byte-equality test
  - **READ:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: verifies no bare `Recommended: none` tails in shipped docs
  - **READ:** `.bkit/core/.bkit/authoring.md`: spaced `/`, closed-set `` `owner|manager` ``, and no `;` chaining rules
  - **READ:** `docs/security.md`: host-independent base safety rules and owner-only ceiling update rule
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm bkit:text:ceiling check` (`84055 → 84055` prompts, `56196 → 56196` workflows), `pnpm format:tables:check`, `pnpm bkit:lint:prose`, `node dist/cli.js check`, and `pnpm bkit:test:file` on `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`, `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/tools/instructions-sources.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts`, `.bkit/core/engine/audits/repo/rules-sync.test.ts`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`, `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`, `.bkit/core/engine/audits/workflows/question-option-format.test.ts`, `.bkit/core/engine/audits/repo/agent-wording.test.ts`, and `.bkit/core/engine/install/modules/core.integration.test.ts` all pass with zero `.bkit/core/workflows/*.md` edits and zero edits to `scripts/gate/bkit-text-ceiling.json`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table` fails on missing `#### Managed-run ask-point authority` section in rendered `.bkit/workflows.md` before `bkit upgrade`
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager` fails on missing `bkit-outbox/manage/*/active` and bound child-FID scoping on Group 2/3 rules and `owner`-only prompt clauses in `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, and `bkit-debug-failure-diagnose.md`
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 4 rules and prompts never delegate authority to the manager` fails on missing `#### Managed-run ask-point authority` Group 4 rows in rendered `.bkit/workflows.md` before Task 2's `bkit upgrade`, then asserts rendered `.agents/rules.md` Group 4 bullets and targeted Group 4 prompt clauses (permitting `build orchestrator after the owner approves it`) contain no manager delegation and verifies a synthetic Group 4 manager-delegation fixture produces a structured CI diagnostic

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Register `ask-point-authority.test.ts` in `docs/testing.md`
  - **UPDATE:** `docs/testing.md`: add one row for `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` (`Unit (markdown-invariant)`) directly beside `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`
  - **READ:** `docs/testing.md`: existing workflow markdown-invariant audit table at line 805
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Docs formatting and compact table rules
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `docs/testing.md` lists `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` with its scope beside `owner-wait-rows.test.ts`, and `pnpm format:tables:check` and `pnpm bkit:lint:prose` pass
  - **TEST FIRST:** n/a — documentation registration in `docs/testing.md` with no code behaviour change

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Reconcile `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` across all twenty-four affected sites
  - **UPDATE:** `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md`: update all 24 affected sites — the 14 original sections (`## Data Model` lines 191/194, `### Flow: a worker asks` line 328, `### Ask points by workflow (D34)`, `D5`, `D23`, `D34`, `D47`, `### WS-5`, `### WS-10` line 861, `### WS-13` line 922, `### WS-14`, `### Run lifecycle`, `## Risks & Open Questions`, and `### Observability (D30)`) plus the 10 additional stale attribution, `--answer`/`--deviation`, and ceiling-command sites (`Key Edge Cases` line 55, `Reuse & Prior Art` `Third answerer` line 89, `Verbs against the 14 steps` row 7 line 245 and row 12 line 250, `D12` line 471, `D37` line 496, `Risks & Open Questions` `How the manager answers a worker's pause` line 559, `### WS-7` line 795, `### WS-10` line 863, and `### WS-16` line 962) — to cite `.bkit/workflows.md` § Managed-run ask-point authority, replace stale `manage-answer` / `manage-assumption`, inline `Accept (assumed) — by the manager: {reason}` / `open-decision.ts`, `manage record --answer --by=manager`, stale `--answer` / `--deviation` flags, and nonexistent `bkit:text:ceiling raise` (replacing with owner-only `bkit:text:ceiling update`) with live `#1193` fields (`owner-answer.by`, `DIRECTED_ROW_TYPES` `by` / `via` / `words`, `DecisionAnswerRow` `step` / `goal`, reserved `manage-*`) vs explicitly labelled planned WS-5/WS-11 additions (`decisions apply --by=manager`, `via` / `words` validation, `manage-permission`, `#1180` `step` + `goal`), document `#1164`'s future seventh `One-time pass` column (`pass|manual|hard-deny`), reflect settled Q1=A/Q2=A and Group 4 boundaries, record the WS-14 Q2=A retrospective attribution and orphan `{SESSION_DIR}/owner-answer.md` handoff, record the WS-5/WS-14 observability reader handoffs (`ledgers/status.ts`, `summary.ts`, `bkit-harvest.mjs`, `commands/workflow/status.ts`, `docs/observability.md`), and note the pre-WS-7 stale-`active` operator recovery for `guardrails-tiers.js`
  - **READ:** `docs/plans/202612/1153-may-answer-each-design.md`: audited `#260` reconciliation requirements and Q1/Q2 boundaries
  - **READ:** `DIRECTED_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts`: live `#1193` directed row types, `by` / `via` values, and reserved prefixes
  - **READ:** `DecisionAnswerRow` in `.bkit/core/engine/ledgers/status.ts`: live `decision-answer` fields (`step`, `goal`, `by`, `assumed`)
  - **READ:** `docs/data-schema.md`: live checkout and private outbox record contracts
  - **READ:** `docs/observability.md`: current signal and alert contracts for the WS-5/WS-14 observability handoff note
  - **READ:** `.bkit/core/.bkit/workflows.md`: finalized `#### Managed-run ask-point authority` table and `Point` keys from Task 1 (Task 4 also depends on Task 2 so `#260` verifies against the final synced `.agents/rules.md` wording and rendered `.bkit/workflows.md`)
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** All 24 affected sites of `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` align with `.bkit/core/.bkit/workflows.md`, live `#1193` `status.ts` fields, `bkit:text:ceiling update`, and settled Q1=A/Q2=A with zero stale `manage-answer`, `manage-assumption`, inline `Accept (assumed) — by the manager`, `--answer`/`--deviation`, or `bkit:text:ceiling raise` contradictions, and `pnpm format:tables:check` and `pnpm format:check` pass
  - **TEST FIRST:** n/a — repo-internal design documentation reconciliation with no runtime or test-checked behaviour change

<!-- bkit:task 4 end -->

Reuse Inventory rows left out: 6; Architecture entries left out: 7 — read them in docs/plans/202612/1153-may-answer-each-plan.md § Reuse Inventory and § Architecture & Component Changes.

## Deviations

Owner-approved inventory sync against landed `dev` (`build-plan-current.md`):
- Replace `rule:ci-edits` with `rule:sensitive-files` (Group 4, Owner only, matching `.bkit/core/.agents/rules.md` `- **Sensitive files:**` and `.bkit/instructions.md` `### sensitive-files`).
- Add Group 4 (Owner only) rows for the newly landed `#1155` sensitive-file waits and prompt clauses (`bkit-debug.md` `**Q1 — Sensitive file:**` / `workflow:debug.sensitive-file`, `bkit-build.md` `Sensitive files` Decision Pause items, `### sensitive-file-blocked` / `### sensitive-file-fix-now`) and `#1237` hard-blocker Decision Pause items (`CHECK_HARM` and `UNSETTLED` in `bkit-build.md`).
- Keep Groups 1, 2, and 3 unchanged (`8` Group 1, `17` Group 2, `1` Group 3) and apply the exact 5-rule + 2-clause wording updates (`### decision-record-owner-words` is currently 29 words `override the default approach`, so updating ``by `owner` `` to ``by `owner|manager` `` stays `29 → 29` words, exact `0` net delta).
- Extend Group 4 negative non-delegation assertions to cover `Sensitive files` and `### sensitive-file-blocked` / `### sensitive-file-fix-now` (keeping `sensitive-file-fix-now` untouched as `owner`-only).
- Maintain exact `0` net word delta under current `scripts/gate/bkit-text-ceiling.json` (`prompts: 85283`, `workflows: 56873`); do NOT edit `scripts/gate/bkit-text-ceiling.json`.
- Follow `.bkit/core/.bkit/authoring.md` (§ Which Sections Apply) strictly before editing any agent-read file: plain complete sentences, zero filler/duplication, one instruction per bullet (no `;` chaining), conditions on their own lines (never inside `()`), zero `#NNNN` / ledger-key / consumer references in shipped consumer docs.
- Check `uptime` (1-minute load) immediately before every test or static-check command; only run below 1-minute load 10.
