Verdict: CONCERNS
Failures: 3
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **A stale manager marker binds a run, against the owner-approved authority boundary.** The Edge Cases row "A stale marker that still lists the FID | Treated as bound" and Assumption 1 make `managedRunFor` honour any `<git-common>/bkit-outbox/manage/*/active` line naming the FID, but `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority says stale `active` files never activate Group `2` exceptions, and the plan's own row `1300-manager-answers-honoured-only-in-bound-runs` cites that sentence as its rationale; the plan names no departure key and asks no open question, and Assumption 1's "what breaks" line covers only the marker format. Add an open question with the consequence (a standalone build or debug run on the same FID acts on an old manager answer, and `--by=manager` keeps working, while a leftover marker lists the FID) and options such as: A) accept that the engine cannot tell a stale marker from a live one, and reword the boundary sentence so removing a finished run's marker is the manager's job; B) give the marker a liveness signal the engine checks, a new marker contract with the manual prompt on #260. (plan edit)
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:100`, `:195`
  **Confidence:** likely
  **Evidence:** `.bkit/core/.bkit/workflows.md:1088-1089` ("Standalone `/bkit-*` runs, unrelated ad hoc chats, and stale `active` files never activate Group `2` or Group `3` exceptions"); `related-decisions.md:25292` (`1153-managed-run-ask-point-authority`, `decided.by: owner`, "the strict active managed-run session boundary"); `related-decisions.md:25639` (rationale of `1300-manager-answers-honoured-only-in-bound-runs`: "stale or unrelated markers never activate them").

- **Task 2 breaks existing tests that no task names, so Group 1's gate goes red.** Removing `--by=headless` and changing `choiceLine` breaks three files Task 2 does not list: `workflows.integration.test.ts` runs `decisions apply --by=headless --point=build.plan` in three cases, attended and with the default `build.plan` `ask: true`, so a rename to `--by=worker` is also refused by Task 2's new `ask: true` check and the cases need a headless runtime or a frozen `ask: false`; the `ship-verdict.integration.test.ts` case `CLI decision provenance survives persistence and resume` looks up the workflow line starting `"{BKIT}" decisions apply --by=headless`, which no longer exists once `bkit-build.md` says `--by=worker`; and `summary.test.ts` expects `(headless, GITHUB_ACTION)` where the new choice line prints the writer first. Task 2's UPDATE lines and the Supersession Inventory name only `decisions.test.ts`, `owner-wait-rows.test.ts` and `counter-prose-audit.test.ts`. Add an UPDATE line for each of the three files with the intended fix, so the task fixes the tests it breaks. (plan edit)
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:555-557`, `:469-471`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts:735`, `:878`, `:940` (`"--by=headless", "--point=build.plan"`, `limits: {}`); `.bkit/core/engine/shared/settings.ts:254` (`"build.plan": { ask: true, max: 1 }`); `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts:657`, `:700`; `.bkit/core/engine/commands/workflow/summary.test.ts:2716`, `:2761`.

