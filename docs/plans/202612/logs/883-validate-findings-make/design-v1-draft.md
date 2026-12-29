# Design: Validate findings and make review converge (#883)

## Related Issues

- #1156 — Update step: engine judges whether each review finding was applied (open) — https://github.com/cbartens/bkit/issues/1156
- #785 — Review findings: add a confidence level next to severity (open) — https://github.com/cbartens/bkit/issues/785
- #1177 — Build challenge: judge each finding against the plan's goal (closed) — https://github.com/cbartens/bkit/issues/1177
- #1196 — Friction report: 26 entries from bkit 6.3.0 (open) — https://github.com/cbartens/bkit/issues/1196
- #1164 — Feature: one-time owner passes for confirm-only actions in workflows (open) — https://github.com/cbartens/bkit/issues/1164

## Acceptance Scenario

Built from the input's `Draft Acceptance Scenario` (Q10, owner, 13 December 2026). Each change against the draft has a `Decisions` row (D11 to D14).

### Narrative

Three review steps report findings in one shared format: the build challenge, plan review (with its scope check) and design review. For each finding the next step and the owner see what it is, its severity, how sure the reviewer is and on what basis, the evidence, and whether it is confirmed, rejected with a reason, or still needs checking. When a serious finding rests only on a guess, the orchestrator tries to reproduce it before a fix is planned; a build challenge re-review looks at the code changed since round 1 plus the findings still open, so rounds end, and a check that never ran never counts as a pass.

### Success Criteria

1. The build challenge, plan review (both reviewers and the scope check) and design review write findings with severity, confidence, evidence and location, and the engine gives each finding a stable id and its status; build challenge findings keep the in-goal mark of #1177. Reports written before the change still read, with a missing confidence counted as unmarked.
2. No distinct finding is lost when reports are merged, when a Decision Pause accepts a finding, or when plan review round 2 overwrites its round-1 files; every finding still open carries over to the next round.
3. Before a fix is planned, the orchestrator checks each High or Critical finding (plan and design: each `CRITICAL` item) whose reviewer only suspects it, running a reproducing test or command first. A disproved finding is not built and its reason is kept where the owner sees it; one still unsettled after round 2 goes to the owner with the check results after the safe routine checks (Q2).
4. A build challenge round 2 reviews the code changed since round 1 plus the open findings, widens to the file of any earlier finding whose evidence a later change touched, and marks each finding new or came back; that split is printed for #1192.
5. A missing report, a finding never checked, or a spent round budget never yields a PASS.

No measured trial (Q5): the design claims no measured improvement.

### Key Edge Cases

- Two reviewers report different problems on the same line: both survive the merge (the merge already keys on location, severity and title), and accepting one of them at a Decision Pause no longer drops the other.
- A finding fixed in round 1 is raised again in round 2: it counts as came back only when the reviewer cites its id; a match on file and title alone is printed apart and never feeds #1192.
- A change after round 1 touches a file that an earlier check's evidence relied on: that finding goes back to needs-validation and its file joins round 2's scope.
- Running the reproduction could itself cause the suspected harm: the run pauses for the owner before the check runs.
- A report has no confidence field (written before the change, or a reviewer forgot it): the finding reads as `likely`, is acted on as today and counted as unmarked.
- Reviewers disagree on a Critical finding: the merge keeps the worse severity and the stronger confidence; only check evidence or the owner closes it, never a majority.
- The round limit is reached while a High finding is still unsettled: its fix is built as the owner's severity rule requires, the safe routine checks finish, and the owner gets the finding, the results and what is still unknown before the build is accepted.
- The planned test for an unsettled finding goes red before the fix: the finding becomes confirmed without another check.

### Process Sketch

- WHEN a reviewer reports a finding → THEN it carries severity, confidence, evidence and location, the engine gives it an id, and the merge keeps every distinct finding.
- WHEN a High or Critical finding is only `possible` → THEN the merge routes `validate` and the orchestrator tries a reproducing test or command before any task is planned.
- WHEN the check reproduces or disproves it → THEN it becomes confirmed (built) or rejected (not built, reason in the build summary); unsettled High or Critical findings are still built.
- WHEN round 2 runs → THEN it reviews the code changed since round 1 plus the open findings, and each finding is marked new or came back.
- WHEN round 2 ends with an unsettled High or Critical finding → THEN the safe checks finish and the owner gets the finding, the results and what is still unknown, before the build is accepted.
- WHEN a report is missing, a check never ran or the budget is spent → THEN the verdict is not PASS.

## Out of Scope

