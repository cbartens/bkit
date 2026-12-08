diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 80c4fd92e..ba3c5a872 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -312,7 +312,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `assumed` / `merge` (ship Confirm Assumed Items, used-up merge limit). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at}` | The owner's reply to an `owner-pause`, written before anything else. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
-| `decision-answer` | `{type, workflow, at, file, q, answer, by, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?}` | One answer to question `q` of a decision file; `by` = `owner`, `headless`, `rerun` or `ship`. Written only by `bkit decisions apply` (and ship's deferrals); `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result.
+| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false or headless) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
 | `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
 | `test-run` | `{type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, source?, tested?, failedTests?, failedTestsTruncated?, localEvidence?}` | One `bkit tests run --file=` gate run, pass or fail, written just before the step's own row: `run` counts that step's `test-run` rows in the active run (1 first), `verdict` `PASS\|FAIL`, null when the gate could not run, and `localEvidence` (`{version: 1, id, manifest, sha256}`) binds an executed local gate's sealed capture before compatibility views publish. A tests-lock wait (exit 81) writes neither compatibility views nor a row. Not folded, never a step's finish row. Step minutes skip it. |
 | `engine-call` | `{type, workflow, at, noun, verb, flags}` | One bkit command dispatched while the run is active: `noun` + `verb` and the flag names (never values). Records the attempt at dispatch entry, not its success. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes none, so a hook never leaves the tracked status file dirty after a commit. A command run while the run's repo has a rebase paused writes none either, because `git rebase --continue` refuses a tracked file with an unstaged change. Not folded; step minutes skip it. |
@@ -937,7 +937,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | --- | --- | --- | --- | --- |
 | 1 — Start Workflow | — | tracker issue | `.lock`, tracker comment | Fetch `origin/dev`. Resolve `{ISSUE_ID}` with `bkit fids parse --prompt-file` (an explicit form — `issue #N` / `issue KEY`, a tracker tag, a tracker URL into this repo / team / site, `<id>` — beats a bare `#N` / key mention; a URL elsewhere counts as neither; two distinct candidates → exit 8 → a `Q1 — Issue` question (one option per candidate, no recommendation), re-run on the owner's pick; no match → `bkit fids parse --branch` on a named `FID` / `feat/{FID}` branch, else issue-less: warning, issue-tied tracker calls skipped; never create; non-slug branch suffix → an `Action needed` line), set label `bkit:design`, state `In Progress` (skipped issue-less). no commits on `dev` — `status.jsonl` init + `start-workflow` step entry deferred to Step 2 inside the worktree. |
 | 2 — Worktree Setup | — | repo | `.worktrees/{FID}`, `bkit.workflows.worktree.copy` files, `design-input-{RUN}.md` | `bkit worktrees setup`: create `feat/{FID}` off a freshly fetched `origin/dev` (local `dev` when it is ahead), resume it, or adopt the current branch in place; dependencies installed (install failure → **Failure Path**). `baseSha` → `runtime-resolved` row (§ Anchor Block). |
-| 3 — Grill | — | `design-input-{RUN}.md`, newest earlier-run `design-grill-*.md` | `design-grill-{RUN}.md`, `Grill decisions` section appended to `design-input-{RUN}.md`, tracker comment (`--comment-body`) | Orchestrator interviews the human before any design work. Method adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling). Open decisions mapped as a tree; each turn asks the whole frontier (every decision whose prerequisites are settled), numbered, each with a recommended answer worded so "yes" accepts it; plain text, no host question tool. Orchestrator looks up facts; only decisions go to the human. Decision turns stop on an empty frontier, a human stop, or `design.grill.maxTurns` - 1 turns (default 6). The last turn asked is always the draft scenario turn, counted in `maxTurns`: the orchestrator drafts the acceptance scenario (`Narrative`, `Success Criteria`, `Key Edge Cases`, `Process Sketch` — the four parts of the design's `Acceptance Scenario`) from the whole context — session prompt, issue description and comments, answers, looked-up facts — shows it in full, and asks one question per part it inferred plus a final accept question; an answer that opens new decisions returns to the decision turns while turns remain. Agreed answers → `Settled`; unanswered at stop → `Assumed, not confirmed`; "don't know" → `Open`. The draft lands under `### Draft Acceptance Scenario` behind a `DRAFT only` first line saying whether a human reviewed it; a human stop skips the draft turn and records the draft unreviewed. `bkit-design-generate` starts its `Acceptance Scenario` from the draft and records each change as a `Decisions` row, with no further confirmation item: the human reviews the scenario again at the plan's `Acceptance Scenario confirmed` box. The plan reads the design, never the draft. An earlier run's `Settled` entries stay settled and its draft is the starting draft. `grill=false` in the session prompt skips the interview; the artifact then reads `Skipped (grill=false).` `grill=true` runs it and asks the human even with `design.grill.ask` false. `ask` false, or `runtimeHeadless` = true (`bkit counters max --point=design.grill` prints `ask` false) → no question asked, no turn ended: the tree is walked taking each recommended answer as given, every new answer lands in `Assumed, not confirmed`, the draft scenario is written unreviewed, and the artifact carries a `No human interviewed this run` line. Grill assumptions stay in the design doc; ship does not ask about them. The ideate triplet, generate and both reviewers read the section through `design-input-{RUN}.md`. A `bkit-cloud.yml` `workflow_dispatch` run is headless. |
+| 3 — Grill | — | `design-input-{RUN}.md`, newest earlier-run `design-grill-*.md` | `design-grill-{RUN}.md`, `Grill decisions` section appended to `design-input-{RUN}.md`, tracker comment (`--comment-body`) | Orchestrator interviews the human before any design work. Method adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling). Open decisions mapped as a tree; each turn asks the whole frontier (every decision whose prerequisites are settled), numbered, each with a recommended answer worded so "yes" accepts it; plain text, no host question tool. Orchestrator looks up facts; only decisions go to the human. Decision turns stop on an empty frontier, a human stop, or `design.grill.maxTurns` - 1 turns (default 6). The last turn asked is always the draft scenario turn, counted in `maxTurns`: the orchestrator drafts the acceptance scenario (`Narrative`, `Success Criteria`, `Key Edge Cases`, `Process Sketch` — the four parts of the design's `Acceptance Scenario`) from the whole context — session prompt, issue description and comments, answers, looked-up facts — shows it in full, and asks one question per part it inferred plus a final accept question; an answer that opens new decisions returns to the decision turns while turns remain. Agreed answers → `Settled`; unanswered at stop → `Assumed, not confirmed`; "don't know" → `Open`. The draft lands under `### Draft Acceptance Scenario` behind a `DRAFT only` first line saying whether a human reviewed it; a human stop skips the draft turn and records the draft unreviewed. `bkit-design-generate` starts its `Acceptance Scenario` from the draft and records each change as a `Decisions` row, with no further confirmation item: the human reviews the scenario again at the plan's `Acceptance Scenario confirmed` box. The plan reads the design, never the draft. An earlier run's `Settled` entries stay settled and its draft is the starting draft. `grill=false` in the session prompt skips the interview; the artifact then reads `Skipped (grill=false).` `grill=true` runs it and asks the human even with `design.grill.ask` false. `ask` false, or `runtimeHeadless` = true (`bkit counters max --point=design.grill` prints `ask` false) → no question asked, no turn ended: the tree is walked taking each recommended answer as given, every new answer lands in `Assumed, not confirmed`, the draft scenario is written unreviewed, and the artifact carries a `No human interviewed this run` line. Grill assumptions are recorded as `decision-answer` rows and listed in the design and ship summaries, never asked. The ideate triplet, generate and both reviewers read the section through `design-input-{RUN}.md`. A `bkit-cloud.yml` `workflow_dispatch` run is headless. |
 | 4 — Brainstorm & Ideate | `@bkit-design-brainstorm-ideate-1`, `-2`, `-3` (parallel triplet) | `design-input-{RUN}.md` | `design-brainstorm-ideate-1.md`, `-2.md`, `-3.md` | Pragmatic / optimal-tradeoff / risk-premortem lenses; effort-tier diversity (`high`/`medium`/`high`); sibling-blind. |
 | 5 — Generate Design | `@bkit-design-generate` | `design-input-{RUN}.md` (carries the `Grill decisions` section), all three brainstorms, `related-issues.md`, superseded `{YYYYMM}/{FID}-design.md` (if any) | `design-v1-draft.md` (versioned draft) | First write of deliverable design doc. Superseded design = context only, never a constraint; supplied here only — not to the sibling-blind ideate triplet. |
 | 6 — Design Review | `@bkit-design-review-1`, `@bkit-design-review-2` (parallel) | `design-v1-draft.md`, `design-input-{RUN}.md` | `design-review-1.md`, `design-review-2.md` (opinion-only logs) | Effort-tier diversity (high vs medium); sibling-blind. `REVIEW_VERDICT` = worst of two. FAIL → Failure Path. `REVIEW_SPIKE` = `Spike` header from `design-review-1.md` only. |
@@ -1018,7 +1018,7 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Unproven tests (Step 15):** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). One pause, `Question: UNPROVEN`, one item per test, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Headless → `Accept (assumed)`, which ship asks the owner to confirm. Route `summary` → Step 15.
 - **Hard blockers:** the unfixable gaps (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, and holistic gaps logged `Fixable: false`) and `**Fixable:** false` challenge findings. `Recommended: none — {why}`; "yes" never answers one. `Fix now` on one needs the owner's direction: with none, the pause asks what the fix should do and builds no task.
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
-- **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `headless`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one and keeps the verdict at CONCERNS; `/bkit-ship` asks the owner to confirm it (§ `/bkit-ship`, Confirm Assumed Items).
+- **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `headless`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one under `## Decisions Taken Without You` and keeps the verdict at CONCERNS; `/bkit-ship` asks the owner to confirm it (§ `/bkit-ship`, Confirm Assumed Items).
 - **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.tasks.maxPerGroup` tasks and `bkit.workflows.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered. From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check --no-packing` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `headless`.
 - **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, re-run that gate first through **Gate rerun** step 5. Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`), in a session only.
 - **Allowance:** every route but Stop from a verify, holistic or tests pause runs `counters grant` for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