- **Task 7's DONE WHEN cannot pass without editing a file no task names.** Its `git grep -n -E 'by=headless|…' -- .bkit/core/.bkit …` matches `.bkit/core/.bkit/providers.md:323` ("`--by=manager` and `--by=headless` get no ask and no refusal on any host"), and the issue's Smallest fix asks to change every doc that names the old values, but only Task 6 reads `providers.md` and no task updates it. Add an UPDATE line to Task 7 for that § Guardrails `Owner answers` row (`--by=worker`). (plan edit)
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:665-676`
  **Confidence:** proven
  **Evidence:** text search for `by[= ]headless` over `.bkit/core/.bkit` hits `providers.md:323`; issue body § Smallest fix ("Change the `Decide or ask` text and every doc, prompt and host copy that names the old values").

## OPTIONAL

- **Task 1's DONE WHEN says existing tests still pass, but its mapping breaks assertions that Task 2 fixes.** Once `parseStatusLines` reads `by: "headless"` as `worker`, the folded items and `decisions answers` output that `decisions.test.ts` checks for `by: "headless"` read `worker`; `decisions.test.ts` is updated only in Task 2. Both tasks sit in Group 1, so the group gate is unaffected, but move those expectation updates into Task 1 or narrow its DONE WHEN so the task can be ticked on its own.
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:524`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/decisions.test.ts:2624` (`pauseItems(out)… toMatchObject({ by: "headless", fixTask: 31 })`), `:4825` (`answers.json.items[0]… { q: 1, by: "headless" }`); `open-decision.ts:207` (the fold parses through `parseStatusLines`).

- **Task 3 creates a module import cycle.** It exports `SEVERITY` from `summary.ts` for `whoMayAnswer` in `open-decision.ts`, while `summary.ts` already imports from `open-decision.ts`. Move the pattern into `open-decision.ts` (or `plan-blocks.ts`) and have `summary.ts` import it, which keeps one copy and no cycle.
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:578`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/summary.ts:15-21` (imports from `./open-decision.js`), `:150` (`const SEVERITY`).

- **Task 4 adds `--reason`, `--step` and `--goal` to `apply` without saying they stay refused on the other `--by` values.** The existing test `refuses --reason as an unknown flag` expects `--by=owner … --reason=words` to exit 2 and name `reason`. State in Task 4 that the three flags are refused unless `--by=manager`, and name that test as one that must keep passing, so the owner path gains no free-text field.
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:608`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/decisions.test.ts:2762-2772`; `apply` flag list at `decisions.ts:1303-1340` (no `reason`, `step` or `goal` today).

- **Several Edge Cases rows have no Derived Test Matrix row.** No test covers: one call mixing a manager answer and an owner-only `Accept` writing no row at all; `CHECK_HARM`, `UNSETTLED`, `UNPROVEN` and `CHANGED_TESTS` exiting 7 (only `PLAN_REVIEW` is tested); `--reason` with a line break; and the 2026-12-24 comment's "A point that is not in the table prints owner only" as printed output (Task 3 tests only the rule). The all-or-nothing refusal is the safety property of a role-gated write; add rows and land each in Task 3, 4 or 6 within the caps.
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:87`, `:91`, `:92`, `:108-153`
  **Confidence:** likely
  **Evidence:** Edge Cases rows at plan lines 87, 91 and 92; issue comment 2026-12-24 § Tests to add.

- **Task 6 must restructure `pauseDisplay`'s early return, which its UPDATE line does not say.** `pauseDisplay` returns an empty `show` when the pause has no loop `decision-counts` row, so a `PLAN_REVIEW` pause never reaches an appended block; the test `counts shows a plan review as owner only` needs the block built before that return.
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:648`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/decisions.ts:295-296` (`if (loop === undefined) return { ...rerun, show };`).

- **Q2's recommendation names the wrong deciding step.** Option A is a read fallback to old values, which `.agents/rules.md` § Repo Authoring **bkit migrations** (a rule, so Decision order step 1) allows only as an owner-confirmed migration that "sits in the install / upgrade path"; an earlier decision (step 2) cannot outrank it. Say in Q2 that A departs from the rule's location clause, so the owner's answer approves that departure explicitly.
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:207-212`
  **Confidence:** likely
  **Evidence:** `.agents/rules.md` § Repo Authoring **bkit migrations** ("Engine code reads only the current file shape, with no fallback to an old name or layout … Each migration is idempotent, sits in the install / upgrade path").

- **The Context and the Suggested Scope Expansion disagree on one deferral.** The Context lists `1153-manager-answer-command-and-attribution-readers` among the rows this change closes at ship, while the first expansion row says the plan builds only part of it and must fold the rest in or re-defer it before ship closes the row. Make the Context line point at that open choice.
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:22`, `:266`
  **Confidence:** proven
  **Evidence:** plan lines 22 and 266.

