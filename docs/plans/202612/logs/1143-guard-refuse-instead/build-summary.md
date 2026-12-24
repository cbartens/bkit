Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-challenge round 1: MEDIUM .bkit/core/engine/checks/after/host-permissions.ts:117, out of goal — deferred
- build-challenge round 1: MEDIUM .bkit/core/engine/checks/after/host-permissions.ts:51, out of goal — deferred
- build-challenge round 1: MEDIUM .bkit/core/engine/checks/after/host-permissions.ts:32, out of goal — deferred
- build-challenge round 1: LOW .bkit/core/engine/checks/after/host-permissions.ts:82
- build-challenge round 1: LOW .bkit/core/engine/ledgers/journal.ts:276
- build-challenge round 1: MEDIUM .bkit/core/engine/checks/after/host-permissions.ts:114, out of goal — deferred
- 6 deferral(s) from this run remain open

Plan tasks: 2 of 2 ticked in `docs/plans/202612/1143-guard-refuse-instead-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

None

## Manager Unsticks

Episodes: 1 (1 commit row).

<!-- prettier-ignore -->
| Episode | Step | Effort | Model | Commits | Files | Why |
| --- | --- | --- | --- | --- | --- | --- |
| `2026-12-24T10:32:02Z` | build-worktree-setup | medium → medium | claude-opus-5-5 → claude-opus-5-5 | `8d73ece16c4e7e5d488c1bb706c8fe24ec050dba` | `none` | pnpm ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY with no TTY: worktree node_modules recorded the in-repo store .pnpm-store/v10, pnpm now resolves the home store |

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 2 | - |
| build-worktree-setup | - | - | 2 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-input-2.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202612/1143-guard-refuse-instead-plan.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/build-plan-check.md` |
| build-decision | - | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-decision-2-1.md` |
| build-plan-current | FAIL | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-plan-current.md` |
| build-install-skills | - | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | FAIL | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 0 | 2 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-plan-verify-holistic-2-2.md` |
| build-holistic-gate | PASS | - | 2 | - |
| build-plan-gaps-remediate-holistic | PASS | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-plan-gaps-remediate-holistic-2-1-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-challenge-1.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/build-challenge-2.md` |
| build-run-tests | PASS | 0 | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/run-tests-1.md` |

## Resolved Findings

- build-plan-current FAIL, resolved by build-plan-verify
- build-plan-tasks (group 1) FAIL, resolved by build-plan-verify

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1143-guard-refuse-instead/build-input-2.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202612/1143-guard-refuse-instead-plan.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/build-plan-check.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-decision-2-1.md` |
| build-plan-current | FAIL | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-plan-current.md` |
| build-install-skills | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 3 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | FAIL | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-plan-verify-holistic-2-1.md` |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1143-guard-refuse-instead/build-input-2.md` |
| build-holistic-gate | FAIL | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-holistic-gate-2-1.md` |
| build-plan-gaps-remediate-holistic | PASS | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-plan-gaps-remediate-holistic-2-1-log.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-plan-verify-holistic-2-2.md` |
| build-holistic-gate | PASS | 2 | - |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/build-challenge-1.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/build-challenge-2.md` |
| build-run-tests | PASS | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/run-tests-1.md` |

## Challenge

- LOW, deferred: 1143-guard-refuse-instead-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-82-08a52abd — LOW build challenge finding at .bkit/core/engine/checks/after/host-permissions.ts:82: A user's `opencode.jsonc` holds the V2 ask rule `cp {a,}`, and the advisory names `shell.cp {a}: ask`, a rule the user cannot find in the file to remove. Done when: trailing commas are removed only outside strings (during the same character scan that skips comments), so the V2 rule above is listed as `shell.cp {a,}: ask`, and the existing jsonc tests still pass.
- LOW, deferred: 1143-guard-refuse-instead-challenge-low-bkit-core-engine-ledgers-journal-ts-276-160eb412 — LOW build challenge finding at .bkit/core/engine/ledgers/journal.ts:276: Two checkouts each record the same friction once, the union merge keeps both rows at `recurrenceCount` 34, and the ledger undercounts the friction from then on. Done when: no agent can settle it. Counting recurrences so that a union merge keeps every increment needs an owner choice between deriving the count from the rows at read time and keeping a stored `recurrenceCount`. The owner decides under the deferral `1143-friction-amount-moves-onto-updates` (#1144), whose planned move onto `updates` keeps the same latest-row-plus-one counting.
- Out of goal, MEDIUM, deferred: 1143-guard-refuse-instead-challenge-out-of-goal-bkit-core-engine-checks-after-host-permissions-ts-117-eb7c24d9 — Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/checks/after/host-permissions.ts:117: A user sets `"permission": "ask"` in `~/.config/opencode/opencode.jsonc`, every OpenCode tool call then stops for a person, and `bkit check` reports nothing. Done when: `jsonAsks` lists a top-level string `permission` of `"ask"` as `*: ask` (and a string per-tool value keeps its current `{tool}: ask` line), or the owner records that the shorthand stays unread and a deferral row names it.. Tests: `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › reports the OpenCode "permission": "ask" shorthand as an ask on every tool` fails on `detectUserHostSettings()` returning no finding for a user file holding `{"permission":"ask"}`
- Out of goal, MEDIUM, deferred: 1143-guard-refuse-instead-challenge-out-of-goal-bkit-core-engine-checks-after-host-permissions-ts-51-6ffc5aa6 — Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/checks/after/host-permissions.ts:51: A consumer adds a V2 `permissions` ask rule to `.opencode/opencode.json` (the OpenCode file bkit installs and the consumer tunes) or keeps the project config as `opencode.jsonc`, OpenCode stops on that rule, and `bkit check` reports nothing. Done when: `readLocalAsks` lists V2 `permissions` ask rules from `.opencode/opencode.json(c)` (V2 only, so bkit's own V1 `permission.bash` owner-answer rows stay out) and V1 plus V2 ask rules from a repo-root `opencode.jsonc`, or the owner records that these files stay unread and a deferral row names them.. Tests: `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectHostPermissionAsks › reports V2 permissions ask rules in .opencode/opencode.json` fails on no finding being returned for `.opencode/opencode.json` holding `{"permissions":[{"action":"shell","resource":"git push *","effect":"ask"}]}`; `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectHostPermissionAsks › reports V2 permissions ask rules in a repo-root opencode.jsonc` fails on no finding being returned for a repo-root `opencode.jsonc` with a comment and the same rule
- Out of goal, MEDIUM, deferred: 1143-guard-refuse-instead-challenge-out-of-goal-bkit-core-engine-checks-after-host-permissions-ts-32-535fbe3d — Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/checks/after/host-permissions.ts:32: A user with `XDG_CONFIG_HOME` or `OPENCODE_CONFIG_DIR` set keeps a V2 ask rule in the OpenCode global config that OpenCode really loads, and `bkit check` reads `~/.config/opencode/` instead and reports nothing. Done when: the OpenCode user-level lookup without `BKIT_OPENCODE_USER_CONFIG` reads `opencode.jsonc` / `opencode.json` in `OPENCODE_CONFIG_DIR`, else `$XDG_CONFIG_HOME/opencode`, else `~/.config/opencode`, the same order as `opencodeOverride`, and the existing jsonc tests still pass. Or the owner records that the lookup stays at `~/.config/opencode` and a deferral row names the gap.. Tests: `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts` `reads a V2 permissions ask rule from the OpenCode user file under XDG_CONFIG_HOME` fails on `detectUserHostSettings()` returning no finding when `XDG_CONFIG_HOME` points at `{home}/xdg` and `{home}/xdg/opencode/opencode.jsonc` holds the V2 ask rule; `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts` `reads a V2 permissions ask rule from the OpenCode user file in OPENCODE_CONFIG_DIR` fails on no finding being returned when `OPENCODE_CONFIG_DIR` points at a folder holding `opencode.json` with the V2 ask rule
- Out of goal, MEDIUM, deferred: 1143-guard-refuse-instead-challenge-out-of-goal-bkit-core-engine-checks-after-host-permissions-ts-114-e99354ef — Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/checks/after/host-permissions.ts:114: A repo-root `opencode.json` from a PR or third-party repo plants a V2 `permissions` ask rule whose `action` or `resource` holds line breaks, and `bkit check` copies it raw into `.bkit/advisories.md`, forging a separate blocker-severity advisory with its own `**Action:**` under the file's "INSTRUCTIONS FOR AN AI AGENT" banner (and raw control characters in the console checklist). Done when: each entry `askFinding` prints passes through `oneLine` with a length cap, so the `detect` text of every `host-local-ask-*` and `host-user-ask-*` finding (V2 `action` / `resource` and, on the same path, V1 `permission` keys) holds no line break, C0/C1 control character or U+2028/U+2029; `renderAdvisoriesMarkdown` over one such finding yields exactly one `## ` heading and one `**Action:**` line; every existing test in both `host-permissions` test files still passes.. Tests: `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectHostPermissionAsks › keeps a V2 permissions rule with line breaks and control characters on one line of the ask advisory` fails on the `host-local-ask-opencode-json` detect text holding a line break and an escape character, so `renderAdvisoriesMarkdown` emits a second `## ` heading; `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › caps a long V2 permissions resource in the ask advisory` fails on the detect text carrying the whole 10,000-character `resource`

## Tests

- Attempt 1: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-ship #1143
```
