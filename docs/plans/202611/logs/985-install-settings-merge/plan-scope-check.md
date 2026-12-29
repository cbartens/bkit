Verdict: PASS
Failures: 0
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

None

## OPTIONAL

- **The planned reporting would name only one OpenCode key per value, and no planned test would notice.** `reportRetiredSettingsEntries` removes duplicate findings by `e.value` alone, so once every OpenCode map-key row has the value `"ask"` or `"deny"`, a file holding many retired keys gets one advisory entry and one `removed` line per value, not one per key. Task 2 changes how a map-key finding is named, but it does not change the duplicate key to `file` + `path` + `key` + `value`. Every planned OpenCode test (Task 2 TEST FIRST, the Task 3 five-host cases, the Concrete Example) seeds a single retired key, so the collapse would pass the build. Fix: add an UPDATE line to Task 2 for the duplicate key, and seed two retired keys with the same value (`"curl *": "ask"` and `"wget *": "ask"`) in `a real run names each key it removed` and in the dry-run advisory case. Also state the wording of the edited-key warning for map keys: the current text says "starts like the retired entry", which does not describe a key whose value changed.
  **Location:** `docs/plans/202611/logs/985-install-settings-merge/plan-v1-draft.md` § Agent Execution Runbook, TASK 2
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/install/write.ts:736` (`new Map(found.retired.map((e) => [e.value, e]))`), `:757-759` (edited warning text); plan Process Sketch line 1 ("naming each retired entry"); plan Concrete Example seeds only `"curl *": "ask"`

- **The rule that an injected map-key row must throw is checked only in DONE WHEN, not in TEST FIRST.** Derived Test Matrix row "A caller-supplied list with an unregistered map-key row throws and removes nothing" is new behaviour: today all OpenCode rows share the same path and value, so a guard that compares only `file`/`path`/`value` would let an unregistered key through. That makes it a real red-first test. Task 1 names `throws on an injected map-key row the list does not register` only in DONE WHEN. Fix: move it into Task 1 TEST FIRST. Task 1 would then hold 5 tests in 1 file, which is within the caps.
  **Location:** `docs/plans/202611/logs/985-install-settings-merge/plan-v1-draft.md` § Derived Test Matrix row 4; TASK 1 DONE WHEN / TEST FIRST
  **Confidence:** likely
  **Evidence:** plan TASK 1 `UPDATE` lines for `REGISTERED_RETIRED_ENTRIES` and `assertRetirableEntry`; Security & Privacy ("`assertRetirableEntry` ... now for map-key rows too")

- **The Derived Test Matrix has no row for some new edge cases.** The following Edge Cases rows describe behaviour this plan introduces, but no test row covers them: "A retired OpenCode key holding an object or another non-matching value: kept; only an exact value match is removed" (the new deep-equality match, which Security & Privacy also relies on), and "The file already holds the whole template (contained): the retired entry is still removed, and key and entry order stay as they are" for `.opencode/opencode.json` and moved hooks (today it is tested for Claude only). Fix: add one Unit row for each to Task 1 / Task 3 in `.bkit/core/engine/install/write.test.ts`, or mark them as covered by an existing test that is named.
  **Location:** `docs/plans/202611/logs/985-install-settings-merge/plan-v1-draft.md` § Edge Cases, § Derived Test Matrix
  **Confidence:** likely
  **Evidence:** plan Edge Cases rows 4 and 11 against Derived Test Matrix rows 1-16

- **The open questions name identifiers before giving their plain-English reasons, and Q1 is routed to the wrong person.** Both `Recommended` lines open with `Decision order` step numbers and a ledger key (`787-mergemanagedjson-cannot-retire-shipped-list-entries-accepted`) instead of first saying in plain English why A is better. Q2 option B names `~/.config/opencode/opencode.json` before it says what the option does. Q1 decides how to read the owner's scope item "consolidate ... into one clean, extensible mechanism", but it says "Left open for the orchestrator". Fix: put the plain-English reason first in each `Recommended` line, describe Q2 B before naming the file, and say that Q1 is the owner's to answer, because scope changes are owner-only.
  **Location:** `docs/plans/202611/logs/985-install-settings-merge/plan-v1-draft.md` § Open Questions & Assumptions, Q1 and Q2
  **Confidence:** likely
  **Evidence:** plan lines 195, 199, 200; `plan-input-1.md` § Scope revision (owner, 2026-12-19)

- **What the OpenCode report passes as `derivedKeep` is not stated.** `reportRetiredSettingsEntries` requires a `derivedKeep` argument. Task 2 limits `keepRemovedGrantAdvice` to `.claude/settings.json`, but it does not say what `reconcileOpencodeJson` and the moved-hook path pass (an empty list). Fix: state it in the Task 2 and Task 3 UPDATE lines so the signature change can be checked.
  **Location:** `docs/plans/202611/logs/985-install-settings-merge/plan-v1-draft.md` § Architecture & Component Changes, `[MODIFY] .bkit/core/engine/install/modules/opencode.ts`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/install/write.ts:729-735`

## OUT OF SCOPE

- **Revoking the derived OpenCode `curl` / `wget` allow globs.** These globs share the `.opencode/opencode.json` `permission.bash` surface that this plan moves onto the one list. They are never revoked when a domain is dropped, which is the same "a shipped grant stays forever" problem. The Suggested Scope Expansion section does not list it. Deferral `381-opencode-bash-grants-never-revoked` (TRIAGED, MEDIUM) says it needs a provenance record, not a fixed list, so it stays a separate issue. List it in Suggested Scope Expansion for the owner.
  **Evidence:** `docs/plans/202611/logs/985-install-settings-merge/related-deferrals.md` line 8
