# Brief: group 4 — Challenge round 2 findings (tests)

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
- A fresh install and an upgrade from the old shape both write a `.cursor/hooks.json` whose every event key is a documented Cursor event. The live Cursor IDE check that `Customize → Hooks` lists all 7 bkit hooks is left to the owner's own use, recorded as one deferral row (owner, 2026-12-24).
- The guard keeps refusing the owner-answer command on Cursor in a managed run, and Cursor's row in the owner-answer verification record says `not run`. The live re-test in Cursor IDE and CLI is left to the owner's own use, in the same deferral row (owner, 2026-12-24).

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

- Group 1: Ship only documented Cursor events, migrate upgraded consumers and re-test owner answers — done
  - TASK 1: Pin Cursor's event list and fix the template — done
  - TASK 2: Migrate bkit's `sessionStop` echo entry on upgrade (owner-confirmed) — done
  - TASK 3: Report unknown Cursor event keys in `bkit check` — done
  - TASK 4: Update docs, ledgers and mirrors, then dogfood on scratch consumers — done
  - TASK 5: Record the live Cursor checks as one deferral for the owner's own use (owner decision, 2026-12-24, "Q126 D") — gaps carried by TASK 6 — done
- Group 2: Write the deferral row for the live Cursor checks — done
  - TASK 6: Write the one deferral row for the live Cursor checks (carries Task 5's verify gap, decision pause 2) — done
- Group 3: Challenge round 1 findings — done
  - TASK 7: A `.cursor/hooks.json` from a pull request or a third-party repo names an event key holding line breaks, and `bkit check` copies it raw into `.bkit/advisories.md`, forging a separate blocker-severity advisory with its own `**Action:**` line under the "INSTRUCTIONS FOR AN AI AGENT" banner — done
- Group 4: Challenge round 2 findings — this group
  - TASK 8: A `.cursor/hooks.json` from a pull request or a third-party repo names hundreds of unknown `hooks` keys, and `detectCursorHooksUnknownEvent` lists every one of them in both the `detect` and the `action` text with no count cap, so the 80-character per-key cap no longer bounds the attacker text that `bkit check` / `bkit install` / `bkit upgrade` print in the checklist and write to `.bkit/advisories.md` under its "INSTRUCTIONS FOR AN AI AGENT" banner — open
  - TASK 9: A `.cursor/hooks.json` key that is a documented event plus a trailing space, tab, byte-order mark or non-breaking space (a copy-paste slip, or a key planted by a PR or third-party repo such as `beforeShellExecution` plus a tab) prints after `oneLine` trimming as the bare documented name, so the advisory reports `beforeShellExecution` (the event bkit's shell guard runs under) as unknown and tells the agent to rename or remove it — open

## The work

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

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit check` advisory for an unknown Cursor event key; none for documented keys | Unit | `.bkit/core/engine/checks/before/index.test.ts` | 3 |
| keeps an unknown Cursor hooks event key with line breaks on one line of the advisory | Unit | `.bkit/core/engine/checks/before/index.test.ts` | 7 |
| caps the unknown Cursor hooks event keys the advisory names | Unit | `.bkit/core/engine/checks/before/index.test.ts` | 8 |
| names a Cursor hooks key that trims to a documented event in a form unlike the event | Unit | `.bkit/core/engine/checks/before/index.test.ts` | 9 |
| names a Cursor hooks key with a leading non-breaking space in a form unlike afterFileEdit | Unit | `.bkit/core/engine/checks/before/index.test.ts` | 9 |

## Deviations

Run instructions from the managed-run manager (issue #1289, 24 Dec):
- Do NOT edit `.bkit/core/hooks/guardrails-tiers.js`. The owner answered Q126 D: the conditional `ownerPromptGap` edit is not made.
- Approved sensitive-file changes are exactly the four listed under the plan's `Sensitive-file changes`. Any other sensitive file: stop and log it BLOCKED.
- No live Cursor IDE or CLI checks run in this build. The owner answered Q126 D: they are one deferral row, left to the owner's own use.