- **In-flight runs meet the removed flag value as soon as this lands.** A worker that loaded the old `bkit-build.md` calls `--by=headless` against the new engine and gets exit 2; the Rollback `Risk window` covers only status rows. Note the risk, and keep the refusal text naming `worker` so an agent can retry with the new value.
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:494-499`
  **Confidence:** possible
  **Evidence:** Breaking Changes row 1 (plan line 169); Rollback Strategy table.

- **Guard test fixtures keep the removed value.** `--by=headless` stays in `guardrails-tiers.test.ts:2047`, `shell-permissions.test.ts:211`, `:1699`, `:1702` and `install/modules/index.integration.test.ts:1032`; they still pass, because the guard only matches `owner`, but they name a value the CLI refuses. Decide whether to switch them to `--by=worker` (guard tests may count as sensitive files) or leave them, and say which.
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:181`
  **Confidence:** proven
  **Evidence:** text search for `by[= ]headless` across `.bkit/core/engine/**/*.test.ts`.

- **Three keys in the Suggested Scope Expansion table could not be confirmed.** `902-show-every-choice-challenge-low-bkit-core-workflows-bkit-design-md-342`, `958-agents-orchestrator-write-challenge-low-bkit-core-workflows-bkit-build-md-290` and `guard-decisions-apply-owner-variable-bypass` appear in neither `related-deferrals.md` nor `related-failures.md`, while the plan's other cited keys do; check them against the ledgers.
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:268`, `:273`, `:274`
  **Confidence:** possible
  **Evidence:** text search of the folded `related-deferrals.md` and `related-failures.md` (known hits `1214-…-79facc62` and `1180-…-6180b6f1` found).

## OUT OF SCOPE

- A liveness contract for `<git-common>/bkit-outbox/manage/*/active` markers (who writes a marker, what it holds, and when it is removed) belongs with the manager prompt on #260 or the managed-run marker work in #1073, not with this engine change.

## SUGGESTED SCOPE EXPANSION

- `1180-oos-manager-answer-kind` — `related-deferrals.md` (TRIAGED, "Adding --by=manager and counting those answers as taken without the owner"): this plan builds exactly that; close it with this change by human decision, beside the three rows the Context lists.
- #1303 — Show owner-answer commands only in the guard's standard form (open, `plan-related-issues.md`): overlaps Task 6's printed owner commands; keep separate, and have Task 6 print only the standard form (quoted absolute path, `--by=owner` first) so #1303's planned check passes.
- #1334 — Owner waits answered through decisions apply are counted as idle (open, `plan-related-issues.md`): its fix closes an `owner-pause` on a `decision-answer` with `by: owner`, which after this plan also matches re-run rows (`why: rerun`); keep separate, and note there that it should skip `why: rerun`.
- #1333 — Let the manager accept test exceptions it can prove (open, `plan-related-issues.md`): depends on this issue and changes `UNPROVEN` / `CHANGED_TESTS` in `OWNER_ONLY_QUESTIONS`; keep separate.
- `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-301-8243057c` — `related-deferrals.md` (OPEN): `earlierUsedUpPause` should skip a pause settled by an owner or manager answer, which overlaps Task 4's manager `Try again`; keep deferred unless the human folds it in.
- `1001-build-engine-routes-challenge-low-bkit-core-workflows-bkit-build-md-75-347c4673` — `related-deferrals.md` (TRIAGED to #1000): its fix reads the re-run answer, which Task 2 rewrites to `by: owner` + `why: rerun`; keep with #1000 and note the new shape there.
- `883-oos-manager-grants-challenge-rounds` — `related-deferrals.md` (OPEN): a manager grant of extra challenge rounds overlaps Task 3's owner-only `UNSETTLED` rule; keep deferred.
- `902-grill-stop-assumptions-not-listed` — `related-deferrals.md` (OPEN): a `why: stopped` value for `decisions record --from-grill` overlaps Task 2's `why` value list; keep deferred.
- `later-group-takeover-invisible-to-gate-rerun` — `related-failures.md` (OPEN, references #1300): overlaps the gate re-run route Task 1 and Task 4 touch; keep separate.