@@ -1045,6 +1045,7 @@ Every point where a run can ask the owner has two settings under `package.json`
 - **A used-up limit asks:** with `ask` true and not headless, a used-up `build.verify`, `build.holistic`, `build.tests`, `debug.soak` or `ship.merge` limit goes to a question, never straight to the Failure Path (debug fix → SOAK first). The owner's go-on answer (`Fix now`, `Try again`, or `Accept` at a verify pause) runs `bkit counters grant`, which appends one `allowance-granted` row: that loop alone, and that group alone for verify, gets one more full allowance of `maxAttempts`. The limit becomes `maxAttempts x (1 + grants)`, read by `counters route` / `counters max` (`grants`, `allowance`) and by `challenge merge --round`; once the new allowance is used up too, the run asks again. `grant` refuses below the limit (`below-limit`) or with `ask` false (`ask-off`), exit 1, nothing written. `ask` false or headless → a used-up limit goes to the Failure Path. A question never resets a count. `build.challenge` never fails at its limit: the last round's fixes are not challenged again.
 - **Limits are fixed for the run:** `workflows start` copies the workflow's own points into the `workflow-started` row's `limits`. `counters route --point= --file= --workflow=` reads that copy and prints `limitsFrom` = `run`; a run with no copy for the point reads `package.json` (`limitsFrom` = `package.json`). `counters max --point= --file= --workflow=` reads the same copy; without `--file` it reads `package.json`. A step commit never changes them: `steps finish` with `--commit=auto` refuses when `package.json` `bkit.workflows` differs from `HEAD` → exit 13, nothing written, `changed` names each dotted key. The check reads `bkit.workflows` before a code step's `bkit:generate` runs: a difference from `HEAD` is the step's own edit and exits 13 everywhere; a difference `bkit:generate` makes also exits 13, except in bkit's own repository (its main checkout is the engine's package root) when it only adds keys, which ride the step's commit and are listed in the output and the `step-done` row as `generatedWorkflows`. In bkit's own repository finish also judges a difference already in the working file (a key the agent's own `bkit:generate` run seeded, or one an earlier refused finish left) by what `bkit:generate` makes of `HEAD`'s values: it sets the working `bkit.workflows` aside, writes `HEAD`'s into `package.json`, runs `bkit:generate`, and a working reading equal to the result was generated and rides; any other difference is the step's own edit, the working reading is put back into `package.json` as `bkit:generate` left it, written as two-space JSON with a final newline (the step's original bytes go back when that write fails), and finish exits 13, and so does a failed `bkit:generate` with such a difference. Elsewhere finish never rewrites `package.json`. In a shared checkout a `package.json` already dirty when the run started is not the step's: the commit leaves it out, so it is not checked.
 - **Headless** (`runtimeHeadless` true, GitHub Actions only) behaves as `ask: false` at every point. `bkit counters route` and `counters max` print `ask` already false when headless.
+- **Recorded and shown:** every choice taken because `ask` is false or the run is headless is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=headless --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
 - **`ask: false`:** loop questions take the recommendation; `Fix now` is applied; `Accept` is recorded as assumed. Hard blockers are still asked in a session and go to the Failure Path headless.
 - **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
 - **Progress report:** `bkit counters progress --check=<step> --fix=<step>` (and `decisions counts --loop`) → the `## Progress` block of a loop question. Counted from `status.jsonl` and git, never judged by an agent:
@@ -1155,7 +1156,7 @@ The following table describes the local discovery route and shared step mechanic
 | --- | --- | --- |
 | 1 — Start Workflow | — | Resolve `FID` (issue recovery as in design Step 1; issue-less: tracker reads, labels and comments skipped); `bkit runtime detect` → `RUNTIME_WORKTREES`; `bkit locks acquire` (main checkout; missing month bucket → current UTC month); straight after the lock, before any tracker write, `bkit worktrees setup --workflow=ship [--branch=] [--issue=]` resolves `SHIP_BRANCH` (see Branch eligibility), creates / resumes (no rebase) / adopts, writes the `.worktree-owned` marker to the outbox only for a worktree it created, and prints `branchWarning`; in the worktree `bkit status path` → `BOOK_ROOT`, `bkit workflows start --branch={SHIP_BRANCH}` refuses a checkout on another branch (exit 15, before any row), clears the stale `.deferred-blocked` / `.rebase-failed` sentinels and opens the run (its log lives in the worktree), `bkit runtime row` — so every later failure has a book to keep its record in; create `{OUTBOX}`; preflight `actions: write` once; set label `Ship`, `In Progress`. no commits on `dev`. |
 | 2 — Verify PR (Worktree Setup + Regression Guard) | — | Reconcile through `branches sync --reconcile-feature` before PR lookup, then plain-push the reconciled CI-running head. Setup and each reconciliation candidate refuse inherited unpublished dev commits. `prs probe --ship-entry` qualifies open/merged PRs against fresh feature evidence; no PR or extra work beyond a merged PR opens a new PR into dev. Scoped MCP facts pass through the same engine classifier. Record `ENTRY_HEAD`, then check the PR's CI. A safely qualified merged PR records `ship-merged-on-entry` and goes to Step 11. |
-| Confirm Assumed Items | — | `bkit decisions pending` lists the build's assumed `Accept` items nobody confirmed. In a session (never headless; `ship.merge.ask` does not apply) the orchestrator asks `Confirm` / `Reject` per item; `bkit decisions apply --by=owner` writes the answer (confirm → the real acceptance, a `docs/decisions.jsonl` row). Then `pending --defer` writes one `needs-decision` deferral per item still unconfirmed, and ship carries on and merges; `bkit workflows summary` adds a `## Ship Completed with Assumed Items` heading listing them. |
+| Confirm Assumed Items | — | `bkit decisions pending` lists the build's assumed `Accept` items nobody confirmed. In a session (never headless; `ship.merge.ask` does not apply) the orchestrator asks `Confirm` / `Reject` per item; `bkit decisions apply --by=owner` writes the answer (confirm → the real acceptance, a `docs/decisions.jsonl` row). Then `pending --defer` writes one `needs-decision` deferral per item still unconfirmed, and ship carries on and merges; `bkit workflows summary` lists them in `## Decisions Taken Without You`. |
 | 3 — Base Check | — | Reconcile and plain-push again on every integration retry before selecting `basePath`: A → Step 5; B → Step 4. `branches sync --feature-state` computes merge-aware coverage, excluding proven automatic dev-only merges and bookkeeping. New local or imported feature work invalidates prior sweep/docs coverage. A pending feature merge passes the engine's actual target to Step 4 and returns here after resolution. |
 | 4 — Integrate (Path B only) | `@bkit-ship-conflict-resolve` (exit 24 only) | `branches sync --merge --target=<pinned target>` integrates dev locally, or continues the recorded feature merge. Existing mechanical settlement handles ledgers, lockfile, generated register, embedding docs and install record, then generation. Unresolved semantic paths remain in progress for the resolver, which verifies `MERGE_HEAD` equals the caller's target. Success plain-pushes, then returns to the recorded reconciliation step or Step 5. Other failures preserve/report the existing failure evidence. |
 | 5 — Deferred Sweep | `@bkit-ship-deferred-sweep` | Recompute feature coverage after integration, then compare the recorded successful `ship-feature-coverage` state and artifact before reuse; changed or missing state reruns the sweep. The sweep uses `branches scan-diff --disabled-tests` and `ledgers triage` for mechanical facts. PASS records the covered state; FAIL writes `.deferred-blocked` and stops before merge. Missing plans are warned and the ship input supplies intended outcomes. |
diff --git a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
index 5ebae3c2c..03560adc4 100644
--- a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
@@ -350,3 +350,313 @@ describe("deferred landing of a held build (ship, matrix: held → landed)", ()
     expect(mergeCall).toContain("--squash");
   });
 });
