Verdict: CONCERNS
Failures: 0
Coverage: partial diff coverage

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Running `steps finish` in a second chat or without a prior `session` row causes `hostContextBlock` and `agentContextBlock` to omit that chat from `listChatsSync` and fallback host lookups, dropping its peak and miscounting recovered mid-step crossings
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:688` · **Goal:** in
  - **DONE WHEN:** `hostContextBlock` builds `linkedSessions` (including `session` and `compaction-advice` fingerprints for `host` from `compaction.rows`) before calling `listChatsSync` and passes `sessions: [...linkedSessions]` instead of `[...wanted]`, and `agentContextBlock` includes `compaction.rows` session/compaction-advice presence and platforms in its `named(host)` and fallback/no-closing-chat guards, so a chat recorded only via `compaction-advice` (e.g. a chat that ran `steps finish` without `workflows start`, or a run started without a chat ID) is still listed, measured in `byAgent.orchestrator`, and classified accurately into `windowCrossedAdvised`, `windowCrossedUnadvised`, and `sizeUnreadable`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock lists compaction-advice sessions omitted from chats and counts recovered mid-step crossings` fails on `hostContextBlock` calling `listChatsSync` with only `wanted` before building `linkedSessions` (dropping the second chat's 350,000-token peak and returning `windowCrossedUnadvised: 0` instead of `1`) and on `agentContextBlock` returning `undefined` when `chats` is empty while `compaction.rows` names an advised Antigravity chat

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A duplicate or out-of-order `advised` (`posted: false`) row after a `delivered` or `posted: true` row (e.g. from same-second `merge=union` duplication in `status.jsonl`) re-opens the session in `undeliveredCompactionAdvice` and emits a spurious undelivered warning at close
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:644` · **Goal:** in
  - **DONE WHEN:** `undeliveredCompactionAdvice` tracks delivered/posted sessions in a dedicated `Set<string>` (adding on `result === "delivered"` or `result === "advised"` with `posted === true`) and excludes every delivered session from the returned list regardless of row order, matching `prepareCompactionAdvice`'s order-independent `hasDelivered` check
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `undeliveredCompactionAdvice ignores duplicate or out-of-order posted-false rows once delivered` fails on `undeliveredCompactionAdvice` returning a session as undelivered when an `advised` (`posted: false`) row appears after a `delivered` or `posted: true` row for the same session

<!-- bkit:task 2 end -->
