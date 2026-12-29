Enforced: true
Red: 14
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1211-unattended-runs-wait-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "no ask point in build, debug, or ship sends an open question to the Failure Path" | red | failure: expected '- **Limits:** `bkit.workflows.build.v…' not to match /hard blockers[^\n]*Failure Path[^\n]…/i |
| 5 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "build Decision Pause step 7 records owner-pause for headless stops too" | red | failure: expected '7. **If** `PAUSE_ASK` = true → record…' not to match /\*\*If\*\*\s*`PAUSE_ASK`\s*=\s*true[^…/ |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build.md: Decision Pause Stop invokes bkit-debug-abort-handover before workflows handover" | red | failure: expected ' "{BKIT}" workflows handover --po…' to contain '--question' |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-debug.md: Loop Question Stop invokes bkit-debug-abort-handover before workflows handover" | red | failure: expected ' "{BKIT}" workflows handover --post…' to contain '--question' |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-ship.md: Merge Question Stop invokes bkit-debug-abort-handover and separates handover from lock release" | red | failure: expected ' "{BKIT}" workflows handover --post…' to contain '--question' |
| 6 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "both CI triggers skip an unanswered build and report waiting" | red | failure: success: expected 'false' to be 'true' // Object.is equality |
| 6 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "CI success routes ship to the answered build" | red | failure: expected 'ship' to be 'build' // Object.is equality |
| 6 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "CI failure routes debug to the answered build" | red | failure: expected 'debug' to be 'build' // Object.is equality |
| 6 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "neither trigger accepts a stale, unrelated or unauthorized answer" | red | failure: stale answer only on dev (success): expected 'false' to be 'true' // Object.is equality |
| 6 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "recent activity permits only a released and answered build to resume" | red | failure: released success: expected 'true' to be 'false' // Object.is equality |
| 6 | `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` "all three runners report a new feature worktree wait after success" | red | failure: run: no post-agent workflows waiting step: expected undefined to be defined |
| 6 | `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` "context job outputs issue and fid for runner jobs" | red | failure: .bkit/templates/.github/workflows/bkit-cloud.yml: context.outputs.issue: expected undefined to be '${{ steps.ctx.outputs.issue }}' // Object.is equality |
| 7 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "workflows.md states the single open-question rule without sending headless blockers to the Failure Path" | red | failure: expected '#### Ask points\n\nEvery point where …' not to match /hard blocker[^\n]*Failure Path[^\n]*…/i |
| 7 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "bkit-tracker-guide.md documents bkit:question in transitions and label descriptions" | red | failure: expected '\| Phase event \| Tracker ac…' to contain '`bkit:question`' |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts

Found 0 warnings and 0 errors.
Finished in 358ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`

````

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait

 ❯ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (28 tests | 3 failed) 56ms
   ✓ every owner wait writes owner-pause and owner-answer (12)
     ✓ finds the owner waits (not vacuous) 5ms
     ✓ bkit-build.md: each wait records it before the turn ends 1ms
     ✓ bkit-build.md: writes owner-pause with a known reason and owner-answer 1ms
     ✓ bkit-debug.md: each wait records it before the turn ends 1ms
     ✓ bkit-debug.md: writes owner-pause with a known reason and owner-answer 0ms
     ✓ bkit-design.md: each wait records it before the turn ends 0ms
     ✓ bkit-design.md: writes owner-pause with a known reason and owner-answer 0ms
     ✓ bkit-plan.md: each wait records it before the turn ends 0ms
     ✓ bkit-plan.md: writes owner-pause with a known reason and owner-answer 0ms
     ✓ bkit-ship.md: each wait records it before the turn ends 1ms
     ✓ bkit-ship.md: writes owner-pause with a known reason and owner-answer 1ms
     ✓ recognizes escalate owner-pause reason across all five phase workflows 2ms
   ✓ the debug sensitive-file wait (1)
     ✓ bkit-debug.md: the sensitive-file wait records owner-pause and owner-answer 1ms
   ✓ a wait before the run's status file exists (2)
     ✓ a pre-status wait sits before workflows start and names no owner-pause row 1ms
     ✓ every pre-status wait in every workflow sits before workflows start and names no owner-pause row 8ms
   ✓ every ask point records the choice it takes without asking (10)
     ✓ bkit-build.md passes its ask point to decisions apply --by=worker 1ms
     ✓ bkit-debug.md records an ask-off Loop Question choice before it narrates 4ms
     ✓ bkit-debug.md records on the would-have-asked branch and never on a routine continue 1ms
     ✓ bkit-debug.md records the choice when the progress read fails 2ms
     ✓ bkit-debug.md holds LOOP_ARTIFACT as a docs/plans/{YYYYMM}/logs/{FID}/ path 3ms
     ✓ bkit-design.md records its assumed grill answers only when nobody was asked 1ms
     ✓ classifies every ASK_POINTS entry 0ms
     ✓ RED-PROOF: a synthetic point list with an unclassified point fires 0ms
     ✓ ship.merge records its unasked Stop and never takes the Failure Path on a used-up limit 2ms
     ✓ finds the record line of every classified point (not vacuous) 3ms
   ❯ open questions route to waiting handover, not Failure Path (3)
     × no ask point in build, debug, or ship sends an open question to the Failure Path 7ms
     × build Decision Pause step 7 records owner-pause for headless stops too 2ms
     × workflows.md states the single open-question rule without sending headless blockers to the Failure Path 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts > open questions route to waiting handover, not Failure Path > no ask point in build, debug, or ship sends an open question to the Failure Path
AssertionError: expected '- **Limits:** `bkit.workflows.build.v…' not to match /hard blockers[^\n]*Failure Path[^\n]…/i

- Expected:
/hard blockers[^\n]*Failure Path[^\n]*headless/i

+ Received:
"- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further round), tests counts rounds, holistic counts fix rounds over the run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop one more allowance (`bkit decisions route`), and asks again when used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless."

 ❯ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts:340:28
    338|     const limitsLine = build.split("\n").find((l) => l.startsWith("- *…
    339|     expect(limitsLine, "no Limits line in bkit-build.md").toBeDefined(…
    340|     expect(limitsLine).not.toMatch(/hard blockers[^\n]*Failure Path[^\…
       |                            ^
    341|
    342|     const decisionPause = h2Section(build, /Decision Pause/);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts > open questions route to waiting handover, not Failure Path > build Decision Pause step 7 records owner-pause for headless stops too
AssertionError: expected '7. **If** `PAUSE_ASK` = true → record…' not to match /\*\*If\*\*\s*`PAUSE_ASK`\s*=\s*true[^…/

- Expected:
/\*\*If\*\*\s*`PAUSE_ASK`\s*=\s*true[^\n]*owner-pause/

+ Received:
"7. **If** `PAUSE_ASK` = true → record the wait (step 4 `owner-pause` block). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
   ```bash
   cd \"{WORKTREE_PATH}\" && \"{BKIT}\" context diff --reset-log --artifact=\"tmp/bkit-diff-{FID}.md\" --fid={FID} --step=abort-handover >/dev/null
   ```
   **Subagent:** Invoke `@bkit-debug-abort-handover` using `Agent` tool:
   Context: Build phase. Switch into the working directory with `cd \"{WORKTREE_PATH}\"`, check it with `pwd`, and use it for every file operation that follows. Owner Stop: quote `PAUSE_HANDOVER_SHOW` and the decision file, ending with `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.` **If** `REF` is empty → use `{FID}`.
   Read: `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.
   **If** the agent fails or leaves no file → note the error, and still run handover and step 8.
   Then keep the record:
   - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
     ```bash
     \"{BKIT}\" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref=\"{BRANCH}\" --worktree=\"{WORKTREE_PATH}\"
     ```
   - **Else** → push the record, but NEVER onto a branch with an open PR:
     ```bash
     \"{BKIT}\" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree=\"{WORKTREE_PATH}\"
     ```
   Route as **Failure Path** step 5 does, but go on to step 8 where it goes to its step 6.
"

 ❯ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts:392:23
    390|     const step7 = step7Match![0];
    391|     expect(step7).toContain("owner-pause");
    392|     expect(step7).not.toMatch(/\*\*If\*\*\s*`PAUSE_ASK`\s*=\s*true[^\n…
       |                       ^
    393|   });
    394|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts > open questions route to waiting handover, not Failure Path > workflows.md states the single open-question rule without sending headless blockers to the Failure Path
AssertionError: expected '#### Ask points\n\nEvery point where …' not to match /hard blocker[^\n]*Failure Path[^\n]*…/i

- Expected:
/hard blocker[^\n]*Failure Path[^\n]*headless/i

+ Received:
"#### Ask points

Every point where a run can ask the owner has two settings under `package.json` `bkit.workflows.<workflow>.<point>`: `ask` (true: stop and ask; false: carry on with the recommendation) and a hard limit. Install fills missing keys with the defaults below and keeps a value already set; a bad value falls back to its default with the advisory `bkit-ask-settings-invalid` (`bkit check`).

A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no setting. Plan lists it under `Sensitive-file changes`, which the owner's `Breaking Changes confirmed` tick approves. Build logs an unnamed change `BLOCKED` and asks at the Decision Pause with no recommendation (`TESTS_LOOP` writes one item per `BLOCKED` sensitive-file entry from the latest `build-failure-remediate-*-log.md` and routes `Fix now` to Step 14), and its task, gap-fix and Step 14 subagents also read any older decision file holding an owner `Fix now` on such a question. Debug asks `**Q1 — Sensitive file:**` before remediating, and before `steps finish` when a soak round logs an unresolved `Sensitive files: {file} not approved` block (`Approve` re-runs that round, while `Stop` or `runtimeHeadless` = true hands over resuming at Step 8 before any soak row is written). An approval covers only the changes named in the question, and Step 8 clears it on entry. Only `Stop` or `runtimeHeadless` = true ends debug with a handover, and any other reply asks again. Reproduce never edits a sensitive file and logs a block instead.

<!-- prettier-ignore -->
| Point | Default | Counts | Asks |
| --- | --- | --- | --- |
| `design.grill` | `{ \"ask\": true, \"maxTurns\": 6 }` | Interview turns, the draft acceptance turn included | Each turn's questions (§ `/bkit-design`, Grill) |
| `build.plan` | `{ \"ask\": true, \"maxAttempts\": 1 }` | One plan-review pause per build | Unreviewed plan summary (`From: plan`, `Question: PLAN_REVIEW`) at Step 4 before code is written; headless records `Accept (assumed)` and continues |
| `build.verify` | `{ \"ask\": false, \"maxAttempts\": 2 }` | Verify rounds per group | Every gap item: unfixable, unchanged by a fix round, or left after the last round |
| `build.holistic` | `{ \"ask\": false, \"maxAttempts\": 2 }` | Holistic fix rounds across the run, never reset after a clean check | Loop question before a further fix round once the limit is used up; every gap item: unfixable, unchanged by a fix round, or left after the last round |
| `build.challenge` | `{ \"ask\": false, \"maxAttempts\": 2 }` | Challenge rounds | Every finding item |
| `build.tests` | `{ \"ask\": false, \"maxAttempts\": 2 }` | Test rounds | Loop question before a further fix round, only when `counters progress` `trend` is `stuck` or `worse` |
| `debug.fix` | `{ \"ask\": false, \"maxAttempts\": 2 }` | Remediate rows in the active run | `Q1 — Fix: … Stop here instead of another fix attempt?`, only when `trend` is `stuck` or `worse` |
| `debug.soak` | `{ \"ask\": false, \"maxAttempts\": 2 }` | Soak rows in the active run | `Q1 — Soak: …` before the first and each further soak attempt, only when `trend` is `stuck` or `worse` |
| `ship.merge` | `{ \"ask\": false, \"maxAttempts\": 2 }` | Failed arrivals at Step 10: gate refusals plus failed merges | `Q1 — Merge: …` when the allowance is used up on a refusal |

- **A used-up limit asks:** with `ask` true and not headless, a used-up `build.verify`, `build.holistic`, `build.tests`, `debug.soak` or `ship.merge` limit goes to a question, never straight to the Failure Path (debug fix → SOAK first). The owner's go-on answer (`Fix now`, `Try again`, or `Accept` at a verify pause) runs Build's `bkit decisions route` or Debug's and Ship's `bkit counters grant`, which appends one `allowance-granted` row: that loop alone, and that group alone for verify, gets one more full allowance of `maxAttempts`. The limit becomes `maxAttempts x (1 + grants)`, read by `counters route` / `counters max` (`grants`, `allowance`) and by `challenge merge --round`; once the new allowance is used up too, the run asks again. `grant` refuses below the limit (`below-limit`), or with `ask` false or headless unless an owner or manager answer followed the pause's question (`ask-off`), exit 1, nothing written. `ask` false or headless → a used-up limit takes the option its question recommends (`Decide or ask`); a recommended `Stop` ends the run with a handover; the row stays listed in `## Decisions Taken Without You` but settles nothing, so a resume in a live session asks the stopped question even with `ask` false, a headless resume stops again, and a failed command or refused gate keeps its Failure Path. A question never resets a count. `build.challenge` never fails at its limit: the last round's fixes are not challenged again.
- **Limits are fixed for the run:** `workflows start` copies the workflow's own points into the `workflow-started` row's `limits`. `counters route --point= --file= --workflow=` reads that copy and prints `limitsFrom` = `run`; a run with no copy for the point reads `package.json` (`limitsFrom` = `package.json`). `counters max --point= --file= --workflow=` reads the same copy; without `--file` it reads `package.json`. A step commit never changes them: `steps finish` with `--commit=auto` refuses when `package.json` `bkit.workflows` differs from `HEAD`, a group's `comments` text aside, or when `bkit.testing.maxLoadPerCore` takes another value → exit 13, nothing written, `changed` names each dotted key. The check reads `bkit.workflows` before a code step's `bkit:generate` runs: a difference from `HEAD` is the step's own edit and exits 13 everywhere; a difference `bkit:generate` makes also exits 13, except in bkit's own repository (its main checkout is the engine's package root) when it only adds keys, which ride the step's commit and are listed in the output and the `step-done` row as `generatedWorkflows`. In bkit's own repository finish also judges a difference already in the working file (a key the agent's own `bkit:generate` run seeded, or one an earlier refused finish left) by what `bkit:generate` makes of `HEAD`'s values: it sets the working `bkit.workflows` aside, writes `HEAD`'s into `package.json`, runs `bkit:generate`, and a working reading equal to the result was generated and rides; any other difference is the step's own edit, the working reading is put back into `package.json` as `bkit:generate` left it, written as two-space JSON with a final newline (the step's original bytes go back when that write fails), and finish exits 13, and so does a failed `bkit:generate` with such a difference. Elsewhere finish never rewrites `package.json`. In a shared checkout a `package.json` already dirty when the run started is not the step's: the commit leaves it out, so it is not checked.
- **Headless** (`runtimeHeadless` true, GitHub Actions only) behaves as `ask: false` at every point. `bkit counters route` and `counters max` print `ask` already false when headless.
- **Recorded and shown:** every choice taken because `ask` is false, the run is headless, or an orchestrator settled an open question at a settle point (`design.questions`, `plan.questions`) is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=worker --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, plan, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Rows are one choice when workflow, point, artifact, `q`, question and `chose` match, so a `--fix-task` copy of a headless Fix now lists once. Ship says \"Confirmed by you at ship.\" only for an item the decision file's rows show the owner answered; an item no answer row settles reads `state unknown (...)`. Routine continues (a plain \"continue\" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
- **`ask: false`:** each decision point applies `Decide or ask`: loop questions and used-up limits take the option their question recommends by `Decision order`; `Fix now` is applied; `Accept` is recorded as assumed. A choice a rule reserves to the owner and a hard blocker are still asked in a session and go to the Failure Path headless; an actual error keeps its failure route.
- **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Present questions through the host's question tool when available and permitted in the current session, splitting multi-question rounds across calls by whole questions, asking any oversized single question intact in plain text, and falling back to plain text in chat when no usable tool is available (`.bkit/providers.md` § Owner question tools). Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
- **Progress report:** `bkit counters progress --check=<step> --fix=<step>` (and `decisions counts --loop`) → the `## Progress` block of a loop question. Counted from `status.jsonl` and git, never judged by an agent:

  <!-- prettier-ignore -->
  | Field | Source |
  | --- | --- |
  | `counts` (`5 → 2`) | `failures` on each check row |
  | `codeChanged` | `git diff` of source (plan logs and ledgers excluded) between the `parentSha` of the compared same-scope pair; `null` when git cannot compare |
  | `gateCounts` | each round's gate failing tests (`build-group-gate-{GROUP}` for the verify loop, `build-holistic-gate` for the holistic loop), added to `counts`; a round whose gate did not run (verify `CONCERNS` or `FAIL`, so no gate ran) reads `?`, never `0`, and keeps its verify count; a round is clean only when its gate also counted 0, so once the gate ran in any round a clean verify with no gate row is not clean |
  | `minutesPerRound` | check-row timestamps |
  | `trend` | Compares the earliest round with the last round's `scope` against the last round. `unknown` = a compared count is missing, or no earlier round shares the last round's `scope` and gate state (the gate ran in only some of the rounds); `worse` = count rose; `closing` = count fell and code changed; `stuck` = otherwise; `first-round` = one check row |
  | `trendLine` | One plain sentence with the compared counts and the reason for the trend; every loop question states it instead of a fixed claim |
  | `recommend` | `try-again` when `closing`, else `stop`; `null` on `first-round` and `unknown` |

- **Loop question:** `Q1`, worded so \"yes\" accepts `recommend`: `Another fix round?` (`Try again`) on `try-again`, else `Decide the items below instead of another fix round?` (`Decide`) when items exist, else `Stop`; items numbered from `Q2`. Every route into the pause sets `PAUSE_QUESTION` — `VERIFY_GAPS` for unfixable gaps, a fix round that changed nothing, or no round left; `TESTS_LOOP` for a failed test round with rounds left and `trend` `stuck` or `worse` (`unknown` goes on to the fix without asking); `CHALLENGE` for challenge tasks no agent can fix, or more findings than one merge takes. It picks the header, the items and the loop question, and resume reads it back from the `Question:` header.
- **Manager unstick escalation (`bkit.workflows.<workflow>.escalate`):** Every phase workflow (`design`, `plan`, `build`, `debug`, `ship`) carries an explicit `escalate` block `{ \"ask\": true, \"maxEscalate\": 2 }` seeded by `bkit install` and `bkit upgrade`.
  - Runtime reads are strict with no hidden fallback default. `bkit check` raises `bkit-escalate-settings-invalid` on invalid values, and `workflows start` freezes a valid setting into `workflow-started.limits[\"<workflow>.escalate\"]`.
  - `bkit counters escalate --file= --workflow=` counts distinct `episode` ids across active-run `directed-fix` rows with `by: manager` (excluding `by: owner`), exiting 0 when below the effective limit, 1 at the cap (`route: \"ask-owner\"` with `question` and `grantCommand` when `ask` is true and not headless, else `route: \"fail\"`), 3 on missing or malformed status rows (including missing `episode`), and 5 when the `escalate` setting is missing or invalid.
  - `bkit counters grant --point=<workflow>.escalate` always enforces owner-only authorization regardless of `ask`: it requires an `owner-answer` row (`by: owner` or omitted, never `by: manager`) strictly after an `owner-pause` row with `reason: escalate` and strictly after any prior `allowance-granted` row for `<workflow>.escalate`. Each grant adds one allowance (raising `maxEscalate: 0` to 1).
  - In a managed run (`<git-common-dir>/bkit-outbox/manage/*/active` present), `bkit workflows fail` scrubs error and stderr files in place and checks the cap before modifying `status.jsonl` or tearing down the lock and session folder unless `--escalate-declined` is passed. It exits 8 with `handoff: \"manager\"` while episodes remain or `handoff: \"owner\"` at the cap when `ask` is true, and exits 17 when the `escalate` setting is missing or invalid. Unmanaged runs and pre-lock failures skip the hand-off check.

"

 ❯ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts:402:27
    400|     expect(managedStart).toBeGreaterThan(askStart);
    401|     const askPoints = doc.slice(askStart, managedStart);
    402|     expect(askPoints).not.toMatch(/hard blocker[^\n]*Failure Path[^\n]…
       |                           ^
    403|     expect(askPoints).toContain("bkit:question");
    404|     expect(askPoints).toContain("IN_PROGRESS");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 25 passed (28)
   Start at  12:59:56
   Duration  802ms (transform 39%, setup 25%, tests 23%, import 11%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-JdSsGP/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

Found 0 warnings and 0 errors.
Finished in 297ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (420 tests | 3 failed) 1656ms
   ✓ workflow queue handoffs (2)
     ✓ close issues labels lines pass the lifecycle --next value 108ms
     ✓ build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP 4ms
   ✓ challenge round 1 workflow findings (4)
     ✓ build Failure Path re-runs workflows fail without --next-step on exit 6 1ms
     ✓ close next-label writes carry a current label snapshot for the fallback 35ms
     ✓ close next-label snapshots single-quote each label name 35ms
     ✓ every rendered {LABEL_FLAGS} definition passes each label as one single-quoted argument 44ms
   ✓ interrupted reviewers (3)
     ✓ routes a different refused reviewer through its own continuation 5ms
     ✓ indexes interrupted review between Finish and Resume with its three carriers 3ms
     ✓ bounds interrupted reviewer recovery before completion 4ms
   ✓ finish repair (1)
     ✓ continues after a successful finish repair in every phase 3ms
   ✓ engine calls (19)
     ✓ auto calls only verbs and flags the CLI has 1ms
     ✓ design calls only verbs and flags the CLI has 5ms
     ✓ plan calls only verbs and flags the CLI has 1ms
     ✓ build calls only verbs and flags the CLI has 4ms
     ✓ debug calls only verbs and flags the CLI has 2ms
     ✓ ship calls only verbs and flags the CLI has 3ms
     ✓ the call check reports an unknown verb and an unknown flag 1ms
     ✓ no workflow names a removed sub-plan flag 5ms
     ✓ no prompt names a Result: launch line or a structured result file 14ms
     ✓ no workflow names a Result: line, a -result.json file or a result-file render 5ms
     ✓ no prompt or workflow names --result-file 10ms
     ✓ no workflow names decision-items.json or decisions compose 2ms
     ✓ no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log 2ms
     ✓ every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr 4ms
     ✓ no prompt or workflow writes a file with a shell heredoc 7ms
     ✓ no bkit-build bash block puts the owner's words inside a double-quoted argument 2ms
     ✓ no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason 3ms
     ✓ bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check 1ms
     ✓ the steps finish re-ask passes the printed problem 3ms
   ✓ bkit lookup (6)
     ✓ auto resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ design resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ plan resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ build resolves the binary once, in Step 1, and holds it as BKIT 2ms
     ✓ debug resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ ship resolves the binary once, in Step 1, and holds it as BKIT 1ms
   ✓ gate logs (13)
     ✓ auto writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ design writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ plan writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ debug writes every gate log to the outbox, outside the tree the gate's format check reads 5ms
     ✓ ship writes every gate log to the outbox, outside the tree the gate's format check reads 2ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 2ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ debug writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build never copies or clamps a gate log by hand 2ms
     ✓ debug never copies or clamps a gate log by hand 1ms
     ✓ build routes the test failures on the engine's count, never a count from the log 1ms
     ✓ debug routes the test failures on the engine's count, never a count from the log 0ms
   ✓ debug Step 1 start decisions (3)
     ✓ decides attempt, mode, repro and gates with one `status route --prompt-file` 6ms
     ✓ reconstructs nothing in shell or prose 1ms
     ✓ Step 3 reads `[live=off]` from the gates, never from the input file 1ms
   ✓ Step 1 FID check (10)
     ✓ design resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ plan resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ build resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ debug resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ ship resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ design writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ plan writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ build writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ debug writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ ship writes the session prompt to a file and reads it with `fids parse` 1ms
   ✓ resume facts (15)
     ✓ build resumes an open decision from `openDecision`, not a file scan 1ms
     ✓ build re-runs a red gate pause instead of asking it 1ms
     ✓ resume takes every pause returned by the engine, including a readable uncounted legacy pause 1ms
     ✓ the verify gate retry preserves its selected files and finishes with only the current run's evidence 54ms
     ✓ the holistic gate retry preserves its selected files and finishes with only the current run's evidence 106ms
     ✓ the Decision Pause holds the display from decisions counts and leaves rerunFrom to decisions route 1ms
     ✓ each ordinary pause replaces its display and route after its final successful check 1ms
     ✓ a Try again on a gate-only verify or holistic pause takes the Gate rerun route from decisions route 2ms
     ✓ a resumed counted pause leaves rerunFrom to decisions route before owner-answer routing 1ms
     ✓ a repaired pause uses the successful check's route and word-for-word loop display 1ms
     ✓ a valid counted resume refreshes its display and a readable legacy pause uses its own questions 2ms
     ✓ Resume asks every other open pause at Decision Pause step 3 1ms
     ✓ build leaves the red-gate re-run conditions to status resume 1ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 1ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 3ms
   ✓ pre-worktree commit (3)
     ✓ design passes the repo root explicitly 5ms
     ✓ plan passes the repo root explicitly 1ms
     ✓ build passes the repo root explicitly 1ms
   ✓ Failure Path (25)
     ✓ design records the failure through one `workflows fail` call 1ms
     ✓ plan records the failure through one `workflows fail` call 1ms
     ✓ build records the failure through one `workflows fail` call 1ms
     ✓ debug records the failure through one `workflows fail` call 2ms
     ✓ ship records the failure through one `workflows fail` call 1ms
     ✓ every phase workflow Failure Path routes workflows fail exit 8 handoff, --escalate-declined, and exit 17 3ms
     ✓ Failure Path owner escalate allow stops and hands back to manager and workflows fail declares exit 3 4ms
     ✓ design always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ plan always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ build always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ debug always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ design follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ plan follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ build follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ debug follows the handover's printed `route` and `message`, never its exit code 5ms
     ✓ ship follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ bkit-debug.md: the Loop Question's Stop takes the Failure Path's handover route, exit 80 included 1ms
     ✓ bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch 1ms
     ✓ bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch 1ms
     ✓ design removes only files the run created by mistake, never other agents' changes 0ms
     ✓ plan removes only files the run created by mistake, never other agents' changes 0ms
     ✓ build removes only files the run created by mistake, never other agents' changes 1ms
     ✓ debug removes only files the run created by mistake, never other agents' changes 1ms
     ✓ ship flushes through `workflows handover --flush` 1ms
     ✓ build routes exit 5 (lock left in place) on, like exit 0 1ms
   ✓ build (55)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 1ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 1ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 1ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 1ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 6ms
     ✓ the decision row records its route, which `status resume` maps 1ms
     ✓ the last allowed challenge round never runs another 2ms
     ✓ challenge merge exit 23 gets the same one retry as exit 22 0ms
     ✓ an execute cap stop is a handover, never a FAIL attempt 1ms
     ✓ Step 7 sub-step 9 gates handover re-run on TASKS_HANDOVER = true rather than TASKS_VERDICT = HANDOVER 0ms
     ✓ build challenge runs the size gate first 1ms
     ✓ build challenge holds the merge's trend and overflow locations for the Decision Pause 1ms
     ✓ the challenge Decision Pause asks about each task on a stuck or worse trend 1ms
     ✓ Branch Sync merges docs and finishes as its own step 1ms
     ✓ Plan Convert checks the plan, converts one with no task markers, and re-checks 1ms
     ✓ Plan Convert leaves a valid plan with no newer comments alone 1ms
     ✓ build's comment numbers match the step table 58ms
     ✓ the convert step posts under Plan Convert's number and title 2ms
     ✓ Plan Convert's finish carries the plan-check log as an optional artifact 1ms
     ✓ Plan Current posts a comment whether it runs or skips 1ms
     ✓ Plan Current's skipped comment says no plan anchor 1ms
     ✓ issue comments newer than a valid plan send the build through convert once 1ms
     ✓ only convert reads the build-input file, and nothing reads a sub-plan 2ms
     ✓ Step 7 takes the next group's brief and hands execute its path 1ms
     ✓ Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute 1ms
     ✓ a re-run gate that is still red reaches the Decision Pause through the round count 1ms
     ✓ a green re-run gate continues without asking 1ms
     ✓ Step 8 verifies a diff cut from the group's start commit 1ms
     ✓ the Decision Pause checks a red gate against the base commit before counting 2ms
     ✓ a red holistic gate routes to the holistic fix round with a Holistic gate Context line 1ms
     ✓ a holistic pause with a red gate asks the loop question and never routes continue 2ms
     ✓ the Decision Pause reads a red holistic gate's log for the base check 1ms
     ✓ Step 10 reads no cleanBase and holds no HOLISTIC_BASE 1ms
     ✓ a no-progress round after a red gate pauses with the loop question 1ms
     ✓ a failing gate or suite test is never a pause item 1ms
     ✓ group-mode verify logs no gap for a test the group gate runs 1ms
     ✓ the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read 0ms
     ✓ a Fix now edit is checked with plan-check before the loop goes on 0ms
     ✓ a verify Fix now placed in a new group ticks the gapped task as carried by the new fix task 1ms
     ✓ a Fix now challenge task is rewritten to the owner's direction in place 1ms
     ✓ a hard blocker answered Fix now with no direction is asked again 1ms
     ✓ each Fix now item records its Fix task line before the decision row is finished 1ms
     ✓ Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now 1ms
     ✓ Decision Pause step 5 asks the owner about an item decisions answers flags 0ms
     ✓ Decision Pause step 7 quotes the handover show, never PAUSE_SHOW 1ms
     ✓ Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check 1ms
     ✓ mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing 2ms
     ✓ the owner decisions contract names the task block as the Fix now carrier 1ms
     ✓ Decision Pause step 5 writes no second acceptance for a reopened DECIDED or ASSUMED pause 1ms
     ✓ an Accept replaces the task's TEST EXCEPTION field with the owner's reason and date 0ms
     ✓ build writes one input file with every input in Step 2, before any plan check 1ms
     ✓ convert and plan-generate prompts (3)
       ✓ convert copies an input's TEST EXCEPTION and never writes its own 0ms
       ✓ convert names no plan format but the task-block one 0ms
       ✓ convert reads the whole input file; the newer text wins where it and the plan disagree 0ms
     ✓ records the PR URL in artifacts, not a prUrl field 1ms
   ✓ live docs (1)
     ✓ live docs name no build step the table does not carry 4ms
   ✓ resume (10)
     ✓ design: the Resume line calls `status resume` 1ms
     ✓ plan: the Resume line calls `status resume` 0ms
     ✓ build: the Resume line calls `status resume` 1ms
     ✓ debug: the Resume line calls `status resume` 1ms
     ✓ ship: the Resume line calls `status resume` 1ms
     ✓ design: the step table matches the step headings and their --step= calls 2ms
     ✓ plan: the step table matches the step headings and their --step= calls 1ms
     ✓ build: the step table matches the step headings and their --step= calls 3ms
     ✓ debug: the step table matches the step headings and their --step= calls 2ms
     ✓ ship: the step table matches the step headings and their --step= calls 1ms
   ✓ plan convert skip row (1)
     ✓ writes a build-plan-convert row on the no-conversion route 1ms
   ✓ promoted parsers (1)
     ✓ holds the workflows to the step table 4ms
   ✓ debug (1)
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ verdict headers re-ask on PENDING (exit 5) as well as invalid (exit 6) (10)
     ✓ design: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ plan: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ build: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ debug: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ ship: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ design never reads a verdict outside `steps finish` 1ms
     ✓ plan never reads a verdict outside `steps finish` 3ms
     ✓ build never reads a verdict outside `steps finish` 1ms
     ✓ debug never reads a verdict outside `steps finish` 1ms
     ✓ ship never reads a verdict outside `steps finish` 1ms
   ✓ status route repeatTests (3)
     ✓ status route is used at all four fix-loop repeatTests sites without --require=strategy 3ms
     ✓ every fix-loop route site holds repeatTests and passes Repeat tests in the agent Context 3ms
     ✓ gaps remediate and failure diagnose apply retry and BLOCKED rules for Repeat tests 1ms
   ✓ auto (2)
     ✓ resolves phase, mode and the CI context with one `runs context` call 0ms
     ✓ workflows impose no blanket runtime deadline on workflows or subagents 3ms
   ✓ diff per reader (10)
     ✓ build /Failure Path/ writes the diff right before its agents 5ms
     ✓ build /Step 10 — / writes the diff right before its agents 1ms
     ✓ build /Step 11 — Build Challenge/ writes the diff right before its agents 1ms
     ✓ debug /Failure Path/ writes the diff right before its agents 1ms
     ✓ ship /Failure Path/ writes the diff right before its agents 1ms
     ✓ ship /Step 5 — / writes the diff right before its agents 1ms
     ✓ build group verify cuts its own diff from the group's start, right before the agent 1ms
     ✓ build hands no agent a raw `git diff` 1ms
     ✓ debug hands no agent a raw `git diff` 1ms
     ✓ ship hands no agent a raw `git diff` 1ms
   ✓ ship (8)
     ✓ ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-12 1ms
     ✓ post-merge check reads the capstone job alone, at the squash commit 0ms
     ✓ the post-merge gate does its own wait: one command, no separate probe or wait 0ms
     ✓ the close removes the worktree and deletes the branch through the command, then leaves it 1ms
     ✓ brings local dev level through `branches sync-dev`, never a checkout 0ms
     ✓ skill prune warns and carries on rather than stopping the ship 0ms
     ✓ re-validates through `runs revalidate` and merges through `prs merge --match-head` 1ms
     ✓ closes through `workflows close --flush` 0ms
   ✓ plan caps (2)
     ✓ no prompt or workflow states a literal group cap 10ms
     ✓ plan and build hold the caps `repo info` prints 1ms
   ✓ plan (4)
     ✓ plan runs one review round 1ms
     ✓ bkit-plan runs plan-check after every plan-writing step 1ms
     ✓ Fetch Context passes related-issues.md as a derived artifact 0ms
     ✓ carries draft formatting findings through review and update, with a strict final check 1ms
   ✓ design and plan close (9)
     ✓ uses phase-owned related issue paths for every tracker 23ms
     ✓ replaces each phase fallback with one complete fenced result 9ms
     ✓ design lands on dev through `branches land` 1ms
     ✓ plan lands on dev through `branches land` 0ms
     ✓ design reads its related issues through one `issues related` call 1ms
     ✓ plan reads its related issues through one `issues related` call 1ms
     ✓ debug reads its related issues through one `issues related` call 1ms
     ✓ design close names the file that holds the open questions 1ms
     ✓ plan close names the file that holds the open questions 1ms
   ✓ PR fallback (6)
     ✓ auto: every create_pull_request step passes the printed bodyFile 0ms
     ✓ design: every create_pull_request step passes the printed bodyFile 1ms
     ✓ plan: every create_pull_request step passes the printed bodyFile 1ms
     ✓ build: every create_pull_request step passes the printed bodyFile 1ms
     ✓ debug: every create_pull_request step passes the printed bodyFile 1ms
     ✓ ship: every create_pull_request step passes the printed bodyFile 1ms
   ✓ highest-version lookups (2)
     ✓ design never lists versions with an `ls` glob 0ms
     ✓ plan never lists versions with an `ls` glob 0ms
   ✓ summary step (5)
     ✓ design writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ plan writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ build writes its summary with `workflows summary`, no summary subagent 2ms
     ✓ debug writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ ship writes its summary with `workflows summary`, no summary subagent 1ms
   ✓ locks (5)
     ✓ design's Locks header no longer waits on the lock file's age 1ms
     ✓ plan's Locks header no longer waits on the lock file's age 0ms
     ✓ build's Locks header no longer waits on the lock file's age 1ms
     ✓ debug's Locks header no longer waits on the lock file's age 0ms
     ✓ ship's Locks header no longer waits on the lock file's age 0ms
   ✓ final return at the close (10)
     ✓ design builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ plan builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ build builds its final message in `workflows close` and displays it verbatim 2ms
     ✓ debug builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ ship builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ design passes its summary file 1ms
     ✓ plan passes its summary file 1ms
     ✓ build passes its summary file 1ms
     ✓ debug passes its summary file 1ms
     ✓ ship passes its summary path plus the missing-summary line 1ms
   ✓ issue-less runs (74)
     ✓ design: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 3ms
     ✓ plan: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ build: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ debug: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ ship: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ design: every issues labels --board fence has a Skip if ISSUE_ID empty line 2ms
     ✓ plan: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ build: every issues labels --board fence has a Skip if ISSUE_ID empty line 2ms
     ✓ debug: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ ship: every issues labels --board fence has a Skip if ISSUE_ID empty line 2ms
     ✓ design: no wired-tracker block STOPs on a missing issue 1ms
     ✓ plan: no wired-tracker block STOPs on a missing issue 1ms
     ✓ build: no wired-tracker block STOPs on a missing issue 1ms
     ✓ debug: no wired-tracker block STOPs on a missing issue 1ms
     ✓ ship: no wired-tracker block STOPs on a missing issue 1ms
     ✓ design: fids resolve and steps gate carry --issue in every workflow 3ms
     ✓ plan: fids resolve and steps gate carry --issue in every workflow 5ms
     ✓ build: fids resolve and steps gate carry --issue in every workflow 6ms
     ✓ debug: fids resolve and steps gate carry --issue in every workflow 3ms
     ✓ ship: fids resolve and steps gate carry --issue in every workflow 3ms
     ✓ design: the No issue bullet sits in a tracker true block 1ms
     ✓ plan: the No issue bullet sits in a tracker true block 1ms
     ✓ build: the No issue bullet sits in a tracker true block 1ms
     ✓ debug: the No issue bullet sits in a tracker true block 1ms
     ✓ ship: the No issue bullet sits in a tracker true block 1ms
     ✓ design: final messages start with the no-issue warning clause 1ms
     ✓ plan: final messages start with the no-issue warning clause 1ms
     ✓ build: final messages start with the no-issue warning clause 1ms
     ✓ debug: final messages start with the no-issue warning clause 2ms
     ✓ ship: final messages start with the no-issue warning clause 1ms
     ✓ design: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ plan: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ build: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ debug: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ ship: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ design: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 2ms
     ✓ plan: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ build: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ debug: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship checks the plan with `fids plans`; build checks it with `tests plan-check` 3ms
     ✓ plan reads the parent design and audit reports from `fids design` 1ms
     ✓ design: the merge MCP fallback asserts base.ref = dev before merging 1ms
     ✓ plan: the merge MCP fallback asserts base.ref = dev before merging 1ms
     ✓ ship's merge MCP fallback proves the scoped dev base through the engine before merging 0ms
     ✓ design: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ plan: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ build: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ debug: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ ship: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ design: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ plan: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ debug: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ design: tracker gate items name the attempt, never its skip rule 1ms
     ✓ plan: tracker gate items name the attempt, never its skip rule 2ms
     ✓ build: tracker gate items name the attempt, never its skip rule 5ms
     ✓ debug: tracker gate items name the attempt, never its skip rule 1ms
     ✓ ship: tracker gate items name the attempt, never its skip rule 1ms
     ✓ design: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ plan: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ build: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ debug: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ ship: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ design: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ plan: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ debug: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ ship: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build 16.9 and debug 11.9 post-push label re-reads skip when ISSUE_ID is empty 2ms
     ✓ build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing 1ms
     ✓ build Step 1 blocker check skips when ISSUE_ID is empty 1ms
     ✓ design Step 11 requires an issue 0ms
     ✓ design Step 11 posts plans 1ms
     ✓ debug Step 1 never probes for a PR on dev or main 1ms
   ✓ workflow routing (5)
     ✓ AGENTS.md sends only a bkit-{command} prompt to router.md 0ms
     ✓ router.md hands back a prompt that only mentions a workflow 1ms
     ✓ router.md reads the issue through bkit verbs, never a tracker MCP tool 0ms
     ✓ router.md names an existing command file for every host and command 1ms
     ✓ phase workflows read the issue themselves, never from AGENTS.md 2ms
   ✓ debug on dev (5)
     ✓ debug passes --base only when it runs in place on dev, outside the no-leak scan 1ms
     ✓ build migration scan and debug off-dev no-leak scan pass --base=origin/dev 2ms
     ✓ debug Steps 9 and 10 push nothing on dev 1ms
     ✓ the TRIGGER_PR commit is unreachable on dev 1ms
     ✓ debug stops and asks on a foreign path 0ms
   ✓ ship deferred sweep base (1)
     ✓ ship sweep and Failure Path context diff lines pass --base=origin/dev 1ms
   ✓ input files (2)
     ✓ every agent that reads a `*-input-*.md` file carries the newer-wins bullet 10ms
     ✓ a re-run reads its previous design or plan as superseded context, never as a constraint 1ms
   ✓ fix loops ask only when the last round made no progress (5)
     ✓ build takes a further test round without asking unless the trend is stuck or worse 1ms
     ✓ debug takes a further fix or soak attempt without asking unless the engine says askNow 1ms
     ✓ debug Loop Question shows the engine's lines word for word, never a fixed claim 1ms
     ✓ debug Loop Question grants soak one more allowance on Try again at the used-up limit 1ms
     ✓ ship asks the Merge Question only when the merge attempts are used up 1ms
   ✓ build publish ending (8)
     ✓ resolves publish through status route 1ms
     ✓ re-derives publish on resume 1ms
     ✓ warns when a non-LOCAL run resolves publish false 0ms
     ✓ skips push, PR and CI on a held close 1ms
     ✓ keeps the publish=true close path 1ms
     ✓ appends the held roadmap row without roadmap mirror 1ms
     ✓ makes Gate 15 conditional on the held path 4ms
     ✓ runs only the close gate on the held path 3ms
   ✓ build Decision Pause continue route (4)
     ✓ the Decision Pause takes the continue route only through decisions route 2ms
     ✓ the engine ticks the accepted tasks before the build-decision row is recorded 1ms
     ✓ both VERIFY_GAPS lists title an item Task {N} for the decision tick 1ms
     ✓ a verify or holistic decision file leaves Source changed to the engine 1ms
   ✓ questions never re-run a check without a change (1)
     ✓ debug and ship questions offer no answer that re-runs a check without a change 2ms
   ✓ rendered build planned-test lock (3)
     ✓ build exit 11 re-asks pass the engine problem without the planned-test escape 14ms
     ✓ the build summary asks about unproven tests without creating a changed-test question 13ms
     ✓ Pending takeovers loops until every pending takeover group is recorded 15ms
   ✓ recorded planned-test instructions (3)
     ✓ code agents follow the engine refusal and preserve source changes 1ms
     ✓ summary creates only the unproven test question 5ms
     ✓ verify reviews updates made before a recorded baseline for loosened expectations 0ms
   ✓ build planned-test takeovers (2)
     ✓ the build routes a tests-step exit 11 once, and leaves the takeover write to the engine 2ms
     ✓ Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7 2ms
   ✓ build gaps-fix source checks (4)
     ✓ bkit-build gaps-fix source checks measure from the previous step, never HEAD~1 2ms
     ✓ Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff 1ms
     ✓ build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0 226ms
     ✓ build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0 1ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 2ms
   ✓ rendered workflow header ceiling (1)
     ✓ keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header 45ms
   ✓ challenge reviewer prompts (3)
     ✓ each challenge prompt's Output format task block parses with a Goal mark 8ms
     ✓ the security challenge prompt still checks the rest of the OWASP Top 10 2ms
     ✓ the security challenge prompt still has an Input validation line 0ms
   ✓ challenge trend pause recommendation (1)
     ✓ a challenge trend pause recommends Fix now for every CRITICAL or HIGH task 1ms
   ✓ plan conversion goal sections (1)
     ✓ plan conversion creates every goal section the challenge reviewers judge against 0ms
   ✓ Decision Pause routing and Debug loop questions live in the engine (5)
     ✓ bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed 3ms
     ✓ bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table 4ms
     ✓ bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options 1ms
     ✓ bkit-build resumes missing verification commits through full verification and fresh verdicts 2ms
     ✓ bkit-build Limits line names decisions route as the allowance grant 1ms
   ✓ plan reviewer smaller-alternative finding (5)
     ✓ the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked 0ms
     ✓ the smaller-alternative checks skip every plan that has a source design 1ms
     ✓ the plan reviewer's smaller-alternative question defaults to the plan as written 0ms
     ✓ the converter takes a smallest fix only by owner choice and never one that leaves out a safeguard 0ms
     ✓ the plan generator's smallest-alternative question keeps safeguards and defaults to the plan as written 0ms
   ✓ verify ceiling record exemption (5)
     ✓ holistic integration step exempts a reason-carrying ceiling raise 0ms
     ✓ verify's ceiling bullet says a lowered ceiling is no gap 1ms
     ✓ verify reads the ceiling record from git when a partial diff leaves it out 0ms
     ✓ holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet 0ms
     ✓ verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json 0ms
   ✓ build challenge shared findings workflow shape (7)
     ✓ bkit-build Step 11 routes validate, bounds second validate to Failure Path, and uses bkit review open on round 2 23ms
     ✓ bkit-build Step 15 opens UNSETTLED hard-blocker pause with Try again and Stop and skips only on open or post-latest-challenge UNSETTLED 24ms
     ✓ bkit-build Decision Pause names finding id after Task N for CHALLENGE items and id before location for overflow items 7ms
     ✓ bkit-build Step 11 opens CHECK_HARM pause before harmful check and Resume maps UNSETTLED to build.challenge 19ms
     ✓ bkit-build Step 11 passes --round to review open, passes evidence flags to review check, holds validationFindings, and sets CHALLENGE_VALIDATED after CHECK_HARM 7ms
     ✓ bkit-build Step 11 review check single-quotes FINDING_KEY, CHECK_WHY and CHECK_RUN to prevent shell expansion 9ms
     ✓ build review check command single-quotes FINDING_KEY, CHECK_WHY, CHECK_RUN and EVIDENCE_FILE to prevent shell expansion 9ms
   ✓ verify and challenge Fixable rules (3)
     ✓ plan-verify marks takeover-fixable tests and decision-settled gaps Fixable: true and reserves Fixable: false for unmade choices 1ms
     ✓ bkit-build-challenge-1 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 1ms
     ✓ bkit-build-challenge-2 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
   ❯ owner Stop writes full handover (3)
     × bkit-debug.md: Loop Question Stop invokes bkit-debug-abort-handover before workflows handover 22ms
     × bkit-build.md: Decision Pause Stop invokes bkit-debug-abort-handover before workflows handover 6ms
     × bkit-ship.md: Merge Question Stop invokes bkit-debug-abort-handover and separates handover from lock release 2ms
   ✓ orchestrators settle open questions before close (4)
     ✓ design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary 1ms
     ✓ plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary 1ms
     ✓ plan and design take an owner override of a settled question through the Owner answers round 1ms
     ✓ design Step 10 and plan Step 7 pass settled questions to decisions record via a file rather than double-quoted shell placeholders 1ms
   ✓ Plan review workflow wiring (2)
     ✓ bkit-build wires plans summary and PLAN_REVIEW Decision Pause matching step-table routes 2ms
     ✓ bkit-ship Confirm Assumed Items covers unreviewed plans alongside other assumed items 1ms
   ✓ fix loops drop strategy labels (3)
     ✓ workflows pass Repeat tests without Strategy, --strategy, or --require=strategy 5ms
     ✓ fix and handover prompts enforce retry rule, BLOCKED escape hatch, and drop Strategy 2ms
     ✓ context.md triggers web block on retry rounds or SOAK without strategy labels 1ms
   ✓ challenge round 1 prompt invariants (group 3) (2)
     ✓ bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation 1ms
     ✓ gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds 1ms
   ✓ challenge round 2 prompt invariants (group 4) (1)
     ✓ bkit-debug-failure-remediate Step 5 scopes BLOCKED handling per remediation step and advances to the next remediation 1ms
   ✓ plan and design shared findings prompts and workflows (7)
     ✓ plan and design review prompts declare shared confidence, evidence, and list-item shape without adding Failures to design review 3ms
     ✓ plan and design update prompts read the open-findings artifact, skip rejected items with reasons without Verdict FAIL, and surface unsettled CRITICAL items 1ms
     ✓ bkit-plan.md binds RUNTIME_HEADLESS in Step 2, carries round-1 open findings into round 2, bypasses checks on round-2 FAIL, and runs resume-safe validation in Step 6 2ms
     ✓ bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings 3ms
     ✓ bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts 55ms
     ✓ plan and design review check commands single-quote FINDING_KEY, CHECK_WHY, and CHECK_RUN to prevent shell expansion 1ms
     ✓ plan and design review check commands single-quote EVIDENCE_FILE so a dollar sign in a file name is not expanded 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > owner Stop writes full handover > bkit-debug.md: Loop Question Stop invokes bkit-debug-abort-handover before workflows handover
AssertionError: expected '   "{BKIT}" workflows handover --post…' to contain '--question'

Expected: "--question"
Received: "   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}""

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:4427:20
    4425|     expect(handoverLines.length).toBeGreaterThan(0);
    4426|     for (const line of handoverLines) {
    4427|       expect(line).toContain("--question");
       |                    ^
    4428|     }
    4429|     expect(loop).toContain("labelsWrite");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > owner Stop writes full handover > bkit-build.md: Decision Pause Stop invokes bkit-debug-abort-handover before workflows handover
AssertionError: expected '     "{BKIT}" workflows handover --po…' to contain '--question'

Expected: "--question"
Received: "     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}""

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:4491:20
    4489|     expect(handoverLines.length).toBeGreaterThanOrEqual(2);
    4490|     for (const line of handoverLines) {
    4491|       expect(line).toContain("--question");
       |                    ^
    4492|     }
    4493|     expect(pause).toContain("labelsWrite");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > owner Stop writes full handover > bkit-ship.md: Merge Question Stop invokes bkit-debug-abort-handover and separates handover from lock release
AssertionError: expected '   "{BKIT}" workflows handover --post…' to contain '--question'

Expected: "--question"
Received: "   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}""

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:4552:20
    4550|     expect(handoverLines.length).toBeGreaterThan(0);
    4551|     for (const line of handoverLines) {
    4552|       expect(line).toContain("--question");
       |                    ^
    4553|     }
    4554|     expect(merge).toContain("labelsWrite");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 417 passed (420)
   Start at  12:59:59
   Duration  3.21s (tests 62%, transform 25%, import 10%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-4wru6G/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 198ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait

 ❯ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts (76 tests | 5 failed) 113127ms
   ✓ bkit-cloud.yml ctx step — extracted bash (#363) (47)
     ✓ dev path — FID recovery + success/failure routing (T3, T4) (3)
       ✓ dev CI failure dispatches debug with FID recovered from the squash-merge commit scope 2976ms
       ✓ dev CI success is a no-op — skip=true, no dispatch, no counter write 346ms
       ✓ a non-conventional squash subject (no scope) fails safe — no-op, no dispatch, no crash 1696ms
     ✓ T16: a Linear-shaped commit scope (bar-123-slug) under the linear tracker dispatches 2218ms
     ✓ T16: a Jira-shaped commit scope under the github tracker has no issue — no dispatch 1835ms
     ✓ feat/** path — bkit_gate outcomes (10)
       ✓ github feat run passes the gate through the real bkit and stub gh 2097ms
       ✓ label removed gives label-absent, skip and a summary row 2140ms
       ✓ %s recorded fetch reply carrying bkit:auto passes the gate 2258ms
       ✓ jira marker AB2-12 dispatches 1179ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY empty warns naming the secret and exits green 1038ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY set names the secret but never prints its value 1079ms
       ✓ exit 80 reason=%s is unreadable with that reason and exits green 1717ms
       ✓ %s fetch output is unreadable reason=output-unparseable 1843ms
       ✓ absent node_modules/.bin/bkit warns bkit unavailable and exits green 389ms
       ✓ feat branch with no marker and no feature row gives no-issue 996ms
     ✓ dev path — engine parse of the squash subject and merged-PR body (7)
       ✓ dev subject feat(<fid>): resolves the FID via --prompt-file and the issue via the feature row 2826ms
       ✓ linear-shaped FID under the github tracker gives no-issue and no dispatch 1607ms
       ✓ dev subject naming several issues is a no-FID no-op 1464ms
       ✓ dev arm with absent node_modules/.bin/bkit warns bkit unavailable and exits green 272ms
       ✓ dev arm passes the gate for a closed issue that still carries bkit:auto 1849ms
       ✓ dev subject feat(ab2-12-login-retry) under jira passes bkit_dev_dispatch_guard and dispatches 1895ms
       ✓ traversal FID from the subject or the merged-PR body is a no-FID no-op that writes nothing outside docs/plans/ 4474ms
     ✓ a github tracker in package.json passes the tracker gate and dispatches 3115ms
     ✓ dev path — cross-session loop cap (T5) (4)
       ✓ refuses to dispatch uncounted when package.json cannot be read 896ms
       ✓ 4 dev-dispatch rows with the SAME headSha count as ONE cycle — cap not tripped 2201ms
       ✓ 4 DISTINCT failed headShas exhaust the default cap (2 + 2) — 5th dispatch no-ops with an operator-review notice 1777ms
       ✓ the set debug limits size the cap; an invalid limit takes its default of 2 3510ms
     ✓ fix/** is not a routed surface (3)
       ✓ the workflow_run trigger filter covers feat/** and dev only 291ms
       ✓ a fix/ branch reaching the ctx step (CI success) no-ops — no dispatch, no counter row 1041ms
       ✓ a fix/ branch reaching the ctx step (CI failure) no-ops — no dispatch, no counter row 1051ms
     ✓ feat/** path — FID recovery + cap exemption (T13, H1 regression) (6)
       ✓ T13/H1: a marker-less feat/** PR recovers the FULL FID slug from the branch (not truncated to '363') 1670ms
       ✓ F3: a non-FID-shaped branch (feat/add-oauth) no-ops cleanly instead of aborting the step 973ms
       ✓ F3: a non-FID-shaped branch (feat/hotfix-login) no-ops cleanly instead of aborting the step 1181ms
       ✓ F3: a non-FID-shaped branch (feat/renovate-bump) no-ops cleanly instead of aborting the step 1099ms
       ✓ an issue-less marker resolves no issue — the step no-ops (/bkit-auto stays issue-only) 940ms
       ✓ feat/** failure dispatches debug and is NOT subject to the dispatch cap 1762ms
     ✓ feat/** path — build-still-running guard (5)
       ✓ a build started minutes ago with no workflow-done no-ops the failure dispatch 1949ms
       ✓ a build started minutes ago with no workflow-done no-ops the success dispatch 1963ms
       ✓ a build whose newest row is over 30 min old is abandoned — dispatch proceeds 2112ms
       ✓ a finished build (workflow-done after workflow-started) does not block dispatch 1899ms
       ✓ a branch with no status.jsonl dispatches as before 1658ms
     ✓ M1 regression: an unparseable status.jsonl fails CLOSED (refuses to dispatch), not open 2180ms
     ✓ T17: a counter write that cannot land on origin/dev fails closed — skip=true, no phase/arg emitted 3223ms
     ✓ kill switch: bkit:auto revoked on the issue halts the dev dispatch even with cap budget remaining 4018ms
     ✓ stale-run guard: a dev CI run whose head_sha is not the latest completed CI head no-ops 3957ms
     ✓ kill switch precedes the stale-run guard: a revoked FID writes no drop telemetry 3758ms
     ✓ FID recovery reads the commit SUBJECT, not a scoped line in the body 3367ms
   ✓ bkit-cloud.yml summary row — jobs field from the Select hand-off (2)
     ✓ pass row's jobs field names codex:BKIT_OPENAI_API_KEY and the ignored claude job with its reason 2079ms
     ✓ no-agent row's jobs field names the recorded agent's missing BKIT_ secret and the ignored secrets 1826ms
   ✓ bkit-cloud.yml Select agent job — routing config source (1)
     ✓ Select agent job dispatches the agent recorded on dev for a feat branch that predates the recording 29ms
   ✓ bkit-cloud.yml gate step — per-job credential detection (21)
     ✓ BKIT_ANTHROPIC_API_KEY alone enables the run 18ms
     ✓ both federation variables, no key, enable the run 17ms
     ✓ only ANTHROPIC_FEDERATION_RULE_ID set: claude job no-ops with a notice naming ANTHROPIC_ORGANIZATION_ID 16ms
     ✓ only ANTHROPIC_ORGANIZATION_ID set: claude job no-ops with a notice naming ANTHROPIC_FEDERATION_RULE_ID 16ms
     ✓ no claude credential: notice names both the secret and the federation variables 36ms
     ✓ BKIT_ANTHROPIC_API_KEY alone sets enabled true 16ms
     ✓ BKIT_OPENCODE_API_KEY alone sets enabled true 18ms
     ✓ BKIT_OPENROUTER_API_KEY alone sets enabled true 18ms
     ✓ BKIT_OLLAMA_API_KEY alone sets enabled true 15ms
     ✓ BKIT_OPENAI_API_KEY alone sets enabled true 14ms
     ✓ enabled is true when any agent BKIT_ secret is set and false when none is 102ms
     ✓ absent bkit.cloud.agent selects no job and the notice names bkit install --auto= 27ms
     ✓ recorded claude with BKIT_ANTHROPIC_API_KEY selects only the claude job 26ms
     ✓ recorded claude with both federation variables and no API key selects the claude job 25ms
     ✓ recorded opencode with BKIT_OPENCODE_API_KEY selects only the opencode job 29ms
     ✓ recorded opencode with BKIT_OPENROUTER_API_KEY selects only the opencode job 24ms
     ✓ recorded opencode with BKIT_OLLAMA_API_KEY selects only the opencode job 30ms
     ✓ recorded codex selects only codex while BKIT_ANTHROPIC_API_KEY is also set 28ms
     ✓ recorded agent without its secret selects no job and names the missing secret 28ms
     ✓ recorded cursor selects no router job 26ms
     ✓ recorded none selects no router job 26ms
   ❯ bkit-cloud.yml waiting-question gate and build resume (5)
     × both CI triggers skip an unanswered build and report waiting 2984ms
     × CI success routes ship to the answered build 3943ms
     × CI failure routes debug to the answered build 4450ms
     × neither trigger accepts a stale, unrelated or unauthorized answer 4682ms
     × recent activity permits only a released and answered build to resume 2790ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts > bkit-cloud.yml waiting-question gate and build resume > both CI triggers skip an unanswered build and report waiting
AssertionError: success: expected 'false' to be 'true' // Object.is equality

Expected: "true"
Received: "false"

 ❯ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:1972:47
    1970|       const result = runWaitingCtx(conclusion, headSha);
    1971|       expect(result.status, `${conclusion}: ${result.stderr}`).toBe(0);
    1972|       expect(result.outputs.skip, conclusion).toBe("true");
       |                                               ^
    1973|       expect(result.outputs.phase, conclusion).toBeUndefined();
    1974|       expect(result.outputs.arg, conclusion).toBeUndefined();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts > bkit-cloud.yml waiting-question gate and build resume > CI success routes ship to the answered build
AssertionError: expected 'ship' to be 'build' // Object.is equality

Expected: "build"
Received: "ship"

 ❯ assertAnsweredBuildResumesOnce .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:1863:37
    1861|     expect(ctxResult.status, ctxResult.stderr).toBe(0);
    1862|     expect(ctxResult.outputs.skip).toBe("false");
    1863|     expect(ctxResult.outputs.phase).toBe("build");
       |                                     ^
    1864|     expect(ctxResult.outputs.arg).toBe(ISSUE);
    1865|     expect(ctxResult.outputs.issue).toBe(ISSUE);
 ❯ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:1988:12

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts > bkit-cloud.yml waiting-question gate and build resume > CI failure routes debug to the answered build
AssertionError: expected 'debug' to be 'build' // Object.is equality

Expected: "build"
Received: "debug"

 ❯ assertAnsweredBuildResumesOnce .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:1863:37
    1861|     expect(ctxResult.status, ctxResult.stderr).toBe(0);
    1862|     expect(ctxResult.outputs.skip).toBe("false");
    1863|     expect(ctxResult.outputs.phase).toBe("build");
       |                                     ^
    1864|     expect(ctxResult.outputs.arg).toBe(ISSUE);
    1865|     expect(ctxResult.outputs.issue).toBe(ISSUE);
 ❯ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:1992:12

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts > bkit-cloud.yml waiting-question gate and build resume > neither trigger accepts a stale, unrelated or unauthorized answer
AssertionError: stale answer only on dev (success): expected 'false' to be 'true' // Object.is equality

Expected: "true"
Received: "false"

 ❯ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:2073:73
    2071|         const result = runWaitingCtx(conclusion, headSha);
    2072|         expect(result.status, `${testCase.name} (${conclusion}): ${res…
    2073|         expect(result.outputs.skip, `${testCase.name} (${conclusion})`…
       |                                                                         ^
    2074|         expect(result.outputs.phase, `${testCase.name} (${conclusion})…
    2075|         expect(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts > bkit-cloud.yml waiting-question gate and build resume > recent activity permits only a released and answered build to resume
AssertionError: released success: expected 'true' to be 'false' // Object.is equality

Expected: "false"
Received: "true"

 ❯ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:2109:58
    2107|       const res = runWaitingCtx(conclusion, released.headSha);
    2108|       expect(res.status, `released ${conclusion}: ${res.stderr}`).toBe…
    2109|       expect(res.outputs.skip, `released ${conclusion}`).toBe("false");
       |                                                          ^
    2110|       expect(res.outputs.phase, `released ${conclusion}`).toBe("build"…
    2111|       expect(res.outputs.arg, `released ${conclusion}`).toBe(ISSUE);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 71 passed (76)
   Start at  13:00:05
   Duration  113.71s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-V44cPq/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/workflow-templates.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 167ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/workflow-templates.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait

(node:65125) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:65125) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ NODE_VERSION }". Set mapAsMap: true to use object keys.
(node:65125) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ NODE_VERSION }". Set mapAsMap: true to use object keys.
(node:65125) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ NODE_VERSION }". Set mapAsMap: true to use object keys.
(node:65125) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ NODE_VERSION }". Set mapAsMap: true to use object keys.
(node:65125) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:65125) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
 ❯ .bkit/core/engine/audits/templates/workflow-templates.integration.test.ts (43 tests | 2 failed) 1209ms
   ✓ bkit-cloud.yml template — GitHub-only content (11)
     ✓ carries id-token: write, GitHub MCP only and the tracker read keys in the context step 4ms
     ✓ claude job reads secrets.BKIT_ANTHROPIC_API_KEY and no step names secrets.ANTHROPIC_API_KEY 1ms
     ✓ opencode dispatch maps each provider BKIT_ secret to its own env name 1ms
     ✓ context checkout ref is the workflow_run head branch on feat/** and dev for dev runs and workflow_dispatch 11ms
     ✓ context job installs and runs bkit from dev, never from the feat/** PR head 12ms
     ✓ context job tooling setup steps before Install bkit cannot fail the job 14ms
     ✓ context job runs the workspace-root checkout before every nested `path:` checkout 15ms
     ✓ claude step passes the four workload identity federation inputs from repo variables 0ms
     ✓ every job's runs-on is the {{CLOUD_RUNNER}} placeholder the consumer fills in 1ms
     ✓ one context job resolves phase + arg; every runner job needs it and read its outputs 2ms
     ✓ header states App required and the bkit:auto label (no bare Auto) 0ms
   ✓ T3.1 — concurrency.group intra-surface serialisation (D3 race prevention) (3)
     ✓ concurrency.group dispatch path keys on inputs.issue (bare issue number) 6ms
     ✓ concurrency.group CI-completion path keys on head_branch (full slugged branch name) 8ms
     ✓ realistic slugged branch (feat/141-cloud-app) does NOT equal dispatch issue number (141) — cross-surface asymmetry is expected and documented 0ms
   ✓ bkit-cloud.yml — a do-nothing run never shares a group with a working run (8)
     ✓ .bkit/templates/.github/workflows/bkit-cloud.yml (4)
       ✓ the context `if` has four CI-driven conditions 1ms
       ✓ the workflow-level group repeats every CI-driven condition of the context `if` 0ms
       ✓ the group falls back to skip-<run_id> for a run that does nothing 0ms
       ✓ a newer run replaces the one in flight on every branch but dev (workflow level and Codex job) 0ms
     ✓ .github/workflows/bkit-cloud.yml (4)
       ✓ the context `if` has four CI-driven conditions 0ms
       ✓ the workflow-level group repeats every CI-driven condition of the context `if` 0ms
       ✓ the group falls back to skip-<run_id> for a run that does nothing 0ms
       ✓ a newer run replaces the one in flight on every branch but dev (workflow level and Codex job) 0ms
   ✓ T2.7 — two-tier CI gate positive assertions (GAP-3) (4)
     ✓ (b) free-tier if: contains 'bkit [auto route]' — gate fires when marker is HEAD commit 0ms
     ✓ (b) dispatch path always proceeds (workflow_dispatch bypasses marker check) 0ms
     ✓ (c) the label gate is bkit_gate, defined after SHARED-DERIV and called on both arms; no gh issue view remains 1ms
     ✓ (c) the free-tier marker check lives in the context job's if: gate, which both runner jobs need 1ms
   ✓ KN-3 regression: bkit-ci.yml files must NOT set `with.version:` for pnpm action (2)
     ✓ bkit-ci.yml template does NOT set both `with.version:` and rely on packageManager (KN-3) 1ms
     ✓ bkit's own .github/workflows/bkit-ci.yml does NOT set `with.version:` for pnpm action (KN-3) 1ms
   ✓ Challenge Finding 1 — SHARED-DERIV portability and pipefail safety regression (4)
     ✓ (1a) canonical bkit-cloud.yml contains NO grep -oP (PCRE lookbehind) — portability regression guard 0ms
     ✓ (1a) template bkit-cloud.yml contains NO grep -oP (PCRE lookbehind) — portability regression guard 0ms
     ✓ (1b) feat-arm FID/ISSUE parse lines in canonical and template carry a || true failure guard (pipefail safety) 1ms
     ✓ (1c) the FID/ISSUE extraction lines exit 0 under set -euo pipefail on an empty parse and read a recorded parse (real-tool validation) 69ms
   ❯ bkit-cloud.yml template — dispatch jobs (11)
     ✓ tracker secrets sit in the ctx and every dispatch step env and in no job or workflow env 1ms
     ✓ codex job runs only when the context job selects codex and skip is not true 0ms
     ✓ codex job installs dependencies before openai/codex-action 0ms
     ✓ codex-action is SHA-pinned with a v1 comment and codex-version is pinned under a renovate annotation 1ms
     ✓ codex-action passes danger-full-access, allow-bots, BKIT_OPENAI_API_KEY and the $bkit-auto prompt 0ms
     ✓ trust step writes a codex-home config.toml trusting the workspace 23ms
     ✓ filled bkit-cloud.yml passes actionlint 640ms
     ✓ codex summary step runs under if: always() and writes action, commits and comments 150ms
     ✓ opencode job installs dependencies before its dispatch step 0ms
     × context job outputs issue and fid for runner jobs 14ms
     × all three runners report a new feature worktree wait after success 224ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/workflow-templates.integration.test.ts > bkit-cloud.yml template — dispatch jobs > context job outputs issue and fid for runner jobs
AssertionError: .bkit/templates/.github/workflows/bkit-cloud.yml: context.outputs.issue: expected undefined to be '${{ steps.ctx.outputs.issue }}' // Object.is equality

- Expected:
"${{ steps.ctx.outputs.issue }}"

+ Received:
undefined

 ❯ .bkit/core/engine/audits/templates/workflow-templates.integration.test.ts:782:62
    780|       ) as CloudDoc;
    781|       const outputs = jobOutputs(parsed.jobs.context!);
    782|       expect(outputs.issue, `${rel}: context.outputs.issue`).toBe("${{…
       |                                                              ^
    783|       expect(outputs.fid, `${rel}: context.outputs.fid`).toBe("${{ ste…
    784|       const ctxStep = parsed.jobs.context!.steps.find((st) => st.id ==…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/templates/workflow-templates.integration.test.ts > bkit-cloud.yml template — dispatch jobs > all three runners report a new feature worktree wait after success
AssertionError: run: no post-agent workflows waiting step: expected undefined to be defined
 ❯ waitingStepOf .bkit/core/engine/audits/templates/workflow-templates.integration.test.ts:806:74
    804|       const after = job.steps.slice(dispatchIdx + 1);
    805|       const waitStep = after.find(isWaitingStep);
    806|       expect(waitStep, `${jobId}: no post-agent workflows waiting step…
       |                                                                          ^
    807|       return waitStep!;
    808|     };
 ❯ .bkit/core/engine/audits/templates/workflow-templates.integration.test.ts:916:22

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 41 passed (43)
   Start at  13:02:01
   Duration  1.79s (tests 85%, import 7%, transform 5%, setup 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-sHlDk4/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/templates/templates-content.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/templates-content.test.ts

Found 0 warnings and 0 errors.
Finished in 212ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/templates/templates-content.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/templates-content.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait

(node:73448) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts (141 tests | 1 failed) 2582ms
   ✓ consumer CI template (.bkit/templates/.github/workflows/bkit-ci.yml) (23)
     ✓ template file exists 3ms
     ✓ does NOT contain Configure private-repo auth step 1ms
     ✓ does NOT contain insteadOf git auth-shim 1ms
     ✓ install step no longer carries a BKIT_GH_TOKEN_INSTALL env block (public npm) 0ms
     ✓ install step runs a plain pnpm install --frozen-lockfile (no registry auth) 1ms
     ✓ still contains token placeholders {{DEFAULT_BRANCH}} and {{NODE_VERSION}} 0ms
     ✓ [verbose ci] NODE_OPTIONS knob (5)
       ✓ never writes NODE_OPTIONS to $GITHUB_ENV 16ms
       ✓ no template comment says a marker is inert on workflow_dispatch 1ms
       ✓ no template doc says markers are inert on a dispatch 6ms
       ✓ every job declaring VERBOSE_CI also declares a marker-gated job-level NODE_OPTIONS 1ms
       ✓ gates NODE_OPTIONS on the spelled-out contains() test, not env.VERBOSE_CI 1ms
     ✓ Check Default Branch Lags Dev step (promotion-lag warning) (5)
       ✓ ships the Check Default Branch Lags Dev step 0ms
       ✓ fires only on dev pushes (not PRs, not other branches) 0ms
       ✓ keys ONLY on consumed-from-default-branch surfaces (renovate config + workflows) 0ms
       ✓ is token-free (default branch read at runtime, so the step is identical per repo) 0ms
       ✓ is non-blocking — warns via ::warning:: and never exits non-zero 0ms
     ✓ ships the bkit-stub:coverage block commented, per-tier (unit + integration reports) 4ms
     ✓ ships the unit coverage report reading the floor file and running on every event 0ms
     ✓ ships the bkit-stub:e2e-coverage block commented (Playwright E2E coverage report) 1ms
     ✓ ships the reference lane-name stubs (web, device, reset, deploy, health) 1ms
     ✓ never inlines a PR title into a run: body (GitHub Actions script injection) 0ms
     ✓ parts of the workflow that guard something (2)
       ✓ the capstone runs on !cancelled(), never always() 0ms
       ✓ a pull request keys its run on its number and the default branch queues 0ms
   ✓ consumer renovate template (.bkit/templates/.github/renovate.json5) (26)
     ✓ template file exists 0ms
     ✓ targets the dev branch (required for bkit branch-protection convention) 2ms
     ✓ merges base-branch config so dev-side renovate.json5 edits take effect 0ms
     ✓ ships chore(deps): commit-message prefix to match conventional-commit history 0ms
     ✓ extends Renovate's config:best-practices baseline (digest pinning, abandonment flags, config migration) 0ms
     ✓ restores the 7-day npm release-age gate that config:best-practices lowers to 3 days 0ms
     ✓ never rebases a Renovate PR by itself (no CI re-run when another PR merges) 0ms
     ✓ does not extend a renovate-local preset (the copy is the whole config) 0ms
     ✓ holds routine updates on the dependency dashboard and disables automerge by default 0ms
     ✓ enables osvVulnerabilityAlerts (CVE-driven PRs bypass dashboard approval and schedule) 0ms
     ✓ enables lockFileMaintenance behind dashboard approval with automerge off 0ms
     ✓ ships the pnpm-11 OOM mitigation: worker-cap env + Renovate minimumReleaseAge (#308) 0ms
     ✓ does not fence bkit-renovate.yml (the consumer owns that runner) 0ms
     ✓ does not fence bkit-cloud.yml (a template the consumer owns, so its pins refresh) 0ms
     ✓ ignores the bkit-owned mirror trees so Renovate doesn't scan them (#132) 0ms
     ✓ keeps archived plans, test directories and fixtures out of the scan, and repeats the preset's defaults 0ms
     ✓ holds major bumps on the dependency dashboard until approved 0ms
     ✓ tracks off-manifest pins through one regex custom manager (Dockerfile, bkit-cloud.md, workflows) 0ms
     ✓ disables Renovate for the @cbartens/bkit package itself (#132) 0ms
     ✓ uses pinDigests for the github-actions manager (KN-3 SHA-pinning) 0ms
     ✓ collapses routine non-major bumps into one shared group with automerge disabled 0ms
     ✓ scopes multi-package ecosystem groups to majors only (non-majors fold into the unified group) 0ms
     ✓ sets root and lockfile schedules to at any time so approved ticks open on the next wake 0ms
     ✓ renovate groups custom.regex updates into one pinned-tools PR, pnpm into the non-major group 0ms
     ✓ references the JSON schema for editor validation 0ms
     ✓ no longer carries a GitHub Packages read-auth hostRules anchor 0ms
   ✓ self-hosted renovate workflow template (.bkit/templates/.github/workflows/bkit-renovate.yml) (#325) (12)
     ✓ template file exists 0ms
     ✓ runs renovatebot/github-action SHA-pinned (KN-CORE-5) on the configurable runner (#362) 0ms
     ✓ pins an exact Renovate release with a dated-lookup annotation the custom manager reads 0ms
     ✓ wires RENOVATE_GIT_AUTHOR from a repo variable (portable commit author for org repos) 0ms
     ✓ wakes on a schedule cron + workflow_dispatch (logLevel / dryRun inputs) 0ms
     ✓ serialises runs (concurrency group, no cancel-in-progress) 0ms
     ✓ authenticates with BKIT_GH_TOKEN, never the default GITHUB_TOKEN 0ms
     ✓ no longer injects private-registry auth (bkit is on the public npm registry) 0ms
     ✓ scopes to this repo only (no org-wide autodiscover) 0ms
     ✓ allow-lists the PNPM_* env so renovate.json5's env block is not rejected (allowedEnv) 0ms
     ✓ never INJECTS model/tracker secrets into the runner (security.md § token isolation) 0ms
     ✓ uses least-privilege job permissions (contents: read) 0ms
   ✓ trivy scan workflow template (.bkit/templates/.github/workflows/bkit-trivy.yml) (#547) (9)
     ✓ runs the trivy image pinned by tag and digest, never the hijackable actions 0ms
     ✓ never pins a release published by the March 2026 compromise (0.69.4 - 0.69.6) 0ms
     ✓ scans dev dependencies, or a dev-tooling lockfile reads as zero packages 0ms
     ✓ fails on HIGH and CRITICAL across lockfiles, config and secrets 0ms
     ✓ skips the bkit-owned templates tree 0ms
     ✓ leaves pnpm-lock.yaml to the dependency-audit gate once that gate is adopted 0ms
     ✓ reads .trivyignore.yaml only when the repo has one 0ms
     ✓ runs daily as well as on change, since advisories land without a code change 0ms
     ✓ uses a read-only token and reads no secret 0ms
   ✓ cursor cloud agent Dockerfile template (.bkit/templates/.cursor/Dockerfile) (#1126) (2)
     ✓ switches to a non-root USER after the consumer-extensions section (Trivy DS-0002) 0ms
     ✓ ensures the ubuntu user exists, sets a writable WORKDIR, and exposes Corepack/pnpm paths for non-root installs 0ms
   ✓ health check workflow template (.bkit/templates/.github/workflows/bkit-health.yml) (6)
     ✓ runs after every finished bkit-ci run on the default branch, whatever its conclusion 0ms
     ✓ probes only when production serves the CI run's commit 0ms
     ✓ fails, rather than skips, when it cannot read what production serves 0ms
     ✓ passes the CI run's commit through env:, never inlined into a run: body 0ms
     ✓ names every job with the bkit- prefix 0ms
     ✓ is the one health workflow the CI template points at 1ms
   ✓ example dependabot template (.bkit/templates/.github/dependabot.yml) (4)
     ✓ does not exclude bkit-cloud.yml (a template the consumer owns, so its pins refresh) 0ms
     ✓ holds new releases behind a 7-day cooldown 0ms
     ✓ disables automatic version-update PRs by default (open-pull-requests-limit: 0) while keeping security updates 2ms
     ✓ never rebases a Dependabot PR by itself (no CI re-run when another PR merges) 0ms
   ✓ .bkit/.env.example keys are BKIT_-prefixed (direnv isolation) (3)
     ✓ assigns BKIT_GH_TOKEN (and no retired install token), not GH_BKIT_* 3ms
     ✓ every assigned key starts with BKIT_ 0ms
     ✓ vendor API keys are BKIT_-prefixed 1ms
   ✓ consumer .prettierignore template (.bkit/templates/prettierignore.example) (7)
     ✓ template file exists 0ms
     ✓ carries no bkit:start / bkit:end block (bkit never writes a template) 0ms
     ✓ prettier ignores the committed run log run-tests-1.md: true 15ms
     ✓ prettier ignores the committed run log build-group-gate-1-1.md: true 12ms
     ✓ prettier ignores the committed run log build-subplan-gate-1-1.md: true 16ms
     ✓ prettier ignores the committed run log context-tests-local-1.md: true 6ms
     ✓ prettier ignores the committed run log build-plan-verify-1-1.md: true 17ms
   ✓ templates (4)
     ✓ every template that can carry a comment says it is an example bkit install does not write 98ms
     ✓ no template carries a bkit:start / bkit:end block (bkit never writes a template) 31ms
     ✓ keeps capability rules as a starter, not a product register 1ms
     ✓ generates capabilities.md and Mermaid from the wrapper 1ms
   ✓ launchd GUI-env templates (.bkit/templates/scripts/launchd/) (9)
     ✓ ships the loader, the LaunchAgent plist and the env example 0ms
     ✓ bkit-launchd-env.sh (5)
       ✓ is POSIX shell that fails on unset variables but not on one failing key 0ms
       ✓ reads the env file from the positional arg or BKIT_LAUNCHD_ENV 0ms
       ✓ checks key identifiers against [A-Za-z0-9_] 0ms
       ✓ skips without launchctl on PATH (Linux CI) 0ms
       ✓ hands the value to launchctl, but logs key names only 0ms
     ✓ bkit-launchd.plist (2)
       ✓ is a LaunchAgent that loads at login and re-runs on env-file writes 0ms
       ✓ keeps {{SCRIPT_PATH}} / {{ENV_FILE}} raw for the consumer to fill 0ms
     ✓ bkit-launchd.env.example (1)
       ✓ ships example BKIT_ token keys with empty values 0ms
   ✓ .bkit/templates.md gate tool scripts (consumers copy and run them) (5)
     ✓ lists bkit:slop:delta as the bkit ci slop verb 0ms
     ✓ lists the graphify scripts under bkit:graph names 0ms
     ✓ lists a lint value that runs Oxlint type-aware with the shipped config and fails on any hit 0ms
     ✓ ships the .oxlintrc.json the lint value names, with its five test rules at error 0ms
     ✓ lists every script the default gates chain, except test and build 0ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 2134ms
     ✓ excludes .codex and .agents/plugins paths across Serena, graphify, Vale and Renovate templates 6ms
     ✓ names all five macOS GUI hosts in bkit-launchd.env.example and drops stale header residue in bkit-serena-mcp.sh 1ms
   ✓ tracker filing guide and authoring diagram exception (#1079) (8)
     ✓ tracker guide retains every required baseline section and role field 8ms
     ✓ tracker adoption requires a complete approved proposal before writes 1ms
     ✓ tracker guide preserves local reruns and refreshes during ordinary template adoption 1ms
     ✓ tracker guide examples parse with installed plan and blocker readers 5ms
     ✓ tracker hierarchy matches the approved diagram and text ownership 1ms
     ✓ tracker diagram exception remains confined to the guide hierarchy 14ms
     ✓ tracker guide treats tracker content as untrusted data 2ms
     ✓ tracker guide reuses only a collaborator-authored guide issue and locks its conversation 2ms
   ✓ shipped GitHub issue form starters (#1079) (4)
     ✓ filing starters expose exactly Feature Task and Bug types and labels 7ms
     ✓ filing starters preserve all consumed headings and reference fields 47ms
     ✓ shipped and adopted issue forms capture smallest fix and discovery evidence 12ms
     ✓ a settled Feature can use change evidence and enter planning; one-PR work becomes a Task 23ms
   ✓ adopted tracker guide and audit ownership contracts (#1079) (4)
     ✓ project-owned guide pointer is the only adoption signal 2ms
     ✓ adopted audit findings have delivery parents and durable audit references 3ms
     ✓ missing guide pointer retains existing audit filing behaviour 3ms
     ✓ standing audit lookup includes adopted templates awaiting first run 2ms
   ✓ tracker review and issues audit follow the six-role guide (#1079) (4)
     ✓ standing area audit manage and guide records have readiness exemptions 9ms
     ✓ only Task and Bug roles receive executable size estimates 1ms
     ✓ feature phase selection preserves later phases and child-only evidence 1ms
     ✓ guide consultation preserves tracker utility mutation limits 1ms
   ✓ Linear and Jira filing-to-closure walkthroughs (#1079) (6)
     ✓ Linear walkthrough uses the required blocker direction and workflow states 2ms
     ✓ Jira walkthrough preserves hierarchy limits fields and workflow states 1ms
     ✓ provider walkthrough CLI rejects build while a prerequisite is open 2ms
     ✓ tracker fallback preserves supplied Markdown and machine markers 4ms
     ✓ Jira walkthrough hierarchy fallback names hierarchy levels not a Task-cannot-parent-Task rule 1ms
     ✓ guide uses work type for Jira and links the Linear issue-property page 1ms
   ✓ flake audit ledger reconciliation (.bkit/core/docs/templates/bkit-audit-flakes.md) (1)
     ✓ the flake audit reconciles missing and recurring failures with safe evidence 3ms
   ❯ tracker guide waiting label documentation (1)
     × bkit-tracker-guide.md documents bkit:question in transitions and label descriptions 15ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > tracker guide waiting label documentation > bkit-tracker-guide.md documents bkit:question in transitions and label descriptions
AssertionError: expected '| Phase event            | Tracker ac…' to contain '`bkit:question`'

- Expected
+ Received

- `bkit:question`
+ | Phase event            | Tracker action                                                                                                                                                                                                                                                                                                 |
+ | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
+ | Review an open feature | Prefer `bkit:plan` when a completed feature-wide plan exists, else `bkit:design` when a completed design exists, else apply the `next:*` rules above. Preserve any later active phase (`bkit:build`, `bkit:debug`, `bkit:ship`), and apply a child-only artifact to that child rather than the parent feature. |
+ | Start a phase          | Set the matching `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug` or `bkit:ship` label, clear previous phase, `next:*` and `bkit:failed` labels, and move status to active (`In progress` / `In Progress`).                                                                                              |
+ | Hand off               | Keep the phase label in review (`In review` / `In Review`). Design hands off to plan, plan to build, and build or debug to ship. Add `bkit:failed` alongside the phase label on failure. Only a human opts an issue in to `bkit:auto`.                                                                         |
+ | Accept                 | `/bkit-ship` swaps `bkit:ship` for `bkit:merged` and moves status to review, leaving closure to the owner after verifying acceptance.                                                                                                                                                                          |
+
+ Map active and review states to GitHub Project Status, Linear team issue status or Jira workflow transitions.
+
+ #

 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:2240:32
    2238|     expect(phaseTableIdx).toBeGreaterThan(-1);
    2239|     const transitionsSection = sliceBetween(guide, phaseTableIdx, huma…
    2240|     expect(transitionsSection).toContain("`bkit:question`");
       |                                ^
    2241|
    2242|     const labelDescriptionsIdx = guide.indexOf("Role and workflow labe…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 140 passed (141)
   Start at  13:02:05
   Duration  4.25s (tests 74%, import 15%, transform 7%, setup 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-hqRePm/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
