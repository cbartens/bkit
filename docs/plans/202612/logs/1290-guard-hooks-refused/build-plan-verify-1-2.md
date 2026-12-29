Verdict: FAIL
Failures: 7
Fixable: true
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-1-1.md` (attempt 1): FAIL, 6 gaps, Tasks 2, 4. Its two `Fixable: true` code/doc gaps were closed by `build-plan-gaps-remediate-1-1-log.md`, which this attempt confirms: the heading is now `### Subagent payload probes` with no issue number (source and `.bkit/providers.md` mirror match), and `isHostPlanFile` in `.bkit/core/hooks/gateguard-engine.js` now refuses the Claude exemption only for a hook under `.cursor/` or named `cursor.*`, not for any "cursor" substring in the path. Its three `Fixable: false` gaps (Task 1 Antigravity and Cursor probes, Task 5 DONE WHEN) are unchanged, because no owner decision has been recorded since.

## Notes

- Judged against `build-diff-1-2.md` (group diff through commit `4879a662b`, plan-gaps-remediate group 1 attempt 1). No `bkit-text-ceiling.json` change in the group (`git diff e8ed56870 HEAD --stat -- '**/bkit-text-ceiling.json'` is empty).
- Checks run in this verify: `pnpm bkit:test:file` on `readguard-parity.integration.test.ts`, `guardrails-antigravity.integration.test.ts`, `guardrails-tiers.test.ts`, `guardrails-tiers.integration.test.ts`, `guardrails-parity.integration.test.ts`, `guardrails-cursor.integration.test.ts`, `gateguard-claude.integration.test.ts`, `gateguard-parity.integration.test.ts`, `gateguard-cursor.integration.test.ts`, `gateguard-opencode.test.ts` and `codex-hook-commands.integration.test.ts`: 11 files, 1052 tests passed, exit 0, no lock wait. Every planned `TEST FIRST` test that exists passes.
- Task 2: `secretFileKind` and its helpers are defined only in `.bkit/core/hooks/shell-lex.js` among sources (`git grep -l 'function secretFileKind'`; the other hits are generated mirrors). `repeatReadAdvice` skips `env` and `key` targets before the read log. Not satisfied only because the DONE WHEN `.env.example` repeat case does not exist (gap above).
- Task 3: Claude's exemption works and both planned tests pass. Antigravity was left unchanged, as the task's own conditional branch directs; the missing path is carried by the Task 1 gap. Not satisfied only because the DONE WHEN test `other out-of-repo edits are still held once` does not exist (its behaviour is asserted inside the planned test).
- Task 4: `decideShell` in `.bkit/core/.codex/hooks/bkit-guardrails.cjs` uses `dedupKey(payload.session_id, payload.agent_id)`; header comments, the renamed readguard-parity test and the providers.md places are updated. Not satisfied only because the DONE WHEN test `the parent's identical retry still runs` does not exist (its behaviour is the last assertion of the planned test). Attempt 1 judged Task 4 satisfied without checking that name.
- Test-first audit (`build-tests-green-1-2.md`, Enforced: true): its one gap (Task 5 not-green) is logged with its `Fixable: true` unchanged. Already landed: Task 4 `readguard-parity.integration.test.ts` "a Codex subagent's read log is separate from its parent's" and `gateguard-parity.integration.test.ts` "a Codex subagent gets its own first-edit checklist", accepted by the tests step because the Codex ReadGuard and GateGuard hooks already keyed on `agent_id`. Unproven: Task 5 `guardrails-cursor.integration.test.ts` "a subagent's first cat .env is held after the parent's hold" (the owner answers it at the end of the build). No Taken over or Updated tests sections.
- Decision records: `build-decision-1-1.md` is the plan-review acceptance (Q149 A, Q150 A sensitive-file approval). It does not settle the missing Antigravity and Cursor probes, so those stay `Fixable: false`.
- The plan has no `Documentation Updates` section; docs/testing.md rows belong to Task 6 (group 2). No new error path was added (the hooks stay fail-open), so `docs/observability.md` does not apply.
- Out-of-scope find, not a gap: `.bkit/core/hooks/guardrails-read.js:4` still says it "Needs `secretFileKind` from `guardrails-tiers.js` above it"; the file is not on the approved sensitive-file list. It needs owner approval to correct, or can be folded into Task 6.

## Identified Gaps Log

TASK 1: `.bkit/core/.bkit/providers.md` — still no Antigravity App `/swarm` coordinator `plan.json` path recorded (§ Subagent payload probes row: "Not probed: it needs a person in the app"), so DONE WHEN "the three facts are recorded … with host versions" is unmet; the plan's Limits (Q29 A) send an unproven host path back for a new owner decision, and no decision record since attempt 1 makes it — Fixable: false
TASK 1: `.bkit/core/.bkit/providers.md` — still no Cursor `Task` subagent payload probe recorded (the local `cursor-agent` is Grok Build 2.0.25, not Cursor IDE), so whether a Cursor subagent shares `conversation_id` and carries a stable field is unknown; the plan's Limits send an unproven stable identity back for a new owner decision, and none has been made — Fixable: false
TASK 2: `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` — DONE WHEN names its "`.env.example` repeat case" (Derived Test Matrix row 2: a repeated `.env.example` read is still flagged on each host), but no such case exists: the file has no `.env.example` read at all (only `.env` and `id_rsa` in "a secret-file read is never logged as read"), so the example-file half of the Q29 A limit "repeat detection on example files" is untested; add a case that reads `.env.example` twice on every host in `HOSTS` and expects the repeat note on the second read — Fixable: true
TASK 3: `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` `other out-of-repo edits are still held once` — DONE WHEN names this test (Derived Test Matrix row 4), but no test of that name exists before or after the change; the behaviour is asserted only inside "plan-mode write under ~/.claude/plans is not held" (the `plans-other/x.md` sibling is held); add the named test (an outside-repo write on Claude that is not under `~/.claude/plans/` is refused once with "lies outside the repository", and its retry runs) — Fixable: true
TASK 4: `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` `the parent's identical retry still runs` — DONE WHEN names this test (Derived Test Matrix row 6), but no test of that name exists; the file holds five tests and the parent-retry check is only the last `expect` inside "a subagent's first cat .env is held after the parent's hold"; add the named test (the parent's `cat .env` is held once and its identical retry, with no `agent_id`, is not denied) — Fixable: true
TASK 5: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `a subagent's first cat .env is held after the parent's hold` — not-green — Fixable: true
TASK 5: DONE WHEN is unmet on both branches — the planned test was never written, and Task 1 did not prove that Cursor has no discriminator (Cursor was never probed; "not probed" is not "proved absent"); the task text routes this case to "stop and report for a new decision", which nobody has made — Fixable: false
