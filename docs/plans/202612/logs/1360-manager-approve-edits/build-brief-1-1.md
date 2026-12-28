# Brief: group 1 — Let the manager approve edits that carry out a decision

Plan: Let the Manager Approve Edits That Carry Out an Owner Decision Implementation Plan

## Why and what

### Context

In an active managed run, the owner makes a decision once and the manager approves the edits that carry it out, including protected-file edits and the word-limit raises caused solely by wording that delivers that decision. The owner is asked only about new, wider, risky, or strictly owner-only changes (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection, or edits that loosen a guard or check).

**Related Issues:**

- [#1360 — Let the manager approve edits that carry out an owner decision (open)](https://github.com/cbartens/bkit/issues/1360)
- [#1335 — Plan review ignores its ask setting in managed runs and at ship (landed on `dev` at `8c5051e09`)](https://github.com/cbartens/bkit/issues/1335)
- [#1358 — Record owner answers from the manager chat with no Allow prompt (landed on `dev` at `a07940de5`)](https://github.com/cbartens/bkit/issues/1358)
- [#1300 — A manager's answer can only be recorded as headless or owner (closed)](https://github.com/cbartens/bkit/issues/1300)
- [#1307 — Let the manager approve check exceptions itself in managed runs (closed)](https://github.com/cbartens/bkit/issues/1307)
- [#1333 — Let the manager accept test exceptions it can prove (open)](https://github.com/cbartens/bkit/issues/1333)
- [#1362 — Let agents raise the word limit after the owner's yes in chat (closed)](https://github.com/cbartens/bkit/issues/1362)
- [#1073 — Prepare and install /bkit-manage across all five hosts (open; not yet landed, so Task 5 updates all five host `manage` prompts directly)](https://github.com/cbartens/bkit/issues/1073)

---

### Narrative

In a managed run (one chat, the manager, starts and watches the workflow sessions), the owner makes a decision once. The manager then approves the edits that carry it out, including edits to protected files and the word-limit raises they cause. The owner is asked only about something new, wider or risky.

A protected file is one that `Sensitive files` in `.agents/rules.md` covers: files that control checks, builds, releases, access, secrets or agent guards.

On 27 December 2026 the owner widened this issue from exact repeats to edits that carry out the owner's earlier decisions, word limits included, moved it to v6.4, confirmed the "Who approves what" boundary table (`"Split is right"`, [#1360#issuecomment-8106575762](https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762)), directed alignment with `#1358`'s owner-words display format, and pre-approved the exact protected-file edit list for Tasks 1–5 (`"Q199 A"`, [#1360#issuecomment-8116248218](https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218)). This narrows the owner's ruling of 26 December (`docs/decisions.jsonl` key `manager-answers-ask-true-points-escalates-only-when-unsure`).

#### Who approves what

<!-- prettier-ignore -->
| The manager approves | The owner still approves |
| --- | --- |
| An edit that does what an owner decision says, and no more | An edit that goes beyond the decision, or that no decision covers |
| The same file and the same change the owner already approved | CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access and branch protection |
| Matching tests, docs, comments, and installed or rendered copies of an approved edit | An edit that loosens a guard or a check, or changes what it does |
| One check exception that copies an existing entry for the same check and the same reason, with any count that must rise with it | A new kind of exception |
| A word-limit raise caused only by wording that carries out an owner decision | A word-limit raise for any other wording |

When the manager is unsure which column applies, it asks the owner.

### Success Criteria

- In a managed run, a build or debug pause for a protected edit in the left column continues without a question to the owner.
- Each approval is recorded as `by: manager` with the owner's words and a link to the decision it carries out. An approval without both is refused.
- Everything in the right column still goes to the owner, and the engine refuses a manager approval that names a CI workflow or an environment file.
- A build that used one of these approvals ends `CONCERNS`, not `PASS`, and the run's report lists each one with its decision.
- The rules, the authority table, the workflows, the prompts and the five `manage` prompts say the same thing.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Test exceptions, accepted findings and accepted verify gaps | Exempt: stay with the owner; `#1333` covers test exceptions the manager can prove | [#1333](https://github.com/cbartens/bkit/issues/1333) |
| The plan's `Breaking Changes confirmed` box | Exempt: an agent never ticks a human-confirmation box | Standing owner-only rule |
| Standing permissions for changes that no owner decision covers | Exempt: manager approval requires a cited owner decision | Out of scope |
| Removing the Allow prompt for owner answers | Exempt: already delivered separately | [#1358](https://github.com/cbartens/bkit/issues/1358) (landed `a07940de5`) |
| Guard refusals that make the owner run a command, such as undoing an agent's own uncommitted edits | Exempt: guard refusal execution stays owner-run | Out of scope |

### Sensitive-file changes

**Sensitive-file changes:** Owner answered `"Q199 A"` in the manager chat on 2026-12-27 (`docs/decisions.jsonl` key `1360-sensitive-file-list-and-build-route-approved`, [#1360#issuecomment-8116248218](https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218)) approving the exact protected-file edits for `#1360` Tasks 1–5:

## Where it fits

- Group 1: Let the manager approve edits that carry out a decision — this group
  - TASK 1: Record a manager approval that names its owner decision — open
  - TASK 2: Show each approval in the verdict and the summary — open
  - TASK 3: Say the same thing in the rules, the authority table, the workflows and the prompts — open
  - TASK 4: Let the manager approve word-limit raises caused by approved wording — open
  - TASK 5: Update the `manage` prompts, then refresh the copies — open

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
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Record a manager approval that names its owner decision
  - **UPDATE:** `whoMayAnswer` in `.bkit/core/engine/commands/workflow/open-decision.ts`: allow the manager's `Fix now` on a protected edit when the carried-out owner decision (`words` and `evidence`) is given, both for a `Sensitive files` item and for a review finding whose only bar is the protected file; keep CI workflows, secrets, environment files, `Accept`, and every other owner-only question strictly owner-only
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: accept `--words` and `--evidence` on `bkit decisions apply --by=manager` (reusing `lineFlag` and `validateEvidence`), refuse a protected-file approval without both or outside a bound managed run or on a CI workflow / environment file with nothing written, persist `words` and `evidence` on the `decision-answer` row, and expose them from `decisions answers` aligned with `#1358`'s owner-words display
  - **UPDATE:** `DecisionAnswerRow` in `.bkit/core/engine/ledgers/status.ts`: add optional `words` and `evidence` fields matching `DecisionRecordRow` and directed status rows
  - **READ:** `DecisionRecordRow` in `.bkit/core/engine/ledgers/status.ts`: reuse the existing `evidence` and `words` field names
  - **READ:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: existing `apply --by=manager` unit tests and checkout fixtures
  - **READ:** `docs/security.md`: § Input validation and § Trust boundaries
  - **READ:** `docs/testing.md`: § Tiers this project has and § Where tests live
  - **DONE WHEN:** all six `.bkit/core/engine/commands/workflow/decisions.test.ts` rows of the `Derived Test Matrix` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager records a protected edit that carries out an owner decision` fails on today's exit 7
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a protected edit without the owner's words or the link` fails because nothing checks them
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a carried-out decision outside a bound managed run` fails because the input does not exist
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a CI workflow or environment file even with a decision` fails because nothing checks the path
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager takes a review finding held only by the protected file` fails on today's exit 7
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a carried-out decision never unlocks Accept or another owner-only question` fails because the input does not exist

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Show each approval in the verdict and the summary
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: list each manager-approved protected edit with its owner `words` and `evidence` decision link in the summary and hold the verdict at `CONCERNS`
  - **READ:** `choiceLine` in `.bkit/core/engine/commands/workflow/summary.ts`: `## Decisions Taken Without You` row rendering
  - **READ:** `.bkit/core/engine/commands/workflow/summary.test.ts`: existing `buildSummary` manager-answer and `CONCERNS` tests
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the `.bkit/core/engine/commands/workflow/summary.test.ts` row of the `Derived Test Matrix` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager-approved protected edit is listed and gives CONCERNS` fails because the summary does not know the row

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Say the same thing in the rules, the authority table, the workflows and the prompts
  - **UPDATE:** `.bkit/core/.agents/rules.md`: add the carried-out-decision exception to `Sensitive files` and `Owner-only questions`, then sync the shared wording with `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: keep the protected-file rows in Group 4 of § Managed-run ask-point authority and name this one carried-out-decision exception
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: accept the manager's approval (naming the owner's words and decision link) where build pauses on a protected file, and pass it to the fixing step
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: accept the manager's approval (naming the owner's words and decision link) at `**Q1 — Sensitive file:**` (Step 6 sub-step 5 and Step 8) and pass it into `SENSITIVE_APPROVED`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: accept a `Fix now` by `manager` that names its owner decision (`words` and `evidence`), not only one by `owner`, while refusing any claim without both
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: accept a `Fix now` by `manager` that names its owner decision (`words` and `evidence`), not only one by `owner`, while refusing any claim without both
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: describe the recorded `words` and `evidence` fields on `decision-answer` rows
  - **UPDATE:** `docs/decisions.jsonl`: record the new carried-out-decision rule through `bkit ledgers append`, and update `manager-answers-ask-true-points-escalates-only-when-unsure` which it narrows
  - **READ:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: Group 4 parity audit assertions
  - **READ:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: build and debug sensitive-file audit assertions
  - **DEPENDS ON:** 1
  - **DONE WHEN:** both `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` and `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` rows of the `Derived Test Matrix` pass, and `pnpm bkit:text:ceiling check` passes (or pauses for owner approval if counts rise; never edit `scripts/gate/bkit-text-ceiling.json` without owner approval)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `protected-file rows name the carried-out-decision exception and no other delegation` fails while the table has no exception
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build and debug accept a manager approval only when it names its decision` fails while they accept only the owner

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Let the manager approve word-limit raises caused by approved wording
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.mjs`: change the refusal text ONLY to say that in a managed run the manager may approve the counts when all the added wording carries out an owner decision, and that `--reason` then names that decision
  - **UPDATE:** `docs/testing.md`: update the **Text ceiling** entry to match the refusal text and manager approval boundary
  - **READ:** `docs/security.md`: § Word ceiling update
  - **READ:** `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`: existing word-ceiling refusal-text assertions
  - **DONE WHEN:** the `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` row of the `Derived Test Matrix` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `the update refusal names the owner, and the manager for wording that carries out a decision` fails on today's text

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Update the `manage` prompts, then refresh the copies
  - **UPDATE:** `.claude/commands/manage.md`: replace the "same file and the same change" steps with the "Who approves what" table, record approvals via `bkit decisions apply --by=manager` with `--words` and `--evidence` (echoing the owner's words in `#1358`'s format), let the manager approve word-limit raises caused solely by approved wording, list each approval in the next report, and check the disk, CLI tools and earlier answers before saying a person is needed (never asking for anything the prompt already allows)
  - **UPDATE:** `.cursor/commands/manage.md`: apply the same managed-run protected-edit, word-limit, reporting, and check-before-asking updates
  - **UPDATE:** `.opencode/commands/manage.md`: apply the same managed-run protected-edit, word-limit, reporting, and check-before-asking updates
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: apply the same managed-run protected-edit, word-limit, reporting, and check-before-asking updates
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: apply the same managed-run protected-edit, word-limit, reporting, and check-before-asking updates
  - **READ:** `docs/architecture.md`: § Package boundaries and § File placement for `dist/` and host mirror regeneration
  - **READ:** `docs/technology.md`: § Build & Output and § Conventions for `pnpm build` and `bkit upgrade`
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** all five `manage` prompts, the rules, and the authority table agree, `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` have refreshed `dist/`, mirrors, snapshots, and `.bkit/version`, and `bkit check` reports no drift
  - **TEST FIRST:** n/a — prompt text and generated files

<!-- bkit:task 5 end -->

Reuse Inventory rows left out: 7; Architecture entries left out: 7; Documentation Updates rows left out: 5 — read them in docs/plans/202612/1360-manager-approve-edits-plan.md § Reuse Inventory, § Architecture & Component Changes and § Documentation Updates.

## Deviations

Owner-approved Sensitive-file changes (Q199 A — docs/decisions.jsonl key `1360-sensitive-file-list-and-build-route-approved`, #1360#issuecomment-8116248218):
- Owner answered `Q199 A` in the manager chat on 2026-12-27 approving the exact protected-file edits for #1360 Tasks 1-5:
  - `scripts/gate/bkit-text-ceiling.mjs` (refusal text ONLY)
  - `.bkit/core/.agents/rules.md` (carried-out-decision exception + shared wording sync)
  - `.bkit/core/engine/commands/workflow/open-decision.ts`, `decisions.ts`, `summary.ts`, `status.ts` (keeping CI workflows, secrets, and environment files strictly owner-only)
  - `bkit-build.md`, `bkit-debug.md`, `bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md`, `workflows.md`, `jsonl.md`, the five `manage` prompts, `docs/decisions.jsonl`, `docs/testing.md`, plus regenerated `dist/`, mirrors, snapshots, and `.bkit/version`
- Still owner-only: `scripts/gate/bkit-text-ceiling.json` remains owner-only until #1360 lands (if word counts rise, stop and report exact printed old/new counts for owner approval; never trim filler to stay word-neutral).