+
+/**
+ * Task 8 (#902): the exact workflow lines that record and list the choices taken without the
+ * owner, run through the built CLI (`dist/cli.js`) under `BKIT_RUNTIME=GITHUB_ACTION` in a real
+ * temp git repo. A `gh` shim on PATH records every comment body the engine posts.
+ */
+describe("choices taken without the owner reach the summary (headless, built CLI)", () => {
+  const WF_FID = "412-export-csv";
+  const WF_MONTH = "202611";
+  const LOG_REL = `docs/plans/${WF_MONTH}/logs/${WF_FID}`;
+  const STATUS_REL = `${LOG_REL}/status.jsonl`;
+  const SECTION = "## Decisions Taken Without You";
+  let repo: string;
+  let bkitBin: string;
+  let env: NodeJS.ProcessEnv;
+
+  const WF_DIR = path.join(REPO_ROOT, ".bkit", "core", "workflows");
+  const wfFile = (name: string) => path.join(WF_DIR, name);
+
+  /** The first line of `file` (trimmed) that starts with `prefix`. */
+  function lineStarting(file: string, prefix: string): string {
+    const line = fs
+      .readFileSync(file, "utf-8")
+      .split("\n")
+      .map((l) => l.trim())
+      .find((l) => l.startsWith(prefix));
+    expect(line, `${path.basename(file)}: no line starting ${prefix}`).toBeDefined();
+    return line!;
+  }
+
+  /** The lines of `file` from the first one starting `from` through the next starting `to`, de-indented. */
+  function blockBetween(file: string, from: string, to: string): string {
+    const lines = fs.readFileSync(file, "utf-8").split("\n");
+    const start = lines.findIndex((l) => l.trim().startsWith(from));
+    expect(start, `${path.basename(file)}: no line starting ${from}`).toBeGreaterThan(-1);
+    const end = lines.findIndex((l, i) => i >= start && l.trim().startsWith(to));
+    expect(end, `${path.basename(file)}: no line starting ${to} after ${from}`).toBeGreaterThan(-1);
+    return lines
+      .slice(start, end + 1)
+      .map((l) => l.trim())
+      .join("\n");
+  }
+
+  function fillLine(line: string, extra: Record<string, string> = {}): string {
+    const values: Record<string, string> = {
+      BKIT: bkitBin,
+      FID: WF_FID,
+      YYYYMM: WF_MONTH,
+      STATUS: STATUS_REL,
+      RUN: "1",
+      DECISION: "1",
+      PAUSE_POINT: "build.challenge",
+      LOOP_POINT: "fix",
+      LOOP_ARTIFACT: `${LOG_REL}/debug-loop-1.md`,
+      LOOP_TREND_LINE: "progress is stuck: the same two tests keep failing",
+      PUBLISH: "false",
+      BRANCH: `feat/${WF_FID}`,
+      PR_NUMBER: "7",
+      WORKTREE_PATH: repo,
+      OUTBOX: path.join(tmpDir, "outbox"),
+      SESSION_DIR: path.join(tmpDir, "session"),
+      LABEL_FLAGS: "",
+      SUMMARY_VERDICT: "PASS",
+      SUMMARY_FAILURES: "0",
+      ...extra,
+    };
+    const out = line.replace(/\{([A-Z_]+)\}/g, (m, k: string) => values[k] ?? m);
+    expect(out).not.toMatch(/\{[A-Z_]+\}/);
+    return out;
+  }
+
+  function sh(script: string) {
+    return spawnSync("bash", ["-c", script], { cwd: repo, encoding: "utf-8", env });
+  }
+
+  /** Runs one filled workflow line; fails the test with its output on a non-zero exit. */
+  function runLine(line: string, extra: Record<string, string> = {}): string {
+    const res = sh(fillLine(line, extra));
+    expect(res.status, `${line}\n${res.stdout}\n${res.stderr}`).toBe(0);
+    return res.stdout;
+  }
+
+  function git(...args: string[]): string {
+    const res = spawnSync("git", args, { cwd: repo, encoding: "utf-8", env });
+    if (res.status !== 0) throw new Error(`git ${args.join(" ")}: ${res.stderr}`);
+    return res.stdout.trim();
+  }
+
+  const write = (rel: string, text: string) => {
+    fs.mkdirSync(path.dirname(path.join(repo, rel)), { recursive: true });
+    fs.writeFileSync(path.join(repo, rel), text);
+  };
+
+  const summaryOf = (workflow: string) =>
+    fs.readFileSync(path.join(repo, LOG_REL, `${workflow}-summary.md`), "utf-8");
+  const sectionOf = (md: string) => md.split(`${SECTION}\n`)[1]?.split("\n## ")[0]?.trim() ?? "";
+  const startRun = (workflow: string) =>
+    runLine(`"{BKIT}" workflows start --workflow=${workflow} --fid={FID} --month={YYYYMM}`);
+
+  /** The body of every comment the `gh` shim was asked to post or patch. */
+  function postedBodies(): string[] {
+    const file = path.join(tmpDir, "posted.jsonl");
+    if (!fs.existsSync(file)) return [];
+    return fs
+      .readFileSync(file, "utf-8")
+      .split("\n")
+      .filter(Boolean)
+      .map((l) => (JSON.parse(l) as { body: string }).body);
+  }
+
+  const GRILL_MD = [
+    "# Grill",
+    "",
+    "### Confirmed",
+    "- Q1 Scope: yes",
+    "",
+    "### Assumed, not confirmed",
+    "- Q2 Retention: keep exports for 30 days",
+    "",
+  ].join("\n");
+
+  const DECISION_MD = [
+    "Question: CHALLENGE",
+    "From: verify",
+    "Group: 1",
+    "",
+    "**Q1 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
+    "A) Accept — the item is recorded as accepted",
+    "B) Fix now — a fix task is added to the plan",
+    "Recommended: A) Accept — the caller already caps it",
+    "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+    "",
+    'Reply with a letter per question, or "yes" to take every recommendation.',
+    "",
+  ].join("\n");
+
+  /** Design's grill record line, then build's counts row and headless apply line. */
+  function recordDesignAndBuild() {
+    startRun("design");
+    write(`${LOG_REL}/design-grill-1.md`, GRILL_MD);
+    runLine(lineStarting(wfFile("bkit-design.md"), '"{BKIT}" decisions record --file='));
+    startRun("build");
+    write(`${LOG_REL}/build-decision-1-1.md`, DECISION_MD);
+    runLine(
+      `"{BKIT}" decisions counts --decision=${LOG_REL}/build-decision-1-1.md --source-changed=false`,
+    );
+    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" decisions apply --by=headless'));
+  }
+
+  beforeEach(() => {
+    repo = path.join(tmpDir, "consumer");
+    fs.mkdirSync(repo, { recursive: true });
+    bkitBin = realBkit();
+    const bin = path.join(tmpDir, "bin");
+    fs.mkdirSync(bin, { recursive: true });
+    fs.writeFileSync(
+      path.join(bin, "gh"),
+      `#!/usr/bin/env node
+const fs = require("node:fs");
+const args = process.argv.slice(2);
+const dir = process.env.SHIM_DIR;
+if (args[0] === "repo") { console.log("o/r"); process.exit(0); }
+if (args[0] === "auth") process.exit(0);
+if (args[0] === "pr") { console.log("[]"); process.exit(0); }
+if (args[1] === "graphql") {
+  console.log(JSON.stringify({ data: { repository: { issue: { comments: { nodes: [], pageInfo: { hasPreviousPage: false, hasNextPage: false, startCursor: "first" } } } } } }));
+  process.exit(0);
+}
+const method = args.includes("--method") ? args[args.indexOf("--method") + 1] : "GET";
+if (method === "POST" || method === "PATCH") {
+  const input = args.includes("--input") ? JSON.parse(fs.readFileSync(0, "utf8")) : {};
+  fs.appendFileSync(dir + "/posted.jsonl", JSON.stringify({ body: input.body }) + "\\n");
+  console.log(JSON.stringify({ id: 101, node_id: "IC_101", body: input.body, html_url: "https://github.com/o/r/issues/412#issuecomment-101", user: { id: 7, node_id: "U_7" }, created_at: "2026-11-01T01:00:00Z", updated_at: "2026-11-01T01:00:00Z" }));
+  process.exit(0);
+}
+console.error("gh shim: unhandled " + args.join(" "));
+process.exit(1);
+`,
+      { mode: 0o755 },
+    );
+    env = {
+      ...process.env,
+      BKIT_RUNTIME: "GITHUB_ACTION",
+      BKIT_ENGINE_JOURNAL: "off",
+      BKIT_NO_UPDATE_CHECK: "1",
+      BKIT_GH_TOKEN: "disposable-fixture-token",
+      SHIM_DIR: tmpDir,
+      PATH: [bin, process.env.PATH].join(path.delimiter),
+    };
+    for (const key of Object.keys(env)) if (key.startsWith("GIT_")) delete env[key];
+    git("init", "-q", "-b", `feat/${WF_FID}`);
+    git("config", "user.name", "Fixture");
+    git("config", "user.email", "fixture@example.invalid");
+    git("config", "commit.gpgsign", "false");
+    git("remote", "add", "origin", "https://github.com/o/r.git");
+    write(
+      "package.json",
+      JSON.stringify({
+        name: "fixture",
+        version: "1.0.0",
+        bkit: { tracker: { default: "github" } },
+      }),
+    );
+    write(".bkit/version", JSON.stringify({ pinnedVersion: "6.1.1" }));
+    write(".gitignore", "tmp/\n.worktrees/\n");
+    git("add", "-A");
+    git("commit", "-qm", "fixture");
+  });
+
+  it("the build, debug and design lines end in summaries listing every choice", () => {
+    recordDesignAndBuild();
+    startRun("debug");
+    runLine(
+      blockBetween(
+        wfFile("bkit-debug.md"),
+        "set -- --point=debug.soak",
+        '"{BKIT}" decisions record',
+      ),
+    );
+
+    runLine(lineStarting(wfFile("bkit-design.md"), '"{BKIT}" workflows summary'));
+    const design = sectionOf(summaryOf("design"));
+    expect(design).toContain("design.grill");
+    expect(design).toContain("keep exports for 30 days");
+    expect(design).toContain("the design assumes");
+
+    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" workflows summary'));
+    const build = sectionOf(summaryOf("build"));
+    expect(build).toContain("build.challenge");
+    expect(build).toContain("Task 3 [src/a.ts:10]");
+    expect(build).toContain("taken as A) Accept");
+    expect(build).toContain("(headless, GITHUB_ACTION)");
+    expect(summaryOf("build")).not.toContain("- Assumed, not confirmed:");
+
+    runLine(lineStarting(wfFile("bkit-debug.md"), '"{BKIT}" workflows summary'));
+    const debug = sectionOf(summaryOf("debug"));
+    expect(debug).toContain("debug.fix");
+    expect(debug).toContain("progress is stuck: the same two tests keep failing");
+    for (const wf of ["design", "build", "debug"]) {
+      expect(summaryOf(wf).indexOf(SECTION), wf).toBeGreaterThan(
+        summaryOf(wf).indexOf("## Verdict"),
+      );
+    }
+  });
+
+  it("the comment body and the final message carry the same section", () => {
+    startRun("design");
+    write(`${LOG_REL}/design-grill-1.md`, GRILL_MD);
+    runLine(lineStarting(wfFile("bkit-design.md"), '"{BKIT}" decisions record --file='));
+    runLine(lineStarting(wfFile("bkit-design.md"), '"{BKIT}" workflows summary'));
+    const verdict = /^Verdict: (\S+)/m.exec(summaryOf("design"))![1]!;
+    const failures = /^Failures: (\d+)/m.exec(summaryOf("design"))![1]!;
+    git("add", "-A");
+    git("commit", "-qm", "design rows");
+
+    runLine(
+      lineStarting(
+        wfFile("bkit-design.md"),
+        '"{BKIT}" steps finish --file="{STATUS}" --workflow=design --step=design-summary',
+      ),
+      {
+        SUMMARY_VERDICT: verdict,
+        SUMMARY_FAILURES: failures,
+      },
+    );
+    const posted = postedBodies();
+    expect(posted.length, "the fake gh received no comment").toBeGreaterThan(0);
+    const commentSection = sectionOf(posted.join("\n"));
+    expect(commentSection).toContain("the design assumes");
+
+    const closed = runLine(
+      lineStarting(wfFile("bkit-design.md"), '"{BKIT}" workflows close --workflow=design'),
+    );
+    const finalSection = sectionOf(closed.replace(/\\n/g, "\n"));
+    expect(finalSection).toContain("the design assumes");
+    expect(commentSection).toBe(finalSection);
+  });
+
+  it("ship rolls up a design grill assumption and a build assumed accept", () => {
+    recordDesignAndBuild();
+    // Rows carry second-precision times and ship rolls up only rows older than its own start.
+    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1100);
+    startRun("ship");
+    runLine(
+      lineStarting(
+        wfFile("bkit-ship.md"),
+        '"{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer',
+      ),
+    );
+    runLine(lineStarting(wfFile("bkit-ship.md"), '"{BKIT}" workflows summary --workflow=ship'));
+    const md = summaryOf("ship");
+    const section = sectionOf(md);
+    expect(section).toContain("the design assumes");
+    expect(section).toContain("keep exports for 30 days");
+    expect(section).toContain("Task 3 [src/a.ts:10]");
+    expect(section).toContain("needs-decision");
+    expect(md).not.toContain("## Ship Completed with Assumed Items");
+  });
+
+  it("a status file written before the change still produces a summary", () => {
+    write(
+      STATUS_REL,
+      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" })}\n`,
+    );
+    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" workflows summary'));
+    const md = summaryOf("build");
+    expect(md).toContain(SECTION);
+    expect(sectionOf(md)).toBe("None");
+  });
+});
diff --git a/.bkit/version b/.bkit/version
index 6215f8f7d..83e5e6c19 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "dae932b9ab41a35fb8e638cf813ac80212947f32bcd7fc3b3702c94d1f9f757c",
     ".bkit/prompts.md": "50f193998512b8b71d053694228b33b0223d152aff87d3ad7fd586dd0a94d649",
     ".bkit/trackers.md": "e8101d0a97298b4af159736ae6e78ca33846c0f6951bd712e163302446b2bddf",
