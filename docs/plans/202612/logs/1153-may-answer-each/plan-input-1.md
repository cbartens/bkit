## Session Prompt — this run's, newer than everything below

/bkit-plan #1153 publish=false

Scope: Single P-1 plan covering WS-1 through WS-4 from `docs/plans/202612/1153-may-answer-each-design.md`. Aim for 1-2 task groups to keep build test-queue waits minimal.

Settled owner decisions:
- Grill Turn 1 (owner verbatim): `Q1:A Q2:A Q3:C Q4:A` (canonical 6-column ask-point inventory table inside `.bkit/core/.bkit/workflows.md` directly after `#### Ask points`).
- Design Open Questions (owner verbatim, 2026-12-15): `Q1:A Q2:A`:
  - Q1 = A: `Commit only your files` and `workflow:debug.foreign-path` are Group 2 (manager may triage parallel-worker overlaps inside the managed run, escalating to owner for foreign human work; add short managed-run clause to `Commit only your files`).
  - Q2 = A: `workflow:startup.pre-status` (Step 1 `PRE_STATUS_WAIT`) is Group 2 (manager may answer, recording retrospective `by: manager` attribution once run log starts, wired in the milestone orchestrator WS-14).

## Issue description — oldest

### Problem

The rules in `.agents/rules.md`, and their copies in the workflows (`.bkit/core/workflows/*.md`) and the subagent prompts (`.bkit/core/prompts/*.md`, through `.bkit/instructions.md` § Rules), bind every agent. That includes the `/bkit-manage` manager. The manager cannot override a rule. Its job is to answer the questions workers cannot, so that a run across many issues keeps moving to the end.

Many rules already fit. They say "ask the human, except inside a `/bkit-*` workflow, where the human has already approved the steps". `/bkit-manage` is itself a `/bkit-*` workflow, so those exceptions already cover the manager. Examples: `Recommend, do not decide`, `Major changes`, `Check gates first`, `Fix code not gates`, `Integration merge`, `Workflow pushes`.

Other rules say "ask the human" with no such exception, and the 260 design works around them without the rule saying so. Example: `Tracker issue creation` (`.agents/rules.md` § Workflows & Process) says to create an issue "ONLY after explicit human confirmation". Design D23 lets the manager file sub-issues on a `manage-permission` row that holds the owner's own words. The rule and the design disagree on paper, and a worker reading the rule cannot tell which one wins.

Nobody has checked, for each "human" or "owner" in the rules and their copies, whether it means "the owner, always" or "whoever answers for this run". No decision row records it. For scale, a plain grep for `human|owner` finds 13 lines in `.agents/rules.md`, about 195 lines across the 6 workflows and about 85 lines across 29 prompts. Not every hit is an ask point.

### Outcome

Every ask-the-human point is sorted into one of four groups, and the owner signs off on the sorting:

1. **Already covered.** The manager runs a `/bkit-*` workflow, so the existing workflow exception applies. No change.
2. **The manager may answer**, recorded as its own assumption (`by the manager: {reason}`), never as the owner's. It picks the answer by `Decision order`, and the reason names the deciding step, plus the goal when a goal decided (#1180).
3. **The manager may act on a standing permission** that the owner records at run start, in the owner's own words (the D23 pattern).
4. **Owner only, always.**

Only groups 2 and 3 get new wording. That wording names the managed-run exception inside the rule itself.

### Success criteria

- An inventory table of every ask point in `.agents/rules.md`, the workflows and the prompts: where it is, its current wording, its group and why. The owner signs off on it before any wording changes.
- Each group 2 or 3 rule names its managed-run exception in its own text, tied to the run's `active` marker. The rule keeps its full meaning everywhere else.
- Outside a managed run (an ad hoc thread, or a `/bkit-*` workflow run directly), every rule behaves exactly as it does today.
- The 260 design, the `/bkit-manage` workflow and the rules name the same set of points the manager may answer, with no disagreement between them.
- A `docs/decisions.jsonl` row records the four groups and who answers in each.
- The table is built from `dev` after #1151, #1143 and #1180 land. Every "owner or manager" line those three add gets its own row and is checked against the four groups like any older rule. That includes #1180's `Decision order` step 1 (a major change, a change to what the task delivers, a departure from a decision the human made) and the choices `Decide or ask` reserves to the human. One slip has already happened: #1151's plan briefly said only an answer from the owner counts, where the owner's direction allows the owner or the manager.
- #1164 uses this same table for its audit and adds one column to it: use a pass, keep it manual, or keep it a hard deny. The repo keeps one inventory of ask points, not two.

### Constraints and non-goals

- **No base rule gets looser.** Decision `rules-are-the-base-guard-hooks-add-to-them-never-replace-them` (2026-12-04): hooks differ by host, so WS-7's managed-run guard tier is never a reason to weaken a rule's text.
- Shared rule wording in `.bkit/instructions.md` only grows. A rule that does not fit is reworded, never deleted.
- Every edit follows `.bkit/authoring.md`. A new `.agents/rules.md` bullet gets its `.bkit/instructions.md` entry first, and the no-flag `instructions:sync` check runs before `--write`.
- Changing the rules is a process change, so the owner confirms it (`.agents/rules.md` § Basic Principles, `Major changes`).
- Out of scope: building the manager's answer command (WS-5) or the guard tier (WS-7). This issue decides what the manager may answer; those workstreams build it. The one-time pass and its engine check are also out of scope: #1164 builds them on this issue's table.

### Decisions already made

- Owner, 9 December 2026: edits to `.github/workflows/*` require the owner's approval for the specific change. In a managed run the manager presents the diff, reason and recommendation to the owner. A run-start grant cannot delegate this approval.

