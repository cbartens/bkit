Verdict: CONCERNS
Failures: 0
Coverage: partial diff coverage

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** On a Linux box with a shared `/tmp` and no `TMPDIR`, another local user pre-creates `/tmp/bkit-rules-advisory-<victim uid>` (world-writable, or a symbolic link to their own folder) holding a FIFO named `a.json`. The hooks refuse that folder, but `readHostHooks` lists it with no ownership, mode or link check and opens each `*.json` with a blocking `readFileSync`, so every `bkit workflows start` (in `recordChat`, after the lock is taken) and every close hangs forever, and a link to `/dev/zero` exhausts memory
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:407` · **Goal:** unnamed-attacker
  - **DONE WHEN:** `readHostHooks` returns `[]` unless the state folder passes the same check the hooks apply (`isTrustedRulesStateDir` in `.bkit/core/hooks/session-rules-advisory.js`: a real folder, not a link, owned by this uid, no group or other write bit), and it reads only regular, non-linked record files, opened without following links and without blocking (`O_NOFOLLOW | O_NONBLOCK`, as `readRulesStateFile` does), with a size cap; a FIFO, a link or an oversized record is skipped and `hostChat` falls back to the parent-process walk.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `readHostHooks reads no record from a state dir that group or other users can write` fails on a valid `{ host: "codex" }` record in a mode-0777 folder being returned
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `readHostHooks reads no record through a symbolic link to the state dir` fails on the records behind the link being returned
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `readHostHooks skips a record file that is a symbolic link` fails on the linked file's `host` being returned
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `readHostHooks returns at once when a record file is a FIFO` (run in a child process with a 5 s timeout, because a blocked `readFileSync` cannot be interrupted in the test worker) fails on the child timing out in `readFileSync`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Injected text in an issue, PR or web page misleads an honest agent into calling `Task` / `Agent` with a secret it read, or a megabyte of text with newlines and terminal escapes, as `subagent_type`. Claude Code rejects the call, but its transcript keeps the input; at close `agentCallsInRun` picks it up, `configuredModel` finds no agent file, and `modelsBlock` writes the string verbatim as a `configured` entry's `agent` into `.bkit/stats.jsonl`, which `validate` accepts (it checks only `typeof agent === "string"`) and the close commits and the run pushes, unseen by any reviewer
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:819` · **Goal:** unnamed-attacker
  - **DONE WHEN:** `modelsBlock` keeps an agent name (from a tool call or a subagent chat on any host) only when it is a bounded identifier (letters, digits and `._:-`, at most 128 characters, the set `configuredModel`'s `/^[\w.-]+$/` already uses plus `:` for plugin agents), else writes `agent: null`; and `validate` in `.bkit/core/engine/ledgers/telemetry.ts:1913` refuses an `outcome.models` entry whose `agent` falls outside that pattern, so no engine path appends free text from a chat into the committed ledger.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `modelsBlock records no agent name from a Task call that is not a plain agent identifier` (a read Claude Code chat whose in-run `Task` call has a 5,000-character `subagent_type` holding a newline and an `\u001b` byte) fails on the `configured` entry carrying that string as `agent`
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validate refuses an outcome models entry whose agent is over 128 characters or holds a control character` fails on `validate` returning `ok: true`

<!-- bkit:task 2 end -->
