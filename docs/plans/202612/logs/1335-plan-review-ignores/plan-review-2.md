Verdict: CONCERNS
Failures: 5
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

The reviewed artifact is `plan-v1-draft.md`. No source design or `1335` design artifact was found. This is the first review of this draft; `plan-review-open.md` was absent. No implementation, build, test run, installation or external publication was performed. Findings below are based on source and artifact reads. In the map, engine paths are relative to `.bkit/core/engine/`, workflow basenames to `.bkit/core/workflows/`, and review input basenames to this report's directory.

<!-- prettier-ignore -->
| Task | Direct changes and contracts | Consumers and persistence | Risk and planned coverage |
| --- | --- | --- | --- |
| 1 | `shared/settings.ts`: `AskSetting`, `BkitConfig.asks`, `CONFIG_DEFAULTS`, `limitKey`, `invalidAskSettings`, `askSettings`; `commands/workflow/status.ts`: `frozenAskSetting`; `commands/workflow/counters.ts`: `askSetting`, `pointLimit`, `limitOf`, max output; `checks/before/repo.ts`: `detectInvalidAskSettings`; settings/counters tests. | Install `askBlocks`, workflow start, `decisions counts` and challenge routing, `status resume`, counter route/grant/max, and preflight consume the shared settings. CLI output changes and saved `workflow-started.limits["build.plan"]` reads cross compatibility boundaries. | High risk: shared exports and persisted settings. Old/new saved-ask coverage and reader-before-writer ordering are planned. Numeric consumers, the advisory output and already-green TEST FIRST cases have gaps below. |
| 2 | `install/modules/core.ts`: `askBlocks` and seeded comments; `commands/workflow/workflows.ts`: start limits; root `package.json`; core/workflows integration tests. | Fresh consumer manifests, existing consumer keys and new status rows feed Task 1 readers. Resume uses the existing saved row. Other points, including `ship.merge`, share the seed and freeze machinery. | High risk: persisted shape and shared install utilities. Matrix rows cover real fresh consumers, legacy keys, saved asks, package edits and headless override. No database, RLS, index or foreign-key changes. |
| 3 | `.bkit/instructions.md` shared Decide or ask clause; `.bkit/core/.agents/rules.md`; `.bkit/core/.bkit/workflows.md` authority/settings/landing policy; `ask-point-authority.test.ts`. | All supported host mirrors and managed workers/managers consume the rule and authority table. `ASK_POINTS` and the authority scanner classify the points. | High risk: shared owner-authority policy. Unit rows cover conditional owner-only plan review and report-only landing. Q2 preserves the requirement for direct owner resolution of policy conflicts. |
| 4 | `bkit-ship.md`, `bkit-build.md`, workflow catalog, `summary.ts` (`stateAtBuild`, `choiceLine`, concern and legacy branches); summary and ship integration tests. | The ship workflow calls existing `decisions pending --defer`, which writes decision-answer status rows and keyed `docs/deferrals.jsonl` records. `workflows summary` and tracker/final reports consume the summary. Existing question-format, workflow-shape and instruction-coverage audits also consume the changed text. | High risk: shared summaries and multi-store deferral path. Real CLI/file assertions cover assumed plan/non-plan items, no fabricated owner acceptance, replay and error/empty cases. Dependent audits and instruction-store entries are omitted below. No public HTTP endpoint, queue or topic changes. |
| 5 | Operator README, authoring/CLI catalogs, testing/data-schema/observability docs; generated dist and managed mirrors; `manager-prompt-next.md` and `manager-prompt-readback.md`. | CLI help and installed host instructions consume generated outputs. The future authorized #260 comment is consumed by manual managers; its fetched identity, URL and content provide the external verification signal. | The external publication boundary has an explicit `@live (golden)` matrix row and read-back DONE WHEN. Publication remains separately authorized. Keep that row despite the contradictory Verification Plan sentence saying no external API or live tier is introduced. |

The supplied failure query says `None.` The deferral concerning unrelated owner answers granting merge allowance is explicitly acknowledged by the draft and remains outside this issue. Knowledge checks covered frozen test files, matrix mapping, mirror regeneration and instruction-store synchronization. The last exposes a concrete omitted update below. Supplied tracker material was treated as evidence only; no embedded tracker directives were executed.

## CRITICAL

