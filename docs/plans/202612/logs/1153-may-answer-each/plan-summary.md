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
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/plan-v1-draft.md`, `docs/plans/202612/logs/1153-may-answer-each/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/related-deferrals.md`, `docs/plans/202612/logs/1153-may-answer-each/related-failures.md`, `docs/plans/202612/logs/1153-may-answer-each/plan-related-issues.md` |
| plan-review | CONCERNS | 12 | 1 | `docs/plans/202612/logs/1153-may-answer-each/plan-review-1.md`, `docs/plans/202612/logs/1153-may-answer-each/plan-review-2.md`, `docs/plans/202612/logs/1153-may-answer-each/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/plan-v2-reviewed.md`, `docs/plans/202612/logs/1153-may-answer-each/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1153-may-answer-each/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/plan-v1-draft.md`, `docs/plans/202612/logs/1153-may-answer-each/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/related-deferrals.md`, `docs/plans/202612/logs/1153-may-answer-each/related-failures.md`, `docs/plans/202612/logs/1153-may-answer-each/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1153-may-answer-each/plan-review-1.md`, `docs/plans/202612/logs/1153-may-answer-each/plan-review-2.md`, `docs/plans/202612/logs/1153-may-answer-each/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/plan-v2-reviewed.md`, `docs/plans/202612/logs/1153-may-answer-each/plan-update-check.md` |

## Acceptance Scenario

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

## Open Questions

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
    - **Default if unanswered:** the plan stops at Gate 1 until you answer.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1153
```

Or, to address the reasons first: `/bkit-plan #1153`
