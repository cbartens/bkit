Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4 (the plan has 4 groups: group 1 tasks 1-5, group 2 task 11, group 3 tasks 6-10, group 4 task 12).

## Integration Gaps

2 integration gaps, both `Fixable: true`:

1. Antigravity context roots (TASK 5 against TASKS 3 and 9). `antigravityTranscripts` in `run-facts.ts` still returns `appDataDir`, falling back to `~/.gemini/antigravity`. The close always passes that folder to `agentContextBlock`, so `listAntigravity` reads only that one root for `outcome.context`. In the same close, `modelsBlock` reads all three Antigravity roots for `outcome.models`. On an `agy` CLI or Antigravity IDE run, `outcome.models` names the chat but `outcome.context` stays absent. It also leaves a host chat-file location in `run-facts.ts`, which TASK 5's UPDATE and DONE WHEN rule out. The `chats.test.ts` location test does not catch it, because none of its patterns matches `".gemini", "antigravity"`.
2. Stale `agentContextBlock` doc comment (TASK 5 against TASK 6). The comment still says no variable names the running session on Codex, OpenCode or Cursor. TASK 6 now reads `CODEX_THREAD_ID`, `OPENCODE_SESSION_ID` and `CURSOR_CONVERSATION_ID`, and its UPDATE asked for that sentence to be rewritten. Only the `hostChat` copy was rewritten.

Checked and consistent:

- Start to close: `recordChat` writes `session` rows from `hostChat`, and `modelsBlock` reads them through `runStatusRows`. Both use the same `fp:` fingerprint formula. The engine copy is in `run-facts.ts:459` and the reader copy is in `shared/chats.ts:142`.
- Close to ledger to stats: `closeWorkflow` writes `ModelEntry[]` to `outcome.models`, and `validate` in `telemetry.ts` checks the role and source sets. `computeRunHosts` in `analysis.ts` then feeds `### Hosts and models per run` in `stats.ts`.
- Hook to engine: the hooks write `<session>.json` with `host` into `bkit-rules-advisory-<uid>`. The JS hooks use `os.tmpdir()`; the shell hooks use `${TMPDIR:-/tmp}` and `id -u`. `readHostHooks` reads the same folder. The installed `.claude/` and `.cursor/` hooks and the `.codex/`, `.opencode/` and `.agents/` hooks carry the host record.
- Harvest to shared reader: `scripts/harvest/bkit-harvest.mjs` imports `shared/chats.ts` and opens no host files itself.
- `dist/`: each changed engine file's `dist/*.js` was last changed in the same commit as its source.

## Previously Attempted

None (first holistic attempt). Group verify reports read: `build-plan-verify-1-1.md`, `build-plan-verify-1-2.md`, `build-plan-verify-2-1.md`, `build-plan-verify-2-2.md`, `build-plan-verify-3-1.md`, `build-plan-verify-3-2.md`, `build-plan-verify-4-1.md`.

## Notes

- Mode `Holistic`, attempt 1. All 12 tasks in the 4 groups were judged against the working tree at `1c028f7d2`, with `tmp/bkit-diff-1208-record-each-workflow.md` as context. That file reports partial diff coverage: it shows the 20 largest of 188 files, from base `e0c3eacc2`. The rest was read from the code.
- Tests run by the verifier:
  - `pnpm exec vitest run` on `chats.test.ts`, `run-facts.test.ts`, `lib.test.ts`, `telemetry.test.ts`, `models.test.ts`, `analysis.test.ts` and `stats.test.ts`: 7 files, 577 of 577 passed.
  - `pnpm exec vitest run` on `workflows.test.ts` and `session-rules-advisory.integration.test.ts`: 2 files, 291 of 291 passed. The run took 328 s, because another agent's full unit suite was running at the same time (load average about 14).
  - `pnpm -s bkit:test:file scripts/harvest/bkit-harvest.test.mjs`: 82 of 82 passed. This includes both TASK 4 `TEST FIRST` tests and both TASK 11 `TEST FIRST` tests.
- Every `TEST FIRST` test that the plan names exists by exact name in its file (49 checked).
- Every `Derived Test Matrix` row maps to a test in its task's `TEST FIRST`. The rows for tasks 10 and 12 share one test, and TASK 12 rewrote it.
- Both `Documentation Updates` rows are done:
  - `.bkit/core/.bkit/jsonl.md` documents `outcome.models`.
  - `.bkit/core/.bkit/workflows.md` documents the `session` row with `platform` `unknown`, the detection order, the resume row and the close record.
  - The `bkit:start`/`bkit:end` blocks of the installed `.bkit/jsonl.md` and `.bkit/workflows.md` match their sources.
