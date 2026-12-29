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
