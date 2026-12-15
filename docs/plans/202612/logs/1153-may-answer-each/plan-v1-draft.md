# Managed-Run Ask-Point Authority Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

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

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

As the repository owner running `/bkit-manage` across multiple issues, I want every ask-the-human rule and pause across `.agents/rules.md`, the workflows, and the prompts to state clearly whether the manager may answer it (as its own assumption or under a run-start standing permission) or whether it always requires me. Workers and the manager can then keep multi-issue runs moving without contradicting the written rules or crossing owner-only boundaries, while ad hoc sessions and standalone `/bkit-*` runs keep their exact current behaviour.

### Success Criteria

- Every ask-the-human point across `.agents/rules.md` (including rules added by `#1143`, `#1151`, and `#1180`), `.bkit/core/workflows/*.md`, and `.bkit/core/prompts/*.md` (including shared prompt clauses) is inventoried in one canonical table inside `.bkit/core/.bkit/workflows.md`, sorted into the four authority groups (`1` Already covered, `2` Manager may answer, `3` Standing permission, `4` Owner only), and signed off by the owner before any rule wording changes land.
- The canonical table uses stable row keys and consumer-clean prose so `#1164` can append its one-time-pass column directly to the same table without duplicating the inventory or leaking internal identifiers.
- Only Group 2 and Group 3 rules (plus paired Group 2 prompt-body clauses in `.bkit/instructions.md` and two diagnosis/remediation prompts) gain managed-run exception wording, explicitly tied to an active managed run (`<git-common>/bkit-outbox/manage/*/active`), while Group 1 and Group 4 rules remain unweakened and standalone `/bkit-*` runs and ad hoc chats behave identically to today.
- The `#260` design document, `/bkit-manage` expectations, live `#1193` status row shapes (`owner-answer.by`, `directed-*` `by` / `via` / `words`, `decision-answer` `step` / `goal`), planned `#260` WS-5/WS-11 additions (`decisions apply --by=manager`, `manage-permission`), and the rules name the exact same manager-answerable points and attribution rules with no contradiction on paper, backed by an automated parity check.
- A `docs/decisions.jsonl` row (confirmed as `decided.by: owner`) records the four groups, who answers in each, the active-run boundary, and the bkit-repo-only Group 4 classifications (`bkit migrations` and `bkit:text:ceiling update`).

### Process Sketch

