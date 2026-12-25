Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A `.cursor/hooks.json` from a pull request or a third-party repo names hundreds of unknown `hooks` keys, and `detectCursorHooksUnknownEvent` lists every one of them in both the `detect` and the `action` text with no count cap, so the 80-character per-key cap no longer bounds the attacker text that `bkit check` / `bkit install` / `bkit upgrade` print in the checklist and write to `.bkit/advisories.md` under its "INSTRUCTIONS FOR AN AI AGENT" banner
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/before/files.ts:227` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/checks/before/files.ts:227` joins every entry of `unknown` (`files.ts:225`, all of `Object.keys(hooks)` minus the 21 events) with no `slice`, while `detectTier2JsonDrift` caps its list at `files.ts:200` (`.slice(0, 5)`); the bound `toBeLessThan(1200)` at `.bkit/core/engine/checks/before/index.test.ts:251` holds for its one ~570-character key (`index.test.ts:245`) with or without the 80 cap, so neither cap is tested
  - **DONE WHEN:** `detectCursorHooksUnknownEvent` names at most a fixed number of unknown keys (for example the first 5, as `detectTier2JsonDrift` does) and states how many more there are, so its `detect` and `action` text stay under a fixed length for any number and length of keys; the three existing `runPreflight — Cursor hooks event keys` tests still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/index.test.ts` `caps the unknown Cursor hooks event keys the advisory names` fails on the `cursor-hooks-unknown-event` `detect` and `action` text for 200 distinct unknown 1,000-character keys naming all 200 keys, so each text is longer than 1,200 characters

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A consumer hand-edits `.cursor/hooks.json` and leaves a trailing space or tab in a key (`"sessionEnd "`), Cursor refuses the whole file, and the advisory, after `oneLine` trims the key, reports `` `sessionEnd` `` (a documented event) as the unknown one and tells the consumer to rename it, so the one signal that the guard hooks are off points at the wrong problem
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/before/files.ts:227` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/checks/before/files.ts:227` passes the raw key to `oneLine`, which folds tabs and other control characters to spaces and trims both ends (`.bkit/core/engine/shared/text.ts:43`), so `"sessionEnd "`, `" sessionEnd"` and `"sessionEnd\t"` all print as `` `sessionEnd` ``; before the round 2 change the trailing space stayed visible inside the backticks
  - **DONE WHEN:** each key the advisory names is shown in a form that keeps leading and trailing whitespace and control characters visible while staying on one capped line (for example `oneLine(JSON.stringify(k), 80)`), so a key that differs from a documented event only by them never prints as that event's bare name; the three existing `runPreflight — Cursor hooks event keys` tests still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/index.test.ts` `shows the whitespace of an unknown Cursor hooks key that trims to a documented event` fails on the `detect` text for the key `"sessionEnd "` naming `` `sessionEnd` `` with no sign of the trailing space

<!-- bkit:task 2 end -->
