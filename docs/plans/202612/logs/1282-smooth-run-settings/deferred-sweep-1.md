Verdict: PASS
Failures: 0
Lazy: 1

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

All 20 tasks are `Delivered`. Each line was checked in the code at `759bce2c1`. This sweep ran no test, build, install or Codex command, so every result quoted from a log names that log. All 41 tests that the plan names exist in the files it names. Paths are relative to `.bkit/core/engine/` unless they start with another top folder.

<!-- prettier-ignore -->
| Task | Status | Evidence |
| --- | --- | --- |
| 1 — merge, strip and write helper | Delivered | `install/codex-config.ts:46-62`, `280`, `298`, `380`; tests `install/codex-config.test.ts:146`, `199`, `228`, `265`, `297` |
| 2 — wiring into install, upgrade, check and uninstall | Delivered | `install/modules/codex.ts:272`, `commands/install/upgrade.ts:1090`, `commands/install/uninstall.ts:437-494`, `install/modules/index.ts:265`, `checks/after/index.ts:421`, `checks/after/host-permissions.ts:304-369`; tests `install/modules/index.integration.test.ts:2613`, `commands/install/upgrade.integration.test.ts:902`, `checks/after/host-permissions.test.ts:501`, `538` |
| 3 — Claude and Antigravity advisories, Codex tracker tip | Delivered | `checks/after/host-permissions.ts:315-322` (six grants, "Q109 A"), `374-410`; `checks/tips/detect.ts:708-719`; tests `checks/after/host-permissions.test.ts:570`, `593`, `616`, `checks/tips/detect.test.ts:713`, `checks/tips/catalogue.test.ts:970`. The owner accepted the one unproven test ("Q119 A", `build-decision-1-8.md`) |
| 4 — Cursor tracker pre-approval, five-host parity | Delivered | `install/cloud-env.ts:838-840`; tests `install/cloud-env.test.ts:1947`, `install/modules/index.integration.test.ts:2665`, `2679`, `2756`. The user-level guard was seen red once (`build-plan-tasks-1-log.md`) |
| 5 — docs, ledgers, `dist/`, mirrors, hand checks | Delivered | `.bkit/core/.bkit/providers.md:62-95`, `613`, `727-743`, `1136`; the decision and deferral rows that the task names are written. Real Codex 0.179.0 loaded the project file and allowed all three named write targets (`build-plan-verify-holistic-1-5.md`). The packed package check ran (`build-summary.md:318`) |
| 6 — `toSorted()` in the tracker test | Delivered | `install/cloud-env.test.ts:1968`, `1969`, `1974` use `[...x].sort()`; `pnpm typecheck` exit 0 (`build-plan-tasks-2-log.md`) |
| 7 — landing review findings in merge, strip and write | Delivered | `install/codex-config.ts:255-258`, `274-281`, `299-302`, `366-392`; tests `install/codex-config.test.ts:320`, `384`, `395`, `427`, `install/modules/index.integration.test.ts:2823`. Both trial edits failed a named test (`build-plan-tasks-3-log.md`) |
| 8 — bare uninstall without the Codex module | Delivered | `commands/install/uninstall.ts:469-479`; test `commands/install/uninstall.test.ts:120` |
| 9 — advisory for both sandbox settings | Delivered | `checks/after/host-permissions.ts:248-284`; test `checks/after/host-permissions.test.ts:663` |
| 10 — server-wide approval mode | Delivered | `install/codex-config.ts:141-144`; test `install/codex-config.test.ts:483` |
| 11 — no dangling selector after the strip | Delivered | `install/codex-config.ts:312-321`; tests `install/codex-config.test.ts:525`, `536` |
| 12 and 13 — one rule for covered entries | Delivered | `install/codex-config.ts:131-163`; tests `install/codex-config.test.ts:561`, `601`, `641`, `673`. The limit of fewer than 366 lines held at Task 13 (362); later approved tasks brought the file to 408 |
| 14 — a project's own Codex agents | Delivered | `install/hosts.ts:27-33`; tests `commands/install/uninstall.test.ts:157`, `184`, `commands/install/upgrade.integration.test.ts:935` |
| 15 — corrected sandbox advice in `bkit check` and `providers.md` | Delivered | `checks/after/host-permissions.ts:248-284`, `344-349`; tests `checks/after/host-permissions.test.ts:710`, `758` |
| 16 — no profile beside the older sandbox settings | Delivered | `install/codex-config.ts:136-140`; test `install/codex-config.test.ts:872` |
| 17 — fixture of the tracker tip test | Delivered | `checks/tips/catalogue.test.ts:970-974` |
| 18 — uninstall removes the whole profile | Delivered | `install/codex-config.ts:298-363`; tests `install/codex-config.test.ts:702`, `771`, `817`; failure row `codex-config-uninstall-leaves-permissions-without-selector` is CLOSED |
| 19 — inline `permissions` table | Delivered | `install/codex-config.ts:249-251`; test `install/codex-config.test.ts:929`; `.bkit/core/.bkit/providers.md` § Codex sandbox profile for worktrees |
| 20 — a project's own `":workspace"` selection | Delivered | `install/codex-config.ts:48`; test `install/codex-config.test.ts:960`; same `providers.md` section |

