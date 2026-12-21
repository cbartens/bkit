Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-challenge round 1: LOW .bkit/core/engine/install/write.ts:818
- build-challenge round 1: LOW .bkit/core/engine/install/write.ts:819
- build-challenge round 1: LOW .bkit/core/engine/install/write.ts:694
- build-challenge round 2: LOW .bkit/core/engine/install/modules/opencode.integration.test.ts:1330
- build-challenge round 2: LOW scripts/secrets/bkit-rotate-gh-token.sh:112
- build-challenge round 2: HIGH scripts/secrets/bkit-rotate-gh-token.sh:146
- build-challenge round 2: MEDIUM scripts/secrets/bkit-rotate-gh-token.sh:77, out of goal — deferred
- build-challenge round 2: LOW scripts/secrets/bkit-rotate-gh-token.sh:85
- 8 item(s) accepted at the Decision Pause
- 7 deferral(s) from this run remain open

Plan tasks: 11 of 11 ticked in `docs/plans/202611/985-install-settings-merge-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

- build.plan Earlier build run's build-plan-tasks logs mark all re-planned tasks DONE, so context brief finds no open group: how to proceed?: taken as A) git mv run 1's step artifacts into build-run-1/ and re-brief (manager answer, by: manager) — Manager, Decision order step 5 (no code change, every record kept, unblocks the build); goal Runs finish unattended also favours it (ask:false, LOCAL). Decided by step 5.
- build.tests tests red found all 22 planned tests missing because the plan's TEST FIRST lines use '›' where the engine splits only on ' > ': how to get the reds recorded?: taken as A) Replace ' › ' with ' > ' on the 22 TEST FIRST lines only, then re-run tests red as attempt 2 (manager answer, by: manager) — Manager, Decision order step 3: tests.ts:1536-1544 fixes ' > ' as the only suite separator; a notation fix, not a plan revision; goal Runs finish unattended also favours it (ask:false, LOCAL). Decided by step 3.
- build.tests Red attempt 2 left 6 Task 3 tests missing because the writer nested them one describe deeper than the plan names: how to handle them?: taken as B) Follow the workflow route: the gaps stand, go on to code, the 6 come to the owner as unproven at Step 15 (manager answer, by: manager) — Manager, Decision order step 1: Step 7's route after WRITE_RETRIED says the gaps stand and the run goes on; a third writer round goes around the workflow's retry limit, and renaming plan tests is owner-only (ask:false, LOCAL). Decided by step 1.
- build.challenge Do the two LOW challenge findings on wrong OpenCode report output (removed printed before a failed write; is-kept warning for a replaced webfetch map) stay deferred?: taken as Fix now as Task 7 in group 2 (by: manager, Manage 1094 v6.4); also merge origin/dev before group 2 red (by: manager) — Wrong output from lines this build adds is incorrect behaviour, dropped by Decision order step 1 (ask:false, LOCAL). Decided by step 1. (`docs/plans/202611/985-install-settings-merge-plan.md`)
- build.holistic Q1 — Holistic verify: taken as B) Decide — there is no earlier round to compare with (ask:false, LOCAL). Decided by step 3. (`docs/plans/202611/logs/985-install-settings-merge/build-decision-2-2.md`)
- build.holistic Q2 — Task 5: taken as B) Fix now — a test catalogue that omits tests the build added is an incomplete doc change, and the fix is two row edits (ask:false, LOCAL). Decided by step 1. (`docs/plans/202611/logs/985-install-settings-merge/build-decision-2-2.md`)
- build.holistic Q3 — Task 5: taken as B) Fix now — a doc that contradicts the code is incorrect, and agents act on these docs (ask:false, LOCAL). Decided by step 1. (`docs/plans/202611/logs/985-install-settings-merge/build-decision-2-2.md`)
- build.challenge Q2 — Task 11 C1-5 [.bkit/core/engine/install/write.ts:839]: taken as B) Fix now — the folding this build added is incomplete, which is incorrect behaviour in this build's own code, and the fix has a failing test already named (ask:false, LOCAL). Decided by step 1. (`docs/plans/202611/logs/985-install-settings-merge/build-decision-2-3.md`)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-input-2.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | - |
| build-decision | - | - | 4 | `docs/plans/202611/logs/985-install-settings-merge/build-decision-2-4.md` |
| build-plan-current | PASS | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-current.md` |
| build-install-skills | - | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-tests-red-1-2.md` |
| build-plan-tasks (group 1) | PASS | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-1-2.md` |
| build-plan-gaps-remediate (group 1) | PASS | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-gaps-remediate-1-1-log.md` |
| build-plan-verify-holistic | PASS | 0 | 6 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-holistic-2-6.md` |
| build-holistic-gate | PASS | - | 6 | `docs/plans/202611/logs/985-install-settings-merge/build-holistic-gate-2-6.md` |
| build-plan-gaps-remediate-holistic | PASS | - | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-gaps-remediate-holistic-2-2-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-challenge-1.md`, `docs/plans/202611/logs/985-install-settings-merge/build-challenge-2.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-2-2.md` |
| build-plan-gaps-remediate (group 2) | PASS | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-gaps-remediate-2-1-log.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tasks (group 3) | PASS | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-3-2.md` |
| build-plan-gaps-remediate (group 3) | PASS | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-gaps-remediate-3-1-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-challenge-1.md`, `docs/plans/202611/logs/985-install-settings-merge/build-challenge-2.md` |
| build-group-start (group 4) | - | - | 1 | - |
| build-plan-tests (group 4) | PASS | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 0 | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-4-2.md` |
| build-plan-gaps-remediate (group 4) | PASS | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-gaps-remediate-4-1-log.md` |
| build-run-tests | PASS | 0 | 1 | `docs/plans/202611/logs/985-install-settings-merge/run-tests-1.md` |

## Resolved Findings

- build-challenge round 1: LOW .bkit/core/engine/install/modules/opencode.ts:423, resolved by closed deferral
- build-challenge round 1: LOW .bkit/core/engine/install/write.ts:898, resolved by closed deferral
- build-challenge round 1: MEDIUM .bkit/core/engine/install/write.ts:1077, resolved by build-plan-verify (group 2, task 6)
- build-challenge round 2: MEDIUM .bkit/core/engine/install/write.ts:839, resolved by build-plan-verify (group 4, task 11)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202611/logs/985-install-settings-merge/build-input-2.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | - |
| build-decision | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-decision-2-1.md` |
| build-plan-current | PASS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-current.md` |
| build-install-skills | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 3 | `docs/plans/202611/logs/985-install-settings-merge/build-tests-red-1-1.md` |
| build-plan-tests (group 1) | PASS | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 4 | `docs/plans/202611/logs/985-install-settings-merge/build-tests-red-1-2.md` |
| build-plan-tasks (group 1) | PASS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | CONCERNS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-1-1.md` |
| build-plan-gaps-remediate (group 1) | PASS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-gaps-remediate-1-1-log.md` |
| build-plan-verify (group 1) | PASS | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-1-2.md` |
| build-plan-verify-holistic | CONCERNS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-holistic-2-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-holistic-gate-2-1.md` |
| build-plan-gaps-remediate-holistic | PASS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-gaps-remediate-holistic-2-1-log.md` |
| build-plan-verify-holistic | CONCERNS | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-holistic-2-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-holistic-gate-2-2.md` |
| build-plan-gaps-remediate-holistic | PASS | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-gaps-remediate-holistic-2-2-log.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-holistic-2-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202611/logs/985-install-settings-merge/build-holistic-gate-2-3.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-challenge-1.md`, `docs/plans/202611/logs/985-install-settings-merge/build-challenge-2.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-tests-2-log.md` |
| build-plan-tests (group 2) | PASS | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | CONCERNS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-2-1.md` |
| build-plan-gaps-remediate (group 2) | PASS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-gaps-remediate-2-1-log.md` |
| build-plan-verify (group 2) | PASS | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-2-2.md` |
| build-plan-verify-holistic | CONCERNS | 4 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-holistic-2-4.md` |
| build-holistic-gate | PASS | 4 | `docs/plans/202611/logs/985-install-settings-merge/build-holistic-gate-2-4.md` |
| build-decision | - | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-decision-2-2.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | CONCERNS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-3-1.md` |
| build-plan-gaps-remediate (group 3) | PASS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-gaps-remediate-3-1-log.md` |
| build-plan-verify (group 3) | PASS | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-3-2.md` |
| build-plan-verify-holistic | PASS | 5 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-holistic-2-5.md` |
| build-holistic-gate | PASS | 5 | `docs/plans/202611/logs/985-install-settings-merge/build-holistic-gate-2-5.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-challenge-1.md`, `docs/plans/202611/logs/985-install-settings-merge/build-challenge-2.md` |
| build-decision | - | 3 | `docs/plans/202611/logs/985-install-settings-merge/build-decision-2-3.md` |
| build-group-start (group 4) | - | - | - |
| build-plan-tests (group 4) | PASS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | CONCERNS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-4-1.md` |
| build-plan-gaps-remediate (group 4) | PASS | 1 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-gaps-remediate-4-1-log.md` |
| build-plan-verify (group 4) | PASS | 2 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-4-2.md` |
| build-plan-verify-holistic | PASS | 6 | `docs/plans/202611/logs/985-install-settings-merge/build-plan-verify-holistic-2-6.md` |
| build-holistic-gate | PASS | 6 | `docs/plans/202611/logs/985-install-settings-merge/build-holistic-gate-2-6.md` |
| build-run-tests | PASS | 1 | `docs/plans/202611/logs/985-install-settings-merge/run-tests-1.md` |
| build-decision | - | 4 | `docs/plans/202611/logs/985-install-settings-merge/build-decision-2-4.md` |

## Challenge

- Task 6 — MEDIUM — ticked (`docs/plans/202611/985-install-settings-merge-plan.md`)
- Task 7 — LOW — ticked (`docs/plans/202611/985-install-settings-merge-plan.md`)
- Task 10 — HIGH — ticked (`docs/plans/202611/985-install-settings-merge-plan.md`)
- Task 11 — MEDIUM — ticked (`docs/plans/202611/985-install-settings-merge-plan.md`)
- LOW, deferred: 985-install-settings-merge-challenge-low-bkit-core-engine-install-write-ts-818-a64a0200 — LOW build challenge finding at .bkit/core/engine/install/write.ts:818: Once a release retires a second value for a key already on the list (`"sudo *": "deny"` beside the existing `"sudo *": "ask"` row), `bkit upgrade` removes the key and in the same run warns that it "is kept". Done when: `findRetiredSettingsEntries` reports a map key as `edited` only when no row for the same file, path and key matches its held value, and names an edited key once; the existing find and prune cases still pass.
- LOW, deferred: 985-install-settings-merge-challenge-low-bkit-core-engine-install-write-ts-819-f769b785 — LOW build challenge finding at .bkit/core/engine/install/write.ts:819: A caller that runs find without a rendered template gets a hook-command row's command back as `retired`, while prune with the same inputs removes nothing, so the report would name a removal that never happens. Done when: `findRetiredSettingsEntries` gives no hook-command finding when no template is passed, matching the prune; the Task 4 hook-command find cases still pass.
- LOW, deferred: 985-install-settings-merge-challenge-low-bkit-core-engine-install-write-ts-694-d8b5e39a — LOW build challenge finding at .bkit/core/engine/install/write.ts:694: A caller-supplied hook-command row whose command only passes a `bkit-*` hook file as an argument (a person's wrapper hook such as `node scripts/wrap.cjs .claude/hooks/bkit-gateguard.cjs`) passes the guard, so a list can strip the person's own hook. Done when: the owner decides between keeping the token-anywhere rule and dropping the "never removes the person's own hook" claim from the plan's assumption and the install contract, or tightening the guard (for example, the `bkit-*` file must be the script the command runs, while still accepting bkit's own `f=hooks/bkit-rules.cjs; ... node "$f"` command shape). No agent can settle it, because the accepted assumption names `bkitHookFile` as the rule and the stricter rule must still accept every command shape bkit has shipped.
- LOW, deferred: 985-install-settings-merge-challenge-low-bkit-core-engine-install-modules-opencode-integration-test-ts-1330-b6e5270c — LOW build challenge finding at .bkit/core/engine/install/modules/opencode.integration.test.ts:1330: A contributor or cloud agent runs the integration suite as root (uid 0), and `a failed opencode.json write prints no removed line and leaves the retired key in the file` goes red with no product fault: root writes straight through the `0o444` mode the test relies on, so `reconcileOpencodeJson` never throws and the file loses `curl *`. Done when: the case makes the `.opencode/opencode.json` write fail without depending on file mode bits (for example, an injected write error for `DST`), or skips under uid 0 the way `run-facts.test.ts:1034` does; it still fails on old code that prints `removed "curl *": "ask"` before a failed write, and it passes for non-root and root runs alike.
- LOW, deferred: 985-install-settings-merge-challenge-low-scripts-secrets-bkit-rotate-gh-token-sh-112-a68c0e03 — LOW build challenge finding at scripts/secrets/bkit-rotate-gh-token.sh:112: A person whose sibling checkout keeps `.bkit/.env` as a symbolic link to one shared env file (or whose `~/.config/bkit/launchd.env` is a dotfiles link) runs `scripts/secrets/bkit-rotate-gh-token.sh`: the script swaps the link for a regular file holding the new token, prints a check mark, and the shared file keeps the old token. Done when: the rewrite resolves a symbolic link to its target (for example, `os.path.realpath(path)` before the stat, the temporary file and the replace), so the link stays a link and the target holds the new token; a regular file is rewritten as it is today, mode kept.
- LOW, deferred: 985-install-settings-merge-challenge-low-scripts-secrets-bkit-rotate-gh-token-sh-85-15edfdec — LOW build challenge finding at scripts/secrets/bkit-rotate-gh-token.sh:85: The rotation can exit with the accepted token still on the clipboard, even though its header promises to clear it: this happens when no sibling file holds a `BKIT_GH_TOKEN` line, or when a later command fails under `set -e`. Done when: The clipboard-clearing trap is set right after the clipboard is read, so every exit after `pbpaste` clears the clipboard, including an exit on any error.
- Out of goal, MEDIUM, deferred: 985-install-settings-merge-challenge-out-of-goal-scripts-secrets-bkit-rotate-gh-token-sh-77-bbf286da — Out-of-goal MEDIUM build challenge finding at scripts/secrets/bkit-rotate-gh-token.sh:77: A cloned repo that tracks a `.bkit/.env` holding a `BKIT_GH_TOKEN` line gets the owner's new token written into that tracked file by the rotation, so the next commit of all changes in that repo publishes the token. Done when: The rotation skips a `.bkit/.env` that git tracks in its checkout and prints one line naming it. It uses the same `git ls-files` test `launch.ts` uses, and never writes the token into such a file. An untracked `.bkit/.env` is updated as today.. Tests: `tests/shell/bkit-rotate-gh-token.bats` `leaves a git-tracked .bkit/.env in a sibling checkout unchanged` fails on the tracked file holding the stubbed new token after the run

## Tests

- Attempt 1: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Risks and Action Items

- Accepted: docs/plans/202611/logs/985-install-settings-merge/build-decision-2-3.md: Decision: Accept — the owner's choice (owner, 2026-12-20)
- Accepted: docs/plans/202611/logs/985-install-settings-merge/build-decision-2-4.md: Decision: Accept — the owner's choice (owner, 2026-12-20)
- Accepted: docs/plans/202611/logs/985-install-settings-merge/build-decision-2-4.md: Decision: Accept — the owner's choice (owner, 2026-12-20)
- Accepted: docs/plans/202611/logs/985-install-settings-merge/build-decision-2-4.md: Decision: Accept — the owner's choice (owner, 2026-12-20)
- Accepted: docs/plans/202611/logs/985-install-settings-merge/build-decision-2-4.md: Decision: Accept — the owner's choice (owner, 2026-12-20)
- Accepted: docs/plans/202611/logs/985-install-settings-merge/build-decision-2-4.md: Decision: Accept — the owner's choice (owner, 2026-12-20)
- Accepted: docs/plans/202611/logs/985-install-settings-merge/build-decision-2-4.md: Decision: Accept — the owner's choice (owner, 2026-12-20)
- Accepted: docs/plans/202611/logs/985-install-settings-merge/build-decision-2-4.md: Decision: Accept — the owner's choice (owner, 2026-12-20)
- TEST EXCEPTION, task 3: `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a dry run reports a moved bkit hook as a retired-settings-entry advisory` fails on no advisory naming the moved hook command — Accept all (owner, 2026-12-20) (`docs/plans/202611/985-install-settings-merge-plan.md`)
- TEST EXCEPTION, task 3: `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a real run names the moved bkit hook, its old event and every event the template runs it under` fails on the output holding no line that names `hooks.PreToolUse` — Accept all (owner, 2026-12-20) (`docs/plans/202611/985-install-settings-merge-plan.md`)
- TEST EXCEPTION, task 3: `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a moved bkit hook in .claude/settings.json is named without the grant-keeping advice` fails on the output holding no `removed` line for the moved hook, or on a line that points to `settings.local.json` — Accept all (owner, 2026-12-20) (`docs/plans/202611/985-install-settings-merge-plan.md`)
- TEST EXCEPTION, task 3: `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a contained hooks file still loses and reports a moved bkit hook` fails on no `retired-settings-entry` advisory naming the moved hook when the file already holds the whole template — Accept all (owner, 2026-12-20) (`docs/plans/202611/985-install-settings-merge-plan.md`)
- TEST EXCEPTION, task 3: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant > check over five installed hosts names each file holding a retired entry and exits 1` fails on `.agents/plugins/bkit/hooks.json` missing from the `retired-settings-entry` advisory, or on the checklist holding more than one `retired-settings-entry` advisory — Accept all (owner, 2026-12-20) (`docs/plans/202611/985-install-settings-merge-plan.md`)
- TEST EXCEPTION, task 3: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant > upgrade over five installed hosts removes and names each retired entry and a second check is clean` fails on the upgrade output not naming the moved Antigravity hook — Accept all (owner, 2026-12-20) (`docs/plans/202611/985-install-settings-merge-plan.md`)
- TEST EXCEPTION, task 10: `tests/shell/bkit-rotate-gh-token.bats` `runs no bkit-secrets.mjs from a folder outside the trusted checkouts` fails on a stub sibling's `scripts/secrets/bkit-secrets.mjs` writing its marker file during a run with `pbpaste`, `pbcopy`, `curl` and `launchctl` stubbed on `PATH` — Accept all (owner, 2026-12-20) (`docs/plans/202611/985-install-settings-merge-plan.md`)

## Recommended Next Step

```text
/bkit-ship #985
```
