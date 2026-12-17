<!-- bkit:anchor
baseSha: 56696b029f9c22261eba5e8962c64e6049a6e8f6
baseRef: origin/dev
designPath: docs/plans/202612/1153-may-answer-each-design.md
designBaseSha: 56696b029f9c22261eba5e8962c64e6049a6e8f6
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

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
| **Unstaged subagent text-ceiling constraint (`0` net word delta)** | Because `@bkit-build-plan-tasks` forbids `git add` and `scripts/gate/bkit-text-ceiling.mjs` (`lower`) counts staged index files only while `check` and `agent-text-ceiling.test.ts` count disk and fail on both growth and shrinkage, unstaged `/bkit-build` steps must produce an exact `0` net prompt word delta (`84055 → 84055`) and exact `0` workflow word delta (`56196 → 56196`), never relying on `pnpm bkit:text:ceiling lower` inside an unstaged subagent step (`lower` is reserved for staged maintainer runs only). |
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
| Canonical `#### Managed-run ask-point authority` table in `.bkit/core/.bkit/workflows.md` has six columns, all 43 rows (`8` Group 1, `17` Group 2, `1` Group 3, `17` Group 4), unique `Point` keys, valid `Group` values (`1`-`4`), preserves literal `—` and escaped pipe characters, rejects leaked internal IDs (`#NNNN`, ledger keys, `bkit migrations`, `bkit:text:ceiling`), and emits structured CI diagnostics (file, `Point`, invariant, recovery) on malformed or leaky rows | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 1 |
| Every entry in `ASK_POINTS` (`settings.ts`), every `owner-pause` `--field=reason=<r>`, prose `reason=draft` (`bkit-design.md`), every `PRE_STATUS_WAIT` site (verified in lockstep with `owner-wait-rows.test.ts`), `workflow:debug.ci-run`, post-summary open-question passes, `UNPROVEN` / `TEST EXCEPTION`, and `Confirm Assumed Items` maps to a classified table row (with Q1=A `workflow:debug.foreign-path` and Q2=A `workflow:startup.pre-status` in Group 2) | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 1 |
| Every ask-bearing bullet in `.bkit/core/.agents/rules.md` maps to a `rule:<id>` row validated against `.bkit/instructions.md` `## Rules` (including Q1=A `rule:commit-only-your-files` in Group 2 while exempting the synthetic consumer fail-closed key `rule:project-rules-confirm` in Group 4 from `parseRuleEntries` lookup), and every non-ask allowlist entry (including `Other parallel agents` and `New worktree`) carries a phrase/content guard that fails if ask/confirm wording is added | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 1 |
| Rendered `.bkit/workflows.md` mirror matches `.bkit/core/.bkit/workflows.md` `#### Managed-run ask-point authority` rows identically after `bkit upgrade` | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 2 |
| Group 2 and Group 3 rule bullets carry mechanism-anchored active-run scoping (`bkit-outbox/manage/*/active` and bound child-FID scoping on `Decide or ask`, `Auto-apply`, `Tracker issue creation`, and `Commit only your files`; `in an active managed run` on `Fix code not gates`), and paired Group 2 prompt clauses in `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, and `bkit-debug-failure-diagnose.md` accept the `owner` or `manager` union | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 2 |
| Reading Group 4 rows from the rendered `.bkit/workflows.md` mirror created by `bkit upgrade`, no Group 4 rule bullet in rendered `.agents/rules.md` and no targeted Group 4 prompt clause (`TEST EXCEPTION`, human-confirmation checkboxes, `decided.by: owner` immutability — permitting the untouched owner-approved phrase `build orchestrator after the owner approves it`) delegates to `manager`, `orchestrator`, `standing permission`, `run-start grant`, `managed run`, or `manage-permission`, red-proofed with a synthetic Group 4 delegation fixture asserting structured CI diagnostics | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 2 |
| Shared rule/clause sync, `universalWorkflowSentences`, `Auto-apply` fallback branches, `Fix code not gates` / `gate-opt-out-forbidden` carriers, managed-block parity, shipped-doc reference cleanliness, question-option format, agent wording, and word-ceiling unit audits pass (`instructions.test.ts`, `instructions-sources.test.ts`, `instructions-coverage.test.ts`, `rules-sync.test.ts`, `agent-text-ceiling.test.ts`, `shipped-docs-refs.test.ts`, `question-option-format.test.ts`, `agent-wording.test.ts`) | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 2 |
| Exact `0` workflow word delta (`56196 → 56196`), exact `0` net prompt word delta (`84055 → 84055`) with `scripts/gate/bkit-text-ceiling.json` untouched, `pnpm format:tables:check`, and `pnpm bkit:lint:prose` pass | Static | `scripts/gate/bkit-text-ceiling.mjs` | 2 |
| Rendered five host mirrors (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/plugins/bkit/`), `.agents/rules.md`, `.bkit/workflows.md`, and `.bkit/version` stay in sync with zero drift under `node dist/cli.js check` and `core.integration.test.ts` | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 2 |
| rejects unclassified PAUSE_QUESTION, Q1 heading, per-workflow owner-pause, and prose reason waits | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 5 |
| rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 6 |
| Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 7 |
| Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 8 |
| workflow pause extractor rejects unclassified PAUSE_QUESTION, Q1, Action needed, and reordered owner-pause sites reusing reason=decision | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 9 |
| authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 10 |
| validateAuthorityTable rejects prose-header leaks, backticked issue refs, non-1153 ledger keys, and mid-cell bare Recommended: none | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 11 |
| parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 12 |
| authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 13 |
| canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 14 |
| every ASK_POINTS entry and workflow wait maps to a classified row | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 14 |
| Group 4 workflow and prompt surface collectors catch delegation in Confirm Assumed Items body, build Sensitive files gap and hard-blocker-accept, debug Sensitive file body, post-summary owner answers, and weakened prompt TEST EXCEPTION lines | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 15 |
| validateAuthorityTable rejects swapping an unpinned Group 4 rule such as rule:production-merge with a Group 1 rule | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 16 |
| Group 4 workflow scan catches manager delegation in Confirm Assumed Items, build sensitive-file and accept bodies, debug sensitive approval, and hyphenated managed-run wording | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 17 |
| validateAuthorityTable rejects swapping Group 4 owner-only security rules out of Group 4 | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 18 |
| findUnclassifiedWorkflowPauses rejects plain or digit-bearing PAUSE_QUESTION values and quoted, space-separated, or line-continued owner-pause commands | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 19 |
| validateAuthorityTable rejects leaks in post-table prose and fenced blocks under Managed-run ask-point authority | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 20 |
| parseAuthorityTable rejects separator column-count mismatches and ignores single-line inline triple-backtick spans | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 21 |
| findUnclassifiedWorkflowPauses rejects quoted owner-pause reasons, Q{n} headings, digit-bearing PAUSE_QUESTION, combined prose waits, and prose-word collisions | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 22 |
| validateAuthorityTable rejects consumer-unclean leaks in post-table prose, fenced blocks, and repo-qualified issue references | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 23 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2026-12-16)_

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

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above. _(Confirmed by owner on 2026-12-16)_

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption (Stage 1 owner sign-off happens at Plan Gate 1):** Confirming Q1 and ticking Gate 1 on this plan serves as the owner's Stage 1 sign-off on the complete audited 43-row four-group inventory (`8` Group 1, `17` Group 2, `1` Group 3, `17` Group 4 — including settled Grill `Q1:A Q2:A Q3:C Q4:A`, settled Design Open Questions `Q1:A Q2:A`, keeping unconditional prohibitions `Other parallel agents` and `New worktree` `NEVER --force` in the content-guarded non-ask allowlist, and the exact replacement wording for all five edited Group 2/3 rules), allowing `/bkit-build` to land `WS-1` through `WS-4` in one continuous run → if the owner selects Option `B` on Q1, `WS-1` lands in its own review PR before `WS-2` begins.
- **Assumption (Exact `0` net word delta during unstaged build steps):** Replacing the final sentence of `Fix code not gates` (`31 → 31` words, compliant spaced `per-file / per-rule`, no `;` chaining) and updating `### gate-opt-out-forbidden` (`42 → 42` words, `` `owner|manager` ``, no `;` chaining) and slotted `### decision-record-owner-words` (`30 → 30` words, `` `owner|manager` ``) keeps `.bkit/core/prompts/` at an exact `0` net word delta (`84055 → 84055` words) and `.bkit/core/workflows/` untouched (`56196 → 56196` words) with zero edits to `scripts/gate/bkit-text-ceiling.json` → because `pnpm bkit:text:ceiling lower` counts staged index files only and `@bkit-build-plan-tasks` forbids `git add`, any non-zero prompt or workflow word delta during unstaged build steps breaks `agent-text-ceiling.test.ts` and must be corrected word-neutrally (`lower` is reserved for staged maintainer runs only; any net increase stops and escalates to the owner per `1180-word-neutral-instruction-budget`).
- **Assumption (Owner-confirmed ADR recorded via `/bkit-plan` Step 8.8; deferrals recorded now):** Because no runbook task writes or checks ledger rows and subagents stamp `decided.by: agent` (`docs/architecture.md` § Knowledge / Decisions JSONL Ledgers), the seven `Out of Scope` deferral rows are already appended to `docs/deferrals.jsonl` and listed on `**Ledger rows:**`, while answering `Q1` below triggers `/bkit-plan` Step 8.8 with a non-subagent invocation to append `1153-managed-run-ask-point-authority` (`decided.by: owner`, recording the four groups, active-run child-FID boundary, settled Q1=A/Q2=A, and bkit-repo-only Group 4 items `bkit migrations` and `bkit:text:ceiling update`) and add its key to `**Ledger rows:**` → if `Q1` is skipped or the ADR is left as `decided.by: agent`, Success Criterion 5 is unmet and `prompt:owner-decision-immutability` does not protect the ADR.
- **Assumption (No cross-test import or non-test engine helper for `PRE_STATUS_WAIT`):** Because `tsconfig.json` compiles all non-`*.test.ts` files under `.bkit/core/engine/` into `dist/` and importing `owner-wait-rows.test.ts` would execute its top-level Vitest suites twice, `ask-point-authority.test.ts` defines the exact `PRE_STATUS_WAIT` literal and asserts it matches `owner-wait-rows.test.ts` on disk → if `owner-wait-rows.test.ts` changes the literal without updating `ask-point-authority.test.ts`, the audit fails immediately with a clear parity error.
- **Open questions:**
  - **Q1 — Confirm the complete ask-point authority inventory, the managed-run rule wording, and record the owner decision:**
    Before implementation edits any shared agent rules, confirm the complete 43-row classification table, the exact wording additions for the five manager-answerable or permission-gated rules, and recording this four-group authority policy as an owner-confirmed decision (covering the four groups, the active managed-run session boundary, the already-settled `Q1` and `Q2` classifications, and this repository's owner-only migration and word-ceiling rules).
    - A) Confirm the 43-row inventory, the exact five-rule wording updates, and the owner decision record (`1153-managed-run-ask-point-authority` in `docs/decisions.jsonl`), and land all four workstreams (`WS-1` through `WS-4`) in one continuous build run — settles Stage 1 owner sign-off and records `decided.by: owner` via `/bkit-plan` Step 8.8 with no extra PR cycle.
    - B) Confirm the 43-row inventory and owner decision record now, and land only the canonical table (`WS-1`) in a separate review PR before applying the five rule and paired prompt wording updates (`WS-2`) — adds an extra review cycle between Stage 1 and Stage 2 in exchange for inspecting `.bkit/core/.bkit/workflows.md` before `.bkit/core/.agents/rules.md` changes.
    - **Recommended:** A — `Decision order` Step 3 (`.agents/rules.md` § `Major changes` and `docs/plans/202612/1153-may-answer-each-design.md` § `Key Edge Cases` allow Stage 1 sign-off at Plan Gate 1 once the complete 43-row table and exact rule wording are presented for confirmation, avoiding a second run).
    - **Owner decision (2026-12-16):** A — confirmed the 43-row four-group inventory, exact five-rule wording updates, and owner ADR `1153-managed-run-ask-point-authority` (`decided.by: owner`), landing `WS-1` through `WS-4` in one continuous build run.
    - **Default if unanswered:** the plan stops at Gate 1 until you answer.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2026-12-16)_