**Owner's answers:** the code or the ledgers hold what "Q32 A", "Q65 A", "Q66 B", "Q69 A", "Q71 B", "Q98 B", "Q103 A", "Q109 A", "Q119 A" and "Q134 A" ask for. Some `LOW` limits that were known before "Q109 A" still have no ledger row (see `Exempt Deferrals` and `Lazy Deferrals`).

**Last complete gate run:** `run-tests-2.md` passed on `03dc2088f`. After it, `dev` was merged once more. That merge changed none of the 32 engine, test and `dist/` files of this feature. It changed 6 lines of `.bkit/core/.bkit/providers.md`, which came from `dev`.

## Blocking Deferrals

None

## Test Coverage Review

The scan (`branches scan-diff --disabled-tests --base=dev`) returned a complete result: 23 removed assertions and no added skip marker. All 23 are in `.bkit/core/engine/checks/after/host-permissions.test.ts`, and all are `Retired`. Line numbers of hits are those of the base file.

<!-- prettier-ignore -->
| Base line | Hits | Removed assertion | Disposition |
| --- | --- | --- | --- |
| 315 | 4 | An advisory for the home `approval_policy` exists, names the file and gives a fix | Retired (A) |
| 378 | 5 | The home-file advice lists the `bkit` profile lines (`default_permissions`, `extends`, `.git`, `.git/hooks`, `network.enabled`) | Retired (B) |
| 408 | 1 | The advice for both settings contains `[permissions.bkit]` | Retired (B) |
| 447, 448 | 2 | The advice contains `".git" = "write"` and `.git/config` | Retired (B) |
| 457, 458 | 3 | The advice contains `network.enabled = true`, the workstation-wide warning and `--profile` | Retired (B) |
| 470 | 1 | The advice names `~/.codex/bkit.config.toml` or `-c default_permissions=bkit` | Retired (B) |
| 484 | 3 | The advice states the limits of the guard on `.git/config` | Retired (B) |
| 497, 498 | 4 | The advice contains `network.enabled = true`, `~/.codex/bkit.config.toml` and `codex --profile bkit`, in that order | Retired (B) |