- Rules bind every agent, the manager included, and the manager cannot override them (owner, 2026-12-04).
- Every manager answer is recorded as assumed, by the manager, never as the owner's. Ship's Confirm Assumed Items are never answered by the manager (design D5, D34, § Ask points by workflow).
- The manager ranks options by `Decision order` and is an orchestrator under `Decide or ask` (owner, 2026-12-07, #1180). This issue does not change how options are ranked; it decides only who may answer each ask point in a managed run.
- `Fix now` on a "forbids it" item at a `/bkit-build` decision pause may be answered by the owner, or by the manager in a `/bkit-manage` run, and it adds exactly the named opt-out line (owner, 2026-12-04, recorded on #1151). So the opt-out half of `Fix code not gates` is not owner-only; the table records its group.

- Owner, 9 December 2026: one approval at run start may cover several explicitly listed standing permissions for that run. Record the approved actions and limits in the owner's words, including any exclusions or changes they make. Check each later action against that grant. Owner-only actions still require their own approval.
- Scheduling decision for v6.4: bring forward the approval table after the decision-order change lands, so the one-time-pass design can use the reviewed table. The remaining v7 work keeps its place.

### Open questions

- **Order against #1073.** Recommended: settle this before or alongside #1073. Otherwise the manager's prompt is built on a guess about what it may answer.
- **`Pushes`** (`.agents/rules.md` § Git, CI & Merges). Recommended: it is covered once `/bkit-manage` has a step that requires the batch push (#1074, D10), so the rule needs no change. The alternative is to name the manager in the rule.
- **Remaining expected owner-only list, to confirm rather than reopen:** `Production merge`, the `bkit:ignore-earlier` marker (`Tracker context cut`), and `bkit migrations`. From #1180: the two choices `Decide or ask` reserves to the human (confirming an assumed accept, and writing a build `TEST EXCEPTION`), and departing from a `docs/decisions.jsonl` row with `decided.by: owner`.

### References

- #260 — Feature: Coordinate milestone workstreams with /bkit-manage — https://github.com/cbartens/bkit/issues/260
- #1073 — `/bkit-manage` with PR landing — https://github.com/cbartens/bkit/issues/1073
- #1074 — Local landing and batch push for managed runs — https://github.com/cbartens/bkit/issues/1074
- #1151 — Rules: say what to do in a workflow when a rule asks a person — https://github.com/cbartens/bkit/issues/1151
- #1143 — Guard: refuse once instead of asking; manager reviews retries — https://github.com/cbartens/bkit/issues/1143
- #1180 — Rules: one decision order for all agents, Project Goals break ties — https://github.com/cbartens/bkit/issues/1180. Required first: it adds `Decision order` and `Decide or ask`, which the table covers.
- #1164 — Feature: one-time owner passes for confirm-only actions in workflows — https://github.com/cbartens/bkit/issues/1164
- `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` § Ask points by workflow, § Decisions (D5, D23, D34), § WS-5, § WS-7
- `.agents/rules.md` § Universal Rules, § Orchestrator Rules
- `.bkit/instructions.md` § Rules
- `docs/decisions.jsonl` key `rules-are-the-base-guard-hooks-add-to-them-never-replace-them`

###### bkit:blocked-by start
- #1151
- #1143
- #1180
###### bkit:blocked-by end

## Issue comment — posted 2026-12-04T04:01:00.000Z

Scope update, 2026-12-04, with the owner's approval in the v6.3 manager session.

- **New success criterion.** The ask-point table is built from `dev` after [#1151 — Rules: say what to do in a workflow when a rule asks a person](https://github.com/cbartens/bkit/issues/1151) and [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143) land. Every "owner or manager" line they add gets its own row. #1151's plan had already slipped once (it said only an answer from the owner counts), so the new wording needs checking too, not only the old rules.
- **New success criterion.** [#1164 — Feature: one-time owner passes for confirm-only actions in workflows](https://github.com/cbartens/bkit/issues/1164) uses this table for its audit and adds one column to it, so there is one inventory of ask points, not two.
- **Fixed.** The opt-out half of `Fix code not gates` is gone from the expected owner-only list and now sits under Decisions already made. The owner decided today that the manager may answer `Fix now` in a `/bkit-manage` run.
- **Blocked-by** now lists #1151 and #1143. `bkit issues blocked-by` reports `open: 2`.

## Issue comment — posted 2026-12-06T23:37:08.000Z

**2026-12-07 · Lined up with #1180**

[#1180 — Rules: one decision order for all agents, Project Goals break ties](https://github.com/cbartens/bkit/issues/1180) adds two rules this issue has to cover:
- `Decision order` sets how any agent ranks options.
- `Decide or ask` says when an orchestrator, the manager included, takes the pick or asks you.

The two issues split the work. #1180 decides *how* an answer is picked. This issue decides *who* may give it in a managed run. Nothing here changes the ranking.

What changed in the body:
- **Group 2.** A manager answer's reason names the `Decision order` step that picked it, plus the goal when a goal decided.
- **Inventory.** The table is built after #1180 lands too. It gets rows for #1180's step 1 (a major change, a change to what the task delivers, going against one of your decisions) and for the two choices `Decide or ask` keeps for you.
- **Expected owner-only list.** Three items added, to confirm rather than reopen:
  - confirming an assumed accept;
  - writing a build `TEST EXCEPTION`;
  - going against a ledger row marked `decided.by: owner`.
- **Decisions already made.** One line records that the manager is an orchestrator under `Decide or ask`.
- **Blocked by.** #1180 is added. It is in v6.4, and this issue is in v7, so the order already fits.

Related change: [#1073 — `/bkit-manage` with PR landing](https://github.com/cbartens/bkit/issues/1073) was lined up with #1180 the same way.

## Issue comment — posted 2026-12-08T02:35:19.000Z

Where a manager's answer is recorded is settled in [#1193 — Status rows: one set of types for owner and manager directions](https://github.com/cbartens/bkit/issues/1193) (owner, 2026-12-08). This issue still decides who may answer; #1193 only names and shapes the record:

- **`owner-answer`** gets an optional `by` (`owner` \| `manager`). A row without it means `owner`. The name stays, because the engine reads it by exact text.
- **`decision-answer`**: `by` gains `manager`, alongside `owner`, `headless` and `rerun`.
- **When the manager passes on the owner's words**, the row has `by: owner` and `via: manager`. A manager's own answer has `by: manager`, and its reason goes in `words`. The manager never records as the owner.

## Issue comment — posted 2026-12-15T09:09:43.000Z

Landed reviewed design on local `dev` as `ad5e2ae6e` (`docs/plans/202612/1153-may-answer-each-design.md`).

**Verification:**
- Owner Grill answers `Q1:A Q2:A Q3:C Q4:A` applied (6-column canonical ask-point inventory table inside `.bkit/core/.bkit/workflows.md`, ready for `#1164`'s 7th `One-time pass` column; single `P-1` Suggested Plan covering `WS-1`..`WS-4` with zero runtime `dist/` code).
- Independent `gemini-4-neon-xhigh` landing review (`review-1153`): PASS after applying 2 MEDIUM fixes (`### decision-record-owner-words` slotted clause + 4 additional `#260` stale sections) and 2 LOW notes.
- `format:tables:check` (`0/161`), `prettier --check`, `ledger-integrity.test.ts` (31/31 PASS).
- Open questions Q1–Q2 (both recommending `A`) ready for owner confirmation before `/bkit-plan #1153`.

## Issue comment — posted 2026-12-15T11:48:37.000Z

2026-12-15 · Owner answers to Design Open Questions (`docs/plans/202612/1153-may-answer-each-design.md`):

- **Q1 (`Commit only your files` & `workflow:debug.foreign-path`):** **A** — Manager may triage (Group 2), escalating to owner when the unexpected edit belongs to a human session outside the managed run; add short managed-run clause to `Commit only your files`.
- **Q2 (`workflow:startup.pre-status` / Step 1 `PRE_STATUS_WAIT`):** **A** — Manager may answer (Group 2), recording its choice once the run log starts (retrospective `by: manager` attribution in `#260` WS-14).

Starting slot-free `/bkit-plan #1153 publish=false` now.

## Design — docs/plans/202612/1153-may-answer-each-design.md — last committed 2026-12-15T09:09:21.000Z

<!-- bkit:anchor
baseSha: 56696b029f9c22261eba5e8962c64e6049a6e8f6
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Design: Managed-Run Ask-Point Authority

## Related Issues

Tracker search for related issues was unavailable (`related-issues.md` reported `Search unavailable.`). Directly referenced issues from the design input (states not freshly queried):

- #260 — Feature: Coordinate milestone workstreams with `/bkit-manage` (referenced) — https://github.com/cbartens/bkit/issues/260
- #1073 — `/bkit-manage` with PR landing (referenced) — https://github.com/cbartens/bkit/issues/1073
- #1074 — Local landing and batch push for managed runs (referenced) — https://github.com/cbartens/bkit/issues/1074
- #1143 — Guard: refuse once instead of asking; manager reviews retries (referenced blocker) — https://github.com/cbartens/bkit/issues/1143
- #1151 — Rules: say what to do in a workflow when a rule asks a person (referenced blocker) — https://github.com/cbartens/bkit/issues/1151
- #1164 — Feature: one-time owner passes for confirm-only actions in workflows (downstream consumer of this table) — https://github.com/cbartens/bkit/issues/1164
- #1180 — Rules: one decision order for all agents, Project Goals break ties (referenced blocker) — https://github.com/cbartens/bkit/issues/1180
- #1193 — Status rows: one set of types for owner and manager directions (settled attribution schema) — https://github.com/cbartens/bkit/issues/1193

## Acceptance Scenario

> Initial draft built from the input's `Draft Acceptance Scenario`, refined with risk-premortem constraints (each refinement is recorded in `Decisions`). No Test Matrix; that is added later.

### Narrative

As the repository owner running `/bkit-manage` across multiple issues, I want every ask-the-human rule and pause across `.agents/rules.md`, the workflows, and the prompts to state clearly whether the manager may answer it (as its own assumption or under a run-start standing permission) or whether it always requires me. Workers and the manager can then keep multi-issue runs moving without contradicting the written rules or crossing owner-only boundaries, while ad hoc sessions and standalone `/bkit-*` runs keep their exact current behaviour.

### Success Criteria

- Every ask-the-human point across `.agents/rules.md` (including rules added by `#1143`, `#1151`, and `#1180`), `.bkit/core/workflows/*.md`, and `.bkit/core/prompts/*.md` (including shared prompt clauses) is inventoried in one canonical table inside `.bkit/core/.bkit/workflows.md`, sorted into the four authority groups (`1` Already covered, `2` Manager may answer, `3` Standing permission, `4` Owner only), and signed off by the owner before any rule wording changes land.
- The canonical table uses stable row keys and consumer-clean prose so `#1164` can append its one-time-pass column directly to the same table without duplicating the inventory or leaking internal identifiers.
- Only Group 2 and Group 3 rules (plus paired Group 2 prompt-body clauses in `.bkit/instructions.md` and two diagnosis/remediation prompts) gain managed-run exception wording, explicitly tied to an active managed run (`<git-common>/bkit-outbox/manage/*/active`), while Group 1 and Group 4 rules remain unweakened and standalone `/bkit-*` runs and ad hoc chats behave identically to today.
- The `#260` design document, `/bkit-manage` expectations, live `#1193` status row shapes (`owner-answer.by`, `directed-*` `by` / `via` / `words`, `decision-answer` `step` / `goal`), planned `#260` WS-5/WS-11 additions (`decisions apply --by=manager`, `manage-permission`), and the rules name the exact same manager-answerable points and attribution rules with no contradiction on paper, backed by an automated parity check.
- A `docs/decisions.jsonl` row (confirmed as `decided.by: owner`) records the four groups, who answers in each, the active-run boundary, and the bkit-repo-only Group 4 classifications (`bkit migrations` and `bkit:text:ceiling update`).

### Key Edge Cases

- **Two-stage owner sign-off gate:** The owner must sign off on the complete audited ask-point inventory table before any edits to `.bkit/core/.agents/rules.md` or `.bkit/instructions.md` are applied. Because `/bkit-build` executes task groups continuously with no built-in mid-build owner sign-off pause, the table is settled and signed off at the Design / Plan owner gate before `/bkit-build` starts, or Stage 1 (inventory) and Stage 2 (rule edits) are split across separate runs.
- **Rules and prompt clauses already updated by `#1143`, `#1151`, and `#1180`:** `Pushes` asks only on `main` pushes (Group 4; workflow pushes are Group 1); `Fix code not gates` already names `a person or the manager` on per-file / per-rule opt-outs and must bind `the manager` to an active managed run with compliant spaced `per-file / per-rule` notation (`.bkit/authoring.md` § Notation) and `<= 0` net word growth across its 6 carried prompts; paired Group 2 prompt-body clauses (`gate-opt-out-forbidden` across 3 build prompts and `decisions answers` `by` = `owner` overrides in `bkit-build-plan-gaps-remediate.md` and `bkit-debug-failure-diagnose.md`) must update word-neutrally (`0` net words) to accept `owner|manager` so workers do not loop refusing manager-approved `Fix now` opt-outs or silently ignore manager remediation directions; `Decision order` step 1 (`Major changes`, `Scope discipline` / `Smallest change` cuts, and departures from `decided.by: owner`) remains strictly Group 4 even inside a managed run.
- **Managed-run vs standalone boundary and stale `active` markers:** Exception wording keys on an active managed run (`<git-common>/bkit-outbox/manage/*/active`) AND applies only to work bound to that run (a session dispatched for a child FID registered under that `<git-common>/bkit-outbox/manage/{PARENT_FID}/active` run, not merely sharing `<git-common>`), so a standalone `/bkit-*` workflow, an unrelated ad hoc chat in the same checkout, or a leftover `active` marker from an abandoned run never activates Group 2 or Group 3 exceptions for unrelated work.
- **Non-`ASK_POINTS` workflow and prompt ask points:** The inventory and parity check cover not only the 8 `ASK_POINTS` entries in `settings.ts`, but also Ship's `Confirm Assumed Items` (`owner-pause` `reason=assumed`, Group 4), Step 1 pre-status waits (`PRE_STATUS_WAIT`: `exit 3`, `exit 8`, `exit 9`, and `bkit-debug.md` Step 1 `**Q1 — Branch:**`), `bkit-debug.md` Step 2 CI-run selection (`**Q1 — CI run:**`, `owner-pause` `reason=decision`), `bkit-debug.md` `foreign-path` pauses, `bkit-build.md` `UNPROVEN` pauses, post-summary open-question passes in design and plan (which write `answered by owner:` into `docs/decisions.jsonl`, Group 4), and prompt-level clauses (`gate-opt-out-forbidden`, `decisions answers` strategy overrides, `TEST EXCEPTION`, human-confirmation checkboxes, and `decided.by: owner` immutability).
- **Shipped consumer cleanliness vs bkit-local `Project Rules` and repo-only gates:** `.bkit/core/.bkit/workflows.md` ships to every consumer and must carry no internal `#NNNN` issue references, ledger keys, bkit-repo-only rules/scripts (`bkit migrations`, `bkit:text:ceiling update`), non-starter `docs/*.md §` headings (`shipped-docs-refs.test.ts`), or bare `Recommended: none` tails (`question-option-format.test.ts`); consumer `Project Rules` below `<!-- bkit:end -->` fail closed to Group 4 via one generic shipped row (`rule:project-rules-confirm`), while bkit's own `bkit migrations` and `bkit:text:ceiling update` are recorded explicitly as Group 4 in `docs/decisions.jsonl`.
- **Word-neutral instruction budget (`1180-word-neutral-instruction-budget`):** `.bkit/core/prompts/` and `.bkit/core/workflows/` are guarded by `scripts/gate/bkit-text-ceiling.json`; edits stay word-neutral (`<= 0` net words) in touched passages with zero workflow file edits and no owner-only ceiling `update` (note: `bkit:text:ceiling check` fails both above and below ceiling, so any net word reduction runs agent-runnable `pnpm bkit:text:ceiling lower`; no `raise` subcommand exists).
- **Host parity without hook backstop (`rules-are-the-base-guard-hooks-add-to-them-never-replace-them`):** No base rule is shortened or weakened on the assumption that a host hook (`#1143` or WS-7) enforces it; all host mirrors (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`) are re-rendered via `bkit upgrade`.

### Process Sketch

- WHEN a managed run is active (`<git-common>/bkit-outbox/manage/*/active` present) and a bound worker hits a Group 1 (`Already covered`) rule → THEN the existing `/bkit-*` workflow exception applies with no new wording or permission.
- WHEN a managed run is active and a bound worker hits a Group 2 (`Manager may answer`) ask point → THEN the manager ranks options by `Decision order` and records its choice as its own assumption (`by: manager`, naming the deciding step and any deciding goal; `via: manager` on directed rows when relaying the owner's words), never as the owner.
- WHEN a managed run is active and the manager hits a Group 3 (`Standing permission`) rule such as `Tracker issue creation` → THEN the manager checks the run-start `manage-permission` row (planned in `#260` WS-11) holding the owner's own words and acts only within its recorded limits.
- WHEN a managed run is active and any agent hits a Group 4 (`Owner only, always`) rule or ask point (`CI edits`, `main` push/merge, `Tracker context cut`, `bkit migrations` / `Project Rules`, `bkit:text:ceiling update`, `Major changes`, scope cuts, Ship's `Confirm Assumed Items`, build `TEST EXCEPTION`, hard blockers, or departing from a `decided.by: owner` decision) → THEN the manager presents the decision and recommendation to the owner and waits; no manager answer or run-start grant can substitute.
- WHEN no managed run is active, or a session is an unrelated ad hoc chat or standalone `/bkit-*` run → THEN every Group 2 and Group 3 managed-run exception is inert and every base rule applies unchanged.
- WHEN a future change adds an ask point, workflow wait, prompt gating clause, or ask-bearing rule without classifying it in `.bkit/core/.bkit/workflows.md`, contradicts Group 2 manager authority in a prompt body, or adds manager-delegation wording to a Group 4 rule or prompt → THEN the Vitest parity audit fails CI until the table, rules, and prompts are aligned.

## Out of Scope

- **Building the manager's answer command and downstream attribution readers (`#260` WS-5, WS-14, `#1073`):** This design decides who may answer each ask point and reconciles `#260`'s contract; WS-5 implements `bkit decisions apply --by=manager`, its refusal checks, and any `via` / `words` validation on `DecisionAnswerRow` or `owner-answer`, while WS-5 / WS-14 / `#1073` update `summary.ts` (`## Decisions Taken Without You`), `bkit-harvest.mjs` + `commands/workflow/status.ts` (separating manager-answered stops from owner waits and `human-confirm` friction), and `docs/observability.md`.
- **Building the managed-run guard tier, permission verb, and stale-`active` diagnostics (`#260` WS-7, WS-11, `#1073`):** Hook-level runtime enforcement (`#260` WS-7), `[bkit-guardrails]` stderr diagnostics naming the parent FID, stale `active` path, and `bkit manage end` recovery in `guardrails-tiers.js:1346-1353`, `bkit manage record --permission` (WS-11), and any `bkit doctor` / `bkit check` stale-`active` diagnostic check (deferred until `#1073` creates `active` markers) are out of scope; per `rules-are-the-base-guard-hooks-add-to-them-never-replace-them`, rules remain the complete base layer across all five hosts regardless of hook coverage.
- **Wiring managed-run ask-point flows into phase workflows (`#260` WS-14 and `/bkit-manage` in `#1073`):** `.bkit/core/workflows/*.md` files are not edited here; workflows already read `.agents/rules.md` at run time (`.bkit/instructions.md:67`), and WS-14 owns workflow-step wiring (including `manage say` and retrospective post-startup `by: manager` attribution) once WS-5 and WS-9 commands exist (`Verify symbols first`).
- **One-time owner passes and their engine check (`#1164`):** `#1164` appends one `One-time pass` column (`pass | manual | hard-deny`) to this design's canonical table and builds the pass verification mechanism in its own cycle.
- **Runtime TypeScript ask-policy registry:** Creating an engine-compiled registry in `.bkit/core/engine/shared/` before WS-5, WS-7, or `#1164` has a production caller violates `489-no-code-without-a-production-caller` and `No speculative scope`.
- **In-flight sibling ask points (`#1155` configured protected files, `#1188` escalate cap):** Neither has landed in `.bkit/core/workflows/*.md` on this branch yet; this design notes their expected Group 4 classification and relies on the parity audit test to require their rows when those features land.

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| Canonical ask-point inventory table | `.bkit/core/.bkit/workflows.md` (`#### Ask points`, lines 1030–1067) | `EXTEND` | Grill Q3=C places the shared `#1153` + `#1164` inventory inside `.bkit/core/.bkit/workflows.md`, directly alongside the existing `ASK_POINTS` table and mirrored to `.bkit/workflows.md` via `bkit upgrade`. |
| Shared rule & clause wording sync across prompts | `.bkit/core/.agents/rules.md`, `.bkit/instructions.md` (`## Rules`, `## Clauses` including `### gate-opt-out-forbidden`, `retired`), `.bkit/core/engine/tools/instructions.ts` + `instructions-sources.ts` (`pnpm instructions:sync`, `universalWorkflowSentences`) | `EXTEND` | Existing single source for rule bullets, automatic `retired` archiving (`syncRules`), `- carry:` prompt propagation (`syncCarry`), shared clause syncing (`syncClauses`), and `instructions.test.ts` / `instructions-sources.test.ts` parity. |
| Active managed-run marker contract | `.bkit/core/hooks/guardrails-context.js` (`<git-common>/bkit-outbox/manage/*/active`, decision `1143-guard-context-from-workflow-lock-and-manage-marker`) | `EXTEND` | Reuses the exact on-disk marker already inspected by the guardrails hooks and `#260` D12/D26/D39 rather than inventing a second run-state signal. |
| Manager answer attribution schema | `.bkit/core/engine/ledgers/status.ts` and `.bkit/core/.bkit/jsonl.md` (decision `1193-directed-status-rows`) | `EXTEND` | Reuses live `#1193` fields (`owner-answer.by`, `DIRECTED_ROW_TYPES` `by`/`via`/`words`, `DecisionAnswerRow` `step`/`goal`, reserved `manage-*` prefix) and distinguishes planned `#260` WS-5/WS-11 additions (`decisions apply --by=manager`, `manage-permission`) rather than citing unbuilt fields as shipped. |
| Managed-run design contract | `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` (`## Data Model` lines 191/194, `### Flow: a worker asks` line 328, § Ask points by workflow, D5, D23, D34, D47, WS-5, WS-10 line 861, WS-13 line 922, WS-14, § Run lifecycle, § Risks, § Observability) | `EXTEND` | Reconciles all fourteen `#260` contract and observability sections in place so `#260`, `/bkit-manage`, `#1193`, and `.agents/rules.md` agree on the exact four groups, attribution shapes, and downstream runtime handoffs. |
| Four-group taxonomy ADR | `docs/decisions.jsonl` (`bkit ledgers append --ledger=decisions`) | `EXTEND` | Records the owner-approved four-group policy and bkit-repo-local Group 4 classifications (`bkit migrations`, `bkit:text:ceiling update`) in the canonical decision ledger. |
| Markdown section/table parsing & ask-point constants in tests | `catalogSection`, `parseRuleEntries`, `ruleBullets` (`.bkit/core/engine/tools/instructions-sources.ts`), `tableRowsUnder` pattern (`.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`), `ASK_POINTS` (`.bkit/core/engine/shared/settings.ts`), `PRE_STATUS_WAIT` (currently unexported `const PRE_STATUS_WAIT` in `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts:27`; export or share a constant in WS-3), `models-table-parity.test.ts` | `EXTEND` | Reuses fence-aware section slicing, doc-table parsing (preserving literal `—` and escaped `\|`, unlike `parseMarkdownTable` in `shared/text.ts`), `ASK_POINTS`, `PRE_STATUS_WAIT` (exported/shared), and shipped-doc cleanliness checks with zero new dependencies. |
| Automated ask-point authority parity audit | None — searched `.bkit/core/engine/audits/` (`owner-wait-rows.test.ts` checks `owner-pause`/`owner-answer`, `PRE_STATUS_WAIT`, and `ASK_POINTS` recording only; `models-table-parity.test.ts` checks table parity; `instructions.test.ts` checks rule-to-carrier sync only; `docs/capabilities.md` lists no authority-table owner) | `NEW` | Nothing today verifies that every `ASK_POINTS` entry, workflow wait, prompt gating clause, and ask-bearing rule has a classified row in `.bkit/core/.bkit/workflows.md`, or that Group 2 prompts stay consistent and Group 4 rules/prompts never gain manager-delegation wording. Adding one Vitest audit file prevents the `#1151` drift failure mode (`Checks over instructions`) with zero runtime `dist/` code. |

## Architecture

This design introduces **zero new runtime CLI code** (`dist/cli.js` stays unchanged) and keeps all policy authority in three synchronized, test-checked layers:

```mermaid
flowchart LR
    TABLE["Canonical Inventory Table<br/>.bkit/core/.bkit/workflows.md"]
    RULES["Universal & Orchestrator Rules<br/>.bkit/core/.agents/rules.md"]
    INST["Shared Instruction Store<br/>.bkit/instructions.md"]
    MIRRORS["Rendered Mirrors (bkit upgrade)<br/>.bkit/workflows.md, .agents/rules.md,<br/>.claude/, .cursor/, .codex/, .opencode/"]
    D260["#260 Design Doc<br/>docs/plans/202611/260-*.md"]
    ADR["Owner Decision Record<br/>docs/decisions.jsonl"]
    AUDIT["Parity Audit Test (NEW)<br/>.bkit/core/engine/audits/workflows/<br/>ask-point-authority.test.ts"]

    RULES -->|"pnpm instructions:sync"| INST
    INST -->|"6 carried prompts (fix-code-not-gates)<br/>+ 3 build prompts (gate-opt-out-forbidden)<br/>+ 2 override prompts"| MIRRORS
    TABLE -->|"bkit upgrade"| MIRRORS
    RULES -->|"bkit upgrade"| MIRRORS
    AUDIT -->|"verifies core + mirror parity,<br/>ASK_POINTS, waits, prompts, Group 4 guard"| TABLE
    AUDIT -->|"verifies Group 2/3 marker<br/>& Group 4 negative guard"| RULES
    AUDIT -->|"verifies rule IDs, clauses & carriers"| INST
    D260 -.->|"aligned vocabulary (#1193 / #1180)"| TABLE
    ADR -.->|"owner policy + repo-only Group 4"| TABLE
```

### Component Boundaries & File Placement

Per `docs/architecture.md` § File placement:

1. **Canonical Policy Table (`.bkit/core/.bkit/workflows.md`, mirrored to `.bkit/workflows.md`):**
   - Ships to every consumer repo. Must contain zero internal issue IDs (`#NNNN`), modern ledger keys, bkit-repo-only rules/scripts (`bkit migrations`, `bkit:text:ceiling update`), or non-starter `docs/*.md §` headings (verified by `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` and `ask-point-authority.test.ts`), and no bare `Recommended: none` tails (verified by `question-option-format.test.ts`).
   - Placed directly alongside `#### Ask points` as a sibling section (`#### Managed-run ask-point authority`) so any agent or downstream feature (`#1164`, `#1073`, WS-5, WS-7) finds the settings and the authority classification in one lookup (`One home per fact`).
   - Represents consumer `Project Rules` below `<!-- bkit:end -->` with one generic fail-closed Group 4 row (`rule:project-rules-confirm`).
2. **Base Rules, Shared Clauses & Prompt Sync (`.bkit/core/.agents/rules.md` + `.bkit/instructions.md` + 2 override prompts):**
   - `.bkit/core/.agents/rules.md` holds the base safety rules for all five hosts (`rules-are-the-base-guard-hooks-add-to-them-never-replace-them`).
   - Only Group 2 and Group 3 rules gain inline managed-run exceptions tied to `<git-common>/bkit-outbox/manage/*/active` and bound run work. Group 1 and Group 4 rules remain untouched.
   - `pnpm instructions:sync` automatically archives edited `.bkit/core/.agents/rules.md` bullets into `retired` (`syncRules`), propagates `fix-code-not-gates` (strictly word-neutral with compliant spaced `per-file / per-rule`) to its 6 carried prompts (`syncCarry`), and propagates both `### gate-opt-out-forbidden` (``by `owner|manager` ``, `0` net words, 3 build prompts) and slotted `### decision-record-owner-words` (`.bkit/instructions.md:4299-4310`, `{{scope}}`, `` `by` = `owner|manager` ``, `0` net words, governing `bkit-build-plan-gaps-remediate.md:100` and `bkit-debug-failure-diagnose.md:79`) once both clause entries update `text` and move prior text into `retired` per `.bkit/instructions.md:71` (`syncClauses` at `instructions.ts:987` skips `nearCopies` on slotted clauses). This prevents workers from refusing manager-approved `Fix now` opt-outs or ignoring manager strategy overrides.
   - `.bkit/core/workflows/*.md` files are **not modified** in `#1153` because workflows load `.agents/rules.md` at run time (`.bkit/instructions.md:67`), keeping `workflows/` word delta at 0 (`scripts/gate/bkit-text-ceiling.json`) and avoiding premature references to unbuilt WS-5/WS-14 commands (`Verify symbols first`).
3. **Automated Parity Audit (`.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` + `docs/testing.md` — traced to `NEW` in `Reuse & Prior Art`):**
   - Test-only Vitest audit sitting beside `owner-wait-rows.test.ts` (zero production runtime callers needed; respects `489-no-code-without-a-production-caller`) and registered in `docs/testing.md` alongside `owner-wait-rows.test.ts` (`Keep current`).
   - Enforces bi-directional parity across `.bkit/core/.bkit/workflows.md`, its installed mirror `.bkit/workflows.md`, `.bkit/core/engine/shared/settings.ts` (`ASK_POINTS`), `.bkit/core/workflows/*.md` (all `owner-pause` reasons, prose `reason=draft`, `PRE_STATUS_WAIT` sites, post-summary open-question passes, and `UNPROVEN` / `Confirm Assumed Items` stops), `.bkit/core/prompts/*.md` (owner/manager gating clauses), `.bkit/core/.agents/rules.md`, and `.bkit/instructions.md`.
4. **Repo-Only Design Reconciliation & ADR (`docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` + `docs/decisions.jsonl`):**
   - Updates `#260` (`## Data Model` lines 191/194, `### Flow: a worker asks` line 328, § Ask points by workflow, D5, D23, D34, D47, WS-5, WS-10 line 861, WS-13 line 922, WS-14, § Run lifecycle, § Risks, § Observability) to match the four groups, Q1/Q2 boundaries, `#1180` (`Decision order` step + deciding goal), live `#1193` vs planned WS-5/WS-11 attribution (`owner-answer.by`, `directed-*` `by` / `via` / `words`, `decision-answer` `step` / `goal`, planned `decisions apply --by=manager` and `manage-permission`), and downstream Q2 / observability handoffs.
   - Records the owner-confirmed (`decided.by: owner`) four-group taxonomy and bkit's own repo-local Group 4 classifications (`bkit migrations` and `bkit:text:ceiling update`) in `docs/decisions.jsonl`.

### Security & Trust Boundaries

- **Base safety is host-independent:** Per `docs/security.md` and `rules-are-the-base-guard-hooks-add-to-them-never-replace-them`, hooks fail open on parse errors and vary across hosts (for example, untrusted Codex `.codex/` layers run no hooks). No Group 4 rule may be shortened or deferred to WS-7 hooks.
- **Strict active-run scoping:** Because `guardManaged()` (`1143-guard-context-from-workflow-lock-and-manage-marker`) detects `<git-common>/bkit-outbox/manage/*/active` clone-wide, rule exceptions require BOTH that the `active` marker exists AND that the agent is working on a session bound to that active managed run — specifically, a session dispatched for a child FID registered under `<git-common>/bkit-outbox/manage/{PARENT_FID}/active` (carrying that managed run's brief / parent FID), not merely sharing `<git-common>`. An unrelated ad hoc chat or standalone `/bkit-*` session in the same clone never treats Group 2/3 exceptions as active.
- **No owner spoofing:** Manager answers are always recorded with `by: manager` (never `by: owner`) and as assumed until the owner confirms them; relaying the owner's actual words uses `by: owner` with `via: manager` on directed status rows (`1193-directed-status-rows`; `owner-answer` and `DecisionAnswerRow` `via` validation is planned for `#260` WS-5). While `active` exists, `bkit decisions apply --by=owner` stays hard-denied in agent sessions (`1143-decisions-apply-by-owner-hard-deny-only-in-managed-run`).

## Data Model

### 1. Canonical Inventory Table Schema (`.bkit/core/.bkit/workflows.md`)

One Markdown table (marked `<!-- prettier-ignore -->`, sliced by `catalogSection` in `.bkit/core/engine/tools/instructions-sources.ts` and parsed by a doc-table row helper following `tableRowsUnder` in `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` that preserves literal `—` and escaped `\|` with exact heading/line diagnostics) with six stable columns — structured so `#1164` appends a single rightmost seventh column (`One-time pass`: `pass | manual | hard-deny`) with zero rekeying:

<!-- prettier-ignore -->
| Column | Format / Allowed Values | Purpose |
| --- | --- | --- |
| `Point` | Namespaced kebab/dot ID: `rule:<instructions-rule-id>`, `ask:<ASK_POINTS-key>`, `workflow:<workflow>.<stop>`, `prompt:<constraint>` | Stable primary key shared by the parity audit test, `#1164`, WS-5, WS-7, and WS-14. Unique across the table. |
| `Location` | Shipped repo-relative path and rule/step heading (no line numbers, so routine edits do not churn the table) | Where the ask point lives (`.agents/rules.md § ...`, `.bkit/core/workflows/bkit-*.md § ...`, or prompt rule/clause). |
| `Current Wording / Trigger` | Concise summary of the current ask wording and what asks the human outside a managed run | Ground truth for standalone `/bkit-*` and ad hoc behaviour. |
| `Group` | `1` \| `2` \| `3` \| `4` | Authority group in an active managed run: `1` Already covered, `2` Manager may answer, `3` Standing permission, `4` Owner only, always. |
| `Managed-Run Attribution` | `—` (Group 1) \| `decision-answer` / `owner-answer` (`by: manager`, `step`, `goal?`; `directed-*` `via: manager` when relaying owner) \| `manage-permission` (Group 3, planned) \| `owner` (Group 4) | Aligns with live `#1193` fields (`1193-directed-status-rows`) and `#1180` (`Decision order` step + deciding goal), while marking planned WS-5/WS-11 additions explicitly. |
| `Why` | One-line rationale free of internal `#NNNN` issue refs, ledger keys, or bkit-only scripts | Explains why the point sits in its group for consumers and future maintainers. |

### 2. Four-Group Authority Classification (Audited Baseline for Owner Sign-Off)

The complete inventory audited against current `dev` (post-`#1143`, `#1151`, `#1180`, and `#1193`) sorts every ask-bearing rule, workflow pause, and prompt guard as follows. During Stage 1 (before any rule wording changes), every row is rendered into `.bkit/core/.bkit/workflows.md` and signed off by the owner; Stage 1 also cross-checks remaining `.agents/rules.md` stop/confirmation bullets (`Other parallel agents` at line 109 and `New worktree` `NEVER --force` at line 138) to confirm whether each belongs in Group 1/4 or the documented non-ask allowlist alongside `Commit only your files`:

#### Group 1 — Already Covered (No Rule Wording Change)

<!-- prettier-ignore -->
| Point | Location | Why Group 1 |
| --- | --- | --- |
| `rule:recommend-do-not-decide` | `.agents/rules.md § Basic Principles` | Already delegates settlement to orchestrators under `Decide or ask`. |
| `rule:check-gates-first` | `.agents/rules.md § Workflows & Process` | Mechanical checklist gate; raises no owner question of its own. |
| `rule:commits` | `.agents/rules.md § Git, CI & Merges` | Already states commits run without asking for confirmation. |
| `rule:pre-push` | `.agents/rules.md § Git, CI & Merges` | Mechanical hook/gate stop; routes through workflow Failure Path / Decision Pause. |
| `rule:no-downgrades` | `.agents/rules.md § Testing & Debugging` | Technical stop rule; routes through workflow Failure Path / Decision Pause (`Auto-apply`). |
| `rule:clis-over-dashboards` | `.agents/rules.md § Testing & Debugging` | Prohibits asking the user when a local CLI provides the answer. |
| `rule:workflow-pushes` | `.agents/rules.md § Git, CI & Merges` | Covers pushes mandated by a `/bkit-*` workflow, including `/bkit-manage` batch pushes (`#1074` D10). |
| `rule:integration-merge` | `.agents/rules.md § Git, CI & Merges` | Already pre-approved inside `/bkit-*` workflows for PR squash-merges into `dev`. |

#### Group 2 — Manager May Answer as Assumed (`by: manager`, `Decision order` Step + Goal)

<!-- prettier-ignore -->
| Point | Location | Attribution & Guardrails |
| --- | --- | --- |
| `rule:decide-or-ask` | `.agents/rules.md § Orchestrator Rules` | Orchestrator decision-point rule; gains active managed-run exception for Group 2 points (`by: manager`, never as owner) while preserving Group 4 owner reservations. |
| `rule:auto-apply` | `.agents/rules.md § Orchestrator Rules` | Between-step stop routing; gains active managed-run exception routing Group 2 stops to the manager while escalating Group 4 stops to the owner. |
| `rule:fix-code-not-gates` | `.agents/rules.md § Testing & Debugging` (6 carried prompts) | Per-file / per-rule gate opt-out at a decision pause; tightens existing `by a person or the manager` to bind `the manager` strictly to an active managed run with compliant spaced `per-file / per-rule` (`<= 0` net words). |
| `prompt:gate-opt-out-forbidden` | `.bkit/core/prompts/bkit-build-plan-{tasks,tests,gaps-remediate}.md` (via `.bkit/instructions.md` `### gate-opt-out-forbidden`) | Paired Group 2 build prompt clause; updates ``by `owner` `` → ``by `owner\|manager` `` (`0` net words; `by: manager` is written only in an active managed run) so workers accept manager-approved `Fix now` opt-outs without looping `BLOCKED`. |
| `prompt:decision-answers-override` | `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-diagnose.md` | Paired Group 2 prompt strategy-override line; updates `` `by` = `owner` `` → `` `by` = `owner\|manager` `` (`0` net words; `by: manager` is written only in an active managed run) so manager remediation/diagnosis guidance is not silently ignored. |
| `rule:commit-only-your-files` *(Open Q1)* | `.agents/rules.md § Git, CI & Merges` | Parallel-agent edit overlap (`STOP and ask`); recommended Group 2 so the manager triages parallel-worker collisions while escalating genuine foreign owner edits. |
| `ask:design.grill` | `bkit-design.md § Step 3 — Grill` (`owner-pause` `reason=grill`, `draft`) | Manager answers interview and draft-acceptance turns as assumed (`by: manager`), naming deciding step and goal; major/scope choices still escalate under Group 4. |
| `ask:build.verify` | `bkit-build.md § Decision Pause` (`owner-pause` `reason=decision`) | Manager may answer loop/routing and `Fix now` as `by: manager`; `Accept` on verify gaps and hard blockers remains refused (`#260` D5). |
| `ask:build.holistic` | `bkit-build.md § Decision Pause` (`owner-pause` `reason=decision`) | Same as `build.verify`: `Fix now` / loop routing allowed `by: manager`; `Accept` on holistic gaps / hard blockers refused. |
| `ask:build.challenge` | `bkit-build.md § Decision Pause` (`owner-pause` `reason=decision`) | Manager may answer `Fix now` and `Accept` on `MEDIUM`/`LOW` fixable findings as assumed (`by: manager`); `Accept` on `HIGH`/`CRITICAL`/`Fixable: false` remains refused (`#260` D5). |
| `ask:build.tests` | `bkit-build.md § Decision Pause` (`owner-pause` `reason=decision`) | Loop question (`Try again` / `Stop`) answered by manager as `by: manager`. |
| `ask:debug.fix` | `bkit-debug.md § Loop Question` (`owner-pause` `reason=loop`) | Loop question answered by manager as `by: manager`. |
| `ask:debug.soak` | `bkit-debug.md § Loop Question` (`owner-pause` `reason=loop`) | Soak loop question answered by manager as `by: manager`. |
| `ask:ship.merge` | `bkit-ship.md § Merge Gate` (`owner-pause` `reason=merge`) | Merge-retry allowance question answered by manager as `by: manager` (for integration branch `dev` only; `main` stays Group 4). |
| `workflow:debug.foreign-path` *(Open Q1)* | `bkit-debug.md § Foreign path` (`owner-pause` `reason=foreign-path`) | Recommended Group 2: manager triages unexpected dirty path in managed run, escalating foreign owner edits. |
| `workflow:debug.ci-run` | `bkit-debug.md § Step 2 — Worktree Setup` (`**Q1 — CI run:**`, `owner-pause` `reason=decision`) | Post-status CI-run selection pause answered by manager as `by: manager` (separate from Step 1 pre-status waits). |
| `workflow:startup.pre-status` *(Open Q2)* | `bkit-{design,plan,build,debug,ship}.md § Step 1` (`PRE_STATUS_WAIT`: `exit 3`, `exit 8`, `exit 9`, and `bkit-debug.md` Step 1 `**Q1 — Branch:**`) | Recommended Group 2: manager supplies intended issue or branch reference for a worker it launched; recorded with `by: manager` once the status log starts (WS-14 handoff). |

#### Group 3 — Standing Permission (`manage-permission`, Owner's Own Words at Run Start)

<!-- prettier-ignore -->
| Point | Location | Grant Contract |
| --- | --- | --- |
| `rule:tracker-issue-creation` | `.agents/rules.md § Workflows & Process` | Manager may file sub-issues in an active managed run only within the owner's run-start `manage-permission` grant (`#260` D23), never adding `bkit:auto` unless explicitly granted. |

#### Group 4 — Owner Only, Always (No Rule Weakening, No Manager Delegation, No Standing Grant)

<!-- prettier-ignore -->
| Point | Location | Why Group 4 |
| --- | --- | --- |
| `rule:decision-order` (step 1) | `.agents/rules.md § Basic Principles` | Reserves major changes, scope changes, and departures from `decided.by: owner` rows to the owner (Grill Q1, Q2). |
| `rule:smallest-change` | `.agents/rules.md § Basic Principles` | What a smallest-change cut leaves out goes to the owner (Grill Q2). |
| `rule:scope-discipline` | `.agents/rules.md § Basic Principles` | Scope expansions or cuts belong to the owner (Grill Q2). |
| `rule:major-changes` | `.agents/rules.md § Basic Principles` | Architecture, technology choice, process, UI/UX, and repo-wide changes always need owner confirmation (Grill Q2). |
| `rule:ci-edits` | `.agents/rules.md § Code Changes` | Edits to `.github/workflows/*` require specific owner approval for the concrete change; standing grants cannot delegate (Owner 9 Dec 2026, Grill Q1). |
| `rule:plan-revisions` | `.agents/rules.md § Workflows & Process` | Human-directed changes to tasks, approach, success criteria, test matrix, or scope require the owner to review the revision (Grill Q2). |
| `rule:tracker-context-cut` | `.agents/rules.md § Workflows & Process` | Adding `###### bkit:ignore-earlier` drops earlier issue history and always requires owner confirmation (Grill Q1). |
| `rule:pushes` (`main`) | `.agents/rules.md § Git, CI & Merges` | Pushing to `main` (production default branch) always asks the owner (Grill Q1). |
| `rule:production-merge` | `.agents/rules.md § Git, CI & Merges` | Merging into `main` always requires a PR and explicit owner confirmation (Grill Q1). |
| `rule:check-secrets-first` | `.agents/rules.md § Testing & Debugging` | Supplying an absent secret, token, or env var requires the owner; no agent can invent or authorize credentials. |
| `rule:project-rules-confirm` | `.agents/rules.md § Project Rules` (below `<!-- bkit:end -->`) | Generic shipped fail-closed row: any consumer project rule requiring owner/human confirmation defaults to Group 4 (covers bkit's own `bkit migrations` in this repo; Grill Q1). |
| `workflow:ship.confirm-assumed` | `bkit-ship.md § Confirm Assumed Items` (`owner-pause` `reason=assumed`) | Confirming an assumed accept always belongs to the owner; in a managed run ship defers items to the owner's confirm list (Grill Q1, `#260` D34). |
| `workflow:build.test-exception` | `bkit-build.md § Decision Pause` (`UNPROVEN` / `exception-refused`) & prompt `TEST EXCEPTION` clauses | Writing a `**TEST EXCEPTION:**` field always requires explicit owner approval (Grill Q1). Note: `Accept (assumed)` at `UNPROVEN` writes no `TEST EXCEPTION` and defers confirmation to Ship. |
| `workflow:build.hard-blocker-accept` | `bkit-build.md § Decision Pause` (items with no recommended option, `HIGH`/`CRITICAL`/`Fixable: false`, verify gaps) | Manager cannot `Accept` hard blockers, verify gaps, or high/critical findings (`#260` D5); only `Fix now` is allowed as Group 2. Shipped table prose avoids any bare `Recommended: none` tail so `question-option-format.test.ts` stays green. |
| `workflow:post-summary.open-questions` | `bkit-design.md § Step 12.7–8`, `bkit-plan.md § Step 8.7–8` | Post-summary answers write `docs/decisions.jsonl` with `answered by owner:` (`decided.by: owner`); only the owner may supply owner-attributed answers. |
| `prompt:plan-confirmation-boxes` | `bkit-plan-generate.md`, `bkit-plan-update.md` | Human-confirmation checkboxes on plans may only be ticked by the owner. |
| `prompt:owner-decision-immutability` | `bkit-utility-update-decisions.md` | Departing from or rewriting a `docs/decisions.jsonl` row marked `decided.by: owner` (or legacy accepted-by-owner) always requires the owner (Grill Q1). |

**Repo-Only Group 4 Items (Recorded in `docs/decisions.jsonl`, Not Shipped in `.bkit/core/.bkit/workflows.md`):**

- `bkit migrations` (`.agents/rules.md § Project Rules`) — covered generically for consumers by `rule:project-rules-confirm`, and recorded explicitly as Group 4 for bkit's own repo in `docs/decisions.jsonl`.
- `pnpm bkit:text:ceiling update` (`scripts/gate/bkit-text-ceiling.mjs`, bkit-repo-only gate; exposes `check | lower | update` only — no `raise` subcommand exists; `lower` is agent-runnable) — kept out of shipped `.bkit/core/.bkit/workflows.md` so `shipped-docs-refs.test.ts` stays clean, and recorded explicitly as Group 4 in `docs/decisions.jsonl` (`#260` D12).

### 3. Ledger & Status Row Shapes (Live vs Planned Contracts)

- **`docs/decisions.jsonl` (new ADR row):** Recorded with key `1153-managed-run-ask-point-authority` (`schema: 3`), capturing the four groups, who answers in each, the active-run marker boundary (`<git-common>/bkit-outbox/manage/*/active` plus bound child-FID session), and bkit's repo-local Group 4 classifications (`bkit migrations` and `bkit:text:ceiling update`). Because `bkit ledgers append --ledger=decisions` inside `/bkit-build` stamps `decided.by: agent` (`docs/architecture.md:105`), the row is confirmed as `decided.by: owner` through the Design / Plan owner confirmation pass or an owner-confirmed utility / Ship confirmation so `prompt:owner-decision-immutability` protects it.
- **Live `#1193` `status.jsonl` contracts (unchanged here; `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/.bkit/jsonl.md`):**
  - `owner-answer`: validates optional `by` (`owner | manager`, default `owner`); does not yet validate `via`.
  - `DIRECTED_ROW_TYPES` (`directed-fix`, `directed-signoff`, `directed-change`): enforce `by` (`owner | manager`), `via` (`direct | manager`), and `words`.
  - `DecisionAnswerRow` (`decision-answer`): carries `by`, `assumed?`, `step?` (`1..6`), `goal?`, `fixTask?`, `reasonFile?` (no `via` or `words` fields today).
  - `manage-*` prefix: reserved by `bkit status row` for future `bkit manage`.
- **Planned `#260` WS-5 / WS-11 contracts (out of scope here; explicitly labelled as planned in `#260` reconciliation):**
  - `bkit decisions apply --by=manager` (WS-5) and any `via` / `words` validation added to `owner-answer` or `DecisionAnswerRow`.
  - `manage-permission` (`bkit manage record --permission`, WS-11): run-start standing grant storing the owner's exact words and limits for Group 3 actions (`#260` D23).

## Components / Flows

### 1. Canonical Inventory Section (`.bkit/core/.bkit/workflows.md`)

- Add `#### Managed-run ask-point authority` directly after `#### Ask points` in `.bkit/core/.bkit/workflows.md`.
- Open with a concise schema header defining the four groups (`1` Already covered, `2` Manager may answer, `3` Standing permission, `4` Owner only), the active-run boundary (`<git-common>/bkit-outbox/manage/*/active` AND a session dispatched for a child FID registered under that run), and a note that downstream pass-policy extensions append a rightmost seventh column keyed by `Point`.
- Render the full audited six-column table (`<!-- prettier-ignore -->`) covering all rules, `ASK_POINTS`, workflow stops, and prompt clauses with consumer-clean prose (zero `#NNNN` issue IDs, zero modern ledger keys, zero bkit-repo-only rules/scripts or non-starter `docs/*.md §` headings per `shipped-docs-refs.test.ts`, and no bare `Recommended: none` tails per `question-option-format.test.ts`; checked by `format:tables:check` and `bkit:lint:prose`).
- During Stage 1 (before owner sign-off), cross-check remaining `.agents/rules.md` stop/confirmation bullets (`Other parallel agents` at line 109 and `New worktree` `NEVER --force` at line 138) to confirm whether each belongs in Group 1/4 or the documented non-ask allowlist alongside `Commit only your files`.

### 2. Targeted Group 2 & Group 3 Rule & Prompt Clause Edits (`.bkit/core/.agents/rules.md` + `.bkit/instructions.md` + 2 Override Prompts)

Only Group 2 and Group 3 rules plus paired Group 2 prompt-body clauses change. Two tooling constraints govern Stage 2:

- **`universalWorkflowSentences` guard (`.bkit/core/engine/tools/instructions-sources.ts:135-147`, `instructions.test.ts:2178-2212,2272-2280`):** Universal Rule additions (`Tracker issue creation`, `Fix code not gates`, and `Commit only your files` if Q1=A) must key on `in an active managed run` (naming `<git-common>/bkit-outbox/manage/*/active` on non-prompt-carried rules) and must never match ``/inside (a )?`\/bkit-\*` workflow|Exception: `\/bkit-\*` workflow/i``.
- **`instructions:sync` vs `bkit upgrade` ordering (`instructions.ts:235,987,1825-1852`):** `pnpm instructions:sync` automatically archives edited `.bkit/core/.agents/rules.md` bullets into `retired` (`syncRules`) and updates carrying prompts (`syncCarry`) with no manual `retired` editing needed for `## Rules`. Both shared clauses (`### gate-opt-out-forbidden` and slotted `### decision-record-owner-words` at `.bkit/instructions.md:4299-4310`, `{{scope}}`) MUST be edited in `.bkit/instructions.md` `## Clauses` — updating `text` and moving the prior text into `retired` per `.bkit/instructions.md:71`, because `syncClauses` (`instructions.ts:987`) skips `nearCopies` on slotted clauses — before running `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (dry-run) and `pnpm instructions:sync`. Because `instructions.ts` validates both `.bkit/core/.agents/rules.md` and `.agents/rules.md`, run `pnpm tsx .bkit/core/engine/cli.ts upgrade` before final `instructions.ts` / `rules-sync.test.ts` verification.
- **Concrete bound-run signal:** Work is "bound to that active managed run" when the session was dispatched for a child FID registered under `<git-common>/bkit-outbox/manage/{PARENT_FID}/active` (carrying that managed run's brief / parent FID), never merely because the checkout shares `<git-common>`.

Exact edits:

- **`Tracker issue creation` (Group 3, 0 carried prompts):**
  - Base rule kept intact; add managed-run clause: in an active managed run (`<git-common>/bkit-outbox/manage/*/active`), the manager may create sub-issues within the recorded limits of a run-start `manage-permission` grant (planned in `#260` WS-11) holding the owner's own words.
- **`Decide or ask` (Group 2, 0 carried prompts):**
  - Keep base rule and owner reservations intact; add managed-run clause: in an active managed run (`<git-common>/bkit-outbox/manage/*/active`) for a session bound to that run (registered child FID), the manager answers Group 2 points by `Decision order`, recording `by: manager` (naming the deciding step and any deciding goal) as an assumption — never as the owner — and `via: manager` on directed status rows when relaying the owner's words; Group 4 rules and owner-reserved choices stay owner-only.
- **`Auto-apply` (Group 2, 0 carried prompts):**
  - Keep base rule intact; add managed-run clause: in an active managed run (`<git-common>/bkit-outbox/manage/*/active`) for a session bound to that run, Group 2 stops route to the manager (recorded as `by: manager` assumptions), while Group 4 stops escalate to the owner.
- **`Fix code not gates` (Group 2, 6 carried prompts — strictly word-neutral with compliant spaced `/`):**
  - Replace the final sentence in place so `the manager` is bound to an active managed run while keeping compliant spaced `per-file / per-rule` (`.bkit/authoring.md` § Notation) and `0` net words across all 6 carried prompts:
    - _Before (31 words):_ `A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.`
    - _After (31 words, `0` delta under `bkit-text-ceiling.mjs` `countWords`):_ `Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager; every other route is refused.`
    - _(Note: `bkit:text:ceiling check` fails both above and below ceiling; if any final wording reduces net words below ceiling, run agent-runnable `pnpm bkit:text:ceiling lower`.)_
- **`### gate-opt-out-forbidden` (Group 2 shared prompt clause in `.bkit/instructions.md:9185-9193`, 3 build prompts — `bkit-build-plan-tasks.md:100`, `bkit-build-plan-tests.md:90`, `bkit-build-plan-gaps-remediate.md:103`):**
  - Update ``lists a `Fix now` by `owner` `` → ``lists a `Fix now` by `owner|manager` `` (`0` net words, compliant closed-set union under `.bkit/authoring.md` § Notation; synced via `pnpm instructions:sync`, which also refreshes `.bkit/instructions.md:11603`). Because `by: manager` rows are written only in an active managed run (while `Fix code not gates` binds `the manager` to an active managed run), standalone runs stay unchanged and managed-run workers no longer enter an unrecoverable `BLOCKED` loop on manager-approved gate opt-outs.
- **`### decision-record-owner-words` (Group 2 slotted `{{scope}}` shared clause in `.bkit/instructions.md:4299-4310`, carried into `bkit-build-plan-gaps-remediate.md:100` and `bkit-debug-failure-diagnose.md:79`):**
  - Update `text` from ``its `by` = `owner` answers`` → ``its `by` = `owner|manager` answers`` and move the prior text into `retired` per `.bkit/instructions.md:71` (`0` net words; keeps `Owner:` lines unchanged; `by: manager` is written only in an active managed run) before running `pnpm instructions:sync`, because `syncClauses` (`instructions.ts:987`) skips `nearCopies` on slotted clauses. This ensures manager remediation and diagnosis directions are applied rather than silently ignored.
- **`Commit only your files` (0 carried prompts — contingent on Open Q1):**
  - If Q1 settles on A (Group 2), add a concise managed-run sentence (citing `<git-common>/bkit-outbox/manage/*/active`, avoiding `universalWorkflowSentences` triggers) allowing the manager to triage parallel-worker overlaps while escalating foreign owner edits. If Q1 settles on B (Group 4), leave unchanged.

### 3. Automated Parity Audit Test (`.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` + `docs/testing.md`)

Reuses `catalogSection`, `parseRuleEntries`, and `ruleBullets` (`.bkit/core/engine/tools/instructions-sources.ts`), `ASK_POINTS` (`.bkit/core/engine/shared/settings.ts`), `PRE_STATUS_WAIT` (currently unexported `const PRE_STATUS_WAIT` in `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts:27` — export it or share a constant in WS-3 rather than importing it as-is), and a doc-table row helper following `tableRowsUnder` (`.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts:267-284`, preserving literal `—` and escaped `\|` and reporting exact heading/line diagnostics on malformed rows), following `owner-wait-rows.test.ts` and `models-table-parity.test.ts`. Register the audit in `docs/testing.md` alongside `owner-wait-rows.test.ts` (`Keep current`).

1. **Core-to-mirror parity & shipped cleanliness:** Slices `#### Managed-run ask-point authority` in both `.bkit/core/.bkit/workflows.md` and `.bkit/workflows.md` via `catalogSection`, parses rows with exact heading/line diagnostics, and asserts identical rows, unique `Point` keys, valid `Group` values (`1`–`4`), and zero leaked internal identifiers (banning `#NNNN`, modern decision-ledger keys, and bkit-repo-only rule/script names such as `bkit migrations` and `bkit:text:ceiling` that `shipped-docs-refs.test.ts` does not catch).
2. **`ASK_POINTS` exhaustiveness:** Asserts every entry in `ASK_POINTS` has a matching `ask:<point>` row in the table.
3. **Workflow wait exhaustiveness:** Scans `.bkit/core/workflows/*.md` for every `owner-pause` `--field=reason=<r>`, the prose `reason=draft` marker at `bkit-design.md:307`, every `PRE_STATUS_WAIT` literal (`"end turn → wait for the answer; no status file yet"`), post-summary open-question rounds, `UNPROVEN` / `TEST EXCEPTION`, and `Confirm Assumed Items` stops, asserting each maps to a classified row (with `workflow:debug.ci-run` mapped to `bkit-debug.md § Step 2 — Worktree Setup` separately from Step 1 `PRE_STATUS_WAIT`, and without retired `CHANGED_TESTS` or nonexistent build `foreign-path`).
4. **Rule & prompt coverage with drift-resistant allowlist:**
   - **Rules:** Parses `.bkit/core/.agents/rules.md` via `parseRuleEntries` / `ruleBullets`, tuned to ask/confirmation phrasing (avoiding broad descriptive false positives on `owner`, `human`, or `STOP`), asserting every ask-bearing rule has a `rule:<id>` row (verified against `.bkit/instructions.md` `## Rules`) or sits in a documented non-ask allowlist where each entry is bound to a phrase/content guard so a future edit adding an ask point to an allowlisted rule fails CI immediately.
   - **Prompts:** Scans `.bkit/core/prompts/*.md` for owner/manager gating clauses (`by = owner`, `by owner`, `TEST EXCEPTION`, human-confirmation boxes, `decided.by: owner`), failing if a Group 2 prompt contradicts manager authority or if a Group 4 prompt relaxes owner-only guards.
5. **Mechanism-anchored positive Group 2/3 & broadened negative Group 4 assertions (`docs/testing.md:352-365`):**
   - **Positive:** Asserts the exact `bkit-outbox/manage/*/active` marker path on non-prompt-carried Group 2/3 rule bullets (`Decide or ask`, `Auto-apply`, `Tracker issue creation`, and `Commit only your files` if Q1=A), `in an active managed run` on word-budgeted `Fix code not gates`, and `owner|manager` on paired Group 2 prompt clauses — avoiding fragile full-sentence matches.
   - **Negative (red-proofed with a synthetic fixture):** Asserts NO Group 4 rule bullet or Group 4 prompt clause delegates to `manager`, `orchestrator`, `standing permission`, `run-start grant`, `managed run`, or `manage-permission`.
6. **Structured CI failure payloads:** Every assertion emits the exact offending file, `Point` key, violated invariant/group, and recovery action (`update .bkit/core/.bkit/workflows.md` + `bkit upgrade`, or escalate Group 2/3 rule changes to the owner) so contributors merging `#1155`, `#1188`, or future ask points can act directly from CI output.

### 4. `#260` Design Reconciliation & ADR

- Update `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` across all fourteen affected sections (`## Data Model` lines 191 and 194, `### Flow: a worker asks` line 328, `§ Ask points by workflow`, `D5`, `D23`, `D34`, `D47`, `WS-5`, `### WS-10` line 861, `### WS-13` line 922, `WS-14`, `§ Run lifecycle`, `§ Risks`, and `§ Observability`) to:
  - Reference the canonical four-group table in `.bkit/workflows.md`.
  - Replace all stale `manage-answer` / `manage-assumption` and inline decision-file prose references with live `#1193` fields (`owner-answer.by`, `DIRECTED_ROW_TYPES` `by` / `via` / `words`, `DecisionAnswerRow` `step` / `goal`) and explicitly labelled planned WS-5 / WS-11 additions (`decisions apply --by=manager`, `manage-permission`, `#1180` `Decision order` step + deciding goal).
  - Reflect Q1/Q2 Group 4 boundaries explicitly (`CI edits`, `Major changes`, scope cuts, `bkit migrations`, `bkit:text:ceiling update`, `Tracker context cut`, `main` push/merge, `Confirm Assumed Items`, `TEST EXCEPTION`, `decided.by: owner` departures).
  - Record the explicit WS-14 handoff for Open Q2 option A: writing retrospective `by: manager` attribution after `workflows start` and handling an abort/crash between writing `{SESSION_DIR}/owner-answer.md` and starting `status.jsonl` so an orphaned file is never mistaken for an owner reply.
  - Record the explicit § Observability / WS-5 / WS-14 runtime reader handoff: updating `ledgers/status.ts:616-624` (`via` validation on `owner-answer`), `summary.ts:383-454` (`by` / `via` display in `## Decisions Taken Without You`), and `bkit-harvest.mjs:1477-1495` + `commands/workflow/status.ts:1241` (separating manager-answered Group 2 stops from owner waits and `human-confirm` friction) plus `docs/observability.md` when manager answers go live.
- Record the four-group ADR row (`1153-managed-run-ask-point-authority`, including repo-local Group 4 classifications for `bkit migrations` and `bkit:text:ceiling update`) in `docs/decisions.jsonl` via an owner-confirmed path so it lands with `decided.by: owner` (rather than staying `decided.by: agent` from `/bkit-build`) and is protected by `prompt:owner-decision-immutability`.

### 5. Two-Stage Delivery Flow

Because `/bkit-build` executes task groups continuously with no built-in mid-build owner sign-off pause, Stage 1 owner sign-off on the complete audited inventory table is enforced either at the Design / Plan owner gate before `/bkit-build` starts, or by splitting Stage 1 (inventory table) and Stage 2 (rule/clause edits) into separate runs:

```mermaid
flowchart TD
    S1["Stage 1: Audit & finalize inventory table<br/>(including Other parallel agents & New worktree check)"]
    G1{"Owner signs off on<br/>inventory table & Open Q1–Q2<br/>(Design/Plan gate or Stage 1 PR)"}
    S2["Stage 2: Edit .bkit/core/.bkit/workflows.md,<br/>Group 2/3 rules in rules.md, gate-opt-out-forbidden<br/>in instructions.md & 2 override prompts"]
    SYNC["Dry-run instructions.ts → pnpm instructions:sync<br/>→ bkit upgrade (re-render all 5 host mirrors)"]
    RECON["Reconcile #260 design + owner-confirmed ADR<br/>+ add ask-point-authority.test.ts + docs/testing.md"]
    VERIFY["Verify instructions.ts, rules-sync, shipped-docs-refs,<br/>question-option-format, format:tables:check,<br/>bkit:lint:prose & bkit:text:ceiling check"]

    S1 --> G1
    G1 -->|"Approved"| S2
    S2 --> SYNC --> RECON --> VERIFY
```

### 6. Runtime Authority Resolution Flow

1. Agent hits an ask point or rule requiring confirmation.
2. Check managed-run context: is `<git-common>/bkit-outbox/manage/*/active` present **and** is this session bound to that active managed run (dispatched for a child FID registered under `<git-common>/bkit-outbox/manage/{PARENT_FID}/active`, not merely sharing `<git-common>`)?
   - **No (standalone `/bkit-*` or ad hoc chat):** All Group 2 and Group 3 exceptions are inert; apply the base rule unchanged.
   - **Yes (bound managed run):** Look up the point's group:
     - **Group 1:** Existing `/bkit-*` workflow exception applies.
     - **Group 2:** Manager ranks options by `Decision order` and records its answer as `by: manager` (`decision-answer` or `owner-answer`, naming `step` and any `goal`), never as `owner`.
     - **Group 3:** Manager verifies the run-start `manage-permission` row (planned in WS-11, holding the owner's own words) and acts only within its recorded bounds.
     - **Group 4:** Manager presents the diff/proposal, reason, and recommendation to the owner and waits; when relaying the owner's reply, records `by: owner` with `via: manager` (on directed status rows per `#1193`, and on answer rows once WS-5 adds `via`).

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Keep the canonical ask-point inventory as a stably keyed six-column Markdown table inside `.bkit/core/.bkit/workflows.md`, verified by a new Vitest parity audit test (`ask-point-authority.test.ts`) registered in `docs/testing.md`. | Typed TypeScript policy registry generating the Markdown table (Approach B); hand-maintained prose table with no audit test (Approach C). | **Decision order Step 1, Step 2 (`489-no-code-without-a-production-caller`), Step 5, and Step 6 (`Checks over instructions`, `One home per fact`, `Fewer tokens`).** Honours settled Grill Q3=C and leaves room for `#1164` to append the seventh `One-time pass` column. Approach B introduces dead runtime production code before WS-5, WS-7, or `#1164` exist (and `.bkit/core/hooks/*.js` cannot import TS modules). Approach C allows silent drift like the `#1151` slip. |
| Parse the canonical table in `ask-point-authority.test.ts` with `catalogSection` (`.bkit/core/engine/tools/instructions-sources.ts`) plus a doc-table row helper following `tableRowsUnder` (`shipped-docs-refs.test.ts`) instead of `parseMarkdownTable` (`shared/text.ts`). | Reuse `parseMarkdownTable` (`shared/text.ts`); add `remark` + `remark-gfm` to `package.json`. | **Decision order Step 1 & Step 3 (`shared/text.ts:147-171`).** `parseMarkdownTable` is a strict CLI round-trip parser that cannot slice sections, drops bare `—` cells as `undefined` (breaking Group 1 rows), fails with opaque `null` on unknown `\x` escapes, and splits unescaped ` \| ` inside code spans. `catalogSection` + a `tableRowsUnder`-style helper preserves literal `—` and escaped `\|` with zero new dependencies. |
| Put managed-run exception wording ONLY on Group 2 and Group 3 rules in `.bkit/core/.agents/rules.md` (via `.bkit/instructions.md`) plus paired Group 2 prompt-body clauses (`### gate-opt-out-forbidden` and the two `decisions answers` override lines, `0` net words), leaving `.bkit/core/workflows/*.md`, Group 1 rules, and Group 4 rules untouched. | Leave prompt-body `by = owner` clauses unchanged; restate managed-run exceptions inline across all 6 workflow files (Approach C); reword Group 1/4 rules for symmetry. | **Decision order Step 1, Step 2 (`rules-are-the-base-guard-hooks-add-to-them-never-replace-them`, `1180-word-neutral-instruction-budget`), Step 3 (`.bkit/instructions.md:67,9185-9193`), Step 5, and Step 6 (`Fewer tokens`).** Leaving `gate-opt-out-forbidden` and `decisions answers` overrides hardcoded to `by: owner` creates an unrecoverable `BLOCKED` loop whenever the manager approves a Group 2 opt-out (`FM-4`). Updating them word-neutrally (`owner\|manager`, `0` net words) closes the `#1151` contradiction while leaving workflows untouched (`0` workflow word growth, no unbuilt WS-5/WS-14 command citations). |
| Tighten `Fix code not gates` (6 carried prompts) strictly word-neutrally (`31 → 31` words) with compliant spaced `per-file / per-rule` notation to bind `the manager` to an active managed run, and keep Group 2/3 additions off high-fan-out carried rules (`decision-order`, `recommend-do-not-decide`, `scope-discipline`, `major-changes`). | Collapse `per-file / per-rule` to `per-file/per-rule` (violates `.bkit/authoring.md:210`); raise `scripts/gate/bkit-text-ceiling.json` for `prompts/`; leave `or the manager` untied to an active managed run. | **Decision order Step 1 (`.bkit/authoring.md:210`), Step 2 (`1180-word-neutral-instruction-budget`), and Step 6 (`Fewer tokens`).** Preserves spaced `/` notation and binds `the manager` cleanly with zero prompt-ceiling impact and no owner-only ceiling `update` (note: any net reduction runs agent-runnable `pnpm bkit:text:ceiling lower`). |
| Keep `.bkit/core/.bkit/workflows.md` consumer-clean (no `#NNNN` issue refs, ledger keys, bkit-repo-only rules/scripts, non-starter `docs/*.md §` headings, or bare `Recommended: none` tails) using one generic Group 4 default row (`rule:project-rules-confirm`) for consumer `Project Rules`, while classifying bkit's own `bkit migrations` and `bkit:text:ceiling update` explicitly as Group 4 in `docs/decisions.jsonl`. | List `bkit migrations`, `bkit:text:ceiling update` (`docs/security.md § Word ceiling update`), or `#1153`/`#1164`/`#260` directly inside shipped `.bkit/core/.bkit/workflows.md`; omit `Project Rules` from the table. | **Decision order Step 1 & Step 3 (`shipped-docs-refs.test.ts:657-715`, `question-option-format.test.ts:35-37,80,393-395`, `.bkit/core/.bkit/workflows.md` Rules header).** Fails closed on every consumer's own `Project Rules`, passes all shipped-doc CI gates, drops the nonexistent `bkit:text:ceiling raise` subcommand, and explicitly classifies bkit's repo-only Group 4 items in `docs/decisions.jsonl`. |
| Reconcile `#260` design doc across all fourteen affected sections (`## Data Model` lines 191/194, `### Flow: a worker asks` line 328, `§ Ask points by workflow`, `D5`, `D23`, `D34`, `D47`, `WS-5`, `### WS-10` line 861, `### WS-13` line 922, `WS-14`, `§ Run lifecycle`, `§ Risks`, `§ Observability`) distinguishing live `#1193` fields from planned WS-5/WS-11 additions and recording Q2/observability handoffs in the same change. | Update only `§ Ask points by workflow`, `D5`, `D23`, `D34`, `WS-14`; treat unbuilt `DecisionAnswerRow.via`/`words` and `manage-permission` as already shipped. | **Decision order Step 1 (`Verify symbols first`), Step 2 (`1193-directed-status-rows`), & Step 3 (`#1153` Success Criterion 4).** Eliminates stale `manage-answer`/`manage-assumption` prose across `#260` and avoids misleading WS-5/WS-14 implementers about which fields exist in `ledgers/status.ts` today. |
| Require both `<git-common>/bkit-outbox/manage/*/active` AND a session bound to that active managed run (dispatched for a child FID registered under that `<git-common>/bkit-outbox/manage/{PARENT_FID}/active` run) in Group 2/3 exception wording. | Key exceptions solely on the presence of any `active` file in the clone; leave "bound" undefined. | **Decision order Step 1 & Step 2 (`1143-guard-context-from-workflow-lock-and-manage-marker`).** `guardManaged()` checks `active` clone-wide, so defining a checkable child-FID binding prevents an abandoned `active` file or concurrent ad hoc chat in the same checkout from activating managed-run exceptions while preventing bound workers from stalling. |
| Leave `Pushes` unchanged (Group 4 for `main` push; Group 1 for workflow-mandated pushes via `Workflow pushes`). | Name the manager explicitly inside the `Pushes` rule. | **Decision order Step 1 (Grill Q1) & Step 3 (`#1143` already narrowed `Pushes` to `main` pushes only).** `#1074` D10's batch push to `dev` is a `/bkit-manage` workflow step already covered by `Workflow pushes`, while `main` push remains strictly Group 4. |
| Refined `Draft Acceptance Scenario`: added explicit two-stage owner sign-off gate (with Design/Plan gate or split-run sequencing), paired Group 2 prompt-clause alignment (`gate-opt-out-forbidden`, `decisions answers` overrides), non-`ASK_POINTS` hidden ask points, child-FID `active` marker scoping, and consumer `Project Rules` / repo-only Group 4 handling to `Key Edge Cases`, and added the parity-audit CI failure line to `Process Sketch`. | Keep the `Draft Acceptance Scenario` verbatim without risk-premortem and design-review refinements. | **Decision order Step 3 (`#1153` issue criterion 1 requires owner sign-off before wording edits) & Step 6 (`Checks over instructions`).** Closes gaps surfaced by the risk premortem (`ideate-3`), codebase audit, and buildability/operability design reviews. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| **Approach A — Contract-Tested Canonical Markdown Inventory + Rule-Only Managed-Run Exceptions** (with risk-premortem mitigations: consumer-clean `rule:project-rules-confirm` fail-closed row, negative Group 4 parity assertion, non-`ASK_POINTS` wait scan, clone-wide `active` scoping, and two-stage owner sign-off gate) | `KEPT` (`MERGED` risk mitigations) | Best end-state balance (`Decision order` Step 5 & Step 6: `Checks over instructions`, `One home per fact`, `Fewer tokens`). Zero dead runtime code (`489-no-code-without-a-production-caller`), zero `workflows/` word growth, word-neutral `prompts/` edit, stable row keys ready for `#1164`, and CI-enforced drift prevention. |
| **Approach B — Typed Engine Policy Registry Generating the Canonical Markdown Table** (`.bkit/core/engine/shared/ask-policy.ts` + table generator in `instructions.ts`) | `REJECTED` | Violates `489-no-code-without-a-production-caller` and `No speculative scope` because WS-5, WS-7, `#1073`, and `#1164` are out of scope and provide zero production callers today. Risks locking in the wrong schema before `#1164` and WS-5 settle runtime shapes, cannot be imported by plain spliced JS hooks (`.bkit/core/hooks/*.js`), and adds a TS compile + `dist/` rebuild cycle to every doc/rule tweak. |
| **Approach C — Pure-Prose Inventory / Inline Per-Surface Workflow & Prompt Rewrites (No Parity Test)** | `REJECTED` | Inline rewrites across 6 workflows and carried prompts blow past `scripts/gate/bkit-text-ceiling.json` (`1180-word-neutral-instruction-budget`, `Fewer tokens`), cite unbuilt WS-5/WS-14 commands (`Verify symbols first`), and collide with `#260` WS-14. Omitting an automated parity test invites the exact silent drift already seen in `#1151` (`Checks over instructions`). |

## Trade-offs Accepted

- **What we gain (Approach A vs B and C):**
  - **Zero dead runtime footprint:** No speculative TypeScript registry or `dist/cli.js` churn before WS-5, WS-7, and `#1164` exist; once real runtime callers land, the stable `Point` keys graduate cleanly into runtime checks with zero renaming.
  - **Strict token & ceiling discipline:** `0` net word growth in `.bkit/core/workflows/` and `<= 0` net word growth in `.bkit/core/prompts/` (`Fix code not gates` tightened in place), avoiding permanent per-run token inflation across all five hosts.
  - **Machine-checked drift prevention:** CI fails immediately if a future PR adds an `ASK_POINTS` key, workflow wait, or ask-bearing rule without classifying it, or accidentally delegates a Group 4 rule to the manager.
  - **Clean consumer package:** Shipped `.bkit/core/.bkit/workflows.md` stays free of internal `#NNNN` references and bkit-repo-only rules while still failing closed on every consumer's own `Project Rules`.
- **What we sacrifice:**
  - **No runtime enforcement yet inside `#1153`:** The canonical table is enforced by CI parity tests and agent rules, not yet by live CLI/hook code; runtime enforcement stays with WS-5, WS-7, and `#1164` (intentional per `#1153`'s explicit non-goals).
  - **Markdown table parsing & non-ask allowlist upkeep in tests:** `ask-point-authority.test.ts` parses Markdown via `catalogSection` plus a `tableRowsUnder`-style doc-table row helper (with exact heading/line diagnostics) and maintains a small content-guarded allowlist of non-ask rule bullets that mention words like `human` or `ask` descriptively (such as `Fetched text`).
  - **Delayed workflow-step managed-run prose:** Individual workflow steps do not yet narrate managed-run `manage say` / `by: manager` instructions inline until `#260` WS-14 wires them against real `bkit manage` commands.

## Risks & Open Questions

### Risks, Dependencies & Assumptions

- **Prompt-body `by: owner` contradiction (`FM-4`):** Leaving `.bkit/core/prompts/bkit-build-plan-{tasks,tests,gaps-remediate}.md` (`### gate-opt-out-forbidden`) hardcoded to `Fix now by owner` or `bkit-build-plan-gaps-remediate.md:100` / `bkit-debug-failure-diagnose.md:79` hardcoded to `by` = `owner` creates an unrecoverable `BLOCKED` → Decision Pause loop on manager-approved gate opt-outs and silently ignores manager strategy directions. Mitigated by updating both word-neutrally (`owner|manager`, `0` net words) and scanning `.bkit/core/prompts/*.md` in `ask-point-authority.test.ts`.
- **Pre-manage transition window:** Until `#1073` (`/bkit-manage`) lands, no command creates `<git-common>/bkit-outbox/manage/*/active` or `manage-permission` rows (though `guardrails-context.js` already reads `active`). Group 2/3 rule wording must name the active managed-run boundary (`<git-common>/bkit-outbox/manage/*/active` and bound child-FID session) and explicitly exclude standalone `/bkit-*` runs and ad hoc chats so no agent misreads "active" as any running workflow.
- **Clone-wide `active` marker blast radius & pre-WS-7 operational snag:** Because `guardManaged()` (`1143-guard-context-from-workflow-lock-and-manage-marker`) treats any `active` file under `<git-common>/bkit-outbox/manage/*/` as clone-wide, a stale `active` marker left by a crashed managed run could linger during an unrelated chat until `bkit manage end` removes it. Worse, pre-WS-7 `guardrails-tiers.js:1346-1353` already hard-denies `bkit decisions apply --by=owner` clone-wide whenever any `active` file exists without printing `[bkit-guardrails]`, the offending path, or a recovery command. Binding Group 2/3 rules to a registered child-FID session mitigates accidental rule activation in unrelated chats; operators hitting an unexpected `--by=owner` refusal before WS-7 ships should inspect and clear any stale `<git-common>/bkit-outbox/manage/*/active` marker once no live manager is running (`#260` D26/D39 and WS-7 own cleanup and diagnostics).
- **Pre-status crash & downstream observability handoff (Open Q2 / `#260`):** Under Open Q2 option A, `{SESSION_DIR}/owner-answer.md` is written before `status.jsonl` exists; if a worker aborts before `workflows start` or WS-14 omits retrospective `by: manager` recording, an orphaned file could be mistaken for an owner reply. In addition, existing runtime readers (`ledgers/status.ts:616-624` missing `via` validation on `owner-answer`, `summary.ts:383-454` omitting `by`/`via` in `## Decisions Taken Without You`, and `bkit-harvest.mjs:1477-1495` + `commands/workflow/status.ts:1241` counting manager-answered pauses as owner waits and `human-confirm` friction) must be updated by `#260` WS-5 / WS-14 / `#1073` before live managed-run metrics are accurate. Both handoffs are recorded in `#260` reconciliation.
- **In-flight sibling features (`#1155` protected-diff approval, `#1188` escalate cap):** Decisions `1155-approve-planned-ci-change-up-front` and `1188-owner-confirmed-escalate-shape-defaults-budget` add ask points (up-front owner approval for configured protected files, and owner-only `<workflow>.escalate` cap grants) not yet on `dev`. Both are expected Group 4 (Owner only) points; when they merge, `ask-point-authority.test.ts` will flag them with structured CI guidance until their rows are added to `.bkit/core/.bkit/workflows.md`.
- **Ordering dependency with `#1073` and `#1164`:** Per the v6.4 scheduling decision in the issue, `#1153` lands first so `#1164` appends its seventh `One-time pass` column directly to the reviewed table and `#1073` / WS-5 / WS-14 build on settled Group 1–4 boundaries instead of guessing.
- **Two-stage sign-off enforcement & ADR `decided.by: owner` integrity:** Because `/bkit-build` runs task groups continuously without a mid-build owner sign-off pause, the plan for `#1153` must either settle and sign off the complete audited inventory table at the Design / Plan owner gate before `/bkit-build` starts, or split Stage 1 (inventory table) and Stage 2 (rule/clause edits) across separate runs. Likewise, because `bkit ledgers append --ledger=decisions` inside `/bkit-build` stamps `decided.by: agent` (`docs/architecture.md:105`), the `1153-managed-run-ask-point-authority` ADR must be confirmed as `decided.by: owner` (via the Design / Plan post-summary owner path or an owner-confirmed utility / Ship confirmation) so `prompt:owner-decision-immutability` protects the four-group taxonomy.
- **Host parity verification:** After `pnpm instructions:sync` and `bkit upgrade` re-render `.claude/`, `.cursor/`, `.codex/`, `.opencode/`, and `.agents/`, all five host mirrors, `instructions.ts` / `rules-sync.test.ts`, `shipped-docs-refs.test.ts`, `question-option-format.test.ts`, `format:tables:check`, `bkit:lint:prose`, and `bkit:text:ceiling check` must pass before completion.

### Open Questions

- **Q1 — Unexpected or overlapping file edits during a managed run:** When a worker stops because a file it touched already carries another edit or an unexpected dirty file sits in the checkout, may the manager resolve it in a managed run, or must the owner always step in? (Covers `Commit only your files` in `.agents/rules.md` and `foreign-path` stops in `.bkit/core/workflows/bkit-debug.md`.)
  - A) Manager may triage (Group 2) — lets the manager coordinate parallel-worker overlaps without waking the owner, while still escalating to the owner whenever the unexpected edit belongs to a human session outside the managed run; requires adding a short managed-run clause to `Commit only your files`.
  - B) Owner only, always (Group 4) — guarantees no automated session decides around unexpected files, at the cost of pausing a multi-issue run whenever a dirty-file check triggers.
  - **Recommended:** `A` — `Decision order` step 6 (`Runs finish unattended`): the manager owns parallel-worker coordination inside the run and can distinguish its own workers' edits from foreign human work.
  - **Default if unanswered:** `A`.

- **Q2 — Startup questions before a run log exists:** When a worker hits a startup ambiguity before its run log is created — such as picking which issue or branch to work on — may the manager answer it in a managed run, or must the owner answer it? (Covers Step 1 `PRE_STATUS_WAIT` stops — `exit 3`, `exit 8`, `exit 9`, and debug branch selection writing `{SESSION_DIR}/owner-answer.md` — in `.bkit/core/workflows/bkit-{design,plan,build,debug,ship}.md`; Step 2 debug CI-run selection is post-status and handled separately under `workflow:debug.ci-run`.)
  - A) Manager may answer (Group 2), recording its choice once the run log starts — lets the manager resolve startup ambiguities for workers it launched without waking the owner; requires `#260` WS-14 to record retrospective `by: manager` attribution after startup and guard against orphaned `{SESSION_DIR}/owner-answer.md` files on early crash.
  - B) Owner only, always (Group 4) — avoids any pre-status attribution gap altogether, at the cost of waking the owner for routine startup ambiguities the manager already knows how to answer.
  - **Recommended:** `A` — `Decision order` step 6 (`Runs finish unattended`): the manager dispatched the worker and already holds the intended issue and branch context.
  - **Default if unanswered:** `A`.

## Suggested Workstreams

### WS-1: Canonical Ask-Point Inventory & Owner Sign-Off Baseline

#### Scope

- Complete the Stage 1 audit cross-check on the remaining `.agents/rules.md` stop/confirmation bullets (`Other parallel agents` and `New worktree` `NEVER --force`) to confirm whether each belongs in Group 1/4 or the documented non-ask allowlist alongside `Commit only your files`.
- Settle Open Q1 (`Commit only your files` and `workflow:debug.foreign-path`: Group 2 vs Group 4) and Open Q2 (`workflow:startup.pre-status` / Step 1 `PRE_STATUS_WAIT`: Group 2 vs Group 4) and obtain owner sign-off on the complete audited four-group inventory table at the Design/Plan gate before any Stage 2 edits to `.bkit/core/.agents/rules.md` or `.bkit/instructions.md` begin.
- Add `#### Managed-run ask-point authority` directly after `#### Ask points` in `.bkit/core/.bkit/workflows.md`, including:
  - A concise schema header defining the four groups (`1` Already covered, `2` Manager may answer, `3` Standing permission, `4` Owner only), the runtime authority resolution flow and strict active-run boundary (`<git-common>/bkit-outbox/manage/*/active` AND a session dispatched for a child FID registered under that `<git-common>/bkit-outbox/manage/{PARENT_FID}/active` run), and a note that downstream pass-policy work (`#1164`) appends a rightmost seventh `One-time pass` column (`pass | manual | hard-deny`) keyed by `Point`.
  - The complete six-column `<!-- prettier-ignore -->` table (`Point`, `Location`, `Current Wording / Trigger`, `Group`, `Managed-Run Attribution`, `Why`) classifying all Group 1 rules (including `Workflow pushes` and `Integration merge`), Group 2 rules/prompts/8 `ASK_POINTS`/workflow waits (`debug.ci-run`, contingent `debug.foreign-path` and `startup.pre-status`), Group 3 (`rule:tracker-issue-creation`), and Group 4 rules/workflow stops/prompt clauses (including `rule:pushes` for `main`, `rule:decision-order` step 1, `workflow:ship.confirm-assumed`, `workflow:build.test-exception`, `workflow:build.hard-blocker-accept`, `workflow:post-summary.open-questions`, `prompt:plan-confirmation-boxes`, `prompt:owner-decision-immutability`, and the generic consumer fail-closed row `rule:project-rules-confirm`).
  - Attribution values aligned with live `#1193` `status.jsonl` fields (`owner-answer.by`, `DIRECTED_ROW_TYPES` `by` / `via` / `words`, `DecisionAnswerRow` `step` / `goal`) while explicitly marking planned `#260` WS-5 / WS-11 additions (`manage-permission`, `decisions apply --by=manager`).
  - Consumer-clean prose free of internal `#NNNN` issue references, modern ledger keys, bkit-repo-only rules or scripts (`bkit migrations`, `bkit:text:ceiling update`), non-starter `docs/*.md §` headings, and bare `Recommended: none` tails.

#### Requires

[]

#### Rationale

Establishes the Stage 1 chronological gate and single canonical source of truth (`One home per fact`) in `.bkit/core/.bkit/workflows.md`. Owner sign-off on the full inventory and Open Q1–Q2 must precede all rule and prompt edits, and every downstream workstream (`WS-2`, `WS-3`, `WS-4`, plus `#1164` and `#1073`) depends on these stable `Point` keys and Group 1–4 classifications.

### WS-2: Group 2 & Group 3 Rule/Prompt Wording Updates & Host Mirror Sync

#### Scope

- Edit only Group 2 and Group 3 rules in `.bkit/core/.agents/rules.md`, leaving Group 1 rules, Group 4 rules (`Pushes`, `Decision order` step 1, `CI edits`, `Production merge`, `Tracker context cut`, `Major changes`, `Smallest change`, `Scope discipline`, `Plan revisions`, `Check secrets first`), and all `.bkit/core/workflows/*.md` files untouched (`0` workflow word growth; no weakening of base safety rules for host hooks):
  - `Tracker issue creation` (Group 3, 0 carried prompts): add active managed-run clause citing `<git-common>/bkit-outbox/manage/*/active` and run-start `manage-permission` grant (planned in `#260` WS-11) holding the owner's own words.
  - `Decide or ask` (Group 2, 0 carried prompts): add active managed-run clause scoped to `<git-common>/bkit-outbox/manage/*/active` and a bound child-FID session so the manager answers Group 2 points by `Decision order`, recording `by: manager` (`step`, `goal?`) as an assumption — never as the owner — and `via: manager` on directed status rows when relaying the owner's words, while keeping Group 4 owner reservations intact.
  - `Auto-apply` (Group 2, 0 carried prompts): add active managed-run clause routing Group 2 stops for a bound child-FID session to the manager (`by: manager` assumptions) while escalating Group 4 stops to the owner.
  - `Fix code not gates` (Group 2, 6 carried prompts): tighten the final sentence strictly word-neutrally (`31 → 31` words, `0` net delta under `bkit-text-ceiling.mjs` `countWords`) while keeping compliant spaced `per-file / per-rule` notation (`.bkit/authoring.md` § Notation) to bind `the manager` to an active managed run; run agent-runnable `pnpm bkit:text:ceiling lower` if any final wording reduces net words below ceiling, never owner-only `update`.
  - `Commit only your files` (0 carried prompts, contingent on Open Q1): if Q1 settles on `A` (Group 2), add a concise managed-run clause citing `<git-common>/bkit-outbox/manage/*/active` that avoids `universalWorkflowSentences` triggers and lets the manager triage parallel-worker overlaps while escalating foreign owner edits; if Q1 settles on `B` (Group 4), leave unchanged.
  - Ensure all Universal Rule edits satisfy the `universalWorkflowSentences` guard in `.bkit/core/engine/tools/instructions-sources.ts`.
- Update BOTH paired Group 2 shared clauses in `.bkit/instructions.md` (`## Clauses`) word-neutrally (`0` net words) — updating `text` and moving each prior text into `retired` per `.bkit/instructions.md:71` before running `pnpm instructions:sync`, because `syncClauses` (`instructions.ts:987`) skips `nearCopies` on slotted clauses — to close the `FM-4` `BLOCKED` loop and manager-override gap:
  - `### gate-opt-out-forbidden` (carried into `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, and `bkit-build-plan-gaps-remediate.md`): update from ``lists a `Fix now` by `owner` `` to ``lists a `Fix now` by `owner|manager` ``.
  - `### decision-record-owner-words` (`.bkit/instructions.md:4299-4310`, slotted `{{scope}}` clause governing `bkit-build-plan-gaps-remediate.md:100` and `bkit-debug-failure-diagnose.md:79`): update from ``its `by` = `owner` answers`` to ``its `by` = `owner|manager` answers`` (keeping `Owner:` lines unchanged).
- Run the instruction sync and cross-host mirror pipeline in order: dry-run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, run `pnpm instructions:sync` (auto-archiving edited rule bullets into `retired` and updating carried prompts and clauses), then run `pnpm tsx .bkit/core/engine/cli.ts upgrade` to re-render `.bkit/workflows.md`, `.agents/rules.md`, and all five host mirrors (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`).
- Verify all authored-instruction, formatting, cleanliness, and word-ceiling gates pass (`instructions.ts`, `rules-sync.test.ts`, `shipped-docs-refs.test.ts`, `question-option-format.test.ts`, `format:tables:check`, `bkit:lint:prose`, and `bkit:text:ceiling check`).

#### Requires

[WS-1]

#### Rationale

Consolidates all shipped rule and prompt edits, `instructions:sync` propagation, and `bkit upgrade` mirror rendering into one atomic authoring and sync unit. It depends strictly on WS-1's owner-signed-off classifications and Q1 outcome, touches a disjoint set of source files from WS-1, and renders both WS-1's `.bkit/workflows.md` mirror and WS-2's five host mirrors in one `bkit upgrade` pass.

### WS-3: Automated Ask-Point Authority Parity Audit & Test Registration

#### Scope

- Create `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` (zero production runtime `dist/` code, preserving `489-no-code-without-a-production-caller`) reusing `catalogSection`, `parseRuleEntries`, and `ruleBullets` (`.bkit/core/engine/tools/instructions-sources.ts`), `ASK_POINTS` (`.bkit/core/engine/shared/settings.ts`), `PRE_STATUS_WAIT` (exporting the currently unexported `const PRE_STATUS_WAIT` in `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts:27` or sharing a constant rather than importing it as-is), and a doc-table row helper following `tableRowsUnder` (`.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`, preserving literal `—` and escaped `\|` with exact heading/line diagnostics rather than using `parseMarkdownTable` in `shared/text.ts`).
- Implement all six verification suites in `ask-point-authority.test.ts`:
  1. **Core-to-mirror parity & shipped cleanliness:** Assert `.bkit/core/.bkit/workflows.md` and `.bkit/workflows.md` have identical `#### Managed-run ask-point authority` rows, unique `Point` keys, valid `Group` values (`1`–`4`), and zero leaked internal identifiers (`#NNNN`, modern decision-ledger keys, `bkit migrations`, `bkit:text:ceiling`).
  2. **`ASK_POINTS` exhaustiveness:** Assert every entry in `ASK_POINTS` has a matching `ask:<point>` row.
  3. **Workflow wait exhaustiveness:** Scan `.bkit/core/workflows/*.md` for every `owner-pause` `--field=reason=<r>`, the prose `reason=draft` marker in `bkit-design.md`, every `PRE_STATUS_WAIT` literal, post-summary open-question passes, `UNPROVEN` / `TEST EXCEPTION`, and `Confirm Assumed Items` stops, mapping `workflow:debug.ci-run` separately from Step 1 `PRE_STATUS_WAIT` and excluding retired `CHANGED_TESTS` and nonexistent build `foreign-path`.
  4. **Rule & prompt coverage with content-guarded allowlist:** Scan `.bkit/core/.agents/rules.md` via `parseRuleEntries` / `ruleBullets` (tuned to ask/confirmation phrasing and validated against `.bkit/instructions.md` `## Rules`) with a phrase/content-guarded non-ask allowlist so adding an ask point to an allowlisted rule fails CI immediately; scan `.bkit/core/prompts/*.md` for owner/manager gating clauses (`by = owner`, `by owner`, `TEST EXCEPTION`, human-confirmation boxes, `decided.by: owner`) reflecting Q1/Q2 outcomes.
  5. **Mechanism-anchored positive Group 2/3 & red-proofed negative Group 4 assertions:** Assert `bkit-outbox/manage/*/active` on non-prompt-carried Group 2/3 rule bullets, `in an active managed run` on `Fix code not gates`, and `owner|manager` on paired Group 2 prompt clauses; assert no Group 4 rule bullet or Group 4 prompt clause delegates to `manager`, `orchestrator`, `standing permission`, `run-start grant`, `managed run`, or `manage-permission`, red-proofed with a synthetic fixture.
  6. **Structured CI failure payloads:** Emit exact offending file, `Point` key, violated invariant/group, and recovery action so future PRs (including `#1155` protected-diff approval and `#1188` escalate cap) receive actionable CI guidance.
- Register `ask-point-authority.test.ts` in `docs/testing.md` alongside `owner-wait-rows.test.ts` (`Keep current`).

#### Requires

[WS-1, WS-2]

#### Rationale

Isolates test-suite engineering and test documentation from shipped markdown authoring (`WS-1`, `WS-2`) with zero overlapping files. Depends on both the canonical inventory schema and keys (`WS-1`) and the updated rules, prompt clauses, and rendered mirrors (`WS-2`) so every parity, cleanliness, positive, and negative invariant runs green end to end.

### WS-4: `#260` Design Contract Reconciliation & Owner-Confirmed ADR

#### Scope

- Update `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` across all fourteen affected sections (`## Data Model` lines 191 and 194, `### Flow: a worker asks` line 328, `§ Ask points by workflow`, `D5`, `D23`, `D34`, `D47`, `WS-5`, `### WS-10` line 861, `### WS-13` line 922, `WS-14`, `§ Run lifecycle`, `§ Risks`, and `§ Observability`) to:
  - Reference the canonical four-group table in `.bkit/workflows.md` and reflect settled Open Q1–Q2 boundaries and Group 4 invariants (`CI edits`, `Major changes`, scope cuts, `bkit migrations`, `bkit:text:ceiling update`, `Tracker context cut`, `main` push/merge, `Confirm Assumed Items`, `TEST EXCEPTION`, `decided.by: owner` departures).
  - Replace all stale `manage-answer` / `manage-assumption` and inline decision-file prose with live `#1193` status row shapes (`owner-answer.by`, `DIRECTED_ROW_TYPES` `by` / `via` / `words`, `DecisionAnswerRow` `step` / `goal`, reserved `manage-*`) and explicitly labelled planned WS-5 / WS-11 additions (`decisions apply --by=manager`, `via` / `words` validation on `owner-answer` and `DecisionAnswerRow`, `manage-permission`, `#1180` `Decision order` step + deciding goal).
  - Record the explicit WS-14 handoff for Open Q2 (if Q2 settles on `A`: retrospective `by: manager` attribution after `workflows start` and early-crash orphan handling for `{SESSION_DIR}/owner-answer.md`).
  - Record the explicit § Observability / WS-5 / WS-14 runtime reader handoff (`ledgers/status.ts` `via` validation on `owner-answer`, `summary.ts` `by` / `via` display in `## Decisions Taken Without You`, `bkit-harvest.mjs` and `commands/workflow/status.ts` separating manager-answered pauses from owner waits and `human-confirm` friction, plus `docs/observability.md`) and document the pre-WS-7 stale-`active` operator recovery note for `guardrails-tiers.js`.
- Record the ADR row `1153-managed-run-ask-point-authority` (`schema: 3`) in `docs/decisions.jsonl` via an owner-confirmed path (Design/Plan post-summary owner confirmation or owner-confirmed utility / Ship confirmation, never left as `decided.by: agent`) capturing the four groups, who answers in each, the `<git-common>/bkit-outbox/manage/*/active` plus bound child-FID session boundary, Open Q1–Q2 outcomes, and bkit's repo-local Group 4 classifications (`bkit migrations` and `bkit:text:ceiling update`, noting `bkit:text:ceiling lower` is agent-runnable and no `raise` subcommand exists).

#### Requires

[WS-1]

#### Rationale

Owns repo-internal planning and ledger artifacts (`docs/plans/` and `docs/decisions.jsonl`) that never ship to consumers and touch zero files in `WS-2` or `WS-3`. Depends only on the owner-signed-off taxonomy, `Point` keys, and Q1–Q2 decisions from `WS-1`, so it can proceed in parallel with `WS-2` and `WS-3`.

## Suggested Plans

### P-1: Managed-Run Ask-Point Authority Inventory, Rules, Parity Audit & `#260` Alignment

#### Deliverable

Ships the complete `#1153` managed-run ask-point authority contract with zero runtime `dist/` code: the owner-signed-off canonical four-group table in `.bkit/core/.bkit/workflows.md` (keyed for `#1164`'s seventh column), targeted word-neutral Group 2 and Group 3 rule and paired prompt-clause updates synced across all five host mirrors via `pnpm instructions:sync` and `bkit upgrade`, the CI-enforced `ask-point-authority.test.ts` parity audit registered in `docs/testing.md`, the reconciled `#260` design contract, and the owner-confirmed `1153-managed-run-ask-point-authority` ADR in `docs/decisions.jsonl` covering repo-only Group 4 items.

#### Covers

[WS-1, WS-2, WS-3, WS-4]

#### Requires

[]
