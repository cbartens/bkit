Verdict: CONCERNS
Failures: 5
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

No design artifact exists for FID `995-hand-every-subagent` (issue-based plan), so step 7 design-coverage does not apply.

- **Task 1** — `.bkit/core/engine/commands/workflow/review.ts` `open` command (emit at `:675-683`; round-2 base from the round-1 `step-done` `parentSha`, else `commit`, `:557-594`; round 1 with `--artifact` writes the open-findings artifact with no diff, `:652-668`); public CLI output field `base` (additive). Consumers: `bkit-build.md:1126` (round 2+ challenge, stdout discarded today), `bkit-build.md:1319`, `.bkit/core/.bkit/workflows.md:1000`, `:1004`. Tests: `review.test.ts` (real Git in a temporary checkout, Unit), `review.integration.test.ts`. `dist/`.
- **Task 2** — `writerProblem` in `.bkit/core/engine/ledgers/telemetry.ts:487-509` (message at `:499`). Callers `journal.ts:241`, `ledgers.ts:2011`. The only assertion on the text is `telemetry.test.ts:2293` (`toContain("missing by.model")`). `dist/`.
- **Task 3** — 44 `**Subagent:** Invoke` blocks across `bkit-design.md` (10), `bkit-plan.md` (7), `bkit-build.md` (16), `bkit-debug.md` (6), `bkit-ship.md` (5); each gains `"{BKIT}" status invocation --step=<slug> --agent=<agent>`. Engine surface: `status invocation` (`status.ts:788-1011`; unregistered `--step` exits 2 at `:909-914`; `--file` must sit in this checkout, `:933-950`; run number from `runNumber`, `:957` → `ledgers/status.ts:926-928`). Downstream readers: invocation receipts and `resolveInvocation` (`commands/lib.ts:795-846`), the completeness contract `deriveContract` (`checks/status-holes.ts:365`), which turns every `"{BKIT}"` call in a step section into a required call (`:233-246`, `:810-814`) matched against `engine-call` rows only (`:583-584`), while `status invocation` writes no `engine-call` row (`commands/lib.ts:1005-1008`); `time-split.ts:59-76` (`invocation` is a mark row, harmless). Failure Path and owner-Stop handovers (`bkit-build.md:155-162`, `:365-368`; `bkit-debug.md:125`, `:192`; `bkit-ship.md:112`, `:866`). Docs: `.bkit/core/.bkit/workflows.md` § Subagent Invocation. Register: `.bkit/instructions.md` § Local Instructions. Tests: `telemetry-workflow-writers.test.ts` (two cases removed, Step 14 guard kept).
- **Task 4** — the `.bkit/instructions.md` § Clauses register (new `workflow-subagent-run-context`, beside `workflow-subagent-context` / `workflow-subagent-cwd` at `:6781-6800`) and `pnpm instructions:sync` output into five workflows; every Context line; the `context diff` / `review open` stdout that becomes `DIFF_BASE` (`bkit-build.md:157`, `:821`, `:992-995`, `:1122`, `:1126`; `bkit-ship.md:534`). Antigravity renderer `hosts.ts:618`, `:630` (verified: the working-directory regex is global and not end-anchored). Context-reading tests: `untrusted-fence.test.ts:165-175`, `ship-invariants.test.ts`, `local-gate-audit.test.ts`, `sensitive-files.test.ts`, `workflow-shape.test.ts`, `hosts.test.ts`, `ship-verdict.integration.test.ts`. Word totals checked by `agent-text-ceiling.test.ts:1022-1030`.
- **Task 5** — a new `required` clause `workflow-reask-invocation` in five workflows; re-asks at `bkit-plan.md:282`, `:291`, `:425`, `:554`; `bkit-build.md:743`, `:744`, `:772`, `:953`, `:1062`; the challenge reformat re-run `bkit-build.md:1148` (re-runs parallel sub-step 3, `:1128-1136`). Antigravity re-ask rewrite `hosts.ts:618`. Known deferral `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-1786-7f668914` (same-invocation replay), which fresh re-ask ids address.
- **Task 6** — 12 prompts gain `ledger-invocation-named` / `ledger-append-invocation` / `ledger-engine-attribution` (register `.bkit/instructions.md:5102-5136`); `.bkit/core/.bkit/prompts.md:488`; `.bkit/core/.bkit/jsonl.md:69`, `:165-183`. Engine readers: `withInvocationBy` (`ledgers.ts:1693-1732`) fills `by`; `observedModel` defaults to `unavailable` when `--agent` is given (`status.ts:859`), so rows carry `modelSource: "unavailable"` and pass `writerProblem` (`telemetry.ts:497`). Writer sets verified: `DEFERRAL_WRITERS` holds the four deferral-writing prompts (`telemetry.ts:390-398`), knowledge and failure take any writer (`:462-464`), and decisions admit `bkit-debug-failure-remediate` and `bkit-plan-update` (`:443-448`). No new refusal.
- **Task 7** — `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-render of `.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `.agents/`, `.bkit/`, `docs/templates/`; `node dist/cli.js check`; `pnpm bkit:gate:static-unit` (`package.json:60` → `test:coverage:unit` → includes `.bkit/core/engine/**/*.test.ts` per `vitest.config.ts:21-25`, so `agent-text-ceiling.test.ts` runs); `scripts/gate/bkit-text-ceiling.json` (not edited).

