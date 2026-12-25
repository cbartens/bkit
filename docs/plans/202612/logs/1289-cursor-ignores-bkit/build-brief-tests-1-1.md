# Brief: group 1 — Ship only documented Cursor events, migrate upgraded consumers and re-test owner answers (tests)

Plan: Cursor ignores every bkit hook Implementation Plan

## Why and what

### Context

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

### Narrative

Field testing Cursor for #1282 found that Cursor runs none of bkit's hooks: the shipped `.cursor/hooks.json` registers one hook under `sessionStop` (`.bkit/shared/.cursor/hooks.json:7`), an event Cursor does not have, and Cursor IDE `3.35.11` then loads 0 hooks from the file. After the one-line rename `"sessionStop"` → `"sessionEnd"`, all 7 hooks loaded and `git commit --no-verify`, `git push --force` and `bkit manage end` were hard-denied by `.cursor/hooks/bkit-guardrails.cjs`. Cursor's hooks page (https://cursor.com/docs/agent/hooks) lists 21 events and `sessionStop` is not one of them.

A template fix alone does not reach consumers: `writeTier2JsonContained` keeps every consumer key outside the template, `pruneMovedBkitHooks` (`.bkit/core/engine/install/write.ts:309`) moves only `bkit-*.cjs|js|sh` commands, and `RETIRED_SETTINGS_ENTRIES` (`write.ts:599`) retires only string entries. So an upgrade migration retires bkit's exact echo entry under `hooks.sessionStop` (owner-confirmed 2026-12-20; it rewrites 1 file in this repo, `.cursor/hooks.json`), and `bkit check` reports any `.cursor/hooks.json` event key Cursor does not know.

### Success Criteria

- Every key under `hooks` in `.bkit/shared/.cursor/hooks.json` is on Cursor's documented event list, and a unit test fails when one is not.
- `bkit upgrade` on a consumer file that holds bkit's `sessionStop` echo entry leaves no `sessionStop` key, keeps every consumer-added hook, and runs as a no-op the second time.
- `bkit check` reports any `.cursor/hooks.json` event key that Cursor does not know, with the fix written in the advisory.
- In a live Cursor IDE, `Customize → Hooks` lists all 7 bkit hooks from `.cursor/hooks.json` after a fresh install and after an upgrade from the old shape.
- In a live Cursor IDE, the owner-answer command never runs silently: it is refused in a managed run and raises an approval prompt in a plain chat (owner-added re-test, 2026-12-20).

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| The two `preToolUse` hooks (`Read\|TabRead`, `Write\|Delete`) fail on Grok because "its matcher never takes Shell". | `Exempt`: a Grok Build finding from the same comments | #1283 |
| `cursor_hook_entries` defaults to false, so Grok runs no Cursor hook entries unless it is turned on. | `Exempt`: a Grok Build finding; a Task 5 CLI failure from it goes to #1283 as a comment | #1283 |
| `.cursor/agents` does not load. | `Exempt`: a Grok Build finding from the same comments | #1283 |

### Sensitive-file changes

**Sensitive-file changes:** Approved by the owner (by: owner, via: manager, 2026-12-20): "yes approve both sensitive-file changes" (the two `hooks.json` changes), then "yes confirm the whole #1289 section" (the two `checks/before` changes, the breaking change and both names). The approval covers exactly these four changes:

## Where it fits