- TASK 4 is satisfied on this run's evidence: both planned tests pass in a full run of the file, and TASK 11 built the five-host before-and-after comparison.
  - `build-decision-1-1.md` Q1 and Q2 accepted the earlier cut-short runs. Assumed, not the owner's acceptance. Those accepts are no longer needed, because the tests pass in this run.
  - `build-decision-1-1.md` Q3 (fix now) became TASK 11, which is satisfied.
- TASK 10 and TASK 12: `build-decision-1-2.md` Q1 (fix now) became TASK 12. The rewritten test passes, and `analysis.test.ts` and `stats.test.ts` pass.
- TASK 5 is left off the `Tasks` line because of integration gap 1. Group 1's verifiers accepted the `antigravityTranscripts` deviation, on the grounds that the unchanged `agentContextBlock` test at `run-facts.test.ts:1148` needs `appDataDir`. That test sets `ANTIGRAVITY_APP_DATA_DIR`, so dropping only the `~/.gemini/antigravity` fallback keeps it unchanged. Only the separate `describe("antigravityTranscripts")` test would change. `#952` has not landed: `claudeChatTimestamps` is absent from `.bkit/core/engine` and `scripts`.
- The plan's wording conflicts with itself. It is not logged as a gap, and the owner may want to look at it:
  - Concrete Example step 3 says `bkit stats` "shows both entries per run" (main and subagent).
  - TASK 10's UPDATE, its `Derived Test Matrix` row ("one host row per run") and `jsonl.md` ("`bkit stats` shows each run's first `main` entry") all say that `bkit stats` shows one row per run, from the first `main` entry.
  - The code follows the runbook. A run resumed in a second host therefore shows only its first host in `bkit stats`, though `outcome.models` holds both.
- Out-of-scope proposals, not gaps:
  - `docs/observability.md` § `[bkit-telemetry]` prefix does not list the close's new lines `[bkit-telemetry] chats not listed: …` and `[bkit-telemetry] {host} chat not read: …`. The prefix is the right one. Group 3's verifiers raised the same point.
  - `chatFingerprint` is defined twice, with the same formula, in `run-facts.ts:459` and `shared/chats.ts:142`. `session` rows are written with one copy and matched with the other, so if the two ever differ, run linking breaks without an error.
  - `linkOf` in `shared/chats.ts:1596` matches a `session` fingerprint against the main chat id only, while the closing-chat check uses every member id. A `session` row written from a subagent's shell would link only through the closing chat.
  - Group 2's verifiers found real-home counts in tracked group 1 logs: `build-decision-1-1.md`, `build-plan-gaps-remediate-1-1-log.md` and `build-plan-verify-1-2.md`. These are still there for the owner to decide on.
- No test-first audit report was supplied for this holistic step, so step 8 does not apply.

## Identified Gaps Log

INTEGRATION: TASK 5 (group 1) left `antigravityTranscripts` in `.bkit/core/engine/commands/workflow/run-facts.ts:336-344` returning `appDataDir` with its own `~/.gemini/antigravity` fallback (line 342), against its UPDATE ("Same for `antigravityTranscripts`": keep only the chat id, the folder comes from `shared/chats.ts`) and its DONE WHEN ("only `shared/chats.ts` names a host's chat-file location"); because the close (`workflows.ts:1611`) always passes that dir, `hostContextBlock` sends it as `antigravityDir` and `listAntigravity` (`shared/chats.ts:1489-1495`) reads only that one root, so `outcome.context` never sees `~/.gemini/antigravity-cli` or `~/.gemini/antigravity-ide` chats that TASK 3's three-root listing and TASK 9's `modelsBlock` read for the same run; fix: return `appDataDir` only when `ANTIGRAVITY_APP_DATA_DIR` is set and rewrite the `describe("antigravityTranscripts")` fallback test (not an `agentContextBlock` test; the `agentContextBlock` test at `run-facts.test.ts:1148` sets the variable and stays unchanged) — Fixable: true
INTEGRATION: the `agentContextBlock` doc comment that TASK 5 (group 1) kept in `.bkit/core/engine/commands/workflow/run-facts.ts:558-560` still says "nothing in this repo confirms an environment variable naming the running session on Codex, opencode or Cursor", which TASK 6 (group 3) made false (`HOST_CHAT_VARS` at `run-facts.ts:349-355` reads `CODEX_THREAD_ID`, `OPENCODE_SESSION_ID`, `CURSOR_CONVERSATION_ID`); TASK 6's UPDATE asked to rewrite the comment saying no variable names the chat on those hosts, and only the `hostChat` copy was rewritten; fix: state that the context block covers Claude Code and Antigravity only because those are the hosts whose files it reads for context peaks — Fixable: true
