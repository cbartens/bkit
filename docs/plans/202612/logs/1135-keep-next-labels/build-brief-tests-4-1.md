# Brief: group 4 — Challenge round 2 findings (tests)

Plan: Keep next:* labels across workflow closes and debuggable failures Implementation Plan

## Why and what

### Context & Goals

Make `next:*` the tracker queue filter for every issue waiting for a workflow, while `bkit:*` records its active or most recently run workflow. Extend the existing label engine, tracker adapters and workflow sources.

Fresh-run base: `5918893224da983dc4dfa222e0f6799d5342048f`. This plan uses the current source and accepted input; the test writer independently authors the named tests on that clean base before any implementation reuse. Existing passing behavior follows the workflow's evidence path. Run settings remain local: held close, `publish=false`, `skills=false`; no CI edits, publication, guard relaxation or test exceptions.

### Narrative

Today, workflow labels (`bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged`) and next-step labels (`next:design`, `next:plan`, `next:build`, `next:debug`, `next:ship`) are treated as mutually exclusive:

- When any workflow starts (Step 1), `bkit issues labels --phase=<phase>` strips every `next:*` label.
- When `/bkit-design`, `/bkit-plan`, `/bkit-build`, or `/bkit-debug` closes, only the board status / issue state moves to `In review` — no `next:*` label is added.
- `@bkit-utility-update-tracker` actively removes `next:*` whenever any `bkit:*` label is present.

This splits the tracker queue in two: issues that skipped planning carry `next:build`, while issues that finished `/bkit-plan` carry only `bkit:plan`. Filtering the tracker or project board by `next:build` misses planned issues, and `bkit:plan` alone does not distinguish a running plan from a completed plan waiting for build.

Separate the two label families into two orthogonal roles:

- **`bkit:*` labels** stay as the visual record of the active or most recently run workflow (and `bkit:merged` / `bkit:failed` / `bkit:auto`).
- **`next:*` labels** become the universal tracker/board queue filter for every issue waiting on a next workflow — whether or not it already carries a `bkit:*` workflow label.

Lifecycle rules:

