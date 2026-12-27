Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 7, 8, 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Mode Group, judged against `build-diff-2-1.md`; the brief has no `Deviations`. Re-ran the four named test files in this worktree with `pnpm bkit:test:file`: 4 files, 571 tests passed, none failed or skipped. That includes every group 2 `TEST FIRST` test plus `plan-mode write under ~/.claude/plans is not held`, `a subagent's first cat .env is held after the parent's hold` and `each host exempts only its own plan file`.
- Task 7: `guardrails-read.js` changed only on line 4, now naming `shell-lex.js`, where `secretFileKind` is defined (`.bkit/core/hooks/shell-lex.js:467`). This is the change Q165 A approved.
- Task 10: `isAntigravityPlanFile` matches exactly `<app data dir>/brain/<one segment>/.system_generated/swarm/plan.json` and is called only when the host is `antigravity`. The test also shows that a sibling file under `swarm/`, another file under `brain/`, and the same path on every other host are still refused once with "lies outside the repository". Both copies of providers.md (the GateGuard row, the `tmp/` line and the probe row) now state the exemption.
- Task 11 is not satisfied (see the log below). The probe outcome itself is settled: the owner's Cursor.app evidence fits the first outcome, a stable subagent field (the subagent's own `conversation_id` / `session_id`), so the task's "hooks do not fire, stop for a new decision" branch no longer applies. Only the providers.md record is wrong. That evidence also shows the current Cursor hold key `payload.session_id || payload.conversation_id` already separates the two agents. That is for Task 12 (group 3) to act on, not this group.
- No scratch workspace or logging hook is left: the code step removed its scratchpad probe, the evidence file says the owner's workspace was deleted, and the diff does not touch `.cursor/hooks.json`.
- Test-first audit `build-tests-green-2-1.md`: Enforced true, Verdict PASS, 0 gaps, 0 unproven. Already landed: Task 7 `a repeated .env.example read is still flagged on each host` (reason given: group 1's ReadGuard skip covers only env and key files), Task 8 `other out-of-repo edits are still held once` (reason: `editTier` already exempts only `~/.claude/plans`), and Task 9 `the parent's identical retry still runs` (reason: group 1's per-agent Codex hold key already lets the parent's retry run). No gap.
- Decision record `build-decision-1-2.md` sends Q2 to Q6 to fix tasks 10, 11, 7, 8 and 9, and Q8 to Task 12. None of its answers accepts a group 2 gap.
- The plan has no `Documentation Updates` section. Group 2 adds no error paths, so `docs/observability.md` does not apply. Each of Derived Test Matrix rows 7 to 10 is a named test in its task's `TEST FIRST`, and all of them pass.
- The code step's local static gate gave up waiting for the tests lock (exit 81, then a 580s timeout). That is a lock wait, not a test failure.

## Identified Gaps Log

TASK 11: `.bkit/core/.bkit/providers.md` § Subagent payload probes (line 576, and its rendered copy `.bkit/providers.md`) records the wrong outcome: "Hooks never fired" from a `cursor-agent` 2.0.25 run whose `--help` prints "Grok Build TUI", not Cursor. The owner's Cursor.app probe (`docs/plans/202612/logs/1290-guard-hooks-refused/cursor-probe-payloads.md`, 26 December 2026) shows the hooks fire, and a `Task` subagent's `preToolUse` / `beforeShellExecution` calls carry their own `conversation_id` and `session_id` (stable across its calls), plus `parent_agent_id` (absent on the parent's calls); only `subagentStart` carries `subagent_id`. Fix: rewrite the Cursor row to that first outcome (name the stable field), with the payload evidence and the version: payloads report `cursor_version` `"headless"`, and the Cursor.app installed on this machine reads 3.36.4 (`/Applications/Cursor.app/Contents/Info.plist` `CFBundleShortVersionString`); re-render the mirror through `bkit upgrade` — Fixable: true
