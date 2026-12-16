Verdict: CONCERNS
Failures: 5
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

No design artifact exists (plan line 20), so design-coverage (Process step 7) does not apply. Read-only review: nothing was built, installed or run.

- **Task 1:** `diffLines` in `.bkit/core/engine/commands/workflow/test-blocks.ts:195-205` (leaf module, no imports). Today its only caller is `test-blocks.test.ts:20,190`. `testChange` (`test-blocks.ts:220`) reads `{removed, added}`, so the new `anchors` field is additive. New consumer: Task 4 `finish`. The fixture `anchors: [11, 12]` matches the existing hunk `@@ -10,2 +11,0 @@` under the plan's `c`, `c + 1` rule.
- **Task 2:** `review-findings.ts`, a near-leaf module (imports `../lib.js`, `plan-blocks.js`, a status type). It gains `parseFindingResults`, `findingResultsProblems` and `updateVerdict` beside `reviewVerdict`, and reads the #1238 `snapshotFindings` / `deriveFindingStatuses` shapes (`DeriveStatusesOptions`, line 792). Consumers: Task 4 (`steps.ts` already imports `./review-findings.js`, lines 57-70) and Task 5.
- **Task 3:** `reviewCommand.open` in `review.ts:338+`, which loads its snapshot through `foldedStepSnapshot` (lines 122-166); #1238 changes this to `latestStepSnapshot` for plan steps. It adds `--results` and the CLI spec synced into `.bkit/core/.bkit/cli.md` (`tools/cli-doc.test.ts`). Consumers: `bkit-plan.md` Step 6 and `bkit-design.md` Step 8 (Task 7).
- **Task 4 (high-risk):**
  - `finish` in `steps.ts:1489-2370` closes every step of every workflow. Related code: the agent header loop at 1582-1641; `readHeader` at 365-429, which refuses `PENDING` with `EXIT_PENDING=5` (line 215); `EXIT_INVALID=6` (line 216); the build-challenge snapshot branch at 1654-1730; `ROW_FIELDS` at 603/609, where apply-review rows carry `attempt`; `writeStepRow` at 854.
  - It adds the `stepsCommand` CLI flags.
  - `Step` in `ledgers/status.ts:298` is a public type.
  - New git I/O goes through `runGit` (`lib.ts:1049-1068`).
  - The planned import of `scrubSecrets` (`workflows.ts:637`) adds a new edge `steps.ts → workflows.ts`. `workflows.ts` already imports `steps.js` (`workflows.ts:187`) and reads `EXIT_NO_RECORD` while the module loads (`workflows.ts:3466`).
  - Readers of the row field: `summary.ts` `RESOLVED_BY` (97-99) and answer matching (690-748), `step-table.ts`, `counter-prose-audit.test.ts:658`.
  - Callers of `steps finish --step=plan-apply-review|design-apply-review`: only `bkit-plan.md:429` and `bkit-design.md` Step 8 (470-489). A text search over `*.{ts,mjs,bats,json,jsonl,sh}` found no other caller and no existing test that finishes an apply-review step.
  - Docs: `docs/data-schema.md`, `.bkit/core/.bkit/jsonl.md`, `docs/observability.md`, `docs/deployments.md`.
- **Task 5:** `buildSummary` (`summary.ts:534`), with section headings at 869-1178. The apply-review verdict it resolves through `RESOLVED_BY` is now set by the engine. A design-spike `FAIL` is resolved through a design-apply-review `PASS` (`summary.ts:690-748`). Existing `summary.test.ts` apply-review rows are at lines 160, 304, 321, 335 and 347.
- **Task 6:**
  - `bkit-plan-update.md`: step 1 at :79-83 sets `Verdict: PENDING` on every Update-only call; step 16 at :107 handles owner answers; step 17 sets the verdict; the output line is :120.
  - `bkit-design-update.md`: step 1, step 9 (owner answers), step 11 (verdict), output line :92.
  - `.bkit/instructions.md` clauses: `set-verdict` (17 carriers, :3365) and `update-verdict-*` (:5424-5470).
  - The catalog in `.bkit/core/.bkit/prompts.md`. `verdict-vocabulary.test.ts:96-105` parses the first `^Verdict:` line.
  - Every invocation of both agents depends on this: plan Step 6 (`bkit-plan.md:413`, `:417`, `:425`), the plan close path (`bkit-plan.md:542-554`), design Step 8, and the design close path (`bkit-design.md:641-645`).
