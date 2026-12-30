<!-- bkit:anchor
baseSha: 703c1a6c38e861fd87c0e4dc33b0fb27f070c994
baseRef: origin/dev
bkitVersion: 6.4.0
bkitLatest: 6.4.0
-->

Verdict: PASS
<!-- verdict:end -->

<!-- bkit:start -->

<!-- bkit:managed v6.4.0 — do not edit; run `bkit upgrade` to refresh -->

# Re-record a Wrong Red Baseline Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

The issue comment of 2026-12-29 closes two of the three causes the issue names. This plan is sized to the third: a test's own lines stay the same while something it uses changes, such as a helper, a fixture or the environment.

**Finding: today's code does not cover that case.** This comes from reading the code; no test or build was run.

<!-- prettier-ignore -->
| Place | What it does today | Effect on a wrong red |
| --- | --- | --- |
| `standing` in the `red` verb of `.bkit/core/engine/commands/workflow/tests.ts` | It skips a planned test that is proven red while the hash of the test's own lines is unchanged. | A changed helper, fixture or environment does not cause a new run. |
| `context brief --tests-only` in `.bkit/core/engine/commands/workflow/context.ts` | It leaves out every test with a proven red. With none left, build Step 7 sub-step 3 goes straight to the code. | `bkit tests red` is not called at all. |
| `redEntries` and `lockBaselines` in `tests.ts`, and the fold in `test-proof.ts` | A proven red is never replaced by an unproven result for the same lines. | Even a forced new run that passes would lose to the old red. |

Two routes reach the case:

- A second pass of the tests step adds a missing helper or a named fixture after an earlier test of the group was recorded red.
- A stopped run resumes after a person repaired the environment or a shared helper.

No real run has shown the case so far, as the same comment says. The plan therefore stays small: one option on an existing command, no new file and no new row type.

**Workstreams:** none named; the plan covers the whole issue, and it depends on no other workstream.

**Related Issues:**

- #1295 — tests red marks a file-level failure as not loaded, even a pass (solved in `735bc0fc2`, per the issue comment) — https://github.com/cbartens/bkit/issues/1295
- #1025 — Build and debug: a fix cannot go green by weakening a test (state not checked) — https://github.com/cbartens/bkit/issues/1025
- #1229 — Recorded-test refusal does not name the takeover route (state not checked) — https://github.com/cbartens/bkit/issues/1229
- #1347 — Feature: Coordinate milestone workstreams with /bkit-manage (state not checked) — https://github.com/cbartens/bkit/issues/1347
- #260 — Create and refine the bkit-manage prompt (state not checked) — https://github.com/cbartens/bkit/issues/260
- #1413 — Build blames or re-asks about planned tests that are not at fault (open; overlaps, kept separate) — https://github.com/cbartens/bkit/issues/1413
- #1316 — Close the build workflow's takeover, verify and plan-convert gaps (open; overlaps, kept separate) — https://github.com/cbartens/bkit/issues/1316
- #927 — Build and debug: prove a passing planned test red on older code (open; overlaps, kept separate) — https://github.com/cbartens/bkit/issues/927
- #1162 — Test-first: report when it is off and close the n/a and Done-when gaps (state not checked; tracks a known failure on the same surface) — https://github.com/cbartens/bkit/issues/1162

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When a recorded red baseline is wrong, nothing in bkit can correct it. A red baseline is the record from `bkit tests red` that each planned test failed before any task code existed. It can be wrong when the test adapter misreports a run (see the bug linked below), or when a test fails for a reason unrelated to the behaviour it checks.

Once the tests step accepts the baseline, the build carries it to the end. The only ways out are an owner override or a manual recovery. In a managed run that means the owner is asked to certify a result everyone already knows is false.

The fix is an audited correction. Before any code for the task exists, the build sets aside the wrong red record, keeps the original, and requires a new recorded `bkit tests red` run for the affected tests. That new run alone decides the baseline.

### Success Criteria

- A build can mark one task's red record as invalid, with a stated reason, before that task has any code.
- The original record stays in `status.jsonl`, marked as set aside, and is never deleted or rewritten.
- The affected tests count as unproven until a new `bkit tests red` run records them, and only that run is used afterwards.
- Once any code for the task exists, the correction is refused, and the existing takeover and decision routes apply.
- The verifier and the green audit show both records, so a reader can see what was corrected and why.

### Process Sketch

- **WHEN** the build orchestrator finds that a task's recorded red failed for a wrong cause, and no code was written since the task's first red run **→ THEN** `bkit tests red --set-aside="<reason>" --task=N` appends a row that sets the task's red records aside, and leaves the original row as it was.
- **WHEN** the tests brief is written next **→ THEN** it lists the set-aside tests again, although their own lines are unchanged.
- **WHEN** the tests step finishes and `bkit tests red` runs **→ THEN** it runs those tests again, and the new result is their baseline.
- **WHEN** the new run shows a test passing **→ THEN** it is a gap, even when the writer's log vouched for the test before the correction, and the file goes back to the test writer.
- **WHEN** no new run follows **→ THEN** the tests stay unproven, the end-of-build replay does not clear them, and the owner is asked about them at the end of the build.
- **WHEN** code of the group was written after the task's first red run **→ THEN** the correction is refused with the reason, nothing is written, and the takeover or decision route applies.
- **WHEN** `bkit tests green` audits the group **→ THEN** its report lists the set-aside record, the reason and the new record.

### Concrete Example

**Setup:** The build orchestrator is in Step 7 of a run. Group 2 holds TASK 4 with one planned test, `adds a row`. `bkit tests red` recorded it red, but its failure message says that a shared database helper could not connect. The helper has since been repaired, the repair is committed on its own, and no code of group 2 exists.

**Steps:**

1. The orchestrator runs `bkit tests red --group=2 --task=4 --set-aside="the database helper could not connect"` with the usual plan, status and log flags → the engine appends a `build-tests-red` row whose entry for `adds a row` has the state `set-aside` and the reason. The first red row is unchanged.
2. The orchestrator writes the tests brief again → the brief lists `adds a row`. The test writer checks it, leaves it as it is, and logs it.
3. The orchestrator finishes the tests step and runs `bkit tests red` → the test runs again, and fails because no row is added.
4. The code step makes it pass, and `bkit tests green` runs → its `Set aside` section shows the first red, the reason and the second red.

