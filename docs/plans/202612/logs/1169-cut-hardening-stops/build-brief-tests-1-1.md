# Brief: group 1 — Engine cuts that restore honest setups and drop forged-record checks (tests)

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

- Group 1: Engine cuts that restore honest setups and drop forged-record checks — this group
  - TASK 1: Pass every `.bkit/.env` key to the launched program and resolve `BKIT_*_BIN` from the merged environment (wave 1, #1120 tasks 4, 6, 7) — open
  - TASK 2: Read linked tips-check configs like regular files, list every plugin folder, and drop the right-to-left scrub (wave 1, #1123 tasks 11 part, 12, 13 part, 15) — open
  - TASK 3: One write-target check for `bkit tests run` and `bkit tests base` with no linked-ancestor walk, and report readers without resolved-path comparisons (wave 1, #1052 tasks 6, 11, 13, 15, 16, 17) — open
  - TASK 4: Write the `.rebase-failed` marker with a plain inside-the-repository write and report a failed write (wave 2, #1104 tasks 7 to 10) — open
  - TASK 5: Treat legacy `changedTests` records as unapproved and cut the forged-row checks of `steps finish`, `steps done` and `tests red` (wave 3, #1062 tasks 2, 6, 7, 9, #1002 tasks 15, 16, 19 to 23, #914 tasks 14, 16, 17) — open
- Group 2: Shell guard, older builds, sealed gate evidence and re-render — next
  - TASK 6: Read short wrapper forms and `$'...'` as one word only: cut long wrapper options, `env` split-string variants, `eval --`, nested `${...}` scans and ANSI-C decoding (wave 4, #1006 tasks 19, 20, 22, 23) — open
  - TASK 7: Stop following an exported `GIT_DIR` or `GIT_WORK_TREE` and a command-set `TMPDIR`, and stop counting `shred` as a delete (wave 4, three parts of `d790a31e5`) — open
  - TASK 8: Accept a linked status file, accept MCP CI facts without repository names and URLs, and delete two dead tests (wave 5, #860 task 31, #842 task 10 part, #916 task 13, #787 task 27) — open
  - TASK 9: Read the sealed local gate capture by shape and size only (wave 6, #1012 finding A1) — open
  - TASK 10: Re-render the installed copies and sweep the whole change — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Pass every `.bkit/.env` key to the launched program and resolve `BKIT_*_BIN` from the merged environment (wave 1, #1120 tasks 4, 6, 7)
  - **READ:** `docs/architecture.md`: engine command placement
  - **READ:** `docs/testing.md`: § Tiers this project has (Unit)
  - **READ:** `docs/security.md`: line 152, the launcher paragraph
  - **READ:** `.bkit/core/engine/cli.test.ts`: the test near line 581 that stubs `BKIT_ANTIGRAVITY_BIN` in the shell and expects "antigravity binary not found" (stays valid: the shell wins)
  - **DELETE:** `BLOCKED_DOTENV_KEYS` in `.bkit/core/engine/commands/launch.ts`: the blocked key list of the filter
  - **DELETE:** `BLOCKED_DOTENV_PREFIXES` in `.bkit/core/engine/commands/launch.ts`: the blocked prefix list of the filter
  - **DELETE:** `isBlockedDotenvKey` in `.bkit/core/engine/commands/launch.ts`: the filter function
  - **UPDATE:** `loadBkitEnv` in `.bkit/core/engine/commands/launch.ts`: merge every key, a non-empty shell value wins; doc comment names no filter
  - **UPDATE:** `launchApp` in `.bkit/core/engine/commands/launch.ts`: load the merged environment, then call `resolveBinaryPath(app, env)` with it
  - **UPDATE:** `.bkit/core/engine/commands/launch.test.ts`: delete the describe "launchApp and loadBkitEnv — .bkit/.env untrusted-repo hardening" (line 571, five tests); add the three tests below and the empty-shell-value test named in `DONE WHEN`; keep "process.env (baseEnv) wins over file value for same key"
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: line 105, binary override read from the merged environment, no filter
  - **UPDATE:** `docs/security.md`: line 152, the launchers pass every `.bkit/.env` key with the shell winning
  - **UPDATE:** `CHANGELOG.md`: rewrite `[Unreleased]` line 15 (launchers) and remove the line 55 upgrade note
  - **DONE WHEN:** `rg -n 'BLOCKED_DOTENV|isBlockedDotenvKey' .bkit/core CHANGELOG.md docs/security.md` prints nothing; `launchApp` passes the merged environment to `resolveBinaryPath`; `launch.test.ts` (the three tests below, "process.env (baseEnv) wins over file value for same key" and a `loadBkitEnv applies the .bkit/.env value of a key the shell sets to an empty string` test included) and `cli.test.ts` pass; `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.test.ts` `loadBkitEnv passes proxy, certificate, GIT_* and NPM_CONFIG_* keys from .bkit/.env` fails on "HTTPS_PROXY", `NODE_EXTRA_CA_CERTS`, `GIT_AUTHOR_NAME` and `NPM_CONFIG_REGISTRY` being dropped from the merged environment
    - `.bkit/core/engine/commands/launch.test.ts` `launchApp starts the program BKIT_CURSOR_BIN names in .bkit/.env, and a shell value still wins` fails on the launcher ignoring the file's value and reporting "binary not found" at the default path
    - `.bkit/core/engine/commands/launch.test.ts` `launchApp reports binary not found naming the missing path BKIT_CURSOR_BIN sets in .bkit/.env` fails on the message naming the default program path instead of the "/missing/Cursor" path the file sets

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Read linked tips-check configs like regular files, list every plugin folder, and drop the right-to-left scrub (wave 1, #1123 tasks 11 part, 12, 13 part, 15)
  - **READ:** `docs/architecture.md`: checks placement
  - **READ:** `docs/testing.md`: § Tiers this project has (Unit)
  - **READ:** `docs/security.md`: untrusted repository text in tips
  - **READ:** `readJsonObjectAt` in `.bkit/core/engine/checks/tips/detect.ts`: the model for a following read
  - **DELETE:** `resolveRepoRegularFile` in `.bkit/core/engine/checks/tips/detect.ts`: the in-repository link walk
  - **DELETE:** `isSafePluginDirName` in `.bkit/core/engine/checks/tips/detect.ts`: the plugin-name allowlist
  - **UPDATE:** `readJsonObject` in `.bkit/core/engine/checks/tips/detect.ts`: read with a following `stat` and tolerate a missing or unreadable file
  - **UPDATE:** `readText` in `.bkit/core/engine/checks/tips/detect.ts`: read with a following `stat` and tolerate a missing or unreadable file
  - **UPDATE:** `hasLocalKind` in `.bkit/core/engine/checks/tips/detect.ts`: follow links; keep the kind test and the crash guards
  - **UPDATE:** `antigravityPluginMcpServers` in `.bkit/core/engine/checks/tips/detect.ts`: follow links and drop the `isSafePluginDirName` call; keep the crash guards
  - **UPDATE:** `isUnsafeTipCodePoint` in `.bkit/core/engine/checks/tips/catalogue.ts`: keep `< 0x20`, `0x7f-0x9f` and the line and paragraph separators (`code === 0x2028 || code === 0x2029`), drop the right-to-left code points
  - **UPDATE:** `.bkit/core/engine/checks/tips/detect.test.ts`: drop the symlink case of "skips Antigravity workspace plugins missing plugin.json, setting disabled: true or traversing a symlink"; delete "listMcpServers and codexUnapprovedMcpServers skip symlinked repo-local MCP config files pointing outside cwd"; keep "fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml" and the root-user guard (lines 31-34); add the two tests below and the dangling-link test named in `DONE WHEN`
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.test.ts`: delete "codex-mcp-approval resolve strips Unicode bidi override and isolate characters from quoted Codex server names"; keep "mcp-scope resolve sanitizes crafted Antigravity plugin directory names containing newlines, quotes and ANSI escapes"
  - **UPDATE:** `CHANGELOG.md`: one line for linked configs and plugin folder names
  - **DONE WHEN:** `rg -n 'resolveRepoRegularFile|isSafePluginDirName|0x202e|0x2066' .bkit/core/engine/checks` prints nothing; `detect.test.ts` (a `treats a linked config file whose target is missing as absent without crashing` test included, which holds before and after the cut) and `catalogue.test.ts` pass, the kept sanitising and crash-guard tests included; `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `reads a symlinked .mcp.json and a config under a symlinked folder` fails on the linked `.mcp.json` counting as absent, so its "serena" server is missing from the listed servers
    - `.bkit/core/engine/checks/tips/detect.test.ts` `lists a plugin folder whose name has a space or a leading dot` fails on the name allowlist skipping the folder

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** One write-target check for `bkit tests run` and `bkit tests base` with no linked-ancestor walk, and report readers without resolved-path comparisons (wave 1, #1052 tasks 6, 11, 13, 15, 16, 17)
  - **READ:** `docs/architecture.md`: engine command placement
  - **READ:** `docs/testing.md`: § Tiers this project has (Unit, Integration)
  - **READ:** `docs/security.md`: § shell guard, "Accidents, not deliberate bypass"
  - **READ:** `resolveSegments` in `.bkit/core/engine/commands/workflow/junit.ts`: a kept linked-checkout helper (#1052 task 9)
  - **READ:** `resolvePreservingLeaf` in `.bkit/core/engine/commands/workflow/junit.ts`: a kept linked-checkout helper (#1052 task 10)
  - **READ:** `checkoutRelPath` in `.bkit/core/engine/commands/workflow/junit.ts`: a kept linked-checkout helper (#1052 task 12)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.ts`: export `publishTargetProblem` moved from `tests.ts`, without the in-checkout walk; its checkout-root test compares `resolvePreservingLeaf(target)` with `resolveSegments(top, false)`
  - **UPDATE:** `reportFailures` in `.bkit/core/engine/commands/workflow/junit.ts`: drop the `realpathSync` comparisons, keep the `lstat` skips
  - **UPDATE:** `listContainedXmlFiles` in `.bkit/core/engine/commands/workflow/junit.ts`: drop the `realpathSync` comparisons, keep the `lstat` skips
  - **DELETE:** `checkoutRelativeForContainment` in `.bkit/core/engine/commands/workflow/tests.ts`: replaced by the checkout-root test of the `junit.ts` export
  - **DELETE:** `publishTargetProblem` in `.bkit/core/engine/commands/workflow/tests.ts`: replaced by the `junit.ts` export
  - **UPDATE:** `assertPublishTargetSafe` in `.bkit/core/engine/commands/workflow/tests.ts`: call the `junit.ts` export; keep "does not exist (a test-run row never starts a log)"
  - **UPDATE:** `assertStatusTargetSafe` in `.bkit/core/engine/commands/workflow/tests.ts`: call the `junit.ts` export
  - **DELETE:** `checkoutRelativeForOutContainment` in `.bkit/core/engine/commands/workflow/tests-base.ts`: a near-copy
  - **DELETE:** `assertSafeWriteTarget` in `.bkit/core/engine/commands/workflow/tests-base.ts`: a near-copy
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.ts`: the five former `assertSafeWriteTarget` callers throw `CommandError(EXIT.USAGE, problem)` from the shared check
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: remove the linked-ancestor refusal cases from "refuses to overwrite symlink targets at log or artifact paths during tests run", "refuses to overwrite a symlink target at --out", "refuses to append to symlinked status file targets during tests run" and "refuses to overwrite symlink targets under the base rerun log directory"; keep their leaf, folder and root cases and "verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias"
  - **UPDATE:** `CHANGELOG.md`: one line for paths under linked folders
  - **DONE WHEN:** `rg -n 'refusing to traverse symlinked|checkoutRelativeFor|assertSafeWriteTarget' .bkit/core/engine` prints nothing; `publishTargetProblem` exists once, exported from `junit.ts`; `reportFailures` and `listContainedXmlFiles` call no `realpathSync`; `junit.test.ts` ("inventoryJunitReports and readFailureReports skip symlinked xml files and symlinked subdirectories", "reportFailures skips live and dangling symlinked xml files while preserving recursive order", "checkoutRelPath resolves symlinked directories before checking checkout containment"), `tests.test.ts`, `tests-base.test.ts` and `tests-base.integration.test.ts` pass; `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals` fails on the run being refused with "refusing to traverse symlinked directory inside checkout"
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `tests base accepts --out under a linked folder and keeps its accident refusals` fails on the path being refused with "refusing to traverse symlinked"

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Write the `.rebase-failed` marker with a plain inside-the-repository write and report a failed write (wave 2, #1104 tasks 7 to 10)
  - **READ:** `docs/architecture.md`: engine command placement
  - **READ:** `docs/testing.md`: § Tiers this project has (Unit)
  - **READ:** `docs/security.md`: private outbox and gitignored paths
  - **READ:** `docs/observability.md`: logging convention for the new line
  - **READ:** `.bkit/core/workflows/bkit-ship.md`: lines 275, 432, 466 and 473 (the `--sentinel` routes stay as they are)
  - **READ:** `.bkit/core/workflows/bkit-build.md`: its `branches rebase --sentinel` lines (no route changes; `Contract changes` rule)
  - **READ:** `.bkit/core/workflows/bkit-plan.md`: its `branches rebase --sentinel` lines (no route changes; `Contract changes` rule)
  - **READ:** `.bkit/core/workflows/bkit-design.md`: its `branches rebase --sentinel` lines (no route changes; `Contract changes` rule)
  - **READ:** `.bkit/core/workflows/bkit-debug.md`: its `branches rebase --sentinel` lines (no route changes; `Contract changes` rule)
  - **DELETE:** `sentinelSafeParent` in `.bkit/core/engine/commands/workflow/branches.ts`: the per-segment walk
  - **UPDATE:** `resolveSentinelPath` in `.bkit/core/engine/commands/workflow/branches.ts`: keep the empty, NUL, checkout-root and outside-the-repository refusals and the linked-root mapping; the outside-the-repository refusal compares the real path of the nearest existing ancestor, with a leaf link followed; keep the not-a-folder-ancestor and not-a-file-leaf refusals at usage exit 2; drop only the refusal of in-repository linked folders and the `.git` segment check
  - **UPDATE:** `writeSentinel` in `.bkit/core/engine/commands/workflow/branches.ts`: `mkdirSync(dirname, { recursive: true })` plus `writeFileSync`, returning `null` or the error text
  - **UPDATE:** `clearSentinel` in `.bkit/core/engine/commands/workflow/branches.ts`: remove a regular file inside the repository
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.ts`: each `writeSentinel` caller emits `sentinelError` and logs one line naming the path and the error when the write fails, keeping its exit code (Q3)
  - **UPDATE:** `.bkit/core/prompts/bkit-ship-conflict-resolve.md`: only Step 11's fenced shell block changes, to `mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"`; the lead line "Write the `.rebase-failed` sentinel file:" stays word for word (`.bkit/instructions.md:12302` holds it)
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: line 375, the `bkit-ship-conflict-resolve` row, re-read and kept accurate
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: line 857, the `.rebase-failed` sentinel wording
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: set `prompts.ceiling` to the on-disk total that `pnpm bkit:text:ceiling check` names in its "is below the ceiling" line, `reason` unchanged — the record `pnpm bkit:text:ceiling lower` writes once the prompt edit is staged; this code step does not run `git add`, so it writes the record by `Edit` (word ceiling assumption)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.test.ts`: delete "--reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict" and "--merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict"; drop the symlink-loop case of "sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2" and keep its `src.txt/.rebase-failed`, `src.txt/nested/.rebase-failed` and `docs/plans/file-link/.rebase-failed` cases at usage exit 2; keep "sync rejects --sentinel resolving outside the repository root before deleting or writing" unchanged (its `docs/plans/escape/keep.txt` linked-folder and `docs/plans/leaf-link` leaf-link cases still exit 2 through the resolved-path comparison, and the outside file survives) and "sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root"
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: delete "bkit-ship-conflict-resolve Step 11 refuses to follow a symlink at .rebase-failed outside the repository"; keep "bkit-ship-conflict-resolve restores .rebase-failed on FAIL after verify-gate failure"
  - **UPDATE:** `CHANGELOG.md`: rewrite `[Unreleased]` line 40 (`.rebase-failed`)
  - **DONE WHEN:** `rg -n 'sentinelSafeParent|O_NOFOLLOW' .bkit/core/engine/commands/workflow/branches.ts` prints nothing; Step 11 of the prompt holds one marker line under the unchanged lead line; `branches.test.ts` (the kept "sync rejects --sentinel resolving outside the repository root before deleting or writing" and the trimmed "sync rejects --sentinel traversing a regular-file ancestor ..." included), `ship-invariants.test.ts`, `workflows.test.ts`, `workflow-fence-syntax.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts` and `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` ("bkit's own workflow and prompt folders sit exactly at the committed ceilings") pass; `pnpm bkit:text:ceiling check` exits 0; `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `sync writes --sentinel under a linked folder inside the repository` fails on the path being refused with "must not traverse a symlink or non-file target"
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `sync reports a failed --sentinel write as sentinelError and keeps its exit code` fails on the output carrying `sentinel: null` with no "sentinelError" field; the fixture makes the write fail with a read-only parent folder (`chmod 0o555`), and the test is skipped when it runs as root, where the folder mode does not stop the write
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `bkit-ship-conflict-resolve Step 11 writes the marker with one mkdir -p and touch line` fails on the block still walking each path segment before the `touch`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Treat legacy `changedTests` records as unapproved and cut the forged-row checks of `steps finish`, `steps done` and `tests red` (wave 3, #1062 tasks 2, 6, 7, 9, #1002 tasks 15, 16, 19 to 23, #914 tasks 14, 16, 17)
  - **READ:** `docs/architecture.md`: engine command placement
  - **READ:** `docs/testing.md`: line 514 and § Tiers this project has (Unit, Integration)
  - **READ:** `docs/security.md`: § threat model for local records
  - **READ:** `.bkit/core/workflows/bkit-build.md`: lines 755-756, 819, 838, 921 and 1297 (`steps finish` and `tests green` routes and the `Loosened` field stay)
  - **DELETE:** `changedTestItemMatches` in `.bkit/core/engine/commands/workflow/tests.ts`: approval code
  - **DELETE:** `decisionCommitAllowed` in `.bkit/core/engine/commands/workflow/tests.ts`: approval code
  - **DELETE:** `decisionApprovalRowIndex` in `.bkit/core/engine/commands/workflow/tests.ts`: approval code
  - **DELETE:** `buildChangedTestApprovals` in `.bkit/core/engine/commands/workflow/tests.ts`: approval code
  - **DELETE:** `LockApprovalContext` in `.bkit/core/engine/commands/workflow/tests.ts`: approval code, with `ACCEPTED_DECISION`, `ITEM_BODY_STOP` and `TEST_FILE_SPAN` when nothing else reads them
  - **UPDATE:** `lockBaselines` in `.bkit/core/engine/commands/workflow/tests.ts`: no `approval` parameter; every `changedTests` record is unapproved; a non-list value is no record
  - **UPDATE:** `requireOpenPlanTestsStep` in `.bkit/core/engine/commands/workflow/tests.ts`: delete the `uncommitted` skip
  - **UPDATE:** `green` in `.bkit/core/engine/commands/workflow/tests.ts`: the `tests green` verb; delete the `changed` list and output field, and reword the detail text that names "CHANGED_TESTS decision"
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: delete the `changed` entry of the `tests green` describe output (lines 4472-4473)
  - **DELETE:** `verifyRowLoosened` in `.bkit/core/engine/commands/workflow/steps.ts`: the forged-row defence
  - **DELETE:** `realpathNative` in `.bkit/core/engine/commands/workflow/steps.ts`: the forged-row defence
  - **DELETE:** `canonicalPath` in `.bkit/core/engine/commands/workflow/steps.ts`: the forged-row defence
  - **DELETE:** `requireUnprovenOrLoosenedPlanTests` in `.bkit/core/engine/commands/workflow/steps.ts`: the forged-row defence
  - **UPDATE:** `requireCanonicalPlanPath` in `.bkit/core/engine/commands/workflow/steps.ts`: reduce to the "does not exist / must be a file" check on `--plan` and rename it `requirePlanFile` (Q2)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: the `build-plan-verify` branch of `steps done` keeps only its managed-run refusal (Q1); the code-step finish uses `runPlanPath(statusAbs)`; `fieldExtras` drops its `changedTests=` refusal; the 6-line `steps done` refusal stays
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: delete "refuses tests red when the only open build-plan-tests row is uncommitted", "lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts" and the describe "changedTests approval matching and ordering"; rewrite or delete the `tests green` tests that assert a `changed` list; add the test below and the non-list test named in `DONE WHEN`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: in "refuses steps done for build-plan-tests in the build workflow" drop the two `--field=loosened=yes` verify calls, keep the tests-step and code-step refusals, and keep or add one plain `steps done --step=build-plan-verify` call (no `loosened` field) inside the managed build run that is still refused (Q1); delete "refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore", "refuses steps finish build-plan-tests when --plan points inside the status log directory or mismatches the run plan" and "refuses a --field changedTests on a step finish"; add the test below
  - **UPDATE:** `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`: delete "blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row", "... with a committed steps done build-plan-tests row", "... via steps finish build-plan-tests after group reds are proven", "... by forging a build-plan-verify loosened row before a committed code step", "... with a crafted --plan file under logs/", "a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline", "an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green" and "rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11"; rewrite "a persisted cross-group code change remains readable by later steps and green" as the test below; keep "blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish" and "an unapproved legacy changedTests row cannot silently clear a weakened planned test through green"
  - **UPDATE:** `docs/testing.md`: line 514, persisted `changedTests` records are never approved
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: line 1833, the `tests green` row's "unapproved baseline change" wording
  - **UPDATE:** `CHANGELOG.md`: rewrite the `[Unreleased]` lines for #1062 and #1002; one `Changed` line for the #914 refusal that shipped in 6.2
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `rg -n 'changedTestItemMatches|decisionCommitAllowed|decisionApprovalRowIndex|buildChangedTestApprovals|verifyRowLoosened|requireUnprovenOrLoosenedPlanTests|cannot set changedTests' .bkit/core/engine` prints nothing; `rg -n 'canonicalPath|realpathNative' .bkit/core/engine/commands/workflow/steps.ts` prints nothing (`tracker.ts` keeps its own `canonicalPath`); `tests green` output and its describe output have no `changed` field; `steps.test.ts` ("refuses steps done for build-plan-tests in the build workflow" with its plain managed-run verify refusal included), `tests.test.ts` (a `lockBaselines reads a changedTests value that is not a list as no recorded change` test included, which holds before and after the cut through the `Array.isArray` read at `tests.ts:1210`), `planned-test-lock.integration.test.ts`, `decisions.test.ts` and `open-decision.test.ts` pass; `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task` fails on the answered decision approving the record, so the code step finishes with exit 0 and plans no takeover
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist` fails on the rerun being refused with exit 2
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11` fails on `tests green` accepting the approved legacy record as the test's baseline

<!-- bkit:task 5 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `loadBkitEnv` passes `HTTPS_PROXY`, `NODE_EXTRA_CA_CERTS`, `GIT_AUTHOR_NAME` and `NPM_CONFIG_REGISTRY` from `.bkit/.env` | Unit | `.bkit/core/engine/commands/launch.test.ts` | 1 |
| `launchApp` starts the program named by `BKIT_CURSOR_BIN` in `.bkit/.env`; a shell value still wins | Unit | `.bkit/core/engine/commands/launch.test.ts` | 1 |
| Tips detection reads a symlinked `.mcp.json` and a config under a symlinked folder | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| A plugin folder whose name has a space or a leading dot is still listed | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `bkit tests run` accepts `--log` and `--artifact` under a linked folder and keeps its three accident refusals | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| `bkit tests base` accepts `--out` and `--file` under a linked folder and keeps its accident refusals | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 3 |
| The `.rebase-failed` marker is written inside the repo and refused outside it, and a failed write is reported as a failure | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 4 |
| A legacy `changedTests` record is unapproved: exit 11 and a takeover task | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 5 |
| Step 11 of `bkit-ship-conflict-resolve` writes the marker with one `mkdir -p ... && touch ...` line | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 4 |
| `bkit steps finish --step=build-plan-tests` accepts a rerun after the group's reds are recorded, and still refuses a `--plan` that does not exist | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| `bkit steps done` still refuses the tests step and the code steps (kept refusal; forged verify rows dropped from its test) | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| A persisted legacy cross-group code change with an answered `CHANGED_TESTS` decision stops `tests green` and the next code step at exit 11 against a real git checkout | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 5 |
| `launchApp` reports "binary not found" naming the missing path that `BKIT_CURSOR_BIN` in `.bkit/.env` sets | Unit | `.bkit/core/engine/commands/launch.test.ts` | 1 |
| `loadBkitEnv` applies the `.bkit/.env` value of a key the shell sets to an empty string | Unit | `.bkit/core/engine/commands/launch.test.ts` | 1 |
| Tips detection treats a linked config file whose target is missing as absent, with no crash | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `bkit tests run` accepts a `--file` status file under a linked folder inside the checkout | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| `bkit branches sync` still refuses, with usage exit 2, a `--sentinel` that resolves outside the repository through a linked folder or a leaf link, and one whose ancestor is a file (kept checks) | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 4 |
| `bkit steps done --step=build-plan-verify` is still refused inside a managed build run (kept refusal, Q1) | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| `lockBaselines` reads a `changedTests` value that is not a list as no recorded change | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 5 |

## Deviations

Run `/bkit-build 1169 publish=false` for [#1169 — Cut hardening that only stops deliberate bypass](https://github.com/cbartens/bkit/issues/1169), starting from local `dev` at `8b2fe46ae`. The plan is `docs/plans/202612/1169-cut-hardening-stops-plan.md` (landed on `dev` as `5df390b89`).