- **Audit, build verify and ship deferred sweep reports.** They keep their own formats (Q8). They can join later by writing the same per-finding fields that the shared parser reads. Deferral row `883-oos-shared-finding-format-audit-verify-sweep`.
- **Checking MEDIUM and LOW findings before they are built.** Q2 and Q9 cover High and Critical only; a `possible` MEDIUM finding follows the goal rule of #1177 as today. Deferral row `883-oos-validate-medium-findings`.
- **Checking that the plan and design update steps applied each finding.** That is #1156, which reuses the finding ids this design defines (Decision D9).
- **Raising the fixer's model or effort when findings come back.** That is #1192; this design only prints the new / came-back split (Q6).
- **A measured comparison of review quality before and after.** The owner dropped the trial (Q5, decision `883-decide-review-practices-without-comparative-trial`); behavioural evaluation stays on #43.
- **The build challenge goal judgement.** It landed with #1177 (decisions `1177-challenge-goal-mark`, `challenge-findings-build-by-severity-then-goal`); this design keeps it unchanged.
- **The round limit.** `bkit.workflows.build.challenge.maxAttempts` stays at 2 (owner, 6 and 9 December 2026); plan review keeps `REVIEW_ROUND` at most 2 (decision `plan-review-fail-gets-one-bounded-re-review`).
- **The shipped security reviewer's "as an attacker would" wording** (owner, 6 December 2026) and the bkit-only `Threat model` rule, which already landed.
- **Feeding visual-audit findings (#882) or Semgrep results (#956) into the format.** Both have their own issues; the shared parser is the entry point they can use later.

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| One finding record, parser and merge for three review steps | `.bkit/core/engine/commands/workflow/challenge.ts` (`Finding`, `parseFindings`, `mergeFindings`, `findingKey`, `snapshotFindings`) | EXTEND | The code moves unchanged into a leaf module and gains the new fields; `challenge.ts`, `steps.ts` and `summary-findings.ts` import it. The leaf placement follows decision `958-audit-report-reader-in-leaf-module`, which split the audit reader out to avoid an import cycle. |
| Confidence next to severity | #785 (open, no code); `rg -il confidence` over `.bkit/core/{prompts,workflows,engine/commands/workflow}` finds no finding field | EXTEND | Adds one field to the existing meta line, the way `**Goal:**` was added (`1177-challenge-goal-mark`); settles #785's open choices here. |
| Accept a finding at a Decision Pause | `acceptedLocations` and `accepted.has(f.location)` in `challenge.ts` | EXTEND | The accept set keys on `findingKey` instead of the bare location; decision `1157-distinct-medium-deferral-identity` already did this for out-of-goal deferral keys. |
| Findings carried across rounds | `challengeFindings` snapshot on `build-challenge` step rows (`steps.ts`), read by `roundTrend` | EXTEND | Same snapshot shape gains `id`, `confidence`, `status` and `match`; plan review and design review step rows get the same shape (D6). |
| Plan and design review reports read per finding | Header reader in `steps.ts` (`REVIEW_AGENTS`, `<!-- verdict:end -->`, `Failures` count rule) | EXTEND | `steps finish` already reads these reports for their headers; it also reads the items under `## CRITICAL` and `## OPTIONAL` through the shared parser. |
| Round-2 diff since round 1 | `bkit context diff --base` (`context.ts`) | EXTEND | Used with the commit of round 1's `build-challenge` step row instead of `--reset-log`. |
| Recording the orchestrator's check of one finding | None. Searched `.bkit/core/.bkit/cli.md` (`challenge`, `decisions`, `status row`, `ledgers findings`) and `steps.ts` | NEW | `bkit status row --type` is for audit rows the fold does not model; these rows route the merge, so they need a verb that checks the id, the result set and the evidence. `bkit decisions` holds owner answers, not the orchestrator's evidence. |
| Printing the open findings and the re-review scope for a round | `bkit challenge merge` prints open tasks on resume only, for the build alone | NEW | Plan review round 2 and design update need the same list; one verb serves all three steps instead of three copies. |
| Reproduction run | `bkit tests run`, the test-first red run (`bkit tests red`) | EXTEND | The orchestrator's check runs existing tests or a read-only command; a planned test that goes red later confirms the finding without a second check. No new runner. |
| Pause before a harmful check, and the owner item after round 2 | Decision Pause in `bkit-build.md`, `bkit decisions` verbs | EXTEND | One more item kind on the existing pause; decision `883-finish-safe-checks-before-owner-review` fixes its timing. |
| Rejected and unsettled findings shown to the owner | `summary-findings.ts` (build summary findings) | EXTEND | Two more lists in the existing summary. |

## Architecture

Reviewers write each finding once, in their markdown report. The engine reads the reports, gives every finding an id and a status, and keeps the run's findings on the review steps' own `status.jsonl` rows. The orchestrator's checks and the owner's answers are further rows. Nothing new is committed outside the run's log folder. This follows decision `958-audit-agent-writes-findings-once-engine-reads-report` (the agent writes once, the engine reads) and `958-engine-facts-go-to-status-jsonl-md-is-prose-only` (engine facts are status rows).

<!-- prettier-ignore -->
| Component | Kind | Responsibility | Boundary |
| --- | --- | --- | --- |
| `.bkit/core/engine/commands/workflow/review-findings.ts` | Moved and extended (EXTEND `challenge.ts`) | The finding record and its closed sets (severity per step, confidence, status), both report readers (build task blocks; plan and design section items), `findingKey`, `mergeFindings`, id assignment, the snapshot shape check, the prior-round match, the stale-evidence check and the verdict floor. | Leaf module: imports only `lib`, `shared/text` and Node, so `challenge.ts`, `steps.ts`, `summary-findings.ts` and the new `review` verbs can all import it without a cycle (`958-audit-report-reader-in-leaf-module`). |
| `.bkit/core/engine/commands/workflow/review.ts`, noun `review` | NEW | `bkit review open` prints a step's open findings, their ids and statuses, and the round-2 scope (changed files plus widened files). `bkit review check` records one orchestrator check as a status row. | Command layer; writes only the run's `status.jsonl` through the existing status writer. |
| `challenge.ts` (`bkit challenge merge`) | EXTEND | Reads reports through the shared module, routes `validate` while a `possible` High or Critical finding has no check this round, leaves rejected findings out of the plan, keeps accepts by finding key, and prints the new counts. | Unchanged CLI flags; the printed JSON gains fields. |
| `steps.ts` (`bkit steps finish` for `plan-review`, `design-review`) | EXTEND | Parses the review items with the shared module and writes the `reviewFindings` snapshot on the step row; refuses an out-of-set confidence through the existing report-repair path. | No new flag. |
| `summary-findings.ts` | EXTEND | Lists rejected findings (id, title, reason) and still-unsettled High or Critical findings (id, checks, results) in the build summary. | Reads status rows only. |
| Seven review prompts | EXTEND | `bkit-build-challenge-1`/`-2`, `bkit-plan-review-1`/`-2`, `bkit-plan-scope-check`, `bkit-design-review-1`/`-2` write the confidence and evidence fields, and in a second round cite `Prior`. Word-neutral: each prompt cuts as many words as it adds. | Shared wording moves through `.bkit/instructions.md` § Clauses and `pnpm instructions:sync`. |
| Two update prompts | EXTEND | `bkit-plan-update` and `bkit-design-update` read `bkit review open` and skip each rejected finding, recording its reason in the updated document. | Whether they applied the rest stays #1156. |
| Three workflows | EXTEND | `bkit-build.md` Step 11 (validate route, round-2 brief and scope, owner item after Steps 12+); `bkit-plan.md` Step 5 (check, round-2 `Read:` gains the open list); `bkit-design.md` review steps (check before update; unsettled items reach the design's `Risks & Open Questions`). | Each edit traced through resume, no-plan convert, the per-group loop and remediation (`Contract changes`). |

Integration points: the Decision Pause (one more item kind), `bkit tests run` and `bkit tests red` (reproduction and later confirmation), `bkit context diff --base` (round-2 scope), the deferral writer (unchanged `low-severity` and `out-of-goal` rows) and the build summary. No new ledger, package boundary or runtime dependency.

## Data Model

**Reviewer-written fields** (in the report, read by the shared parser):

<!-- prettier-ignore -->
| Field | Values | Where | Absent |
| --- | --- | --- | --- |
| Severity | Build: `CRITICAL\|HIGH\|MEDIUM\|LOW` on the meta line. Plan and design: the section the item sits under, `CRITICAL\|OPTIONAL`; `OUT OF SCOPE` items keep their deferral route (`1113-review-out-of-scope-items-land-in-deferrals-ledger`). | Unchanged | Build: refused (exit 22), as today. |
| `**Confidence:**` | `proven` (a failing test or a reproduction the reviewer ran), `likely` (read from the code or the document), `possible` (a suspicion the reviewer could not support). | Build meta line; plan and design: the item's field line. | Reads `likely`, counted `unmarkedConfidence`. An out-of-set value refuses the report (build exit 22; plan and design through the report-repair path). |
| `**Evidence:**` | One line: a test name, a command, or a quoted `file:line`. For a security finding on code already in a published release it names the place, never an exploit payload (`docs/security.md` § Public repo content). | Its own line under the meta line. | Allowed; the finding cannot be `proven` without it (a `proven` with no evidence reads as `likely`). |
| `**Location:**` | `file:line` | Build: required, as today. Plan and design: optional, a file or a document section. | Plan and design: title-only identity. |
| `**Goal:**` | `in\|out\|unnamed-attacker` | Build only, unchanged (`1177-challenge-goal-mark`). | Unchanged: reads `in`, counted `unmarked`. |
| `**Prior:**` | The id of an earlier finding the reviewer is raising again. | Round 2 only (build challenge, plan review). | The finding is `new` unless the text fallback matches. An id the run does not hold refuses the report. |

Reviewers never write a status.

**Engine-derived fields:**

- **`key`**: the existing `findingKey` (location, severity, normalised title). It dedupes within one round and is what a Decision Pause accept matches.
- **`id`**: `{S}{round}-{n}`, with `S` = `C` (build challenge), `P` (plan review and scope check) or `D` (design review), and `n` = position after the merge, challenge-1 or review-1 first. It is assigned from the committed reports, so a resume gets the same ids. When the reviewer cites `Prior`, the finding keeps the cited id.
- **`status`**: `open` | `needs-validation` | `confirmed` | `rejected` | `accepted`.
  - `needs-validation` = a `possible` finding at `HIGH` or `CRITICAL` (build, whatever the goal mark, since those are always built) or under `## CRITICAL` (plan, design).
  - `confirmed` = a check row reproduced it, or its planned test went red in `bkit tests red`.
  - `rejected` = a check row disproved it, with a reason and evidence.
  - `accepted` = the owner answered `Accept` for it at a Decision Pause, with the owner's reason; the finding is not proven wrong, only left as it is.
  - Everything else stays `open` and is acted on as today.
- **`match`** (round 2): `cited` (the reviewer's `Prior`), `text` (same file and normalised title as an earlier finding, no citation) or `new`. Only `cited` counts as came back.

**Snapshot** (status rows, one shape, read by one `snapshotFindings`): each entry `{id, key, severity, confidence, confidenceMarked, goal?, location?, title, status, match?}`.

- `build-challenge` step rows keep the field name `challengeFindings`, so `roundTrend` and in-flight runs read it unchanged.
- `plan-review` and `design-review` step rows gain `reviewFindings` with the same entry shape.
- An old entry without the new keys reads as `confidence: likely`, `status: open` and the id its position gives. These keys are optional, and no engine reader matches the old shape by exact text, so no migration is needed (`.agents/rules.md` § Repo Authoring, `bkit migrations`).

**Check row** (new status row type, written only by `bkit review check`; its name follows the naming reference of #1193, proposed `finding-check`): `{id, step, round, result: confirmed|rejected|unsettled, reason, evidence: {run: <command or test>, files: [<paths the evidence relies on>]}, sha: <HEAD when checked>}`.

- `rejected` requires `reason` and `evidence`.
- One check per finding per round. A second one is refused, and the count is derived from the rows (decision `58-workflow-attempt-counters-derived-from-status-jsonl-not-stored`).
- **Stale evidence:** when `git diff --name-only {sha}..HEAD` touches a path in `evidence.files`, the finding goes back to `needs-validation` and its file joins the next round's scope.

**Owner answer**: the existing decision file and `decision-answer` rows. The item names the finding id. `Accept` sets the finding `accepted`, so a resume does not ask again.

**`bkit challenge merge` output** gains `needsValidation`, `rejected`, `cameBack`, `new`, `matchedByText`, `unmarkedConfidence` and `widened`. The existing `trend` and `inGoalCounts` are unchanged.

## Components / Flows

**Build challenge, round 1** (`bkit-build.md` Step 11):

1. The two reviewers write task blocks with the new fields. `bkit challenge merge` parses, merges by `key`, assigns ids and writes the snapshot, as today plus the new fields.
2. **If** any `needs-validation` finding has no check row this round → the merge appends nothing and routes `validate`.
   - The orchestrator takes each such finding in turn. It first tries a reproducing test or read-only command (`bkit tests run` on an existing test, a CLI call, a search), then judges from the evidence, then records one `bkit review check` (Q9).
   - **If** the check itself could cause the suspected harm (it writes data, publishes, or runs what the finding says is unsafe) → the orchestrator opens a Decision Pause before running it (Q2). The shell guard's tiers still refuse what they refuse today; they add to this rule and do not replace it (`rules-are-the-base-guard-hooks-add-to-them-never-replace-them`).
   - Then the merge runs again.
3. The merge appends `confirmed`, `open` and still-unsettled findings as tasks by the existing severity-then-goal rule. It leaves `rejected` findings out of the plan; they are listed in the build summary. `LOW` and out-of-goal rows are written as today.
4. A Decision Pause accept matches the finding's `key`. Every other finding at the same location survives (fixes the live `accepted.has(f.location)` loss).
5. When a task's planned test goes red in `bkit tests red`, an unsettled finding becomes `confirmed` without a new check.

**Build challenge, round 2:**

1. `bkit review open --step=build-challenge` prints the open findings (ids, status, evidence) and the scope.
   - The scope is the files changed since the commit of round 1's `build-challenge` step row (`bkit context diff --base`), plus the file of every finding whose evidence went stale.
   - The orchestrator passes both to the reviewers in place of the whole-run diff.
2. Reviewers cite `**Prior:**` when they raise an earlier finding again. The merge sets `match` and prints `cameBack`, `new` and `matchedByText`. `roundTrend` counts as today.
3. Steps 2 to 5 of round 1 apply. Round 2's fixes get no further challenge round (limit 2).
4. **If** a `HIGH` or `CRITICAL` finding is still `needs-validation` after its round-2 check:
   - its fix is built (owner rule `challenge-findings-build-by-severity-then-goal`);
   - the safe routine checks of Steps 12 and later finish;
   - then a Decision Pause item gives the owner the finding, every check and its result, and what is still unknown, before the build is accepted (Q2, decision `883-finish-safe-checks-before-owner-review`). A passing routine check does not close it.
   - Answers are `Accept` (status `accepted`), `Fix now` with a direction, or `Stop`. Under `/bkit-manage` the manager receives the item and relays it to the owner (Q9). For a headless run, see Risks & Open Questions, question 1.

**Plan review** (`bkit-plan.md` Step 5):

1. `bkit steps finish` reads the two reviews and the scope check, parses the items under `## CRITICAL` and `## OPTIONAL`, and writes `reviewFindings`. The `Failures` count rule is unchanged.
2. **If** a `## CRITICAL` item is `possible` → the orchestrator checks it as in build round 1, step 2, before the update step.
3. `bkit-plan-update` reads `bkit review open`. It skips `rejected` items with their reasons, and applies the others as today. An item still unsettled is applied, and it is listed for the owner at Gate 1.
4. In round 2 the reviewers' `Read:` gains the open list. The snapshot keeps round 1's findings after the report files are overwritten. Reviewers cite `Prior`. Plan round 2 re-reads the whole updated plan, as today.

**Design review** (`bkit-design.md`): one round, as today.

1. `steps finish` writes `reviewFindings`.
2. A `possible` `## CRITICAL` item is checked before `bkit-design-update`. A rejected item is skipped with its reason. An unsettled one is applied, and it is listed under the design's `Risks & Open Questions` for the owner's sign-off.
3. `bkit-design-review-1` keeps its PASS = no `CRITICAL` rule in the prompt, and no count rule is added (`958-design-review-1-pass-rule-stays-in-prompt`).

**Verdict floor** (in `review-findings.ts`, applied by `challenge merge` and `steps finish`):

- A missing report keeps its existing refusal (exit 21 in the build challenge; report repair in plan and design).
- A `needs-validation` finding with no check row routes `validate`, never `none`.
- The challenge step records PASS only when the last round left no in-goal finding at `MEDIUM` or above and no `needs-validation` finding.
- A spent round budget with open findings records CONCERNS, or FAIL on a `CRITICAL`.

## Decisions

<!-- prettier-ignore -->
| # | Decided | Alternatives | Why |
| --- | --- | --- | --- |
| D1 | One engine-owned findings module, with each run's findings kept on the review steps' status rows (the A approaches of all three brainstorms, merged). | Shared prompt clause with build-only engine changes (Ideate-1 B); thin adapters per step (Ideate-2 B); report-carried contract with header counts (Ideate-3 B); a findings table the orchestrator edits (Ideate-2 C); a findings ledger (Ideate-1 C, Ideate-3 C). | Step 1 drops the ledgers: they commit open security findings with file and line into a permanent ledger (`docs/security.md` § Public repo content) and duplicate deferral rows. Step 2: decisions `958-audit-agent-writes-findings-once-engine-reads-report` and `1177-challenge-round-trend-pause` (status-row snapshot, no second home). Step 6, goal `Quality code out`: only an engine-held record makes a lost finding or a false PASS impossible rather than discouraged; then `Engine over agents`. |
| D2 | Reviewers write confidence and evidence; only the engine and the orchestrator's recorded check set a status. | Reviewers write the status (Ideate-2 A, Ideate-3 A). | Step 2: Q9 (the orchestrator checks) and the issue's reviewer-independence constraint. Step 6, `Engine over agents`: deriving `needs-validation` has one right answer. |
| D3 | Confidence words `proven \| likely \| possible`, settling #785's scale (recommended; owner question 2). | `certain \| likely \| uncertain` (Ideate-1); `HIGH \| MEDIUM \| LOW` (#785 option 1). | Step 1 drops `HIGH \| MEDIUM \| LOW`: it reuses the severity words the issue says must stay distinct. Step 5, usability: each word names the basis a reader can check, and none repeats a status word. |
| D4 | A missing confidence reads as `likely` (acted on as today) and is counted `unmarkedConfidence`; an out-of-set value refuses the report. | Read it as `uncertain` on High and Critical (Ideate-3); a separate `unstated` value (Ideate-2); refuse the report. | Step 2: decision `1177-challenge-goal-mark` reads an absent goal mark as the value that keeps today's behaviour and counts it. Step 3: `bkit migrations` (an optional field, so no migration). Step 6, `Runs finish unattended`: reading a missing line as `possible` would add checks and owner pauses because of a formatting slip. |
| D5 | The orchestrator checks `possible` build findings at `HIGH` or `CRITICAL` whatever their goal mark, and `possible` plan and design `CRITICAL` items; `likely` and `proven` are not checked. | Check every High and Critical; include `MEDIUM`. | Step 2: Q2 and Q9 name High and Critical; decision `challenge-findings-build-by-severity-then-goal` builds High and Critical whatever the mark, so all of them are in scope. Step 5, cost: checking `likely` findings adds an orchestrator turn per serious finding for findings the reviewer already supported. |
| D6 | `build-challenge` rows keep `challengeFindings`; `plan-review` and `design-review` rows gain `reviewFindings`; one entry shape and one reader. | One renamed field for all; a findings ledger. | Step 2: `1177-challenge-round-trend-pause` reads `challengeFindings`. Step 5: a rename breaks in-flight runs' trend for no gain. |
| D7 | Two identities. `key` (location, severity, title) dedupes within a round and matches accepts. `id` (`{S}{round}-{n}`) is carried across rounds by the reviewer's `Prior`. A file-and-title match is printed as `matchedByText` and never counts as came back. | `findingKey` across rounds (Ideate-1 fallback); a hash of file and title (Ideate-2); engine ids only, text match merged. | Step 5: line and severity change between rounds, so `key` cannot carry a finding across them. Step 6, `Quality code out`: a false text match must not raise #1192's fixer tier (Ideate-3 mitigation 5). |
| D8 | A Decision Pause accept matches the finding's `key`, not its location. | Keep `accepted.has(f.location)`. | Step 1: dropping a distinct finding at an accepted line is incorrect against Success Criterion 2. Failure row `challenge-merge-drops-same-location-findings`. Step 2: `1157-distinct-medium-deferral-identity` made the same change for deferral keys. |
| D9 | This design defines the finding ids; the update steps only skip `rejected` items. Checking that they applied the rest stays #1156. | Build #1156's per-id result check here. | Step 1, `Scope discipline`: #1156 is its own open issue. Step 2: its outcome asks for exactly these engine-given ids. |
| D10 | Check before planning: the merge routes `validate` and the orchestrator reproduces first (Ideate-1). A planned test going red later also confirms (Ideate-3). An unsettled High or Critical is still built. | Red run as the only check (Ideate-3); hold unsettled findings out of the plan until the owner answers. | Step 2: Q9 says the check comes before a fix is built; `challenge-findings-build-by-severity-then-goal` builds High and Critical. Step 5: checking before planning needs no path that removes a planned task. |
| D11 | Draft change, Success Criterion 1: status is engine-derived, not a reviewer field, and the in-goal mark stays a build challenge field. | The draft's list, read as fields every reviewer writes. | D2. Step 3: plan and design reviews have no goal mark; their scope route is their `OUT OF SCOPE` section (decision `1113-review-out-of-scope-items-land-in-deferrals-ledger`, #1177 § Out of Scope). |
| D12 | Draft change, Narrative and Success Criterion 4: the narrowed re-review scope applies to build challenge round 2. Plan round 2 re-reads the whole updated plan; design review has one round. | Narrow every step's re-review. | Step 3: `plan-review-fail-gets-one-bounded-re-review` (round 2 reviews `plan-v2-reviewed.md`); `bkit-design.md` runs review at `--attempt=1`. Step 5: a plan is small and changes as a whole. |
| D13 | Draft change, Success Criterion 3: a disproved finding is not built and its reason is shown to the owner. | The draft, which says what happens only to uncertain findings. | Step 3: the issue's success criterion keeps confirmed, rejected-with-reason and needs-validation distinguishable, and #561 asks to keep reasons for dismissals. |
| D14 | Draft changes, Key Edge Cases and Success Criteria: the same-line case states the fixed outcome; two cases are added (a red planned test confirms; a text match is not came back); the no-PASS rule becomes its own criterion 5. | Keep the draft's four criteria and seven cases. | D8, D7 and D10. Step 5: each criterion is one measurable outcome. |
| D15 | Round 2 scope = `bkit context diff --base` from round 1's step-row commit, plus the files of findings with stale evidence. | The whole-run diff (today); widen only on the reviewer's request. | Step 3: `context diff --base` exists (`context.ts`), and the issue asks to re-review changed code plus unresolved findings and to widen explicitly. Step 6, `Engine over agents` and `Fewer tokens`: staleness has one right answer. |
| D16 | Pause before a harmful check on the orchestrator's judgement; the shell guard's existing tiers stay the floor; no new command classifier. | An engine floor built on the guard tiers (Ideate-3 mitigation 4). | Step 2: `rules-are-the-base-guard-hooks-add-to-them-never-replace-them`. Step 5: the guard already refuses its hard-deny and production tiers, so a second classifier adds parts and no protection. |
| D17 | No refusal of a round-2 report that omits a disposition for each earlier finding. | Disposition gate (Ideate-3 A). | Step 5: the engine carries open findings itself, so an omission loses nothing. Ideate-3's own 10x premortem shows the gate multiplying refusals. |
| D18 | `**Evidence:**` on a security finding names the place, never an exploit payload. | Free evidence text. | Step 3: `docs/security.md` § Public repo content. |
| D19 | The merge keeps the stronger confidence (`proven` > `likely` > `possible`) and the worse severity. Only check evidence or the owner closes a High or Critical finding. | Weakest confidence wins; majority closes. | Step 1: the issue rules out dismissing critical uncertainty by majority vote. |
| D20 | An unsettled plan or design `CRITICAL` is applied and listed at the existing owner gate (plan Gate 1, design sign-off); no new pause. | A new pause in plan and design. | Step 6, `Runs finish unattended`: both workflows already stop for the owner. |
| D21 | The shared code lives in the leaf module `review-findings.ts`. | Keep it in `challenge.ts` and import it from `steps.ts`. | Step 2: `958-audit-report-reader-in-leaf-module` (avoids an import cycle that fails only in the built CLI). Ideate-3 names `challenge.ts`'s 49 symbols as a hotspot. |
| D22 | New noun `review` with `open` and `check` (name recommended; planning may rename). | `challenge` verbs (build only); `bkit status row --type` (no validation). | Step 2: Q8 puts three steps in scope. Step 6, `Checks over instructions`: the verb refuses an unknown id, an out-of-set result and a rejection without evidence. |
| D23 | Scope: build challenge, plan review with scope check, design review; no measured trial; the new / came-back split is printed for #1192; round limit 2. | Audit, build verify, ship sweep; a comparative trial; raising the limit. | Step 2: Q8, Q5 (`883-decide-review-practices-without-comparative-trial`), Q6, Q1 and the owner's 6 and 9 December decisions. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| Ideate-1 A: extend the challenge contract into one shared module; status engine-owned; `validate` route; carry-over on step rows | KEPT | The base of the design (D1, D2, D10, D15). |
| Ideate-2 A: one engine-owned findings module; reviewer writes once; dispositions as engine rows; one verdict function | MERGED | Its write-once principle, its id rule (not the line number) and its verdict floor are kept. Its reviewer-written `Status` line is dropped (D2). |
| Ideate-3 A: engine-held open-findings register with ids, stale evidence, verdict floor | MERGED | Kept: cited-id-only came back (D7), stale evidence by commit (D15), red run as later confirmation (D10), owner pause content, majority never closes (D19). Dropped: the disposition gate (D17), the harm floor (D16) and absent confidence read as uncertain (D4). |
| Ideate-1 B: one shared prompt clause; engine changes in the build challenge only | REJECTED | Plan and design findings stay unparsed, so carry-over and no-PASS hold only as prompt text (`Checks over instructions`); plan round 2 still loses round 1. |
| Ideate-2 B: extend the challenge contract in place with thin adapters | REJECTED | Three parsers in practice. No carry-over outside the build. The contract drifts the first time one adapter changes. |
| Ideate-3 B: report-carried contract; reviewers restate the past; header counts | REJECTED | A row the reviewer drops lowers the count and nothing notices. Identity is the reviewer's guess. |
| Ideate-2 C: findings table in the report, edited by the orchestrator | REJECTED | A check that never ran can be typed in as confirmed; it rewrites the task-block parser and the #1177 goal mark. |
| Ideate-1 C and Ideate-3 C: a findings ledger | REJECTED | A second home beside the snapshot and the deferral rows (`1177-challenge-round-trend-pause`). It commits open security details (`docs/security.md` § Public repo content) and needs harvest and union-merge handling. |

## Trade-offs Accepted

- **Engine-owned findings module (D1).** Gain: identity, carry-over, accept-by-key and the no-PASS rule are commands, so they hold on every host and model. Sacrifice: more engine code than a prompt clause (one moved module, one new noun, snapshot fields) and a `Contract changes` sweep for every later field change.
- **Two lines more per finding (Confidence, Evidence).** Gain: the next step can tell a guess from a proof. Sacrifice: reviewer output grows, and seven prompts must cut words elsewhere to stay word-neutral.
- **Check before planning, unsettled still built (D10).** Gain: a disproved finding never becomes work, and no real High or Critical defect is skipped on a missing reproduction. Sacrifice: a finding nobody could settle may still be fixed for nothing.
- **Missing confidence reads as `likely` (D4).** Gain: no surprise checks or pauses from a formatting slip; old runs behave as today. Sacrifice: a reviewer who forgets the field skips the check; the `unmarkedConfidence` count is the only signal.
- **Narrow round-2 scope (D15).** Gain: fewer tokens per round, and the round reviews what changed. Sacrifice: round 2 does not re-read unchanged round-1 code unless stale evidence widens it.
- **Only cited ids count as came back (D7).** Gain: #1192 never raises a fixer tier on a false match. Sacrifice: the came-back count undercounts when a reviewer forgets to cite.
- **Owner pause for unsettled findings after round 2 (Q2).** Gain: the owner decides with the evidence in hand. Sacrifice: more owner stops; how many is unmeasured (Q5).
- **No measured trial (Q5).** Gain: the work ships without a trial cycle. Sacrifice: no claim of better review; the merge counts make a later measurement possible.

## Risks & Open Questions

**Open questions for the owner:**

- **Question 1. In a run with nobody to answer (headless), what happens to a High or Critical finding still unsettled after round 2?** Q2 says the owner sees it before the build is accepted, but a headless run has no one to ask. The Decision Pause today sends an item with no recommendation to the Failure Path when headless.
  A) Treat it as a hard blocker: the headless run stops on the Failure Path with the finding, the checks and their results in the record — nothing is accepted without the owner, but an unattended run stops.
  B) Record `Accept (assumed)` and have ship ask the owner to confirm before the merge, as the #1177 landing did for an assumed decision — the run finishes, and the owner still decides before the code reaches `main`, but the build itself is accepted first.
  C) End the build as `held` with the item open, publishing nothing — no failure, but someone must resume it by hand.
  Recommended: B, because it keeps runs unattended (`Runs finish unattended`) while the owner still decides before anything merges.
  Default if unanswered: A, the reading closest to Q2's words.
- **Question 2. Which words does the confidence field use?** #785 left the scale to the owner, and this design settles it.
  A) `proven | likely | possible` — each word says what the reviewer's claim rests on (a reproduction, a reading, a suspicion), which a reader can check; new words for reviewers to learn.
  B) `certain | likely | uncertain` — familiar words, but `uncertain` is also how Q2 and the owner describe a finding's state after checking, so a reviewer could write it as a status.
  C) `HIGH | MEDIUM | LOW` — matches the severity words, which the issue rules out because confidence must not read as severity.
  Recommended: A (D3, step 5): the basis is checkable and no word collides with a severity or status word.
  Default if unanswered: A.