1. Workflow start drops prior phase, every `next:*` and `bkit:failed`, preserving `bkit:auto` and unrelated labels.
2. Close retains phase and adds `next:plan` for design with 0–1 suggested plans (none for 2+); `next:build` for plan; `next:ship` for both build endings and PR-mode debug. Direct-dev debug has no next label. Ship sets `bkit:merged` and clears next labels.
3. Failure adds `bkit:failed`. `workflows fail` queues `next:debug` only for a `/bkit-debug` command target. Build Steps 7–14 code, test, gate, challenge, verify and CI failures supply that target; Steps 1–6, blockers, missing plans, lock, auth and argument failures do not. Ship supplies it for red PR checks, unregenerable red CI, exhausted merge attempts and red post-merge CI; missing token, lock and branch refusals do not. Design, plan, debug and auto failure paths add no next label. A failure before the run takes its lock or starts its phase keeps the `next:*` label the issue was waiting under (owner's exception, Decision Pause 2026-12-10).
4. Bare `/bkit-auto` keeps `bkit:*` routing precedence; next labels remain tracker filters.

### Success Criteria

- `bkit issues labels` supports setting or clearing a `next:*` label (`--next=<design|plan|build|debug|ship|none>`) without dropping the current `bkit:<phase>` label (refusing `--phase` combined with `--next`), while `--phase=<phase>` continues to drop every `next:*` label on workflow start and on `bkit:merged`.
- `bkit workflows fail` adds `next:debug` alongside `bkit:failed` ONLY when `--next-step` targets `/bkit-debug`; a non-debug failure of a run that took its lock leaves `next:*` absent, and a failure before the lock keeps the waiting `next:*` (owner's exception, Decision Pause 2026-12-10).
- Close Workflow and Failure Path in `bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, and `bkit-ship.md` apply the lifecycle rules above across all three trackers (GitHub, Linear, and Jira, including Linear's `save_issue_label` create-before-write contract).
- `.bkit/core/.agents/rules.md`, `.bkit/instructions.md` (synced via `pnpm instructions:sync`), `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/trackers.md`, `.bkit/core/prompts/bkit-utility-update-tracker.md`, and rendered mirrors (`bkit upgrade`) reflect the updated label rules consistently without changing bare `/bkit-auto` `bkit:*` precedence.
- Unit and integration tests cover label arithmetic, `workflows fail`, tracker writes (GitHub, Linear, Jira), shared wording sync, the workflow close and Failure Path text, and `@bkit-utility-update-tracker` behaviour.

### Out of Scope

- Changing bare `/bkit-auto` label precedence (keeps `bkit:*` over `next:*` per `984-workflow-label-wins-over-next-label` and [#984 — Auto: a bare bkit-auto picks its phase by the agent reading labels](https://github.com/cbartens/bkit/issues/984)).
- Changing `bkit-cloud.yml` CI auto-routing (`bkit:auto` opt-in gate).
- Backfilling `next:*` labels on already-open historical issues (handled later by running `@bkit-utility-update-tracker`).
- Updating [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080) and live GitHub label descriptions (manual post-ship follow-up).

## Where it fits

- Group 1: Orthogonal next:* transitions, workflow handoffs and synchronized documentation — done
  - TASK 1: Add `--next=<design|plan|build|debug|ship|none>` support to `bkit issues labels` and tracker writes — done
  - TASK 2: Add `next:debug` in `bkit workflows fail` strictly when `--next-step` targets `/bkit-debug` — done
  - TASK 3: Wire close next transitions and build Failure Path next step across the five phase workflows — done
  - TASK 4: Align rules, shared instructions, docs and tracker reconciliation with orthogonal next labels — done
  - TASK 5: Rebuild dist, refresh installed mirrors and verify bkit check — done
- Group 2: Verify the Jira label read with the corrected fixture — done
  - TASK 6: Correct the Jira fixture for the existing provider-write case — done
- Group 3: Challenge round 1 findings — done
  - TASK 7: A build Failure Path that keeps the literal `--next-step="{NEXT_STEP}"` (any Steps 1-6 failure where the agent misses the drop) exits 6 before any write, and the Route sends exit 6 to STOP, so no `workflow-failed` row, no lock release, no `bkit:failed` label and no failure comment are written — done
  - TASK 8: When the engine cannot read labels (no `BKIT_LINEAR_API_KEY`, `gh` unavailable, a 403), every new close write `issues labels --write --next=<x>` prints `labels: null` because it passes no `--label` snapshot, the fallback is told to omit label writes, and the issue lands In review with no `next:plan|next:build|next:ship` queue label — done
  - TASK 9: A failure before the run starts its phase (build Step 1 open blocker at `.bkit/core/workflows/bkit-build.md:482`, ambiguous FID, a lock with no route, or any `/bkit-auto` Step 1 failure through `issues labels --write --failed=on`) now strips the issue's live queue label, so a planned `bkit:plan` + `next:build` issue becomes `bkit:plan` + `bkit:failed` with no `next:*` and drops out of every queue — done
  - TASK 10: A failed label read on any Failure Path or the ship close makes the MCP fallback overwrite the issue's labels with the Step 1 `--label` snapshot, re-adding a `bkit:auto` kill switch a human removed mid-run — done
- Group 4: Challenge round 2 findings — this group
  - TASK 11: A `/bkit-auto` Step 1 failure whose engine label read fails (for example a 403 from an expired Linear API key while the MCP works) makes the auto fallback replace every label on the issue with `bkit:failed` alone, wiping the phase, type, `bkit:auto` and waiting `next:*` labels — open
  - TASK 12: An agent that follows `.bkit/workflows.md` § Tracker Integration (the home `.bkit/trackers.md:66` names for "unavailable-label fallback") skips the label write after a failed engine read, so a merged issue keeps `bkit:ship` + `next:ship` and never gets `bkit:merged`, and a failed run never gets `bkit:failed` — open
  - TASK 13: After the phase-start label read fails, the workflow holds the printed `labels: null` as `LABELS` (`.bkit/core/workflows/bkit-build.md:512`; same at design `:178`, plan `:189`, debug `:316`, ship `:228`), so a later Failure Path passes no `--label`; if its fallback MCP read then also fails, the **Labels fallback** writes the empty "Step 1 `--label` snapshot" plus `add`, replacing every label on the issue with `bkit:failed` (and `next:debug`) alone — open

## The work

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** A `/bkit-auto` Step 1 failure whose engine label read fails (for example a 403 from an expired Linear API key while the MCP works) makes the auto fallback replace every label on the issue with `bkit:failed` alone, wiping the phase, type, `bkit:auto` and waiting `next:*` labels
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-auto.md:88` · **Round:** 2
  - **DONE WHEN:** The `/bkit-auto` Failure Path step 2 (`.bkit/core/workflows/bkit-auto.md:88`-`101`) handles a printed `labels: null` the way the `workflow-labels-transition` clause does: one read of the issue's labels through the tracker MCP, then the GitHub `issue_write` / Linear `save_issue` / Jira `editJiraIssue` fallback writes the labels read plus `add` minus `remove`, never `[{LABELS}]` from the null `labels` and never `add` on its own. The call passes no `--label`, so the engine computes `add` = `["bkit:failed"]` against an empty set (`.bkit/core/engine/commands/workflow/issues.ts:434`-`440`) and every one of those writes replaces the whole label set. The diff changed this line to "(null `labels`: apply `add`/`remove`)", which names no base set, and auto does not carry the **Labels fallback** clause, so this is the replace-from-empty-set wipe that `docs/failures.jsonl` key `1135-label-fallback-replacement-after-failed-read` (HIGH, CLOSED) records as fixed. Mirrors regenerated.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `auto failure label fallback reads labels before applying the delta` fails on the `/bkit-auto` Failure Path step 2 text in `.bkit/core/workflows/bkit-auto.md` lacking a one-read-through-the-tracker-MCP instruction and a "labels read plus `add` minus `remove`" write (today it says only "null `labels`: apply `add`/`remove`" and its three fallbacks write `labels: [{LABELS}]`)

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** An agent that follows `.bkit/workflows.md` § Tracker Integration (the home `.bkit/trackers.md:66` names for "unavailable-label fallback") skips the label write after a failed engine read, so a merged issue keeps `bkit:ship` + `next:ship` and never gets `bkit:merged`, and a failed run never gets `bkit:failed`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.bkit/workflows.md:1453` · **Round:** 2
  - **DONE WHEN:** `.bkit/core/.bkit/workflows.md:1453` (and its installed copy `.bkit/workflows.md:1453`) states the Task 10 behaviour: `issues labels --write` and `workflows fail --post` print `labels: null` with `add` / `remove` after any failed engine read, whether or not `--label` was passed, and the fallback makes one MCP read and writes the labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. The text added by this diff ("has no supplied `--label` snapshot, it prints `labels: null`. Omit fallback label writes in that case") is gone, because it contradicts both the engine (`.bkit/core/engine/commands/workflow/issues.ts:438`-`440` prints null even with `--label`) and the **Labels fallback** header bullet. A same-key row in `docs/knowledge.jsonl` corrects ACTIVE key `tracker-fallback-replacement-needs-authoritative-labels`, whose remediation still reads "omit fallback label writes".
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `Tracker Integration label fallback matches the workflow-labels-transition clause` fails on `.bkit/core/.bkit/workflows.md` § Tracker Integration still containing "Omit fallback label writes" and "has no supplied `--label` snapshot", and lacking the one-MCP-read plus delta write

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** After the phase-start label read fails, the workflow holds the printed `labels: null` as `LABELS` (`.bkit/core/workflows/bkit-build.md:512`; same at design `:178`, plan `:189`, debug `:316`, ship `:228`), so a later Failure Path passes no `--label`; if its fallback MCP read then also fails, the **Labels fallback** writes the empty "Step 1 `--label` snapshot" plus `add`, replacing every label on the issue with `bkit:failed` (and `next:debug`) alone
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/workflows/bkit-build.md:113` · **Round:** 2
  - **DONE WHEN:** Per the owner's direction (b) at Decision Pause 3 (decision `1135-unknown-labels-write-rule-adds-only`): the `workflow-labels-transition` clause in `.bkit/instructions.md` § Clauses names the empty-snapshot branch. When the engine read and the one MCP read both fail and the run holds no `--label` snapshot, the fallback writes the rule-named additions alone (`add`: `bkit:failed`, plus `next:debug` where the rules name it), and on a replace-only tracker that dropping of the other labels is accepted. The phase-start writes in build (`.bkit/core/workflows/bkit-build.md:512`), design (`:178`), plan (`:189`), debug (`:316`) and ship (`:228`) keep the passed-in `--label` snapshot in `LABELS` when the printed `labels` is null, so later Failure Paths still pass it. Wording synced with `pnpm instructions:sync`; mirrors regenerated.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `workflow-labels-transition fallback writes only the rule additions from an empty snapshot` fails on the clause in `.bkit/instructions.md` having no branch for a failed MCP read with an empty or null `--label` snapshot (today it writes "the Step 1 `--label` snapshot plus `add` minus `remove`" unconditionally)
    - `.bkit/core/engine/tools/instructions.test.ts` `phase-start label write keeps the snapshot when labels is null` fails on `.bkit/core/workflows/bkit-build.md` Step 1 sub-step 8 holding `labels` as `LABELS` with no rule for a printed `labels: null`

<!-- bkit:task 13 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Shared Rules, Clauses, workflow headers and tracker utility express consistent lifecycle and unchanged auto precedence | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| Tracker utility preserves reviewed phase queue labels and excludes active nonfailed, merged and standing records without changing bkit labels or forcing reviewed issues to progress | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| update-tracker keeps the waiting next label on a failed issue | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 9 |
| workflow-labels-transition fallback applies the delta to one MCP read, else the Step 1 snapshot | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 10 |
| auto failure label fallback reads labels before applying the delta | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 11 |
| Tracker Integration label fallback matches the workflow-labels-transition clause | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 12 |
| workflow-labels-transition fallback writes only the rule additions from an empty snapshot | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 13 |
| phase-start label write keeps the snapshot when labels is null | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 13 |