- **Task 7:**
  - `bkit-plan.md` Step 6 (401-443: lines 413, 417, 420, 425, 429) and `bkit-design.md` Step 8 (470-489).
  - `.bkit/core/.bkit/workflows.md` and the render snapshots `bkit-plan.none.txt` / `bkit-design.none.txt` (`render/trackers.test.ts`).
  - The `## Local Instructions` entry at `.bkit/instructions.md:11190`, which holds the corrective line verbatim. Task 7 does not list this file.
  - The existing assertions at `workflow-shape.test.ts:2176-2217`.
- **Task 8:** `docs/testing.md`, `dist/`, mirrors via `upgrade`, the capability graph, the text ceiling, and a dogfood run (install flag parser `cli.ts:193`, `cli.ts:425-525`).

## CRITICAL

- **(plan edit) Task 4: on a rerun the diff base is the previous run's document.**
  - **The rule:** Architecture step 3 (plan line 370) and Edge Case row 101 diff against "the document's `HEAD` copy when `HEAD` tracks it, else `--prior`".
  - **Why it is wrong on a rerun:** run logs persist across runs in one folder.
    - `docs/plans/202612/logs/1000-build-one-engine/` holds `plan-input-1.md`, `plan-input-2.md` and a committed `plan-v2-reviewed.md`.
    - `plan-input-2.md` exists for 8 FIDs, and `design-input-2.md` for 2 (504, 826).
    - On a rerun, Step 6 round 1 Creates a fresh `plan-v2-reviewed.md` (`bkit-plan.md:413`), but `HEAD` still tracks the previous run's copy.
    - Design Step 8 always Creates `design-v2-reviewed.md` in its single round, so every design rerun hits the same case.
  - **What breaks:**
    - Lines the agent really changed can match the old run's text, and are refused as "unchanged". Two refusals send a re-plan or re-design to the Failure Path, which breaks `Runs finish unattended`.
    - Lines that only differ from the stale copy are accepted as proof.
  - **Missing test:** no Derived Test Matrix row covers a rerun. Rows at plan lines 129-130 cover only a first run.
  - **Fix:**
    - Pick the base from the active run. Round 1 and design always use `--prior`.
    - A later plan round uses the commit of this run's earlier `plan-apply-review` row (`activeRunRows`). Using `HEAD` is acceptable only when that row exists.
    - Add a `steps.test.ts` row: "a rerun's round 1 diffs against `--prior` although `HEAD` tracks an earlier run's `plan-v2-reviewed.md`", plus a design twin.
- **(plan edit) Task 6: the new verdict condition leaves the plan close path's corrective pass with `Verdict: PENDING`.**
  - **The rule:** Task 6 (plan line 580) and Architecture (plan line 396) scope the verdict step to "inputs carrying `## Owner answers`".
  - **Why it fails:**
    - `bkit-plan-update.md:83` sets `Verdict: PENDING` on every call that has Update and no Create.
    - The close path's corrective pass (`bkit-plan.md:554`) invokes `@bkit-plan-update` with only Context and `Update: docs/plans/{YYYYMM}/{FID}-plan.md`. It has no Read of `plan-answers.md`, so no input carries `## Owner answers`.
    - The verdict step is skipped, and `bkit-plan.md:562` commits the canonical `{FID}-plan.md` to `dev` with `Verdict: PENDING`.
  - **Who reads that header:** later steps do. For example, `bkit-build.md:593` passes it as `--artifact` to `steps finish`, and `readHeader` refuses `PENDING` with exit 5 (`steps.ts:215`, `:365-429`).
  - **Contradictions in the plan:** Edge Case row 105 ("The agent still sets the verdict") is false for this pass. Matrix row 137 locks in the wrong condition.
  - **Fix:**
    - Key the condition on the engine path, as Architecture line 395 already words it: "when the Context names a results file, leave `PENDING`; otherwise set the verdict".
    - Add a `workflow-shape.test.ts` row covering the close-path corrective invocation.