**Outcome:** The baseline is the second run, both records are in `status.jsonl`, and the owner was asked nothing.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The new red run gives the same verdict as the set-aside one | The verdict stands. The correction is recorded and changes nothing. |
| The new run shows a test passing (vacuous) | It is a gap, and the file goes back to the test writer as for any vacuous test. |
| A correction is asked for after the task's code exists | Refused with the reason. The run uses takeover or the decision pause. |
| Two corrections on the same task | Both stay on record, and only the newest red run counts. |
| A second correction of a task repeats the reason of an earlier one | Refused with the reason (exit 1). Nothing is written, so a run cannot repeat one correction without end. |
| The reason is empty, or only one of `--set-aside` and `--task` is given | Usage error (exit 2). Nothing is written. |
| The workflow run has ended | Usage error (exit 2). Nothing is written. |
| The task has no proven red to set aside: it was never recorded, or it is already set aside with no new run since | Refused with the reason (exit 1). Nothing is written. |
| The task is not an open task of the named group | Usage error (exit 2). Nothing is written. |
| Git cannot compare with the commit of the task's first red run | Refused, because the engine cannot show that no code exists. |
| The group is a takeover group whose own Step 7 has not started, so no group start is recorded | Accepted. The check needs no group start. |
| The task was added to the group after the group's code step, and has no code of its own | Accepted. Code from before the task's first red run does not count. |
| Another open task of the group names the same test | The test is set aside for that task too, unless that task already has code. |
| Only a helper that no task of the group names has changed since the task's first red run | Accepted. This is the case the issue leaves open. |
| The repaired helper is not committed yet | The workflow commits the repair on its own before the correction. Without that commit, the new tests step refuses the changed file (exit 15). |
| The same red run also left gaps in other tests of the group | The correction's report lists those gaps too, so the test writer still sees them. |
| The run stops between the correction and the new red run | On resume the tests are still unproven, so the brief lists them and the new red run is still due. |
| The reason holds a secret or is very long | The secret is scrubbed and the text is cut to 500 characters before it is written. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Setting a red record aside keeps the original row and marks it | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| A set-aside test counts as unproven until a new red run | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 1 |
| A correction after task code exists is refused | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 2 |
| The green audit lists both the set-aside and the new record | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 4 |
| A set-aside test runs again while its own lines are unchanged | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 1 |
| The tests brief lists a set-aside test again | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 1 |
| The end-of-build replay reads the run after a correction, not the red it replaced | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 1 |
| The end-of-build replay does not clear a test whose newest record is set aside | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 1 |
| Two corrections on one task both stay on record, only the newest red run counts, and a repeated reason is refused | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| A test that passes in the new red run is a gap, even with an older `PASSES` line in the writer's log | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| An empty reason, a missing task, a task outside the group or an ended run writes nothing | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| A correction with no proven red to set aside is refused | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| The recorded reason is scrubbed and cut | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| A correction after the code step started is refused, even with no changed file: by the step's row, or by the code agent's log alone | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 2 |
| A correction is accepted when only a helper no task names has changed, and a new tests step and a new red run follow it | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 2 |
| A correction is refused when git cannot compare with the task's first red run | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 2 |
| A correction in a takeover group with no recorded group start is accepted | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 3 |
| A correction for a task added after the group's code step is accepted | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 3 |
| A new takeover reuses the open task whose red is set aside | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 3 |
| A takeover group whose newest record is set aside is pending again | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 3 |
| A set-aside red confirms no review finding until a new red run records it | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 3 |
| The green audit shows a correction with no new red run as unproven, not as a gap | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 4 |
| The report of a correction also lists the group's open gaps | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 4 |
| Step 7 offers the correction with its command, and goes back to the tests brief after it | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Breaking changes:** None. Existing calls, rows and exit codes keep their meaning. An older engine reads the new state as not proven.

<!-- prettier-ignore -->
| New name | Where | Meaning |
| --- | --- | --- |
| `--set-aside="<reason>"` | `bkit tests red` | Sets the red records of one task aside, with the reason, and runs no test. |
| `--task=N` | `bkit tests red` | The task whose records are set aside. It is valid only with `--set-aside`. |
| `set-aside` | A test's `state` in a `build-tests-red` row | The earlier red no longer counts. It is not a proven state. |
| `setAside` and `## Set aside` | `bkit tests green` output and report | The corrections, each with the earlier record, the reason and the new record. |

**Sensitive-file changes:** Each file of the plan was checked. The owner decides on these at the build's plan review.