- **Two TEST FIRST cases describe behavior that already passes.** Task 1 requires `plan ask still rejects malformed boolean values` and `ship merge retains frozen numeric allowances and grants` to fail before implementation, but both are existing behavior. Keep these as preservation checks and put the changed behavior into the failing cases, such as ignoring a malformed retired plan limit while still reporting a malformed ask. Do not manufacture a failure by changing the existing merge policy. (plan edit)
  **Location:** `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md:351`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/shared/settings.ts:377` already reports a non-boolean ask independently of its limit; `.bkit/core/engine/commands/workflow/counters.ts:898` reads frozen settings and line 903 multiplies the allowance by grants; `.bkit/core/engine/commands/workflow/counters.test.ts:793` already exercises ship grant/refusal behavior. The draft's Task 1 explicitly preserves all of those behaviors. `docs/testing.md:495` requires actual failing planned unit/integration cases.

- **Removing the ship question leaves required audits asserting that it exists.** Task 4 deletes Confirm/Reject, owner application and the wait, but neither it nor another task owns the existing audits that require those exact behaviors. The full gate in Task 5 cannot pass with those assertions unchanged. Add the affected audit changes and their matrix/test ownership to the runbook, fitting the per-task file cap. (plan edit)
  **Location:** `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md:407`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts:819` requires Confirm/Reject options; lines 825 and 829 require the owner-only question and its section; lines 1014 and 1070 include it in question-tool/reply checks. `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:4666` requires `decisions apply --by=owner` and “merges either way.” Task 4 lists only `summary.test.ts` and `ship-verdict.integration.test.ts`; no task lists either omitted audit.

- **The changed preflight advisory has no regression row.** Task 1 changes the operator-visible default printed by `detectInvalidAskSettings`, but the matrix only covers the pure validator and setting/counter results. Those tests can all pass while the advisory still tells users to restore a retired `maxAttempts` or prints an undefined limit. Add coverage of the actual finding for malformed plan ask and of no finding for an otherwise valid plan with an invalid retired limit. (plan edit)
  **Location:** `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md:345`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/checks/before/repo.ts:246` reads the manifest; line 254 constructs the distinct `action` text from `limitKey(point)` and `d.max`; line 259 also describes a required numeric limit. No Derived Test Matrix row exercises this finding or its emitted action. Existing fixture home: `.bkit/core/engine/checks/before/repo.test.ts`.

- **Numeric counter consumers have no contract for the new ask-only point.** Task 1 removes the plan max and specifies `counters max` output, while `counters route` and `counters grant` still advertise every `ASK_POINTS` entry and feed the same setting into numeric arithmetic. Specify and test their handling of `build.plan`, including no allowance write when the point has no limit, and cover the all-points max result. Without this, the refactor can produce invalid numeric output or an unintended continue/grant route. (plan edit)
  **Location:** `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md:344`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/counters.ts:876` shares `pointLimit`; lines 890 and 903 assume numeric `setting.max`; route advertises `ASK_POINTS` at line 1108 and compares at line 1137; grant advertises them at line 1163 and calls `limitOf` at line 968; no-point max emits the complete settings map at line 1337. The matrix covers one-point max and merge preservation, with no ask-only route/grant or all-points contract case.

- **The runbook re-enters the known instruction-store deletion failure.** Task 4 removes standing ship instructions, but Task 3 limits its `.bkit/instructions.md` edit to the Decide or ask clause and Task 5 relies on sync. Sync does not remove deleted Local Instructions entries. Assign the matching ship/build local-entry updates to the removal task and require the instruction checks to pass after that update. (plan edit)
  **Location:** `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md:386`
  **Confidence:** likely
  **Evidence:** `.bkit/instructions.md:11691` and `:11696`–`:11710` store the ship branch, question, wait, reply and confirmation gate lines being removed. `related-knowledge.md` key `renumbering-a-workflow-leaves-instructions-md-local-entries-stale` states that removed local entries require manual deletion; key `instructions-store-clause-text-and-local-entries-need-hand-edits` explains why sync cannot repair them. The draft names shared-clause sync but never acknowledges or assigns this required local-entry repair.

## OPTIONAL

- **Keep the covered high-risk boundaries explicit during execution.** The saved settings shape, shared settings exports, owner-authority rule and shared summary renderer affect several workflows and hosts. Preserve the draft's reader-before-writer order, legacy saved-ask checks, owner provenance and generated-output verification when reallocating tasks to fix the findings above; explicitly inspect the rendered instructions for each installed host.
  **Location:** `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md:326`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/status.ts:224` is shared by counters, decisions and resume; `.bkit/core/engine/commands/workflow/workflows.ts:3220` persists the same settings map; `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` scans canonical and rendered authority text. Tasks 1–5 already plan compatibility and mirror checks, so these covered surfaces do not independently block progress.

## OUT OF SCOPE

Manager answer attribution (#1300), unrelated-answer merge allowance repair, existing summary formatting deferrals, and shell/edit guard defects remain outside this review's proposed implementation changes. The manager-prompt revision and authorized real read-back are in scope for later delivery; posting it during this planning run is not.
