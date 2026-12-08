Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-challenge round 1: LOW .bkit/core/engine/install/shell-permissions.ts:373
- build-challenge round 1: LOW .bkit/core/.opencode/plugin/bkit-guardrails.js:45
- build-challenge round 2: HIGH .bkit/core/hooks/guardrails-cmd.js:278
- build-challenge round 2: HIGH .bkit/core/hooks/shell-lex.js:149
- build-challenge round 2: HIGH .bkit/core/hooks/guardrails-tiers.js:337
- build-challenge round 2: HIGH .bkit/core/hooks/shell-lex.js:137
- build-challenge round 2: HIGH .bkit/core/hooks/guardrails-cmd.js:71
- build-plan-verify (group 6) CONCERNS
- build-plan-gaps-remediate (group 6) CONCERNS
- build-failure-diagnose CONCERNS
- 11 item(s) accepted without the owner (assumed; ship asks to confirm)
- 2 deferral(s) from this run remain open

Plan tasks: 26 of 26 ticked in `docs/plans/202612/1006-make-shell-hooks-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202612/1006-make-shell-hooks-plan.md`, `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-check.md` |
| build-plan-current | - | - | 1 | - |
| build-install-skills | - | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-1-1.md` |
| build-group-gate (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-group-gate-1-1.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tests-2-log.md` |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-2-1.md` |
| build-plan-verify-holistic | PASS | 0 | 4 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-holistic-1-4.md` |
| build-holistic-gate | PASS | - | 4 | `docs/plans/202612/logs/1006-make-shell-hooks/build-holistic-gate-1-4.md` |
| build-plan-gaps-remediate-holistic | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-gaps-remediate-holistic-1-1-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-challenge-1.md`, `docs/plans/202612/logs/1006-make-shell-hooks/build-challenge-2.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tests (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-3-1.md` |
| build-group-gate (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-group-gate-3-1.md` |
| build-group-start (group 4) | - | - | 1 | - |
| build-plan-tests (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-tests-red-4-1.md` |
| build-takeover | - | - | 4 | `docs/plans/202612/1006-make-shell-hooks-plan.md` |
| build-plan-tasks (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tasks-4-log.md` |
| build-plan-tests (group 5) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tests-5-log.md` |
| build-tests-red (group 5) | - | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-tests-red-5-1.md` |
| build-plan-verify (group 4) | PASS | 0 | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-4-1.md` |
| build-group-gate (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-group-gate-4-1.md` |
| build-group-start (group 5) | - | - | 1 | - |
| build-plan-tasks (group 5) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tasks-5-log.md` |
| build-plan-verify (group 5) | PASS | 0 | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-5-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-challenge-1.md`, `docs/plans/202612/logs/1006-make-shell-hooks/build-challenge-2.md` |
| build-group-start (group 6) | - | - | 1 | - |
| build-plan-tests (group 6) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tests-6-log.md` |
| build-tests-red (group 6) | - | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-tests-red-6-1.md` |
| build-plan-tasks (group 6) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tasks-6-log.md` |
| build-plan-verify (group 6) | CONCERNS | 2 | 2 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-6-2.md` |
| build-plan-gaps-remediate (group 6) | CONCERNS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-gaps-remediate-6-1-log.md` |
| build-group-start (group 8) | - | - | 1 | - |
| build-plan-tests (group 8) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tests-8-log.md` |
| build-tests-red (group 8) | - | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-tests-red-8-1.md` |
| build-decision | - | - | 2 | `docs/plans/202612/logs/1006-make-shell-hooks/build-decision-1-2.md` |
| build-group-start (group 7) | - | - | 1 | - |
| build-plan-tests (group 7) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tests-7-log.md` |
| build-tests-red (group 7) | - | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-tests-red-7-1.md` |
| build-plan-tasks (group 7) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tasks-7-log.md` |
| build-plan-verify (group 7) | PASS | 0 | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-7-1.md` |
| build-group-gate (group 7) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-group-gate-7-1.md` |
| build-plan-tasks (group 8) | PASS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tasks-8-log.md` |
| build-plan-verify (group 8) | PASS | 0 | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-8-1.md` |
| build-run-tests | PASS | 0 | 2 | `docs/plans/202612/logs/1006-make-shell-hooks/run-tests-2.md` |
| build-failure-diagnose | CONCERNS | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-failure-diagnose-1.md` |
| build-failure-remediate | PASS | - | 2 | `docs/plans/202612/logs/1006-make-shell-hooks/build-failure-remediate-1-log.md` |

## Resolved Findings

- build-challenge round 1: HIGH .bkit/core/engine/install/shell-permissions.ts:377, resolved by build-plan-verify (group 3, task 7)
- build-challenge round 1: HIGH .bkit/core/engine/install/write.ts:885, resolved by build-plan-verify (group 3, task 8)
- build-challenge round 1: HIGH .bkit/core/engine/install/modules/opencode.ts:339, resolved by build-plan-verify (group 3, task 9)
- build-challenge round 1: MEDIUM .bkit/core/engine/checks/before/files.ts:179, resolved by build-plan-verify (group 4, task 13)
- build-challenge round 1: MEDIUM .bkit/core/hooks/guardrails-deny.js:35, resolved by build-plan-verify (group 4, task 14)
- build-challenge round 1: MEDIUM .bkit/core/hooks/readguard-engine.js:41, resolved by build-plan-verify (group 4, task 15)
- build-challenge round 1: HIGH .bkit/core/hooks/guardrails-cmd.js:271, resolved by build-plan-verify (group 3, task 10)
- build-challenge round 1: HIGH .bkit/core/hooks/guardrails-cmd.js:364, resolved by build-plan-verify (group 3, task 11)
- build-challenge round 1: HIGH .bkit/core/hooks/guardrails-tiers.js:465, resolved by build-plan-verify (group 4, task 12)
- build-challenge round 2: MEDIUM .bkit/core/hooks/guardrails-tiers.js:190, resolved by build-plan-verify (group 7, task 24)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1006-make-shell-hooks/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202612/1006-make-shell-hooks-plan.md`, `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-check.md` |
| build-plan-current | - | 1 | - |
| build-install-skills | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-1-1.md` |
| build-group-gate (group 1) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-group-gate-1-1.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tests-2-log.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-2-1.md` |
| build-plan-verify-holistic | CONCERNS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | FAIL | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-holistic-gate-1-1.md` |
| build-plan-gaps-remediate-holistic | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-gaps-remediate-holistic-1-1-log.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | - |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-challenge-1.md`, `docs/plans/202612/logs/1006-make-shell-hooks/build-challenge-2.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-3-1.md` |
| build-group-gate (group 3) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-group-gate-3-1.md` |
| build-group-start (group 4) | - | - | - |
| build-plan-tests (group 4) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-tests-red-4-1.md` |
| build-takeover | - | - | `docs/plans/202612/1006-make-shell-hooks-plan.md` |
| build-takeover | - | - | `docs/plans/202612/1006-make-shell-hooks-plan.md` |
| build-takeover | - | - | `docs/plans/202612/1006-make-shell-hooks-plan.md` |
| build-plan-tasks (group 4) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tasks-4-log.md` |
| build-plan-tests (group 5) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tests-5-log.md` |
| build-tests-red (group 5) | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-tests-red-5-1.md` |
| build-plan-verify (group 4) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-4-1.md` |
| build-group-gate (group 4) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-group-gate-4-1.md` |
| build-group-start (group 5) | - | - | - |
| build-plan-tasks (group 5) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tasks-5-log.md` |
| build-plan-verify (group 5) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-5-1.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202612/logs/1006-make-shell-hooks/build-holistic-gate-1-3.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202612/logs/1006-make-shell-hooks/build-challenge-1.md`, `docs/plans/202612/logs/1006-make-shell-hooks/build-challenge-2.md` |
| build-group-start (group 6) | - | - | - |
| build-plan-tests (group 6) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tests-6-log.md` |
| build-tests-red (group 6) | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-tests-red-6-1.md` |
| build-plan-tasks (group 6) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tasks-6-log.md` |
| build-plan-verify (group 6) | CONCERNS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-6-1.md` |
| build-takeover | - | - | `docs/plans/202612/1006-make-shell-hooks-plan.md` |
| build-plan-gaps-remediate (group 6) | CONCERNS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-gaps-remediate-6-1-log.md` |
| build-group-start (group 8) | - | - | - |
| build-plan-tests (group 8) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tests-8-log.md` |
| build-tests-red (group 8) | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-tests-red-8-1.md` |
| build-plan-verify (group 6) | CONCERNS | 2 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-6-2.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-decision-1-1.md` |
| build-group-start (group 7) | - | - | - |
| build-plan-tests (group 7) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tests-7-log.md` |
| build-tests-red (group 7) | - | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-tests-red-7-1.md` |
| build-plan-tasks (group 7) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tasks-7-log.md` |
| build-plan-verify (group 7) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-7-1.md` |
| build-group-gate (group 7) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-group-gate-7-1.md` |
| build-plan-tasks (group 8) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-tasks-8-log.md` |
| build-plan-verify (group 8) | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-8-1.md` |
| build-plan-verify-holistic | PASS | 4 | `docs/plans/202612/logs/1006-make-shell-hooks/build-plan-verify-holistic-1-4.md` |
| build-holistic-gate | PASS | 4 | `docs/plans/202612/logs/1006-make-shell-hooks/build-holistic-gate-1-4.md` |
| build-run-tests | FAIL | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/run-tests-1.md` |
| build-failure-diagnose | CONCERNS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-failure-diagnose-1.md` |
| build-failure-remediate | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-failure-remediate-1-log.md` |
| build-failure-remediate | PASS | 1 | `docs/plans/202612/logs/1006-make-shell-hooks/build-failure-remediate-1-log.md` |
| build-run-tests | PASS | 2 | `docs/plans/202612/logs/1006-make-shell-hooks/run-tests-2.md` |
| build-decision | - | 2 | `docs/plans/202612/logs/1006-make-shell-hooks/build-decision-1-2.md` |

## Challenge

- Task 7 — HIGH — ticked (`docs/plans/202612/1006-make-shell-hooks-plan.md`)
- Task 8 — HIGH — ticked (`docs/plans/202612/1006-make-shell-hooks-plan.md`)
- Task 9 — HIGH — ticked (`docs/plans/202612/1006-make-shell-hooks-plan.md`)
- Task 10 — HIGH — ticked (`docs/plans/202612/1006-make-shell-hooks-plan.md`)
- Task 11 — HIGH — ticked (`docs/plans/202612/1006-make-shell-hooks-plan.md`)
- Task 12 — HIGH — ticked (`docs/plans/202612/1006-make-shell-hooks-plan.md`)
- Task 13 — MEDIUM — ticked (`docs/plans/202612/1006-make-shell-hooks-plan.md`)
- Task 14 — MEDIUM — ticked (`docs/plans/202612/1006-make-shell-hooks-plan.md`)
- Task 15 — MEDIUM — ticked (`docs/plans/202612/1006-make-shell-hooks-plan.md`)
- Task 19 — HIGH — ticked (`docs/plans/202612/1006-make-shell-hooks-plan.md`)
- Task 20 — HIGH — ticked (`docs/plans/202612/1006-make-shell-hooks-plan.md`)
- Task 21 — HIGH — ticked (`docs/plans/202612/1006-make-shell-hooks-plan.md`)
- Task 22 — HIGH — ticked (`docs/plans/202612/1006-make-shell-hooks-plan.md`)
- Task 23 — HIGH — ticked (`docs/plans/202612/1006-make-shell-hooks-plan.md`)
- Task 24 — MEDIUM — ticked (`docs/plans/202612/1006-make-shell-hooks-plan.md`)
- Task 26 — MEDIUM — ticked (`docs/plans/202612/1006-make-shell-hooks-plan.md`)
- LOW, deferred: 1006-make-shell-hooks-challenge-low-bkit-core-engine-install-shell-permissions-ts-373 — LOW build challenge finding at .bkit/core/engine/install/shell-permissions.ts:373: `appendOpencodeDenyEntries` emits broad `git push --force*` and `git push *--force*` globs that hard-deny valid non-force commands such as `git push --force-if-includes origin feat` on OpenCode while `classifyShell` and Claude return `ask`. Done when: `appendOpencodeDenyEntries` in `.bkit/core/engine/install/shell-permissions.ts` keeps `git push --force-if-includes*` and `git push * --force-if-includes*` at `"ask"` ahead of exact `--force` / `-f` / `+refspec` deny globs (or drops the redundant un-bounded `--force*` / `*--force*` entries in favour of the exact `--force` globs on lines 385-390), `CANONICAL_REPRESENTATIVES` asserts `git push --force-if-includes origin feat` returns `"ask"` across all three surfaces, `dist/install/shell-permissions.js` is rebuilt, and `.opencode/opencode.json` / `.bkit/instructions.md` are regenerated (per `docs/decisions.jsonl` `1006-settings-rows-generated-from-hook-tables` and `.bkit/core/.bkit/providers.md` § Guardrails)
- LOW, deferred: 1006-make-shell-hooks-challenge-low-bkit-core-opencode-plugin-bkit-guardrails-js-45 — LOW build challenge finding at .bkit/core/.opencode/plugin/bkit-guardrails.js:45: OpenCode hold-once cache retains abandoned holds indefinitely across unrelated commands and missing-session calls. Done when: `.bkit/core/.opencode/plugin/bkit-guardrails.js` stores at most one active pending hold per `(sessionID, workdir)` with a bounded retry TTL and clears a session's prior pending hold whenever a different held command is evaluated (matching Codex's single-slot retry semantics), rendered mirrors are refreshed, and calling a held command A followed by a different held command B invalidates A's pending hold so a later call to A is held again rather than executing immediately.

## Tests

- Attempt 1: FAIL, failures -, ran `pnpm bkit:gate:static-unit-integration`
- Attempt 2: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Tests that changed hands

- TASK 3 → TASK 16: `all five installed hooks give one verdict for the same command table` existing test updated and passing; verify judged its diff
- TASK 10 → TASK 17: `path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers` changed hands, not proven failing
- TASK 11 → TASK 18: `double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers` changed hands, not proven failing
- TASK 19 → TASK 25: `wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts` changed hands, not proven failing
- TASK 16 added by the build: takes over `all five installed hooks give one verdict for the same command table` in `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` from TASK 3 — build-plan-tasks in group 4 changed the recorded planned test from TASK 3 at blob a7d175849cb395a0deda84871c04a25fb3048948
- TASK 17 added by the build: takes over `path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers` in `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` from TASK 10 — build-plan-tasks in group 4 changed the recorded planned test from TASK 10 at blob 983e619158d26a90b81581aa6555d8f083acb449
- TASK 18 added by the build: takes over `double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers` in `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` from TASK 11 — build-plan-tasks in group 4 changed the recorded planned test from TASK 11 at blob 983e619158d26a90b81581aa6555d8f083acb449
- TASK 25 added by the build: takes over `wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts` in `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` from TASK 19 — build-plan-gaps-remediate in group 6 changed the recorded planned test from TASK 19 at blob 2544a3248263e31a8517bde3a2790d21199ac579

## Risks and Action Items

- Assumed, not confirmed: docs/plans/202612/logs/1006-make-shell-hooks/build-decision-1-2.md: Decision: Accept (assumed) — the test passes in the final gate, and the code it checks was changed in the same group. (ask:false, LOCAL, 2026-12-03)
- Assumed, not confirmed: docs/plans/202612/logs/1006-make-shell-hooks/build-decision-1-2.md: Decision: Accept (assumed) — the test passes in the final gate, and the code it checks was changed in the same group. (ask:false, LOCAL, 2026-12-03)
- Assumed, not confirmed: docs/plans/202612/logs/1006-make-shell-hooks/build-decision-1-2.md: Decision: Accept (assumed) — the test passes in the final gate, and the code it checks was changed in the same group. (ask:false, LOCAL, 2026-12-03)
- Assumed, not confirmed: docs/plans/202612/logs/1006-make-shell-hooks/build-decision-1-2.md: Decision: Accept (assumed) — the test passes in the final gate, and the code it checks was changed in the same group. (ask:false, LOCAL, 2026-12-03)
- Assumed, not confirmed: docs/plans/202612/logs/1006-make-shell-hooks/build-decision-1-2.md: Decision: Accept (assumed) — the test passes in the final gate, and the code it checks was changed in the same group. (ask:false, LOCAL, 2026-12-03)
- Assumed, not confirmed: docs/plans/202612/logs/1006-make-shell-hooks/build-decision-1-2.md: Decision: Accept (assumed) — the test passes in the final gate, and the code it checks was changed in the same group. (ask:false, LOCAL, 2026-12-03)
- Assumed, not confirmed: docs/plans/202612/logs/1006-make-shell-hooks/build-decision-1-2.md: Decision: Accept (assumed) — the test passes in the final gate, and the code it checks was changed in the same group. (ask:false, LOCAL, 2026-12-03)
- Assumed, not confirmed: docs/plans/202612/logs/1006-make-shell-hooks/build-decision-1-2.md: Decision: Accept (assumed) — the test passes in the final gate, and the code it checks was changed in the same group. (ask:false, LOCAL, 2026-12-03)
- Assumed, not confirmed: docs/plans/202612/logs/1006-make-shell-hooks/build-decision-1-2.md: Decision: Accept (assumed) — the test passes in the final gate, and the code it checks was changed in the same group. (ask:false, LOCAL, 2026-12-03)
- Assumed, not confirmed: docs/plans/202612/logs/1006-make-shell-hooks/build-decision-1-2.md: Decision: Accept (assumed) — the test passes in the final gate, and its latest row (`env -a foo git push --force origin main`) was seen failing on all five hosts before its fix and passing after. (ask:false, LOCAL, 2026-12-03)
- Assumed, not confirmed: docs/plans/202612/logs/1006-make-shell-hooks/build-decision-1-2.md: Decision: Accept (assumed) — same reason as Q10. (ask:false, LOCAL, 2026-12-03)

## Recommended Next Step

```text
/bkit-ship #1006
```