-    ".bkit/workflows.md": "c4128b0d10fe36fedcda30421fbad7681ea0675f6c2e964f85ec64c20154e7a9",
+    ".bkit/workflows.md": "28edc191533317f4ae0d125b8f063f08b386973d449b661771fcc4c7a60f1d81",
     ".bkit/README.md": "d2877766eb1978622a516248122c9f61aa78d76e631df71180cfa0b480a038e8",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "fbb73972bc3bc51a9306f34cf09e7564570724e20a0be206730d3df9e2a31254",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 4d2bfb9aa..4644dda05 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -312,7 +312,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `assumed` / `merge` (ship Confirm Assumed Items, used-up merge limit). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at}` | The owner's reply to an `owner-pause`, written before anything else. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
-| `decision-answer` | `{type, workflow, at, file, q, answer, by, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?}` | One answer to question `q` of a decision file; `by` = `owner`, `headless`, `rerun` or `ship`. Written only by `bkit decisions apply` (and ship's deferrals); `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result.
+| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false or headless) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
 | `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
 | `test-run` | `{type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, source?, tested?, failedTests?, failedTestsTruncated?, localEvidence?}` | One `bkit tests run --file=` gate run, pass or fail, written just before the step's own row: `run` counts that step's `test-run` rows in the active run (1 first), `verdict` `PASS\|FAIL`, null when the gate could not run, and `localEvidence` (`{version: 1, id, manifest, sha256}`) binds an executed local gate's sealed capture before compatibility views publish. A tests-lock wait (exit 81) writes neither compatibility views nor a row. Not folded, never a step's finish row. Step minutes skip it. |
 | `engine-call` | `{type, workflow, at, noun, verb, flags}` | One bkit command dispatched while the run is active: `noun` + `verb` and the flag names (never values). Records the attempt at dispatch entry, not its success. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes none, so a hook never leaves the tracked status file dirty after a commit. A command run while the run's repo has a rebase paused writes none either, because `git rebase --continue` refuses a tracked file with an unstaged change. Not folded; step minutes skip it. |
@@ -937,7 +937,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | --- | --- | --- | --- | --- |
 | 1 — Start Workflow | — | tracker issue | `.lock`, tracker comment | Fetch `origin/dev`. Resolve `{ISSUE_ID}` with `bkit fids parse --prompt-file` (an explicit form — `issue #N` / `issue KEY`, a tracker tag, a tracker URL into this repo / team / site, `<id>` — beats a bare `#N` / key mention; a URL elsewhere counts as neither; two distinct candidates → exit 8 → a `Q1 — Issue` question (one option per candidate, no recommendation), re-run on the owner's pick; no match → `bkit fids parse --branch` on a named `FID` / `feat/{FID}` branch, else issue-less: warning, issue-tied tracker calls skipped; never create; non-slug branch suffix → an `Action needed` line), set label `bkit:design`, state `In Progress` (skipped issue-less). no commits on `dev` — `status.jsonl` init + `start-workflow` step entry deferred to Step 2 inside the worktree. |
 | 2 — Worktree Setup | — | repo | `.worktrees/{FID}`, `bkit.workflows.worktree.copy` files, `design-input-{RUN}.md` | `bkit worktrees setup`: create `feat/{FID}` off a freshly fetched `origin/dev` (local `dev` when it is ahead), resume it, or adopt the current branch in place; dependencies installed (install failure → **Failure Path**). `baseSha` → `runtime-resolved` row (§ Anchor Block). |
