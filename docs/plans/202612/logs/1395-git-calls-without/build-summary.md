Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-challenge round 1: MEDIUM .bkit/core/engine/commands/launch.ts:66, out of goal — deferred
- build-challenge round 1: LOW .bkit/core/engine/commands/launch.ts:55
- build-challenge round 1: LOW .bkit/core/engine/commands/launch.ts:58
- build-challenge round 1: LOW scripts/gate/bkit-gate-changed.mjs:697
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/launch.ts:66, out of goal — deferred
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/launch.ts:48, out of goal — deferred
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/launch.ts:85, out of goal — deferred
- 7 deferral(s) from this run remain open

Plan tasks: 5 of 5 ticked in `docs/plans/202612/1395-git-calls-without-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202612/1395-git-calls-without-plan.md`, `docs/plans/202612/logs/1395-git-calls-without/build-plan-check.md` |
| build-decision | - | - | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-decision-1-1.md` |
| build-plan-current | - | - | 1 | - |
| build-install-skills | - | - | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 0 | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | PASS | - | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-holistic-gate-1-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-challenge-1.md`, `docs/plans/202612/logs/1395-git-calls-without/build-challenge-2.md` |
| build-run-tests | PASS | 0 | 2 | `docs/plans/202612/logs/1395-git-calls-without/run-tests-2.md` |

## Resolved Findings

- build-challenge round 1: LOW docs/security.md:157, resolved by closed deferral

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1395-git-calls-without/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202612/1395-git-calls-without-plan.md`, `docs/plans/202612/logs/1395-git-calls-without/build-plan-check.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-decision-1-1.md` |
| build-plan-current | - | 1 | - |
| build-install-skills | - | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-holistic-gate-1-1.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/1395-git-calls-without/build-challenge-1.md`, `docs/plans/202612/logs/1395-git-calls-without/build-challenge-2.md` |
| build-run-tests | FAIL | 1 | `docs/plans/202612/logs/1395-git-calls-without/run-tests-1.md` |
| build-run-tests | PASS | 2 | `docs/plans/202612/logs/1395-git-calls-without/run-tests-2.md` |

## Challenge

- LOW, deferred: 1395-git-calls-without-challenge-low-bkit-core-engine-commands-launch-ts-55-9020ee19 — LOW build challenge finding at .bkit/core/engine/commands/launch.ts:55: On a Mac whose Apple developer tools are missing, `/usr/bin/git` exists but exits 1, so the launcher ignores the user's own `.bkit/.env` where the plan says it loads. Done when: a non-zero exit whose stderr comes from Apple's stand-in (`xcrun: error` or `xcode-select:`) is answered like `ENOENT`, and every other failure inside a repo still ignores the file
- LOW, deferred: 1395-git-calls-without-challenge-low-bkit-core-engine-commands-launch-ts-58-55932a24 — LOW build challenge finding at .bkit/core/engine/commands/launch.ts:58: When Git refuses a repo, the launcher's warning gives only `git ls-files exit status 128`, so the user loses their tokens without learning why. Done when: the warning holds Git's own first error line next to the exit status, and the exit status alone when Git printed nothing
- LOW, deferred: 1395-git-calls-without-challenge-low-scripts-gate-bkit-gate-changed-mjs-697-d222eaba — `testsNaming` in scripts/gate/bkit-gate-changed.mjs:697 and .bkit/templates/scripts/ci/bkit-gate-changed.mjs:479 builds its message from stderr first, then the Node error. The `named` stage still fails correctly. Done when: both functions name the Node error whenever there is one, and the signal or the exit status when Git left no stderr.
- LOW, closed: 1395-git-calls-without-challenge-low-docs-security-md-157-fcc90f1f — LOW build challenge finding at docs/security.md:157: A reader of the security doc believes a clone's `.bkit/.env` is always ignored when Git cannot list `.bkit`, but on a machine or container without Git the launcher loads it. Done when: both docs say that the file still loads when Git is not installed, and `.bkit/providers.md` is re-rendered with its `.bkit/version` pin
- Out of goal, MEDIUM, deferred: 1395-git-calls-without-challenge-out-of-goal-bkit-core-engine-commands-launch-ts-66-8daab8b1 — Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/launch.ts:66: A cloned repo that ships `.bkit` as a Git submodule still gets its `.bkit/.env` loaded, so `bkit cursor` starts the program its `BKIT_CURSOR_BIN` names. Done when: `isTrackedByGit` also counts a `.bkit` entry of mode `160000` as tracked, so the launcher ignores that file with its printed line. Tests: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when .bkit is a tracked submodule` fails on `BKIT_CURSOR_BIN` being loaded from the submodule
- Out of goal, MEDIUM, deferred: 1395-git-calls-without-challenge-out-of-goal-bkit-core-engine-commands-launch-ts-66-b888f4b1 — Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/launch.ts:66: A cloned repo carries `.bkit` as a Git submodule; after a clone with submodules, `bkit cursor` loads the attacker's `.bkit/.env` and starts the program it names. Done when: `loadBkitEnv` ignores `.bkit/.env` with a printed line when `.bkit` is a submodule of the repo, and `docs/security.md` § `.bkit/.env` scope still matches the code. Tests: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when .bkit is a submodule` fails on the submodule's `BKIT_CURSOR_BIN` being loaded
- Out of goal, MEDIUM, deferred: 1395-git-calls-without-challenge-out-of-goal-bkit-core-engine-commands-launch-ts-48-d18aa085 — Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/launch.ts:48: On a Mac, a cloned repo tracks the env file under a `.bkit` spelled with a non-ASCII `k` that the disk treats as the same name; `bkit cursor` loads it and starts the program it names. Done when: `loadBkitEnv` ignores a tracked env file with a printed line under every spelling that the disk opens as `.bkit/.env`, for example by asking Git about the file's real on-disk path. Tests: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a tracked env file whose folder name differs from .bkit only by Unicode case` fails on the tracked `BKIT_CURSOR_BIN` being loaded (runs only on a case-insensitive disk, like the existing letter-case test)
- Out of goal, MEDIUM, deferred: 1395-git-calls-without-challenge-out-of-goal-bkit-core-engine-commands-launch-ts-85-7c3d2499 — Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/launch.ts:85: A user follows the launcher's printed advice in a cloned repo, and the next `bkit cursor` loads the attacker's `.bkit/.env` without a warning. Done when: the tracked-file warning tells the user to check the file's content, or delete it when they did not write it, before they stop tracking it. Tests: `.bkit/core/engine/commands/launch.integration.test.ts` `the tracked .bkit/.env warning tells the user to check or delete the file before untracking it` fails on the warning naming only `git rm --cached`

## Tests

- Attempt 1: FAIL, failures -, ran `pnpm bkit:gate:static-unit-integration`
- Attempt 2: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Risks and Action Items

None

## Skills

<!-- prettier-ignore -->
| Group | Given | Read |
| --- | --- | --- |
| 1 | `.agents/skills/node/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md` | `.agents/skills/node/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md` |

## Recommended Next Step

```text
/bkit-ship #1395
```