- **(plan edit) Task 4: importing `scrubSecrets` from `workflows.ts` closes a steps↔workflows import cycle, a known startup-crash pattern the plan does not acknowledge.**
  - **The change:** Task 4 READs `scrubSecrets` in `workflows.ts` (plan line 529) to scrub the stored `why`. `steps.ts` does not import `workflows.ts` today; its sibling imports are listed at `steps.ts:47-127`.
  - **The cycle:** `workflows.ts:187` imports `EXIT_NO_RECORD` from `steps.js` and reads it while the module loads, as the computed key `[EXIT_NO_RECORD]` in its command spec (`workflows.ts:3466`). The new edge makes the cycle `steps → workflows → steps`, on top of the existing cycles `steps↔tests` (`tests.ts:79`) and `steps↔tasks` (`tasks.ts:42`).
  - **The known failure:** knowledge row `workflow-ledgers-importing-tests-closes-a-steps-cycle` records the same shape.
    - A new edge changes the order in which ESM loads the modules.
    - A read at module load then throws `ReferenceError: Cannot access ... before initialization` on every `bkit` call.
    - `tsc` and the touched test file stay green; only `pnpm build && node dist/cli.js help` shows it.
  - **Gaps:**
    - The plan does not cite the row.
    - Task 4's DONE WHEN (plan line 541) has no built-CLI check, so the crash would first surface in Task 8.
    - Not reproduced: whether the crash fires depends on load order from `registry.ts:8-36`.
  - **Fix:**
    - Move `scrubSecrets` and its pattern tables (`workflows.ts` ~600-660) into a leaf module, and update its importers `review.ts:44` and `challenge.ts`.
    - Or keep `steps.ts` free of the new edge.
    - Add `pnpm build && node dist/cli.js help` to Task 4's DONE WHEN, and cite the knowledge row.
- **(plan edit) Task 7: it rewords a workflow line that `.bkit/instructions.md` stores verbatim, but has no store update and no instructions tests.**
  - **The line:** Task 7 (plan line 598) adds "keep the line numbers in `plan-update-results.md` current" to the corrective `plan-check` Context. That line is the `## Local Instructions` entry at `.bkit/instructions.md:11190`, under `- source: .bkit/core/workflows/bkit-plan.md` (`:11179`).
  - **What Task 7 lacks:**
    - an `UPDATE: .bkit/instructions.md` line;
    - the `pnpm instructions:show` read that `.agents/rules.md:204` (Shared instructions) requires;
    - a `pnpm instructions:sync` step;
    - `instructions*.test.ts` in its DONE WHEN (plan line 605).
  - **The known failure:** ACTIVE knowledge rows `instructions-store-clause-text-and-local-entries-need-hand-edits` and `renumbering-a-workflow-leaves-instructions-md-local-entries-stale` record that an edited workflow line leaves the store's text dangling and the new line uncovered. `instructions-coverage.test.ts` then fails.
  - **Why the Gate 2 sweep does not cover it:** that box (plan line 650) names `instructions*.test.ts` only generically. The runbook contract makes the task that breaks a test fix it.
  - **Fix:**
    - Add `UPDATE: .bkit/instructions.md` for the `bkit-plan.md` and `bkit-design.md` `- source:` blocks.
    - Run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then `pnpm instructions:sync`.
    - Add `instructions.test.ts`, `instructions-coverage.test.ts` and `instructions-sources.test.ts` to Task 7's DONE WHEN, and cite both rows.
- **(plan edit) Task 8: the dogfood check in DONE WHEN cannot pass.**
  - **The check:** plan line 630 runs `node dist/cli.js install --all`.
  - **Why it fails:**
    - `--all` is accepted only for `tips` (`cli.ts:455`).
    - On `install`, it reaches the module-flag check and exits 1 with `[bkit] Unknown flag: --all` (`cli.ts:517-520`).
    - `MODULE_FLAGS` at `cli.ts:193` holds only claude, cursor, opencode, codex and antigravity.
    - No task changes the parser.
  - **Correct form:** ACTIVE knowledge row `dogfood-template-mirrors-need-install-after-a-core-template-or-core-bkit-doc-edit` gives it.
  - **Fix:** `node dist/cli.js install --claude --codex --cursor --antigravity --opencode=<provider>` in the fresh scratch consumer, then `node dist/cli.js check`.

## OPTIONAL

- **High-risk flags with no other CRITICAL rule:**
  - `finish` in `steps.ts`, shared by every workflow.
  - The public type `Step` (`ledgers/status.ts:298`).
  - The new `findingResults` row field on `status.jsonl`.
  - The `RESOLVED_BY` consumer (`summary.ts:97-99`, `:690-748`).
  - The `set-verdict` clause with its 17 carriers (`.bkit/instructions.md:3365`). Task 6 should leave its text untouched and change only the two update prompts' own steps.