-| 3 — Grill | — | `design-input-{RUN}.md`, newest earlier-run `design-grill-*.md` | `design-grill-{RUN}.md`, `Grill decisions` section appended to `design-input-{RUN}.md`, tracker comment (`--comment-body`) | Orchestrator interviews the human before any design work. Method adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling). Open decisions mapped as a tree; each turn asks the whole frontier (every decision whose prerequisites are settled), numbered, each with a recommended answer worded so "yes" accepts it; plain text, no host question tool. Orchestrator looks up facts; only decisions go to the human. Decision turns stop on an empty frontier, a human stop, or `design.grill.maxTurns` - 1 turns (default 6). The last turn asked is always the draft scenario turn, counted in `maxTurns`: the orchestrator drafts the acceptance scenario (`Narrative`, `Success Criteria`, `Key Edge Cases`, `Process Sketch` — the four parts of the design's `Acceptance Scenario`) from the whole context — session prompt, issue description and comments, answers, looked-up facts — shows it in full, and asks one question per part it inferred plus a final accept question; an answer that opens new decisions returns to the decision turns while turns remain. Agreed answers → `Settled`; unanswered at stop → `Assumed, not confirmed`; "don't know" → `Open`. The draft lands under `### Draft Acceptance Scenario` behind a `DRAFT only` first line saying whether a human reviewed it; a human stop skips the draft turn and records the draft unreviewed. `bkit-design-generate` starts its `Acceptance Scenario` from the draft and records each change as a `Decisions` row, with no further confirmation item: the human reviews the scenario again at the plan's `Acceptance Scenario confirmed` box. The plan reads the design, never the draft. An earlier run's `Settled` entries stay settled and its draft is the starting draft. `grill=false` in the session prompt skips the interview; the artifact then reads `Skipped (grill=false).` `grill=true` runs it and asks the human even with `design.grill.ask` false. `ask` false, or `runtimeHeadless` = true (`bkit counters max --point=design.grill` prints `ask` false) → no question asked, no turn ended: the tree is walked taking each recommended answer as given, every new answer lands in `Assumed, not confirmed`, the draft scenario is written unreviewed, and the artifact carries a `No human interviewed this run` line. Grill assumptions stay in the design doc; ship does not ask about them. The ideate triplet, generate and both reviewers read the section through `design-input-{RUN}.md`. A `bkit-cloud.yml` `workflow_dispatch` run is headless. |
+| 3 — Grill | — | `design-input-{RUN}.md`, newest earlier-run `design-grill-*.md` | `design-grill-{RUN}.md`, `Grill decisions` section appended to `design-input-{RUN}.md`, tracker comment (`--comment-body`) | Orchestrator interviews the human before any design work. Method adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling). Open decisions mapped as a tree; each turn asks the whole frontier (every decision whose prerequisites are settled), numbered, each with a recommended answer worded so "yes" accepts it; plain text, no host question tool. Orchestrator looks up facts; only decisions go to the human. Decision turns stop on an empty frontier, a human stop, or `design.grill.maxTurns` - 1 turns (default 6). The last turn asked is always the draft scenario turn, counted in `maxTurns`: the orchestrator drafts the acceptance scenario (`Narrative`, `Success Criteria`, `Key Edge Cases`, `Process Sketch` — the four parts of the design's `Acceptance Scenario`) from the whole context — session prompt, issue description and comments, answers, looked-up facts — shows it in full, and asks one question per part it inferred plus a final accept question; an answer that opens new decisions returns to the decision turns while turns remain. Agreed answers → `Settled`; unanswered at stop → `Assumed, not confirmed`; "don't know" → `Open`. The draft lands under `### Draft Acceptance Scenario` behind a `DRAFT only` first line saying whether a human reviewed it; a human stop skips the draft turn and records the draft unreviewed. `bkit-design-generate` starts its `Acceptance Scenario` from the draft and records each change as a `Decisions` row, with no further confirmation item: the human reviews the scenario again at the plan's `Acceptance Scenario confirmed` box. The plan reads the design, never the draft. An earlier run's `Settled` entries stay settled and its draft is the starting draft. `grill=false` in the session prompt skips the interview; the artifact then reads `Skipped (grill=false).` `grill=true` runs it and asks the human even with `design.grill.ask` false. `ask` false, or `runtimeHeadless` = true (`bkit counters max --point=design.grill` prints `ask` false) → no question asked, no turn ended: the tree is walked taking each recommended answer as given, every new answer lands in `Assumed, not confirmed`, the draft scenario is written unreviewed, and the artifact carries a `No human interviewed this run` line. Grill assumptions are recorded as `decision-answer` rows and listed in the design and ship summaries, never asked. The ideate triplet, generate and both reviewers read the section through `design-input-{RUN}.md`. A `bkit-cloud.yml` `workflow_dispatch` run is headless. |
 | 4 — Brainstorm & Ideate | `@bkit-design-brainstorm-ideate-1`, `-2`, `-3` (parallel triplet) | `design-input-{RUN}.md` | `design-brainstorm-ideate-1.md`, `-2.md`, `-3.md` | Pragmatic / optimal-tradeoff / risk-premortem lenses; effort-tier diversity (`high`/`medium`/`high`); sibling-blind. |
 | 5 — Generate Design | `@bkit-design-generate` | `design-input-{RUN}.md` (carries the `Grill decisions` section), all three brainstorms, `related-issues.md`, superseded `{YYYYMM}/{FID}-design.md` (if any) | `design-v1-draft.md` (versioned draft) | First write of deliverable design doc. Superseded design = context only, never a constraint; supplied here only — not to the sibling-blind ideate triplet. |
 | 6 — Design Review | `@bkit-design-review-1`, `@bkit-design-review-2` (parallel) | `design-v1-draft.md`, `design-input-{RUN}.md` | `design-review-1.md`, `design-review-2.md` (opinion-only logs) | Effort-tier diversity (high vs medium); sibling-blind. `REVIEW_VERDICT` = worst of two. FAIL → Failure Path. `REVIEW_SPIKE` = `Spike` header from `design-review-1.md` only. |
@@ -1018,7 +1018,7 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Unproven tests (Step 15):** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). One pause, `Question: UNPROVEN`, one item per test, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Headless → `Accept (assumed)`, which ship asks the owner to confirm. Route `summary` → Step 15.
 - **Hard blockers:** the unfixable gaps (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, and holistic gaps logged `Fixable: false`) and `**Fixable:** false` challenge findings. `Recommended: none — {why}`; "yes" never answers one. `Fix now` on one needs the owner's direction: with none, the pause asks what the fix should do and builds no task.
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
-- **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `headless`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one and keeps the verdict at CONCERNS; `/bkit-ship` asks the owner to confirm it (§ `/bkit-ship`, Confirm Assumed Items).
+- **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `headless`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one under `## Decisions Taken Without You` and keeps the verdict at CONCERNS; `/bkit-ship` asks the owner to confirm it (§ `/bkit-ship`, Confirm Assumed Items).
 - **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.tasks.maxPerGroup` tasks and `bkit.workflows.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered. From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check --no-packing` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `headless`.
 - **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, re-run that gate first through **Gate rerun** step 5. Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`), in a session only.
 - **Allowance:** every route but Stop from a verify, holistic or tests pause runs `counters grant` for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
