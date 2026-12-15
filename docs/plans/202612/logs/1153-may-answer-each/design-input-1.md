## Session Prompt — this run's, newer than everything below

/bkit-design #1153 publish=false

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


## Grill decisions — the owner's answers in this run, the newest text

Settled = the human's answer; the design follows it and flags any departure for the human to confirm. Assumed = unconfirmed default; override only with a stated reason. Open = unknown; the design states how it resolves each.

### Settled

- Q1 Expected Owner-only (Group 4) list: A) Confirm this full list as Group 4 (Owner only, always) — `Pushes` (`main` push), `Production merge` (`main` PR merge), `Tracker context cut` (`###### bkit:ignore-earlier`), `bkit migrations`, `Decide or ask` owner-reserved choices (confirming an assumed accept / Ship's Confirm Assumed Items, and build `TEST EXCEPTION`), and departing from a `docs/decisions.jsonl` row marked `decided.by: owner` (alongside `CI edits` `.github/workflows/*` already confirmed Owner-only). Owner verbatim: `#1153 Grill: Q1:A Q2:A Q3:C Q4:A`.
- Q2 `Decision order` step 1 (`Major changes` and scope / `Smallest change` cuts) in a managed run: A) Put both scope changes (`Scope discipline` / what `Smallest change` leaves out) and `Major changes` (architecture, technology choice, process, UI/UX, repo-wide changes) in Group 4 (Owner only, always) — the manager may propose them in a design or plan, but cannot approve or apply them without the owner.
- Q3 Canonical home for the shared ask-point inventory table (`#1153` + `#1164`): C) Inside `.bkit/core/.bkit/workflows.md` (shipped to consumers and mirrored to `.bkit/workflows.md`) — one living inventory table shared by `#1153` and `#1164`.
- Q4 Scope of Group 3 (run-start standing permissions, D23 pattern): A) Keep Group 3 narrowly scoped to `Tracker issue creation` (and any similar external-state action surfaced by the full audit), while internal workflow pauses (design grill, plan/build/debug pauses, `Fix code not gates` opt-outs, `Action needed` stops) sit in Group 2 (manager may answer as assumed, recorded by the manager) unless reserved to Group 4.

### Assumed, not confirmed

None.

### Open

None.

### Draft Acceptance Scenario

> **DRAFT only:** not reviewed by a human; built from the issue and the defaults. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.

#### Narrative

As the repository owner running `/bkit-manage` across multiple issues, I want every ask-the-human rule across `.agents/rules.md`, the workflows, and the prompts to state clearly whether the manager may answer it (as an assumption or under a run-start standing permission) or whether it always requires me. Workers and the manager can then keep multi-issue runs moving without contradicting the written rules or overstepping owner-only boundaries, while ad hoc sessions and standalone `/bkit-*` runs keep their exact current behaviour.

#### Success Criteria

- Every ask-the-human point across `.agents/rules.md`, `.bkit/core/workflows/*.md`, and `.bkit/core/prompts/*.md` (including rules added by `#1151`, `#1143`, and `#1180`) is inventoried in one canonical table inside `.bkit/core/.bkit/workflows.md` and sorted into the four groups (`Already covered`, `Manager may answer`, `Standing permission`, `Owner only`), structured so `#1164` can add its one-time-pass column directly to the same table.
- Only Group 2 and Group 3 rules gain new managed-run exception wording inside the rule text itself (and its shared `.bkit/instructions.md` source), tied to the active managed-run marker, while keeping full base-rule meaning everywhere else.
- Outside an active managed run (ad hoc threads and standalone `/bkit-*` workflows), every rule behaves identically to today with no loosened base safety.
- The `#260` design, `/bkit-manage` expectations, `#1193` directed status row shapes, and the rules agree on the exact set of points the manager may answer and how each answer is attributed (`by: manager` / `via: manager`, never as owner).
- A `docs/decisions.jsonl` row records the four groups and who answers in each.

#### Key Edge Cases

- **Rules already updated by `#1143`, `#1151`, and `#1180`:** `Pushes` now asks only on `main` pushes (Group 4); `Fix code not gates` opt-out already names `a person or the manager` (verify exact Group 1 vs Group 2 wording); `Decision order` step 1 (`Major changes`, scope changes, departures from `decided.by: owner`) stays Group 4 even inside a managed run.
- **Managed-run vs standalone boundary:** Exception wording must key on the active managed-run marker (`<git-common>/bkit-outbox/manage/*/active`) so a standalone `/bkit-*` run or ad hoc chat never treats a Group 2 or Group 3 exception as active.
- **Word-neutral instruction budget (`1180-word-neutral-instruction-budget`):** Editing shared rules in `.bkit/instructions.md`, `.bkit/core/workflows/*.md`, and `.bkit/core/prompts/*.md` touches `bkit:text:ceiling`-guarded folders; edits must stay word-neutral within touched passages unless an owner-approved ceiling adjustment is explicitly escalated.
- **Shared inventory parity for `#1164`:** Placing the canonical table in `.bkit/core/.bkit/workflows.md` means it ships to consumers and must follow `.bkit/authoring.md` rules (no internal issue numbers or history in shipped core docs, plain sentences, table format) while still giving `#1164` a clean, stable row key per ask point to append its pass-policy column.
- **Host parity (`rules-are-the-base-guard-hooks-add-to-them-never-replace-them`):** No base rule is shortened or weakened on the assumption that a hook (`#1143` or WS-7) enforces it.

#### Process Sketch

- WHEN a managed run is active (`active` marker present) and a worker hits a Group 1 (`Already covered`) rule → THEN the existing `/bkit-*` workflow exception applies and no new wording or permission is needed.
- WHEN a managed run is active and a worker hits a Group 2 (`Manager may answer`) ask point → THEN the manager answers using `Decision order` and records it as its own assumption (`by: manager`, naming the deciding step and any deciding goal), never as the owner's.
- WHEN a managed run is active and the manager hits a Group 3 (`Standing permission`) ask point such as `Tracker issue creation` → THEN the manager checks the run-start `manage-permission` row holding the owner's own words and acts only within its recorded limits.
- WHEN a managed run is active and any agent hits a Group 4 (`Owner only, always`) rule (such as `CI edits`, `main` push/merge, `Tracker context cut`, `bkit migrations`, `Major changes`, scope cuts, Ship's Confirm Assumed Items, build `TEST EXCEPTION`, or departing from a `decided.by: owner` decision) → THEN the manager presents the decision and recommendation to the owner and waits; no run-start grant or manager answer can substitute.
- WHEN no managed run is active (ad hoc chat or standalone `/bkit-*` workflow) → THEN every Group 2 and Group 3 managed-run exception is inert and the base rule applies unchanged.