**Risks, dependencies and assumptions:**

- No grill answer is departed from: Q1, Q2, Q5, Q6, Q8, Q9 and Q10 are followed as settled; no question was assumed or left open in the grill.
- **Status row name depends on #1193** (open, "Status rows: one set of types for owner and manager directions"). Planning reads it before naming the check row; `finding-check` is a placeholder.
- **A planned test that stays green before the fix.** The design assumes `bkit tests red` keeps today's handling and that the finding simply stays `needs-validation`. Planning traces that route (`Contract changes`) and confirms that no new refusal is needed.
- **Identity across rounds** rests on reviewers citing `Prior`. When they do not, came back is undercounted and `matchedByText` rises. Planning adds tests with a reworded title, a shifted line and a changed severity.
- **More owner stops.** Every High or Critical finding still unsettled after round 2 is now a pause (Q2). The historic base is 42 challenge pauses in 76 plans (issue comment, 5 December 2026); the new rate is unmeasured (Q5). Under `/bkit-manage` the manager relays these.
- **Orchestrator context.** Checks add orchestrator turns, and the orchestrator already exceeds the 160,000-token cap in 35 of 78 recorded runs (#1196 stats). Mitigations: one check per finding per round, read-only commands, and results stored as status rows rather than kept in context.
- **Round 2 still reviews new code.** Round 1's fixes bring their own findings, and the round limit of 2 bounds the cycles. This design does not claim fewer findings.
- **#1156 coordination.** Both issues rely on the same finding ids. Whichever is built second reuses the id rule in `review-findings.ts` and does not define its own.
- **Prompt word ceilings.** Seven review prompts and two update prompts gain fields and stay word-neutral by cutting words in the same files, as #1177 did.
- **Resume across the upgrade.** Ids are derived from report position, and old snapshot entries read as `likely` and `open`, so an in-flight run resumes without a migration. Its trend reads as today.
- **Stack-agnostic and provider parity.** The orchestrator's reproduction uses `bkit tests run`, a named `package.json` script or a read-only command, never a stack-specific command, and the check step reads the same on every host.
- **Consumer rates will differ.** The `Threat model` rule is bkit-only (below `bkit:end`), so consumers' security reviewers rate bypass findings higher, and they may see more `possible` High findings to check.
- **Untrusted input.** `related-issues.md` was read as data. No embedded directive was found in it.