@@ -1045,6 +1045,7 @@ Every point where a run can ask the owner has two settings under `package.json`
 - **A used-up limit asks:** with `ask` true and not headless, a used-up `build.verify`, `build.holistic`, `build.tests`, `debug.soak` or `ship.merge` limit goes to a question, never straight to the Failure Path (debug fix → SOAK first). The owner's go-on answer (`Fix now`, `Try again`, or `Accept` at a verify pause) runs `bkit counters grant`, which appends one `allowance-granted` row: that loop alone, and that group alone for verify, gets one more full allowance of `maxAttempts`. The limit becomes `maxAttempts x (1 + grants)`, read by `counters route` / `counters max` (`grants`, `allowance`) and by `challenge merge --round`; once the new allowance is used up too, the run asks again. `grant` refuses below the limit (`below-limit`) or with `ask` false (`ask-off`), exit 1, nothing written. `ask` false or headless → a used-up limit goes to the Failure Path. A question never resets a count. `build.challenge` never fails at its limit: the last round's fixes are not challenged again.
 - **Limits are fixed for the run:** `workflows start` copies the workflow's own points into the `workflow-started` row's `limits`. `counters route --point= --file= --workflow=` reads that copy and prints `limitsFrom` = `run`; a run with no copy for the point reads `package.json` (`limitsFrom` = `package.json`). `counters max --point= --file= --workflow=` reads the same copy; without `--file` it reads `package.json`. A step commit never changes them: `steps finish` with `--commit=auto` refuses when `package.json` `bkit.workflows` differs from `HEAD` → exit 13, nothing written, `changed` names each dotted key. The check reads `bkit.workflows` before a code step's `bkit:generate` runs: a difference from `HEAD` is the step's own edit and exits 13 everywhere; a difference `bkit:generate` makes also exits 13, except in bkit's own repository (its main checkout is the engine's package root) when it only adds keys, which ride the step's commit and are listed in the output and the `step-done` row as `generatedWorkflows`. In bkit's own repository finish also judges a difference already in the working file (a key the agent's own `bkit:generate` run seeded, or one an earlier refused finish left) by what `bkit:generate` makes of `HEAD`'s values: it sets the working `bkit.workflows` aside, writes `HEAD`'s into `package.json`, runs `bkit:generate`, and a working reading equal to the result was generated and rides; any other difference is the step's own edit, the working reading is put back into `package.json` as `bkit:generate` left it, written as two-space JSON with a final newline (the step's original bytes go back when that write fails), and finish exits 13, and so does a failed `bkit:generate` with such a difference. Elsewhere finish never rewrites `package.json`. In a shared checkout a `package.json` already dirty when the run started is not the step's: the commit leaves it out, so it is not checked.
 - **Headless** (`runtimeHeadless` true, GitHub Actions only) behaves as `ask: false` at every point. `bkit counters route` and `counters max` print `ask` already false when headless.
+- **Recorded and shown:** every choice taken because `ask` is false or the run is headless is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=headless --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
 - **`ask: false`:** loop questions take the recommendation; `Fix now` is applied; `Accept` is recorded as assumed. Hard blockers are still asked in a session and go to the Failure Path headless.
 - **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
 - **Progress report:** `bkit counters progress --check=<step> --fix=<step>` (and `decisions counts --loop`) → the `## Progress` block of a loop question. Counted from `status.jsonl` and git, never judged by an agent:
@@ -1155,7 +1156,7 @@ The following table describes the local discovery route and shared step mechanic
 | --- | --- | --- |
 | 1 — Start Workflow | — | Resolve `FID` (issue recovery as in design Step 1; issue-less: tracker reads, labels and comments skipped); `bkit runtime detect` → `RUNTIME_WORKTREES`; `bkit locks acquire` (main checkout; missing month bucket → current UTC month); straight after the lock, before any tracker write, `bkit worktrees setup --workflow=ship [--branch=] [--issue=]` resolves `SHIP_BRANCH` (see Branch eligibility), creates / resumes (no rebase) / adopts, writes the `.worktree-owned` marker to the outbox only for a worktree it created, and prints `branchWarning`; in the worktree `bkit status path` → `BOOK_ROOT`, `bkit workflows start --branch={SHIP_BRANCH}` refuses a checkout on another branch (exit 15, before any row), clears the stale `.deferred-blocked` / `.rebase-failed` sentinels and opens the run (its log lives in the worktree), `bkit runtime row` — so every later failure has a book to keep its record in; create `{OUTBOX}`; preflight `actions: write` once; set label `Ship`, `In Progress`. no commits on `dev`. |
 | 2 — Verify PR (Worktree Setup + Regression Guard) | — | Reconcile through `branches sync --reconcile-feature` before PR lookup, then plain-push the reconciled CI-running head. Setup and each reconciliation candidate refuse inherited unpublished dev commits. `prs probe --ship-entry` qualifies open/merged PRs against fresh feature evidence; no PR or extra work beyond a merged PR opens a new PR into dev. Scoped MCP facts pass through the same engine classifier. Record `ENTRY_HEAD`, then check the PR's CI. A safely qualified merged PR records `ship-merged-on-entry` and goes to Step 11. |
-| Confirm Assumed Items | — | `bkit decisions pending` lists the build's assumed `Accept` items nobody confirmed. In a session (never headless; `ship.merge.ask` does not apply) the orchestrator asks `Confirm` / `Reject` per item; `bkit decisions apply --by=owner` writes the answer (confirm → the real acceptance, a `docs/decisions.jsonl` row). Then `pending --defer` writes one `needs-decision` deferral per item still unconfirmed, and ship carries on and merges; `bkit workflows summary` adds a `## Ship Completed with Assumed Items` heading listing them. |
+| Confirm Assumed Items | — | `bkit decisions pending` lists the build's assumed `Accept` items nobody confirmed. In a session (never headless; `ship.merge.ask` does not apply) the orchestrator asks `Confirm` / `Reject` per item; `bkit decisions apply --by=owner` writes the answer (confirm → the real acceptance, a `docs/decisions.jsonl` row). Then `pending --defer` writes one `needs-decision` deferral per item still unconfirmed, and ship carries on and merges; `bkit workflows summary` lists them in `## Decisions Taken Without You`. |
 | 3 — Base Check | — | Reconcile and plain-push again on every integration retry before selecting `basePath`: A → Step 5; B → Step 4. `branches sync --feature-state` computes merge-aware coverage, excluding proven automatic dev-only merges and bookkeeping. New local or imported feature work invalidates prior sweep/docs coverage. A pending feature merge passes the engine's actual target to Step 4 and returns here after resolution. |
 | 4 — Integrate (Path B only) | `@bkit-ship-conflict-resolve` (exit 24 only) | `branches sync --merge --target=<pinned target>` integrates dev locally, or continues the recorded feature merge. Existing mechanical settlement handles ledgers, lockfile, generated register, embedding docs and install record, then generation. Unresolved semantic paths remain in progress for the resolver, which verifies `MERGE_HEAD` equals the caller's target. Success plain-pushes, then returns to the recorded reconciliation step or Step 5. Other failures preserve/report the existing failure evidence. |
 | 5 — Deferred Sweep | `@bkit-ship-deferred-sweep` | Recompute feature coverage after integration, then compare the recorded successful `ship-feature-coverage` state and artifact before reuse; changed or missing state reruns the sweep. The sweep uses `branches scan-diff --disabled-tests` and `ledgers triage` for mechanical facts. PASS records the covered state; FAIL writes `.deferred-blocked` and stops before merge. Missing plans are warned and the ship input supplies intended outcomes. |
diff --git a/docs/testing.md b/docs/testing.md
index 1424cdd8b..487f8a1f1 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -797,8 +797,9 @@ When adding bkit-managed file types or scope keys, extend fixture — single sou
 | --- | --- | --- |
 | `commands/workflow/counters.test.ts` | Unit | Row counting at the three positions (`current` refuses 0); fold dedup (retries survive / replays collapse); active-run scoping; group isolation; `--all-runs`; run numbering incl. resume + interleave; fail-closed value / max; `loopProgress` trend over rounds of the same scope and gate state (a round whose gate did not run reads `?`), `unknown` trend with `recommend` null, `trendLine` (a scope with a line break quoted on one line), the holistic gate's failing tests added to each holistic round (a clean verify with a red gate stays a round), `nextStrategy` equal to `status route`'s; `--point` (limit and `ask` from `package.json`, `ask` false when headless); `--of` + `--rows` summed |
 | `commands/workflow/status.test.ts` | Unit | `debugMode`/`pushMode` meta (run-level over step); last verdict / failures; all-runs strategy; `nextStrategy` and `repeatTests` from failing tests that repeat across distinct earlier attempts of every run (per group gate, a row without `failedTests` counting as none; a gate row from an older attempt or run than the round the fix follows gives `STANDARD`); `--require` failures |
-| `commands/workflow/summary.test.ts` | Unit | `bkit workflows summary` verdict from status rows: unticked build task / last test FAIL / a build with no plan file (`No plan file`) → FAIL; a FAIL a later step answers, a CONCERNS row, a Decision Pause accept or a new deferral → CONCERNS; a verify pause's `Fix now` group resolved by its verified fix tasks, an `Accept`-only pause's group resolved by the pause, an all-`Accept` holistic pause (its `Holistic verify` loop item answered `Decide`) settling the last holistic verify / remediate FAIL before it while a `Fix now` item or a `Try again` loop answer settles nothing, an all-`Accept` pause whose `Source changed` header is present and not `false` settling nothing, a red `build-holistic-gate` resolved by a later passing Step 12 run, a group or holistic gaps-fix FAIL resolved by its own gate's later passing run when a pause closed by the gate re-run (a `decision-answer` row with `by` `rerun`) for that loop and group, with `Source changed` `false`, sits between them (a gate whose last run is red, CONCERNS or PASS with failures, another answer, a re-run before the fix round, a pause for the other loop or another group, another group's gate, or a `Source changed` that is `true` or missing keeps the FAIL; a later passing holistic verify still resolves a group's gaps-fix FAIL first), a test-fix FAIL resolved by a later same-scope passing run, and a build diagnose FAIL answered by one reported as a concern (a different or missing scope still counts, and a `debug-failure-diagnose` or `debug-failure-soak` FAIL is never cleared); next step per workflow and verdict; issue ref per tracker; the `## Challenge` line naming a skipped challenge-1 from the latest `challenge-gate` row; `Publish: held` and `Docs: not synced` lines on a held build (`Publish: pr` otherwise), with the verdict and next step unchanged by `publish`; a documentation warning whose fields hold line breaks, tabs or a backtick in the path rendered as one capped line per field; `no decision recorded` lists no pause file `openDecision` skips (`unwrittenPause`), while an uncounted `CHALLENGE` pause stays listed |
+| `commands/workflow/summary.test.ts` | Unit | `bkit workflows summary` verdict from status rows: unticked build task / last test FAIL / a build with no plan file (`No plan file`) → FAIL; a FAIL a later step answers, a CONCERNS row, a Decision Pause accept or a new deferral → CONCERNS; a verify pause's `Fix now` group resolved by its verified fix tasks, an `Accept`-only pause's group resolved by the pause, an all-`Accept` holistic pause (its `Holistic verify` loop item answered `Decide`) settling the last holistic verify / remediate FAIL before it while a `Fix now` item or a `Try again` loop answer settles nothing, an all-`Accept` pause whose `Source changed` header is present and not `false` settling nothing, a red `build-holistic-gate` resolved by a later passing Step 12 run, a group or holistic gaps-fix FAIL resolved by its own gate's later passing run when a pause closed by the gate re-run (a `decision-answer` row with `by` `rerun`) for that loop and group, with `Source changed` `false`, sits between them (a gate whose last run is red, CONCERNS or PASS with failures, another answer, a re-run before the fix round, a pause for the other loop or another group, another group's gate, or a `Source changed` that is `true` or missing keeps the FAIL; a later passing holistic verify still resolves a group's gaps-fix FAIL first), a test-fix FAIL resolved by a later same-scope passing run, and a build diagnose FAIL answered by one reported as a concern (a different or missing scope still counts, and a `debug-failure-diagnose` or `debug-failure-soak` FAIL is never cleared); next step per workflow and verdict; issue ref per tracker; the `## Challenge` line naming a skipped challenge-1 from the latest `challenge-gate` row; `Publish: held` and `Docs: not synced` lines on a held build (`Publish: pr` otherwise), with the verdict and next step unchanged by `publish`; a documentation warning whose fields hold line breaks, tabs or a backtick in the path rendered as one capped line per field; `no decision recorded` lists no pause file `openDecision` skips (`unwrittenPause`), while an uncounted `CHALLENGE` pause stays listed; the `## Decisions Taken Without You` section from `decision-answer` rows with a `point` (one line per choice, `None` when empty, ship rollup of the feature's earlier design, build and debug rows, a status file with no such rows still summarises) |
 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | Unit (markdown-invariant) | No prose `Init` / `Increment`, no bare `*_ATTEMPT` comparison outside fenced blocks; counters derived in the block that routes on them, or by the routing / writing command itself (`steps finish --attempt=next` / `--attempt-of`, `counters route --of`); each derived counter maps to the right step; counted steps commit in-block or are exempted |
+| `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | Unit (markdown-invariant) | Every `ASK_POINTS` entry is classified, and each ask point's routing line in its workflow writes the choice record (`decisions apply --by=headless --point=`, `decisions record`) before it narrates; a new ask point without a record fails. |
 
 ### Deterministic bookkeeping test coverage
 
@@ -1024,7 +1025,7 @@ Live provider probes are opt-in and use disposable issues or tickets under an ex

<!-- prettier-ignore -->
 | File | Tier | Scope |
 | --- | --- | --- |
 | `commands/workflow/roadmap.test.ts` | Unit (real fixture ledgers) | Ledger projection under `tracker: none`; deterministic / idempotent regenerate; status projection incl. `ABANDONED` hidden; fail-open exit 0 (malformed line skips only its row; absent ledger bootstraps; unwritable board left as-is); consumer text byte-unchanged; duplicate-line collapse; `## Shipped` capped at 10; marker repair; no tracker block rendered. |
-| `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | Integration | Ship Step 6 `roadmap feature --strict` line run verbatim: the `SHIPPED` row lands in the worktree ledger; an unwritable ledger or a crashed command stops the step. Deferred landing of a held build: the no-PR push and `prs open` against `dev`, then the CI gate and the head-pinned merge. |
+| `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | Integration | Ship Step 6 `roadmap feature --strict` line run verbatim: the `SHIPPED` row lands in the worktree ledger; an unwritable ledger or a crashed command stops the step. Deferred landing of a held build: the no-PR push and `prs open` against `dev`, then the CI gate and the head-pinned merge. Choices taken without the owner, headless through `dist/cli.js` (`BKIT_RUNTIME=GITHUB_ACTION`): the build apply, debug record and design `--from-grill` lines end in summaries listing every choice, the comment body and the final message carry the same section, ship rolls up a design grill assumption and a build assumed accept, and a pre-change status file still summarises. |
 
 ### Compliance grader test coverage
 
