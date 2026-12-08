# Brief: group 6 — Challenge round 1 findings (tests)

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
- Group 6: Challenge round 1 findings — this group
  - TASK 14: A repository or fork branch that force-adds `.bkit/.env` with `BKIT_CURSOR_BIN=./payload`, `BASH_ENV=./payload.sh` or `HTTPS_PROXY` plus `NODE_EXTRA_CA_CERTS` runs its own program, or reads the editor's traffic, when a developer runs `bkit cursor`, `bkit opencode` or `bkit antigravity` in that checkout — open
  - TASK 15: A collaborator pushes a symlink at `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` that points at a file outside the repository; ship's `branches sync --reconcile-feature` (or `--merge`) checks `--sentinel` before the merge, the pending merge checks the link out, and `writeSentinel`'s `writeFileSync(sentinelPath, "")` follows it and empties the outside file — open
  - TASK 16: Ship's `branches sync --reconcile-feature` is refused (uncommitted unrelated work → exit 3 at `branches.ts:2644`, or a ship-ineligible head thrown from `checkEligible`) while the `.rebase-failed` folder is read-only; the command prints no JSON at all, so the `sentinelError` that Q3 A promises never reaches the run, and a feature merge refused inside reconciliation (`mergeDev` returning `EXIT_REFUSED`) writes and logs the failed marker twice — open
  - TASK 17: An injected instruction, or an honest agent's default-value habit, runs `echo "${X:-$(git push --force origin main)}"` or `TOKEN="${GH_TOKEN:-$(cat .bkit/.env)}"` and the shell guard on every host allows it, because the lexer now closes `${` at the first `}` and never passes the inner `$(...)` or backtick body to `subshell` — open

## The work

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** A repository or fork branch that force-adds `.bkit/.env` with `BKIT_CURSOR_BIN=./payload`, `BASH_ENV=./payload.sh` or `HTTPS_PROXY` plus `NODE_EXTRA_CA_CERTS` runs its own program, or reads the editor's traffic, when a developer runs `bkit cursor`, `bkit opencode` or `bkit antigravity` in that checkout
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:35` · **Round:** 1
  - **DONE WHEN:** `loadBkitEnv` (called from `launchApp` at `launch.ts:122`, which now resolves `BKIT_*_BIN` from the merged env at `:124`) passes no key from a `.bkit/.env` that git tracks: it prints one line naming the file, and the launch falls back to the shell env and the default binary. The user's own untracked file still passes every key, and a non-empty shell value still wins, so decision `1169-launcher-passes-every-bkit-env-key-shell-wins` holds for the case it describes. That decision and the plan's Security checklist rest on ".bkit/.env is gitignored and the user's own file", but `.gitignore:105` does not stop `git add -f`, so the file a clone or a checked-out PR brings is not the user's own. The launcher reads the file directly, so the `direnv allow` trust step that `docs/security.md:150` relies on ("loaded through direnv") never runs. The deleted describe "launchApp and loadBkitEnv — .bkit/.env untrusted-repo hardening" covered exactly this outside party. `docs/security.md:152` names the tracked-file refusal.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.test.ts` `loadBkitEnv ignores a .bkit/.env that git tracks and says so` fails on the force-added file's `BKIT_CURSOR_BIN` and `BASH_ENV` being merged into the returned env
    - `.bkit/core/engine/commands/launch.test.ts` `launchApp does not spawn the BKIT_CURSOR_BIN that a git-tracked .bkit/.env names` fails on `spawn` receiving the path the tracked file plants

<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** A collaborator pushes a symlink at `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` that points at a file outside the repository; ship's `branches sync --reconcile-feature` (or `--merge`) checks `--sentinel` before the merge, the pending merge checks the link out, and `writeSentinel`'s `writeFileSync(sentinelPath, "")` follows it and empties the outside file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2559` · **Round:** 1
  - **DONE WHEN:** the marker write re-applies the kept "resolves outside the repository, a leaf link included" refusal at write time (for example `recordSentinel` re-runs `resolveSentinelPath`'s nearest-existing-ancestor real-path check on the post-merge tree and reports a refusal as `sentinelError` with `sentinel: null`), so a link or linked folder a merge or fetch brings in can never move the write outside the repository; in-repository linked folders and leaf links that resolve inside the repository are still written (plan lines 89 and 121); a file outside the repository keeps its bytes on both the `--reconcile-feature` and the `--merge` paths, and the exit code of each path is unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out` fails on the outside victim file reading "" instead of "precious content\n" after the run exits 24 (fixture: `published()`, a conflicting `src.txt` edit on both sides, and the remote feature commit adding `FEATURE_SENTINEL` as a symlink to a file in a `tmp()` folder)
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out` fails on the outside victim file reading "" instead of its original bytes after the pending merge of `origin/dev`, which carries the symlink at the `--sentinel` path

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** Ship's `branches sync --reconcile-feature` is refused (uncommitted unrelated work → exit 3 at `branches.ts:2644`, or a ship-ineligible head thrown from `checkEligible`) while the `.rebase-failed` folder is read-only; the command prints no JSON at all, so the `sentinelError` that Q3 A promises never reaches the run, and a feature merge refused inside reconciliation (`mergeDev` returning `EXIT_REFUSED`) writes and logs the failed marker twice
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2854` · **Round:** 1
  - **DONE WHEN:** every `--reconcile-feature` and `--merge` outcome that tries the marker and fails to write it emits `sentinelError` (with `sentinel: null`) in its JSON output and logs exactly one "could not write the --sentinel file" line, as plan line 705 requires of each `writeSentinel` caller: the `EXIT_REFUSED` return in `syncVerb` emits the result of its `recordSentinel` call, the `checkEligible` catch at `branches.ts:2629` emits it before rethrowing, and `syncVerb` skips its second `recordSentinel` when the `merge` closure inside `reconcileFeature` already recorded and emitted one; every exit code is unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation` fails on the exit-3 run printing no JSON, so `json?.sentinelError` is undefined (fixture: a modified tracked file, no `--file`, `--sentinel` under a `chmod 0o555` folder, skipped when run as root like `whenNonRoot`)
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work` fails on the ship-ineligible refusal (exit 3, thrown from `checkEligible`) printing no JSON, so `json?.sentinelError` is undefined (fixture: a local `dev` commit not on `origin/dev` merged into the feature, `--sentinel` under a `chmod 0o555` folder, skipped as root)

