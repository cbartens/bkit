Verdict: FAIL
Failures: 6
Fixable: true
Tasks: 2, 4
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

None

## Notes

- Judged against `build-diff-1-1.md` (commit `1781bc978`, plan-execute group 1 attempt 1). No `bkit-text-ceiling.json` change in the group.
- Checks run in this verify: `pnpm bkit:test:file` on `readguard-parity.integration.test.ts`, `guardrails-antigravity.integration.test.ts`, `guardrails-tiers.test.ts`, `guardrails-tiers.integration.test.ts`, `guardrails-parity.integration.test.ts`, `gateguard-claude.integration.test.ts`, `gateguard-parity.integration.test.ts`, `gateguard-cursor.integration.test.ts`, `gateguard-opencode.test.ts` and `codex-hook-commands.integration.test.ts`: 10 files, 921 tests passed, exit 0 (no lock wait). `guardrails-cursor.integration.test.ts` passed 131/131 in `build-tests-green-1-1.md`; it was not re-run here.
- Task 2: `secretFileKind` and its helpers live only in `.bkit/core/hooks/shell-lex.js` (installed mirrors are generated renders); every hook template that splices `guardrails-tiers.js` or `readguard-engine.js` splices `shell-lex.js` before it. DONE WHEN met.
- Task 3: both planned tests and the still-pass files pass; Claude's exemption works, but the gap above makes it misfire under any hook path containing "cursor". Antigravity was left unchanged as the task's own conditional branch directs; its missing path is carried by the Task 1 gap.
- Task 4: `decideShell` in `.bkit/core/.codex/hooks/bkit-guardrails.cjs` now gets `dedupKey(payload.session_id, payload.agent_id)`, which also keys its `holdOrRetry`; ReadGuard and GateGuard header comments, the renamed readguard-parity test and the four providers.md places are updated. DONE WHEN met.
- Test-first audit (`build-tests-green-1-1.md`, Enforced: true): its one gap (Task 5 not-green) is logged with its `Fixable: true` unchanged. Already landed: Task 4 `readguard-parity.integration.test.ts` "a Codex subagent's read log is separate from its parent's" and `gateguard-parity.integration.test.ts` "a Codex subagent gets its own first-edit checklist", both accepted by the tests step because the Codex ReadGuard and GateGuard hooks already keyed on `agent_id`. Unproven: Task 5 `guardrails-cursor.integration.test.ts` "a subagent's first cat .env is held after the parent's hold" (the owner answers it at the end of the build). No Taken over or Updated tests sections.
- Decision records: `build-decision-1-1.md` is the plan-review acceptance (Q149 A, Q150 A sensitive-file approval). It does not settle the missing Antigravity and Cursor probes, so those stay `Fixable: false`.
- Out-of-scope find, not a gap: `.bkit/core/hooks/guardrails-read.js:4` still says it "Needs `secretFileKind` from `guardrails-tiers.js` above it"; the file is not on the approved sensitive-file list, so the tasks step logged it BLOCKED. It needs owner approval to correct, or can be folded into Task 6.
- Mirrors and `.bkit/version` already changed in this group's commit (the step's generate run); Task 6 still owns the checked regeneration.

## Identified Gaps Log

TASK 1: `.bkit/core/.bkit/providers.md` — no Antigravity App `/swarm` coordinator `plan.json` path is recorded (§ Subagent payload probes row: "Not probed: it needs a person in the app"), so DONE WHEN "the three facts are recorded … with host versions" is unmet; the plan's Limits (Q29 A) send an unproven host path or unavailable live check back for a new owner decision, which nobody has made — Fixable: false
TASK 1: `.bkit/core/.bkit/providers.md` — no Cursor `Task` subagent payload probe is recorded (the local `cursor-agent` is Grok Build 2.0.25, not Cursor IDE), so whether a subagent shares `conversation_id` and carries a stable field is unknown; the plan's Limits send an unproven stable identity back for a new owner decision, which nobody has made — Fixable: false
TASK 1: `.bkit/core/.bkit/providers.md` — the new heading `### Subagent payload probes (#1290)` names a tracker issue number in a shipped agent-read doc, against `.bkit/authoring.md` "No internal labels"; drop the issue number from the heading — Fixable: true
TASK 3: `isHostPlanFile` in `.bkit/core/hooks/gateguard-engine.js` — `/cursor/i.test(process.argv[1] || "")` turns the Claude plan-file exemption off whenever the installed Claude hook's path contains "cursor" anywhere (for example a consumer checkout under `~/Cursor-work/`), so Claude plan mode is still held once there; it exists only because the parity test writes the Cursor hook as `cursor.cjs` outside a `.cursor/` folder, while `gateguard-edit-payload.js` already labels a real Cursor hook "cursor" by `/[\\/]\.cursor[\\/]/`; key the check on the hook's own folder or file name instead of any "cursor" substring — Fixable: true
TASK 5: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `a subagent's first cat .env is held after the parent's hold` — not-green — Fixable: true
TASK 5: DONE WHEN is unmet on both branches — the planned test was never written, and Task 1 did not prove that Cursor has no discriminator (Cursor was never probed; "not probed" is not "proved absent"); the task text routes this case to "stop and report for a new decision", which nobody has made — Fixable: false