- **WHEN** an active managed run exists (`<git-common>/bkit-outbox/manage/*/active`) and a bound worker hits a Group 1 (`Already covered`) rule **→ THEN** the existing `/bkit-*` workflow exception applies with no new wording or permission.
- **WHEN** an active managed run exists and a bound worker hits a Group 2 (`Manager may answer`) ask point or paired prompt check **→ THEN** the manager ranks options by `Decision order` and records its choice as `by: manager` (naming the deciding step and any deciding goal; `via: manager` on directed rows when relaying the owner's words), and workers accept `owner|manager` directions without entering a `BLOCKED` loop.
- **WHEN** an active managed run exists and the manager hits a Group 3 (`Standing permission`) rule such as `Tracker issue creation` **→ THEN** the manager checks the run-start `manage-permission` grant (planned in `#260` WS-11) holding the owner's own words and acts only within its recorded limits.
- **WHEN** an active managed run exists and any agent hits a Group 4 (`Owner only, always`) rule or ask point **→ THEN** the manager presents the decision and recommendation to the owner and waits; no manager answer or standing grant substitutes.
- **WHEN** no managed run is active, or a session is an unrelated ad hoc chat or standalone `/bkit-*` run (even alongside a stale `active` file) **→ THEN** every Group 2 and Group 3 managed-run exception is inert and every base rule applies unchanged.
- **IF** a future change adds an unclassified ask point, workflow wait, prompt gating clause, or ask-bearing rule, breaks core-to-mirror parity, leaks internal identifiers into shipped docs, contradicts Group 2 manager authority, or adds manager-delegation wording to a Group 4 rule or prompt **→ THEN** `ask-point-authority.test.ts` fails CI with the exact file, `Point` key, violated invariant, and recovery action.

### Concrete Example

**Setup:** Repository owner is running `/bkit-manage` (`<git-common>/bkit-outbox/manage/260-milestone/active` exists), with a bound worker running `/bkit-build` for child FID `1201-fix-lint` and a second unrelated ad hoc chat open in the same clone.

**Steps:**

1. The bound worker hits a Group 2 `build.verify` decision pause recommending a targeted per-file / per-rule lint opt-out (`Fix now`) → `Decide or ask`, `Auto-apply`, and `Fix code not gates` permit the manager to answer for this bound child-FID session as `by: manager`, and `bkit-build-plan-tasks.md` (`### gate-opt-out-forbidden`) accepts `Fix now` by `owner|manager` without looping `BLOCKED`.
2. The bound worker encounters an unexpected edit from a sibling managed worker → `Commit only your files` (Group 2, Q1=A) lets the manager triage the parallel-worker overlap while escalating any foreign human edit to the owner.
3. The manager needs to file a follow-up sub-issue → `Tracker issue creation` (Group 3) permits filing only within the owner's run-start `manage-permission` grant.
4. Another bound worker proposes a `.github/workflows/bkit-ci.yml` change or reaches Ship's `Confirm Assumed Items` → `CI edits` and `workflow:ship.confirm-assumed` (Group 4) remain strictly owner-only, so the manager presents the proposal and waits for the owner.
5. The unrelated ad hoc chat in the same clone is not dispatched for a child FID registered under `active` → every Group 2 and Group 3 managed-run clause stays inert and base rules apply unchanged.
6. A contributor later adds a new `ASK_POINTS` entry or adds `manager` wording to a Group 4 rule without updating `.bkit/core/.bkit/workflows.md` → `ask-point-authority.test.ts` fails in `pnpm test:coverage:unit` naming the offending file, `Point` key, violated invariant, and recovery action.

**Outcome:** Multi-issue managed runs progress through Group 1–3 points with zero rule/prompt contradictions, Group 4 boundaries and standalone/ad hoc runs remain untouched, all five host mirrors stay in sync with zero workflow word growth and zero net prompt word growth, and CI catches future authority drift automatically.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| **Two-stage owner sign-off gate** | The owner must sign off on the complete audited ask-point inventory table before any edits to `.bkit/core/.agents/rules.md` or `.bkit/instructions.md` are applied. Because `/bkit-build` executes task groups continuously with no built-in mid-build owner sign-off pause, the table is settled and signed off at the Design / Plan owner gate before `/bkit-build` starts, or Stage 1 (inventory) and Stage 2 (rule edits) are split across separate runs. |
| **Rules and prompt clauses already updated by `#1143`, `#1151`, and `#1180`** | `Pushes` asks only on `main` pushes (Group 4; workflow pushes are Group 1); `Fix code not gates` already names `a person or the manager` on per-file / per-rule opt-outs and must bind `the manager` to an active managed run with compliant spaced `per-file / per-rule` notation (`.bkit/authoring.md` § Notation) and `<= 0` net word growth across its 6 carried prompts; paired Group 2 prompt-body clauses (`gate-opt-out-forbidden` across 3 build prompts and `decisions answers` `by` = `owner` overrides in `bkit-build-plan-gaps-remediate.md` and `bkit-debug-failure-diagnose.md`) must update word-neutrally (`0` net words) to accept `owner\|manager` so workers do not loop refusing manager-approved `Fix now` opt-outs or silently ignore manager remediation directions; `Decision order` step 1 (`Major changes`, `Scope discipline` / `Smallest change` cuts, and departures from `decided.by: owner`) remains strictly Group 4 even inside a managed run. |
| **Managed-run vs standalone boundary and stale `active` markers** | Exception wording keys on an active managed run (`<git-common>/bkit-outbox/manage/*/active`) AND applies only to work bound to that run (a session dispatched for a child FID registered under that `<git-common>/bkit-outbox/manage/{PARENT_FID}/active` run, not merely sharing `<git-common>`), so a standalone `/bkit-*` workflow, an unrelated ad hoc chat in the same checkout, or a leftover `active` marker from an abandoned run never activates Group 2 or Group 3 exceptions for unrelated work. |
| **Non-`ASK_POINTS` workflow and prompt ask points** | The inventory and parity check cover not only the 8 `ASK_POINTS` entries in `settings.ts`, but also Ship's `Confirm Assumed Items` (`owner-pause` `reason=assumed`, Group 4), Step 1 pre-status waits (`PRE_STATUS_WAIT`: `exit 3`, `exit 8`, `exit 9`, and `bkit-debug.md` Step 1 `**Q1 — Branch:**`), `bkit-debug.md` Step 2 CI-run selection (`**Q1 — CI run:**`, `owner-pause` `reason=decision`), `bkit-debug.md` `foreign-path` pauses, `bkit-build.md` `UNPROVEN` pauses, post-summary open-question passes in design and plan (which write `answered by owner:` into `docs/decisions.jsonl`, Group 4), and prompt-level clauses (`gate-opt-out-forbidden`, `decisions answers` strategy overrides, `TEST EXCEPTION`, human-confirmation checkboxes, and `decided.by: owner` immutability). |
| **Shipped consumer cleanliness vs bkit-local `Project Rules` and repo-only gates** | `.bkit/core/.bkit/workflows.md` ships to every consumer and must carry no internal `#NNNN` issue references, ledger keys, bkit-repo-only rules/scripts (`bkit migrations`, `bkit:text:ceiling update`), non-starter `docs/*.md §` headings (`shipped-docs-refs.test.ts`), or bare `Recommended: none` tails (`question-option-format.test.ts`); consumer `Project Rules` below `<!-- bkit:end -->` fail closed to Group 4 via one generic shipped row (`rule:project-rules-confirm`), while bkit's own `bkit migrations` and `bkit:text:ceiling update` are recorded explicitly as Group 4 in `docs/decisions.jsonl`. |
| **Word-neutral instruction budget (`1180-word-neutral-instruction-budget`)** | `.bkit/core/prompts/` and `.bkit/core/workflows/` are guarded by `scripts/gate/bkit-text-ceiling.json`; edits stay word-neutral (`<= 0` net words) in touched passages with zero workflow file edits and no owner-only ceiling `update` (note: `bkit:text:ceiling check` fails both above and below ceiling, so any net word reduction runs agent-runnable `pnpm bkit:text:ceiling lower`; no `raise` subcommand exists). |
| **Host parity without hook backstop (`rules-are-the-base-guard-hooks-add-to-them-never-replace-them`)** | No base rule is shortened or weakened on the assumption that a host hook (`#1143` or WS-7) enforces it; all host mirrors (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`) are re-rendered via `bkit upgrade`. |
| **Malformed Markdown table rows, literal `—` cells, and escaped `\|` pipes in table parsing** | The doc-table row parser in `ask-point-authority.test.ts` (following `tableRowsUnder` with escaped-pipe splitting) preserves literal `—` cells on Group 1 rows and escaped `\|` unions without dropping cells or silently returning empty, and reports the exact heading and line number when a row has the wrong column count or invalid `Group`. |
| **Universal Rules `universalWorkflowSentences` guard collision** | New managed-run sentences in Universal Rules (`Tracker issue creation`, `Fix code not gates`, `Commit only your files`) must phrase the boundary as `in an active managed run` and never match `/inside (a )?\`\/bkit-\*\` workflow\|Exception: \`\/bkit-\*\` workflow/i`, so `instructions-sources.ts` and `instructions.test.ts` stay green. |
| **Slotted clause `syncClauses` skip (`### decision-record-owner-words`)** | Because `syncClauses` (`instructions.ts:987`) skips `nearCopies` on slotted `{{scope}}` clauses, `### decision-record-owner-words` must move its prior text into `retired` in `.bkit/instructions.md` before `pnpm instructions:sync` runs so both `bkit-build-plan-gaps-remediate.md` and `bkit-debug-failure-diagnose.md` update cleanly. |
| **Non-ask rules cross-check (`Other parallel agents` and `New worktree`)** | Both `.agents/rules.md` bullets (`Other parallel agents` and `New worktree` `NEVER --force`) are unconditional prohibitions containing no ask-the-human phrasing; they sit in the content-guarded non-ask allowlist in `ask-point-authority.test.ts`, so a future edit adding ask/confirm wording to either bullet fails CI until classified in the canonical table. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Canonical `#### Managed-run ask-point authority` table in `.bkit/core/.bkit/workflows.md` has six columns, unique `Point` keys, valid `Group` values (`1`-`4`), preserves literal `—` and escaped pipe characters, rejects leaked internal IDs (`#NNNN`, ledger keys, `bkit migrations`, `bkit:text:ceiling`), and emits structured CI diagnostics (file, `Point`, invariant, recovery) on malformed or leaky rows | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 1 |
| Every entry in `ASK_POINTS` (`settings.ts`), every `owner-pause` `--field=reason=<r>`, prose `reason=draft` (`bkit-design.md`), every `PRE_STATUS_WAIT` site (verified in lockstep with `owner-wait-rows.test.ts`), `workflow:debug.ci-run`, post-summary open-question passes, `UNPROVEN` / `TEST EXCEPTION`, and `Confirm Assumed Items` maps to a classified table row (with Q1=A `workflow:debug.foreign-path` and Q2=A `workflow:startup.pre-status` in Group 2) | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 1 |
| Every ask-bearing bullet in `.bkit/core/.agents/rules.md` maps to a `rule:<id>` row validated against `.bkit/instructions.md` `## Rules` (including Q1=A `rule:commit-only-your-files` in Group 2 and `rule:project-rules-confirm` in Group 4), and every non-ask allowlist entry (including `Other parallel agents` and `New worktree`) carries a phrase/content guard that fails if ask/confirm wording is added | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 1 |
| Rendered `.bkit/workflows.md` mirror matches `.bkit/core/.bkit/workflows.md` `#### Managed-run ask-point authority` rows identically after `bkit upgrade` | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 2 |
| Group 2 and Group 3 rule bullets carry mechanism-anchored active-run scoping (`bkit-outbox/manage/*/active` on `Decide or ask`, `Auto-apply`, `Tracker issue creation`, and `Commit only your files`; `in an active managed run` on `Fix code not gates`), and paired Group 2 prompt clauses in `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, and `bkit-debug-failure-diagnose.md` accept the `owner` or `manager` union | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 2 |
| No Group 4 rule bullet or Group 4 prompt clause delegates to `manager`, `orchestrator`, `standing permission`, `run-start grant`, `managed run`, or `manage-permission`, red-proofed with a synthetic Group 4 delegation fixture asserting structured CI diagnostics | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 2 |
| Instruction sync, managed-block parity, shipped-doc reference cleanliness, question-option format, table formatting, prose lint, and word-ceiling checks stay green with zero workflow edits and zero net prompt word growth | Static | `.bkit/core/engine/audits/repo/rules-sync.test.ts` | 2 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **Breaking changes:** None to standalone `/bkit-*` runs, ad hoc chats, CLI flags, `status.jsonl` schemas, or `dist/cli.js`.
- **Process / rules change (confirmed under `Major changes`):** Adds active-managed-run exception clauses (`<git-common>/bkit-outbox/manage/*/active` plus bound child-FID session) to five Group 2/3 rules in `.bkit/core/.agents/rules.md` (`Tracker issue creation`, `Decide or ask`, `Auto-apply`, `Fix code not gates`, and `Commit only your files` per settled Q1=A) and updates two paired Group 2 shared prompt clauses (`### gate-opt-out-forbidden` and `### decision-record-owner-words` in `.bkit/instructions.md`) from `owner` to `owner|manager` (`0` net words). Group 1 rules, Group 4 rules, and `.bkit/core/workflows/*.md` stay unchanged.
- **Proposed names:**
  - Section heading in `.bkit/core/.bkit/workflows.md` (mirrored to `.bkit/workflows.md`): `#### Managed-run ask-point authority`
  - Six canonical table columns: `Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why` (designed for `#1164` to append a rightmost seventh column `One-time pass`)
  - Namespaced `Point` key format: `rule:<instructions-rule-id>`, `ask:<ASK_POINTS-key>`, `workflow:<workflow>.<stop>`, `prompt:<constraint>`
  - New unit audit test file: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`
  - Owner-confirmed ADR key (recorded in `docs/decisions.jsonl` outside runbook tasks): `1153-managed-run-ask-point-authority`

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption (Stage 1 owner sign-off happens at Plan Gate 1):** Ticking Gate 1 on this plan serves as the owner's Stage 1 sign-off on the complete audited four-group inventory (including settled Grill `Q1:A Q2:A Q3:C Q4:A`, settled Design Open Questions `Q1:A Q2:A`, and keeping unconditional prohibitions `Other parallel agents` and `New worktree` `NEVER --force` in the content-guarded non-ask allowlist), allowing `/bkit-build` to land WS-1 through WS-4 in one continuous run → if the owner wants a separate review PR for the canonical table before any rule wording changes, WS-1 must land in its own run before WS-2 begins.
- **Assumption (Word-neutral prompt and workflow budget):** Replacing the final sentence of `Fix code not gates` (31 → 31 words, compliant spaced `per-file / per-rule`) and updating `### gate-opt-out-forbidden` and `### decision-record-owner-words` (`owner` → `owner|manager`, `0` net words) leaves `.bkit/core/prompts/` at `84055` words and `.bkit/core/workflows/` untouched at `56196` words with no edits to `scripts/gate/bkit-text-ceiling.json` → if `pnpm bkit:text:ceiling check` reports any net word growth, the build stops and escalates to the owner (`1180-word-neutral-instruction-budget`); any net word reduction uses agent-runnable `pnpm bkit:text:ceiling lower`.
- **Assumption (Owner-confirmed ADR and deferrals recorded outside runbook tasks):** Because no runbook task writes or checks ledger rows and `bkit ledgers append --ledger=decisions` inside `/bkit-build` stamps `decided.by: agent` (`docs/architecture.md` § Knowledge / Decisions JSONL Ledgers), the `/bkit-plan` orchestrator / owner confirmation pass (or owner-confirmed utility / Ship confirmation) appends `1153-managed-run-ask-point-authority` (`decided.by: owner`, recording the four groups, active-run child-FID boundary, settled Q1=A/Q2=A, and bkit-repo-only Group 4 items `bkit migrations` and `bkit:text:ceiling update`) and any `Out of Scope` deferral rows → if omitted or left as `decided.by: agent`, Success Criterion 5 is unmet and `prompt:owner-decision-immutability` does not protect the ADR.
- **Assumption (No cross-test import or non-test engine helper for `PRE_STATUS_WAIT`):** Because `tsconfig.json` compiles all non-`*.test.ts` files under `.bkit/core/engine/` into `dist/` and importing `owner-wait-rows.test.ts` would execute its top-level Vitest suites twice, `ask-point-authority.test.ts` defines the exact `PRE_STATUS_WAIT` literal and asserts it matches `owner-wait-rows.test.ts` on disk → if `owner-wait-rows.test.ts` changes the literal without updating `ask-point-authority.test.ts`, the audit fails immediately with a clear parity error.
- **Open questions:** None — Design Open Questions `Q1` (`A`: `Commit only your files` and `workflow:debug.foreign-path` in Group 2) and `Q2` (`A`: `workflow:startup.pre-status` in Group 2 with WS-14 retrospective attribution handoff) and Grill `Q1:A Q2:A Q3:C Q4:A` were settled by the owner before planning.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest alternative (Approach C — pure-prose inventory table without an automated parity audit, or inline per-workflow rewrites; rejected in `docs/plans/202612/1153-may-answer-each-design.md` § Approaches Considered):** Writing only the Markdown table in `.bkit/core/.bkit/workflows.md` and rule edits without `ask-point-authority.test.ts` leaves out CI-enforced drift detection and gives up protection against the exact `#1151` contradiction class (`by` = `owner` in prompts vs `or the manager` in rules) and unclassified future ask points (`#1155`, `#1188`). Inline rewrites across all six workflow files also violate the word-ceiling budget (`1180-word-neutral-instruction-budget`) and cite unbuilt WS-5/WS-14 commands (`Verify symbols first`). **Plan does not take it** — decided by `Decision order` Step 1, Step 2 (`1180-word-neutral-instruction-budget`), Step 5, and Step 6 (`Checks over instructions`, `Fewer tokens`).
- **Approach A (taken — contract-tested canonical Markdown inventory + targeted Group 2/3 rule and paired prompt updates + `#260` reconciliation):** Keeps one stably keyed six-column Markdown table inside `.bkit/core/.bkit/workflows.md` (ready for `#1164`'s rightmost `One-time pass` column), edits only Group 2 and Group 3 rules in `.bkit/core/.agents/rules.md` plus two paired Group 2 shared prompt clauses in `.bkit/instructions.md` (`0` workflow word growth, `0` net prompt word growth), verifies all invariants in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`, and reconciles `#260`. Decided by `Decision order` Step 1, Step 2 (`489-no-code-without-a-production-caller`, `rules-are-the-base-guard-hooks-add-to-them-never-replace-them`), Step 5, and Step 6 (`Checks over instructions`, `One home per fact`, `Fewer tokens`).
- **Approach B (rejected — typed TypeScript policy registry generating the Markdown table):** Adding `.bkit/core/engine/shared/ask-policy.ts` and a table generator before WS-5, WS-7, or `#1164` exist creates dead production runtime code (`489-no-code-without-a-production-caller`, `No speculative scope`), cannot be imported by plain JS hooks under `.bkit/core/hooks/`, and adds a `dist/` rebuild cycle to doc changes. Decided by `Decision order` Step 1, Step 2 (`489-no-code-without-a-production-caller`), and Step 5.
- **Future phase recommendation:** Once `#260` WS-5, WS-7, or `#1164` introduce live runtime callers, graduate the stable `Point` keys from `.bkit/core/.bkit/workflows.md` into runtime validation without renaming keys (`Decision order` Step 5, `One home per fact`).

## Out of Scope

Note: Deferral ledger mirroring for `Exempt` rows is left to the `/bkit-plan` orchestrator / owner pass (this subagent edits only `plan-v1-draft.md` and no runbook task writes ledger rows).

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Building the manager's answer command and downstream attribution readers (`bkit decisions apply --by=manager`, `owner-answer`/`DecisionAnswerRow` `via`/`words` validation, `summary.ts` `## Decisions Taken Without You`, `bkit-harvest.mjs` + `commands/workflow/status.ts` wait/friction separation, `docs/observability.md`) | `Exempt` (`scope-declared` in design § Out of Scope and issue § Constraints and non-goals) — `#1153` decides who may answer each ask point; `#260` WS-5, WS-14, and `#1073` implement the runtime command and attribution readers. | `#260` WS-5, WS-14, and `#1073` |
| Building the managed-run guard tier, permission verb, and stale-`active` diagnostics (`#260` WS-7 hook tier, `guardrails-tiers.js` diagnostics, `bkit manage record --permission` in WS-11, `bkit doctor`/`bkit check` stale-`active` check) | `Exempt` (`scope-declared` in design § Out of Scope and issue § Constraints and non-goals) — base rules stay complete across all five hosts (`rules-are-the-base-guard-hooks-add-to-them-never-replace-them`); hook enforcement and permission commands belong to their own workstreams. | `#260` WS-7, WS-11, and `#1073` |
| Wiring managed-run ask-point flows into phase workflows (`.bkit/core/workflows/*.md`, `manage say`, retrospective post-startup `by: manager` attribution for Q2=A) | `Exempt` (`scope-declared` in design § Out of Scope) — workflows already read `.agents/rules.md` at run time; wiring unbuilt `bkit manage` commands violates `Verify symbols first` and grows workflow word count. | `#260` WS-14 and `#1073` |
| One-time owner passes and their engine check (`One-time pass` 7th column: `pass \| manual \| hard-deny`) | `Exempt` (`scope-declared` in design § Out of Scope and issue § Constraints and non-goals) — `#1164` builds pass verification directly on top of `#1153`'s canonical table in its own cycle. | `#1164` |
| Runtime TypeScript ask-policy registry in `.bkit/core/engine/shared/` | `Exempt` (`scope-declared` in design § Out of Scope) — zero production callers exist until WS-5, WS-7, or `#1164` land (`489-no-code-without-a-production-caller`, `No speculative scope`). | Future `#260` WS-5 / WS-7 or `#1164` when a runtime caller exists |
| In-flight sibling ask points (`#1155` configured protected files, `#1188` escalate cap) | `Exempt` (`scope-declared` in design § Out of Scope) — neither has landed in `.bkit/core/workflows/*.md` on this branch yet; `ask-point-authority.test.ts` will require their Group 4 rows automatically when they merge. | `#1155` and `#1188` |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| `instructions:sync` retiring current wording or duplicating `retired` entries | `docs/failures.jsonl` (`instructions-sync-retires-current-wording-and-duplicates`) | Task 2 runs `pnpm instructions:sync` on `.bkit/instructions.md` | Keep deferred — separate engine tooling bug; inspect dry-run output in Task 2 before `--write`. |
| `bkit-build.md` lone `--fix-task` flag passing `--by=owner` and `decisions apply` headless/owner attribution edge cases | `docs/failures.jsonl` (`bkit-build-lone-fix-task-flag-reads-as-owner-stamp`, `decisions-fix-task-keeps-headless-answerer`, `bkit-build-owner-accept-decision-row-unwritable`) | Build Decision Pause attribution referenced in Task 1 table and Task 4 `#260` reconciliation | Keep deferred — runtime `decisions.ts` / `bkit-build.md` fixes belong in their own bugfix or `#260` WS-5, outside `#1153`'s zero-runtime-code scope. |
| Stale prompt line references in `.bkit/instructions.md` drift entries | `docs/failures.jsonl` (`instructions-drift-cites-stale-prompt-lines`) | Task 2 runs `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` | Keep deferred — verify whether existing drift entries affect dry-run in Task 2; do not opportunistically rewrite unrelated drift entries (`Scope discipline`). |

## Security & Privacy

None — no new routes, DB writes, secrets, or user input.

Security invariants verified against `docs/security.md`:
- **Host-independent base safety:** No Group 1 or Group 4 rule in `.bkit/core/.agents/rules.md` is shortened or delegated to hooks (`rules-are-the-base-guard-hooks-add-to-them-never-replace-them`).
- **Strict active-run scoping:** Group 2 and Group 3 managed-run exceptions require both `<git-common>/bkit-outbox/manage/*/active` and a session dispatched for a child FID registered under that active run, keeping standalone `/bkit-*` runs and unrelated ad hoc chats unchanged.
- **No owner spoofing:** Manager answers are always recorded as `by: manager` assumptions, never `by: owner`; Group 4 items stay strictly owner-only and `ask-point-authority.test.ts` red-proofs Group 4 non-delegation.
- **Public repo cleanliness:** Shipped `.bkit/core/.bkit/workflows.md` contains zero consumer names, zero secrets, zero `#NNNN` issue IDs, and zero bkit-repo-only scripts or rules.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** Zero new packages added; `package.json` and `pnpm-lock.yaml` stay unchanged and in sync (`@cbartens/bkit@6.3.0`).
- [ ] **Dependency Versions:** Checked toolchain (`node v24.22.0`, `pnpm 10.34.9`, `git 2.56.0`) and `pnpm bkit:deps:outdated`. Outdated packages are minor/patch devDependencies (`vitest`/`@vitest/coverage-v8` `5.1.0 → 5.1.2`, `oxlint` `1.92.0 → 1.97.0`, `oxlint-tsgolint` `7.0.2006 → 7.0.2009`, `prettier` `3.9.10 → 3.10.2`, `lint-staged` `17.6.0 → 17.7.0`, `@types/node` `24.19.2 → 26.6.11`, `vite` `6.4.5 → 8.4.2`) and `cross-spawn` `7.1.2 → 8.0.0`; none block this markdown, instructions-sync, and Vitest-audit change.
- [ ] **Existing-Solution Search (reuse over duplicate):** In-repo searches across `.bkit/core/engine/audits/`, `.bkit/core/engine/tools/`, `.bkit/core/.bkit/`, `.bkit/instructions.md`, and `docs/capabilities.md` are recorded in `Reuse Inventory` (`7` `EXTEND`, `1` `NEW`).
- [ ] **User Context:** Read access to all target files in `/Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each` confirmed; settled owner decisions `Q1:A` and `Q2:A` and Grill `Q1:A Q2:A Q3:C Q4:A` captured in `plan-input-1.md`; no user details missing.
- [ ] **Project Context:** Queried `docs/knowledge.jsonl` (`ACTIVE`), `docs/decisions.jsonl` (`rules-are-the-base-guard-hooks-add-to-them-never-replace-them`, `1193-directed-status-rows`, `1180-word-neutral-instruction-budget`, `489-no-code-without-a-production-caller`, `1180-shared-decision-order`, `1180-decision-provenance`, `1143-guard-denies-once-instead-of-asking-manager-reviews`), `docs/deferrals.jsonl` (`OPEN`), and `docs/failures.jsonl` (`OPEN`).
- [ ] **Project Documents:** Assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/data-schema.md`, `docs/observability.md`, `docs/deployments.md`, `docs/capabilities.md`, and `.bkit/core/.bkit/authoring.md` via `.agents/docs.md`; recorded in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None — prerequisites `#1143`, `#1151`, `#1180`, and `#1193` are already landed on `dev`.

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable — no new secrets, env vars, or external service accounts.
- [ ] **Schema State:** Checked `docs/data-schema.md` and `.bkit/core/engine/ledgers/status.ts` — no database or new `status.jsonl` schema fields are added by this plan; live `#1193` fields are referenced as-is.
- [ ] **Architecture & UI:** Checked `docs/architecture.md` § File placement (audit test goes in `.bkit/core/engine/audits/workflows/`, shipped catalog in `.bkit/core/.bkit/workflows.md`, base rules in `.bkit/core/.agents/rules.md`); UI not applicable (CLI/markdown package).
- [ ] **Observability:** Checked `docs/observability.md` — no new runtime log prefixes or metrics added here; downstream `#260` WS-5/WS-14 reader updates (`summary.ts`, `bkit-harvest.mjs`, `commands/workflow/status.ts`, `docs/observability.md`) are documented as handoffs in `#260` reconciliation.
- [ ] **Deployments & Setup:** Checked `docs/deployments.md` — no `.github/workflows/*` or setup changes; `bkit:gate:static-unit-integration` and pre-push hooks govern verification.
- [ ] **Notifications:** Not applicable — no alerts, toasts, or notification channels changed.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § Knowledge / Decisions JSONL Ledgers, § File placement | covered | None — confirms `.bkit/core/engine/audits/workflows/` placement, mirror generation rules, and `decided.by` derivation. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None — confirms Vitest (`*.test.ts`), `tsconfig.json` `exclude`, Prettier compact tables, and Vale prose checks. |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Untrusted Content & Prompt Injection, § Word ceiling update, § Public repo content | covered | None — confirms host-independent base safety rules, consumer-clean public content, and owner-only `bkit:text:ceiling update`. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § A guard asserts the rule, not the sentence that explains it, § Authoring rule test coverage, line 805 (`owner-wait-rows.test.ts`) | covered | Gap: new `ask-point-authority.test.ts` is not yet registered. Action: Task 3 adds its row beside `owner-wait-rows.test.ts`. |
| data-schema | `docs/data-schema.md` | yes | `docs/data-schema.md` § Checkout records (`decided`, `decision-answer`, `status.jsonl`) | covered | None — no schema fields added here; live `#1193` fields (`owner-answer.by`, `DIRECTED_ROW_TYPES`, `DecisionAnswerRow`) referenced verbatim. |
| observability | `docs/observability.md` | yes | `docs/observability.md` § Signals, § Alerts | covered | None — no runtime signals change in `#1153`; downstream `#260` WS-5/WS-14 harvest/summary reader updates are recorded in Task 4 (`#260` reconciliation). |
| deployments | `docs/deployments.md` | yes | `docs/deployments.md` § Environments, § Release path | covered | None — no `.github/workflows/*` or release-path edits. |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register | covered | None — confirms no existing capability owns the managed-run ask-point authority inventory. |
| authoring | `.bkit/core/.bkit/authoring.md` | yes | `.bkit/core/.bkit/authoring.md` § Which Sections Apply, § All Agent-Read Files, § Notation, § Docs | covered | None — governs spaced `per-file / per-rule`, closed-set `` `owner\|manager` `` unions, consumer-clean prose, and compact tables in Tasks 1 and 2. |
| design | `docs/design.md` | no — CLI and markdown policy package with no UI surfaces | none | none | None. |
| noise | `docs/noise.md` | no — no log-level downgrades or alert mutes changed | none | none | None. |
| setup | `docs/setup.md` | no — no local setup prerequisites, env vars, or commands changed | none | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database or SQL migrations. This plan introduces zero new `status.jsonl` row types or fields and zero runtime `dist/` code; it aligns policy documentation, rules, and `#260` design prose to existing `#1193` `status.jsonl` fields and distinguishes planned `#260` WS-5/WS-11 additions.

### Data Schema Usage

- **Input (Read — documented live contracts in `.bkit/core/engine/ledgers/status.ts` and `docs/data-schema.md`):**
  - `owner-answer` (`by?: owner | manager`)
  - `DIRECTED_ROW_TYPES` (`directed-fix`, `directed-signoff`, `directed-change` with `by: owner | manager`, `via: direct | manager`, `words`)
  - `DecisionAnswerRow` (`decision-answer` with `by`, `assumed?`, `step?`, `goal?`, `fixTask?`, `reasonFile?`)
  - Reserved `manage-*` status row prefix in `bkit status row`
  - `docs/decisions.jsonl` (`schema: 3`, `decided: { by: owner | agent, step, goal? }`)
  - Private outbox marker path `<git-common>/bkit-outbox/manage/*/active` (read by `.bkit/core/hooks/guardrails-context.js`)

### Data Schema Changes

None — no database tables, no new `status.jsonl` row schemas, and no `docs/data-schema.md` changes are required in `#1153`. Planned `#260` WS-5 (`owner-answer` / `DecisionAnswerRow` `via` and `words` validation, `decisions apply --by=manager`) and WS-11 (`manage-permission`) additions are explicitly labelled as planned in `#260` reconciliation.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Canonical managed-run ask-point inventory table | `.bkit/core/.bkit/workflows.md` | `command grep -n "Ask points" .bkit/core/.bkit/workflows.md`; `docs/capabilities.md` § Register | `.bkit/core/.bkit/workflows.md` (`#### Ask points`, lines 1030–1067) — covers the 8 `ASK_POINTS` defaults and layout, missing four-group managed-run authority classification | EXTEND | Add sibling `#### Managed-run ask-point authority` section directly after `#### Ask points` per Grill Q3=C so `#1153`, `#1164`, and `#260` share one home mirrored to `.bkit/workflows.md` via `bkit upgrade`. |
| Group 2 & Group 3 base rule wording | `.bkit/core/.agents/rules.md` | `command grep -n -iE "human\|owner\|ask\|confirm\|STOP\|person\|manager" .bkit/core/.agents/rules.md`; `.bkit/core/engine/tools/instructions-sources.ts` (`universalWorkflowSentences`) | `.bkit/core/.agents/rules.md` — holds all Universal and Orchestrator Rules mirrored across all 5 hosts | EXTEND | Add active managed-run exception clauses only to Group 2 (`Decide or ask`, `Auto-apply`, `Fix code not gates`, `Commit only your files` per Q1=A) and Group 3 (`Tracker issue creation`) while leaving Group 1 and Group 4 rules untouched. |
| Paired Group 2 shared prompt clauses & rule sync | `.bkit/instructions.md` | `command grep -n "### gate-opt-out-forbidden\|### decision-record-owner-words" .bkit/instructions.md`; `pnpm instructions:show fix-code-not-gates`; `.bkit/core/engine/tools/instructions.ts` (`syncClauses`, `syncCarry`, `syncRules`) | `.bkit/instructions.md` (`### gate-opt-out-forbidden`, `### decision-record-owner-words`, `## Rules`) — owns shared prompt clause propagation and retired-text archiving | EXTEND | Update `### gate-opt-out-forbidden` and slotted `### decision-record-owner-words` word-neutrally (`owner` → `owner\|manager`, moving prior text into `retired`), then run `pnpm instructions:sync` and `bkit upgrade` to update carrying prompts and all 5 host mirrors. |
| Automated ask-point authority parity audit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | `ls .bkit/core/engine/audits/workflows/ .bkit/core/engine/audits/repo/`; inspected `owner-wait-rows.test.ts`, `models-table-parity.test.ts`, `shipped-docs-refs.test.ts`, `rules-sync.test.ts`, `question-option-format.test.ts`; `docs/capabilities.md` § Register | None — `owner-wait-rows.test.ts` checks `owner-pause`/`owner-answer` wiring and `ASK_POINTS` recording only; `rules-sync.test.ts` checks managed-block byte equality only; `shipped-docs-refs.test.ts` checks doc references only; no audit enforces four-group authority parity or Group 4 non-delegation | NEW | Reason (a): in-repo searches found no candidate verifying four-group ask-point classification, core-to-mirror authority table parity, rule/prompt authority consistency, and Group 4 negative non-delegation. Reuses `catalogSection`, `parseRuleEntries`, `ruleBullets` (`instructions-sources.ts`), `ASK_POINTS` (`settings.ts`), and a `tableRowsUnder`-style escaped-pipe parser with zero runtime `dist/` code. |
| Test suite catalog registration | `docs/testing.md` | `command grep -n "owner-wait-rows" docs/testing.md` | `docs/testing.md` line 805 (table listing workflow markdown-invariant audits) | EXTEND | Add one row for `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` directly beside `owner-wait-rows.test.ts` (`Keep current`). |
| `#260` managed-run design contract | `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` | `command grep -n "manage-answer\|manage-assumption\|Ask points by workflow\|D5\|D23\|D34\|D47\|WS-5\|WS-10\|WS-13\|WS-14\|Run lifecycle\|Observability" docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` | `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` — holds the 14 contract sections with stale `manage-answer`/`manage-assumption` prose | EXTEND | Reconcile all 14 affected sections in place to reference the canonical four-group table, `#1193` live fields vs planned WS-5/WS-11 additions, Q1/Q2 boundaries, and WS-14/observability handoffs. |

## Architecture & Component Changes

This plan introduces **zero runtime `dist/` code** (`dist/cli.js` stays unchanged) and modifies only canonical markdown sources, synced host mirrors, one Vitest audit test file, `docs/testing.md`, and the `#260` design document.

**Ledger rows:** None

### Database Migrations

None — bkit owns no database or database migrations.

### Canonical Policy Table (WS-1)

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

- **Existence Check:** File exists (`#### Ask points` at lines 1030–1067).
- Add sibling heading `#### Managed-run ask-point authority` immediately after `#### Ask points` (before `### /bkit-debug — 11 steps`), containing:
  - Schema header defining Groups `1`–`4`, the runtime authority resolution flow, the strict active-run boundary (`<git-common>/bkit-outbox/manage/*/active` AND a session dispatched for a child FID registered under `<git-common>/bkit-outbox/manage/{PARENT_FID}/active`), and a note that downstream pass-policy extensions append a rightmost seventh `One-time pass` column (`pass | manual | hard-deny`) keyed by `Point`.
  - One `<!-- prettier-ignore -->` six-column table (`Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why`) classifying all 42 ask points across Groups `1` (8 rules), `2` (16 items including `rule:commit-only-your-files` and `workflow:debug.foreign-path` per Q1=A, and `workflow:startup.pre-status` per Q2=A), `3` (1 rule: `rule:tracker-issue-creation`), and `4` (17 rules, workflow stops, and prompt clauses including generic consumer fail-closed `rule:project-rules-confirm`).
  - Consumer-clean prose per `.bkit/core/.bkit/authoring.md` (zero `#NNNN` issue IDs, zero ledger keys, zero consumer names, zero bkit-repo-only rules/scripts, zero non-starter `docs/*.md §` headings, and zero bare `Recommended: none` tails).

### Base Rules, Shared Clauses & Host Mirrors (WS-2)

#### [MODIFY] `.bkit/core/.agents/rules.md`

- **Existence Check:** File exists (lines 1–210).
- Edit ONLY the five Group 2 and Group 3 rules, leaving Group 1 rules, Group 4 rules, and all `.bkit/core/workflows/*.md` files untouched (`0` workflow word growth):
  - `Tracker issue creation` (Group 3): add active managed-run clause citing `<git-common>/bkit-outbox/manage/*/active` and run-start `manage-permission` grant holding the owner's own words.
  - `Decide or ask` (Group 2): add active managed-run clause scoped to `<git-common>/bkit-outbox/manage/*/active` and a bound child-FID session so the manager answers Group 2 points by `Decision order`, recording `by: manager` (`step`, `goal?`) as an assumption — never as owner — and `via: manager` on directed status rows when relaying owner words, while keeping Group 4 owner-only.
  - `Auto-apply` (Group 2): add active managed-run clause routing Group 2 stops for a bound child-FID session to the manager (`by: manager` assumptions) and escalating Group 4 stops to the owner.
  - `Fix code not gates` (Group 2, 6 carried prompts): replace final sentence strictly word-neutrally (`31 → 31` words under `countWords`, preserving spaced `per-file / per-rule`): `Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager; every other route is refused.`
  - `Commit only your files` (Group 2, settled Q1=A): add concise managed-run clause citing `<git-common>/bkit-outbox/manage/*/active` (avoiding `universalWorkflowSentences` patterns) letting the manager triage parallel-worker overlaps while escalating foreign human edits.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** File exists (`### decision-record-owner-words` at line 4299, `### gate-opt-out-forbidden` at line 9189).
- Update `### gate-opt-out-forbidden` (`text`: ``lists a `Fix now` by `owner` `` → ``lists a `Fix now` by `owner|manager` ``; move prior text into `retired`, `0` net words).
- Update slotted `### decision-record-owner-words` (`text`: ``its `by` = `owner` answers`` → ``its `by` = `owner|manager` answers``; move prior text into `retired` before sync because `syncClauses` at `instructions.ts:987` skips `nearCopies` on slotted clauses; `0` net words).
- Run dry-run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then `pnpm instructions:sync` to auto-archive edited rule bullets in `## Rules` and propagate updates to carrying prompts.

#### [MODIFY] Synced prompts and five host mirrors (generated via `pnpm instructions:sync` and `pnpm tsx .bkit/core/engine/cli.ts upgrade`)

- **Existence Check:** Prompt sources exist under `.bkit/core/prompts/` (`bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-diagnose.md`, `bkit-debug-failure-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md`) and installed mirrors exist in `.bkit/workflows.md`, `.agents/rules.md`, `.claude/`, `.cursor/`, `.codex/`, `.opencode/`, and `.agents/plugins/bkit/`.
- Re-rendered cleanly by `pnpm instructions:sync` followed by `pnpm tsx .bkit/core/engine/cli.ts upgrade`; `scripts/gate/bkit-text-ceiling.json` stays untouched (`84055` prompts, `56196` workflows).

### Automated Parity Audit & Test Registration (WS-3)

#### [NEW] `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

- **Reuse Check:** Traced to `Reuse Inventory` row `Automated ask-point authority parity audit` (`NEW`, reason (a): no existing audit enforces four-group ask-point authority parity or Group 4 non-delegation). Placed in `.bkit/core/engine/audits/workflows/` per `docs/architecture.md` § File placement and excluded from `dist/` by `tsconfig.json` (`**/*.test.ts`).
- Reuses `catalogSection`, `parseRuleEntries`, and `ruleBullets` from `.bkit/core/engine/tools/instructions-sources.ts`, `ASK_POINTS` from `.bkit/core/engine/shared/settings.ts`, a local `tableRowsUnder`-style escaped-pipe parser preserving literal `—` and `\|` with exact heading/line diagnostics, and an inline `PRE_STATUS_WAIT` literal verified byte-for-byte against `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` (avoiding cross-test Vitest imports and avoiding non-test files compiled into `dist/`).
- Enforces all six verification invariants with structured CI failure payloads naming offending file, `Point` key, violated invariant/group, and recovery action:
  1. Core-to-mirror table parity, unique `Point` keys, valid Group `1`-`4` values, and consumer cleanliness (banning `#NNNN`, ledger keys, `bkit migrations`, `bkit:text:ceiling`).
  2. `ASK_POINTS` exhaustiveness (`ask:<point>` for all 8 keys).
  3. Workflow wait exhaustiveness (`owner-pause` `--field=reason=<r>`, prose `reason=draft`, `PRE_STATUS_WAIT` sites, `workflow:debug.ci-run`, post-summary open-question passes, `UNPROVEN` / `TEST EXCEPTION`, `Confirm Assumed Items`).
  4. Rule and prompt coverage against `.bkit/core/.agents/rules.md`, `.bkit/instructions.md` `## Rules`, and `.bkit/core/prompts/*.md` with a phrase/content-guarded non-ask allowlist (including `Other parallel agents` and `New worktree`).
  5. Mechanism-anchored positive Group 2/3 assertions (`bkit-outbox/manage/*/active`, `in an active managed run`, `owner|manager`).
  6. Broadened negative Group 4 non-delegation assertions across Group 4 rules and prompts, red-proofed with a synthetic Group 4 delegation fixture.

#### [MODIFY] `docs/testing.md`

- **Existence Check:** File exists (`owner-wait-rows.test.ts` row at line 805).
- Register `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` (`Unit (markdown-invariant)`) directly beside `owner-wait-rows.test.ts`.

### Design Contract Reconciliation (WS-4)

#### [MODIFY] `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md`

- **Existence Check:** File exists (1062 lines).
- Reconcile all fourteen affected sections (`## Data Model` lines 191/194, `### Flow: a worker asks` line 328, `### Ask points by workflow (D34)`, `D5`, `D23`, `D34`, `D47`, `### WS-5`, `### WS-10` line 861, `### WS-13` line 922, `### WS-14`, `### Run lifecycle`, `## Risks & Open Questions`, and `### Observability (D30)`) to:
  - Reference `.bkit/workflows.md` § Managed-run ask-point authority and reflect settled Q1=A, Q2=A, and all Group 4 boundaries.
  - Replace stale `manage-answer` / `manage-assumption` and inline decision-file prose with live `#1193` fields (`owner-answer.by`, `DIRECTED_ROW_TYPES` `by` / `via` / `words`, `DecisionAnswerRow` `step` / `goal`, reserved `manage-*`) and explicitly labelled planned WS-5/WS-11 additions (`decisions apply --by=manager`, `via` / `words` validation, `manage-permission`, `#1180` `step` + `goal`).
  - Document the WS-14 Q2=A retrospective `by: manager` attribution and early-crash orphan `{SESSION_DIR}/owner-answer.md` handoff, the WS-5/WS-14 observability reader updates (`ledgers/status.ts`, `summary.ts`, `bkit-harvest.mjs`, `commands/workflow/status.ts`, `docs/observability.md`), and the pre-WS-7 stale-`active` operator recovery note for `guardrails-tiers.js`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — no existing files or test suites are deleted or replaced. Prior wording of edited rules and shared clauses in `.bkit/instructions.md` is archived in `retired` blocks per the instructions contract (`pnpm instructions:sync`).

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` (mirrored to `.bkit/workflows.md`) | Add `#### Managed-run ask-point authority` schema header and 42-row six-column canonical table directly after `#### Ask points` (Task 1, mirrored in Task 2). |
| `.bkit/core/.agents/rules.md` (mirrored to `.agents/rules.md` and 5 host mirrors) | Add active managed-run clauses to Group 2/3 rules (`Tracker issue creation`, `Decide or ask`, `Auto-apply`, `Fix code not gates`, `Commit only your files`) with zero Group 1/4 edits (Task 2). |
| `.bkit/instructions.md` | Update `### gate-opt-out-forbidden` and slotted `### decision-record-owner-words` to `owner\|manager` (`0` net words) and sync edited rules via `pnpm instructions:sync` (Task 2). |
| `docs/testing.md` | Register `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` alongside `owner-wait-rows.test.ts` (Task 3). |
| `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` | Reconcile all 14 affected sections to the four-group table, `#1193` live fields vs planned WS-5/WS-11 additions, settled Q1=A/Q2=A, and WS-14/observability handoffs (Task 4). |
| `docs/decisions.jsonl` | Owner-confirmed ADR `1153-managed-run-ask-point-authority` (`decided.by: owner`, recording the four groups, active-run boundary, Q1=A/Q2=A, and bkit-repo-only Group 4 items `bkit migrations` and `bkit:text:ceiling update`) — recorded outside runbook tasks via the `/bkit-plan` owner confirmation pass or owner utility / Ship confirmation. |

## Rollback Strategy

Code-only — `git revert` sufficient.

Reverting the landed commit restores `.bkit/core/.bkit/workflows.md`, `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`, carried prompts, all five host mirrors, `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`, `docs/testing.md`, and `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` atomically with zero database or `dist/` runtime risk window.

## Agent Execution Runbook

Integration shape (advisory only): all four tasks fit in one task group (`4` tasks, `6` `TEST FIRST` tests in `1` test file — within `bkit.workflows.tasks` caps of `5` tasks / `25` tests per group and `10` tests / `3` test files per task) and can land in one PR or one local-landing cycle.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Canonical Ask-Point Inventory, Group 2/3 Rule & Prompt Sync, Parity Audit & `#260` Reconciliation

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add the canonical managed-run ask-point authority inventory to `.bkit/core/.bkit/workflows.md` and create `ask-point-authority.test.ts`
  - **CREATE:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: Vitest markdown-invariant parity audit reusing `catalogSection`, `parseRuleEntries`, and `ruleBullets` from `.bkit/core/engine/tools/instructions-sources.ts`, `ASK_POINTS` from `.bkit/core/engine/shared/settings.ts`, a `tableRowsUnder`-style escaped-pipe parser preserving literal `—` and `\|` with exact heading/line diagnostics, and an inline `PRE_STATUS_WAIT` literal verified against `owner-wait-rows.test.ts`, enforcing all six authority invariants and structured CI failure payloads
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: add `#### Managed-run ask-point authority` immediately after `#### Ask points` with the four-group schema header, runtime authority resolution flow, strict active-run boundary (`<git-common>/bkit-outbox/manage/*/active` AND a session dispatched for a child FID registered under `<git-common>/bkit-outbox/manage/{PARENT_FID}/active`), downstream rightmost seventh `One-time pass` column (`pass | manual | hard-deny`) note, and the complete 42-row `<!-- prettier-ignore -->` six-column table (`Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why`) incorporating owner-settled Q1=A (`rule:commit-only-your-files` and `workflow:debug.foreign-path` in Group 2), Q2=A (`workflow:startup.pre-status` in Group 2), generic fail-closed consumer `rule:project-rules-confirm` in Group 4, and consumer-clean prose per `.bkit/core/.bkit/authoring.md` (zero `#NNNN` issue IDs, zero ledger keys, zero consumer names, zero bkit-repo-only rules/scripts, zero non-starter `docs/*.md §` headings, zero bare `Recommended: none` tails)
  - **READ:** `ASK_POINTS` in `.bkit/core/engine/shared/settings.ts`: authoritative list of the 8 configurable workflow ask points
  - **READ:** `PRE_STATUS_WAIT` in `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: pre-status wait literal for lockstep parity check
  - **READ:** `catalogSection` in `.bkit/core/engine/tools/instructions-sources.ts`: fence-aware markdown section slicer
  - **READ:** `parseRuleEntries` in `.bkit/core/engine/tools/instructions-sources.ts`: parser for `.bkit/instructions.md` `## Rules` IDs
  - **READ:** `ruleBullets` in `.bkit/core/engine/tools/instructions-sources.ts`: parser for `.bkit/core/.agents/rules.md` managed-block bullets
  - **READ:** `tableRowsUnder` in `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`: markdown doc-table row parsing pattern
  - **READ:** `.bkit/core/.agents/rules.md`: source rules for Group 1–4 classification and `Other parallel agents` / `New worktree` non-ask verification
  - **READ:** `.bkit/core/workflows/bkit-design.md`: `owner-pause` reasons, prose `reason=draft`, Step 1 `PRE_STATUS_WAIT`, and post-summary open questions
  - **READ:** `.bkit/core/workflows/bkit-plan.md`: Step 1 `PRE_STATUS_WAIT` and post-summary open questions
  - **READ:** `.bkit/core/workflows/bkit-build.md`: `owner-pause`, `UNPROVEN`, and `TEST EXCEPTION` stops
  - **READ:** `.bkit/core/workflows/bkit-debug.md`: Step 1 `PRE_STATUS_WAIT` (`Q1 — Branch`), Step 2 `workflow:debug.ci-run`, `foreign-path`, and `loop` stops
  - **READ:** `.bkit/core/workflows/bkit-ship.md`: Step 1 `PRE_STATUS_WAIT`, `Confirm Assumed Items` (`reason=assumed`), and `reason=merge`
  - **READ:** `.bkit/core/.bkit/authoring.md`: prose, notation, and consumer-clean rules
  - **READ:** `docs/architecture.md`: audit test file placement under `.bkit/core/engine/audits/workflows/`
  - **READ:** `docs/security.md`: base safety rules and consumer-clean public content boundaries
  - **READ:** `docs/testing.md`: markdown-invariant guard design rules (mechanism-anchored assertions, red-proofed negative controls)
  - **DONE WHEN:** `.bkit/core/.bkit/workflows.md` holds `#### Managed-run ask-point authority` with all 42 classified rows, `pnpm format:tables:check` and `pnpm bkit:lint:prose` pass on it, and the three table, `ASK_POINTS`/wait, and rule-coverage tests in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose` fails on missing `#### Managed-run ask-point authority` section in `.bkit/core/.bkit/workflows.md`
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `every ASK_POINTS entry and workflow wait maps to a classified row` fails on unclassified `ASK_POINTS` keys and workflow wait sites before the authority table exists
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist` fails on unclassified ask-bearing `.bkit/core/.agents/rules.md` bullets before `rule:*` rows exist

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Update Group 2 and Group 3 rules and paired prompt clauses word-neutrally and sync all five host mirrors
  - **UPDATE:** `.bkit/core/.agents/rules.md`: add active managed-run exception clauses ONLY to `Tracker issue creation` (Group 3, citing `<git-common>/bkit-outbox/manage/*/active` and run-start `manage-permission` grant), `Decide or ask` (Group 2, scoped to `<git-common>/bkit-outbox/manage/*/active` and a bound child-FID session, `by: manager` with `step`/`goal?` and `via: manager` on directed rows when relaying owner words, Group 4 stays owner-only), `Auto-apply` (Group 2, routing Group 2 stops for a bound child-FID session to the manager and Group 4 stops to the owner), `Fix code not gates` (Group 2, 31 → 31 word replacement preserving spaced `per-file / per-rule`: `Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager; every other route is refused.`), and `Commit only your files` (Group 2 per owner Q1=A, concise managed-run clause citing `<git-common>/bkit-outbox/manage/*/active` without triggering `universalWorkflowSentences`); leave Group 1 rules, Group 4 rules, and `.bkit/core/workflows/*.md` untouched
  - **UPDATE:** `.bkit/instructions.md`: update `### gate-opt-out-forbidden` (``by `owner` `` → ``by `owner|manager` ``, `0` net words) and slotted `### decision-record-owner-words` (``its `by` = `owner` answers`` → ``its `by` = `owner|manager` answers``, `0` net words), moving each prior text into `retired`, then run dry-run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: updated via `pnpm instructions:sync` (`Fix code not gates` and `### gate-opt-out-forbidden`)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: updated via `pnpm instructions:sync` (`Fix code not gates` and `### gate-opt-out-forbidden`)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: updated via `pnpm instructions:sync` (`Fix code not gates`, `### gate-opt-out-forbidden`, and `### decision-record-owner-words`)
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md`: updated via `pnpm instructions:sync` (`### decision-record-owner-words`)
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-remediate.md`: updated via `pnpm instructions:sync` (`Fix code not gates`)
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-reproduce.md`: updated via `pnpm instructions:sync` (`Fix code not gates`)
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-soak.md`: updated via `pnpm instructions:sync` (`Fix code not gates`)
  - **UPDATE:** `.bkit/workflows.md`: re-rendered mirror of `.bkit/core/.bkit/workflows.md` via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.agents/rules.md`: re-rendered managed block (plus all five host mirrors `.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/plugins/bkit/`) via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **READ:** `universalWorkflowSentences` in `.bkit/core/engine/tools/instructions-sources.ts`: guard prohibiting `/bkit-*` workflow-exception phrasing in Universal Rules
  - **READ:** `syncClauses` in `.bkit/core/engine/tools/instructions.ts`: confirms slotted clauses require prior text in `retired` before sync
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: recorded prompt (`84055`) and workflow (`56196`) word ceilings (do not modify)
  - **READ:** `.bkit/core/prompts/bkit-plan-update.md`: Group 4 human-confirmation checkbox guard checked by negative audit
  - **READ:** `.bkit/core/prompts/bkit-utility-update-decisions.md`: Group 4 `decided.by: owner` immutability guard checked by negative audit
  - **READ:** `.bkit/core/engine/audits/repo/rules-sync.test.ts`: managed-block byte-equality test
  - **READ:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: verifies no bare `Recommended: none` tails in shipped docs
  - **READ:** `.bkit/core/.bkit/authoring.md`: spaced `/` and closed-set `` `owner|manager` `` notation rules
  - **READ:** `docs/security.md`: host-independent base safety rules and owner-only ceiling update rule
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm bkit:text:ceiling check`, `pnpm bkit:test:file .bkit/core/engine/audits/workflows/ask-point-authority.test.ts`, `rules-sync.test.ts`, `shipped-docs-refs.test.ts`, and `question-option-format.test.ts` all pass with zero `.bkit/core/workflows/*.md` edits and zero edits to `scripts/gate/bkit-text-ceiling.json`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table` fails on missing `#### Managed-run ask-point authority` section in rendered `.bkit/workflows.md` before `bkit upgrade`
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager` fails on missing `bkit-outbox/manage/*/active` scoping on Group 2/3 rules and `owner`-only prompt clauses in `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, and `bkit-debug-failure-diagnose.md`
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 4 rules and prompts never delegate authority to the manager` fails on missing Group 4 table rows before Tasks 1–2 land and verifies a synthetic Group 4 manager-delegation fixture produces a structured CI diagnostic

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

- [ ] **TASK 4:** Reconcile `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` across all fourteen affected sections
  - **UPDATE:** `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md`: update all 14 affected sections (`## Data Model` lines 191/194, `### Flow: a worker asks` line 328, `### Ask points by workflow (D34)`, `D5`, `D23`, `D34`, `D47`, `### WS-5`, `### WS-10` line 861, `### WS-13` line 922, `### WS-14`, `### Run lifecycle`, `## Risks & Open Questions`, and `### Observability (D30)`) to cite `.bkit/workflows.md` § Managed-run ask-point authority, replace stale `manage-answer` / `manage-assumption` and inline decision-file prose with live `#1193` fields (`owner-answer.by`, `DIRECTED_ROW_TYPES` `by` / `via` / `words`, `DecisionAnswerRow` `step` / `goal`, reserved `manage-*`) vs explicitly labelled planned WS-5/WS-11 additions (`decisions apply --by=manager`, `via` / `words` validation, `manage-permission`, `#1180` `step` + `goal`), reflect settled Q1=A/Q2=A and Group 4 boundaries, record the WS-14 Q2=A retrospective attribution and orphan `{SESSION_DIR}/owner-answer.md` handoff, record the WS-5/WS-14 observability reader handoffs (`ledgers/status.ts`, `summary.ts`, `bkit-harvest.mjs`, `commands/workflow/status.ts`, `docs/observability.md`), and note the pre-WS-7 stale-`active` operator recovery for `guardrails-tiers.js`
  - **READ:** `DIRECTED_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts`: live `#1193` directed row types, `by`/`via` values, and reserved prefixes
  - **READ:** `DecisionAnswerRow` in `.bkit/core/engine/ledgers/status.ts`: live `decision-answer` fields (`step`, `goal`, `by`, `assumed`)
  - **READ:** `docs/data-schema.md`: live checkout and private outbox record contracts
  - **READ:** `docs/observability.md`: current signal and alert contracts for the WS-5/WS-14 observability handoff note
  - **READ:** `.bkit/core/.bkit/workflows.md`: finalized `#### Managed-run ask-point authority` table and `Point` keys from Task 1
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** All 14 affected sections of `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` align with `.bkit/core/.bkit/workflows.md`, live `#1193` `status.ts` fields, and settled Q1=A/Q2=A with zero stale `manage-answer`/`manage-assumption` contradictions, and `pnpm format:tables:check` and `pnpm format:check` pass
  - **TEST FIRST:** n/a — repo-internal design documentation reconciliation with no runtime or test-checked behaviour change

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `bkit check` pass.
- [ ] **Test Synchronization:** Existing audit and sync suites (`rules-sync.test.ts`, `shipped-docs-refs.test.ts`, `question-option-format.test.ts`, `owner-wait-rows.test.ts`, `instructions.test.ts`, `instructions-sources.test.ts`) pass alongside `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`.
- [ ] **Build Configuration:** `tsconfig.json` excludes `**/*.test.ts`, keeping `ask-point-authority.test.ts` out of `dist/`, and `pnpm bkit:check:dist` confirms zero unexpected `dist/` changes.
- [ ] **Unit (`.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`):** `pnpm bkit:test:file .bkit/core/engine/audits/workflows/ask-point-authority.test.ts` passes all six authority-parity, cleanliness, `ASK_POINTS`, workflow-wait, rule-coverage, Group 2/3 scoping, and Group 4 non-delegation tests (including synthetic negative controls).
- [ ] **Instruction Sync & Word Ceiling:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm bkit:text:ceiling check`, `pnpm format:tables:check`, and `pnpm bkit:lint:prose` all exit `0` with zero edits to `.bkit/core/workflows/*.md` or `scripts/gate/bkit-text-ceiling.json`.
- [ ] **Dogfood Install Parity:** `pnpm build && node dist/cli.js install --all` on a fresh scratch consumer under `tmp/` confirms rendered `.bkit/workflows.md`, `.agents/rules.md`, and all five host mirrors include the updated rules, paired prompt clauses, and consumer-clean authority table with zero drift (`bkit check` exits `0`).

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Review the rendered `#### Managed-run ask-point authority` table in `.bkit/workflows.md` and confirm every Group 1–4 row matches your expectations and leaves room for `#1164`'s `One-time pass` column.
- [ ] **Step 2:** Confirm the `1153-managed-run-ask-point-authority` row in `docs/decisions.jsonl` carries `decided.by: owner` (covering the four groups, active-run child-FID boundary, settled Q1=A/Q2=A, and repo-only Group 4 items `bkit migrations` and `bkit:text:ceiling update`).
- [ ] **Step 3:** Inspect the diff of `.bkit/core/.agents/rules.md` and `.bkit/core/prompts/` to verify that only Group 2/3 rules and the two paired Group 2 prompt clauses changed, while Group 1, Group 4, and `.bkit/core/workflows/*.md` remained untouched.