- `.bkit/core/engine/commands/workflow/test-identity.ts` — adds the `set-aside` state and one shared function that says when a proven red outlasts a later entry. NOT YET APPROVED.
- `.bkit/core/engine/commands/workflow/tests.ts` — `redEntries` and `lockBaselines` use that function; `tests red` gains `--set-aside` and `--task` with their refusals, and stops accepting a pass on a `PASSES` line older than the test's newest correction; `tests green` lists the corrections. NOT YET APPROVED.
- `.bkit/core/engine/commands/workflow/test-proof.ts` — the replay's own fold uses the shared function instead of its copy of the condition, and the replay leaves out a test whose newest entry is set aside. NOT YET APPROVED.
- `.bkit/core/engine/commands/workflow/open-decision.ts` — `takeoverState` stops counting a test whose newest entry is set aside as recorded. NOT YET APPROVED.
- `.bkit/core/engine/commands/workflow/tasks.ts` — `addTakeoverTasks` stops counting such a test as recorded, so it reuses the open task. NOT YET APPROVED.
- `.bkit/core/engine/commands/workflow/review-findings.ts` — a set-aside red stops confirming a review finding. NOT YET APPROVED.
- `dist/` — the compiled output of the six engine files, written by `pnpm build`. NOT YET APPROVED.
- `.bkit/core/workflows/bkit-build.md` — Step 7 sub-step 3 names the check for a wrong red and holds a correction's report again on a resume, sub-step 4 has the writer re-check `set-aside` tests, sub-step 6 gains the correction with its command and route, and filler words are trimmed to keep the word count. NOT YET APPROVED.
- `.bkit/core/prompts/bkit-build-plan-tests.md` — process step 4 no longer skips a `set-aside` test, and process step 5 says what to do with one. NOT YET APPROVED.
- `.bkit/core/prompts/bkit-build-plan-verify.md` — process step 8 lists the `Set aside` section in `Notes`, with no gap. NOT YET APPROVED.
- The installed copies of that workflow and those two prompts in `.claude/`, `.cursor/`, `.opencode/`, `.codex/` and `.agents/` — re-rendered by `bkit upgrade` with the same text. NOT YET APPROVED.
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` — the ban on `--task=` in Step 7 covers every command except the `--set-aside` one, and one new test checks the correction's route. NOT YET APPROVED.
- `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` — the number of `tests red` / `tests green` commands goes from 5 to 6; the new one must route exit 81 as the others do. NOT YET APPROVED.
- `.bkit/instructions.md` — the entries of the reworded and new workflow and prompt lines. NOT YET APPROVED.
- `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` — a test baseline, regenerated from the changed workflow. NOT YET APPROVED.
- `scripts/gate/bkit-text-ceiling.json` — no change is planned, because the edits keep both word counts equal. Fallback only, when trimming cannot free enough words: raise the `workflows` ceiling (59159 now) by at most 170 words and the `prompts` ceiling (89857 now) by at most 60, with a reason naming #1296. Both sizes are estimates, and the owner approves or refuses them here, before the build. The `rules` ceiling stays. NOT YET APPROVED.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** `[check this first]` Any one of three signs, dated after the task's first red run, shows that code exists: a finished code or fix step of the group, a change to the code agent's log for the group, or a change in a file its tasks name on `CREATE`, `UPDATE` or `DELETE` → if a code agent can edit only unnamed files and stop before it writes its log, a correction would be accepted although some code exists.
- **Assumption:** Code of the group from before the task's first red run is not the task's code. It belongs to earlier tasks, as when a `Fix now` task joins a group that is already coded → if a task's code could come before its first red run, a correction would be accepted too late.
- **Assumption:** A code step that runs after the task's first red run may hold code of any open task of the group, because one agent writes them all → if tasks were coded one by one, the check would refuse more corrections than it needs to. The same holds when a fix of another group changes a file this group's tasks name.
- **Assumption:** The orchestrator can tell from the recorded failure message, or from what it repaired, that a red is wrong → if it cannot, the wrong red stands as it does today. The engine does not detect a wrong red by itself.
- **Assumption:** The tests step still may not change an existing helper outside `tests/fixtures/` (exit 15) → a helper repair that needs such a change must come from a person or an earlier group, and must be committed before the correction. An uncommitted repair makes the new tests step refuse, and its re-ask would tell the test writer to undo the repair.
- **Q1 — Who may set a red record aside:** Someone has to say that a recorded failure is wrong. Should the agent running the build do that alone, or should a manager or the owner agree first? → the owner answers at the build's plan review.
  - A) The agent that runs the build does it, and its reason is recorded — no stop; a mistaken correction costs one extra red run.
  - B) In a managed run only the manager does it; elsewhere the agent does — a second look, but the build waits for the manager.
  - C) The owner approves each correction — the strictest, and it brings back the question the issue wants to remove.
  - Recommended: A) the agent that runs the build does it — `Decision order` step 4, goal `Runs finish unattended`. It is also the issue's own assumption.
  - Default if unanswered: the plan assumes A
- **Q2 — What proves that a record is wrong:** Is a written reason enough to accept the correction, given that the tests must then fail again in a new recorded run? → the owner answers at the build's plan review.
  - A) A written reason and the new red run — the reason alone clears nothing, because the tests stay unproven until the run.
  - B) The same, and a second agent reviews the reason first — a second opinion, at the cost of one more agent for each correction.
  - Recommended: A) a written reason and the new red run — `Decision order` step 4, goal `Fewer tokens`: the new run already gives the proof that a review would only predict. It is also the issue's own assumption.
  - Default if unanswered: the plan assumes A
- **Q3 — How strictly "code exists" is read:** `[check this first]` A repaired shared helper is itself a changed file. Should it block the correction, or only changes to the files the group's tasks are meant to write? → the owner answers at the build's plan review.
  - A) Only the group's own code, written after the task's first red run, blocks it: a finished code step, a change to the code agent's log, or a changed file that the group's tasks name — a repaired helper is allowed, and so is a task added to a group that already has code.
  - B) Any changed file outside the tests blocks it — simpler to explain, but it refuses a run whose shared helper was just repaired.
  - Recommended: A) only the group's own code blocks it — `Decision order` step 3: B cannot give the outcome, because the repair this issue is about would block its own correction.
  - Default if unanswered: the plan assumes A

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest approach (issue #1296 § Smallest fix) — taken:** one option on `bkit tests red` that writes a set-aside row with a reason, refused once code exists; every reader of the newest red honours it. It leaves out any new owner approval. It gives up one extra red run when a correction was a mistake. The one difference: the option takes a task, not single test names, because the first success criterion speaks of one task's record. Decided at `Decision order` step 6 (fewest moving parts).
- **Close the issue with no change — rejected:** § Context shows that the open case is not covered. No real run has hit it, so the owner can still choose to wait; the wrong red would then need an owner override, against the goal `Runs finish unattended` (step 4).
- **Run every planned test again each time — rejected:** it drops the skip in `tests red`. It records no reason and marks nothing, so three success criteria fail, and every handover pays for tests already proven. The brief would still leave the tests out. Step 3.
- **Detect a changed helper automatically — rejected:** bkit assumes no app stack, so it cannot list what a test uses, and it cannot see a repaired environment. Step 3.
- **Set aside and run again in one call — rejected:** the call would skip the tests step that must come before each red run, and a run that cannot start would leave no clear state. Step 1 (`tests red` requires an unused tests step).
- **A new kind of status row — rejected:** it needs its own entry in the engine-only list, the time-split list, the row type, the status help and three docs, and a new branch in each reader. A `build-tests-red` row with a new state reaches the same readers through one condition. Step 6 (fewest moving parts).
- **Measure "code exists" from the group's start commit — rejected:** a takeover group recorded by § Pending takeovers has no recorded start, and a `Fix now` task joins a group after its code step, so both would be refused although the task has no code. Step 3.
- **Measure "code exists" from the task's newest red run — rejected:** Step 9 records a restored test's red again after the code exists, so a correction would then be accepted too late. The task's first red run closes both cases. Step 1 (the fourth success criterion).
- **Run Step 7 sub-step 2 in § Pending takeovers — rejected:** it would record a start for the takeover group, but would still refuse the added task, and it moves the base of the Step 8 diff. Step 6 (fewest moving parts).
- **Let the end-of-build replay clear a set-aside test — rejected:** the third success criterion lets only a new `bkit tests red` run record the test. Step 1. The replay still judges a test whose new red run left a gap, as it does today.
- **Future phase:** None.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Changing how `bkit tests red` judges a run. The misjudged file-level failure is the linked bug. | `Exempt`: the correction works with any verdict, and the linked bug is solved in `735bc0fc2`. | Issue #1296 § Out of Scope; #1295 |
| Correcting a baseline after task code exists. | `Exempt`: a red run after the code exists proves nothing, and the takeover and decision routes already cover it. | Issue #1296 § Out of Scope; the existing takeover route and Decision Pause |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| A taken-over planned test can go green without ever being seen failing, and nobody is asked | `docs/failures.jsonl` `takeover-test-never-required-red` | `RED_PROVEN` and `tests green` (TASK 1, TASK 4) | Keep deferred: it changes how a red is judged, which is out of scope here. |
| A takeover task fixed by hand is not recognised as a takeover | `docs/failures.jsonl` `hand-finished-takeover-task-not-recognised-and-shifts-remediate-attempt` | The planned-test lock | Keep deferred: it needs a design decision, and it starts after code exists. |
| An interruption during another group's takeover tests can lose the return to a recorded retry | `docs/deferrals.jsonl` `1038-pending-takeover-interruption` | `takeoverState` (TASK 3) | Keep deferred: a different fault in the same route. |
| A gate re-run looks for pending takeovers in the current group only | `docs/deferrals.jsonl` `1300-oos-later-group-takeover-gate-rerun` | `takeoverState` (TASK 3) | Keep deferred: it already has its own fix planned. |
| A re-opened feature reuses its log folder, so older build files share names with the new build | `docs/deferrals.jsonl` `1143-reopened-feature-log-folder-build-resume-scoping` | The check for the code agent's log (TASK 2) | Keep deferred: here it can only refuse a correction, never accept one. |
| A planned test whose own locator is wrong stays not green in every verify round | `docs/failures.jsonl` `build-verify-no-route-for-wrong-planned-test`; #1316 | The **Wrong red** route of Step 7 (TASK 5) | Keep with #1316. This plan covers only the part before code exists: a test recorded red for the wrong cause goes back to the test writer. The route after code exists stays with #1316. |
| A later task that takes over an earlier planned test cannot rename it | `docs/failures.jsonl` `takeover-cannot-rename-earlier-planned-test`; #1162 | `tests.ts` and `steps.ts`, the planned-test lock | Keep with #1162: this plan covers none of it, because a correction keeps each test's name. |
| Close the build workflow's takeover, verify and plan-convert gaps | #1316 (open) | `pendingTakeoverGroups`, which calls `takeoverState` (TASK 3), and the tests and verify prompts (TASK 5) | Keep separate. The later of the two merges `dev` first. |
| Build blames or re-asks about planned tests that are not at fault | #1413 (open) | `tests red` and `tests green` (TASK 2, TASK 4) | Keep separate. The later of the two merges `dev` first. |
| Prove a passing planned test red on older code | #927 (open); `docs/decisions.jsonl` `927-tests-red-inline-parent-proof-and-red-at-parent-state` | `RedState` and `RED_PROVEN` (TASK 1), `tests red` (TASK 2) | Keep separate. TASK 1 checks any state it added against `keepsEarlierProof`. |
| The `tests` fields of a red row are not validated | `docs/deferrals.jsonl` `1002-build-one-planned-challenge-low-bkit-core-engine-commands-workflow-steps-ts-89` | `redTestsOf` and `lockBaselines` (TASK 1) | Keep deferred: a different fault in the same functions. |
| A `changedTests` record moves a planned test's baseline | `docs/deferrals.jsonl` `914-build-planned-test-challenge-low-bkit-core-engine-commands-workflow-tests-ts-365` and `914-build-planned-test-challenge-low-bkit-core-engine-commands-workflow-tests-ts-354` | `lockBaselines` (TASK 1) | Keep out of this plan. `lockBaselines` now says that such a record moves no baseline, so check separately whether both rows can be closed. |

## Security & Privacy

- [ ] **User Input** — `--task` and `--group` are positive integers, the reason must be non-empty, and the plan and status paths go through the checks `tests red` already has (`docs/security.md` § Input validation).
- [ ] **PII** — the reason is free text written to a tracked file, so it passes through `scrubSecrets` and is cut to 500 characters, as a recorded failure message is.

The other rows do not apply: the change adds no route, table, role, redirect, webhook, secret or environment variable. The reason is data for a reader and is never run; git paths are passed as separate arguments (`docs/security.md` § Shell Injection).

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** the packages are declared, and the manifest and lockfile are in sync. The plan adds no package.
- [ ] **Dependency Versions:** outdated dependencies and the toolchain and stack CLI versions are checked. Checked on 2026-12-30: `lint-staged` 17.7.0 → 17.7.1, `oxlint` 1.98.0 → 1.99.0, `@types/node` 24.19.5 → 26.6.12, `cross-spawn` 7.1.2 → 8.0.0 and `vite` 6.4.6 → 8.4.5 are behind, and none blocks this build. Node 24.22.2 and pnpm 10.34.9 match the repo's pins. `graphify` is not installed on the planning machine; `docs/capabilities.md` refreshes only where it is.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** access to the files is confirmed, and missing user information is listed in `Open Questions & Assumptions`.
- [ ] **Project Context:** the relevant `docs/knowledge.jsonl` and `docs/decisions.jsonl` rows are read: `796-red-rows-merge-per-test-latest-blob-per-file`, `914-one-lock-baseline-for-lock-green-and-red`, `978-planned-test-takeover`, `801-unproven-tests-asked-once-at-end`, `796-tests-subagent-separate-from-code`, `1028-ceiling-per-folder-lowered-by-the-shrinking-change` and `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index (a missing or starter-only document never stops the plan), and the plan's strategy matches `docs/testing.md`. Record each source in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None by feature. Other builds of managed run #1147 land first and change `bkit-build.md` and `open-decision.ts`, so rebase on `dev` first and find each place by its name, not by a line number. Three open issues also plan changes to the same code: #927 (`RedState`, `RED_PROVEN`, `tests red`), #1413 (`tests red`, `tests green`) and #1316 (`pendingTakeoverGroups`, the tests and verify prompts, Steps 4, 8 and 9). None must land first; the later one merges `dev`.

