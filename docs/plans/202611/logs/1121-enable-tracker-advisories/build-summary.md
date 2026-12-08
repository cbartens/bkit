Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-challenge round 1: LOW .bkit/core/engine/commands/install/doctor.ts:41
- build-challenge round 1: LOW .bkit/core/engine/commands/install/doctor.ts:40
- build-challenge round 1: LOW .bkit/core/engine/commands/install/doctor.ts:42
- 3 deferral(s) from this run remain open

Plan tasks: 5 of 5 ticked in `docs/plans/202611/1121-enable-tracker-advisories-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202611/1121-enable-tracker-advisories-plan.md`, `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-check.md` |
| build-plan-current | - | - | 1 | - |
| build-install-skills | - | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 2 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-1-2.md` |
| build-plan-gaps-remediate (group 1) | FAIL | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-gaps-remediate-1-1-log.md` |
| build-plan-verify-holistic | PASS | 0 | 3 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | - | 3 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-holistic-gate-1-3.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-challenge-1.md`, `docs/plans/202611/logs/1121-enable-tracker-advisories/build-challenge-2.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-2-1.md` |
| build-plan-gaps-remediate-holistic | PASS | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-gaps-remediate-holistic-1-2-log.md` |
| build-challenge | PASS | 0 | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-challenge-1.md`, `docs/plans/202611/logs/1121-enable-tracker-advisories/build-challenge-2.md` |
| build-run-tests | PASS | 0 | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/run-tests-1.md` |

## Resolved Findings

- build-plan-gaps-remediate (group 1) FAIL, resolved by build-plan-verify
- build-challenge round 1: HIGH .bkit/core/engine/checks/after/github.ts:193, resolved by build-plan-verify (group 2, task 4)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/install/doctor.ts:36, resolved by build-plan-verify (group 2, task 5)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202611/1121-enable-tracker-advisories-plan.md`, `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-check.md` |
| build-plan-current | - | 1 | - |
| build-install-skills | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | CONCERNS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-1-1.md` |
| build-plan-gaps-remediate (group 1) | FAIL | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-gaps-remediate-1-1-log.md` |
| build-plan-verify (group 1) | PASS | 2 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-1-2.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-holistic-gate-1-1.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-challenge-1.md`, `docs/plans/202611/logs/1121-enable-tracker-advisories/build-challenge-2.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-2-1.md` |
| build-plan-verify-holistic | CONCERNS | 2 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-holistic-gate-1-2.md` |
| build-plan-gaps-remediate-holistic | PASS | 2 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-gaps-remediate-holistic-1-2-log.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-holistic-gate-1-3.md` |
| build-challenge | PASS | 2 | `docs/plans/202611/logs/1121-enable-tracker-advisories/build-challenge-1.md`, `docs/plans/202611/logs/1121-enable-tracker-advisories/build-challenge-2.md` |
| build-run-tests | PASS | 1 | `docs/plans/202611/logs/1121-enable-tracker-advisories/run-tests-1.md` |

## Challenge

- Task 4 — HIGH — ticked (`docs/plans/202611/1121-enable-tracker-advisories-plan.md`)
- Task 5 — MEDIUM — ticked (`docs/plans/202611/1121-enable-tracker-advisories-plan.md`)
- LOW, deferred: 1121-enable-tracker-advisories-challenge-low-bkit-core-engine-commands-install-doctor-ts-41 — LOW build challenge finding at .bkit/core/engine/commands/install/doctor.ts:41: `readAgentModelPins` bleeds past empty YAML frontmatter into markdown body and misreports body `model:` lines as model pins. Done when: `readAgentModelPins` matches YAML frontmatter with `/^---\r?\n(?:([\s\S]*?)\r?\n)?---(?:\r?\n|$)/` and parses `fm[1]` only when defined, so empty frontmatter (`---\n---`) never captures markdown body content up to a later `---` horizontal rule and non-fence lines starting with `---` never terminate frontmatter prematurely, with `dist/commands/install/doctor.js` rebuilt in sync.
- LOW, deferred: 1121-enable-tracker-advisories-challenge-low-bkit-core-engine-commands-install-doctor-ts-40 — LOW build challenge finding at .bkit/core/engine/commands/install/doctor.ts:40: A cloned repo with a symlinked `.md` entry (or non-regular file / directory) inside `.agents/plugins/bkit/agents/` or `.opencode/agents/` causes read-only `bkit status` (`readAgentModelPins`) to follow symlinks outside the repository (disclosing `model:` frontmatter values or hanging on special files like FIFOs/`/dev/zero`) or crash with unhandled `EISDIR`/`ENOTDIR`. Done when: `readAgentModelPins` in `.bkit/core/engine/commands/install/doctor.ts` verifies with `fs.lstatSync` that `agentsDir` (and its parent segments inside `cwd`) is a real directory (not a symlink or file) resolving within `fs.realpathSync(cwd)`, iterates with `fs.readdirSync(agentsDir, { withFileTypes: true })`, skips any entry where `!entry.isFile()` (ignoring symlinks, subdirectories, FIFOs, and special files, matching `docs/security.md` § Trust boundaries / § Shell-Edit Inspection and `docs/observability.md` § Project documentation advisories), rebuilds `dist/commands/install/doctor.js`, and the new unit test passes
- LOW, deferred: 1121-enable-tracker-advisories-challenge-low-bkit-core-engine-commands-install-doctor-ts-42 — LOW build challenge finding at .bkit/core/engine/commands/install/doctor.ts:42: A crafted `.agents/plugins/bkit/agents/*.md` or `.opencode/agents/*.md` file with a multiline `model: |` frontmatter block or ANSI/C0 control characters injects forged `[bkit-status]` log lines and raw terminal escape sequences directly into `bkit status` stdout. Done when: `readAgentModelPins` in `.bkit/core/engine/commands/install/doctor.ts` rejects or strips any `model:` value containing newlines or C0/C1 control characters (`[\x00-\x1f\x7f-\x9f]`), upholding `docs/security.md` § Trust boundaries / § Input validation and `docs/observability.md` § Log Format (`[{Context}]` bracketed line integrity), rebuilds `dist/commands/install/doctor.js`, and the new unit test passes

## Tests

- Attempt 1: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-ship #1121
```