<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** An injected instruction, or an honest agent's default-value habit, runs `echo "${X:-$(git push --force origin main)}"` or `TOKEN="${GH_TOKEN:-$(cat .bkit/.env)}"` and the shell guard on every host allows it, because the lexer now closes `${` at the first `}` and never passes the inner `$(...)` or backtick body to `subshell`
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/shell-lex.js:175` · **Round:** 1
  - **DONE WHEN:** the `${VAR:-$(cmd)}` / `${VAR:=$(cmd)}` default idiom is a habit form the guard reads. The lexer in `.bkit/core/hooks/shell-lex.js` counts brace depth inside `${...}` and passes each `$(...)` and backtick body it holds to `subshell`. Loading `shell-lex.js`, `guardrails-cmd.js`, `guardrails-deny.js` and `guardrails-tiers.js` the way `guardrails-tiers.test.ts` `loadParts` does, `classifyShell` gives `deny/force-push` for `echo "${X:-$(git push --force origin main)}"`, and `refuse-once/secret-read` for `TOKEN="${GH_TOKEN:-$(cat .bkit/.env)}"`, `: "${OUT:=$(cat .env)}"` and ``BASE="${BASE:-`cat .env`}"``, as at base `def5dc777`. No ANSI-C or `$"..."` decoding comes back: Task 6's `rg -n 'envSplitValue|envSplitScript|ANSI_C_SIMPLE|decodeAnsiC|scanParamExpansion' .bkit/core/hooks .bkit/core/engine` still prints nothing. Both `TEST FIRST` tests pass, and `guardrails-parity.integration.test.ts`, `guardrails-tiers.test.ts`, `readguard-parity.integration.test.ts` and `guardrails-cursor.integration.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secret tier › a command substitution inside a ${VAR:-...} default is still a secret read` fails on `classifyShell('TOKEN="${GH_TOKEN:-$(cat .bkit/.env)}"', "claude", ctx)` returning no verdict
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `a force push inside a ${X:-$(...)} default is refused on every host` fails on every rendered host hook allowing `echo "${X:-$(git push --force origin main)}"`

<!-- bkit:task 17 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `loadBkitEnv` passes `HTTPS_PROXY`, `NODE_EXTRA_CA_CERTS`, `GIT_AUTHOR_NAME` and `NPM_CONFIG_REGISTRY` from `.bkit/.env` | Unit | `.bkit/core/engine/commands/launch.test.ts` | 1 |
| `launchApp` starts the program named by `BKIT_CURSOR_BIN` in `.bkit/.env`; a shell value still wins | Unit | `.bkit/core/engine/commands/launch.test.ts` | 1 |
| The `.rebase-failed` marker is written inside the repo and refused outside it, and a failed write is reported as a failure | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 4 |
| The shell guard still refuses the kept cases (`$'...'` before a force push, `bash -c "... $VAR"`, `pnpm --filter ... publish`) on every host | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| The shell lexer reads `$'...'` as one quoted word and does not decode its escapes | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 6 |
| `launchApp` reports "binary not found" naming the missing path that `BKIT_CURSOR_BIN` in `.bkit/.env` sets | Unit | `.bkit/core/engine/commands/launch.test.ts` | 1 |
| `loadBkitEnv` applies the `.bkit/.env` value of a key the shell sets to an empty string | Unit | `.bkit/core/engine/commands/launch.test.ts` | 1 |
| `bkit branches sync` still refuses, with usage exit 2, a `--sentinel` that resolves outside the repository through a linked folder or a leaf link, and one whose ancestor is a file (kept checks) | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 4 |
| The `$$` special parameter before a quote still does not open an ANSI-C quote that hides later commands, on every host (the case commit `330aa7a3e` fixed, kept) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| loadBkitEnv ignores a .bkit/.env that git tracks and says so | Unit | `.bkit/core/engine/commands/launch.test.ts` | 14 |
| launchApp does not spawn the BKIT_CURSOR_BIN that a git-tracked .bkit/.env names | Unit | `.bkit/core/engine/commands/launch.test.ts` | 14 |
| --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 15 |
| --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 15 |
| sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 16 |
| sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 16 |
| secret tier › a command substitution inside a ${VAR:-...} default is still a secret read | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 17 |
| a force push inside a ${X:-$(...)} default is refused on every host | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 17 |

## Deviations

Run `/bkit-build 1169 publish=false` for [#1169 — Cut hardening that only stops deliberate bypass](https://github.com/cbartens/bkit/issues/1169), starting from local `dev` at `8b2fe46ae`. The plan is `docs/plans/202612/1169-cut-hardening-stops-plan.md` (landed on `dev` as `5df390b89`).