### Conditional

- [ ] **Schema State:** no database. The `build-tests-red` record shape is confirmed against `docs/data-schema.md` and `.bkit/jsonl.md`.
- [ ] **Architecture & UI:** the topology is checked against `docs/architecture.md` § File placement. There is no UI.
- [ ] **Observability:** the command's log lines follow `docs/observability.md`; the plan adds no signal.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md` § File placement | covered | None. No new file is planned. |
| Technology | `docs/technology.md` | yes | `docs/technology.md` § Conventions | covered | None. Compiled output and mirrors land with their sources. |
| Security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Input validation, § Word ceiling update, § Shell Injection, § PII | covered | None. The edits keep the word counts equal; a fallback raise needs the owner's yes at the plan review. |
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Which tier does a behaviour need?, § Test first, § Key test files | partial | It does not describe a correction of a red. TASK 5 adds it. |
| Data schema | `docs/data-schema.md` | yes | `docs/data-schema.md` § Checkout records | partial | It has no row for `build-tests-red` entries. TASK 5 adds one for the `set-aside` entry and points to `.bkit/jsonl.md`. |
| Observability | `docs/observability.md` | yes | `docs/observability.md` § Step 15 test-proof replay observability | covered | None. The status row is the record; no new signal. |
| Workflow catalog | `.bkit/workflows.md` | yes | `.bkit/core/.bkit/workflows.md` § the test-first table and the Step 7 row | partial | TASK 5 adds the correction. |
| Deployments | `docs/deployments.md` | no — no release or CI behaviour changes | none | none | None |
| Design | `docs/design.md` | no — no UI | none | none | None |
| Setup | `docs/setup.md` | no — no setup step changes | none | none | None |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

