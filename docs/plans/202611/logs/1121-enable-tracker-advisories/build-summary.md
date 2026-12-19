Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-plan-gaps-remediate-holistic CONCERNS
- build-challenge round 1: LOW .bkit/core/engine/commands/install/doctor.ts:46
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/install/doctor.ts:216, out of goal — deferred
- build-challenge round 1: LOW .bkit/core/engine/commands/install/doctor.ts:46
- 3 deferral(s) from this run remain open

Plan tasks: 10 of 10 ticked in `docs/plans/202611/1121-enable-tracker-advisories-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-input-2.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202611/1121-enable-tracker-advisories-plan.md`, `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-check.md` |
| build-decision | - | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-decision-2-1.md` |
| build-plan-current | - | - | 1 | - |
| build-install-skills | - | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-install-skills.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tests (group 3) | PASS | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-3-1.md` |
| build-plan-verify-holistic | PASS | 0 | 3 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-holistic-2-3.md` |
| build-holistic-gate | PASS | - | 3 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-holistic-gate-2-3.md` |
| build-plan-gaps-remediate-holistic | CONCERNS | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-gaps-remediate-holistic-2-1-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-challenge-1.md`, `docs/plans/202611/logs/1121-enable-tracker-advisories/build-challenge-2.md` |
| build-group-start (group 4) | - | - | 1 | - |
| build-plan-tests (group 4) | PASS | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 0 | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-4-1.md` |
| build-challenge | PASS | 0 | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-challenge-1.md`, `docs/plans/202611/logs/1121-enable-tracker-advisories/build-challenge-2.md` |
| build-run-tests | PASS | 0 | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/run-tests-1.md` |

## Resolved Findings

- build-challenge round 1: MEDIUM .bkit/core/engine/commands/install/doctor.ts:366, resolved by build-plan-verify (group 4, task 10)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-input-2.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202611/1121-enable-tracker-advisories-plan.md`, `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-check.md` |
| build-decision | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-decision-2-1.md` |
| build-plan-current | - | 1 | - |
| build-install-skills | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-install-skills.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-3-1.md` |
| build-plan-verify-holistic | CONCERNS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-holistic-2-1.md` |
| build-holistic-gate | FAIL | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-holistic-gate-2-1.md` |
| build-plan-gaps-remediate-holistic | CONCERNS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-gaps-remediate-holistic-2-1-log.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-holistic-2-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-holistic-gate-2-2.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-challenge-1.md`, `docs/plans/202611/logs/1121-enable-tracker-advisories/build-challenge-2.md` |
| build-group-start (group 4) | - | - | - |
| build-plan-tests (group 4) | PASS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-4-1.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-holistic-2-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-holistic-gate-2-3.md` |
| build-challenge | PASS | 2 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-challenge-1.md`, `docs/plans/202611/logs/1121-enable-tracker-advisories/build-challenge-2.md` |
| build-run-tests | PASS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/run-tests-1.md` |

## Challenge

- Task 4 — HIGH — ticked (`docs/plans/202611/1121-enable-tracker-advisories-plan.md`)
- Task 5 — MEDIUM — ticked (`docs/plans/202611/1121-enable-tracker-advisories-plan.md`)
- Task 10 — MEDIUM — ticked (`docs/plans/202611/1121-enable-tracker-advisories-plan.md`)
- LOW, deferred: 1121-enable-tracker-advisories-challenge-low-bkit-core-engine-commands-install-doctor-ts-46-d316890f — LOW build challenge finding at .bkit/core/engine/commands/install/doctor.ts:46: A hand-written Codex agent that pins `model = "gpt-6.1-sol" # audits` or `model = 'gpt-6.1-sol'` shows in `bkit status` as `model: none pinned in .codex/agents/`, so the pin summary under-counts valid TOML. Done when: `readTomlModelPin` counts a top-level `model` key written with an inline `#` comment or as a single-quoted literal string, still ignores a `model = ` line inside the `developer_instructions` text, the existing `runStatus summarizes codex agent model pins from toml` test still passes, and `dist/commands/install/doctor.js` is rebuilt in sync
- LOW, deferred: 1121-enable-tracker-advisories-challenge-low-bkit-core-engine-commands-install-doctor-ts-46-4d088edf — LOW build challenge finding at .bkit/core/engine/commands/install/doctor.ts:46: A crafted `model` value in a checked-out `.codex/agents/*.toml`, `.claude/agents/*.md` or `.cursor/agents/*.md` writes terminal escape codes and fake `[bkit-status]` lines into `bkit status` output. Done when: `readAgentModelPins` drops every pin whose value contains a C0 or C1 control character or a line break, the same character set `isUnsafeTipCodePoint` in `.bkit/core/engine/checks/tips/catalogue.ts:149` rejects, for `.md` and `.toml` agents alike. Each host line in `bkit status` then prints as one line with no escape bytes, and `dist/commands/install/doctor.js` is rebuilt in sync.
- Out of goal, MEDIUM, deferred: 1121-enable-tracker-advisories-challenge-out-of-goal-bkit-core-engine-commands-install-doctor-ts-216-508b7b93 — Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/install/doctor.ts:216: On Windows, `bkit doctor` in a checkout that carries a planted `which.exe` runs that file, because `whichBinary` spawns the bare name `which` from the repository directory. Done when: The owner decides whether Windows is a supported platform for the engine and, if it is, which executable-resolution policy the engine uses (for example, turning off current-directory lookup once at CLI start, or resolving binaries from `PATH` in-process). No agent can settle it, because the fix spans 22 engine files outside this issue's file boundary and no recorded decision covers Windows support. Under that decision, `whichBinary` finds a binary without executing any file from the repository directory.. Tests: `.bkit/core/engine/commands/install/doctor.test.ts` `runDoctor host probes never execute a which binary from the repository directory on win32` fails on `spawnSync` receiving the bare command `which` while `process.platform` is stubbed to `win32`

## Tests

- Attempt 1: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Tests that changed hands

- TASK 7 → TASK 10: `runDoctor prints codex host diagnostics when codex is installed` recorded failing

## Risks and Action Items

- BLOCKED — Holistic gate: not run this round on orchestrator instruction; deferred to the post-merge holistic pass after dev is merged into the branch. No source file changed (only generated docs/capabilities.md and DETAILS.md), so bkit:generate and bkit tests changed were not run (`docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-gaps-remediate-holistic-2-1-log.md`)

## Recommended Next Step

```text
/bkit-ship #1121
```