- **PR split advice (plan line 460):** advising a split into a Group 1 PR (engine) and a Group 2 PR (workflows) creates a broken in-between state.
  - Group 1 makes `--finding-results` required, but the shipped `bkit-plan.md:429` and `bkit-design.md` Step 8 do not pass it until Group 2.
  - Every Step 6 / Step 8 would exit 2 in between.
  - Group 1 also has no `dist/` rebuild (`.agents/rules.md:214`).
  - Recommendation: drop the split advice, or require both groups in one PR. If the split were adopted, this becomes a CRITICAL intermediate-state break.
- **Step 6 corrective pass (`bkit-plan.md:425`):** name `Update: docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md` explicitly. The agent is told to keep its line numbers current, and "both `@bkit-plan-update` invocations" (plan line 402) is unclear about whether this third invocation is included.
- **Missing matrix rows for behaviours the plan states:**
  - path containment refusal of `--finding-results` / `--prior` / `--results` (plan line 246);
  - the `scrubSecrets` and 500-character cap on the stored `why` (Edge Case row 104);
  - exit 2 when there is no prior copy (row 103);
  - the results file added to the step's commit paths.
- **`git diff --no-index`:** pass `--no-ext-diff --no-color`, as `worktrees.ts:939-941` does. A consumer's `diff.external` or `color.diff=always` setting otherwise changes the hunk headers that `diffLines` parses. `runGit`'s `gitEnv` strips only the `GIT_DIR`-family variables (`ledgers/telemetry.ts:62-69`).
- **Header line count:** `STUB_HEADER` is `Verdict: PENDING\n<!-- verdict:end -->\n\n` (`steps.ts:2377`). Assumption line 188 says "3-line verdict header", but the refusal covers lines "at or above `<!-- verdict:end -->`", which is lines 1-2. State the blank line 3 explicitly, so an `applied: 3` entry is not accepted through the anchors of a top-of-body edit.
- **Statuses `updateVerdict` ignores:** it counts only `rejected` as handled. `review open` under #1238 also derives `accepted` and stale-evidence statuses (`DeriveStatusesOptions.staleIds`, `review-findings.ts:792`). Add a matrix row that pins the intended verdict for a skipped `CRITICAL` finding whose status is `accepted`.
- **Design-spike resolution (`summary.ts:690-748`):** a design-spike `FAIL` is resolved by a design-apply-review `PASS`. An engine `CONCERNS` (one skipped `OPTIONAL`) now leaves it unresolved where the agent's `PASS` used to clear it. Add a `summary.test.ts` row pinning the intended outcome. Not fully traced in this review.
- **Escaped backticks:** the entry grammar `` - `{id}` applied: … `` contains backticks. Write it in the prompts and the clause as a double-backtick span, per ACTIVE knowledge row `escaped-backticks-inside-a-code-span-are-retokenised-by-prettier`. Otherwise prettier rewrites the line and `instructions-coverage.test.ts` fails.
- **Verdict line wording:** the new bracket text in the `Verdict:` output line must avoid uppercase words of 3+ letters (such as `HEAD` or `CLI`). `verdict-vocabulary.test.ts:96-105` reads them as verdict values. Task 6's DONE WHEN already runs that test.
- **Word ceiling:** cite knowledge row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps` in Tasks 6-7, and keep their edits word-neutral where possible.
- **If the owner answers Q2 with B:** Task 6 drops the in-document note for rejected findings that #1238 adds. It must then name #1238's planned `workflow-shape.test.ts` assertion on its own `TEST FIRST` (contradicting-tests rule).
- **Sweep coverage:** add `counter-prose-audit.test.ts` (line 658 names `plan-apply-review`) and `step-table.test.ts` to the Task 7 / Task 8 sweep.

## OUT OF SCOPE

- Fold the second `-U0` hunk parser, `addedLines` (`tools/grammar-density.ts:85`), into `diffLines`. The plan already keeps this separate.
- Fix OPEN failure `plan-update-stub-keeps-prior-verdict-header`. The plan acknowledges it and leaves it with #1238 (plan line 236).
- Per-id results for owner-answer rounds and for build's fix loop (#1000, #1013), already deferred as `1156-oos-owner-answer-rounds-engine-verdict` and `1156-oos-build-fix-loop-update-check`.

## Review gaps

- `plan-related-issues.md` (about 370KB, untrusted) was not read in full. Only its headings and the #846 section were read, and no embedded directives were found in what was read.
- The #1238 plan was read by text search only.
- `plan-review-1.md` was not read (parallel run).
- No build, test or CLI run was made. The import-cycle crash (CRITICAL 3) is inferred from code structure and the knowledge row, not reproduced.