- **Approval of (A):** the owner approved removing the `approval-policy` advisory on 2026-12-20 ("ok"), recorded in the plan under `Sensitive-file changes`.
- **Approval of (B):** the owner approved the shorter `sandbox-mode` and `sandbox-override` actions on 2026-12-20 ("ok"). "Q32 A" of 2026-12-30 covers the seven rewritten tests (decision row `1282-smooth-run-settings-plan-approved`).
- **No current requirement is left uncovered:**
  - `.bkit/core/engine/checks/after/host-permissions.ts:339-369` no longer holds any of the removed advice, so the old assertions have no subject.
  - `never recommends approval_policy never or on-failure or home network and Git exceptions` (`host-permissions.test.ts:538`) asserts the opposite: no finding for the two approval policies it seeds, and no `network.enabled`, `".git"` or `.git/hooks` setting in any action.
  - The sandbox advice that remains is asserted at `host-permissions.test.ts:501`, `538` and `710`.
  - The profile lines themselves are asserted where bkit now writes them, in `.bkit/core/engine/install/codex-config.test.ts:146` and `297`.
  - The warnings about workstation-wide scope and `.git/config` are kept in `.bkit/core/.bkit/providers.md` § Codex sandbox profile for worktrees.
- **Runner:** both test files are enabled Vitest unit files, which `pnpm bkit:gate:changed` ran in `run-tests-2.md`.
- **Outside the scan:** `lists missing Antigravity Deny grants only when the project installs Antigravity` (`host-permissions.test.ts:616`) expects two entries fewer than its first version. "Q109 A" ordered that, and "Q119 A" accepts the test.

## Exempt Deferrals

The four tests of `.bkit/jsonl.md` § Deferral Reason were applied by hand, because this sweep was told not to run `bkit ledgers triage`. No row below is `unjustified`: for the first group the tests do not apply, and for the others at least one test fails.

**From the build challenge, `low-severity`, OPEN.** The tests do not apply to these. Every key starts with `1282-smooth-run-settings-challenge-low-bkit-core-engine-`:

- `install-codex-config-ts-216-d750213c`
- `install-codex-config-ts-286-a5582a14`
- `install-codex-config-ts-150-7d16d08c`
- `checks-after-host-permissions-ts-362-981635b9`
- `checks-after-host-permissions-ts-270-db21ed05`
- `checks-after-host-permissions-ts-281-e3e09259`
- `checks-after-host-permissions-ts-281-205007db`: the same finding as the row above with a different "Done when". The open failure row `older-codex-sandbox-advisory-promises-profile-without-codex-module` covers it too. Close one of the two deferrals with the other.
- `commands-install-uninstall-ts-489-0b1fce14`
- `commands-install-uninstall-ts-471-fb8721ab`
- `commands-install-uninstall-ts-490-9791337c`

**`needs-decision`, OPEN.** Each row states a decision that nobody has made, so test 3 fails:

- `1282-antigravity-deny-list-beyond-eight-commands`
- `1282-linked-codex-folder-other-files-written-through`
- `1282-codex-config-merge-strip-low-limits`
- `1282-codex-config-merge-strip-can-loosen-consumer-lines`: its selector example is out of date since Task 18. The rest stands.
- `1282-host-detection-counts-a-projects-own-agent-folders`
- `1282-home-workspace-write-advisory-ignores-the-project-profile`

**From the manager's landing review, `low-severity`, OPEN:**

- `1282-codex-config-merge-low-review-findings`. Its point 4 is still true: `.bkit/core/engine/commands/workflow/worktrees.ts:619-631` tells people to put the `bkit` profile into the home config, while `providers.md` advises against selecting it there. The advised config is valid, so this does not block.
- `1282-codex-landing-review-low-detection-limits`
- `.bkit/jsonl.md` keeps `low-severity` for findings that `bkit challenge merge` writes, and these two came from a review. `needs-decision` would have fitted, because the owner limited further changes to the merge ("Q66 B", "Q109 A"). They stay exempt, because tests 3 and 4 fail. No row change is proposed.

**Closed:** `1282-smooth-run-settings-challenge-out-of-goal-bkit-core-engine-install-codex-config-ts-54-b0b9e29e`, `out-of-goal`, closed by "Q109 A".

**Declared in the plan before the work, `scope-declared`:**

- The ten items of the plan's `Out of Scope` table, each with the place it belongs to.
- No row for `codex-config.test.ts` in `docs/testing.md` (plan line 231).