## CRITICAL

- **(plan edit) Unpassable gate and an unacknowledged known failure: the word ceiling.**
  - Tasks 3-6 grow the workflow and prompt word totals, and the plan says so (plan `:172`: "The change grows the workflow and prompt word counts past the ceilings … no task edits the ceiling file").
  - `agent-text-ceiling.test.ts:1022-1030` is a Unit test that runs `bkit-text-ceiling.mjs check` on the real repo and expects exit 0. The check exits 1 when a total is above or below its ceiling (`scripts/gate/bkit-text-ceiling.mjs:6`, `:368`, `:373`). `update` refuses without a TTY (`:572`), so no build agent can raise it.
  - The test sits in `test:coverage:unit` (`vitest.config.ts:21-25`), so the following cannot pass while any task adds words: Task 7's DONE WHEN "`pnpm bkit:gate:static-unit` passes", the Verification Plan's "Full Local Gate Suite", and build Step 12 (`bkit-build.md:1200`, a full `bkit:gate:static-unit` with no `--changed-since`). The run then routes to Step 14 remediation for a failure no agent can fix (`Runs finish unattended`). The owner's update stays advisory (Manual Verification Step 3) and no task orders it.
  - Knowledge row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps` (status absent, so active) records exactly this failure. It is missing from the plan's Project Context (plan `:237`) and Documentation Consultation (`:275`).
  - Fix: acknowledge the row. Either (a) make Tasks 3-6 word-neutral, as its remediation says, or (b) add an explicit owner stop that runs `pnpm bkit:text:ceiling update` before the group, holistic and Step 12 gates, and make Task 7's DONE WHEN name that precondition instead of an unconditional pass.
- **(plan edit) Test-coverage gap: Failure Path and owner-Stop handover invocations.**
  - Task 3 adds `status invocation --step="{FAILED_STEP}" --agent=bkit-debug-abort-handover` to six handover dispatches (`bkit-build.md:155-162`, `:365-368`; `bkit-debug.md:125`, `:192`; `bkit-ship.md:112`, `:866`). No `Derived Test Matrix` row checks that each `--step=` on a new call is a registered `WORKFLOW_STEPS` slug of that workflow, or that `FAILED_STEP` is held from an engine read.
  - An unregistered or unheld step exits 2 (`status.ts:909-914`). The Failure Path holds only `--step-number={N} --step-title="{Step Name}"` (`bkit-build.md:143-145`), and the plan's own assumption (plan `:170`) is still marked "check this first".
  - The Edge Case "`status invocation` exits non-zero → Failure Path" (plan `:97`) loops back into the path that is already running for handover dispatches.
  - Ordering: Failure Path step 1 `workflows fail` appends `workflow-failed` before the handover (`workflows.ts:460-471`). `runNumber` then returns run n+1 for a FAILED last run (`ledgers/status.ts:926-928`, used at `status.ts:957`). The handover's invocation row and receipt therefore name a run that never started, and `resolveInvocation` accepts that id again once run n+1 starts (`commands/lib.ts:831-833`).
  - Fix:
    - Add a matrix row and Task 3 test: every `status invocation --step=` literal in the five workflows is a registered slug of its `--workflow`, and every non-literal step is `{FAILED_STEP}`, held from an engine output (e.g. `bkit status resume`).
    - Issue the handover id before `workflows fail`, or say which run it binds to.
    - State that a failed handover `status invocation` dispatches with the fixed `none` form instead of re-entering the Failure Path.
- **(plan edit) One `{REASK_INVOCATION}` for two parallel challengers.**
  - Task 5 (plan `:521`) makes "the challenge reformat re-run" name `{REASK_INVOCATION}`. That re-run re-dispatches sub-step 3 (`bkit-build.md:1148`), which launches `@bkit-build-challenge-1` and `@bkit-build-challenge-2` in parallel (`:1128-1136`).
  - After Task 3, sub-step 3 already issues one fresh id per agent. A single `REASK_INVOCATION`, issued per the clause "for the same step, agent and group" (plan `:349`), either binds two agent runs to one `--agent` or gives each challenger two conflicting ids in its Context. Both break Edge Case 1 (each parallel agent gets its own id).
  - No planned test catches it: Task 3's parallel test reads dispatch blocks, and Task 5's re-ask test accepts any fresh placeholder.
  - Fix: drop the reformat re-run from Task 5's list (re-running sub-step 3 re-issues per-agent ids), or extend the Task 5 test so a re-run of a parallel sub-step issues one id per agent.
- **(plan edit) Unpassable Task 3 DONE WHEN count.**
  - "each workflow's count of `**Subagent:** Invoke` lines equals its count of `status invocation` calls carrying `--agent=`" (plan `:485`) fails for `bkit-plan.md`.
  - One call at `bkit-plan.md:409` serves two alternative dispatch lines (`:410`, `:414`). Task 3's `bkit-plan.md` UPDATE names only review-1, review-2 and scope-check (plan `:478`). After Task 3 that file has 7 Invoke lines and 6 `--agent=` calls (`:275`, `:409`, `:541`, plus 3 new).
  - Fix: restate the check as the planned test's rule (each Invoke line's sub-step holds a `status invocation` naming its agent), or name splitting `:409` per branch.
- **(plan edit) Test-coverage gap: the completeness contract derived from the edited workflows.**
  - `deriveContract` reads every `"{BKIT}"` call in a numbered step section as a required call (`checks/status-holes.ts:141-143`, `:233-246`). It counts a call present only through an `engine-call` row (`:583-584`, `:810-814`), and `status invocation` writes none (`commands/lib.ts:1005-1008`).
  - Task 3 adds a non-branch `"{BKIT}" status invocation` to roughly 38 more step sections, which changes every touched step's contract. No `Derived Test Matrix` row or Verification Plan entry covers it: `status-holes.test.ts` and a `bkit completeness` verdict on a post-change run are absent from plan `:609`, `:616`.
  - Not verified: whether today's six `status invocation` steps already show as evidence holes. A text search found `"noun":"status","verb":"invocation"` in 10+ run logs (e.g. `docs/plans/202612/logs/1257-feature-unblock-bkit/status.jsonl`), but I did not read whether those are hole entries or older engine-call rows.
  - Fix: add a matrix row (Unit, `status-holes.test.ts`) asserting that a run whose dispatch steps issue invocations is judged not holey. Alternatively, plan the engine change that counts the `invocation` event as that call's evidence.

## OPTIONAL

- **Flagged high-risk surfaces** (no rule above makes them CRITICAL):
  - the shared clause register `.bkit/instructions.md`, which syncs into five workflows and 12 prompts;
  - `writerProblem`, the shared refusal reached from `journal.ts:241` and `ledgers.ts:2011`;
  - the public `bkit review open` output;
  - the Failure Path in three workflows;
  - the `status-holes.ts` contract.
- **Task 1 round-1 `base`:** `review.ts:652-668` writes no diff on round 1, so "the default range base on round 1" (plan `:332`, `:448`) reports a base for a diff that was never written. Emit `base` only when a diff was written. The build takes the round-1 base from `context diff` (`bkit-build.md:1122`) anyway.
- **Task 1 fixture values:** the round-2 base is `parentSha` first, then `commit` (`review.ts:567-572`), not "the round-1 step commit" (plan `:332`). Give the fixture's `step-done` row different `parentSha` and `commit` values so the test can tell them apart.
- **Task 1 fallback case:** the matrix row (plan `:116`) covers round 2 and the whole-run fallback (`review.ts:576-593`), but TEST FIRST names only the round-2 case (plan `:452`). Name a second test for the fallback.
- **Deferral `1008-plan-design-owner-challenge-low-bkit-core-workflows-bkit-plan-md-532`:** Task 3 gives the design close round's `status invocation` from `{REPO_ROOT}` (`bkit-design.md:635`) an agent. The stale-main-checkout run binding the deferral records applies there too. Acknowledge it.
- **Knowledge `wording-retired-prefix-of-new-text-and-loose-list-items`:** Task 4 retires the `Context: Build phase.` / `Debug phase.` / `Ship phase.` leads. Keep a retired text that is a prefix of the new clause text out of the retired block. Task 7's "a second `pnpm instructions:sync` prints nothing" is the right guard; cite the row.
- **Task 6 docs:** the `jsonl.md` § Who Wrote It rewrite has no test. That is acceptable for docs, but Task 6's DONE WHEN grep (`by\.model\b`) is the only check.
- **Verified, no action:**
  - the Antigravity working-directory rewrite is not end-anchored (`hosts.ts:630`), and the re-ask rewrite matches `invoke \`@bkit-…\`` (`hosts.ts:618`);
  - extra `invocation` rows are mark rows for timing (`time-split.ts:59-76`);
  - no Task 6 prompt gains a refusal from `KIND_WRITERS`.

## OUT OF SCOPE

- Pass `--host` / `--configured-model` / `--observed-model` on each `status invocation` (`status.ts:799-809`), so rows record a real model instead of `modelSource: "unavailable"`. This is already in the plan's Suggested Scope Expansion.
- Engine-rendered Context line (Q4 B). It would also shrink the word-ceiling growth behind the first CRITICAL.
- `bkit steps finish --invocation` (Q1), already deferred to #910.

**Review gaps:**

- `related-deferrals.md` and `related-failures.md` reached me truncated by the engine, so rows past the cut were not checked.
- From `plan-related-issues.md`, which is untrusted, only the headings were read.
- The evidence-hole effect in the fifth CRITICAL is unverified, as stated there.
- The coordinator asked me to stop investigating before I could read those run logs.
