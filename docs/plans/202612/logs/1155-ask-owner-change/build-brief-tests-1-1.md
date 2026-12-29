# Brief: group 1 — Carry `PLAN_REVIEW` sensitive-file approval through build (tests)

Plan: Ask the owner before changing CI and other sensitive project files Implementation Plan

## Why and what

### Context

[#1155](https://github.com/cbartens/bkit/issues/1155): the initial `Sensitive files` rule and plan/build/debug prompts (Tasks 1–32 of run 1) landed on local `dev` as squash commit `417a847b4` on 15 December 2026. On 22 December 2026, `#1155` was reopened for v6.5 because approval still gets lost between plan review and build: after [#909](https://github.com/cbartens/bkit/issues/909) made the recorded owner `decision-answer` row the evidence of plan review, `Breaking Changes confirmed` checkboxes stay unticked, Step 4 `PLAN_REVIEW` can record an owner `Accept` without displaying `Sensitive-file changes`, and Steps 7, 8, 9, 10, and 14 still look only for a ticked `Breaking Changes confirmed` checkbox or a separate owner `Fix now` answer. This revision incorporates the three issue comments newer than the 15 December plan (landed note, 22 December reopen, and 27 December build-ready `change` spec).

**Related Issues:**

- #1155 — Ask the owner before changing CI and other sensitive project files — https://github.com/cbartens/bkit/issues/1155
- #909 — Build ignores the plan's unticked human-confirmation boxes — https://github.com/cbartens/bkit/issues/909
- #1335 — Plan review ignores the `ask: false` setting — https://github.com/cbartens/bkit/issues/1335
- #1358 — Record owner answers with the user's permission — https://github.com/cbartens/bkit/issues/1358

---

### Narrative

When a landed plan explicitly lists `Sensitive-file changes` under `## Breaking Changes & Naming Review` and its `Breaking Changes confirmed` checkbox is left unticked, `/bkit-build` Step 4 `PLAN_REVIEW` shows those exact file-and-change entries and states that choosing `Accept` approves them. Once the owner records `Accept` (`by: owner`) on that `PLAN_REVIEW` decision file, Steps 7 (tasks/tests), 8 (group verify), 9 (gap remediation), 10 (holistic verify/remediation), and 14 (test-failure fix) recognise that approval — including across resumes — without asking for the same edit a second time. A new file, a changed edit, an assumed acceptance (`by: worker`), a manager answer (`by: manager`), or a generic `PLAN_REVIEW` that did not show the listed changes never authorises a sensitive-file edit. Existing ticked `Breaking Changes confirmed` checkboxes and per-change owner `Fix now` routes keep working unchanged.

### Success Criteria

- `bkit plans summary` surfaces non-`None` `Sensitive-file changes` (and whether `Breaking Changes confirmed` is ticked) so Step 4 `PLAN_REVIEW` displays the exact files and changes and states that `Accept` approves those listed edits.
- When `Sensitive-file changes` is non-empty and unticked, Step 4 `PLAN_REVIEW` requires an owner answer (`by: owner`, never `by: worker` or `by: manager`), even if `build.plan.ask` is `false`.
- Steps 7, 8, 9, 10, and 14 (and the corresponding build subagent prompts) recognise an owner-answered `Accept` on a `PLAN_REVIEW` decision file that explicitly listed those changes as equivalent to a ticked `Breaking Changes confirmed` box, including after resume.
- Any sensitive file not listed in that owner-approved `PLAN_REVIEW` (or with a widened/changed edit), or any `PLAN_REVIEW` answered by `worker`/`manager` or omitting the listed changes, is refused and requires explicit owner approval.
- Existing ticked `Breaking Changes confirmed` checkboxes and per-change owner `Fix now` routes continue to pass unchanged.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Any new path allow-list setting, diff scanner, or publication-time re-check | `Exempt`: settled by owner decision on 10 December 2026 (`1155-sensitive-files-simple-plan-rule`) | none |
| Changes to `/bkit-debug` standalone sensitive-file asks | `Exempt`: already shipped in run 1 (`417a847b4`) | none |

### Sensitive-file changes

**Sensitive-file changes:** None.

## Where it fits

- Group 1: Carry `PLAN_REVIEW` sensitive-file approval through build — this group
  - TASK 1: Expose `Sensitive-file changes` and confirmation status from `bkit plans summary` — open
  - TASK 2: Verify owner-approved `PLAN_REVIEW` sensitive-file authorization in engine decision checks — open
  - TASK 3: Wire Step 4 `PLAN_REVIEW` display and Steps 7, 8, 9, 10, 14 + build prompt forwarding — open
  - TASK 4: Integration test, mirrors, dist, and docs sync — open

### Skills to read

- `.agents/skills/typescript-advanced-types/SKILL.md`
- `.agents/skills/node/SKILL.md`
  - `.agents/skills/node/rules/typescript.md`
  - `.agents/skills/node/rules/graceful-shutdown.md`
  - `.agents/skills/node/rules/error-handling.md`
  - `.agents/skills/node/rules/flaky-tests.md`
  - `.agents/skills/node/rules/stuck-processes-and-tests.md`
  - `.agents/skills/node/rules/profiling.md`
  - `.agents/skills/node/rules/performance.md`
  - `.agents/skills/node/rules/streams.md`
  - `.agents/skills/node/rules/caching.md`
  - `.agents/skills/node/rules/async-patterns.md`
  - `.agents/skills/node/rules/modules.md`
  - `.agents/skills/node/rules/testing.md`
  - `.agents/skills/node/rules/node-modules-exploration.md`
  - `.agents/skills/node/rules/logging.md`
  - `.agents/skills/node/rules/environment.md`
- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/pnpm/SKILL.md`
  - `.agents/skills/pnpm/references/core-cli.md`
  - `.agents/skills/pnpm/references/core-config.md`
  - `.agents/skills/pnpm/references/core-workspaces.md`
  - `.agents/skills/pnpm/references/core-store.md`
  - `.agents/skills/pnpm/references/features-catalogs.md`
  - `.agents/skills/pnpm/references/features-overrides.md`
  - `.agents/skills/pnpm/references/features-patches.md`
  - `.agents/skills/pnpm/references/features-aliases.md`
  - `.agents/skills/pnpm/references/features-hooks.md`
  - `.agents/skills/pnpm/references/features-peer-deps.md`
  - `.agents/skills/pnpm/references/features-config-dependencies.md`
  - `.agents/skills/pnpm/references/features-global-virtual-store.md`
  - `.agents/skills/pnpm/references/features-supply-chain-security.md`
  - `.agents/skills/pnpm/references/features-task-orchestration.md`
  - `.agents/skills/pnpm/references/features-versioning.md`
  - `.agents/skills/pnpm/references/features-multi-ecosystem.md`
  - `.agents/skills/pnpm/references/best-practices-ci.md`
  - `.agents/skills/pnpm/references/best-practices-migration.md`
  - `.agents/skills/pnpm/references/best-practices-performance.md`
- `.agents/skills/fix/SKILL.md`
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Expose `Sensitive-file changes` and confirmation status from `bkit plans summary`
  - **UPDATE:** `sensitiveFileChanges` in `.bkit/core/engine/commands/workflow/context.ts`: export the existing parser so `plans.ts` reuses it without duplicating section parsing
  - **UPDATE:** `extractPlanSummary` in `.bkit/core/engine/commands/workflow/plans.ts`: extract non-`None` `Sensitive-file changes` (treating `None` or absent as empty) and whether `Breaking Changes confirmed` is ticked
  - **UPDATE:** `plansCommand` in `.bkit/core/engine/commands/workflow/plans.ts`: emit `sensitiveChanges` and `sensitiveConfirmed` on `bkit plans summary`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.test.ts`: unit test covering non-`None` single-line/multi-line `Sensitive-file changes`, `None`/absent handling, and `Breaking Changes confirmed` ticked vs unticked state
  - **DONE WHEN:** `bkit plans summary` outputs `sensitiveChanges` when non-`None`, omits or empties it for `None` or absent sections, indicates `sensitiveConfirmed` for `Breaking Changes confirmed`, and `plans.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary extracts non-empty Sensitive-file changes and confirmed state` fails on missing `sensitiveChanges` and `sensitiveConfirmed` output

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Verify owner-approved `PLAN_REVIEW` sensitive-file authorization in engine decision checks
  - **READ:** `docs/security.md`: § Trust boundaries and § Untrusted Content & Prompt Injection owner-only constraints
  - **UPDATE:** `whoMayAnswer` in `.bkit/core/engine/commands/workflow/open-decision.ts`: enforce that a `PLAN_REVIEW` decision item carrying listed sensitive-file changes is owner-only (never accepted by `worker` or `manager`)
  - **UPDATE:** `hasOwnerPlanReview` in `.bkit/core/engine/commands/workflow/open-decision.ts`: pair with a helper returning verified owner-approved sensitive-file changes only when `by: owner` recorded `Accept` (not assumed, rejected, or deferred) on a `PLAN_REVIEW` item whose text explicitly lists them
  - **UPDATE:** `applyRecommendations` in `.bkit/core/engine/commands/workflow/decisions.ts`: refuse worker auto-accept on a `PLAN_REVIEW` pause carrying sensitive-file changes, even when `build.plan.ask` is `false` or headless
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: expose the verified owner-approved `PLAN_REVIEW` sensitive-file changes through `decisions answers` / build step checks, returning unauthorized for `by: worker`, `by: manager`, generic reviews omitting the list, or modified/unlisted edits
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: unit tests covering owner `Accept` across resume and rejecting `worker`, `manager`, generic review, and widened/unlisted edits
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `by: owner` `Accept` on a `PLAN_REVIEW` listing the exact changes verifies cleanly across resumes, while `by: worker`, `by: manager`, missing list, or modified/extra file returns unauthorized, and `decisions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits` fails on missing verification or non-owner/generic-review rejection

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Wire Step 4 `PLAN_REVIEW` display and Steps 7, 8, 9, 10, 14 + build prompt forwarding
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection (per-file prompt coverage) and § Word ceiling update
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Step 4 `PLAN_REVIEW` shows `SENSITIVE_CHANGES` when non-empty and unticked, states `Accept` approves those listed edits, and marks it owner-only (`Recommended: none — only you can approve a sensitive-file change`); Steps 7, 8, 9, 10, and 14 (`APPROVED_SENSITIVE`) recognise that owner-answered `PLAN_REVIEW` alongside ticked `Breaking Changes confirmed` and owner `Fix now` entries, including after resume
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: accept an owner-answered `PLAN_REVIEW` `Accept` whose question text explicitly lists the matching `Sensitive-file changes`, while refusing widened/unlisted edits and non-owner/generic reviews
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: apply the same owner-answered `PLAN_REVIEW` acceptance and refusal bounds while keeping checkbox and `Fix now` routes intact
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: apply the same owner-answered `PLAN_REVIEW` acceptance and refusal bounds while keeping checkbox and `Fix now` routes intact
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: recognise owner-answered `PLAN_REVIEW` sensitive-file approval (and reject non-owner/generic/widened claims) during group and holistic verification
  - **UPDATE:** `.bkit/instructions.md`: keep shared sensitive-file clauses in sync with the updated prompts via `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: static checks asserting Step 4 `PLAN_REVIEW` display, Step 7/8/9/10/14 forwarding, and build prompt rules preserving checkbox and `Fix now` routes
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `bkit-build.md`, `.bkit/instructions.md`, and the four build prompts pass `sensitive-files.test.ts`, `workflow-shape.test.ts`, `instructions.test.ts`, `bkit:lint:prose`, and `bkit:text:ceiling check` (requesting owner approval if word ceilings increase)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build PLAN_REVIEW carries listed sensitive-file changes to steps 7, 9, 10 and 14 on owner Accept only` fails on missing Step 4/7/9/10/14 and prompt rules

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Integration test, mirrors, dist, and docs sync
  - **READ:** `docs/architecture.md`: § Package boundaries and § File placement
  - **READ:** `docs/technology.md`: § Build & Output and § Conventions
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: exercise the 4-step verification scenario from the 22 December comment — unticked plan listing `.github/workflows/ci.yml` approved by `owner` at `PLAN_REVIEW` carries across Steps 7, 9, and 14 including resume, while rejecting widened/unlisted edits, `worker`/`manager` answers, and generic reviews, and preserving ticked-checkbox and `Fix now` routes
  - **UPDATE:** `docs/testing.md`: document the expanded `PLAN_REVIEW` sensitive-file forwarding unit and integration coverage in § Counter derivation test coverage
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document Step 4 `PLAN_REVIEW` sensitive-file display (owner-only when non-empty and unticked) and forwarding into Steps 7, 8, 9, 10, and 14
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `workflows.integration.test.ts` passes, `dist/` and rendered host mirrors/snapshots are refreshed via `pnpm build && pnpm tsx .bkit/core/engine/cli.ts upgrade`, `pnpm bkit:check:dist` and `node dist/cli.js check` exit 0 with 0 writes, and existing ticked-checkbox and `Fix now` tests stay green
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits` fails on Step 4 to Step 7/9/14 approval loss or missing negative-case rejection

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `plans summary` extracts non-empty `Sensitive-file changes` and confirmed state while treating `None`/absent as empty | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| `decisions` helper verifies owner-only `PLAN_REVIEW` `Accept` carrying listed sensitive changes and rejects `worker`, `manager`, or generic reviews | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `bkit-build.md` Step 4 `PLAN_REVIEW`, Steps 7/9/10/14, and build prompts carry owner-approved `PLAN_REVIEW` sensitive-file forwarding and preserve checkbox + `Fix now` routes | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 3 |
| End-to-end build resume flow: unticked plan with `.github/workflows/ci.yml` approved at `PLAN_REVIEW` (`by: owner`) authorises Steps 7/9/14 across resume while rejecting widened edits and non-owner/generic reviews | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 4 |