**Named in the build summary or the hand-over comment, but without a ledger row.** The reason `needs-decision` holds, because the owner limited further changes to these files. Only the row is missing, and `.agents/rules.md` § Workflows & Process (`Deferred work`) asks for one. Proposed row, not appended:

- **key:** `1282-codex-config-low-limits-without-a-row`
- **reason:** `needs-decision`; **status:** `OPEN`; **severity:** `LOW`
- **references:** `1282-smooth-run-settings`, `.bkit/core/engine/install/codex-config.ts`, `.bkit/core/engine/install/hosts.ts`, `.bkit/core/engine/checks/after/host-permissions.ts`
- **summary:** Three LOW limits of the Codex config work are named only in the build summary or the hand-over comment
- **description:** 1) `bkit uninstall --codex` leaves a `bkit` profile that is written as an inline table at the root (`permissions = { bkit = … }`), and a comment after the last line of the profile. 2) The advisory for a home file that sets both `sandbox_mode` and `default_permissions` misses quoted keys (`"sandbox_mode" = …`), because `codexValue` (`host-permissions.ts:304-307`) matches bare keys only. 3) An unreadable `.codex/agents` folder makes `detectInstalledHostModules` throw `EACCES` (`hosts.ts:29-30`). Only the closed failure row `detect-installed-host-modules-throws-on-codex-agents-file` says so. Decision: accept the three as they are, or approve one more change to these files.

## Lazy Deferrals

**1. Three texts still describe the Codex config and host detection as they were before this branch.** The hand-over comment lists two of them under "Texts still to fix" (`build-input-1.md:3110`). No ledger row holds any of the three.

- `.bkit/core/.bkit/install.md:532`, § Format semantics during uninstall: a `byte-equal-text` file is "deleted only if current hash matches", and consumer changes keep the file. `.codex/config.toml` has that format, but uninstall strips it entry by entry whatever its hash says (`.bkit/core/engine/commands/install/uninstall.ts:468-494`).
- `.bkit/core/.bkit/install.md:314`: a host is detected by "its `agents/` dir". Since Task 14, Codex counts only with a `bkit-*.toml` agent or an empty folder (`.bkit/core/engine/install/hosts.ts:27-33`).
- `.bkit/core/engine/install/write.ts:1501-1505`: the comment on `unhashed` names only files that a brand migration rewrote. `.bkit/core/engine/install/modules/codex.ts` sets it for the Codex config too.

**Tests:**

- Test 1 holds: the files are named and the edit is bounded.
- Test 3 holds: nothing blocks the edit.
- Test 2 does not hold to the letter, because this branch touched neither file.
- Test 4 does not apply, because there is no row.
- The item is listed as lazy because none of the allowed reasons fits it, and `.agents/rules.md` § Documentation asks for the affected docs in the same change. It does not block: no task names these files, and no text tells anyone to run something that fails.

**Remediation:** one sentence in each of the two places of `install.md`, one in the comment of `write.ts`, then the usual build, mirror refresh and prose checks. With that done before the landing, no row is needed.

**Row to append otherwise, not appended:**

- **key:** `1282-codex-config-texts-left-behind`
- **reason:** `unjustified`; **status:** `TRIAGED`; **severity:** `LOW`
- **references:** `1282-smooth-run-settings`, `.bkit/core/.bkit/install.md`, `.bkit/core/engine/install/write.ts`
- **summary:** `install.md` and a comment in `write.ts` still describe the Codex config and host detection as they were before #1282
- **description:** The uninstall table (`install.md:532`) does not say that `.codex/config.toml` is stripped entry by entry. `install.md:314` says that any `agents/` folder marks a host, which is no longer true for Codex. The comment on `WriteEntry.unhashed` (`write.ts:1501-1505`) names brand migrations as the only use. No allowed reason fits.
- **remediation:** Correct the three texts, rebuild, refresh the mirrors and run the prose checks.

## Handover Notes

None
