# Brief: group 3 — Challenge round 1 findings (tests)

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
- Group 3: Challenge round 1 findings — this group
  - TASK 7: A `.cursor/hooks.json` from a pull request or a third-party repo names an event key holding line breaks, and `bkit check` copies it raw into `.bkit/advisories.md`, forging a separate blocker-severity advisory with its own `**Action:**` line under the "INSTRUCTIONS FOR AN AI AGENT" banner — open

## The work

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** A `.cursor/hooks.json` from a pull request or a third-party repo names an event key holding line breaks, and `bkit check` copies it raw into `.bkit/advisories.md`, forging a separate blocker-severity advisory with its own `**Action:**` line under the "INSTRUCTIONS FOR AN AI AGENT" banner
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/before/files.ts:226` · **Round:** 1
  - **DONE WHEN:** every key `detectCursorHooksUnknownEvent` names in `detect` and `action` passes through `oneLine` from `.bkit/core/engine/shared/text.ts` with a length cap, so `renderAdvisoriesMarkdown` over the finding for a key holding line breaks, C0/C1 control characters or U+2028/U+2029 yields exactly one `## ` heading and one `**Action:**` line, and both existing Cursor event-key tests still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/index.test.ts` `keeps an unknown Cursor hooks event key with line breaks on one line of the advisory` fails on the `cursor-hooks-unknown-event` detect and action text holding a line break, so `renderAdvisoriesMarkdown` emits a second `## ` heading and a second `**Action:**` line
<!-- bkit:task 7 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit check` advisory for an unknown Cursor event key; none for documented keys | Unit | `.bkit/core/engine/checks/before/index.test.ts` | 3 |
| keeps an unknown Cursor hooks event key with line breaks on one line of the advisory | Unit | `.bkit/core/engine/checks/before/index.test.ts` | 7 |

## Deviations

Run instructions from the managed-run manager (issue #1289, 24 Dec):
- Do NOT edit `.bkit/core/hooks/guardrails-tiers.js`. The owner answered Q126 D: the conditional `ownerPromptGap` edit is not made.
- Approved sensitive-file changes are exactly the four listed under the plan's `Sensitive-file changes`. Any other sensitive file: stop and log it BLOCKED.
- No live Cursor IDE or CLI checks run in this build. The owner answered Q126 D: they are one deferral row, left to the owner's own use.
