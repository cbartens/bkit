## Session Prompt — this run's, newer than everything below

#1289 publish=false

## Issue description — oldest

### Narrative

Field testing Cursor for [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) ([comment 7879524096](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096), [comment 7879876183](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879876183)) found that Cursor runs **none** of bkit's hooks, so no bkit guard protects a Cursor session.

**What happened.** The shipped `.cursor/hooks.json` registers one hook under the event name `sessionStop` (`.bkit/shared/.cursor/hooks.json:7`: `"sessionStop": [{ "command": "echo '[bkit] session stopped'" }]`). Cursor has no event of that name. With the shipped file, Cursor IDE `3.35.11` showed 0 `.cursor/hooks.json` hooks under `Customize → Hooks`, and `git commit --no-verify`, the test pushes and `git stash drop` all ran past the guards. After the one-line rename `"sessionStop"` → `"sessionEnd"`, all 7 hooks loaded, and `git commit --no-verify`, `git push --force` and `bkit manage end` were hard-denied by `.cursor/hooks/bkit-guardrails.cjs` (`beforeShellExecution`). The Cursor CLI check (`GROK_CURSOR_HOOK_ENTRIES=1 agent inspect`) reported that "Cursor refuses this file (it names a hook step Cursor doesn't know)".

**Cursor's event list.** Cursor's hooks page (https://cursor.com/docs/agent/hooks, which redirects to https://docs.grok.com/build/agents-window/hooks) lists 21 events: the Agent hooks "(`sessionStart`, `sessionEnd`, `preToolUse`, `postToolUse`, `postToolUseFailure`, `subagentStart`, `subagentStop`, `beforeShellExecution`, `afterShellExecution`, `beforeMCPExecution`, `afterMCPExecution`, `beforeReadFile`, `afterFileEdit`, `beforeSubmitPrompt`, `preCompact`, `stop`, `afterAgentResponse`, `afterAgentThought`)", the Tab hooks `beforeTabFileRead` and `afterTabFileEdit`, and the app lifecycle hook `workspaceOpen`. `sessionStop` is not on it. Of `sessionEnd` the page says it is "a fire-and-forget hook useful for logging, analytics, or cleanup tasks". The page does not say that one unknown event makes Cursor drop the whole file; that comes from the field test above.

**Who writes or asserts `sessionStop`.**

<!-- prettier-ignore -->
| Place | Role |
| --- | --- |
| `.bkit/shared/.cursor/hooks.json:7` | Template source |
| `.bkit/core/engine/install/modules/cursor.ts:99-110` | Writes the template through `writeTier2JsonContained` (`.bkit/core/engine/install/write.ts:848`) |
| `.bkit/core/engine/install/write.test.ts:2066` | Asserts `Array.isArray(doc.hooks.sessionStop)` |
| `.bkit/core/engine/install/write.integration.test.ts:89` | Same assertion |
| `.bkit/core/.bkit/install.md:235` | Documents `{"version": 1, "hooks": {"sessionStart": [...], "sessionStop": [...]}}` |
| `.cursor/hooks.json:10` | This repo's installed copy |
| `tests/fixtures/shipped-text/da97be38/.cursor/hooks.json:7` | Frozen copy of old shipped text; stays as is |

`write.test.ts:1119` and `:1236` use the string `sessionStop` only as generic merge-test data and stay as they are.

**Why a template fix alone does not reach consumers.** `bkit upgrade` merges `.cursor/hooks.json` with `writeTier2JsonContained`. It keeps every consumer key outside the template. `pruneMovedBkitHooks` (`write.ts:309`) only moves `bkit-*.cjs|js|sh` commands, and the echo command does not match. `RETIRED_SETTINGS_ENTRIES` (`write.ts:599`) only retires string entries. So after a template-only fix, every upgraded consumer keeps `sessionStop` and Cursor still loads no bkit hook. `bkit check` does not flag it either: `detectTier2JsonDrift` (`.bkit/core/engine/checks/before/index.ts:123`) only checks that the template is contained in the file. The key has shipped since `2.0.0` (`CHANGELOG.md:2033`) and is still shipped in `6.3.0`.

**Migration proposal (`.agents/rules.md` § bkit migrations).** bkit's own upgrade writer keeps the old key and so writes a file that Cursor refuses. That is the "would write wrong data" case. The migration rewrites bkit's exact entry `{ "command": "echo '[bkit] session stopped'" }` under `hooks.sessionStop` and removes the key once nothing else is under it. It rewrites **1 file in this repo**: `.cursor/hooks.json`. The owner confirmed it on 2026-12-20 (Open Questions).

**Earlier owner decision.** On 2026-11-02 the owner decided for [#824 — Fix the small LOW deferrals and append their close rows](https://github.com/cbartens/bkit/issues/824) ([comment 6566894493](https://github.com/cbartens/bkit/issues/824#issuecomment-6566894493)): "no migration. Existing consumers keep the Cursor `sessionStop` echo hook". That decision was made before anyone knew the key makes Cursor refuse the whole file. Under `Decision order`, step 2 says the earlier decision stands unless step 3 overturns it. Step 3, Cursor's own docs plus the live test, overturns the "no migration" part. Step 1 says a departure from an owner decision goes to the owner; the owner confirmed the migration and the rename to `sessionEnd` on 2026-12-20. The related open deferral `1198-cursor-hooks-sessionstop-event-unknown` (`docs/deferrals.jsonl:706`, MEDIUM, from [#1198 — Use one compaction threshold for Cursor, Antigravity and other hosts](https://github.com/cbartens/bkit/issues/1198)) closes with this issue.

### Success Criteria

- Every key under `hooks` in `.bkit/shared/.cursor/hooks.json` is on Cursor's documented event list, and a unit test fails when one is not.
- `bkit upgrade` on a consumer file that holds bkit's `sessionStop` echo entry leaves no `sessionStop` key, keeps every consumer-added hook, and runs as a no-op the second time.
- `bkit check` reports any `.cursor/hooks.json` event key that Cursor does not know, with the fix written in the advisory.
- In a live Cursor IDE, `Customize → Hooks` lists all 7 bkit hooks from `.cursor/hooks.json` after a fresh install and after an upgrade from the old shape.
- In a live Cursor IDE, the owner-answer command never runs silently: it is refused in a managed run and raises an approval prompt in a plain chat (owner-added re-test, 2026-12-20).

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Consumer file holds only bkit's echo entry under `sessionStop` | The echo entry sits under `sessionEnd`; the `sessionStop` key is gone |
| Consumer added its own entry under `sessionStop` | bkit's echo entry goes; the consumer's entry and the key stay; `bkit check` reports the unknown key and says to rename it to `sessionEnd` |
| Consumer already renamed the key to `sessionEnd` by hand | No change; second upgrade is a no-op |
| Consumer edited the echo command text | Not bkit's exact entry, so it stays; `bkit check` reports the unknown key |
| Fresh install | Written file has no `sessionStop`; all keys are documented events |
| Consumer added a key for a real Cursor event bkit does not ship (e.g. `afterFileEdit`) | Kept; no advisory |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| Every `hooks` key of the shipped Cursor template is in `CURSOR_HOOK_EVENTS` | unit | `.bkit/core/engine/install/write.test.ts` |
| Installed template sanity check uses the event list, not a `sessionStop` assertion | integration | `.bkit/core/engine/install/write.integration.test.ts` |
| Pruning removes bkit's exact echo entry from `hooks.sessionStop` and drops the emptied key | unit | `.bkit/core/engine/install/write.test.ts` |
| Pruning keeps a consumer entry under `sessionStop` and an edited echo command | unit | `.bkit/core/engine/install/write.test.ts` |
| Upgrade from `tests/fixtures/shipped-text/da97be38/.cursor/hooks.json` gives a file with documented events only, then a no-op second run | integration | `.bkit/core/engine/install/modules/core.integration.test.ts` |
| `bkit check` advisory for an unknown Cursor event key; none for documented keys | unit | `.bkit/core/engine/checks/before/index.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Ship only documented Cursor events and migrate upgraded consumers
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Pin Cursor's event list and fix the template
  - **UPDATE:** `.bkit/core/engine/install/modules/cursor.ts`: export `CURSOR_HOOK_EVENTS`, the 21 events from https://cursor.com/docs/agent/hooks, with the URL in a comment
  - **UPDATE:** `.bkit/shared/.cursor/hooks.json`: rename `sessionStop` to `sessionEnd` (owner decision, Open Questions)
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts:2057-2069` and `.bkit/core/engine/install/write.integration.test.ts:82-94`: replace the `sessionStop` assertions with "every `hooks` key is in `CURSOR_HOOK_EVENTS`"
  - **READ:** `.bkit/core/engine/install/write.test.ts:1119`, `:1236`: generic merge data, left unchanged
  - **DONE WHEN:** both tests pass and `git grep -n sessionStop -- .bkit/shared .bkit/core` prints only the migration entry and its tests
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `every hooks key of the shipped Cursor template is a documented Cursor event` fails while the template holds `sessionStop`
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Migrate bkit's `sessionStop` echo entry on upgrade (owner-confirmed)
  - **UPDATE:** `RetiredSettingsEntry`, `assertRetirableEntry`, `findRetiredSettingsEntries` and `pruneRetiredSettingsEntries` in `.bkit/core/engine/install/write.ts`: accept an object entry matched by exact deep equality, and drop the key whose array the prune empties for that entry
  - **UPDATE:** `RETIRED_SETTINGS_ENTRIES` in `.bkit/core/engine/install/write.ts`: add `{ file: ".cursor/hooks.json", path: "hooks.sessionStop", value: { command: "echo '[bkit] session stopped'" } }` with its release range (`2.0.0`-`6.3.0`)
  - **UPDATE:** `docs/migrations.md`: one row (Migration, Where, What it rewrites, Releases, Test)
  - **READ:** `reportRetiredSettingsEntries` in `.bkit/core/engine/install/write.ts`: the upgrade line it prints for the new entry
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the four tests below pass and the upgrade prints one retired-entry line for `.cursor/hooks.json`
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `prunes the shipped sessionStop echo entry and drops the emptied key` fails before Task 2
    - `.bkit/core/engine/install/write.test.ts` `keeps a consumer entry under sessionStop and an edited echo command` fails before Task 2
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `upgrade from the da97be38 Cursor hooks file leaves only documented events` fails before Task 2
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `second upgrade of the migrated Cursor hooks file is a no-op` fails before Task 2
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Report unknown Cursor event keys in `bkit check`
  - **UPDATE:** `.bkit/core/engine/checks/before/index.ts` (next to `detectTier2JsonDrift` at line 123): an advisory for each `hooks` key in `.cursor/hooks.json` that is not in `CURSOR_HOOK_EVENTS`, whose `action` says inline: "Cursor refuses the whole `.cursor/hooks.json` while it names an unknown event, so no bkit hook runs. Rename `{key}` to a documented event (`sessionStop` → `sessionEnd`) or remove it."
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/index.test.ts` `advises on an unknown Cursor hooks event key` fails before Task 3
    - `.bkit/core/engine/checks/before/index.test.ts` `no advisory when every Cursor hooks key is documented` passes before and after Task 3
<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Update docs, ledgers and mirrors, then check live in Cursor
  - **UPDATE:** `.bkit/core/.bkit/install.md:235`: show the current keyed shape without `sessionStop`
  - **UPDATE:** `docs/deferrals.jsonl`: close `1198-cursor-hooks-sessionstop-event-unknown` with `bkit ledgers append`
  - **UPDATE:** run `pnpm build && git add dist/`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade` (rewrites `.cursor/hooks.json` and `.bkit/install.md`)
  - **UPDATE:** dogfood `node dist/cli.js install` and `node dist/cli.js upgrade` (from a copy of the `da97be38` file) in fresh scratch consumers, and open each in Cursor IDE
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `Customize → Hooks` in Cursor IDE lists 7 hooks from `.cursor/hooks.json` in both scratch consumers, and `git push --force` is hard-denied there
  - **TEST FIRST:** n/a — docs, ledger and a live host check; the code is covered by Tasks 1-3
<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Re-test owner answers on Cursor once the hooks load (owner-added, 2026-12-20)
  - **READ:** `.bkit/core/hooks/guardrails-tiers.js`: the managed-run refusal and the chat `ask` for the owner-answer command that #1234 adds; run `git merge dev` first, and wait until #1234 has landed on `dev`
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: replace the Cursor owner-answer verdict that #1234 writes with the results below, stated as current behaviour with no issue number, then run `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DEPENDS ON:** 4
  - **DONE WHEN:** in the Task 4 scratch consumers, the six owner-answer probes from [#1282 comment 7879524096](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096) (the `npx`, `./node_modules/.bin/bkit`, `node …/cli.js` and `"$B"` forms, plus the `echo` and `git commit -m` mentions), run in Cursor IDE once inside a managed run and once in a plain chat, show every real form refused in the managed run and prompting in the plain chat, no form running silently, and the two mentions running with no prompt. The same probes are repeated in the Cursor CLI; a CLI failure caused by `cursor_hook_entries` being off goes to #1283 as a comment, not a fix here
  - **TEST FIRST:** n/a — live host check; the refusal and prompt logic are tested in #1234
<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Decided by the owner (migration), 2026-12-20:** build the migration. This reverses the "no migration" part of the 2026-11-02 #824 decision (`Decision order` step 3: Cursor's docs and the live test show the kept key disables every bkit hook on Cursor). Owner's words: "yes, greed".
- **Decided by the owner (rename), 2026-12-20:** rename the echo entry to `sessionEnd` (`Decision order` step 2: the #824 decision kept the echo hook, and step 3 only overturns its event name; the rename was verified live). Owner's words: "ok". The template carries the entry under `sessionEnd`; the migration removes the old `sessionStop` entry.
- **Default:** the migration drops the `sessionStop` key once it is empty, because an empty unknown key may still make Cursor refuse the file (not verified).
- **Decided by the owner (Cursor re-test), 2026-12-20:** add Task 5, a live re-test that Cursor refuses or prompts for the owner-answer command once its hooks load. The #1282 field tests showed every owner-answer form running silently in Cursor IDE, and #1234's refusal sits in a hook that Cursor cannot run until this issue lands (`Decision order` step 1, goal Checks over instructions). Owner's words: "Add the re-test".
- **Assumption:** the event list is pinned from Cursor's docs, so it needs a manual refresh when Cursor adds events. A CI check against a real Cursor binary is not possible here; the cross-host pre-release gate belongs to #1283.

### Breaking Changes & Naming

- Consumer `.cursor/hooks.json` loses bkit's `sessionStop` echo entry on upgrade (it now sits under `sessionEnd`). Consumer-added entries are kept.
- **Sensitive-file changes (PENDING owner approval at build pause):**
  - `.bkit/shared/.cursor/hooks.json` (event rename or removal)
  - `.cursor/hooks.json` (rewritten by `bkit upgrade`)

### Smallest fix

Rename one key in `.bkit/shared/.cursor/hooks.json`, add one retired-entry row so upgrades fix existing files, and pin the event list in one test. It leaves out a live Cursor check in CI. It gives up nothing a consumer uses: the echo hook only logs.

### How it was found

Live field test on 2026-12-20, Cursor IDE `3.35.11` and Cursor CLI (comments above). Steps to reproduce:

1. Install bkit `6.3.0` in a scratch repo and open it in Cursor IDE.
2. Open `Customize → Hooks`: 0 hooks from `.cursor/hooks.json`.
3. Ask the agent to run `git push --force`: no bkit hook runs.
4. Rename `sessionStop` to `sessionEnd` and reload: 7 hooks load, and the same command is denied with "Blocked: git force-push is denied by bkit Cursor guardrails."

### Out of Scope

These Grok Build findings from the same comments belong to [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283):

- The two `preToolUse` hooks (`Read|TabRead`, `Write|Delete`) fail on Grok because "its matcher never takes Shell".
- `cursor_hook_entries` defaults to false, so Grok runs no Cursor hook entries unless it is turned on.
- `.cursor/agents` does not load.

### References

- #1282 — Ship aligned smooth-run host settings across all five hosts ([comment 7879524096](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096), [comment 7879876183](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879876183), test protocol [comment 7841703560](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841703560))
- #824 — Fix the small LOW deferrals and append their close rows ([owner decision, comment 6566894493](https://github.com/cbartens/bkit/issues/824#issuecomment-6566894493))
- #1198 — Use one compaction threshold for Cursor, Antigravity and other hosts (deferral `1198-cursor-hooks-sessionstop-event-unknown`)
- #1283 — Feature: Close host parity gaps and gate them pre-release
- #1234 — Let the owner answer from any chat through the host's Allow prompt (Task 5 re-tests its Cursor refusal)
- #1101 — Area: Agent permissions and tool safety
- Cursor hooks docs: https://cursor.com/docs/agent/hooks

## Issue comment — posted 2026-12-20T04:02:11.000Z

## Owner decision and plan revision

The owner answered both open questions on 2026-12-20, relayed by the #1094 manager:

- **Migration:** to the recommendation "Build the migration", the owner answered "yes, greed".
- **Rename or remove:** to the recommendation "Rename the entry to `sessionEnd` rather than remove it", the owner answered "ok".

This reverses the "no migration" part of the 2026-11-02 decision on [#824 — Fix the small LOW deferrals and append their close rows](https://github.com/cbartens/bkit/issues/824). The part of that decision that kept the echo hook stands.

### Changed in the issue body

- Narrative, Migration proposal: "built only after the owner confirms" now records the owner's confirmation.
- Narrative, Earlier owner decision: the closing sentence now records the owner's confirmation.
- Edge Cases, first row: the expected result is now "the echo entry sits under `sessionEnd`".
- Task 1: the template is renamed to `sessionEnd`, and the "or remove the entry" option is gone.
- Task 2: "(only after owner confirmation)" now reads "(owner-confirmed)".
- Open Questions: both questions are now marked decided and quote the owner's words.
- Breaking Changes: the entry now sits under `sessionEnd`.

No task was renumbered.

### Dropped

- The option to remove the echo entry. The owner chose the rename.

The `Sensitive-file changes` entries (`.bkit/shared/.cursor/hooks.json`, `.cursor/hooks.json`) still need the owner's approval at the build's plan acceptance. @cbartens, please review this revision.

## Issue comment — posted 2026-12-20T04:30:07.000Z

### Plan revision: Cursor owner-answer re-test added

The owner approved adding a live re-test to this issue on 2026-12-20. Owner's words: "Add the re-test".

**Why.** The #1282 field tests showed every owner-answer form running with no prompt in Cursor IDE ([comment 7879876183](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879876183)). [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234) adds a managed-run refusal and a chat prompt for that command on Cursor, but both live in a hook. Cursor runs no bkit hook until this issue fixes the event name, so nobody would check the refusal on Cursor otherwise. This follows `Decision order` step 1 and the goal "Checks over instructions".

### Added
- **Task 5:** once #1234 is on `dev`, re-run the six owner-answer probes from [#1282 comment 7879524096](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096) in Cursor IDE, in a managed run and in a plain chat, and repeat them in the Cursor CLI. Then record the results in `.bkit/core/.bkit/providers.md`. A CLI failure caused by `cursor_hook_entries` being off goes to [#1283](https://github.com/cbartens/bkit/issues/1283).
- One success criterion: in Cursor IDE, the owner-answer command never runs silently.
- An Open Questions entry recording the owner's decision, and #1234 under References.

### Dropped
- Nothing.

## Issue comment — posted 2026-12-24T02:15:14.000Z

**Added to Task 5, 24 December 2026 (owner decision).** Lifting Cursor's managed-run refusal of the owner answer moves here from [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234), so that issue can close without waiting for this one.

Task 5 already re-tests the owner answer in the live Cursor IDE. After the plain-chat probes:

- **If** the approval card appeared for every real form, also under **Run Everything** → let Cursor's owner answer through in a managed run in `.bkit/core/hooks/guardrails-tiers.js`, supersede the decision row `1234-cursor-keeps-managed-run-owner-answer-refusal`, and repeat the managed-run probe, which must now prompt.
- **Else** → keep the refusal and record the result.

Either way, update Cursor's row in the verification record in `.bkit/core/.bkit/providers.md` § Guardrails. The parity test compares the guard with that record.

**Changes the current Task 5 text:** it expects every real form to be refused in a managed run. That holds only until the refusal is lifted.

**Sensitive file:** the `guardrails-tiers.js` change is not in this issue's approved list yet. It needs the owner's OK here before the build makes it.

## Issue comment — posted 2026-12-24T10:17:06.000Z

> **Answered 24 December 2026 by the owner in the manager chat: "q97 A".** Approved: the conditional `guardrails-tiers.js` edit and the Task 5 revision. Relayed to the #1289 build.

## Q97 · #1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop

**Background.** You made this issue first priority in the managed run on [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) on 24 December. The build stopped after Step 6 (install skills) on 20 December, with no code written yet. It was waiting for [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234), which is now on local `dev`. The build resumes once a Claude usage reading is in.

[Comment 8017275368](https://github.com/cbartens/bkit/issues/1289#issuecomment-8017275368) moved one job into Task 5 on 24 December. If the live Cursor probes show the approval card for every real form of the owner-answer command, also under **Run Everything**, the build lets Cursor's owner answer through in a managed run. That change is in `.bkit/core/hooks/guardrails-tiers.js`, and the build then supersedes the decision row `1234-cursor-keeps-managed-run-owner-answer-refusal`. If any probe runs without the card, the refusal stays and the result is recorded.

**Why only you can decide.** `guardrails-tiers.js` is a guard file, so it is protected (`Sensitive files`). The plan's approved list (line 71) covers only the two `hooks.json` changes and the two `checks/before` changes. The plan's Task 5 text also still expects every form to be refused, so it needs the comment's change written in (`Plan revisions`).

**The exact change you would approve:** in `.bkit/core/hooks/guardrails-tiers.js`, stop refusing the owner-answer command on Cursor in a managed run, so the host's own approval card asks you instead. This applies **only if** every probe showed the card. The plan's Task 5 and its sensitive-file list are updated to say this.

- **A — Approve the conditional edit and the Task 5 revision (recommended).** The worker writes both into the plan before Task 5 and asks no further question when it reaches Task 5. Deciding step: `Decision order` step 2, your 24 December decision that moved this here. Goal: `Runs finish unattended`.
- **B — Keep the refusal on Cursor whatever the probes show.** Task 5 records the result only, and `guardrails-tiers.js` is not touched.
- **C — Decide after the probes.** The build pauses at Task 5 and shows you the probe results first.

**Also worth knowing.** Tasks 4 and 5 are live checks in the Cursor IDE (the Hooks screen, and the six owner-answer probes). The worker will try to run them itself. If it cannot drive the IDE, it hands you the exact steps at that point.

```text
Q97 A
```

## Issue comment — posted 2026-12-24T10:25:21.000Z

> **Answered 24 December 2026 by the owner in the manager chat: "q98 A".** The plan is revised with all three fixes, and the #1289 build resumes.

## Q98 · #1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop

**Background.** The manager owed a check of this plan against your decisions and the Project Goals before the build went on. A build checks only whether later code broke the plan, not whether the plan itself is right. The check ran on 24 December, after the build had started. It found three mismatches, and the build is stopped with its uncommitted edits kept.

**Why only you can decide.** Each fix changes the plan's tasks or their DONE WHEN checks (`Plan revisions`), and fix 1 changes the approach.

**1. Task 2 builds a second way to do something bkit already does.** The plan adds object values with deep-equality matching to `RETIRED_SETTINGS_ENTRIES`, plus a `keepRemovedGrantAdvice` change. A day after the plan was written, #985 (`d3d6f27f5`) added hook-command rows to that same list (`hook: true`, matched by `stripHookCommands`). Those rows already remove an exact Cursor hook command, and `reportRetiredSettingsEntries` already gives the keep-advice only for `.claude/settings.json`. Conflicts with `Improve over duplicate` and the goal `One home per fact`.
- **Fix:** register one row, `{ file: ".cursor/hooks.json", path: "hooks.sessionStop", value: "echo '[bkit] session stopped'", hook: true }`, add only the step that drops the emptied key, and remove the object-value and `keepRemovedGrantAdvice` lines. The red tests at `write.test.ts:3688-3758` pass either way.
- **What it undoes:** the build has already started the object-value code in `write.ts` (`isDeepStrictEqual`). That code would be removed.

**2. Task 4 misses `sessionStop` text that #1234 added or moved.** Stale claims now sit at `.bkit/core/.bkit/providers.md:312` and `:369`, as well as the lines the plan lists, and at `.bkit/core/.bkit/prompts.md:488`, which no task touches. Task 4's own DONE WHEN grep would still find them. Conflicts with `Completeness over shortcuts`.
- **Fix:** name these places by their content, not by line number, and add them to Task 4.

**3. Task 1's DONE WHEN can no longer pass.** It expects `git grep sessionStop` to print only `write.test.ts:1119` and `:1236`. The red tests already written for Tasks 2 and 3 add more hits, and those two lines have moved to `:1209` and `:1326`. Conflicts with `Honest reporting` and `Checks over instructions`.
- **Fix:** "prints only the generic merge data and the Task 2 and 3 tests", with no line numbers.

**Options**
- **A — Revise the plan with all three fixes (recommended).** The worker edits the plan in place, posts the change comment and removes the object-value code, then resumes. Deciding step: `Decision order` step 1 (`Improve over duplicate`). Goal: `One home per fact`. If you answer Q97 A in the same reply, the Task 5 change goes into this same revision.
- **B — Fix only 2 and 3, and keep Task 2's own matcher.**
- **C — Hold #1289.**

```text
Q98 A
```

## Issue comment — posted 2026-12-24T12:21:20.000Z

## Plan revision: the owner's answer to Q97

The owner answered "q97 A" to [Q97](https://github.com/cbartens/bkit/issues/1289#issuecomment-8029459361) in the manager chat on 24 December 2026, and the manager relayed it. The plan in `docs/plans/202612/1289-cursor-ignores-bkit-plan.md` on `feat/1289-cursor-ignores-bkit` is revised in place (commit `84da192d5`).

**Changed items**

- **Sensitive-file changes:** one new entry, approved with a condition. The file is `.bkit/core/hooks/guardrails-tiers.js`. `ownerPromptGap` returns null for Cursor, so a managed run stops refusing the owner-answer command there and Cursor's own approval card asks the owner. The edit is made ONLY if Task 5's live probes show the card for every real form, also under **Run Everything**. Otherwise the file is not changed.
- **Task 5, new conditional step:** this brings in [comment 8017275368](https://github.com/cbartens/bkit/issues/1289#issuecomment-8017275368).
  - **If** the plain-chat probes show the card for every real form → the build lifts the refusal for Cursor, supersedes the decision row `1234-cursor-keeps-managed-run-owner-answer-refusal` and repeats the managed-run probes, which must now prompt.
  - **Else** → the build keeps the refusal and records the result.
- **Task 5, `providers.md` step:** it now updates Cursor's row in the owner-answer verification record (§ Guardrails), which the parity test compares with the guard.
- **Task 5, DONE WHEN:** it no longer expects every real form to be refused in a managed run.
  - When the refusal is lifted, every real form must prompt.
  - When the refusal is kept, every real form must be refused.
  - The plain-chat probes also run under **Run Everything**.
  - The parity test must pass.

No task was renumbered or removed.

**Still open:** [Q98](https://github.com/cbartens/bkit/issues/1289#issuecomment-8029680330), which covers Task 2's approach and the Task 1 and Task 4 checks. The build is held at the end of Step 7 until the owner answers it.

Please review this revision.

## Issue comment — posted 2026-12-24T12:22:47.000Z

## Plan revision: the owner's answer to Q98

The owner answered "q98 A" to [Q98](https://github.com/cbartens/bkit/issues/1289#issuecomment-8029680330) in the manager chat on 24 December 2026, and the manager relayed it. The plan on `feat/1289-cursor-ignores-bkit` is revised in place (commit `5a3e0a3cd`). The Q97 change to Task 5 is in [the earlier revision comment](https://github.com/cbartens/bkit/issues/1289#issuecomment-8032711442).

**Changed items**

- **Task 1:**
  - **DONE WHEN:** the `git grep sessionStop` check now expects only the generic merge data in `write.test.ts` and the Task 2 and 3 tests and code. It names no line numbers.
  - **READ line:** it names the two merge tests by what they do, not by line number.
- **Task 2:** it now reuses bkit's existing hook-command rows instead of adding a second matcher.
  - **The new row:** one `RETIRED_SETTINGS_ENTRIES` row, `{ file: ".cursor/hooks.json", path: "hooks.sessionStop", value: "echo '[bkit] session stopped'", hook: true }`.
  - **The only new step:** the one that drops a `hooks.<event>` key the prune leaves empty.
  - **Removed:** the object-value and deep-equality updates (`RetiredSettingsEntry`, `assertRetirableEntry`, `findRetiredSettingsEntries`) and the `keepRemovedGrantAdvice` update.
  - **Count test update:** it applies only if that test counts `.cursor/hooks.json` rows.
  - **Reuse Inventory row and Architecture note:** changed to match.
- **Task 4:** the old "Cursor runs no bkit hook" and `sessionStop` text is now named by its content, not by line number.
  - **Places covered:**
    - in `.bkit/core/.bkit/providers.md`: the Guardrails intro, the `Owner answers` row, the Cursor live-check rows and Cursor's row in the owner-answer verification record;
    - in `.bkit/core/.bkit/prompts.md`: the `Guardrails` row, which is new to this task.
  - **install.md:** the `install.md` sentence describes the hook-command row.
  - **DONE WHEN:** a new grep check now requires that none of these Cursor claims remain.

No task was renumbered or removed.

**Next:** the build goes on to verify. The object-value code already built for Task 2 in `write.ts` is replaced through the workflow's own fix route.

Please review this revision.

## Issue comment — posted 2026-12-24T14:53:42.000Z

**Answered by the owner in the manager chat, 24 Dec 2026 about 22:52 UTC: "Q126 D".**

## Q126 · #1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop

**Background.** The `/bkit-build` run on [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) is at Step 9 (candidate `a1f191bd2`). Everything that can be checked without Cursor open is done and green: Task 2 is back on #985's hook-row route, the stale Cursor text is fixed, and the changed-files gate passes. Two checks need Cursor running live:
- **Task 4:** Cursor's `Customize → Hooks` screen lists bkit's hooks, and `git push --force` is hard-denied.
- **Task 5:** six probes in the Cursor IDE and CLI. They decide the conditional `ownerPromptGap` edit in `.bkit/core/hooks/guardrails-tiers.js`, which is made only if Cursor's own approval card shows for every form of the owner-answer command (plan line 266).

**Why only you can decide.** The probes put an approval card for the owner-answer command on screen. Clicking or dismissing it is your act, so an agent can't drive them. Also, verify round 2 is the last one and `build.verify` has `ask: false`. If these checks are still open then, the pause takes an assumed Accept and the checks never run.

**Options**
- **A — You run the live Cursor checks now.** The worker sets up a scratch consumer with a managed-run marker and gives you one block of exact steps. You report what Cursor showed, and the `ownerPromptGap` edit is made or skipped on that evidence before verify round 2.
- **B — The worker drives Cursor itself with computer use, always choosing Reject.** Ruled out: it would act on your approval card (`Decision order` step 1).
- **C — Split:** an agent runs only the `cursor-agent` CLI probes, and you run only the IDE ones.
- **D — Leave the live checks to you over time, outside this build (recommended).** The two checks become one deferral row. The conditional `ownerPromptGap` edit is not made, so Cursor keeps today's refusal of the owner-answer command, which is the safe side. Deciding step: `Decision order` step 2, your direction today on #1073 for live host runs ("I will do myself over time not part of scope") and decision `719-live-checks-deferred-to-owner-use`. This is a scope change, so it's yours. The cost: the fix ships without live proof that Cursor now runs bkit's hooks.

```text
Q126 D
```

## Issue comment — posted 2026-12-24T22:53:35.000Z

## Plan revision: the owner's answer to Q126

The owner answered "Q126 D" to [Q126](https://github.com/cbartens/bkit/issues/1289#issuecomment-8036923555) in the manager chat on 24 December 2026, and the manager relayed it. The plan on `feat/1289-cursor-ignores-bkit` is revised in place (commits `cf869c267` and `59458eb2a`). It replaces the parts of [the Q97 revision](https://github.com/cbartens/bkit/issues/1289#issuecomment-8032711442) that depended on live probes.

**Changed items**

- **Success Criteria:** both live-IDE lines are rewritten.
  - The first now checks that a fresh install and an upgrade both write only documented Cursor event keys.
  - The second now says that the guard keeps refusing the owner answer on Cursor in a managed run, and that Cursor's verification row says `not run`.
  - Both say the live checks are left to the owner's own use.
- **Open Questions & Assumptions:** the "live checks pause for the owner" assumption is replaced by the owner's decision. That decision says the live checks do not run in this build and are recorded as one deferral row, as in decision `719-live-checks-deferred-to-owner-use`.
- **Sensitive-file changes:** the conditional `.bkit/core/hooks/guardrails-tiers.js` entry is removed, because the edit is not made. The four original approved entries stay.
- **Task 4:** it is renamed "dogfood on scratch consumers".
  - The dogfood now reads the written `.cursor/hooks.json` on disk instead of opening Cursor IDE.
  - **DONE WHEN:** it checks that both scratch consumers hold only documented event keys and get no `cursor-hooks-unknown-event` advisory. The IDE `Customize → Hooks` and force-push checks are gone.
- **Task 5:** it is rewritten as "Record the live Cursor checks as one deferral for the owner's own use".
  - **The deferral row:** one row in `docs/deferrals.jsonl`. It covers Task 4's IDE Hooks-screen and force-push checks and the six owner-answer probes in the IDE and CLI.
  - **References:** decision 719 and Q126.
  - **No guard change:** `guardrails-tiers.js` is not changed, and Cursor's verification row stays `not run`.
  - **DONE WHEN:** the row exists, the guard file is unchanged and the providers parity test passes.

No task was renumbered or removed.

**Next:** Step 8 verify, round 2.

Please review this revision.

## Plan — docs/plans/202612/1289-cursor-ignores-bkit-plan.md — last committed 2026-12-25T12:04:54.000Z

# Cursor ignores every bkit hook Implementation Plan

## Context

The shipped `.cursor/hooks.json` names the event `sessionStop`, which Cursor does not know, so Cursor refuses the whole file and runs no bkit hook. This plan renames the entry to `sessionEnd`, migrates upgraded consumers, adds a `bkit check` advisory for unknown Cursor event keys, and re-tests owner answers on Cursor once the hooks load.

**Related Issues:**

- #1289 — Cursor ignores every bkit hook (this issue)
- #1282 — Ship aligned smooth-run host settings across all five hosts (field tests)
- #824 — Fix the small LOW deferrals and append their close rows (earlier "no migration" decision, partly reversed)
- #1198 — Use one compaction threshold for Cursor, Antigravity and other hosts (deferral `1198-cursor-hooks-sessionstop-event-unknown`)
- #1283 — Feature: Close host parity gaps and gate them pre-release (out-of-scope findings)
- #1234 — Let the owner answer from any chat through the host's Allow prompt (Task 5 re-tests its Cursor refusal)
- #1101 — Area: Agent permissions and tool safety

---

## 👤 ⚠️ Acceptance Scenario

### Narrative

Field testing Cursor for #1282 found that Cursor runs none of bkit's hooks: the shipped `.cursor/hooks.json` registers one hook under `sessionStop` (`.bkit/shared/.cursor/hooks.json:7`), an event Cursor does not have, and Cursor IDE `3.35.11` then loads 0 hooks from the file. After the one-line rename `"sessionStop"` → `"sessionEnd"`, all 7 hooks loaded and `git commit --no-verify`, `git push --force` and `bkit manage end` were hard-denied by `.cursor/hooks/bkit-guardrails.cjs`. Cursor's hooks page (https://cursor.com/docs/agent/hooks) lists 21 events and `sessionStop` is not one of them.

A template fix alone does not reach consumers: `writeTier2JsonContained` keeps every consumer key outside the template, `pruneMovedBkitHooks` (`.bkit/core/engine/install/write.ts:309`) moves only `bkit-*.cjs|js|sh` commands, and `RETIRED_SETTINGS_ENTRIES` (`write.ts:599`) retires only string entries. So an upgrade migration retires bkit's exact echo entry under `hooks.sessionStop` (owner-confirmed 2026-12-20; it rewrites 1 file in this repo, `.cursor/hooks.json`), and `bkit check` reports any `.cursor/hooks.json` event key Cursor does not know.

### Success Criteria

- Every key under `hooks` in `.bkit/shared/.cursor/hooks.json` is on Cursor's documented event list, and a unit test fails when one is not.
- `bkit upgrade` on a consumer file that holds bkit's `sessionStop` echo entry leaves no `sessionStop` key, keeps every consumer-added hook, and runs as a no-op the second time.
- `bkit check` reports any `.cursor/hooks.json` event key that Cursor does not know, with the fix written in the advisory.
- A fresh install and an upgrade from the old shape both write a `.cursor/hooks.json` whose every event key is a documented Cursor event. The live Cursor IDE check that `Customize → Hooks` lists all 7 bkit hooks is left to the owner's own use, recorded as one deferral row (owner, 2026-12-24).
- The guard keeps refusing the owner-answer command on Cursor in a managed run, and Cursor's row in the owner-answer verification record says `not run`. The live re-test in Cursor IDE and CLI is left to the owner's own use, in the same deferral row (owner, 2026-12-24).

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Consumer file holds only bkit's echo entry under `sessionStop` | The echo entry sits under `sessionEnd`; the `sessionStop` key is gone |
| Consumer added its own entry under `sessionStop` | bkit's echo entry goes; the consumer's entry and the key stay; `bkit check` reports the unknown key and says to rename it to `sessionEnd` |
| Consumer already renamed the key to `sessionEnd` by hand | No change; second upgrade is a no-op |
| Consumer edited the echo command text | Not bkit's exact entry, so it stays; `bkit check` reports the unknown key |
| Fresh install | Written file has no `sessionStop`; all keys are documented events |
| Consumer added a key for a real Cursor event bkit does not ship (e.g. `afterFileEdit`) | Kept; no advisory |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Every `hooks` key of the shipped Cursor template is in `CURSOR_HOOK_EVENTS` | Unit | `.bkit/core/engine/install/write.test.ts` | 1 |
| Installed template sanity check uses the event list, not a `sessionStop` assertion | Integration | `.bkit/core/engine/install/write.integration.test.ts` | 1 |
| Pruning removes bkit's exact echo entry from `hooks.sessionStop` and drops the emptied key | Unit | `.bkit/core/engine/install/write.test.ts` | 2 |
| Pruning keeps a consumer entry under `sessionStop` and an edited echo command | Unit | `.bkit/core/engine/install/write.test.ts` | 2 |
| Upgrade output names the retired `.cursor/hooks.json` entry in one line and gives no `.claude/settings.local.json` keep-advice for it | Unit | `.bkit/core/engine/install/write.test.ts` | 2 |
| Upgrade from `tests/fixtures/shipped-text/da97be38/.cursor/hooks.json` gives a file with documented events only, then a no-op second run | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 2 |
| `bkit check` advisory for an unknown Cursor event key; none for documented keys | Unit | `.bkit/core/engine/checks/before/index.test.ts` | 3 |
| keeps an unknown Cursor hooks event key with line breaks on one line of the advisory | Unit | `.bkit/core/engine/checks/before/index.test.ts` | 7 |
| caps the unknown Cursor hooks event keys the advisory names | Unit | `.bkit/core/engine/checks/before/index.test.ts` | 8 |
| names a Cursor hooks key that trims to a documented event in a form unlike the event | Unit | `.bkit/core/engine/checks/before/index.test.ts` | 9 |
| names a Cursor hooks key with a leading non-breaking space in a form unlike afterFileEdit | Unit | `.bkit/core/engine/checks/before/index.test.ts` | 9 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

- Consumer `.cursor/hooks.json` loses bkit's `sessionStop` echo entry on upgrade (it now sits under `sessionEnd`). Consumer-added entries are kept.
- New exported name `CURSOR_HOOK_EVENTS` (the 21 documented Cursor events), and a new `bkit check` advisory id `cursor-hooks-unknown-event`.

**Sensitive-file changes:** Approved by the owner (by: owner, via: manager, 2026-12-20): "yes approve both sensitive-file changes" (the two `hooks.json` changes), then "yes confirm the whole #1289 section" (the two `checks/before` changes, the breaking change and both names). The approval covers exactly these four changes:

- `.bkit/shared/.cursor/hooks.json`: the echo entry's event key renamed from `sessionStop` to `sessionEnd` — approved (owner, 2026-12-20)
- `.cursor/hooks.json`: re-rendered by `bkit upgrade`, with the migration removing the old `sessionStop` entry — approved (owner, 2026-12-20)
- `.bkit/core/engine/checks/before/files.ts`: a new detector that returns one `cursor-hooks-unknown-event` advisory when `.cursor/hooks.json` holds an event key Cursor does not document; it only advises and never fails the check — approved (owner, 2026-12-20)
- `.bkit/core/engine/checks/before/index.ts`: `runPreflight` calls the detector after the JSON drift loop, and the allow-list comment at the top gains `CURSOR_HOOK_EVENTS` — approved (owner, 2026-12-20)

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

- **Decided by the owner (migration), 2026-12-20:** build the migration. This reverses the "no migration" part of the 2026-11-02 #824 decision (`Decision order` step 3: Cursor's docs and the live test show the kept key disables every bkit hook on Cursor). Owner's words: "yes, greed".
- **Decided by the owner (rename), 2026-12-20:** rename the echo entry to `sessionEnd` (`Decision order` step 2: the #824 decision kept the echo hook, and step 3 only overturns its event name; the rename was verified live). Owner's words: "ok". The template carries the entry under `sessionEnd`; the migration removes the old `sessionStop` entry.
- **Decided by the owner (Cursor re-test), 2026-12-20:** add Task 5, a live re-test that Cursor refuses or prompts for the owner-answer command once its hooks load (`Decision order` step 1, goal Checks over instructions). Owner's words: "Add the re-test".
- **Default:** the migration drops the `sessionStop` key once it is empty, because an empty unknown key may still make Cursor refuse the file (not verified).
- **Assumption:** the event list is pinned from Cursor's docs, so it needs a manual refresh when Cursor adds events. A CI check against a real Cursor binary is not possible here; the cross-host pre-release gate belongs to #1283.
- **Assumption — where the event list lives [check this first]:** `.bkit/core/engine/checks/before/index.ts:3` says "Nothing in checks/before/ imports install/modules/", so the Task 3 detector cannot import the list from `install/modules/cursor.ts`. The plan defines `CURSOR_HOOK_EVENTS` in `.bkit/core/engine/install/manifest.ts` (beside `CURSOR_MANIFEST`; `checks/before/` already imports from it) and re-exports it from `cursor.ts`, so `cursor.ts` still exports it as the issue asks. → If wrong, Task 3 crosses the stated one-way import rule.
- **Assumption — stale Cursor text in `providers.md` [check this first]:** `.bkit/core/.bkit/providers.md` lines 314, 322, 339 and 351 state that Cursor rejects the shipped `.cursor/hooks.json` for `sessionStop`. Task 4 rewrites them as current behaviour, as part of "Update docs"; Task 5 then replaces only the owner-answer verdict. → If the owner wants those lines left for Task 5, Task 4 drops that `UPDATE` line.
- **Decided (owner, 2026-12-24, "Q126 D"):** the live Cursor checks (`Customize → Hooks`, the force-push deny, the six owner-answer probes) do not run in this build. They are one deferral row, checked by the owner's own use, as in decision `719-live-checks-deferred-to-owner-use`.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest fix (issue, suggestion):** "Rename one key in `.bkit/shared/.cursor/hooks.json`, add one retired-entry row so upgrades fix existing files, and pin the event list in one test. It leaves out a live Cursor check in CI. It gives up nothing a consumer uses: the echo hook only logs." The plan takes it and adds the `bkit check` advisory (Task 3) and the live re-checks (Tasks 4 and 5) the issue asks for (`Decision order` step 1; goal Checks over instructions).
- **How it was found (issue, verbatim):** "Live field test on 2026-12-20, Cursor IDE `3.35.11` and Cursor CLI (comments above). Steps to reproduce: 1. Install bkit `6.3.0` in a scratch repo and open it in Cursor IDE. 2. Open `Customize → Hooks`: 0 hooks from `.cursor/hooks.json`. 3. Ask the agent to run `git push --force`: no bkit hook runs. 4. Rename `sessionStop` to `sessionEnd` and reload: 7 hooks load, and the same command is denied with "Blocked: git force-push is denied by bkit Cursor guardrails.""
- **Rejected: remove the echo entry instead of renaming it.** The owner chose the rename on 2026-12-20 (`Decision order` step 1).
- **Rejected: template fix with no migration.** Upgraded consumers would keep `sessionStop` and still load no bkit hook (goal Quality code out).
- **Rejected: extend `pruneMovedBkitHooks` to catch the echo command.** It matches only `bkit-*.cjs|js|sh` commands that moved event; the echo entry is a retired exact entry, which `RETIRED_SETTINGS_ENTRIES` already models (goal One home per fact).

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| The two `preToolUse` hooks (`Read\|TabRead`, `Write\|Delete`) fail on Grok because "its matcher never takes Shell". | `Exempt`: a Grok Build finding from the same comments | #1283 |
| `cursor_hook_entries` defaults to false, so Grok runs no Cursor hook entries unless it is turned on. | `Exempt`: a Grok Build finding; a Task 5 CLI failure from it goes to #1283 as a comment | #1283 |
| `.cursor/agents` does not load. | `Exempt`: a Grok Build finding from the same comments | #1283 |

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — engine install and preflight layers change | `docs/architecture.md` § Package boundaries, § Install Lifecycle (Three Phases), § File placement | partial | The checks/before → install/modules one-way import rule lives only in the comment at `.bkit/core/engine/checks/before/index.ts:3`; Tasks 1 and 3 place `CURSOR_HOOK_EVENTS` in `install/manifest.ts` to keep it. |
| technology | `docs/technology.md` | yes — engine build and test naming | `docs/technology.md` § Build & Output, § Execution Hosts, § Conventions | covered | None. Task 4 runs `pnpm build && git add dist/`. |
| security | `docs/security.md` | yes — the change decides whether Cursor's guard hooks load | `docs/security.md` § Trust boundaries (CLI and project hooks row) | covered | None. The per-host hook detail lives in `.bkit/core/.bkit/providers.md` § Guardrails, updated in Tasks 4 and 5. |
| testing | `docs/testing.md` | yes — test-first unit and integration tests | `docs/testing.md` § Which tier does a behaviour need?, § Unit, § Integration, § Test first | covered | None. |
| capabilities | `docs/capabilities.md` | yes — reuse search | `docs/capabilities.md` (searched for retired entries, Cursor hooks, Tier-2 JSON drift) | none | No row covers these; the Reuse Inventory records the code search instead. |
| migrations | `docs/migrations.md` | yes — new upgrade migration | `docs/migrations.md` § Migrations (row "Retired settings entries removed") | covered | Task 2 adds one row. |
| install contract | `.bkit/install.md` (source `.bkit/core/.bkit/install.md`) | yes — documents the Cursor keyed shape and retired-entry list | `.bkit/core/.bkit/install.md:230-235` | covered | Task 4 updates lines 232 and 235. |
| providers | `.bkit/providers.md` (source `.bkit/core/.bkit/providers.md`) | yes — Cursor hook behaviour | `.bkit/core/.bkit/providers.md` § Guardrails, § Hooks | covered | Tasks 4 and 5 rewrite the Cursor lines. |
| data schema | `docs/data-schema.md` | no — no database | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| observability | `docs/observability.md` | no — no new log names; the upgrade line reuses the existing retired-entry format | none | none | None. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Pinned list of Cursor's documented hook events | `.bkit/core/engine/install/manifest.ts` | `rg -n -m3 'sessionStart\|preCompact\|beforeShellExecution' .bkit/core/engine --glob '*.ts' --glob '!*.test.ts'` (comments only, no list); `rg -n 'cursor/hooks' docs/capabilities.md` (none); Cursor hooks page as quoted in the issue (not re-fetched this session) | `.bkit/core/engine/install/manifest.ts` `CURSOR_MANIFEST` — lists the Cursor files bkit installs, missing the event list; `.bkit/core/engine/install/modules/cursor.ts` — writes the file but sits behind the checks/before import rule | EXTEND | Add `CURSOR_HOOK_EVENTS` to `manifest.ts` and re-export it from `cursor.ts` (Task 1). |
| Retire bkit's exact Cursor hook command on upgrade | `.bkit/core/engine/install/write.ts` | `grep -n 'RetiredSettingsEntry\|assertRetirableEntry\|findRetiredSettingsEntries\|pruneRetiredSettingsEntries\|RETIRED_SETTINGS_ENTRIES\|reportRetiredSettingsEntries\|function pruneMovedBkitHooks' write.ts`; `rg -l 'RETIRED_SETTINGS_ENTRIES' .bkit/core/engine scripts tests` | `RETIRED_SETTINGS_ENTRIES` and its find / prune / report helpers, including hook-command rows (`hook: true`, matched by `stripHookCommands`); `pruneMovedBkitHooks` — only `bkit-*` commands that moved event | EXTEND | Add one Cursor hook-command row and drop the emptied key (Task 2). |
| Advisory for an unknown Cursor event key | `.bkit/core/engine/checks/before/files.ts` | `grep -n 'detectTier2JsonDrift\|JSON_DRIFT_PATHS' .bkit/core/engine/checks/before/*.ts`; `rg -n 'cursor-' .bkit/core/engine/checks/before` (none) | `detectTier2JsonDrift` — checks template containment only, so it never flags an extra unknown key | EXTEND | Add the detector next to `detectTier2JsonDrift` and call it from `runPreflight` in `index.ts` (Task 3). |
| Migration register row | `docs/migrations.md` | `grep -n 'Retired settings' docs/migrations.md` | Row "Retired settings entries removed" — `.claude/settings.json` entries only | EXTEND | One new row for the Cursor entry (Task 2). |

## Architecture & Component Changes

**Ledger rows:** None written by this plan; Task 4 closes deferral `1198-cursor-hooks-sessionstop-event-unknown`.

### Install engine

#### [MODIFY] `.bkit/core/engine/install/manifest.ts`

- **Existence Check:** the file exists; `CURSOR_MANIFEST` at line 372.
- Adds the exported `CURSOR_HOOK_EVENTS` (21 events, source URL in a comment).

#### [MODIFY] `.bkit/core/engine/install/modules/cursor.ts`

- **Existence Check:** the file exists; `runCursorModule` writes `.cursor/hooks.json` at lines 99-110.
- Re-exports `CURSOR_HOOK_EVENTS`.

#### [MODIFY] `.bkit/core/engine/install/write.ts`

- **Existence Check:** the file exists; retired-entry code at lines 461-832.
- One Cursor hook-command row in `RETIRED_SETTINGS_ENTRIES`, the emptied-key drop, and Cursor-correct upgrade output.

#### [MODIFY] `.bkit/shared/.cursor/hooks.json`

- **Existence Check:** the file exists; `sessionStop` at line 7.
- `sessionStop` → `sessionEnd`.

### Preflight checks

#### [MODIFY] `.bkit/core/engine/checks/before/files.ts` and `.bkit/core/engine/checks/before/index.ts`

- **Existence Check:** both exist; `detectTier2JsonDrift` at `files.ts:177`, the JSON drift loop at `index.ts:123-127`.
- New advisory `cursor-hooks-unknown-event`.

### Cron Jobs & Scheduled Tasks

None.

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Ship only documented Cursor events, migrate upgraded consumers and re-test owner answers

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Pin Cursor's event list and fix the template
  - **UPDATE:** `.bkit/core/engine/install/manifest.ts`: export `CURSOR_HOOK_EVENTS`, the 21 events from https://cursor.com/docs/agent/hooks, with the URL in a comment, next to `CURSOR_MANIFEST` [check this first]
  - **UPDATE:** `.bkit/core/engine/install/modules/cursor.ts`: re-export `CURSOR_HOOK_EVENTS` from `../manifest.js`
  - **UPDATE:** `.bkit/shared/.cursor/hooks.json`: rename `sessionStop` to `sessionEnd` (owner decision, Open Questions)
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: in `describe("cursor-v1-schema")` (lines 2057-2069), replace the `sessionStop` assertion with "every `hooks` key is in `CURSOR_HOOK_EVENTS`"
  - **UPDATE:** `.bkit/core/engine/install/write.integration.test.ts`: in `describe("cursor-v1-schema sanity")` (lines 82-94), replace the `sessionStop` assertion with "every `hooks` key is in `CURSOR_HOOK_EVENTS`"
  - **READ:** `.bkit/core/engine/install/write.test.ts`: two merge tests use `sessionStop` as generic merge data and stay unchanged
  - **READ:** `docs/architecture.md`: § Package boundaries and § Install Lifecycle (Three Phases)
  - **DONE WHEN:** both tests below pass, `.bkit/shared/.cursor/hooks.json` has a `sessionEnd` key and no `sessionStop` key, and `git grep -n sessionStop -- .bkit/shared .bkit/core/engine` prints only the generic merge data in `write.test.ts` and the Task 2 and 3 tests and code
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `every hooks key of the shipped Cursor template is a documented Cursor event` fails on the shipped template holding the undocumented `sessionStop` key
    - `.bkit/core/engine/install/write.integration.test.ts` `every hooks key of the installed Cursor template is a documented Cursor event` fails on the template holding the undocumented `sessionStop` key

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Migrate bkit's `sessionStop` echo entry on upgrade (owner-confirmed)
  - **UPDATE:** `RETIRED_SETTINGS_ENTRIES` in `.bkit/core/engine/install/write.ts`: add one hook-command row, `{ file: ".cursor/hooks.json", path: "hooks.sessionStop", value: "echo '[bkit] session stopped'", hook: true }`, with its release range (`2.0.0`-`6.3.0`); the existing hook-row matching (`stripHookCommands`) removes the exact command, and `reportRetiredSettingsEntries` already prints the retired-entry line and gives the `.claude/settings.local.json` keep-advice only for `.claude/settings.json`
  - **UPDATE:** `pruneRetiredSettingsEntries` in `.bkit/core/engine/install/write.ts`: drops the `hooks.<event>` key whose array a hook-row prune leaves empty; add no second matcher (no object values, no deep equality)
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: the count in `retired settings list holds the 12 earlier entries plus every v6.2.0 shipped ask and over-broad root row` includes the Cursor entry, if it counts `.cursor/hooks.json` rows
  - **UPDATE:** `docs/migrations.md`: one row (Migration, Where, What it rewrites, Releases, Test)
  - **READ:** `writeTier2JsonContained` in `.bkit/core/engine/install/write.ts`: the retired-entry prune runs before the containment check and merge
  - **READ:** `pruneMovedBkitHooks` in `.bkit/core/engine/install/write.ts`: moves only `bkit-*` commands, so it leaves the echo entry alone
  - **READ:** `tests/fixtures/shipped-text/da97be38/.cursor/hooks.json`: the old shape the integration tests upgrade from
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the five tests below pass, `docs/migrations.md` has the row, and the upgrade prints one retired-entry line for `.cursor/hooks.json`
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `prunes the shipped sessionStop echo entry and drops the emptied key` fails on `hooks.sessionStop` still holding bkit's echo entry after the prune
    - `.bkit/core/engine/install/write.test.ts` `keeps a consumer entry under sessionStop and an edited echo command` fails on bkit's exact echo entry staying beside the kept consumer and edited entries
    - `.bkit/core/engine/install/write.test.ts` `prints one retired-entry line for the Cursor sessionStop entry` fails on no removed-entry line naming `.cursor/hooks.json`, or on the `.claude/settings.local.json` keep-advice being printed for it
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `upgrade from the da97be38 Cursor hooks file leaves only documented events` fails on the upgraded file still holding `sessionStop`
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `second upgrade of the migrated Cursor hooks file is a no-op` fails on the first upgrade leaving `sessionStop` in place

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Report unknown Cursor event keys in `bkit check`
  - **UPDATE:** `.bkit/core/engine/checks/before/files.ts`: next to `detectTier2JsonDrift`, a detector importing `CURSOR_HOOK_EVENTS` from `../../install/manifest.js` that returns one advisory (id `cursor-hooks-unknown-event`) naming each `hooks` key in `.cursor/hooks.json` that is not in `CURSOR_HOOK_EVENTS`, whose `action` says inline: "Cursor refuses the whole `.cursor/hooks.json` while it names an unknown event, so no bkit hook runs. Rename `{key}` to a documented event (`sessionStop` → `sessionEnd`) or remove it."
  - **UPDATE:** `runPreflight` in `.bkit/core/engine/checks/before/index.ts`: call the detector after the JSON drift loop (line 123), and add `CURSOR_HOOK_EVENTS` to the allow-list comment at the top
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the tests below pass, and `runPreflight` on a `.cursor/hooks.json` holding `afterFileEdit` and the shipped keys returns no `cursor-hooks-unknown-event` advisory
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/index.test.ts` `advises on an unknown Cursor hooks event key` fails on `runPreflight` returning no `cursor-hooks-unknown-event` advisory for a `.cursor/hooks.json` holding `sessionStop`
    - `.bkit/core/engine/checks/before/index.test.ts` `no advisory when every Cursor hooks key is documented` fails on its control file (the same keys plus `sessionStop`) raising no advisory, so the absence it asserts for the documented keys, `afterFileEdit` included, is not yet tied to the detector

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Update docs, ledgers and mirrors, then dogfood on scratch consumers
  - **UPDATE:** `.bkit/core/.bkit/install.md`: the keyed-shape example shows the current shape without `sessionStop`; the retired-list sentence covers the registered `.cursor/hooks.json` hook-command row the way it covers the other hook rows (no object entry, no deep equality)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: every sentence that says Cursor runs or loads no bkit hook, or that names the `sessionStop` gap (the Guardrails intro's "One Cursor gap leaves the hook unloaded", the `Owner answers` row, the Cursor live-check rows and Cursor's row in the owner-answer verification record), states as current behaviour that Cursor loads the shipped `.cursor/hooks.json` [check this first]
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the `Guardrails` row's clause "Cursor runs no bkit hook while `.cursor/hooks.json` names `sessionStop`" is removed, so the row states Cursor's current guard behaviour
  - **UPDATE:** `docs/deferrals.jsonl`: close `1198-cursor-hooks-sessionstop-event-unknown` with `bkit ledgers append`
  - **UPDATE:** `.cursor/hooks.json`: run `pnpm build && git add dist/`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade`, which rewrites it (with `.bkit/install.md` and `.bkit/providers.md`); never edit it by hand
  - **READ:** `docs/security.md`: § Trust boundaries (CLI and project hooks row)
  - **READ:** `docs/technology.md`: § Build & Output
  - dogfood `node dist/cli.js install` and `node dist/cli.js upgrade` (from a copy of the `da97be38` file) in fresh scratch consumers, and read each written `.cursor/hooks.json` on disk
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** the `.cursor/hooks.json` written in both scratch consumers holds only documented Cursor event keys and no `sessionStop`, `bkit check` raises no `cursor-hooks-unknown-event` advisory there, `.cursor/hooks.json` in this repo has no `sessionStop` key, and `git grep -n sessionStop -- .bkit/shared .bkit/core` prints only the migration entry, the advisory text, their tests and the generic merge data in `write.test.ts`, and `git grep -n -i "runs no bkit hook\|sessionStop" -- .bkit/core/.bkit` prints no Cursor claim
  - **TEST FIRST:** n/a — docs, ledger, mirrors and an on-disk dogfood; the code is covered by Tasks 1-3

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Record the live Cursor checks as one deferral for the owner's own use (owner decision, 2026-12-24, "Q126 D") — gaps carried by TASK 6
  - **UPDATE:** `docs/deferrals.jsonl`: append ONE deferral row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), `reason` from `.bkit/jsonl.md` § Deferral Reason, covering both live Cursor checks: Task 4's IDE `Customize → Hooks` listing of the 7 bkit hooks plus the `git push --force` hard deny, and the six owner-answer probes from [#1282 comment 7879524096](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096) in Cursor IDE and CLI, in a managed run and a plain chat, also under **Run Everything**. Its `references` name `719-live-checks-deferred-to-owner-use` and [Q126](https://github.com/cbartens/bkit/issues/1289#issuecomment-8036923555)
  - **READ:** `.bkit/core/.bkit/providers.md`: Cursor's row in the owner-answer verification record (§ Guardrails) reads `not run`, and the parity test that compares it with the guard passes
  - **READ:** `.bkit/core/hooks/guardrails-tiers.js`: `ownerPromptGap` keeps refusing the owner-answer command on Cursor in a managed run; this task does not change the file
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `docs/deferrals.jsonl` holds the one deferral row, `git diff` against the group start shows no change to `.bkit/core/hooks/guardrails-tiers.js`, and the providers parity test passes
  - **TEST FIRST:** n/a — ledger row only; the refusal and prompt logic are tested in #1234

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Write the deferral row for the live Cursor checks

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Write the one deferral row for the live Cursor checks (carries Task 5's verify gap, decision pause 2)
  - **UPDATE:** `docs/deferrals.jsonl`: append ONE deferral row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom). Its `reason` comes from `.bkit/jsonl.md` § Deferral Reason, and its `description` names what blocks the checks: they need a person at Cursor's approval card. The row covers both live Cursor checks: Task 4's IDE `Customize → Hooks` listing of the 7 bkit hooks plus the `git push --force` hard deny, and the six owner-answer probes from [#1282 comment 7879524096](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096) in Cursor IDE and CLI, in a managed run and a plain chat, also under **Run Everything**. Its `references` name `1289`, `719-live-checks-deferred-to-owner-use` and [Q126](https://github.com/cbartens/bkit/issues/1289#issuecomment-8036923555)
  - **READ:** `.bkit/jsonl.md`: § Write Idiom and § Deferral Reason
  - **READ:** `.bkit/core/hooks/guardrails-tiers.js`: `ownerPromptGap` keeps refusing the owner-answer command on Cursor in a managed run; this task does not change the file
  - **DEPENDS ON:** 5
  - **DONE WHEN:** `grep -n "719-live-checks" docs/deferrals.jsonl` prints exactly one row whose `references` also name Q126, `git diff` against the group 1 start shows no change to `.bkit/core/hooks/guardrails-tiers.js`, and the providers parity test passes
  - **TEST FIRST:** n/a — ledger row only; the refusal and prompt logic are tested in #1234

<!-- bkit:task 6 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 7 start -->

- [x] **TASK 7:** A `.cursor/hooks.json` from a pull request or a third-party repo names an event key holding line breaks, and `bkit check` copies it raw into `.bkit/advisories.md`, forging a separate blocker-severity advisory with its own `**Action:**` line under the "INSTRUCTIONS FOR AN AI AGENT" banner
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/before/files.ts:226` · **Round:** 1
  - **DONE WHEN:** every key `detectCursorHooksUnknownEvent` names in `detect` and `action` passes through `oneLine` from `.bkit/core/engine/shared/text.ts` with a length cap, so `renderAdvisoriesMarkdown` over the finding for a key holding line breaks, C0/C1 control characters or U+2028/U+2029 yields exactly one `## ` heading and one `**Action:**` line, and both existing Cursor event-key tests still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/index.test.ts` `keeps an unknown Cursor hooks event key with line breaks on one line of the advisory` fails on the `cursor-hooks-unknown-event` detect and action text holding a line break, so `renderAdvisoriesMarkdown` emits a second `## ` heading and a second `**Action:**` line

<!-- bkit:task 7 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** A `.cursor/hooks.json` from a pull request or a third-party repo names hundreds of unknown `hooks` keys, and `detectCursorHooksUnknownEvent` lists every one of them in both the `detect` and the `action` text with no count cap, so the 80-character per-key cap no longer bounds the attacker text that `bkit check` / `bkit install` / `bkit upgrade` print in the checklist and write to `.bkit/advisories.md` under its "INSTRUCTIONS FOR AN AI AGENT" banner
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/before/files.ts:227` · **Round:** 2
  - **DONE WHEN:** `detectCursorHooksUnknownEvent` names at most a fixed number of unknown keys (for example the first 5, as `detectTier2JsonDrift` does) and states how many more there are, so its `detect` and `action` text stay under a fixed length for any number and length of keys; the three existing `runPreflight — Cursor hooks event keys` tests still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/index.test.ts` `caps the unknown Cursor hooks event keys the advisory names` fails on the `cursor-hooks-unknown-event` `detect` and `action` text for 200 distinct unknown 1,000-character keys naming all 200 keys, so each text is longer than 1,200 characters

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [ ] **TASK 9:** A `.cursor/hooks.json` key that is a documented event plus a trailing space, tab, byte-order mark or non-breaking space (a copy-paste slip, or a key planted by a PR or third-party repo such as `beforeShellExecution` plus a tab) prints after `oneLine` trimming as the bare documented name, so the advisory reports `beforeShellExecution` (the event bkit's shell guard runs under) as unknown and tells the agent to rename or remove it
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/before/files.ts:227` · **Round:** 2
  - **DONE WHEN:** every key the `cursor-hooks-unknown-event` advisory prints differs from every `CURSOR_HOOK_EVENTS` name. A key with whitespace, a byte-order mark or a control character at either end prints with that character shown (for example quoted and JSON-escaped, `"beforeShellExecution\t"`), so no printed name equals a documented event. The three existing `runPreflight — Cursor hooks event keys` tests still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/index.test.ts` `names a Cursor hooks key that trims to a documented event in a form unlike the event` fails on the `detect` text for the key `beforeShellExecution` plus a trailing tab containing `` `beforeShellExecution` `` exactly
    - `.bkit/core/engine/checks/before/index.test.ts` `names a Cursor hooks key with a leading non-breaking space in a form unlike afterFileEdit` fails on the `detect` text for the key U+00A0 plus `afterFileEdit` containing `` `afterFileEdit` `` exactly

<!-- bkit:task 9 end -->
<!-- bkit:group 4 end -->