- Group 1: Ship only documented Cursor events, migrate upgraded consumers and re-test owner answers — this group
  - TASK 1: Pin Cursor's event list and fix the template — open
  - TASK 2: Migrate bkit's `sessionStop` echo entry on upgrade (owner-confirmed) — open
  - TASK 3: Report unknown Cursor event keys in `bkit check` — open
  - TASK 4: Update docs, ledgers and mirrors, then check live in Cursor — no tests to write (code step still open)
  - TASK 5: Re-test owner answers on Cursor once the hooks load (owner-added, 2026-12-20) — no tests to write (code step still open)

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Pin Cursor's event list and fix the template
  - **UPDATE:** `.bkit/core/engine/install/manifest.ts`: export `CURSOR_HOOK_EVENTS`, the 21 events from https://cursor.com/docs/agent/hooks, with the URL in a comment, next to `CURSOR_MANIFEST` [check this first]
  - **UPDATE:** `.bkit/core/engine/install/modules/cursor.ts`: re-export `CURSOR_HOOK_EVENTS` from `../manifest.js`
  - **UPDATE:** `.bkit/shared/.cursor/hooks.json`: rename `sessionStop` to `sessionEnd` (owner decision, Open Questions)
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: in `describe("cursor-v1-schema")` (lines 2057-2069), replace the `sessionStop` assertion with "every `hooks` key is in `CURSOR_HOOK_EVENTS`"
  - **UPDATE:** `.bkit/core/engine/install/write.integration.test.ts`: in `describe("cursor-v1-schema sanity")` (lines 82-94), replace the `sessionStop` assertion with "every `hooks` key is in `CURSOR_HOOK_EVENTS`"
  - **READ:** `.bkit/core/engine/install/write.test.ts`: lines 1119 and 1236 use `sessionStop` as generic merge data and stay unchanged
  - **READ:** `docs/architecture.md`: § Package boundaries and § Install Lifecycle (Three Phases)
  - **DONE WHEN:** both tests below pass, `.bkit/shared/.cursor/hooks.json` has a `sessionEnd` key and no `sessionStop` key, and `git grep -n sessionStop -- .bkit/shared .bkit/core/engine` prints only `write.test.ts:1119` and `:1236`
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `every hooks key of the shipped Cursor template is a documented Cursor event` fails on the shipped template holding the undocumented `sessionStop` key
    - `.bkit/core/engine/install/write.integration.test.ts` `every hooks key of the installed Cursor template is a documented Cursor event` fails on the template holding the undocumented `sessionStop` key

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Migrate bkit's `sessionStop` echo entry on upgrade (owner-confirmed)
  - **UPDATE:** `RetiredSettingsEntry` in `.bkit/core/engine/install/write.ts`: `value` accepts an object entry as well as a string
  - **UPDATE:** `assertRetirableEntry` in `.bkit/core/engine/install/write.ts`: accepts the registered `hooks.sessionStop` object entry
  - **UPDATE:** `findRetiredSettingsEntries` in `.bkit/core/engine/install/write.ts`: matches an object entry by exact deep equality
  - **UPDATE:** `pruneRetiredSettingsEntries` in `.bkit/core/engine/install/write.ts`: removes an object entry by exact deep equality, and drops the key whose array the prune empties for that entry
  - **UPDATE:** `RETIRED_SETTINGS_ENTRIES` in `.bkit/core/engine/install/write.ts`: add `{ file: ".cursor/hooks.json", path: "hooks.sessionStop", value: { command: "echo '[bkit] session stopped'" } }` with its release range (`2.0.0`-`6.3.0`)
  - **UPDATE:** `reportRetiredSettingsEntries` in `.bkit/core/engine/install/write.ts`: prints one retired-entry line for the new entry
  - **UPDATE:** `keepRemovedGrantAdvice` in `.bkit/core/engine/install/write.ts`: gives the `.claude/settings.local.json` keep-advice only for `.claude/settings.json` entries
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: the count in `retired settings list holds the 12 earlier entries plus every v6.2.0 shipped ask and over-broad root row` (line 1613) includes the Cursor entry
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

- [ ] **TASK 3:** Report unknown Cursor event keys in `bkit check`
  - **UPDATE:** `.bkit/core/engine/checks/before/files.ts`: next to `detectTier2JsonDrift`, a detector importing `CURSOR_HOOK_EVENTS` from `../../install/manifest.js` that returns one advisory (id `cursor-hooks-unknown-event`) naming each `hooks` key in `.cursor/hooks.json` that is not in `CURSOR_HOOK_EVENTS`, whose `action` says inline: "Cursor refuses the whole `.cursor/hooks.json` while it names an unknown event, so no bkit hook runs. Rename `{key}` to a documented event (`sessionStop` → `sessionEnd`) or remove it."
  - **UPDATE:** `runPreflight` in `.bkit/core/engine/checks/before/index.ts`: call the detector after the JSON drift loop (line 123), and add `CURSOR_HOOK_EVENTS` to the allow-list comment at the top
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the tests below pass, and `runPreflight` on a `.cursor/hooks.json` holding `afterFileEdit` and the shipped keys returns no `cursor-hooks-unknown-event` advisory
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/index.test.ts` `advises on an unknown Cursor hooks event key` fails on `runPreflight` returning no `cursor-hooks-unknown-event` advisory for a `.cursor/hooks.json` holding `sessionStop`
    - `.bkit/core/engine/checks/before/index.test.ts` `no advisory when every Cursor hooks key is documented` fails on its control file (the same keys plus `sessionStop`) raising no advisory, so the absence it asserts for the documented keys, `afterFileEdit` included, is not yet tied to the detector

<!-- bkit:task 3 end -->

### Derived Test Matrix rows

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

## Deviations

Run instructions from the managed-run manager (issue #1289, 24 Dec):
- Do NOT edit `.bkit/core/hooks/guardrails-tiers.js`, and do NOT edit the plan's Task 5 text. An owner decision on lifting Cursor's managed-run refusal of the owner answer is still open (Q97, https://github.com/cbartens/bkit/issues/1289#issuecomment-8029459361); only the manager can relay the answer.
- Approved sensitive-file changes are exactly the four listed under the plan's `Sensitive-file changes`. Any other sensitive file: stop and log it BLOCKED.
- Tasks 4 and 5 hold live checks in the Cursor IDE and CLI. Do every non-live part (code, docs, ledgers, build, upgrade, scratch-consumer dogfood on disk). For each live IDE/CLI check you cannot drive yourself, log it as pending with the exact steps and scratch-consumer absolute paths, so the orchestrator can run them or hand them to the owner.