---

## Alternative Approaches & Recommendations

- **Smallest alternative (Approach C — pure-prose inventory table without an automated parity audit, or inline per-workflow rewrites; rejected in `docs/plans/202612/1153-may-answer-each-design.md` § Approaches Considered):** Writing only the Markdown table in `.bkit/core/.bkit/workflows.md` and rule edits without `ask-point-authority.test.ts` leaves out CI-enforced drift detection and gives up protection against the exact `#1151` contradiction class (`by` = `owner` in prompts vs `or the manager` in rules) and unclassified future ask points (`#1155`, `#1188`). Inline rewrites across all six workflow files also violate the word-ceiling budget (`1180-word-neutral-instruction-budget`) and cite unbuilt WS-5/WS-14 commands (`Verify symbols first`). **Plan does not take it** — decided by `Decision order` Step 1, Step 2 (`1180-word-neutral-instruction-budget`), Step 5, and Step 6 (`Checks over instructions`, `Fewer tokens`).
- **Approach A (taken — contract-tested canonical Markdown inventory + targeted Group 2/3 rule and paired prompt updates + `#260` reconciliation):** Keeps one stably keyed six-column Markdown table inside `.bkit/core/.bkit/workflows.md` (ready for `#1164`'s rightmost `One-time pass` column), edits only Group 2 and Group 3 rules in `.bkit/core/.agents/rules.md` plus two paired Group 2 shared prompt clauses in `.bkit/instructions.md` (`0` workflow word growth, `0` net prompt word growth), verifies all invariants in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`, and reconciles `#260`. Decided by `Decision order` Step 1, Step 2 (`489-no-code-without-a-production-caller`, `rules-are-the-base-guard-hooks-add-to-them-never-replace-them`), Step 5, and Step 6 (`Checks over instructions`, `One home per fact`, `Fewer tokens`).
- **Approach B (rejected — typed TypeScript policy registry generating the Markdown table):** Adding `.bkit/core/engine/shared/ask-policy.ts` and a table generator before WS-5, WS-7, or `#1164` exist creates dead production runtime code (`489-no-code-without-a-production-caller`, `No speculative scope`), cannot be imported by plain JS hooks under `.bkit/core/hooks/`, and adds a `dist/` rebuild cycle to doc changes. Decided by `Decision order` Step 1, Step 2 (`489-no-code-without-a-production-caller`), and Step 5.
- **Future phase recommendation:** Once `#260` WS-5, WS-7, or `#1164` introduce live runtime callers, graduate the stable `Point` keys from `.bkit/core/.bkit/workflows.md` into runtime validation without renaming keys (`Decision order` Step 5, `One home per fact`).

## Out of Scope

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

## Suggested Scope Expansion

Note: `1188-guardrails-hard-deny-owner-answer-in-managed-run` (originally pointed at `#1153` by `#1188`) is explicitly classified `Exempt` under `Out of Scope` above and re-pointed to `#260` WS-7. Input coverage note: `plan-related-issues.md` reported `Search unavailable.`, `related-deferrals.md` kept 20 of 42 lines, and `related-failures.md` kept 6 of 19 lines; unread rows were not inspected and their absence is not evidence.

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Broaden `universalWorkflowSentences` to catch all prepositions, articles, and wrapped continuation lines | `docs/deferrals.jsonl` (`1151-rules-say-workflow-challenge-low-bkit-core-engine-tools-instructions-sources-ts-156`, `OPEN`) | Task 2's Universal Rule guard in `.bkit/core/engine/tools/instructions-sources.ts` | Keep deferred — runtime tooling change outside `#1153`; manually verify new Universal Rule phrasing avoids every `/bkit-*` workflow-exception form. |
| Assert `Auto-apply` no-route fallback branches in `instructions.test.ts` | `docs/deferrals.jsonl` (`1151-rules-say-workflow-challenge-low-bkit-core-engine-tools-instructions-test-ts-1903`, `OPEN`) | Task 2's edit to `Auto-apply` and `instructions.test.ts` | Keep deferred — preserve both existing fallback branches verbatim when editing `Auto-apply` in Task 2. |
| Include `{file}` and `{gate rule}` in `forbidden-step-blocked` `BLOCKED` templates | `docs/deferrals.jsonl` (`1151-rules-say-workflow-challenge-low-bkit-instructions-md-9271`, `OPEN`) | `.bkit/instructions.md` adjacent to `### gate-opt-out-forbidden` | Keep deferred — touches `.bkit/core/workflows/bkit-build.md` and grows workflow word count. |
| Restrict `bkit-build.md:214` `Fix now` adds-opt-out rule to `Fix code not gates` (excluding `No downgrades`) | `docs/deferrals.jsonl` (`1151-rules-say-workflow-challenge-low-bkit-core-workflows-bkit-build-md-214`, `OPEN`) | `rule:fix-code-not-gates`, `rule:no-downgrades`, and `prompt:gate-opt-out-forbidden` | Keep deferred — workflow edit outside `#1153`. |
| Bind `counters grant` `continuedByOwner` to the loop's own `owner-pause` reason (`loop` / `merge`) | `docs/deferrals.jsonl` (`1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-counters-ts-309-3e00ebeb`, `OPEN`) | `ask:debug.soak`, `ask:ship.merge`, `workflow:ship.confirm-assumed`, and `workflow:debug.foreign-path` | Keep deferred — engine fix in `counters.ts`, outside `#1153`. |
| Fix `unlinkedAgentDecisions` numeric `ts` comparison in `workflows.ts:2262` | `docs/deferrals.jsonl` (`1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-2262-0f2c7f24`, `OPEN`) | `## Decisions Taken Without You` referenced in Task 4 `#260` reconciliation | Keep deferred — engine fix outside `#1153`. |
| `instructions:sync` retiring current wording or duplicating `retired` entries | `docs/failures.jsonl` (`instructions-sync-retires-current-wording-and-duplicates`, `OPEN`) | Task 2 runs `pnpm instructions:sync` on `.bkit/instructions.md` | Keep deferred — separate engine tooling bug; inspect dry-run output in Task 2 before `--write`. |
| Resolve capitals outside the five harms in shared clauses (`plan-out-of-scope`, `build-blockers`) | `docs/failures.jsonl` (`shared-clause-capitals-outside-five-harms`, `OPEN`) | `.bkit/instructions.md` `## Clauses` | Keep deferred — unrelated clauses; avoid non-invariant capitals in `#1153`'s new wording. |
| 60s lock-wait timeout on `vitest run .bkit/core/engine/render -u` inside `bkit:generate` | `docs/failures.jsonl` (`steps-finish-generate-render-snapshot-lock-wait-60s`, `OPEN`) | Task Group 1 `bkit:generate` finish | Keep deferred — infra lock contention; rerun with higher `LOCAL_STACK_LOCK_WAIT_S` if hit. |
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
- [ ] **Existing-Solution Search (reuse over duplicate):** In-repo searches across `.bkit/core/engine/audits/`, `.bkit/core/engine/tools/`, `.bkit/core/.bkit/`, `.bkit/instructions.md`, and `docs/capabilities.md` are recorded in `Reuse Inventory` (`5` `EXTEND`, `1` `NEW`).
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
| `#260` managed-run design contract | `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` | `command grep -n "manage-answer\|manage-assumption\|Ask points by workflow\|D5\|D12\|D23\|D34\|D37\|D47\|WS-5\|WS-7\|WS-10\|WS-13\|WS-14\|WS-16\|Run lifecycle\|Observability\|text:ceiling raise\|Accept (assumed)" docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` | `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` — holds 24 contract sites (`14` original sections plus `10` additional stale attribution, `--answer`/`--deviation`, and `bkit:text:ceiling raise` sites) | EXTEND | Reconcile all 24 affected sites in place to reference the canonical four-group table, `#1193` live fields vs planned WS-5/WS-11 additions, `bkit:text:ceiling update` (not nonexistent `raise`), Q1/Q2 boundaries, and WS-14/observability handoffs. |

## Architecture & Component Changes

This plan introduces **zero runtime `dist/` code** (`dist/cli.js` stays unchanged) and modifies only canonical markdown sources, synced host mirrors, one Vitest audit test file, `docs/testing.md`, and the `#260` design document.

**Ledger rows:** `1153-managed-run-ask-point-authority`, `1153-manager-answer-command-and-attribution-readers`, `1153-managed-run-guard-tier-permission-verb-and-stale-active-diagnostics`, `1153-wire-managed-run-ask-flows-into-phase-workflows`, `1153-one-time-owner-passes-and-engine-check`, `1153-runtime-typescript-ask-policy-registry`, `1153-in-flight-sibling-ask-points-1155-1188`, `1188-guardrails-hard-deny-owner-answer-in-managed-run`

### Database Migrations

None — bkit owns no database or database migrations.

### Canonical Policy Table (WS-1)

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

- **Existence Check:** File exists (`#### Ask points` at lines 1030–1067; `Fixer reads the answer` at line 1027).
- Add a brief cross-reference on line 1027 (`Fixer reads the answer`) pointing readers from `(an answer whose by is not owner is not the owner's)` to `§ Managed-run ask-point authority` for managed-run manager answers so it does not read as contradicting Task 2's `` `by` = `owner|manager` `` prompt clause.
- Add sibling heading `#### Managed-run ask-point authority` immediately after `#### Ask points` (before `### /bkit-debug — 11 steps`), containing:
  - A dense, current-state, consumer-clean schema header defining Groups `1-4` (`1` Already covered, `2` Manager may answer, `3` Standing permission, `4` Owner only, always), the runtime authority resolution flow, and the strict active-run boundary (`<git-common>/bkit-outbox/manage/*/active` and a session dispatched for a child FID registered under `<git-common>/bkit-outbox/manage/{PARENT_FID}/active`). Keep all roadmap notes (such as `#1164` appending a rightmost seventh `One-time pass` column `` `pass|manual|hard-deny` `` and planned WS-5/WS-11 additions) out of shipped `.bkit/core/.bkit/workflows.md` (they belong in `#260`, the owner ADR, and test comments per `.bkit/core/.bkit/authoring.md` § Current state).
  - Consumer-clean prose per `.bkit/core/.bkit/authoring.md` (zero `#NNNN` issue IDs, zero ledger keys, zero consumer names, zero bkit-repo-only rules or scripts, zero non-starter `docs/*.md §` headings, zero bare `Recommended: none` tails, zero `;` chaining, zero en-dash ranges, and zero `agent-wording.test.ts` banned phrases).
  - The complete 43-row `<!-- prettier-ignore -->` six-column canonical table (`8` Group 1, `17` Group 2, `1` Group 3, `17` Group 4) for Gate 1 owner sign-off and Task 1 implementation:

<!-- prettier-ignore -->
| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |
| --- | --- | --- | --- | --- | --- |
| `rule:recommend-do-not-decide` | `.agents/rules.md` § Basic Principles | Leave human choices open, and only an orchestrator settles under `Decide or ask` | `1` | — | Already delegates settlement to orchestrators under `Decide or ask`. |
| `rule:check-gates-first` | `.agents/rules.md` § Workflows & Process | Verify every item of a gate checklist before moving past it | `1` | — | Mechanical checklist gate that raises no owner question on its own. |
| `rule:commits` | `.agents/rules.md` § Git, CI & Merges | Commit early and often without asking for confirmation | `1` | — | Already permits commits without asking for confirmation. |
| `rule:pre-push` | `.agents/rules.md` § Git, CI & Merges | Fix a hook failure locally, or document it and stop | `1` | — | Mechanical hook or gate stop routed through the workflow failure or decision path. |
| `rule:no-downgrades` | `.agents/rules.md` § Testing & Debugging | Do not downgrade or disable checks, and stop if no other fix works | `1` | — | Technical stop rule routed through `Auto-apply` and the workflow decision path. |
| `rule:clis-over-dashboards` | `.agents/rules.md` § Testing & Debugging | Check CI, deploy, and provider state with local CLIs instead of asking | `1` | — | Prohibits asking the user when a local CLI provides the answer. |
| `rule:workflow-pushes` | `.agents/rules.md` § Git, CI & Merges | Assert branch non-empty and run one push when a workflow mandates it | `1` | — | Already covers pushes mandated by a workflow, including managed batch pushes. |
| `rule:integration-merge` | `.agents/rules.md` § Git, CI & Merges | Feature PR squash-merge into `dev` inside a workflow is pre-approved | `1` | — | Already pre-approved inside workflows for integration-branch merges. |
| `rule:decide-or-ask` | `.agents/rules.md` § Orchestrator Rules | Rank options by `Decision order` and ask when `ask: true` or reserved | `2` | `decision-answer` or `owner-answer` with `by: manager`, `step`, and `goal`; `directed-*` with `via: manager` for relayed owner words | Lets the manager answer Group 2 decision points as assumptions for a bound child FID while keeping Group 4 owner-only. |
| `rule:auto-apply` | `.agents/rules.md` § Orchestrator Rules | Follow the step's route or fallback when a rule asks a person or stops | `2` | `decision-answer` or `owner-answer` with `by: manager`, `step`, and `goal` | Routes Group 2 between-step stops for a bound child FID to the manager under `Decide or ask` while escalating Group 4 stops to the owner. |
| `rule:fix-code-not-gates` | `.agents/rules.md` § Testing & Debugging | Targeted `per-file / per-rule` config opt-out confirmed at a decision pause | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | Binds manager confirmation of a targeted opt-out strictly to an active managed run at a decision pause. |
| `prompt:gate-opt-out-forbidden` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md` | Allow a config opt-out only on a recorded `Fix now` answer with matching `fixTask` | `2` | `decision-answer` with `by` in `owner\|manager` | Accepts `Fix now` answers from `owner\|manager` so workers do not loop refusing manager-approved opt-outs. |
| `prompt:decision-answers-override` | `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-diagnose.md` | Run `bkit decisions answers` and override the strategy angle from its answers | `2` | `decision-answer` with `by` in `owner\|manager` | Accepts `by` = `owner\|manager` answers so remediation and diagnosis workers follow manager strategy guidance. |
| `rule:commit-only-your-files` | `.agents/rules.md` § Git, CI & Merges | Stop and ask when a file you touched also carries another agent's edits | `2` | `owner-answer` or `directed-*` with `by: manager` | Lets the manager triage parallel-worker edit overlaps for a bound child FID while escalating foreign human edits to the owner. |
| `ask:design.grill` | `.bkit/core/workflows/bkit-design.md` § Step 3 — Grill | Interview and draft-acceptance pauses (`owner-pause` `reason=grill` or `draft`) | `2` | `owner-answer` or `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers routine grill and draft turns as assumptions while escalating Group 4 major or scope choices. |
| `ask:build.verify` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Group verify gap and loop pauses (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers loop routing and `Fix now` as assumptions while verify-gap accepts stay Group 4. |
| `ask:build.holistic` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Holistic verify gap and loop pauses (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers loop routing and `Fix now` as assumptions while holistic-gap accepts stay Group 4. |
| `ask:build.challenge` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Challenge finding pauses (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers `Fix now` and `MEDIUM` / `LOW` fixable `Accept` as assumptions while `HIGH`, `CRITICAL`, and unfixable accepts stay Group 4. |
| `ask:build.tests` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Test loop pause on `stuck` or `worse` trend (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers `Try again` or `Stop` loop routing as an assumption. |
| `ask:debug.fix` | `.bkit/core/workflows/bkit-debug.md` § Loop Question | Debug fix loop pause on `stuck` or `worse` trend (`owner-pause` `reason=loop`) | `2` | `owner-answer` or `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers fix-loop continuation or stop routing as an assumption. |
| `ask:debug.soak` | `.bkit/core/workflows/bkit-debug.md` § Loop Question | Debug soak loop pause on `stuck` or `worse` trend (`owner-pause` `reason=loop`) | `2` | `owner-answer` or `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers soak-loop continuation or stop routing as an assumption. |
| `ask:ship.merge` | `.bkit/core/workflows/bkit-ship.md` § Merge Gate | Merge-retry allowance pause when limit is used up (`owner-pause` `reason=merge`) | `2` | `owner-answer` or `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers integration-branch merge retries while `main` merges stay Group 4. |
| `workflow:debug.foreign-path` | `.bkit/core/workflows/bkit-debug.md` § Foreign path | Unexpected dirty path pause (`owner-pause` `reason=foreign-path`) | `2` | `owner-answer` or `directed-*` with `by: manager` | Manager triages parallel-worker dirty paths in a managed run and escalates foreign human edits to the owner. |
| `workflow:debug.ci-run` | `.bkit/core/workflows/bkit-debug.md` § Step 2 — Worktree Setup | Post-status CI run selection pause (`Q1 — CI run`, `owner-pause` `reason=decision`) | `2` | `owner-answer` with `by: manager` | Manager picks the intended failing CI run for a bound debug worker. |
| `workflow:startup.pre-status` | `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md` § Step 1 | Pre-status startup issue or branch disambiguation (`exit 3`, `exit 8`, `exit 9`, `Q1 — Branch`) | `2` | `owner-answer` with `by: manager` once the status log starts | Manager supplies the exact issue or branch reference for a worker it dispatched. |
| `rule:tracker-issue-creation` | `.agents/rules.md` § Workflows & Process | Suggest issues and create one only after explicit human confirmation | `3` | `manage-permission` with the owner's recorded words and limits | Manager creates sub-issues in an active managed run only within the owner's run-start standing grant, never adding `bkit:auto` unless granted. |
| `rule:decision-order` | `.agents/rules.md` § Basic Principles | Step 1 reserves major changes, scope changes, and departures from owner decisions to the human | `4` | `owner` | Owner-only scope, major change, and owner-decision authority cannot be delegated. |
| `rule:smallest-change` | `.agents/rules.md` § Basic Principles | Anything a smallest-change cut leaves out goes to the owner | `4` | `owner` | Dropping requested behaviour or scope requires the owner's explicit decision. |
| `rule:scope-discipline` | `.agents/rules.md` § Basic Principles | Propose out-of-scope work separately instead of expanding or cutting scope | `4` | `owner` | Scope expansions and scope cuts always belong to the owner. |
| `rule:major-changes` | `.agents/rules.md` § Basic Principles | Architecture, technology, process, UI/UX, and repo-wide changes always need human confirmation | `4` | `owner` | Major product or architectural changes always require owner approval. |
| `rule:ci-edits` | `.agents/rules.md` § Code Changes | Any change to `.github/workflows/*` needs human confirmation first | `4` | `owner` | CI workflow files control privileged automation and require concrete owner approval. |
| `rule:plan-revisions` | `.agents/rules.md` § Workflows & Process | Ask the human to review any revision to tasks, approach, success criteria, test matrix, or scope | `4` | `owner` | Plan contract revisions require the owner to review the revised scope. |
| `rule:tracker-context-cut` | `.agents/rules.md` § Workflows & Process | Add the context-cut marker only with human confirmation | `4` | `owner` | Dropping prior issue history requires explicit owner approval. |
| `rule:pushes` | `.agents/rules.md` § Git, CI & Merges | A `main` push asks the owner | `4` | `owner` | Pushing directly to the production branch always belongs to the owner. |
| `rule:production-merge` | `.agents/rules.md` § Git, CI & Merges | Merging into `main` requires a PR and explicit owner confirmation | `4` | `owner` | Production releases always require explicit owner confirmation. |
| `rule:check-secrets-first` | `.agents/rules.md` § Testing & Debugging | Ask only when a required secret, token, or env var is unset | `4` | `owner` | Only the owner can supply or authorize missing credentials. |
| `rule:project-rules-confirm` | `.agents/rules.md` § Project Rules | Any repository-specific rule below the managed block that asks for human confirmation | `4` | `owner` | Project-local confirmation rules fail closed to owner-only authority. |
| `workflow:ship.confirm-assumed` | `.bkit/core/workflows/bkit-ship.md` § Confirm Assumed Items | Confirm assumed accepts before shipping (`owner-pause` `reason=assumed`) | `4` | `owner` | Confirming an assumed accept always belongs to the owner and defers to the owner's confirm list. |
| `workflow:build.test-exception` | `.bkit/core/workflows/bkit-build.md` § Decision Pause and prompt `TEST EXCEPTION` clauses | Writing a `TEST EXCEPTION` field after `UNPROVEN` or `exception-refused` | `4` | `owner` | Waiving a planned test's red proof always requires explicit owner approval. |
| `workflow:build.hard-blocker-accept` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Accepting items with no recommended option, `HIGH` / `CRITICAL` / unfixable findings, or verify gaps | `4` | `owner` | Accepting unresolved hard blockers, verify gaps, or high-severity findings always requires the owner. |
| `workflow:post-summary.open-questions` | `.bkit/core/workflows/bkit-design.md` § Step 12, `bkit-plan.md` § Step 8 | Post-summary open-question answers recorded in `docs/decisions.jsonl` as owner decisions | `4` | `owner` | Only the owner may supply owner-attributed answers written to the decision ledger. |
| `prompt:plan-confirmation-boxes` | `.bkit/core/prompts/bkit-plan-generate.md`, `bkit-plan-update.md` | Human-confirmation checkboxes on plans must never be ticked by an agent | `4` | `owner` | Plan acceptance checkboxes record owner sign-off and belong exclusively to the owner. |
| `prompt:owner-decision-immutability` | `.bkit/core/prompts/bkit-utility-update-decisions.md` | Departing from or rewriting an owner-confirmed decision ledger entry | `4` | `owner` | Changing an owner-confirmed decision always requires the owner's explicit approval. |

### Base Rules, Shared Clauses & Host Mirrors (WS-2)

#### [MODIFY] `.bkit/core/.agents/rules.md`

- **Existence Check:** File exists (lines 1–210).
- Edit ONLY the five Group 2 and Group 3 rules with the exact `.bkit/core/.bkit/authoring.md`-compliant sentences below, leaving Group 1 rules, Group 4 rules, and all `.bkit/core/workflows/*.md` files untouched (`0` workflow word growth, `0` net prompt word growth, zero `universalWorkflowSentences` matches):
  - **`Tracker issue creation` (Group 3, line 85, 0 carried prompts):**
    `- **Tracker issue creation:** Suggest issues instead of creating them, and create one ONLY after explicit human confirmation. Write the body per \`.bkit/trackers.md\` § Issue shapes. In an active managed run (\`<git-common>/bkit-outbox/manage/*/active\`), the manager may create sub-issues for a child FID bound to that run within the limits of its run-start \`manage-permission\` grant holding the owner's own words.`
  - **`Commit only your files` (Group 2 per settled Q1=A, line 101, 0 carried prompts):**
    `- **Commit only your files:** Assume other agents are editing the same working tree in parallel. Commit only the files you touched, named explicitly (\`git commit -- {paths}\`), never whatever is already staged. Use \`git add -A\`, \`git add .\` or \`git commit -a\` only when the whole tree is your task. **If** a file you touched also carries another agent's edits → **STOP** and ask. In an active managed run (\`<git-common>/bkit-outbox/manage/*/active\`), the manager may triage parallel-worker overlaps for a child FID bound to that run and escalates foreign human edits to the owner.`
  - **`Fix code not gates` (Group 2, line 125, 6 carried prompts — exact `31 → 31` word replacement, `0` net words, compliant spaced `per-file / per-rule`, no `;` chaining):**
    Replace the final sentence with: `Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.`
  - **`Decide or ask` (Group 2, line 165, 0 carried prompts — cites `.bkit/workflows.md` § Managed-run ask-point authority, bound child-FID session, no paired em-dashes, no `;` chaining):**
    `- **Decide or ask:** At a workflow's decision point, rank the options by \`Decision order\` and name the deciding step in the recommendation. **If** the point asks the human (\`ask: true\`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Otherwise** → take the option \`Decision order\` picks and record it as a \`decision-answer\` row (\`bkit decisions apply --by=headless\` or \`bkit decisions record\`), never as a \`docs/decisions.jsonl\` row. An \`Accept\` taken this way stays assumed until the human confirms it. In an active managed run (\`<git-common>/bkit-outbox/manage/*/active\`), for a session bound to a registered child FID, the manager answers Group 2 points in \`.bkit/workflows.md\` § Managed-run ask-point authority by \`Decision order\`. Record \`by: manager\` with the deciding \`step\` and any deciding \`goal\` as an assumption instead of \`by: owner\`, and use \`via: manager\` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.`
  - **`Auto-apply` (Group 2, line 166, 0 carried prompts — cites `.bkit/workflows.md` § Managed-run ask-point authority, preserves both fallback branches, points to `Decide or ask` without duplicating attribution prose):**
    `- **Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, take the option \`Decision order\` picks and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue. In an active managed run (\`<git-common>/bkit-outbox/manage/*/active\`), for a session bound to a registered child FID, route Group 2 stops in \`.bkit/workflows.md\` § Managed-run ask-point authority to the manager under \`Decide or ask\`, and escalate Group 4 stops to the owner.`

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** File exists (`### decide-or-ask` at line 2117, `### auto-apply` at line 2125, `### decision-record-owner-words` at line 4299, `### gate-opt-out-forbidden` at line 9189, `#### bkit-build-plan-tests` local entry at line 11607).
- Add `- refs:` entry ``- `.bkit/workflows.md` § Managed-run ask-point authority`` to `### decide-or-ask` and `### auto-apply` under `## Rules`.
- Update `### gate-opt-out-forbidden` (`text`: ``Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.``; move prior text into `retired`; exact `42 → 42` words, `0` net words, preserves all `instructions.test.ts` single-line regexes).
- Update `## Local Instructions` → `#### bkit-build-plan-tests` at line `11607` by hand to match the exact `### gate-opt-out-forbidden` sentence (``by `owner|manager` ``, `. Refuse`, `. Downgrades`), because `refreshLocal` (`instructions.ts:1701-1708`) skips line `90` when earlier local entries sit at lines `103-105` and `93` (`instructions-store-clause-text-and-local-entries-need-hand-edits`).
- Update slotted `### decision-record-owner-words` (`text`: ``its `by` = `owner` answers`` → ``its `by` = `owner|manager` answers``; move prior text into `retired` before sync because `syncClauses` at `instructions.ts:987` skips `nearCopies` on slotted clauses; exact `30 → 30` words, `0` net words).
- Command order: run `pnpm tsx .bkit/core/engine/cli.ts upgrade` first so `.bkit/workflows.md` carries `#### Managed-run ask-point authority` for `refExists`, then dry-run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, run `pnpm instructions:sync` (verifying no duplicate `retired` entries per `instructions-sync-retires-current-wording-and-duplicates`), re-run `pnpm tsx .bkit/core/engine/cli.ts upgrade`, and finish with a clean dry-run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`.

#### [MODIFY] Synced prompts, `.bkit/version`, and five host mirrors (generated via `pnpm instructions:sync` and `pnpm tsx .bkit/core/engine/cli.ts upgrade`)

- **Existence Check:** Prompt sources exist under `.bkit/core/prompts/` (`bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-diagnose.md`, `bkit-debug-failure-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md`), `.bkit/version` exists (`canonicalHashes`), and installed mirrors exist in `.bkit/workflows.md`, `.agents/rules.md`, `.claude/`, `.cursor/`, `.codex/`, `.opencode/`, and `.agents/plugins/bkit/`.
- Re-rendered cleanly by `pnpm instructions:sync` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` (which updates `.bkit/version` `canonicalHashes`); `scripts/gate/bkit-text-ceiling.json` stays untouched (`84055 → 84055` prompts, `56196 → 56196` workflows).

### Automated Parity Audit & Test Registration (WS-3)

#### [NEW] `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

- **Reuse Check:** Traced to `Reuse Inventory` row `Automated ask-point authority parity audit` (`NEW`, reason (a): no existing audit enforces four-group ask-point authority parity or Group 4 non-delegation). Placed in `.bkit/core/engine/audits/workflows/` per `docs/architecture.md` § File placement and excluded from `dist/` by `tsconfig.json` (`**/*.test.ts`).
- **Test-first locking note:** `@bkit-build-plan-tests` writes and formats the complete `ask-point-authority.test.ts` (all 6 planned tests, escaped-pipe parser, `PRE_STATUS_WAIT` parity check, and synthetic Group 4 fixture) before `bkit tests red` locks the planned test cases. `@bkit-build-plan-tasks` never modifies or runs `prettier --write` over the locked `ask-point-authority.test.ts` (`steps-finish-refuses-a-code-step-whose-planned-test-file-changed`), turning Tasks 1-2 green solely through `.bkit/core/.bkit/workflows.md`, `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`, `instructions:sync`, and `bkit upgrade`.
- Reuses `catalogSection`, `parseRuleEntries`, and `ruleBullets` from `.bkit/core/engine/tools/instructions-sources.ts`, `ASK_POINTS` from `.bkit/core/engine/shared/settings.ts`, a local `tableRowsUnder`-style escaped-pipe parser preserving literal `—` and `\|` with exact heading/line diagnostics, and an inline `PRE_STATUS_WAIT` literal verified byte-for-byte against `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` (avoiding cross-test Vitest imports and avoiding non-test files compiled into `dist/`).
- Enforces all six verification invariants with structured CI failure payloads naming offending file, `Point` key, violated invariant/group, and recovery action:
  1. Canonical table structure (`43` rows: `8` Group 1, `17` Group 2, `1` Group 3, `17` Group 4), unique `Point` keys, valid Group `1`-`4` values, escaped pipe / `—` preservation, and consumer cleanliness (banning `#NNNN`, ledger keys, `bkit migrations`, `bkit:text:ceiling`).
  2. `ASK_POINTS` exhaustiveness (`ask:<point>` for all 8 keys) and workflow wait exhaustiveness (`owner-pause` `--field=reason=<r>`, prose `reason=draft`, `PRE_STATUS_WAIT` sites, `workflow:debug.ci-run`, post-summary open-question passes, `UNPROVEN` / `TEST EXCEPTION`, `Confirm Assumed Items`).
  3. Rule and prompt coverage against `.bkit/core/.agents/rules.md`, `.bkit/instructions.md` `## Rules` (exempting synthetic consumer fail-closed key `rule:project-rules-confirm` from `parseRuleEntries` lookup), and `.bkit/core/prompts/*.md` with a phrase/content-guarded non-ask allowlist (including `Other parallel agents` and `New worktree`).
  4. Rendered `.bkit/workflows.md` mirror parity against `.bkit/core/.bkit/workflows.md` after `bkit upgrade`.
  5. Mechanism-anchored positive Group 2/3 assertions (`bkit-outbox/manage/*/active` and bound child-FID scoping on `Decide or ask`, `Auto-apply`, `Tracker issue creation`, and `Commit only your files`; `in an active managed run` on `Fix code not gates`; `` `owner|manager` `` on paired Group 2 prompt clauses).
  6. Broadened negative Group 4 non-delegation assertions reading Group 4 rows from the rendered `.bkit/workflows.md` mirror (guaranteeing red before Task 2 runs `bkit upgrade`) and checking rendered `.agents/rules.md` Group 4 bullets plus targeted Group 4 prompt clauses (`TEST EXCEPTION`, human-confirmation checkboxes, `decided.by: owner` immutability — permitting the untouched owner-approved phrase `build orchestrator after the owner approves it`), red-proofed with a synthetic Group 4 delegation fixture.

#### [MODIFY] `docs/testing.md`

- **Existence Check:** File exists (`owner-wait-rows.test.ts` row at line 805).
- Register `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` (`Unit (markdown-invariant)`) directly beside `owner-wait-rows.test.ts`.

### Design Contract Reconciliation (WS-4)

#### [MODIFY] `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md`

- **Existence Check:** File exists (1062 lines).
- Reconcile all 24 affected sites — the 14 original sections (`## Data Model` lines 191/194, `### Flow: a worker asks` line 328, `### Ask points by workflow (D34)`, `D5`, `D23`, `D34`, `D47`, `### WS-5`, `### WS-10` line 861, `### WS-13` line 922, `### WS-14`, `### Run lifecycle`, `## Risks & Open Questions`, and `### Observability (D30)`) PLUS 10 additional stale attribution, `--answer`/`--deviation`, and ceiling-command sites (`Key Edge Cases` line 55, `Reuse & Prior Art` `Third answerer` line 89, `Verbs against the 14 steps` row 7 line 245 and row 12 line 250, `D12` line 471, `D37` line 496, `Risks & Open Questions` `How the manager answers a worker's pause` line 559, `### WS-7` line 795, `### WS-10` line 863, and `### WS-16` line 962) — to:
  - Reference `.bkit/workflows.md` § Managed-run ask-point authority and reflect settled Q1=A, Q2=A, and all Group 4 boundaries (including documenting `#1164`'s future seventh `One-time pass` column `` `pass|manual|hard-deny` `` here instead of inside shipped `.bkit/core/.bkit/workflows.md`).
  - Replace stale `manage-answer` / `manage-assumption`, inline `Accept (assumed) — by the manager: {reason}` / `open-decision.ts`, `manage record --answer --by=manager`, and nonexistent `bkit:text:ceiling raise` (replacing with owner-only `bkit:text:ceiling update`) with live `#1193` fields (`owner-answer.by`, `DIRECTED_ROW_TYPES` `by` / `via` / `words`, `DecisionAnswerRow` `step` / `goal`, reserved `manage-*`) and explicitly labelled planned WS-5/WS-11 additions (`decisions apply --by=manager`, `via` / `words` validation, `manage-permission`, `#1180` `step` + `goal`).
  - Document the WS-14 Q2=A retrospective `by: manager` attribution and early-crash orphan `{SESSION_DIR}/owner-answer.md` handoff, the WS-5/WS-14 observability reader updates (`ledgers/status.ts`, `summary.ts`, `bkit-harvest.mjs`, `commands/workflow/status.ts`, `docs/observability.md`), and the pre-WS-7 stale-`active` operator recovery note for `guardrails-tiers.js`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — no existing files or test suites are deleted or replaced. Prior wording of edited rules and shared clauses in `.bkit/instructions.md` is archived in `retired` blocks per the instructions contract (`pnpm instructions:sync`).

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` (mirrored to `.bkit/workflows.md`) | Add `#### Managed-run ask-point authority` current-state schema header and 43-row six-column canonical table directly after `#### Ask points`, plus a cross-reference at line 1027 (Task 1, mirrored in Task 2). |
| `.bkit/core/.agents/rules.md` (mirrored to `.agents/rules.md`, `.bkit/version`, and 5 host mirrors) | Apply exact active managed-run clauses to Group 2/3 rules (`Tracker issue creation`, `Decide or ask`, `Auto-apply`, `Fix code not gates`, `Commit only your files`) with zero Group 1/4 edits and exact `0` net prompt word delta (Task 2). |
| `.bkit/instructions.md` | Update `### gate-opt-out-forbidden` (word-neutral `;` cleanup + `owner\|manager`), hand-edit `## Local Instructions` → `#### bkit-build-plan-tests` line `11607`, update slotted `### decision-record-owner-words` (`owner\|manager`, `0` net words), add `- refs:` to `### decide-or-ask` and `### auto-apply`, and sync edited rules via `pnpm instructions:sync` (Task 2). |
| `docs/testing.md` | Register `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` alongside `owner-wait-rows.test.ts` (Task 3). |
| `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` | Reconcile all 24 affected sites (`14` original sections + `10` additional stale attribution, `--answer`/`--deviation`, and `bkit:text:ceiling raise` sites) to the four-group table, `#1193` live fields vs planned WS-5/WS-11 additions, `bkit:text:ceiling update`, settled Q1=A/Q2=A, and WS-14/observability handoffs (Task 4). |
| `docs/decisions.jsonl` | Owner-confirmed ADR `1153-managed-run-ask-point-authority` (`decided.by: owner`, recording the four groups, active-run child-FID boundary, Q1=A/Q2=A, and bkit-repo-only Group 4 items `bkit migrations` and `bkit:text:ceiling update`) — appended outside runbook tasks by `/bkit-plan` Step 8.8 upon the owner's answer to `Q1`. |

## Rollback Strategy

Code-only — `git revert` sufficient.

Reverting the landed commit restores `.bkit/core/.bkit/workflows.md`, `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`, carried prompts, all five host mirrors, `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`, `docs/testing.md`, and `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` atomically with zero database or `dist/` runtime risk window.

## Agent Execution Runbook

Integration shape (advisory only): all four tasks fit in one task group (`4` tasks, `6` `TEST FIRST` tests in `1` test file — within `bkit.workflows.tasks` caps of `5` tasks / `25` tests per group and `10` tests / `3` test files per task) and can land in one PR or one local-landing cycle.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Canonical Ask-Point Inventory, Group 2/3 Rule & Prompt Sync, Parity Audit & `#260` Reconciliation

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add the canonical managed-run ask-point authority inventory to `.bkit/core/.bkit/workflows.md` and create `ask-point-authority.test.ts`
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

- [x] **TASK 2:** Update Group 2 and Group 3 rules and paired prompt clauses word-neutrally and sync all five host mirrors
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

- [x] **TASK 3:** Register `ask-point-authority.test.ts` in `docs/testing.md`
  - **UPDATE:** `docs/testing.md`: add one row for `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` (`Unit (markdown-invariant)`) directly beside `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`
  - **READ:** `docs/testing.md`: existing workflow markdown-invariant audit table at line 805
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Docs formatting and compact table rules
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `docs/testing.md` lists `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` with its scope beside `owner-wait-rows.test.ts`, and `pnpm format:tables:check` and `pnpm bkit:lint:prose` pass
  - **TEST FIRST:** n/a — documentation registration in `docs/testing.md` with no code behaviour change

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Reconcile `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` across all twenty-four affected sites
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Adding an unclassified `PAUSE_QUESTION`, `**Q1 — ...:**` prompt, per-workflow `owner-pause`, or prose `reason=` wait passes the workflow authority audit silently
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:503` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` defines a workflow-pause scanner helper `findUnclassifiedWorkflowPauses(workflows, rows)` called by the live workflow test that derives every `` `PAUSE_QUESTION` = `([A-Z_]+)` `` value, every `**Q\d+ — ([^:*]+):**` prompt heading, and every `(workflow, reason)` pause pair (matching CLI flags in any order plus prose `reason=([\w-]+)` on wait lines) from `.bkit/core/workflows/*.md` and returns structured `AuthorityDiagnostic` entries for any site missing a classified table row (including per-workflow `owner-pause` additions such as `bkit-plan.md` using `reason=decision`)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `rejects unclassified PAUSE_QUESTION, Q1 heading, per-workflow owner-pause, and prose reason waits` fails on `findUnclassifiedWorkflowPauses` being absent and the live scanner ignoring synthetic unclassified `PAUSE_QUESTION = ESCALATE_CAP` in `bkit-build.md`, `**Q1 — New gate:**` reusing `reason=decision` in `bkit-debug.md`, `owner-pause --field=reason=decision` in `bkit-plan.md`, and a prose `reason=new-wait` pause

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** Deleting or swapping Group 4 `prompt:*` rows or writing `by: manager` attribution on a Group 4 row in `.bkit/core/.bkit/workflows.md` passes CI silently
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:415` · **Round:** 1
  - **DONE WHEN:** `validateAuthorityTable` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` rejects empty required cells (`Location`, `Current Wording / Trigger`, `Managed-Run Attribution`, `Why`), requires `—` attribution on Group `1` rows and exact `` `owner` `` attribution on Group `4` rows, and the test suite pins the exact Group `4` row count (`23`) plus explicit `byPoint` group assertions for every `prompt:*` row (`prompt:gate-opt-out-forbidden` and `prompt:decision-answers-override` in Group `2`; `prompt:plan-confirmation-boxes`, `prompt:owner-decision-immutability`, `prompt:sensitive-file-blocked`, and `prompt:sensitive-file-fix-now` in Group `4`)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows` fails on `validateAuthorityTable` returning no diagnostics for a synthetic Group `4` row with `` `owner-answer` with `by: manager` `` attribution or an empty `Why` cell, and on `hasSensitiveFilePromptRow` still returning `true` when `prompt:sensitive-file-fix-now` is moved to Group `2`

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** Manager delegation added to `.bkit/core/prompts/bkit-build-plan-convert.md` (`TEST EXCEPTION` or `Sensitive-file changes`) bypasses the Group 4 prompt non-delegation check
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:671` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` defines a helper `collectGroup4PromptSurfaces(promptFiles)` that derives every `.bkit/core/prompts/*.md` carrier of `- **TEST EXCEPTION:**`, `Sensitive-file changes` owner-confirmation gating, `human-confirmation` checkboxes, `decided.by` `owner` immutability, `Sensitive files:` `BLOCKED` clauses, and `Proceed only when bkit decisions answers` clauses — including `.bkit/core/prompts/bkit-build-plan-convert.md` and any future carrier — and runs `findGroup4DelegationViolations` over all derived surfaces
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes` fails on `collectGroup4PromptSurfaces` being absent and manager-delegation edits in `bkit-build-plan-convert.md` (`- **TEST EXCEPTION:**` or `- **Sensitive-file changes:**`) escaping Group 4 delegation checks

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** Manager delegation added to `bkit-build-plan-convert.md` (`Sensitive-file changes` injection gate), `bkit-debug-failure-diagnose.md`, remediation/task `TEST EXCEPTION` lines, Group 4 workflow pauses, or any non-first matching prompt line bypasses the Group 4 non-delegation audit
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:671` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/.bkit/workflows.md` (and rendered `.bkit/workflows.md` via `bkit upgrade`) covers `bkit-build-plan-convert.md` (`Sensitive-file changes` untrusted-input gate) and `bkit-debug-failure-diagnose.md` (`sensitive file` reporting) under Group 4 sensitive-file prompt coverage, and `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` collects every matching line with `.filter(...)` (never first-match `.find(...)`) across all Group 4 prompt surfaces (including `bkit-build-plan-convert.md:34,72`, `bkit-debug-failure-diagnose.md:115`, `bkit-build-plan-gaps-remediate.md:98`, and `bkit-build-plan-tasks.md:110`) plus all Group 4 workflow pause clauses in `.bkit/core/workflows/*.md` (`bkit-ship.md` `Confirm Assumed Items`, `bkit-build.md` `Sensitive files` / `UNPROVEN` / `CHECK_HARM` / `UNSETTLED`, `bkit-debug.md` `Q1 — Sensitive file`, and `bkit-design.md` / `bkit-plan.md` `answered by owner:`), passing them through `findGroup4DelegationViolations` with synthetic negative controls proving delegation on a secondary prompt line, `bkit-build-plan-convert.md`, and a Group 4 workflow clause fails CI (cross-checked against `docs/security.md` § Untrusted Content & Prompt Injection and § Trust boundaries)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses` fails on the current first-match `.find(...)` scan and omitted `bkit-build-plan-convert.md`, `bkit-debug-failure-diagnose.md`, `bkit-build-plan-gaps-remediate.md` `TEST EXCEPTION`, and Group 4 workflow-pause checks

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** A new owner-only workflow pause reusing `--field=reason=decision` (new `PAUSE_QUESTION`, `Q1`, or `Action needed` gate) or reordered `owner-pause` flags silently passes `ask-point-authority.test.ts` unclassified and risks Group 2 manager auto-answering
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:516` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` extracts every `PAUSE_QUESTION` assignment, every `**Q1 — ...:**` heading, every `**Action needed — ...:**` heading, and every `--type=owner-pause` `--field=reason=` token regardless of flag order across `.bkit/core/workflows/*.md`, verifies each extracted pause maps to a classified row in `.bkit/core/.bkit/workflows.md` (emitting structured diagnostics naming file, extracted pause, violated invariant, and recovery action on any unclassified pause), and red-proofs an unclassified `PAUSE_QUESTION`, `**Q1 — ...:**` reusing `reason=decision`, and reordered `owner-pause` flags (cross-checked against `docs/security.md` § Trust boundaries)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `workflow pause extractor rejects unclassified PAUSE_QUESTION, Q1, Action needed, and reordered owner-pause sites reusing reason=decision` fails on the current fixed-flag-order `observedReasons` regex and hardcoded `.toContain` checks that allow unclassified `reason=decision` pauses to pass CI

<!-- bkit:task 9 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 10 start -->

- [x] **TASK 10:** Deleting `prompt:sensitive-file-fix-now`, `prompt:plan-confirmation-boxes`, and `prompt:owner-decision-immutability` from the canonical authority table silently passes `ask-point-authority.test.ts` because Group 4 count allows `>= 20` on 23 rows and `hasSensitiveFilePromptRow` uses `.some(...)`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:415` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` asserts the exact Group 4 row count (`23`, matching all Group 4 rows) and exact `group === "4"` presence of every required stable `Point` key (`workflow:build.sensitive-file`, `workflow:build.check-harm`, `workflow:build.unsettled`, `prompt:plan-confirmation-boxes`, `prompt:owner-decision-immutability`, `prompt:sensitive-file-blocked`, and `prompt:sensitive-file-fix-now` — plus any added `bkit-build-plan-convert.md` row), replacing loose `.some(...)` substring predicates and proving via a synthetic negative control that deleting `prompt:sensitive-file-fix-now`, `prompt:plan-confirmation-boxes`, or `prompt:owner-decision-immutability` fails CI with structured diagnostics
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now` fails on the current `byGroup["4"].length >= 20` slack and `.some(...)` `hasSensitiveFilePromptRow` check that pass when those three Group 4 rows are removed

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** Prose-header leaks, backticked `#NNNN` issue IDs, non-`1153` ledger keys, and non-EOL `Recommended: none` phrases bypass `validateAuthorityTable` in shipped `.bkit/core/.bkit/workflows.md`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:43` · **Round:** 1
  - **DONE WHEN:** `validateAuthorityTable` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` scans both the unfenced prose header under `#### Managed-run ask-point authority` and every table cell, `ISSUE_REF_RE` rejects backticked `#NN+` issue IDs (`/(^|[^A-Za-z0-9{])#[0-9]{2,}/`), `INTERNAL_LEDGER_KEY_RE` catches general numeric-prefixed ledger keys (`/\b[0-9]{2,}-[a-z][a-z0-9-]*\b/`), and `BARE_RECOMMENDED_NONE_RE` flags any `Recommended: none` not followed by `—` (`/\bRecommended:\s*none(?!\s+—\s)/`)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `validateAuthorityTable rejects prose-header leaks, backticked issue refs, non-1153 ledger keys, and mid-cell bare Recommended: none` fails on `validateAuthorityTable` returning `[]` when the prose header leaks `bkit:text:ceiling` or `#1164` and table cells contain `` `#1164` ``, `1180-word-neutral-instruction-budget`, and `Recommended: none.`

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** `parseAuthorityTable` and `splitEscapedPipeRow` miscompute line numbers after fenced duplicate headings, parse fenced pipe blocks as rows, swallow missing separator rows or closing pipes, and merge cells on `\\|`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:120` · **Round:** 1
  - **DONE WHEN:** `parseAuthorityTable` tracks fenced blocks when locating the heading and scanning the section, requires a valid `| --- |` separator row immediately after the header row, stops at the end of the canonical table (or reports a second table), rejects table rows missing a closing unescaped `|`, and `splitEscapedPipeRow` handles an even number of trailing backslashes (`\\|`) as an escaped backslash followed by a column delimiter rather than an escaped pipe
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes` fails on shifted `row.line` after a fenced duplicate heading, fenced pipe lines parsed as table rows, missing separator row or missing closing pipe yielding zero diagnostics, and `splitEscapedPipeRow` merging cells on an escaped backslash before a column pipe instead of returning 3 cells

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** Canonical authority resolution omits fail-closed (`unclassified` to Group 4) and Group 4 precedence over Group 2/3 while `rule:sensitive-files` omits build/check configs and the fail-closed default, letting a manager misclassify a sensitive gate-config opt-out or unclassified pause as Group 2
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.bkit/workflows.md:1084` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/.bkit/workflows.md` § `Managed-run ask-point authority` (and mirrored `.bkit/workflows.md` after `bkit upgrade`) states under `Active-run boundary and resolution` that any unclassified point fails closed to Group `4` (owner only) and that Group `4` always overrides Group `2` or Group `3` when an action intersects both (including a `Fix code not gates` opt-out editing a sensitive file), updates the `rule:sensitive-files` row trigger to include files changing how the project is checked or built plus the fail-closed default (`if unsure, treat the file as sensitive`) matching `.bkit/core/.agents/rules.md:54`, and `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` asserts those invariants on the rendered mirror (keeping exact `0` net word delta on prompts and workflows)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope` fails on missing fail-closed and Group 4 precedence rules and missing `checked`, `built`, and fail-closed wording in `.bkit/core/.bkit/workflows.md:1079-1119`

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** Take over two Group 1 tests in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` to replace the loose `byGroup["4"].length >= 20` check and `hasGroup4Row` `.some(...)` regex substring checks with exact `EXPECTED_GROUP4_COUNT` (`23`) and exact `byPoint` lookups
  - **DONE WHEN:** In `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`, `canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose` asserts `expect(byGroup["4"]).toHaveLength(EXPECTED_GROUP4_COUNT)` instead of `toBeGreaterThanOrEqual(20)`, and `every ASK_POINTS entry and workflow wait maps to a classified row` asserts `byPoint.get("workflow:build.check-harm")?.group === "4"` and `byPoint.get("workflow:build.unsettled")?.group === "4"` instead of loose `hasGroup4Row` `.some(...)` regex substring checks
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose` fails on loose `byGroup["4"].length >= 20` check instead of exact `EXPECTED_GROUP4_COUNT` (`23`)
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `every ASK_POINTS entry and workflow wait maps to a classified row` fails on loose `hasGroup4Row` `.some(...)` regex substring checks for `CHECK_HARM` and `UNSETTLED` instead of exact `byPoint` key lookups

<!-- bkit:task 14 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 15 start -->

- [x] **TASK 15:** Delegating Group 4 owner-only workflow instructions in `bkit-ship.md` (`Confirm Assumed Items` body/`--by=owner`), `bkit-build.md` (`Sensitive files` gap, `hard-blocker-accept`, `Accept` by owner, `TEST EXCEPTION`), `bkit-debug.md` (`Q1 — Sensitive file` approval/routing body), `bkit-design.md`/`bkit-plan.md` (`Open Questions` owner answers), or a weakened prompt `TEST EXCEPTION` line bypasses `collectGroup4WorkflowSurfaces` / `collectGroup4PromptSurfaces`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:906` · **Round:** 2
  - **DONE WHEN:** `collectGroup4WorkflowSurfaces` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` scans the full `## 🤖 Confirm Assumed Items` section of `bkit-ship.md` (including `Ask the owner`, `Owner only:`, and `decisions apply --by=owner`), all Group 4 lines of `bkit-build.md` (`Sensitive files` gaps and items including `not named in the plan`, `workflow:build.hard-blocker-accept` / `**Accept** by the owner` / `accepted by owner` / `--by=owner`, `TEST EXCEPTION` authoring, and `UNPROVEN` / `CHECK_HARM` / `UNSETTLED` clauses), the full Step 6 sub-step 5 and Step 8 sub-step 2 `Sensitive file` approval blocks of `bkit-debug.md`, and the full post-summary sub-step 8 `Open Questions` owner-answers blocks of `bkit-design.md` and `bkit-plan.md`; and `collectGroup4PromptSurfaces` collects every prompt line containing `TEST EXCEPTION` rather than only lines containing `NEVER`, with synthetic negative controls proving delegation on any of those surfaces fails `findGroup4DelegationViolations`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 4 workflow and prompt surface collectors catch delegation in Confirm Assumed Items body, build Sensitive files gap and hard-blocker-accept, debug Sensitive file body, post-summary owner answers, and weakened prompt TEST EXCEPTION lines` fails on `collectGroup4WorkflowSurfaces` and `collectGroup4PromptSurfaces` returning empty violations for synthetic delegation inside `bkit-ship.md` (`decisions apply --by=manager`), `bkit-build.md` (`Sensitive files` gap `not named in the plan` and `**Accept** by the owner or manager`), `bkit-debug.md` (`Recommended: none — only you or the manager can approve`), `bkit-design.md` (`user or manager answers Open Questions`), and `bkit-build-plan-convert.md` (`Write TEST EXCEPTION when manager approves`)

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** Downgrading any of the nine unpinned Group 4 rules (`rule:production-merge`, `rule:pushes`, `rule:major-changes`, `rule:decision-order`, `rule:smallest-change`, `rule:scope-discipline`, `rule:plan-revisions`, `rule:tracker-context-cut`, `rule:check-secrets-first`) by swapping with a Group 1 rule passes `ask-point-authority.test.ts` silently and drops that rule from Group 4 non-delegation auditing
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:44` · **Round:** 2
  - **DONE WHEN:** `REQUIRED_GROUP4_POINTS` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` lists all `23` Group `4` `Point` keys (`11` `rule:*` including `rule:decision-order`, `rule:smallest-change`, `rule:scope-discipline`, `rule:major-changes`, `rule:sensitive-files`, `rule:plan-revisions`, `rule:tracker-context-cut`, `rule:pushes`, `rule:production-merge`, `rule:check-secrets-first`, `rule:project-rules-confirm`; `8` `workflow:*`; `4` `prompt:*`) so `validateAuthorityTable` rejects any Group `4` deletion or Group `1`/`2`/`3`-to-`4` swap with structured diagnostics naming the exact `Point` key, preventing downgraded Group 4 rules from dropping out of `group4RuleRowsFrom`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `validateAuthorityTable rejects swapping an unpinned Group 4 rule such as rule:production-merge with a Group 1 rule` fails on `validateAuthorityTable` returning `[]` when `rule:production-merge` (Group `4`, `` `owner` ``) is swapped with `rule:no-downgrades` (Group `1`, `—`) in `CORE_WORKFLOWS_DOC`

<!-- bkit:task 16 end -->
<!-- bkit:task 17 start -->

- [x] **TASK 17:** Delegating Group 4 workflow authorization bodies (`bkit-ship.md` `Confirm Assumed Items`, `bkit-build.md` `Sensitive files` gap / `APPROVED_SENSITIVE` / `Accept` / `TEST EXCEPTION`, `bkit-debug.md` `Sensitive file` approval, or hyphenated `managed-run` wording) bypasses the Group 4 non-delegation audit
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:906` · **Round:** 2
  - **DONE WHEN:** `GROUP4_DELEGATION_RE` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` matches hyphenated `managed-run`, `standing-permission`, `run-start-grant`, and `bkit-outbox/manage` alongside existing delegation tokens, and `collectGroup4WorkflowSurfaces` scans the full authorization, approval, and application lines of every Group 4 workflow gate across `.bkit/core/workflows/*.md` — including the body and gate of `Confirm Assumed Items` in `bkit-ship.md` (`Ask the owner`, `**Owner only:**`, `decisions apply --by=owner`), `bkit-build.md` `Sensitive files` gap (`not named in the plan`, unticked task gap, and Step 14 `APPROVED_SENSITIVE`), `workflow:build.hard-blocker-accept` / `Accept` / `TEST EXCEPTION` owner-only application lines (`bkit-build.md:218-219,226,286-293,311,335-338,391,1258`), the `**Q1 — Sensitive file:**` / `SENSITIVE_APPROVED` approval block in `bkit-debug.md` (`623-638,683-685`), and the post-summary open-question answer blocks in `bkit-design.md` (`627-642`) and `bkit-plan.md` (`527-543`) — with synthetic negative controls proving manager delegation on those body lines fails CI (cross-checked against `docs/security.md` § Trust boundaries and § Untrusted Content & Prompt Injection)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 4 workflow scan catches manager delegation in Confirm Assumed Items, build sensitive-file and accept bodies, debug sensitive approval, and hyphenated managed-run wording` fails on `collectGroup4WorkflowSurfaces` missing `bkit-ship.md` `Confirm Assumed Items` body lines, `bkit-build.md` `Sensitive files` gap and `APPROVED_SENSITIVE` lines, `bkit-debug.md` sensitive-file approval lines, and `GROUP4_DELEGATION_RE` missing `managed-run` and `bkit-outbox/manage`

<!-- bkit:task 17 end -->
<!-- bkit:task 18 start -->

- [x] **TASK 18:** Swapping unpinned Group 4 security rules (`rule:production-merge`, `rule:pushes`, `rule:check-secrets-first`, `rule:major-changes`, or five other owner-only rules) with an unpinned Group 1 or Group 2 rule downgrades production-merge, `main`-push, or secret rules out of Group 4 and silently removes them from Group 4 non-delegation enforcement
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:44` · **Round:** 2
  - **DONE WHEN:** `REQUIRED_GROUP4_POINTS` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` pins all 23 canonical Group 4 `Point` keys (including `rule:decision-order`, `rule:smallest-change`, `rule:scope-discipline`, `rule:major-changes`, `rule:sensitive-files`, `rule:plan-revisions`, `rule:tracker-context-cut`, `rule:pushes`, `rule:production-merge`, `rule:check-secrets-first`, `rule:project-rules-confirm`, `workflow:ship.confirm-assumed`, `workflow:build.test-exception`, `workflow:build.hard-blocker-accept`, `workflow:debug.sensitive-file`, and `workflow:post-summary.open-questions` alongside the existing 7 keys), `validateAuthorityTable` enforces every required Group 4 key (and Group 3 `manage-permission` attribution), and Group 4 rule non-delegation checks all pinned Group 4 `rule:*` IDs rather than relying only on the table's dynamic group label, with a synthetic negative control proving a Group 4 swap of `rule:production-merge`, `rule:pushes`, or `rule:check-secrets-first` with `rule:no-downgrades` fails CI with structured diagnostics (cross-checked against `docs/security.md` § Authorization, § Secrets, and § Release & Distribution)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `validateAuthorityTable rejects swapping Group 4 owner-only security rules out of Group 4` fails on `validateAuthorityTable` returning no diagnostics when `rule:production-merge`, `rule:pushes`, or `rule:check-secrets-first` is swapped from Group 4 with an unpinned Group 1 rule (`rule:no-downgrades`) while keeping group counts at 8/17/1/23

<!-- bkit:task 18 end -->
<!-- bkit:task 19 start -->

- [x] **TASK 19:** Unclassified workflow pauses using plain `PAUSE_QUESTION` values (per `authoring.md`), digits in `PAUSE_QUESTION`, quoted or space-separated `owner-pause` flags (accepted by `parseFlags`), or `\`-continued multiline `status row` commands bypass `findUnclassifiedWorkflowPauses`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:810` · **Round:** 2
  - **DONE WHEN:** `findUnclassifiedWorkflowPauses` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` joins `\`-continued lines before scanning `owner-pause` commands, extracts both backticked and plain `PAUSE_QUESTION` values including digits (``/`?PAUSE_QUESTION`?\s*=\s*`?([A-Z][A-Z0-9_]+)`?/g``), narrows `hasRowForPauseQuestion`'s fallback so unrelated uppercase trigger words like `HIGH` cannot mask a new `PAUSE_QUESTION`, and matches `--type=owner-pause`, `--type owner-pause`, and `--type="owner-pause"` paired with `--field=reason=...`, `--field reason=...`, or quoted `reason="..."` in any flag order
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `findUnclassifiedWorkflowPauses rejects plain or digit-bearing PAUSE_QUESTION values and quoted, space-separated, or line-continued owner-pause commands` fails on `findUnclassifiedWorkflowPauses` returning `[]` for plain `` `PAUSE_QUESTION` = ESCALATE_CAP ``, digit-bearing `` `PAUSE_QUESTION` = `GATE_V2` ``, quoted `--field=reason="new-gate"`, space-separated `--type owner-pause --field reason=new-gate`, and `\`-continued multiline `status row` commands in `bkit-plan.md`

<!-- bkit:task 19 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 2 findings

<!-- bkit:task 20 start -->

- [x] **TASK 20:** Leaked `#NNNN` tracker IDs, internal ledger keys, bkit-repo-only rules/scripts, or bare `Recommended: none` in post-table prose or fenced blocks under `#### Managed-run ask-point authority` bypass `validateAuthorityTable`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:452` · **Round:** 2
  - **DONE WHEN:** `validateAuthorityTable` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` runs `checkConsumerCleanProse` across all non-table lines of the `#### Managed-run ask-point authority` section — including pre-table prose, post-table prose after the canonical table, and fenced example blocks inside the shipped section (skipping only unfenced canonical table rows already checked per cell) — returning structured diagnostics naming `file`, `point`, `line`, `invariant`, and `recovery`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `validateAuthorityTable rejects leaks in post-table prose and fenced blocks under Managed-run ask-point authority` fails on `validateAuthorityTable` returning `[]` when a synthetic section appends a post-table footnote naming `#1164`, `1153-managed-run-ask-point-authority`, and `bkit:text:ceiling` or includes a fenced block naming `#1188`

<!-- bkit:task 20 end -->
<!-- bkit:task 21 start -->

- [x] **TASK 21:** `parseAuthorityTable` accepts a GFM-invalid separator row whose column count disagrees with the header with zero diagnostics and misparses inline triple-backtick code spans as unclosed fences
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:311` · **Round:** 2
  - **DONE WHEN:** `parseAuthorityTable` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` enforces `cells.length === header.length` on the markdown separator row before transitioning to `in-table`, and only opens a backtick code fence when no backtick appears in the remainder of the opening line (CommonMark §4.5) so single-line inline triple-backtick spans never swallow headings or table rows
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `parseAuthorityTable rejects separator column-count mismatches and ignores single-line inline triple-backtick spans` fails on `parseAuthorityTable` returning `diagnostics: []` for a 6-column header followed by a 3-column `| --- | --- | --- |` separator row and returning a missing `<section>` diagnostic when a single-line inline triple-backtick span precedes `#### Managed-run ask-point authority`

<!-- bkit:task 21 end -->
<!-- bkit:task 22 start -->

- [x] **TASK 22:** Adding an unclassified workflow pause with quoted `--field=reason="…"`, `**Q{n} — …:**` headings, digit-bearing `PAUSE_QUESTION`, prose combining `--type=owner-pause` and `reason=…`, or a `PAUSE_QUESTION` token colliding with English trigger words silently bypasses `findUnclassifiedWorkflowPauses`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:810` · **Round:** 2
  - **DONE WHEN:** `findUnclassifiedWorkflowPauses` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` parses quoted and space-separated `--field=reason=` flags (`--field=reason="…"`, `--field="reason=…"`, `--field reason=…`), does not suppress prose `reason=` checks via `else if` when `--type=owner-pause` appears without `--field=reason=`, extracts `**Q{n} — <literal>:**` headings (excluding `{placeholder}` templates and mapping `Draft acceptance scenario` to `ask:design.grill`), accepts digit-bearing `PAUSE_QUESTION` tokens (`[A-Z][A-Z0-9_]*`), and restricts `hasRowForPauseQuestion` fallback matching to backticked `` `VALUE` `` tokens instead of unbackticked English words in row triggers, with synthetic negative controls proving each form yields structured unclassified-pause diagnostics (cross-checked against `docs/security.md` § Trust boundaries)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `findUnclassifiedWorkflowPauses rejects quoted owner-pause reasons, Q{n} headings, digit-bearing PAUSE_QUESTION, combined prose waits, and prose-word collisions` fails on `findUnclassifiedWorkflowPauses` returning `[]` for quoted `--field=reason=` values, `**Q{n} — Protected file:**`, digit-bearing `PAUSE_QUESTION` (`GATE_2`), prose-word collision (`HIGH`), and a prose wait line containing both `--type=owner-pause` and `reason=new-wait`

<!-- bkit:task 22 end -->
<!-- bkit:task 23 start -->

- [x] **TASK 23:** Internal `#NNNN` issue IDs, ledger keys, repo-only script references, bare `Recommended: none`, and repo-qualified issue refs placed in post-table prose or fenced blocks under `#### Managed-run ask-point authority` bypass `validateAuthorityTable` and ship to consumers unchecked
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:469` · **Round:** 2
  - **DONE WHEN:** `validateAuthorityTable` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` runs `checkConsumerCleanProse` across every non-table line inside `#### Managed-run ask-point authority` (both before and after the table, including lines inside fenced blocks that ship verbatim to consumers), and `ISSUE_REF_RE` also catches repo-qualified `#NNNN` references and issue URLs (`owner/repo#NNNN`, `/issues/NNNN`), with synthetic negative controls proving post-table prose leaks, fenced-block leaks, and repo-qualified issue refs fail `validateAuthorityTable` with structured diagnostics (cross-checked against `docs/security.md` § Public repo content)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `validateAuthorityTable rejects consumer-unclean leaks in post-table prose, fenced blocks, and repo-qualified issue references` fails on `validateAuthorityTable` returning `[]` when `#1164`, an internal ledger key, `bkit:text:ceiling`, or a repo-qualified `owner/repo#1164` reference appears after the canonical table or inside a fenced block under `#### Managed-run ask-point authority`

<!-- bkit:task 23 end -->
<!-- bkit:group 5 end -->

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
- [ ] **Test Synchronization:** Existing audit, instruction-sync, and mirror-install suites (`rules-sync.test.ts`, `shipped-docs-refs.test.ts`, `question-option-format.test.ts`, `agent-wording.test.ts`, `agent-text-ceiling.test.ts`, `owner-wait-rows.test.ts`, `instructions.test.ts`, `instructions-sources.test.ts`, `instructions-coverage.test.ts`, `core.integration.test.ts`) pass alongside `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`.
- [ ] **Build Configuration:** `tsconfig.json` excludes `**/*.test.ts`, keeping `ask-point-authority.test.ts` out of `dist/`, and `pnpm bkit:check:dist` confirms zero unexpected `dist/` changes.
- [ ] **Unit (`.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`):** `pnpm bkit:test:file .bkit/core/engine/audits/workflows/ask-point-authority.test.ts` passes all six authority-parity, cleanliness, `ASK_POINTS`, workflow-wait, rule-coverage, Group 2/3 scoping, and Group 4 non-delegation tests (including synthetic negative controls).
- [ ] **Instruction Sync & Word Ceiling:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm bkit:text:ceiling check`, `pnpm format:tables:check`, and `pnpm bkit:lint:prose` all exit `0` with zero edits to `.bkit/core/workflows/*.md` or `scripts/gate/bkit-text-ceiling.json`.
- [ ] **Dogfood Install Parity:** `pnpm build && node dist/cli.js install --all` on a fresh scratch consumer under `tmp/` confirms rendered `.bkit/workflows.md`, `.agents/rules.md`, and all five host mirrors include the updated rules, paired prompt clauses, and consumer-clean authority table with zero drift (`bkit check` exits `0`).

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Review the rendered `#### Managed-run ask-point authority` table in `.bkit/workflows.md` and confirm every Group 1-4 row (all 43 rows) matches your expectations and leaves clean stable `Point` keys for `#1164`'s `One-time pass` column.
- [ ] **Step 2:** Confirm the `1153-managed-run-ask-point-authority` row in `docs/decisions.jsonl` (recorded by `/bkit-plan` Step 8.8 when you answer `Q1`) carries `decided.by: owner` (covering the four groups, active-run child-FID boundary, settled Q1=A/Q2=A, and repo-only Group 4 items `bkit migrations` and `bkit:text:ceiling update`).
- [ ] **Step 3:** Inspect the diff of `.bkit/core/.agents/rules.md` and `.bkit/core/prompts/` to verify that only Group 2/3 rules and the two paired Group 2 prompt clauses changed, while Group 1, Group 4, and `.bkit/core/workflows/*.md` remained untouched.
