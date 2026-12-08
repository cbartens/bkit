# Brief: group 2 — Shell guard, older builds, sealed gate evidence and re-render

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
- Group 2: Shell guard, older builds, sealed gate evidence and re-render — this group
  - TASK 6: Read short wrapper forms and `$'...'` as one word only: cut long wrapper options, `env` split-string variants, `eval --`, nested `${...}` scans and ANSI-C decoding (wave 4, #1006 tasks 19, 20, 22, 23) — open
  - TASK 7: Stop following an exported `GIT_DIR` or `GIT_WORK_TREE` and a command-set `TMPDIR`, and stop counting `shred` as a delete (wave 4, three parts of `d790a31e5`) — open
  - TASK 8: Accept a linked status file, accept MCP CI facts without repository names and URLs, and delete two dead tests (wave 5, #860 task 31, #842 task 10 part, #916 task 13, #787 task 27) — open
  - TASK 9: Read the sealed local gate capture by shape and size only (wave 6, #1012 finding A1) — open
  - TASK 10: Re-render the installed copies and sweep the whole change — open
- Group 3: Planned tests the build took over — next
  - TASK 11: Take over `a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task` from TASK 5 — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Read short wrapper forms and `$'...'` as one word only: cut long wrapper options, `env` split-string variants, `eval --`, nested `${...}` scans and ANSI-C decoding (wave 4, #1006 tasks 19, 20, 22, 23)
  - **READ:** `docs/architecture.md`: hooks placement and host renders
  - **READ:** `docs/testing.md`: § Tiers this project has (Unit, Integration)
  - **READ:** `docs/security.md`: line 276, "Accidents, not deliberate bypass"
  - **READ:** `.bkit/core/hooks/guardrails-shell.js`: lines 231-232 at commit `91547217b`, the earlier two-line `env -S` lookup (`git show 91547217b:.bkit/core/hooks/guardrails-shell.js`)
  - **DELETE:** `envSplitValue` in `.bkit/core/hooks/guardrails-cmd.js`: a split-string variant
  - **DELETE:** `envSplitScript` in `.bkit/core/hooks/guardrails-cmd.js`: a split-string variant
  - **UPDATE:** `VALUE_OPTIONS` in `.bkit/core/hooks/guardrails-cmd.js`: delete the wrappers' long-option entries; keep the `pnpm`, `npm` and `bun` rows
  - **UPDATE:** `shellCommands` in `.bkit/core/hooks/guardrails-cmd.js`: restore the two-line `env -S` lookup in place of the `envSplitScript` call; delete the `eval --` branch, so `eval` reads `words.slice(1)`
  - **UPDATE:** `stripCommandPrefix` in `.bkit/core/hooks/guardrails-cmd.js`: keep `-S` and its value in the `prefix` it returns, which the restored `env -S` lookup reads
  - **DELETE:** `ANSI_C_SIMPLE` in `.bkit/core/hooks/shell-lex.js`: the decoder's escape table
  - **DELETE:** `decodeAnsiCEscape` in `.bkit/core/hooks/shell-lex.js`: the decoder, with the `$"..."` decode
  - **DELETE:** `decodeAnsiCQuote` in `.bkit/core/hooks/shell-lex.js`: the decoder
  - **DELETE:** `scanParamExpansion` in `.bkit/core/hooks/shell-lex.js`: the nested scan, with its call
  - **UPDATE:** `.bkit/core/hooks/shell-lex.js`: the `$'` branch reads one quoted word and skips `\'` (about 10 lines)
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: trim the long-form rows of "wrapper long options, env -S variants, bare env -, and eval -- enforce ..." and "env split-string variants and long wrapper options ..."; delete "parameter expansions with nested command substitutions or quoted braces ..."; keep the plain cases of "ANSI-C quoted commands and operands like bash -c $'...' ..." and drop its decoded-escape and `$"..."` cases; keep the `env -S 'git push -f origin dev'`, `/usr/bin/env -S` and `bash -c "... $VAR"` cases; add a kept case: `git commit -m $'don\'t' && git push --force` is refused on every host
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: add the lexer test below
  - **UPDATE:** `CHANGELOG.md`: one line for the forms the shell guard no longer reads (with Task 7's line, in the wave 4 commit)
  - **DONE WHEN:** `rg -n 'envSplitValue|envSplitScript|ANSI_C_SIMPLE|decodeAnsiC|scanParamExpansion' .bkit/core/hooks .bkit/core/engine` prints nothing; `guardrails-parity.integration.test.ts` passes on every host (it renders the Claude, Codex, Cursor, Antigravity and OpenCode hooks from source into a temporary folder as install does, so it is the per-host check), the new `$'don\'t'` case, the `pnpm --filter ... publish` case and the unchanged "the $$ special parameter before a quote does not open an ANSI-C quote that hides later commands" (the hole commit `330aa7a3e` fixed in the `$'...'` reader) included; `guardrails-tiers.test.ts`, `readguard-parity.integration.test.ts` and `guardrails-cursor.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `shell-lex reads $'...' as one quoted word and does not decode its escapes` fails on `$'\x67it'` decoding to "git" instead of staying one raw quoted word

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Stop following an exported `GIT_DIR` or `GIT_WORK_TREE` and a command-set `TMPDIR`, and stop counting `shred` as a delete (wave 4, three parts of `d790a31e5`)
  - **READ:** `docs/architecture.md`: hooks placement and host renders
  - **READ:** `docs/testing.md`: § Tiers this project has (Unit, Integration)
  - **READ:** `docs/security.md`: line 276
  - **DELETE:** `tmpdirValue` in `.bkit/core/hooks/guardrails-cmd.js`: the command-set `TMPDIR` reader
  - **UPDATE:** `commandPlaces` in `.bkit/core/hooks/guardrails-cmd.js`: drop the `gitEnv` and `tmpdir` state; keep `cd`, `pushd`, `popd`, `cd -` and `-C` following; rewrite the doc comments at lines 625 and 642, which the `DONE WHEN` search also matches, so they describe the kept following only
  - **UPDATE:** `tempFolder` in `.bkit/core/hooks/guardrails-cmd.js`: drop the `tmpdir` parameter; a `mktemp -d` folder always counts as made in the session's own temp folder
  - **UPDATE:** `freshFolder` in `.bkit/core/hooks/guardrails-cmd.js`: drop the `tmpdir` parameter
  - **UPDATE:** `VALUE_OPTIONS` in `.bkit/core/hooks/guardrails-cmd.js`: delete the `shred` row
  - **UPDATE:** `tierHits` in `.bkit/core/hooks/guardrails-tiers.js`: stop passing `gitEnv`
  - **UPDATE:** `gitTarget` in `.bkit/core/hooks/guardrails-tiers.js`: drop `at.gitEnv`; keep the `GIT_PLACE_ASSIGN` check on the command's own prefix
  - **UPDATE:** `REMOVERS` in `.bkit/core/hooks/guardrails-shell.js`: drop `shred`
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`: remove the three `export` and bare-assignment entries from `MOVED_INTO_MAIN` (keep the `GIT_DIR=... git` and `GIT_WORK_TREE=... git` ones); delete "lost work › a TMPDIR the command sets decides where mktemp makes its folder"; add the test below
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: remove the `shred -u docs/knowledge.jsonl` row and rename "edit tiers › rm, unlink, truncate, shred, mv, cp, tee and dd of a ledger or live file are hard denies" without `shred`
  - **UPDATE:** `docs/security.md`: line 276, add an exported `GIT_DIR` or `GIT_WORK_TREE`, a `TMPDIR` the command sets, `shred`, long wrapper options and ANSI-C escapes to "Accidents, not deliberate bypass"
  - **UPDATE:** `CHANGELOG.md`: the wave 4 line names the three parts
  - **DEPENDS ON:** 6
  - **DONE WHEN:** `rg -n 'gitEnv|tmpdirValue|shred' .bkit/core/hooks` prints nothing; "lost work › a cd, pushd or GIT_DIR into a dirty main checkout keeps reset --hard and restore . a hard deny" (renamed if its title names `export`) and the `rm` / `unlink` / `truncate` hard-deny tests pass; `guardrails-tiers.integration.test.ts`, `guardrails-tiers.test.ts` and `guardrails-parity.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in` fails on the reset being a hard deny because the exported `GIT_DIR` still points the guard at the dirty main checkout

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Accept a linked status file, accept MCP CI facts without repository names and URLs, and delete two dead tests (wave 5, #860 task 31, #842 task 10 part, #916 task 13, #787 task 27)
  - **READ:** `docs/architecture.md`: engine command placement
  - **READ:** `docs/testing.md`: § Tiers this project has (Unit)
  - **READ:** `docs/security.md`: outside-party guards that stay (the `gh` path fork check, #830)
  - **READ:** `.bkit/instructions.md`: the `bkit-ship` Local Instructions entry for line 706 (line 11310), through `pnpm instructions:show --file bkit-ship.md` before the edit (`Shared instructions` rule)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: `bkit status invocation` drops the "is a symbolic link" refusal for `--file`; the `realFile` / `ownerTop` containment stays
  - **UPDATE:** `resolvesInside` in `.bkit/core/engine/commands/lib.ts`: stop following a leaf link; resolve the checkout top and the status file's folder the same way, so a checkout named through a linked alias still matches; keep the outside-checkout and nested-worktree rejection
  - **UPDATE:** `validRun` in `.bkit/core/engine/commands/workflow/runs.ts`: drop the `repository.full_name`, `head_repository.full_name` and `html_url` comparisons; keep id, `head_sha`, `head_branch`, and workflow path or id
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runs.ts`: the MCP capstone job check drops its `run_url` comparison; keep job `run_id` and `head_sha`
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: line 706, the facts file stops requiring `repository.full_name`, `head_repository.full_name`, `html_url` and `run_url`
  - **UPDATE:** `.bkit/instructions.md`: line 11310, the `bkit-ship` Local Instructions entry, follows the new line 706 wording; run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` first (it writes nothing), then `pnpm instructions:sync` only when its report shows this one entry, else edit the entry by hand
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `bkit-ship` rows, re-read for MCP facts wording and updated where they name it (`Index updates` rule)
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: set `workflows.ceiling` to the on-disk total that `pnpm bkit:text:ceiling check` names in its "is below the ceiling" line, `reason` unchanged — the record `pnpm bkit:text:ceiling lower` writes once the workflow edit is staged; this code step does not run `git add`, so it writes the record by `Edit` (word ceiling assumption)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: delete "refuses to issue an invocation through a status file symlinked out of the checkout"; keep the outside-checkout and nested-worktree tests; add the test below and the linked-alias test named in `DONE WHEN`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runs.test.ts`: "rejects MCP green runs from another repository or workflow at the same head" keeps its workflow case and drops its repository case; "rejects MCP capstone jobs belonging to another run" keeps its `run_id` case; add the test below
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: delete the describe "bkit tests jump through a symlinked .codex folder", a dead test (#916 task 13)
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`: delete `adviseCpu` and "judges a dense 250 KiB command in linear time", a dead test (#787 task 27)
  - **UPDATE:** `CHANGELOG.md`: one `Changed` line each for the linked status file and the MCP facts
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `rg -n 'is a symbolic link; issue the invocation|adviseCpu|symlinked .codex folder' .bkit/core/engine` prints nothing; `resolvesInside` no longer calls `realpathSync` on the status file itself (a leaf link is not followed); `validRun` names no `full_name` or `html_url`; `bkit-ship.md` Step 10 and its `.bkit/instructions.md` entry name none of the four fields; `status.test.ts` (a `still accepts a status file named through a linked alias of the checkout` test included, which holds before and after the cut), `runs.test.ts`, `index.integration.test.ts`, `guardrails-cursor.integration.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts` and `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` ("bkit's own workflow and prompt folders sit exactly at the committed ceilings") pass; `pnpm bkit:text:ceiling check` exits 0; `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow` fails on the facts being refused with "scoped gate CI provenance is missing or mismatched"
    - `.bkit/core/engine/commands/workflow/status.test.ts` `issues an invocation for a status file that is a link inside the checkout, and the invocation resolves` fails on the invocation being refused with "is a symbolic link; issue the invocation for the status file itself"

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Read the sealed local gate capture by shape and size only (wave 6, #1012 finding A1)
  - **READ:** `docs/architecture.md`: engine command placement
  - **READ:** `docs/testing.md`: line 68, the diagnose paragraph and § Tiers this project has (Integration)
  - **READ:** `docs/security.md`: line 276 (an agent editing `<git-common>/bkit-outbox/` is out of scope)
  - **READ:** `docs/data-schema.md`: lines 43 and 62
  - **READ:** `docs/observability.md`: line 57
  - **DELETE:** `manifestMatchesReceipt` in `.bkit/core/engine/commands/workflow/tests-base.ts`: the field-by-field receipt match, with what only it uses
  - **UPDATE:** `verifyBoundCapture` in `.bkit/core/engine/commands/workflow/tests-base.ts`: keep the folder kind checks, manifest shape, `manifest.id === ref.id`, each sealed file's kind and recorded size, the `reports/` prefix, the per-report failure match and `labelsMatch`; drop the `realpathSync` comparisons, the manifest `sha256` check, the hash in `verifySealedFile` and the extra-XML scan
  - **UPDATE:** `readPriorDiagOutputs` in `.bkit/core/engine/commands/workflow/tests-base.ts`: drop the `realpathSync` comparisons, which are its only checks (it has no executable-bit or size check)
  - **UPDATE:** `recordDiagOutputReceipt` in `.bkit/core/engine/commands/workflow/tests-base.ts`: drop the `realpathSync` comparisons and the executable-bit test; the receipt still records `sha256`
  - **UPDATE:** `verifyProvenanceOutput` in `.bkit/core/engine/commands/workflow/tests-base.ts`: drop the executable-bit, resolved-path and hash checks; keep the size check
  - **UPDATE:** `isSafeRegularCheckoutFile` in `.bkit/core/engine/commands/workflow/tests-base.ts`: drop the `realpathSync` comparison and the executable-bit test; keep "a regular file"
  - **UPDATE:** `helperSnapshot` in `.bkit/core/engine/commands/workflow/tests.ts`: keep `!stat.isFile()`, drop `isSymbolicLink()` and `nlink !== 1`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: the debug CI round finish keeps its verdict, failures, scope and artifact match and drops the 11-line re-read ending in "CI evidence artifact identity mismatch"
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: delete the forged prior-receipt part of "recognizes an unchanged prior diagnostic output on the next invocation" (near line 2123); in "invalidates passing observations when source or capture changes during comparison" keep the `sourceMutated` case and keep the `artifactMutated` (near line 2354) and `captureMutated` (near line 2401) cases while their mid-run rewrite changes the recorded size (`captureMutated` does: `TamperedSuite` is longer than `SuiteA`), and delete only a case that then reads as recorded; in "rejects source edits and unsafe generated output claims" (line 2141) rewrite sub-case 4 (lines 2217-2225, `chmodSync(logFull, 0o755)`) to expect the verified result of the test's first diagnose and keep sub-cases 1 to 3 (appended bytes change the size) and 5 (a link at the output path, which the kept `lstat` regular-file test refuses); in "keeps source verified after a prior checkout-relative diagnostic output is removed" (line 3038) rewrite the `chmodSync(..., 0o755)` part (lines 3103-3109) to expect `sourceStatus: "verified"`; add the test below
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: drop the forged-artifact part of "finishes validated CI evidence rounds without local clamp records"; keep its wrong-attempt refusal
  - **UPDATE:** `docs/data-schema.md`: lines 43 and 62, a later read checks shape, `id`, kind and size
  - **UPDATE:** `docs/observability.md`: line 57, drop "tampered" and the executable-file exemption wording
  - **UPDATE:** `docs/testing.md`: line 68 and the diagnose paragraph, the same wording
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: line 45 (§ Helper fallback accounting), the diagnostic's read of its bound `localEvidence` capture and "missing or tampered captures"; line 423 (the seal side, unchanged by this task) is re-read only
  - **UPDATE:** `CHANGELOG.md`: rewrite the `[Unreleased]` line for the local gate evidence capture
  - **DEPENDS ON:** 3, 5
  - **DONE WHEN:** `rg -n 'manifestMatchesReceipt|artifact identity mismatch' .bkit/core/engine` prints nothing; `rg -n '0o111' .bkit/core/engine/commands/workflow/tests-base.ts` prints nothing (`worktrees.ts` and `install/write.ts` keep theirs); `helperSnapshot` tests neither `isSymbolicLink()` nor `nlink`; `verifyBoundCapture`, `readPriorDiagOutputs`, `verifyProvenanceOutput` and `isSafeRegularCheckoutFile` call no `realpathSync`; "keeps formal counts when original evidence is incomplete or legacy" and the `sourceMutated` case pass; `steps.test.ts` "finishes validated CI evidence rounds without local clamp records", with its forged-artifact part removed, passes and shows the debug CI finish accepts a round whose artifact matches the row without re-reading it; `tests-base.integration.test.ts`, `tests.test.ts` and `steps.test.ts` pass; `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown` fails on a capture whose report bytes changed at the same size reading as verdict "unknown"
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `rejects source edits and unsafe generated output claims` (an update to the existing test: sub-case 4 now expects verified) fails on the unchanged log with the executable bit set reading as `sourceStatus` "changed" instead of verified
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `keeps source verified after a prior checkout-relative diagnostic output is removed` (an update to the existing test: its executable-bit part now expects verified) fails on the unchanged prior output with the executable bit set reading as `sourceStatus` "changed" instead of verified

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Re-render the installed copies and sweep the whole change
  - **READ:** `docs/architecture.md`: installed copies and host renders
  - **READ:** `docs/testing.md`: § local gate commands
  - **READ:** `docs/security.md`: the launcher and shell-guard paragraphs as edited by Tasks 1 and 7
  - **UPDATE:** `.bkit/prompts.md`: re-rendered from `.bkit/core/.bkit/prompts.md` by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, never edited by hand
  - **UPDATE:** `.bkit/providers.md`: re-rendered from `.bkit/core/.bkit/providers.md` by the upgrade, never edited by hand
  - **UPDATE:** `.bkit/workflows.md`: re-rendered from `.bkit/core/.bkit/workflows.md` by the upgrade, never edited by hand
  - **UPDATE:** `.claude/agents/bkit-ship-conflict-resolve.md`: re-rendered from `.bkit/core/prompts/bkit-ship-conflict-resolve.md` by the upgrade
  - **UPDATE:** `.cursor/agents/bkit-ship-conflict-resolve.md`: re-rendered by the upgrade
  - **UPDATE:** `.opencode/agents/bkit-ship-conflict-resolve.md`: re-rendered by the upgrade
  - **UPDATE:** `.codex/agents/bkit-ship-conflict-resolve.toml`: re-rendered by the upgrade
  - **UPDATE:** `.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md`: re-rendered by the upgrade
  - **UPDATE:** `.claude/commands/bkit-ship.md`: re-rendered from `.bkit/core/workflows/bkit-ship.md` by the upgrade
  - **UPDATE:** `.cursor/commands/bkit-ship.md`: re-rendered by the upgrade
  - **UPDATE:** `.opencode/commands/bkit-ship.md`: re-rendered by the upgrade
  - **UPDATE:** `.agents/skills/bkit-ship/SKILL.md`: re-rendered by the upgrade
  - **UPDATE:** `.agents/plugins/bkit/skills/bkit-ship/SKILL.md`: re-rendered by the upgrade; any other host copy the upgrade rewrites (hooks included) is staged as it renders it
  - **UPDATE:** `docs/capabilities.md`: refreshed by `pnpm bkit:graph:refresh` after the symbol moves and deletions of Tasks 3, 5 and 9; it reads the staged files (the git index), so it runs after the earlier tasks' edits are committed, and when graphify is not installed it prints its skip warning and the register is left to CI's check
  - **UPDATE:** `CHANGELOG.md`: one pass so the `[Unreleased]` lines read as current state, with no line describing a removed check as present
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7, 8, 9
  - **DONE WHEN:** `pnpm build` and the upgrade leave `git status` showing only rendered copies, `dist/` and `docs/capabilities.md`; `rg -n 'BLOCKED_DOTENV|decodeAnsiCQuote|envSplitScript|tmpdirValue|sentinelSafeParent|manifestMatchesReceipt|changedTestItemMatches' .claude .cursor .opencode .codex .agents .bkit dist` prints nothing; `pnpm tsx .bkit/core/engine/cli.ts check` reports no drift; `pnpm bkit:text:ceiling check` exits 0; `pnpm bkit:graph:check` passes where graphify is installed; `pnpm bkit:gate:static` passes
  - **TEST FIRST:** n/a — a re-render of installed copies and a docs sweep, with no behaviour change of its own

<!-- bkit:task 10 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Pass every `.bkit/.env` key to the launched program and resolve `BKIT_*_BIN` from the merged environment (wave 1, #1120 tasks 4, 6, 7) — `.bkit/core/engine/commands/launch.ts`, `.bkit/core/engine/commands/launch.test.ts`, `.bkit/core/.bkit/providers.md`, `docs/security.md`, `CHANGELOG.md`
- TASK 2 (group 1, done): Read linked tips-check configs like regular files, list every plugin folder, and drop the right-to-left scrub (wave 1, #1123 tasks 11 part, 12, 13 part, 15) — `.bkit/core/engine/checks/tips/detect.ts`, `.bkit/core/engine/checks/tips/catalogue.ts`, `.bkit/core/engine/checks/tips/detect.test.ts`, `.bkit/core/engine/checks/tips/catalogue.test.ts`, `CHANGELOG.md`
- TASK 3 (group 1, done): One write-target check for `bkit tests run` and `bkit tests base` with no linked-ancestor walk, and report readers without resolved-path comparisons (wave 1, #1052 tasks 6, 11, 13, 15, 16, 17) — `.bkit/core/engine/commands/workflow/junit.ts`, `.bkit/core/engine/commands/workflow/tests.ts`, `.bkit/core/engine/commands/workflow/tests-base.ts`, `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`, `CHANGELOG.md`
- TASK 4 (group 1, done): Write the `.rebase-failed` marker with a plain inside-the-repository write and report a failed write (wave 2, #1104 tasks 7 to 10) — `.bkit/core/engine/commands/workflow/branches.ts`, `.bkit/core/prompts/bkit-ship-conflict-resolve.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/workflows.md`, `scripts/gate/bkit-text-ceiling.json`, `.bkit/core/engine/commands/workflow/branches.test.ts`, `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`, `CHANGELOG.md`
- TASK 5 (group 1, done): Treat legacy `changedTests` records as unapproved and cut the forged-row checks of `steps finish`, `steps done` and `tests red` (wave 3, #1062 tasks 2, 6, 7, 9, #1002 tasks 15, 16, 19 to 23, #914 tasks 14, 16, 17) — `.bkit/core/engine/commands/workflow/tests.ts`, `.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/engine/commands/workflow/tests.test.ts`, `.bkit/core/engine/commands/workflow/steps.test.ts`, `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`, `docs/testing.md`, `.bkit/core/.bkit/workflows.md`, `CHANGELOG.md`

Reuse Inventory rows left out: 7; Architecture entries left out: 18 — read them in docs/plans/202612/1169-cut-hardening-stops-plan.md § Reuse Inventory and § Architecture & Component Changes.

## Deviations

Run `/bkit-build 1169 publish=false` for [#1169 — Cut hardening that only stops deliberate bypass](https://github.com/cbartens/bkit/issues/1169), starting from local `dev` at `8b2fe46ae`. The plan is `docs/plans/202612/1169-cut-hardening-stops-plan.md` (landed on `dev` as `5df390b89`).
