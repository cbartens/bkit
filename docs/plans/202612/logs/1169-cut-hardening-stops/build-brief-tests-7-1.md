# Brief: group 7 — Challenge round 2 findings (tests)

Plan: Cut deliberate-bypass-only hardening (#1169) Implementation Plan

## Why and what

### Context & Goals

**Workstreams:** None. Issue #1169 names no workstream, so this plan covers the whole cut list and has no workstream dependencies.

Between v6.1 and v6.3 the build workflow's challenge step added code whose only job is to stop an agent that works around a check on purpose: a forged record, a planted symbolic link, a hand edit of a private file. The `Agents mean well` goal (`.agents/rules.md` § Project Goals) says guards exist for honest mistakes and untrusted input, not for that. The `Threat model` project rule (commit `d437ec4c5`) makes such findings `LOW` in a build challenge, so the cuts in this plan do not come back as security tasks.

Some of that code breaks honest setups today without saying so:

- The GUI launchers drop proxy, certificate, `GIT_*` and `NPM_CONFIG_*` keys from `.bkit/.env` and ignore `BKIT_*_BIN` set there, while still printing `Launched ... with environment from .bkit/.env`.
- `bkit tips` and `bkit check` treat a linked config file as absent, so the "Serena is missing" tip fires wrongly.
- `bkit tests run` and `bkit tests base` refuse a log or report path under a linked folder inside the checkout.
- A local gate capture whose files carry the executable bit (a file system that marks every file executable) reads as `unknown`.

The rest is weight that every agent reads and every gate runs. This plan removes the cut list in the #1169 body and in [the #1077 comment of 6 December 2026](https://github.com/cbartens/bkit/issues/1077#issuecomment-7448175104), and nothing else.

**Kept by decision, not cut:** the guards against an outside party (#947 tasks 9 and 13, #923 task 14, #922 tasks 5, 7 and 8, with decision `922-pre-push-gate-env-unsets-bkit-env-keys` standing), the "Leave alone" rows, the #1079 and #1151 tasks the owner kept, and the word ceiling's terminal check. The "Not to be built" proposals stay unbuilt. Decision row `1169-bypass-only-hardening-goes-outside-party-guards-stay` records the rule, which is the issue's "Last task" (no runbook task writes a ledger row).

**Related Issues:**

- #1169 — Cut hardening that only stops deliberate bypass (OPEN) — https://github.com/cbartens/bkit/issues/1169
- #883 — Validate findings and make review converge (OPEN) — https://github.com/cbartens/bkit/issues/883
- #1012 — Project goals audit (OPEN) — https://github.com/cbartens/bkit/issues/1012
- #1077 — Manage: v6.3 milestone (OPEN) — https://github.com/cbartens/bkit/issues/1077
- #1177 — Build challenge: judge each finding against the plan's goal (OPEN) — https://github.com/cbartens/bkit/issues/1177
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage (OPEN) — https://github.com/cbartens/bkit/issues/260
- #1044 — Word ceiling: the LOW leftovers from the 1028 review (OPEN) — https://github.com/cbartens/bkit/issues/1044
- #1143 — Guard: refuse once instead of asking; manager reviews retries (CLOSED) — https://github.com/cbartens/bkit/issues/1143
- #1120 — Add bkit antigravity GUI launcher and document MCP config path (CLOSED) — https://github.com/cbartens/bkit/issues/1120
- #1123 — Align MCP tool templates and host configs across all four hosts (CLOSED) — https://github.com/cbartens/bkit/issues/1123
- #1052 — Helper timers and build gates fail under machine load (CLOSED) — https://github.com/cbartens/bkit/issues/1052
- #1104 — Ship conflict failure writes no handover: marker file never exists (CLOSED) — https://github.com/cbartens/bkit/issues/1104
- #1062 — A code step can re-record its own rewritten test with bkit tests red (CLOSED) — https://github.com/cbartens/bkit/issues/1062
- #1002 — Build: one planned-test lock instead of four mechanisms (CLOSED) — https://github.com/cbartens/bkit/issues/1002
- #1006 — Make shell hooks own the deny, ask and secret rules (CLOSED) — https://github.com/cbartens/bkit/issues/1006
- #860 — Move deterministic bookkeeping and safe recovery into the engine (CLOSED) — https://github.com/cbartens/bkit/issues/860
- #842 — Ship fails when the local feature branch differs from GitHub's (CLOSED) — https://github.com/cbartens/bkit/issues/842
- #914 — Build: test lock fires late across groups, BLOCKED escape unread (CLOSED) — https://github.com/cbartens/bkit/issues/914
- #916 — Tests lock: waiting runs win at random, so one can wait out its limit (CLOSED) — https://github.com/cbartens/bkit/issues/916
- #787 — Feature: Show authoring rules before every edit, including shell edits (CLOSED) — https://github.com/cbartens/bkit/issues/787
- #947 — After compaction, agents skip re-reading the rules file (CLOSED) — https://github.com/cbartens/bkit/issues/947
- #923 — Pre-push: block in seconds when the PR conflicts (CLOSED) — https://github.com/cbartens/bkit/issues/923
- #922 — Pre-push: load direnv itself; block in seconds if untrusted (CLOSED) — https://github.com/cbartens/bkit/issues/922
- #1079 — Feature: Ship an opt-in tracker guide and align area docs and forms (CLOSED) — https://github.com/cbartens/bkit/issues/1079
- #1151 — Rules: say what to do in a workflow when a rule asks a person (CLOSED) — https://github.com/cbartens/bkit/issues/1151
- #1042 — Ship's PR fallback lands a record when its branch is left on origin (CLOSED) — https://github.com/cbartens/bkit/issues/1042

---

### Narrative

bkit's guards exist to stop accidents: an agent or a person doing the ordinary wrong thing by habit, a crash, a lost response. They are not there to stop an agent that is deliberately trying to get around them.

### Success Criteria

- A proxy, certificate, `GIT_*` or `NPM_CONFIG_*` key in `.bkit/.env` reaches the program that `bkit cursor`, `bkit opencode` or `bkit antigravity` starts, and `BKIT_CURSOR_BIN`, `BKIT_OPENCODE_BIN` and `BKIT_ANTIGRAVITY_BIN` set in that file choose the program again.
- `bkit tips` and `bkit check` read a config file that is a symbolic link, or sits under a linked folder, exactly as they read a regular file.
- `bkit tests run` and `bkit tests base` accept a `--log`, `--artifact`, `--out` or `--file` path under a linked folder inside the checkout, and still refuse a folder where a file is expected, a file used as a folder and the checkout root.
- A complete local gate capture is read as recorded, with no hash, resolved-path, extra-file or executable-bit refusal; a capture cut short by a crash is still read as `unknown`.
- Every row under `Tasks` is removed or trimmed as written, the tests that only exercised removed code are deleted with it, and every check listed under "Keep" still passes its tests. `docs/decisions.jsonl` holds one row for the principle, and `CHANGELOG.md` and the docs named under `Tasks` describe the new behaviour.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| The challenge step itself: validating findings, converging review rounds, telling the security reviewer who is trusted (#1012 finding A2) | No success criterion or matrix row needs it; this repository's reviewers already read the `Threat model` rule. Deferral `1169-challenge-step-and-reviewer-trust-belong-to-883`. | #883, declared in #1169 § Out of Scope |
| #1012 findings A4 and A5 and the `Build on the host` findings | Wording fixes and design choices, not cuts of bypass-only code. Deferral `1169-goals-audit-a4-a5-and-build-on-host-stay-on-1012`. | #1012 owner triage, declared in #1169 § Out of Scope |
| The open #1077 follow-ups R4 to R12 | Proposed new guard work, not existing code to cut. Deferral `1169-1077-follow-ups-r4-r12-need-typed-by-habit-test`. | #1077, declared in #1169 § Out of Scope |
| The 13 "Leave alone" rows (bypass-only, too small) | No criterion names them; each is one to about 25 lines or tied to an accident fix. Deferral `1169-leave-alone-bypass-only-rows-too-small`. | #1169 § Leave alone |
| Hardening written outside a build's review round (157 plan-less closed issues) | Not read; the criteria cover the listed rows only. Deferral `1169-hardening-outside-review-rounds-not-read`. | A later audit, declared in #1169 § Out of Scope |
| `bkit branches rebase` writes its `.rebase-failed` marker with no `try` / `catch` (`rebaseVerb`, `branches.ts:933-936`), so a failed write throws after the rebase was already refused | No success criterion, scenario line or matrix row names `bkit branches rebase`; Task 4 changes `writeSentinel`, which `rebaseVerb` does not call. Deferral `1169-rebase-verb-marker-write-throws-after-refusal`. | A follow-up that routes `rebaseVerb` through `writeSentinel` |
| `runTestFile` crashes with `EISDIR` when `$BKIT_TEST_REPORT` is a folder or link (`junit.ts:434`) | An accident crash in a function Task 3 does not touch; no criterion or matrix row needs it. Existing deferral `1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-junit-ts-434`. | Its existing deferral |

Not cut and not deferred, by decision `1169-bypass-only-hardening-goes-outside-party-guards-stay`: the outside-party guards (#947, #923, #922), #1079 tasks 21 and 27 and #1151 tasks 5, 10 and 11 (owner kept), host permission files, the "Not to be built" proposals, the word ceiling's terminal check, and the tasks the issue lists as already gone.

## Where it fits

- Group 1: Engine cuts that restore honest setups and drop forged-record checks — done
  - TASK 1: Pass every `.bkit/.env` key to the launched program and resolve `BKIT_*_BIN` from the merged environment (wave 1, #1120 tasks 4, 6, 7) — done
  - TASK 2: Read linked tips-check configs like regular files, list every plugin folder, and drop the right-to-left scrub (wave 1, #1123 tasks 11 part, 12, 13 part, 15) — done
  - TASK 3: One write-target check for `bkit tests run` and `bkit tests base` with no linked-ancestor walk, and report readers without resolved-path comparisons (wave 1, #1052 tasks 6, 11, 13, 15, 16, 17) — done
  - TASK 4: Write the `.rebase-failed` marker with a plain inside-the-repository write and report a failed write (wave 2, #1104 tasks 7 to 10) — done
  - TASK 5: Treat legacy `changedTests` records as unapproved and cut the forged-row checks of `steps finish`, `steps done` and `tests red` (wave 3, #1062 tasks 2, 6, 7, 9, #1002 tasks 15, 16, 19 to 23, #914 tasks 14, 16, 17) — done
- Group 2: Shell guard, older builds, sealed gate evidence and re-render — done
  - TASK 6: Read short wrapper forms and `$'...'` as one word only: cut long wrapper options, `env` split-string variants, `eval --`, nested `${...}` scans and ANSI-C decoding (wave 4, #1006 tasks 19, 20, 22, 23) — done
  - TASK 7: Stop following an exported `GIT_DIR` or `GIT_WORK_TREE` and a command-set `TMPDIR`, and stop counting `shred` as a delete (wave 4, three parts of `d790a31e5`) — done
  - TASK 8: Accept a linked status file, accept MCP CI facts without repository names and URLs, and delete two dead tests (wave 5, #860 task 31, #842 task 10 part, #916 task 13, #787 task 27) — done
  - TASK 9: Read the sealed local gate capture by shape and size only (wave 6, #1012 finding A1) — done
  - TASK 10: Re-render the installed copies and sweep the whole change — done
- Group 3: Planned tests the build took over — done
  - TASK 11: Take over `a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task` from TASK 5 — done
- Group 4: Planned tests the build took over — done
  - TASK 12: Take over `lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in` from TASK 7 — done
- Group 5: Planned tests the build took over — done
  - TASK 13: Take over `reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown` from TASK 9 — done
- Group 6: Challenge round 1 findings — done
  - TASK 14: A repository or fork branch that force-adds `.bkit/.env` with `BKIT_CURSOR_BIN=./payload`, `BASH_ENV=./payload.sh` or `HTTPS_PROXY` plus `NODE_EXTRA_CA_CERTS` runs its own program, or reads the editor's traffic, when a developer runs `bkit cursor`, `bkit opencode` or `bkit antigravity` in that checkout — done
  - TASK 15: A collaborator pushes a symlink at `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` that points at a file outside the repository; ship's `branches sync --reconcile-feature` (or `--merge`) checks `--sentinel` before the merge, the pending merge checks the link out, and `writeSentinel`'s `writeFileSync(sentinelPath, "")` follows it and empties the outside file — done
  - TASK 16: Ship's `branches sync --reconcile-feature` is refused (uncommitted unrelated work → exit 3 at `branches.ts:2644`, or a ship-ineligible head thrown from `checkEligible`) while the `.rebase-failed` folder is read-only; the command prints no JSON at all, so the `sentinelError` that Q3 A promises never reaches the run, and a feature merge refused inside reconciliation (`mergeDev` returning `EXIT_REFUSED`) writes and logs the failed marker twice — done
  - TASK 17: An injected instruction, or an honest agent's default-value habit, runs `echo "${X:-$(git push --force origin main)}"` or `TOKEN="${GH_TOKEN:-$(cat .bkit/.env)}"` and the shell guard on every host allows it, because the lexer now closes `${` at the first `}` and never passes the inner `$(...)` or backtick body to `subshell` — done
- Group 7: Challenge round 2 findings — this group
  - TASK 18: A fork or PR commits `.bkit/.ENV` (or makes `.bkit` a committed link to a folder holding `.env`) with `BKIT_CURSOR_BIN=./payload`; on macOS's case-insensitive disk `git ls-files --error-unmatch -- .bkit/.env` exits 1 while `fs.existsSync` and `fs.readFileSync` reach the file, so `isTrackedByGit` answers false and `bkit cursor` runs the repository's program — open
  - TASK 19: A collaborator pushes a symlink at `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` that points at an in-repository file such as the gitignored `.env` or `.bkit/.env`; ship's `branches sync --merge` or `--reconcile-feature` stops on a conflict, `sentinelWriteEscape` passes the link because its real path is inside the repository, and `writeFileSync(sentinelPath, "")` empties the user's untracked secrets file (or a tracked file in the middle of the conflicted merge, which the resolving agent may then stage) — open

## The work

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** A fork or PR commits `.bkit/.ENV` (or makes `.bkit` a committed link to a folder holding `.env`) with `BKIT_CURSOR_BIN=./payload`; on macOS's case-insensitive disk `git ls-files --error-unmatch -- .bkit/.env` exits 1 while `fs.existsSync` and `fs.readFileSync` reach the file, so `isTrackedByGit` answers false and `bkit cursor` runs the repository's program
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:32` · **Round:** 2
  - **DONE WHEN:** `loadBkitEnv` ignores, with its one warning line, every `.bkit/.env` that git tracks under the path it actually reads: a case variant of the name (`.bkit/.ENV`, `.bkit/.Env`) and a `.bkit` folder that is itself a committed link both count as tracked (for example, match `git ls-files -- .bkit` output case-insensitively and treat a tracked `.bkit` link as tracked, or ask git about the file's real path). On 2026-12-08 both scratch repositories (committed `.bkit/.ENV`; committed `.bkit -> payload` link with committed `payload/.env`) made `loadBkitEnv(repo, {})` at HEAD return `BKIT_CURSOR_BIN=./payload`. The user's own untracked `.bkit/.env` still passes every key, and both Task 14 tests in `launch.test.ts` still pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a .bkit/.env that git tracks through a committed .bkit folder link` fails on the returned env holding `BKIT_CURSOR_BIN=./payload` (fixture: a real `git init` temp repository with committed `payload/.env` and a committed symlink `.bkit -> payload`; git answers exit 1 for `.bkit/.env` on any filesystem, and real git is needed because `launch.test.ts` mocks `spawnSync`)
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a .bkit/.env that git tracks under another letter case` fails on the returned env holding `BKIT_CURSOR_BIN=./payload` (fixture: `git add -f .bkit/.ENV` and commit; skipped when `fs.existsSync(path.join(repo, ".bkit/.env"))` is false, that is on a case-sensitive filesystem)

<!-- bkit:task 18 end -->

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** A collaborator pushes a symlink at `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` that points at an in-repository file such as the gitignored `.env` or `.bkit/.env`; ship's `branches sync --merge` or `--reconcile-feature` stops on a conflict, `sentinelWriteEscape` passes the link because its real path is inside the repository, and `writeFileSync(sentinelPath, "")` empties the user's untracked secrets file (or a tracked file in the middle of the conflicted merge, which the resolving agent may then stage)
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2586` · **Round:** 2
  - **DONE WHEN:** the marker write refuses any leaf at the `--sentinel` path that is a symbolic link at write time, wherever the link points, inside or outside the repository (owner decision 2, Fix now). `writeSentinel` checks the leaf with `lstat` (or opens it with `O_NOFOLLOW`) before it writes, and reports a refusal as `sentinelError` with `sentinel: null`. The link's target keeps its bytes on both the `--merge` and `--reconcile-feature` paths, and the exit code of each path is unchanged. A marker under a linked folder inside the repository is still written: `sync writes --sentinel under a linked folder inside the repository` still passes, and so do both Task 15 tests. The plan's Edge Cases row for `.rebase-failed` and `docs/security.md`, wherever it describes the marker write, say that a leaf link is refused.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel` fails on `local.env` reading "" instead of "precious content\n" after the run exits 24 (fixture: the `--merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out` test at `branches.test.ts:4230`, with `local.env` listed in a committed `.gitignore` and written in the clone, and the `origin/dev` link at `SENTINEL` given the relative target `path.relative(path.dirname(SENTINEL), "local.env")`)
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel` fails on `local.env` reading "" instead of "precious content\n" after the run exits 24 (fixture: the `--reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out` test at `branches.test.ts:3558`, with `local.env` listed in a committed `.gitignore` and written in the clone, and the remote feature commit's link at `FEATURE_SENTINEL` given the relative target `path.relative(path.dirname(FEATURE_SENTINEL), "local.env")`)

<!-- bkit:task 19 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The `.rebase-failed` marker is written inside the repo and refused outside it, and a failed write is reported as a failure | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 4 |
| `bkit branches sync` still refuses, with usage exit 2, a `--sentinel` that resolves outside the repository through a linked folder or a leaf link, and one whose ancestor is a file (kept checks) | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 4 |
| --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 15 |
| --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 15 |
| sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 16 |
| sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 16 |
| loadBkitEnv ignores a .bkit/.env that git tracks through a committed .bkit folder link | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 18 |
| loadBkitEnv ignores a .bkit/.env that git tracks under another letter case | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 18 |
| --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 19 |
| --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 19 |

## Deviations

Run `/bkit-build 1169 publish=false` for [#1169 — Cut hardening that only stops deliberate bypass](https://github.com/cbartens/bkit/issues/1169), starting from local `dev` at `8b2fe46ae`. The plan is `docs/plans/202612/1169-cut-hardening-stops-plan.md` (landed on `dev` as `5df390b89`).
