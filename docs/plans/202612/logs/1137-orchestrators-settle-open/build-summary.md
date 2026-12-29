Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- Built from a plan you haven't reviewed
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/decisions.ts:588
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/decisions.ts:1203
- 1 item(s) accepted without the owner (assumed; ship asks to confirm)
- 2 deferral(s) from this run remain open

Plan tasks: 17 of 17 ticked in `docs/plans/202612/1137-orchestrators-settle-open-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

- Plan review: Built from a plan you haven't reviewed (no owner review recorded).
- build.verify Q1 — Task 4: taken as B) Fix now — rewriting the test selector as a planned-test takeover verifies the real prompt-index requirement instead of leaving a failing planned test unverified (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-1.md`)
- build.verify Q1 — Task 10: taken as B) Fix now — updating the two superseded Group 2 tests via a takeover task aligns them with the security fix instead of leaving failing workflow-shape tests (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-2.md`)
- build.challenge Q1 — Task 13 [.bkit/core/engine/commands/workflow/decisions.ts:761]: taken as B) Fix now — silent truncation or zero-row success on malformed settled-questions files drops recorded decisions (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-3.md`)
- build.challenge Q2 — Task 14 [.bkit/core/engine/commands/workflow/decisions.ts:567]: taken as B) Fix now — accepting superseded decision keys violates the ledger contract and lets stale decisions settle open questions (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-3.md`)
- build.challenge Q3 — Task 15 [.bkit/core/engine/commands/workflow/decisions.ts:588]: taken as B) Fix now — leaking credentials to stderr breaks the Secrets in output rule (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-3.md`)
- build.challenge Q4 — Task 16 [.bkit/core/engine/commands/workflow/decisions.ts:1202]: taken as B) Fix now — CLI input validation must fail closed with exit 2 instead of an uncaught EISDIR crash (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-3.md`)
- build.challenge Q5 — Task 17 [.bkit/core/engine/commands/workflow/decisions.ts:612]: taken as B) Fix now — rejecting credential query and fragment parameters prevents persisting live tokens into committed logs and public summaries (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-3.md`)
- build.verify Q1 — Task 4 — the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it: taken as A) Accept — Task 9 already took over and verified the test red-to-green, so accepting the original vacuous Task 4 entry unblocks closing the build (ask:false, LOCAL). Decided by step 5. Needs your confirmation: ship asks. (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-4.md`)

## Manager Unsticks

Episodes: 1 (1 commit row).

<!-- prettier-ignore -->
| Episode | Step | Effort | Model | Commits | Files | Why |
| --- | --- | --- | --- | --- | --- | --- |
| `2026-12-15T22:13:00Z` | build-group-gate-1 | medium → high | gemini-4-neon-medium → gemini-4-neon-high | `4ea5df50af42f0a449a57045d5e07a1ab1668acb` | `.agents/plugins/bkit/agents/bkit-debug-abort-handover.md`, `.bkit/core/prompts/bkit-debug-abort-handover.md`, `.bkit/version`, `.claude/agents/bkit-debug-abort-handover.md`, `.codex/agents/bkit-debug-abort-handover.toml`, `.cursor/agents/bkit-debug-abort-handover.md`, `.opencode/agents/bkit-debug-abort-handover.md` | Pre-existing fda00c1ae prompt-notation.test.ts regression fixed on dev by 8de1c7fac plus transient land.test.ts ENOENT flake at verify limit 2/2 |

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202612/1137-orchestrators-settle-open-plan.md`, `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-check.md` |
| build-plan-current | - | - | 1 | - |
| build-install-skills | - | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-tests-red-1-2.md` |
| build-plan-tasks (group 1) | PASS | - | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-1-2.md` |
| build-plan-gaps-remediate (group 1) | FAIL | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-gaps-remediate-1-1-log.md` |
| build-decision | - | - | 4 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-4.md` |
| build-group-gate (group 1) | PASS | - | 3 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-group-gate-1-4.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-2-1.md` |
| build-plan-verify-holistic | PASS | 0 | 4 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-holistic-1-4.md` |
| build-holistic-gate | PASS | - | 4 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-holistic-gate-1-4.md` |
| build-plan-gaps-remediate-holistic | PASS | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-gaps-remediate-holistic-1-1-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-challenge-1.md`, `docs/plans/202612/logs/1137-orchestrators-settle-open/build-challenge-2.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tests (group 3) | PASS | - | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-tests-red-3-2.md` |
| build-plan-tasks (group 3) | PASS | - | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-3-2.md` |
| build-plan-gaps-remediate (group 3) | FAIL | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-gaps-remediate-3-1-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-challenge-1.md`, `docs/plans/202612/logs/1137-orchestrators-settle-open/build-challenge-2.md` |
| build-group-start (group 4) | - | - | 1 | - |
| build-plan-tests (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 0 | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-4-1.md` |
| build-run-tests | PASS | 0 | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/run-tests-2.md` |
| build-failure-diagnose | PASS | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-failure-diagnose-1.md` |
| build-failure-remediate | PASS | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-failure-remediate-1-log.md` |

## Resolved Findings

- build-plan-tasks (group 1) FAIL, resolved by the Decision Pause (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-1.md`), task 9 verified
- build-plan-gaps-remediate (group 1) FAIL, resolved by the Decision Pause (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-1.md`), task 9 verified
- build-plan-gaps-remediate (group 3) FAIL, resolved by the Decision Pause (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-2.md`), task 12 verified
- build-challenge round 1: HIGH .bkit/core/workflows/bkit-design.md:533, resolved by build-plan-verify (group 3, task 10)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/decisions.ts:589, resolved by build-plan-verify (group 3, task 11)
- build-challenge round 2: HIGH .bkit/core/engine/commands/workflow/decisions.ts:761, resolved by build-plan-verify (group 4, task 13)
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/decisions.ts:567, resolved by build-plan-verify (group 4, task 14)
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/decisions.ts:588, resolved by build-plan-verify (group 4, task 15)
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/decisions.ts:1202, resolved by build-plan-verify (group 4, task 16)
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/decisions.ts:612, resolved by build-plan-verify (group 4, task 17)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202612/1137-orchestrators-settle-open-plan.md`, `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-check.md` |
| build-plan-current | - | 1 | - |
| build-install-skills | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | FAIL | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | CONCERNS | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-1-1.md` |
| build-plan-gaps-remediate (group 1) | FAIL | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-gaps-remediate-1-1-log.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-1.md` |
| build-plan-tests (group 1) | PASS | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-tests-red-1-2.md` |
| build-plan-tasks (group 1) | PASS | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-1-2.md` |
| build-group-gate (group 1) | FAIL | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-group-gate-1-2.md` |
| build-group-gate (group 1) | FAIL | 3 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-group-gate-1-3.md` |
| build-group-gate (group 1) | PASS | 4 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-group-gate-1-4.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-2-1.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | FAIL | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-holistic-gate-1-1.md` |
| build-plan-gaps-remediate-holistic | PASS | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-gaps-remediate-holistic-1-1-log.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-holistic-gate-1-2.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-challenge-1.md`, `docs/plans/202612/logs/1137-orchestrators-settle-open/build-challenge-2.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | CONCERNS | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-3-1.md` |
| build-plan-gaps-remediate (group 3) | FAIL | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-gaps-remediate-3-1-log.md` |
| build-decision | - | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-2.md` |
| build-plan-tests (group 3) | PASS | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-tests-red-3-2.md` |
| build-plan-tasks (group 3) | PASS | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-3-2.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-holistic-gate-1-3.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-challenge-1.md`, `docs/plans/202612/logs/1137-orchestrators-settle-open/build-challenge-2.md` |
| build-decision | - | 3 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-3.md` |
| build-group-start (group 4) | - | - | - |
| build-plan-tests (group 4) | PASS | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-4-1.md` |
| build-plan-verify-holistic | PASS | 4 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-verify-holistic-1-4.md` |
| build-holistic-gate | PASS | 4 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-holistic-gate-1-4.md` |
| build-run-tests | FAIL | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/run-tests-1.md` |
| build-failure-diagnose | PASS | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-failure-diagnose-1.md` |
| build-failure-remediate | PASS | 1 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-failure-remediate-1-log.md` |
| build-run-tests | PASS | 2 | `docs/plans/202612/logs/1137-orchestrators-settle-open/run-tests-2.md` |
| build-decision | - | 4 | `docs/plans/202612/logs/1137-orchestrators-settle-open/build-decision-1-4.md` |

## Challenge

- Task 10 — HIGH — ticked (`docs/plans/202612/1137-orchestrators-settle-open-plan.md`)
- Task 11 — MEDIUM — ticked (`docs/plans/202612/1137-orchestrators-settle-open-plan.md`)
- Task 13 — HIGH — ticked (`docs/plans/202612/1137-orchestrators-settle-open-plan.md`)
- Task 14 — MEDIUM — ticked (`docs/plans/202612/1137-orchestrators-settle-open-plan.md`)
- Task 15 — MEDIUM — ticked (`docs/plans/202612/1137-orchestrators-settle-open-plan.md`)
- Task 16 — MEDIUM — ticked (`docs/plans/202612/1137-orchestrators-settle-open-plan.md`)
- Task 17 — MEDIUM — ticked (`docs/plans/202612/1137-orchestrators-settle-open-plan.md`)
- LOW, deferred: 1137-orchestrators-settle-open-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-588-9a41c475 — LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:588: `validateEvidence` echoes raw credentials in usage errors for non-`http(s)` URIs, malformed `http(s)` passwords containing `/`, `?` or `#`, and multi-URL inputs. Done when: `validateEvidence` in `.bkit/core/engine/commands/workflow/decisions.ts:587-663` redacts embedded authority credentials across all rejected URI schemes (such as `ftp://`, `postgresql://`, `redis://`), passwords containing `/`, `?` or `#` before `@`, and multiple URLs separated by whitespace before interpolating `--evidence` into any `CommandError` message (`docs/security.md` § Input validation, § Public repo content; `.agents/rules.md` § Secrets in output), and `dist/commands/workflow/decisions.js` is rebuilt.
- LOW, deferred: 1137-orchestrators-settle-open-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1203-8f4d0975 — LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1203: `decisions record --from-settled` bypasses the repository-boundary and symlink checks when `--artifact` is also passed. Done when: `decisionsCommand.verbs.record` in `.bkit/core/engine/commands/workflow/decisions.ts:1201-1212` validates that `--from-settled` resolves to a regular file inside `fs.realpathSync(top)` (rejecting out-of-repo paths, escaping symlinks and non-files with exit 2 and nothing written) regardless of whether `--artifact` is passed (`docs/security.md` § Trust boundaries, § Input validation), and `dist/commands/workflow/decisions.js` is rebuilt.
- unmarkedConfidence: 9

## Tests

- Attempt 1: FAIL, failures -, ran `pnpm bkit:gate:static-unit-integration`
- Attempt 2: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Tests that changed hands

- TASK 4 → TASK 9: `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it` changed hands, not proven failing
- TASK 5 → TASK 12: `design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary` changed hands, not proven failing
- TASK 6 → TASK 12: `plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary` changed hands, not proven failing

## Risks and Action Items

- BLOCKED — Gap 1: TASK 4 `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it` — source edits in `.bkit/core/prompts/bkit-design-update.md`, `.bkit/core/prompts/bkit-plan-update.md`, and `.bkit/core/.bkit/prompts.md` (Scope rows at lines 345 and 357) already satisfy all Task 4 acceptance criteria, but the recorded red test at `.bkit/core/engine/audits/workflows/question-option-format.test.ts:1462-1465` uses `.filter((l) => l.startsWith(`| \`${name}\` |`)).at(-1)`, which matches the trailing 4-column model-fallback rows (lines 638 and 644) instead of the 2-column Scope rows (lines 345 and 357); requires a planned-test rewrite in the tests step (e.g., matching the 2-column Scope row or filtering under the Design/Plan Phase tables) because recorded red tests cannot be edited by remediation (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-gaps-remediate-1-1-log.md`)
- BLOCKED — Gap 1: TASK 10 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` Group 2 planned tests (Task 5 `design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary` at lines 4250-4252 and Task 6 `plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary` at lines 4299-4301) — source edits in `.bkit/core/workflows/bkit-design.md:533`, `.bkit/core/workflows/bkit-plan.md:479`, `.bkit/core/engine/commands/workflow/decisions.ts`, docs, mirrors, and `dist/` already implement `--from-settled="docs/plans/{YYYYMM}/logs/{FID}/{phase}-settled-{RUN}.md"`, but both locked Group 2 recorded tests still assert `--reason=`, `--evidence=`, and `--artifact=` on the `decisions record` line; requires a planned-test rewrite via a takeover task in the tests step to assert `--from-settled="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md"` (lines 4250-4252) and `--from-settled="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md"` (lines 4299-4301) because remediation cannot edit recorded planned tests (`docs/plans/202612/logs/1137-orchestrators-settle-open/build-plan-gaps-remediate-3-1-log.md`)

## Recommended Next Step

```text
/bkit-ship #1137
```