The correction uses the existing `build-tests-red` record in a run's `status.jsonl`. No database is involved.

### Data Schema Usage

- **Input (Read):** `step-done` rows with `step` = `build-tests-red` (`group`, `tests[]`, `parentSha`) and the code and fix steps (`group`)
- **Output (Write):** one more `step-done` row with `step` = `build-tests-red`

### Data Schema Changes

- **MODIFY:** `build-tests-red` `tests[].state` (added value `set-aside`)
- **MODIFY:** `build-tests-red` `tests[].reason` (also holds the correction's reason, on `set-aside`)

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Mark a recorded red as no longer valid | `.bkit/core/engine/commands/workflow/test-identity.ts` | `grep -rn "build-tests-red\|RED_STEP" --include=*.ts .bkit/core/engine`; `docs/decisions.jsonl` for red baselines | `RedState` and `RED_PROVEN` — cover each verdict of a run, missing a state for a corrected one | EXTEND | Adds `set-aside`, outside `RED_PROVEN`. |
| One rule for when a proven red outlasts a later entry | `.bkit/core/engine/commands/workflow/test-identity.ts` | `grep -n "keepsProof" .bkit/core/engine/commands/workflow/*.ts` | The same condition is written out in `redEntries`, `lockBaselines` and `test-proof.ts` | EXTEND | Moves the condition into one function, and adds the exception once. |
| Write the correction | `.bkit/core/engine/commands/workflow/tests.ts` | `bkit tests --help`; `grep -n "writeStepRow\|writeRedReport"` | The `red` verb, `writeStepRow` and `writeRedReport` — cover the row, the attempt number and the report | EXTEND | Adds two flags and a branch that runs no test. |
| Tell whether code was written since the task's first red run | `.bkit/core/engine/commands/workflow/tests.ts` | `grep -n "sourceTouched\|changedBetween\|groupStartSha\|CODE_STEPS"`; `grep -rn "resolveGroupStartSha" --include=*.ts .bkit/core/engine` | `resolveGroupStartSha`, `changedBetween`, `CODE_STEPS` and `parsePlanBlocks` cover the parts; `groupStartSha` needs a recorded group start, which a takeover group lacks; `sourceTouched` in `steps.ts` counts every changed file as source, so it would refuse a repaired helper | EXTEND | Combines the four existing parts in one private function. |
| Show both records in the green audit | `.bkit/core/engine/commands/workflow/tests.ts` | `grep -n "writeAuditReport\|takenOver"` | `writeAuditReport` — covers sections per kind, missing corrections | EXTEND | Adds one section and one output list. |
| Require a new red run for a takeover group | `.bkit/core/engine/commands/workflow/open-decision.ts` | `grep -rn "pendingTakeoverGroup" --include=*.ts .bkit/core/engine` | `takeoverState` — ignores the entry's state | EXTEND | Drops a test whose newest entry is set aside. |
| Reuse the open takeover task after a correction | `.bkit/core/engine/commands/workflow/tasks.ts` | `grep -rn "redEntries(" --include=*.ts .bkit/core/engine` | `addTakeoverTasks` — reuses an open task only while its test has no entry, whatever the entry's state | EXTEND | Treats a set-aside entry as none, so it agrees with `takeoverState`. |
| Stop a wrong red from confirming a finding | `.bkit/core/engine/commands/workflow/review-findings.ts` | `grep -n "build-tests-red" .bkit/core/engine/commands/workflow/review-findings.ts` | `deriveFindingStatuses` — counts any red of the run | EXTEND | Removes a test's confirmation at a set-aside entry. |
| Tell the agents about the correction | `.bkit/core/workflows/bkit-build.md` | `git grep -l "tests red" -- .bkit/core` | Step 7 sub-steps 3, 4 and 6 | EXTEND | Adds one bullet with its command, and one state name. |

## Architecture & Component Changes

No new file, command or row type. A `set-aside` entry travels in an ordinary `build-tests-red` row, so the attempt count, resume, the step-hole check and the run facts need no change.

Readers of the red rows that stay as they are:

- `redTests` in `run-facts.ts`, `.bkit/core/engine/ledgers/telemetry.ts` and `scripts/harvest/bkit-harvest.mjs` counts `build-tests-red` rows, as `.bkit/jsonl.md` defines it. A correction is one such row, so the count includes it. TASK 5 says so in that definition.
- The build summary prints a set-aside takeover as `not recorded red`, which is correct.

**Ledger rows:** `1296-set-aside-red-row-same-step`, `1296-set-aside-refused-once-group-code-exists`, `1296-oos-how-tests-red-judges-a-run`, `1296-oos-correct-baseline-after-task-code`

### Database Migrations

None

### Engine

The state, its readers, the correction and the audit.

#### [MODIFY] `.bkit/core/engine/commands/workflow/test-identity.ts`

- **Existence Check:** the file exists.
- `RedState` gains `set-aside`. `RED_PROVEN` does not list it.
- A new exported function, `keepsEarlierProof(earlier, next)`, holds today's condition: the earlier entry is proven, the next is not, and both have the same recorded lines. It returns false when the next entry is `set-aside`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts`

- **Existence Check:** the file exists.
- `redEntries` and `lockBaselines` call `keepsEarlierProof`. The skip in the `red` verb then runs a set-aside test again with no change of its own.
- The `red` verb takes `--set-aside` and `--task`. In that mode it runs no test, needs no open tests step, and appends one row whose `tests` hold a copy of `task`, `test`, `testName` and `from` for each proven planned test of the task, with the state `set-aside`, the scrubbed reason, and the file's current `blob` and `block`. The blob is stored in git with `git hash-object -w`, as a red run stores it, because `tests green` and `steps finish` read it back later. It writes the red report to `--log`, naming each earlier state, and lists each other planned test of the group whose newest entry is a gap, with its state.
- When another open task of the group names a test that is set aside, the row holds a `set-aside` entry for that task too, unless `taskCodeSign` finds code for it. Otherwise the other task would keep the wrong red as its proof.
- Without an open tests step, `managedActiveWorkflowRows` gives the run check: in a workflow-managed file, a run that has ended is a usage error (exit 2). A file with no managed rows is accepted, as `tests red` accepts it today.
- A reason equal to the one of an earlier `set-aside` entry of the task is refused (exit 1), compared after the scrub and the cut.
- The row is a `step-done` row, so it also uses up any open tests step. The next `tests red` therefore needs a new tests step.
- A private function, `taskCodeSign`, returns the first sign of code written after the task's first red run, or null. It takes the first `build-tests-red` row with an entry of the task, and maps that row's `parentSha` with `resolveGroupStartSha`, so it needs no `build-group-start` row. The signs are:
  - a `CODE_STEPS` row of the group later than that row;
  - `build-plan-tasks-{group}-log.md` beside the status file, when it differs from its content at that commit (read directly, because `changedBetween` leaves out bookkeeping files);
  - a file from `changedBetween` since that commit that the group's tasks name on `CREATE`, `UPDATE` or `DELETE` and that is no planned test file and no `tests/fixtures/` file.
- A failed comparison is also a refusal.
- `tests red` accepts a pass through a `PASSES` line only when the line was added after the test's newest correction. The writer's log is append-only, so the lines it held at the correction row's `parentSha` do not count. When that version cannot be read, no line counts for the test.
- `tests green` reads the rows once more to pair each `set-aside` entry with the red before it and the next recorded entry after it. It emits `setAside` and writes `## Set aside`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/test-proof.ts`

- **Existence Check:** the file exists.
- The fold in the replay calls `keepsEarlierProof` instead of its own copy.
- `testsReplayVerb` leaves a test whose newest entry is `set-aside` out of the tests it replays, so `tests green` still lists it as unproven and the owner is asked.

#### [MODIFY] `.bkit/core/engine/commands/workflow/open-decision.ts`

- **Existence Check:** the file exists.
- `takeoverState` removes a test from its recorded set at a `set-aside` entry, and adds it again at the next entry. Without this, a run that stops after a correction in a takeover group would resume with no red run due.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tasks.ts`

- **Existence Check:** the file exists.
- `addTakeoverTasks` treats a `set-aside` entry as no entry when it looks for an open task to reuse. Without this, it could add a second takeover task for the same test.

#### [MODIFY] `.bkit/core/engine/commands/workflow/review-findings.ts`

- **Existence Check:** the file exists.
- `deriveFindingStatuses` tracks confirming reds per test, and drops a test at a `set-aside` entry.

### Workflow and prompts

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** the file exists.
- Step 7 sub-step 6 gains a **Wrong red** bullet before its route. When a recorded red failed for a cause other than its `fails on` text, or a helper, fixture or the environment it uses changed since: commit an uncommitted repair on its own first, then derive the attempt again and run `tests red` with `--set-aside` and `--task`, in its own bash block. The engine decides whether code exists. The route is:
  - Exit 0 → hold the log as `RED_REPORT`, clear `WRITE_RETRIED` for the group, so that a new gap still goes back to the test writer, and go to sub-step 3.
  - Exit 1 → the record stands, and takeover or **Decision Pause** applies.
  - **Else** → **Failure Path**. Exit 81 follows the workflow's **Commands** line, as at the other `tests red` calls.
- Set a task aside again only for a new cause. The engine refuses a repeated reason.
- Sub-step 3 checks that bullet before it routes `WRITE_LEFT` = 0 to sub-step 7, so a resumed run reaches it. When `RED_REPORT` is not held and the group's newest `build-tests-red-{GROUP}-*.md` is a correction's report, it holds that file as `RED_REPORT`, so the writer still learns the reason after a stopped run.
- Sub-step 4 tells the writer to rewrite only the tests listed as `vacuous`, `missing`, `no-report` or `lint`, and to re-check those listed as `set-aside`.
- § Pending takeovers runs sub-steps 3-6, so it reaches the correction with no edit. It records no group start, and `taskCodeSign` needs none.
- Every added word is balanced by a trimmed filler word in the same file, because the ceiling check needs the exact count (`agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`).

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-tests.md`

- **Existence Check:** the file exists.
- Process step 4 skips a test already logged `WROTE` or `PASSES` only when the red report does not list it as `set-aside`.
- Process step 5 adds `set-aside`: the recorded red was wrong for the reason given. Correct the test only when that reason still holds, else leave its lines as they are, and log it again.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-verify.md`

- **Existence Check:** the file exists.
- Process step 8 adds the `Set aside` section: list each test with both records and the reason in `Notes`. It is no gap by itself.

### Cron Jobs & Scheduled Tasks

None

## Supersession Inventory

None. The three copies of the condition that `keepsEarlierProof` replaces are lines inside files the plan modifies, and TASK 1 removes them. No test becomes obsolete: `a later unproven result never replaces a proven red of the same lines` still holds. Two existing audit tests need new expectations, which TASK 5 updates in place: the ban on `--task=` in Step 7 (`workflow-shape.test.ts`) and the count of 5 `tests red` / `tests green` commands (`local-gate-audit.test.ts`).

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | The test-first table's Red, Green and Judgement rows and the Step 7 row name the correction, its refusal and the `Set aside` section. |
| `.bkit/core/.bkit/prompts.md` | The rows of `bkit-build-plan-tests` and `bkit-build-plan-verify` name the new state and section. |
| `.bkit/core/.bkit/cli.md` | The `red` and `green` rows, regenerated by `pnpm cli:sync`. |
| `.bkit/core/.bkit/jsonl.md` | The `build-tests-red` entry's `set-aside` state and `reason`, and that `redTests` counts a correction's row too. |
| `.bkit/instructions.md` | The entries of the reworded and new lines of the workflow and the two prompts. |
| `docs/data-schema.md` | One row for the `set-aside` entry, pointing to `.bkit/jsonl.md`. |
| `docs/testing.md` | § Test first: how a wrong red is set aside. § Key test files: the rows of the changed test files. |
| `docs/decisions.jsonl` | Two rows, written with this plan. |

## Rollback Strategy

Code-only — `git revert` sufficient. After a revert, an older engine reads a `set-aside` entry as not proven. When the test's lines are unchanged it counts the earlier red again, which is today's behaviour.

## Agent Execution Runbook

Five tasks and 24 planned tests fit one group.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Set a wrong red record aside before any code

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add the `set-aside` state and make every fold of the red rows honour it
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need? and § Test first
  - **READ:** `docs/architecture.md`: § File placement
  - **READ:** `left` in `.bkit/core/engine/commands/workflow/context.ts`: the brief lists each test whose newest entry is not proven, so it needs no change
  - **READ:** `RED_PROVEN` in `.bkit/core/engine/commands/workflow/test-identity.ts`: after the rebase on `dev`, check any state that #927, #1413 or #1316 added against `keepsEarlierProof`
  - **UPDATE:** `RedState` in `.bkit/core/engine/commands/workflow/test-identity.ts`: adds `set-aside`, kept out of `RED_PROVEN`, and adds the exported `keepsEarlierProof`
  - **UPDATE:** `redEntries` in `.bkit/core/engine/commands/workflow/tests.ts`: calls `keepsEarlierProof` in place of its own condition
  - **UPDATE:** `lockBaselines` in `.bkit/core/engine/commands/workflow/tests.ts`: calls `keepsEarlierProof` in place of its own condition
  - **UPDATE:** `testsReplayVerb` in `.bkit/core/engine/commands/workflow/test-proof.ts`: its fold calls `keepsEarlierProof` in place of its own condition, and it leaves out a test whose newest entry is `set-aside`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: the first two tests below, in `per-test proof`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.test.ts`: the third test below
  - **UPDATE:** `.bkit/core/engine/commands/workflow/test-proof.test.ts`: the last two tests below
  - **DONE WHEN:** `keepsEarlierProof` is the only place that holds the condition, a `set-aside` entry replaces a proven red of the same lines in all three folds, the replay leaves out a test whose newest entry is `set-aside`, and the five tests and the existing test `a later unproven result never replaces a proven red of the same lines` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a set-aside test counts as unproven until a new red run` fails on the earlier red still counting as proven after a set-aside entry
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests red runs a set-aside test again while its own lines are unchanged` fails on the test being skipped as already red
    - `.bkit/core/engine/commands/workflow/context.test.ts` `--tests-only lists a test again once its red record is set aside` fails on the brief leaving the test out
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `replay reads the red run after a set-aside entry, not the red it replaced` fails on the replay keeping the replaced red as the original state, when the run after the correction is unproven (`vacuous`); a proven later run would pass today
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `replay leaves out a test whose newest record is set aside` fails on the set-aside test being replayed

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add `--set-aside` and `--task` to `bkit tests red`, refused once code was written after the task's first red run
  - **READ:** `docs/security.md`: § Input validation, § Shell Injection and § PII
  - **READ:** `changedBetween` in `.bkit/core/engine/commands/workflow/tests-changed.ts`: the files that differ from a commit, untracked files included and bookkeeping files left out
  - **READ:** `resolveGroupStartSha` in `.bkit/core/engine/commands/workflow/open-decision.ts`: maps a row's `parentSha` onto HEAD after a rebase
  - **READ:** `managedActiveWorkflowRows` in `.bkit/core/engine/commands/workflow/tests.ts`: tells an active run from an ended one
  - **READ:** `scrubSecrets` in `.bkit/core/engine/commands/workflow/scrub-secrets.ts`: the scrub used for recorded failure text
  - **READ:** `sourceTouched` in `.bkit/core/engine/commands/workflow/steps.ts`: why its wider rule does not fit here
  - **UPDATE:** `testsCommand` in `.bkit/core/engine/commands/workflow/tests.ts`: the `red` verb's two flags, help, exit codes, refusals and the branch that writes the row and runs no test, with the private `taskCodeSign`; a `PASSES` line older than the test's newest correction no longer accepts a pass
  - **UPDATE:** `writeRedReport` in `.bkit/core/engine/commands/workflow/tests.ts`: the report of a correction names each earlier state and the reason
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: the first six tests below, in `bkit tests red / green`, with a different `at` on each status row of a fixture, because rows written in the same second can merge into one
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: the last four tests below, in a real git repository
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the command appends one `build-tests-red` row with `set-aside` entries, whose blobs git can read back, and leaves every earlier line of `status.jsonl` byte for byte the same; another open task of the group that names the same test and has no code gets its own entry; each refusal, the ended run and the repeated reason included, exits 1 or 2, names its reason and the takeover or decision route, and writes nothing; `tests red` after a correction still needs a new tests step; and the ten tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `setting a red record aside keeps the original row and marks it` fails on no set-aside row being appended, neither for the task nor for another open task that names the same test
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `two corrections on one task both stay on record and only the newest red run counts` fails on the first red still deciding the baseline, or on a repeated reason being accepted
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a test that passes in the red run after a correction is a gap` fails on the pass being hidden by the replaced red, or accepted on a `PASSES` line from before the correction
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a correction with an empty reason, no task or a task outside the group writes nothing` fails on the bad call, or a call in an ended run, not being refused for its own cause
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a correction with no proven red to set aside is refused` fails on the refusal not naming the missing red
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `the recorded reason of a correction is scrubbed and cut` fails on no scrubbed reason being recorded
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `a correction after task code exists is refused` fails on the refusal not naming the changed source file
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `a correction after the code step started is refused with no changed file` fails on the refusal not naming the code step, or not naming the code agent's log when only the log changed
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `a correction is accepted when only a helper no task names has changed` fails on no set-aside row being written, or on the finish of the new tests step or the new red run not following once the repair is committed
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `a correction that git cannot compare with the first red run is refused` fails on the refusal not naming the missing commit

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Make the takeover route, an added task and the finding status honour a set-aside red
  - **READ:** `pendingTakeoverGroups` in `.bkit/core/engine/commands/workflow/open-decision.ts`: the caller of `takeoverState` that decides whether a red run is due
  - **UPDATE:** `takeoverState` in `.bkit/core/engine/commands/workflow/open-decision.ts`: drops a test at a `set-aside` entry and adds it again at the next entry
  - **UPDATE:** `deriveFindingStatuses` in `.bkit/core/engine/commands/workflow/review-findings.ts`: collects confirming reds per test, and drops a test at a `set-aside` entry
  - **UPDATE:** `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts`: treats a `set-aside` entry as no entry when it looks for an open task to reuse
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.test.ts`: the first and third tests below, in `bkit tasks takeover`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review-findings.test.ts`: the second test below
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: the last two tests below, in a real git repository; they prove `taskCodeSign` of TASK 2 on these two routes
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `bkit tasks takeover --pending` prints a group whose newest record is set aside until a new red run records it, a new takeover reuses the open task whose red is set aside, a set-aside red confirms no finding, a correction is accepted in a takeover group with no recorded start and for a task added to a coded group, and the five tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `tasks takeover --pending prints a recorded group again once its red is set aside` fails on the group being reported as not pending
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `a set-aside red confirms no finding until a new red run records it` fails on the finding staying confirmed
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `a new takeover reuses the open task whose red is set aside` fails on a second takeover task being added for the same test
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `a correction in a takeover group with no recorded start is accepted` fails on no set-aside row being written
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `a correction for a task added after the group's code step is accepted` fails on no set-aside row being written

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** List each correction in the green audit with both records, and the open gaps in the correction's report
  - **READ:** `redTestsOf` in `.bkit/core/engine/commands/workflow/tests.ts`: the entries of one red row
  - **UPDATE:** `testsCommand` in `.bkit/core/engine/commands/workflow/tests.ts`: the `green` verb emits `setAside`, each item with the task, test, reason, earlier record and new record (null when none), for the audited tasks only
  - **UPDATE:** `writeAuditReport` in `.bkit/core/engine/commands/workflow/tests.ts`: a `## Set aside` section, left out when there is no correction
  - **UPDATE:** `writeRedReport` in `.bkit/core/engine/commands/workflow/tests.ts`: the report of a correction also lists each other planned test of the group whose newest entry is a gap, with its state
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: the three tests below, in `bkit tests red / green`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the audit shows the state, attempt and time of both records and the reason for each correction, a correction never adds a gap, one with no new red run is listed under `unproven`, the correction's report keeps the group's open gaps, and the three tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `the green audit lists both the set-aside and the new record` fails on the report having no entry for the correction
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `the green audit shows a correction with no new red run as unproven, not as a gap` fails on the correction missing from the audit's list
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `the report of a correction lists the group's open gaps` fails on the report leaving out a test that an earlier run recorded as a gap

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Tell the build, its agents and the docs about the correction, and refresh the generated files
  - **READ:** `docs/technology.md`: § Conventions, on compiled output and mirrors
  - **READ:** `docs/security.md`: § Word ceiling update
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply, before any edit to the workflow or the prompts
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Step 7 sub-steps 3, 4 and 6, as § Workflow and prompts says, with as many filler words trimmed as words added
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: process steps 4 and 5, the `set-aside` state, with the word count kept
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: process step 8, the `Set aside` section, with the word count kept
  - **UPDATE:** `.bkit/instructions.md`: an entry for each new line and the new wording of each reworded or trimmed line of these three files, then `pnpm instructions:sync`, which does not add new entries itself
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the test below; the existing Step 7 test bans `--task=` on every command except the `--set-aside` one
  - **UPDATE:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: 6 `tests red` / `tests green` commands in place of 5, each with its exit 81 route
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the test-first table and the Step 7 row
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the rows of the two prompts
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: the `set-aside` state and its `reason`, and that `redTests` counts a correction's row too
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated with `pnpm cli:sync`
  - **UPDATE:** `docs/data-schema.md`: one row for the `set-aside` entry
  - **UPDATE:** `docs/testing.md`: § Test first and § Key test files
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerated from the changed workflow
  - **UPDATE:** `dist/commands/workflow/test-identity.js`: written by `pnpm build`
  - **UPDATE:** `dist/commands/workflow/tests.js`: written by `pnpm build`
  - **UPDATE:** `dist/commands/workflow/test-proof.js`: written by `pnpm build`
  - **UPDATE:** `dist/commands/workflow/open-decision.js`: written by `pnpm build`
  - **UPDATE:** `dist/commands/workflow/tasks.js`: written by `pnpm build`
  - **UPDATE:** `dist/commands/workflow/review-findings.js`: written by `pnpm build`
  - **UPDATE:** `.claude/commands/bkit-build.md`: written by `bkit upgrade`
  - **UPDATE:** `.claude/agents/bkit-build-plan-tests.md`: written by `bkit upgrade`
  - **UPDATE:** `.claude/agents/bkit-build-plan-verify.md`: written by `bkit upgrade`
  - **UPDATE:** `.cursor/commands/bkit-build.md`: written by `bkit upgrade`
  - **UPDATE:** `.cursor/agents/bkit-build-plan-tests.md`: written by `bkit upgrade`
  - **UPDATE:** `.cursor/agents/bkit-build-plan-verify.md`: written by `bkit upgrade`
  - **UPDATE:** `.opencode/commands/bkit-build.md`: written by `bkit upgrade`
  - **UPDATE:** `.opencode/agents/bkit-build-plan-tests.md`: written by `bkit upgrade`
  - **UPDATE:** `.opencode/agents/bkit-build-plan-verify.md`: written by `bkit upgrade`
  - **UPDATE:** `.codex/agents/bkit-build-plan-tests.toml`: written by `bkit upgrade`
  - **UPDATE:** `.codex/agents/bkit-build-plan-verify.toml`: written by `bkit upgrade`
  - **UPDATE:** `.agents/skills/bkit-build/SKILL.md`: written by `bkit upgrade`
  - **UPDATE:** `.agents/plugins/bkit/skills/bkit-build/SKILL.md`: written by `bkit upgrade`
  - **UPDATE:** `.agents/plugins/bkit/agents/bkit-build-plan-tests.md`: written by `bkit upgrade`
  - **UPDATE:** `.agents/plugins/bkit/agents/bkit-build-plan-verify.md`: written by `bkit upgrade`
  - **UPDATE:** `.bkit/workflows.md`: written by `bkit upgrade`
  - **UPDATE:** `.bkit/prompts.md`: written by `bkit upgrade`
  - **UPDATE:** `.bkit/jsonl.md`: written by `bkit upgrade`
  - **UPDATE:** `.bkit/cli.md`: written by `bkit upgrade`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: no change, unless trimming cannot free enough words and the owner approved the fallback sizes under § Sensitive-file changes at the plan review
  - **DEPENDS ON:** 2, 3, 4
  - **DONE WHEN:** Step 7 names the command, its refusal route and the way back to sub-step 3; both prompts name the new state or section; `pnpm build`, `pnpm cli:sync` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` leave no further change; `pnpm bkit:lint:prose` and the audits in `.bkit/core/engine/audits/workflows/` pass; `.bkit/core/engine/tools/instructions-coverage.test.ts` and `.bkit/core/engine/tools/instructions.test.ts` pass; `pnpm bkit:text:ceiling check` passes with both ceilings unchanged, or within the fallback sizes the owner approved; and the test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 7 sets a wrong red aside and goes back to the tests brief` fails on Step 7 having no `tests red` command with both flags, no labelled **Wrong red** bullet, no exit 0 route to sub-step 3, or no mention of the bullet in sub-step 3 before its `WRITE_LEFT` route

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

**Integration Shape (advice only):** one PR for all five tasks. The engine tasks are safe alone, because nothing calls the new flags until TASK 5.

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
- [ ] **Test Synchronization:** the existing tests of `tests red`, `tests green`, the replay, the takeover list and the finding status still pass. There is no E2E test to update.
- [ ] **Build Configuration:** test files stay out of `dist/`, as the TypeScript build already ensures.
- [ ] **Unit (`.bkit/core/engine/commands/workflow/tests.test.ts` and its four sibling test files):** each fixture is a temporary folder made by the test, and each status row in it has its own `at`.
- [ ] **Workflow audits (`.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`) and instruction tests (`.bkit/core/engine/tools/instructions-coverage.test.ts`):** they read the repo's own workflow and prompt files.
- [ ] **Integration (`.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`):** a real git repository in a temporary folder, with no mock of git.
- [ ] **Run all tests:** `pnpm test` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Install the packed build in a scratch repository, record a red for one task, then change only a helper that the test imports, and commit that change on its own. Run `bkit tests red` with `--set-aside` and `--task`, and see the first row unchanged and a new row in `status.jsonl`.
- [ ] **Step 2:** Finish a new tests step and run `bkit tests red` again. See the test run, although its own lines did not change.
- [ ] **Step 3:** Run `bkit tests green` and read the `Set aside` section: both records and the reason are there.
- [ ] **Step 4:** Change a file that the task names, and ask for a correction again. See the refusal, and no new row.

<!-- bkit:end -->
