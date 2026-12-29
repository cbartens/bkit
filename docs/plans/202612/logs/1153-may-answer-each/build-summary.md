Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- Built from a plan you haven't reviewed
- build-challenge round 1: LOW .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:53
- build-challenge round 1: LOW .bkit/core/prompts/bkit-debug-failure-diagnose.md:79
- 2 deferral(s) from this run remain open

Plan tasks: 23 of 23 ticked in `docs/plans/202612/1153-may-answer-each-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

- Plan review: Built from a plan you haven't reviewed (no owner review recorded).
- build.verify Q1 — Task 10: taken as B) Fix now — replacing the two loose assertions via a takeover task completes Task 10 cleanly with no deferred gap or assumed acceptance (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1153-may-answer-each/build-decision-1-1.md`)
- build.challenge Q1 — Task 15 C1-7 [.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:906]: taken as B) Fix now — closing this high-severity gap ensures owner-only workflow bodies and prompt exception lines cannot silently delegate to the manager (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1153-may-answer-each/build-decision-1-2.md`)
- build.challenge Q2 — Task 16 C1-9 [.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:44]: taken as B) Fix now — pinning all 23 Group 4 keys prevents downgrading owner-only rules such as production merges or secret checks out of Group 4 (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1153-may-answer-each/build-decision-1-2.md`)
- build.challenge Q3 — Task 17 C2-6 [.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:906]: taken as B) Fix now — covering hyphenated managed-run wording and approval bodies closes the remaining Group 4 non-delegation bypasses (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1153-may-answer-each/build-decision-1-2.md`)
- build.challenge Q4 — Task 18 C1-2 [.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:44]: taken as B) Fix now — checking pinned Group 4 rule keys directly prevents a table swap from dropping security rules from non-delegation checks (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1153-may-answer-each/build-decision-1-2.md`)
- build.challenge Q5 — Task 19 C1-8 [.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:810]: taken as B) Fix now — handling all valid flag and pause-name forms prevents new unclassified workflow pauses from slipping past the audit (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1153-may-answer-each/build-decision-1-2.md`)
- build.challenge Q6 — Task 20 C1-4 [.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:452]: taken as B) Fix now — scanning post-table prose and fenced blocks prevents internal issue IDs or repo-only scripts from shipping to consumers (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1153-may-answer-each/build-decision-1-2.md`)
- build.challenge Q7 — Task 21 C1-5 [.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:311]: taken as B) Fix now — enforcing separator column counts and CommonMark fence rules prevents malformed tables or inline code from hiding diagnostics (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1153-may-answer-each/build-decision-1-2.md`)
- build.challenge Q8 — Task 22 C2-8 [.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:810]: taken as B) Fix now — closing these parser edge cases ensures no unclassified workflow pause passes the audit (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1153-may-answer-each/build-decision-1-2.md`)
- build.challenge Q9 — Task 23 C2-9 [.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:469]: taken as B) Fix now — catching repo-qualified issue references and URLs ensures shipped consumer docs stay free of internal tracker links (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1153-may-answer-each/build-decision-1-2.md`)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202612/1153-may-answer-each-plan.md`, `docs/plans/202612/logs/1153-may-answer-each/build-plan-check.md` |
| build-plan-current | FAIL | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-current.md` |
| build-install-skills | - | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 0 | 3 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | - | 4 | `docs/plans/202612/logs/1153-may-answer-each/build-holistic-gate-1-3.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-challenge-1.md`, `docs/plans/202612/logs/1153-may-answer-each/build-challenge-2.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-verify-2-1.md` |
| build-group-gate (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-group-gate-2-1.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tests (group 3) | PASS | - | 2 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 2 | `docs/plans/202612/logs/1153-may-answer-each/build-tests-red-3-2.md` |
| build-plan-tasks (group 3) | PASS | - | 2 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 2 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-verify-3-2.md` |
| build-plan-gaps-remediate (group 3) | FAIL | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-gaps-remediate-3-1-log.md` |
| build-decision | - | - | 2 | `docs/plans/202612/logs/1153-may-answer-each/build-decision-1-2.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-challenge-1.md`, `docs/plans/202612/logs/1153-may-answer-each/build-challenge-2.md` |
| build-group-start (group 4) | - | - | 1 | - |
| build-plan-tests (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 0 | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-verify-4-1.md` |
| build-group-gate (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-group-gate-4-1.md` |
| build-group-start (group 5) | - | - | 1 | - |
| build-plan-tests (group 5) | PASS | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tests-5-log.md` |
| build-tests-red (group 5) | - | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-tests-red-5-1.md` |
| build-plan-tasks (group 5) | PASS | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tasks-5-log.md` |
| build-plan-verify (group 5) | PASS | 0 | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-verify-5-1.md` |
| build-run-tests | PASS | 0 | 2 | `docs/plans/202612/logs/1153-may-answer-each/run-tests-2.md` |
| build-failure-diagnose | PASS | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-failure-diagnose-1.md` |
| build-failure-remediate | PASS | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-failure-remediate-1-log.md` |

## Resolved Findings

- build-plan-current FAIL, resolved by build-plan-verify
- build-plan-gaps-remediate (group 3) FAIL, resolved by the Decision Pause (`docs/plans/202612/logs/1153-may-answer-each/build-decision-1-1.md`), task 14 verified
- build-challenge round 1: HIGH .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:503, resolved by build-plan-verify (group 2, task 5)
- build-challenge round 1: HIGH .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:415, resolved by build-plan-verify (group 2, task 6)
- build-challenge round 1: HIGH .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:671, resolved by build-plan-verify (group 2, task 7)
- build-challenge round 1: MEDIUM .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:43, resolved by build-plan-verify (group 3, task 11)
- build-challenge round 1: MEDIUM .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:120, resolved by build-plan-verify (group 3, task 12)
- build-challenge round 1: HIGH .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:671, resolved by build-plan-verify (group 2, task 8)
- build-challenge round 1: HIGH .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:516, resolved by build-plan-verify (group 2, task 9)
- build-challenge round 1: HIGH .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:415, resolved by build-plan-verify (group 3, task 10)
- build-challenge round 1: MEDIUM .bkit/core/.bkit/workflows.md:1084, resolved by build-plan-verify (group 3, task 13)
- build-challenge round 2: HIGH .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:906, resolved by build-plan-verify (group 4, task 15)
- build-challenge round 2: HIGH .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:44, resolved by build-plan-verify (group 4, task 16)
- build-challenge round 2: MEDIUM .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:810, resolved by build-plan-verify (group 4, task 19)
- build-challenge round 2: MEDIUM .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:452, resolved by build-plan-verify (group 5, task 20)
- build-challenge round 2: MEDIUM .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:311, resolved by build-plan-verify (group 5, task 21)
- build-challenge round 2: HIGH .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:906, resolved by build-plan-verify (group 4, task 17)
- build-challenge round 2: HIGH .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:44, resolved by build-plan-verify (group 4, task 18)
- build-challenge round 2: MEDIUM .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:810, resolved by build-plan-verify (group 5, task 22)
- build-challenge round 2: MEDIUM .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:469, resolved by build-plan-verify (group 5, task 23)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1153-may-answer-each/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202612/1153-may-answer-each-plan.md`, `docs/plans/202612/logs/1153-may-answer-each/build-plan-check.md` |
| build-plan-current | FAIL | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-current.md` |
| build-install-skills | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | FAIL | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-holistic-gate-1-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-holistic-gate-1-1.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-challenge-1.md`, `docs/plans/202612/logs/1153-may-answer-each/build-challenge-2.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-verify-2-1.md` |
| build-group-gate (group 2) | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-group-gate-2-1.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | CONCERNS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-verify-3-1.md` |
| build-plan-gaps-remediate (group 3) | FAIL | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-gaps-remediate-3-1-log.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-decision-1-1.md` |
| build-plan-tests (group 3) | PASS | 2 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 2 | `docs/plans/202612/logs/1153-may-answer-each/build-tests-red-3-2.md` |
| build-plan-tasks (group 3) | PASS | 2 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 2 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-verify-3-2.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202612/logs/1153-may-answer-each/build-holistic-gate-1-2.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202612/logs/1153-may-answer-each/build-challenge-1.md`, `docs/plans/202612/logs/1153-may-answer-each/build-challenge-2.md` |
| build-decision | - | 2 | `docs/plans/202612/logs/1153-may-answer-each/build-decision-1-2.md` |
| build-group-start (group 4) | - | - | - |
| build-plan-tests (group 4) | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-verify-4-1.md` |
| build-group-gate (group 4) | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-group-gate-4-1.md` |
| build-group-start (group 5) | - | - | - |
| build-plan-tests (group 5) | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tests-5-log.md` |
| build-tests-red (group 5) | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-tests-red-5-1.md` |
| build-plan-tasks (group 5) | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-tasks-5-log.md` |
| build-plan-verify (group 5) | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-verify-5-1.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202612/logs/1153-may-answer-each/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202612/logs/1153-may-answer-each/build-holistic-gate-1-3.md` |
| build-run-tests | FAIL | 1 | `docs/plans/202612/logs/1153-may-answer-each/run-tests-1.md` |
| build-failure-diagnose | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-failure-diagnose-1.md` |
| build-failure-remediate | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/build-failure-remediate-1-log.md` |
| build-run-tests | PASS | 2 | `docs/plans/202612/logs/1153-may-answer-each/run-tests-2.md` |

## Challenge

- Task 5 — HIGH — ticked (`docs/plans/202612/1153-may-answer-each-plan.md`)
- Task 6 — HIGH — ticked (`docs/plans/202612/1153-may-answer-each-plan.md`)
- Task 7 — HIGH — ticked (`docs/plans/202612/1153-may-answer-each-plan.md`)
- Task 8 — HIGH — ticked (`docs/plans/202612/1153-may-answer-each-plan.md`)
- Task 9 — HIGH — ticked (`docs/plans/202612/1153-may-answer-each-plan.md`)
- Task 10 — HIGH — ticked (`docs/plans/202612/1153-may-answer-each-plan.md`)
- Task 11 — MEDIUM — ticked (`docs/plans/202612/1153-may-answer-each-plan.md`)
- Task 12 — MEDIUM — ticked (`docs/plans/202612/1153-may-answer-each-plan.md`)
- Task 13 — MEDIUM — ticked (`docs/plans/202612/1153-may-answer-each-plan.md`)
- Task 15 — HIGH — ticked (`docs/plans/202612/1153-may-answer-each-plan.md`)
- Task 16 — HIGH — ticked (`docs/plans/202612/1153-may-answer-each-plan.md`)
- Task 17 — HIGH — ticked (`docs/plans/202612/1153-may-answer-each-plan.md`)
- Task 18 — HIGH — ticked (`docs/plans/202612/1153-may-answer-each-plan.md`)
- Task 19 — MEDIUM — ticked (`docs/plans/202612/1153-may-answer-each-plan.md`)
- Task 20 — MEDIUM — ticked (`docs/plans/202612/1153-may-answer-each-plan.md`)
- Task 21 — MEDIUM — ticked (`docs/plans/202612/1153-may-answer-each-plan.md`)
- Task 22 — MEDIUM — ticked (`docs/plans/202612/1153-may-answer-each-plan.md`)
- Task 23 — MEDIUM — ticked (`docs/plans/202612/1153-may-answer-each-plan.md`)
- LOW, deferred: 1153-may-answer-each-challenge-low-bkit-core-engine-audits-workflows-ask-point-authority-test-ts-53-3647164a — LOW build challenge finding at .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:53: `ASK_BEARING_RULE_RE` and `NON_ASK_RULE_ALLOWLIST` guards miss inflected `asked`, `confirms`, `approves`, and `approving` forms when scanning `.bkit/core/.agents/rules.md`. Done when: `ASK_BEARING_RULE_RE` and the `NON_ASK_RULE_ALLOWLIST` content guards in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` match `asked`, `confirms`, `approves`, and `approving` alongside the existing base forms while keeping every current `.bkit/core/.agents/rules.md` bullet classified or cleanly allowlisted
- LOW, deferred: 1153-may-answer-each-challenge-low-bkit-core-prompts-bkit-debug-failure-diagnose-md-79-b49646ba — LOW build challenge finding at .bkit/core/prompts/bkit-debug-failure-diagnose.md:79: Leaf subagent prompts (`bkit-debug-failure-diagnose.md` with no active-run text at all, plus the three build prompts) accept `by` = `owner` or `manager` from `bkit decisions answers` unconditionally even outside an active managed run. Done when: When manager-attributed `decision-answer` rows are implemented (deferred to `#260` WS-5 under `1153-manager-answer-command-and-attribution-readers`), `bkit decisions answers` (`.bkit/core/engine/commands/workflow/decisions.ts:1301-1334`) validates or flags `by: "manager"` against an active `<git-common>/bkit-outbox/manage/*/active` run bound to the current child FID so standalone `/bkit-build` and `/bkit-debug` leaf subagents (which never read `.agents/rules.md` per `docs/security.md` § Untrusted Content & Prompt Injection) never honor `by: "manager"` answers outside an active managed run; rated `LOW` today because no command in the current diff writes `decision-answer` with `by: "manager"`

## Tests

- Attempt 1: FAIL, failures -, ran `pnpm bkit:gate:static-unit-integration`
- Attempt 2: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Tests that changed hands

- TASK 1 → TASK 14: `canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose` changed hands, not proven failing
- TASK 1 → TASK 14: `every ASK_POINTS entry and workflow wait maps to a classified row` changed hands, not proven failing

## Risks and Action Items

- BLOCKED — Gap 1: TASK 10 — Required fix is a planned-test rewrite inside two Group 1 locked `it(...)` blocks in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: (1) `"canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose"` (line 971: replace `expect(byGroup["4"].length).toBeGreaterThanOrEqual(20)` with `expect(byGroup["4"]).toHaveLength(EXPECTED_GROUP4_COUNT)`) and (2) `"every ASK_POINTS entry and workflow wait maps to a classified row"` (lines 1035-1048: `hasGroup4Row` is a local const inside the locked `it(...)` block; replace its `.some(...)` regex checks for `CHECK_HARM` and `UNSETTLED` with exact `byPoint.get("workflow:build.check-harm")?.group === "4"` and `byPoint.get("workflow:build.unsettled")?.group === "4"` assertions). All helpers outside locked `it(...)` blocks (`validateAuthorityTable`, `hasBuildSensitiveFileRow`, `hasSensitiveFilePromptRow`) are already hardened. Per `bkit-build-plan-gaps-remediate.md` step 6 and `.bkit/workflows.md` § Taking over a recorded test, a fix step must not edit recorded `TEST FIRST` blocks; rewrite both tests via a tests-step takeover. (`docs/plans/202612/logs/1153-may-answer-each/build-plan-gaps-remediate-3-1-log.md`)
- `docs/plans/202612/1153-may-answer-each-plan.md`: - **DONE WHEN:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` defines a helper `collectGroup4PromptSurfaces(promptFiles)` that derives every `.bkit/core/prompts/*.md` carrier of `- **TEST EXCEPTION:**`, `Sensitive-file changes` owner-confirmation gating, `human-confirmation` checkboxes, `decided.by` `owner` immutability, `Sensitive files:` `BLOCKED` clauses, and `Proceed only when bkit decisions answers` clauses — including `.bkit/core/prompts/bkit-build-plan-convert.md` and any future carrier — and runs `findGroup4DelegationViolations` over all derived surfaces
- `docs/plans/202612/1153-may-answer-each-plan.md`: - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes` fails on `collectGroup4PromptSurfaces` being absent and manager-delegation edits in `bkit-build-plan-convert.md` (`- **TEST EXCEPTION:**` or `- **Sensitive-file changes:**`) escaping Group 4 delegation checks

## Recommended Next Step

```text
/bkit-ship #1153
```
