Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A `.cursor/hooks.json` key that is a documented event plus a trailing space, tab, byte-order mark or non-breaking space (a copy-paste slip, or a key planted by a PR or third-party repo such as `beforeShellExecution` plus a tab) prints after `oneLine` trimming as the bare documented name, so the advisory reports `beforeShellExecution` (the event bkit's shell guard runs under) as unknown and tells the agent to rename or remove it
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/before/files.ts:227` · **Goal:** in · **Confidence:** proven · **Evidence:** `files.ts:227` prints each unknown key as `oneLine(k, 80)`, and `oneLine` folds control characters and then calls `trim()` (`.bkit/core/engine/shared/text.ts:40-43`), which also strips U+00A0 and U+FEFF; `files.ts:231-232` then put that name in `detect` and in the `Rename … or remove it` action. A scratch run of the built `dist/checks/before/files.js` over four such keys gave `detect` naming exactly `` `beforeShellExecution` ``, `` `afterFileEdit` ``, `` `sessionStart` `` and `` `sessionEnd` ``, all on `CURSOR_HOOK_EVENTS`. Before this round, the raw key printed with its stray character inside the code span, so this round's change caused the collision. An honest agent following the action can delete bkit's real guard entry. `.cursor/hooks.json` is in `JSON_DRIFT_PATHS` (`files.ts:308`), so a later `bkit check` reports the loss, but the guard stays off until someone runs `bkit install`. Success Criteria: "with the fix written in the advisory"; `docs/security.md` § Untrusted Content & Prompt Injection treats repo-supplied text as attacker-controlled
  - **DONE WHEN:** every key the `cursor-hooks-unknown-event` advisory prints differs from every `CURSOR_HOOK_EVENTS` name. A key with whitespace, a byte-order mark or a control character at either end prints with that character shown (for example quoted and JSON-escaped, `"beforeShellExecution\t"`), so no printed name equals a documented event. The three existing `runPreflight — Cursor hooks event keys` tests still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/index.test.ts` `names a Cursor hooks key that trims to a documented event in a form unlike the event` fails on the `detect` text for the key `beforeShellExecution` plus a trailing tab containing `` `beforeShellExecution` `` exactly
    - `.bkit/core/engine/checks/before/index.test.ts` `names a Cursor hooks key with a leading non-breaking space in a form unlike afterFileEdit` fails on the `detect` text for the key U+00A0 plus `afterFileEdit` containing `` `afterFileEdit` `` exactly

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A `.cursor/hooks.json` from a PR or a third-party repo holds thousands of short unknown `hooks` keys, and `bkit check` / `bkit install` / `bkit upgrade` list every one twice in `.bkit/advisories.md` and the console checklist. The 80-character cap applies to each key only, so the advisory under the "INSTRUCTIONS FOR AN AI AGENT" banner has no length limit (5,000 keys gave an 800 KB file), and attacker text of any length gets through when it is split across keys
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/before/files.ts:227` · **Goal:** unnamed-attacker · **Confidence:** proven · **Evidence:** `files.ts:227` maps every unknown key with no count cap, and `files.ts:231-232` put the full list in both `detect` and `action`. The neighbouring `askFinding` (`.bkit/core/engine/checks/after/host-permissions.ts:250-254`) shows at most 5 entries plus `(+N more)`. A scratch run of the built `dist/checks/before/files.js` and `dist/checks/after/index.js` over 5,000 unknown keys of about 76 characters gave `detect` 398,943 characters, `action` 399,065 and the rendered markdown 798,439 (one `## ` heading, one `**Action:**` line). This round closed the line-break part of the open finding, but not its limit on advisory size: 125 keys of 80 characters carry the same 10,000 characters its test case used. `docs/security.md` § Untrusted Content & Prompt Injection: repo-supplied text is attacker-controlled, and `.bkit/advisories.md` is not fenced. The plan names no attacker for this file · **Prior:** C1-3
  - **DONE WHEN:** the `cursor-hooks-unknown-event` advisory names at most a fixed number of unknown keys and says how many more there are, as `askFinding` does with 5 and `(+N more)`. Its `detect` and `action` text stay below a fixed length whatever the key count, and the three existing `runPreflight — Cursor hooks event keys` tests still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/index.test.ts` `caps how many unknown Cursor hooks keys the advisory lists` fails on the `detect` text for 200 unknown 70-character keys naming all 200 keys and running past 2,000 characters

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A `.cursor/hooks.json` from a PR or a third-party repo names a `hooks` key holding backticks, so the advisory's single-backtick code span closes early. The rest of the key then prints as plain Markdown in the `**Detect:**` and `**Action:**` lines of `.bkit/advisories.md` under the "INSTRUCTIONS FOR AN AI AGENT" banner, for example as prose an agent reads as part of the advisory, or as a remote image link that a Markdown preview fetches
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/before/files.ts:227` · **Goal:** unnamed-attacker · **Confidence:** proven · **Evidence:** `files.ts:227` wraps `oneLine(k, 80)` in single backticks, and `oneLine` leaves backticks alone (`.bkit/core/engine/shared/text.ts:37-45`). A scratch run of the built `dist/checks/before/files.js` over a key made of `x`, a backtick, a marker word, a backtick and `y` gave a `detect` text whose marker sits between two separate one-letter code spans, outside both. `inlineCodeSpan` (`.bkit/core/engine/commands/workflow/counters.ts:223`, not exported) already fences a value with a backtick run longer than any inside it. The text is one line and at most 80 characters per key, and `.bkit/advisories.md` is gitignored (`.gitignore:102`), so the effect stays local. `docs/security.md` § Untrusted Content & Prompt Injection. The plan names no attacker for this file
  - **DONE WHEN:** each key the `cursor-hooks-unknown-event` advisory prints sits in one code span whose fence is longer than any backtick run in the key, as `inlineCodeSpan` builds it. No part of a key falls outside a code span in `detect` or `action`, and the three existing `runPreflight — Cursor hooks event keys` tests still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/index.test.ts` `keeps an unknown Cursor hooks key with backticks inside one code span of the advisory` fails on the marker word of a key holding two single backticks standing outside every code span of the `detect` text, with code spans matched as a backtick run closed by a run of the same length

<!-- bkit:task 3 end -->
