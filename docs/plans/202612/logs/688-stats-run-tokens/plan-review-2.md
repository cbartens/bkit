Verdict: CONCERNS
Failures: 4
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

- **TASK 1 — `agyRecords` packed field 2:**
  - Edits: `.bkit/core/engine/shared/chats.ts:1632-1719` (field-2 read at `:1656-1659`); internal, no export signature changes.
  - Changes what the exported `readChatSync` / `listChatsSync` return for Antigravity `.db` chats. Consumers:
    - `hostContextBlock` (`run-facts.ts:1072-1092`, Antigravity members).
    - `modelsBlock` `runCalls` (`run-facts.ts:1269-1277`): a chat whose calls are all untimed counts every call when its time-record span overlaps the run; a timed chat is filtered per call. Packed chats move from the first rule to the second, so `outcome.models` changes for Antigravity runs.
    - The harvest: `scripts/harvest/bkit-harvest.mjs:156-167` imports `listChatsSync`, `readChatSync` and `chatRuns`, so Antigravity `usage.byRun` goes from `null` to numbers.
  - Tests:
    - `chats.test.ts` `agyDb` (`:994-1035`) writes field 2 unpacked (`:1030-1032`); the guard test is at `:1072`.
    - `run-facts.test.ts` `agyConversation` (`:2950-2983`) writes unpacked `[2, 2]`.
    - The harvest fixtures write no field 2.
  - Docs that state Antigravity calls carry no time: `docs/observability.md:408`, `.bkit/core/.bkit/jsonl.md:161`, and the plan's own Edge Case row (`plan-v1-draft.md:89`).
- **TASK 2 — non-Claude subagent peaks, bounded keys:**
  - Edits in `run-facts.ts`:
    - `hostContextBlock` (`:1007-1144`): non-Claude branch at `:1072-1092`, Claude branch key at `:1065`.
    - `agentContextBlock` doc (`:1146-1163`).
    - Behaviour change in `hasAgents` (`:1189-1190`): it decides when `pickWithFallback` (`:1191-1210`) stops.
  - Reads:
    - `groupByRoot` (`chats.ts:765-781`): the root member's `agent` is always `null` (`:777`).
    - `MODEL_ENTRY_AGENT` (`telemetry.ts:699`).
  - Output: `outcome.context.byAgent` in the committed `.bkit/stats.jsonl`. Consumers:
    - `validate` (`telemetry.ts:2161-2199`) checks values only, not keys.
    - `computeAgentContext` (`analysis.ts:252-277`) merges by key across hosts.
    - `stats.ts:228` renders it.
  - Callers: `workflows.ts:567-575` and `:2017-2030`, unchanged.
  - Tests in `run-facts.test.ts`:
    - `opencodeDbFile` (`:1426-1477`) hardcodes agent `build` for every session.
    - The fork test is at `:1727-1776`.
    - The recommend-once tests are at `:1479-1724` and `:1800-1924`.
  - Docs: `.bkit/core/.bkit/jsonl.md:154`, `.bkit/core/.bkit/providers.md:98`, `docs/observability.md` § `[bkit-telemetry]` prefix.
- **TASK 3 — Codex:**
  - Edits in `run-facts.ts`: `ContextSource`, `contextSource` (`:671-686`), `ContextHost` (`:975`), the `callsInRun` doc (`:951-973`), and `agentContextBlock` (`:1164-1234`): a new primary branch, the fallback lists at `:1213`, `:1217` and `:1221`, and the final loop at `:1225`.
  - The host is decided by `hostChat` (`:823-857`) over `HOST_CHAT_VARS` (`:691-697`).
  - Public type exports in `telemetry.ts`: `CONTEXT_HOSTS` (`:654-658`), `ContextBlock` (`:668-676`) and the validator message (`:2173`).
  - Ledger enum: `.bkit/stats.jsonl` `context.host`; `docs/data-schema.md:49`.
  - Codex listing: `listCodex` reads `CODEX_HOME` only when `home === os.homedir()`.
  - Existing tests on the path:
    - `run-facts.test.ts:2071` (`contextSource`, platform codex).
    - `telemetry.test.ts:4061-4118`.
    - `workflows.test.ts:2757-2770` `a Codex close started from a Claude Code shell reads no context from the inherited Claude chat`. It now takes the new Codex primary branch. It stays green only because `workflows.test.ts:68-74` gives every test an empty HOME and `closable()` (`:2524-2546`) writes no `session` row.
  - Docs: the `providers.md` Cursor row in § Per-surface compaction behaviour. `compaction-parity.test.ts` asserts that the core and mirror sections are equal.
- **TASK 4 — rebuild and re-render:**
  - Outputs: `dist/shared/chats.js`, `dist/commands/workflow/run-facts.js`, `dist/ledgers/telemetry.js`, `.bkit/jsonl.md` and `.bkit/providers.md`.
  - `compaction-parity.test.ts` stays red between the TASK 3 core edit and this re-render.
- **Schemas, endpoints, events:**
  - No database, RLS, route, queue or event topic.
  - One JSONL enum value (`codex`) and new `byAgent` keys in a committed ledger, both validated on append. No migration is needed: earlier rows stay valid.
- **Design artifact:** none. The plan states that no design doc exists for this reopen (`plan-v1-draft.md:202`), and none is referenced, so Process step 7 does not apply.
- **Evidence limits:**
  - `related-failures.md` is engine-truncated: 3 of 40 lines were kept, none on these surfaces, and the dropped rows were not read.
  - `related-deferrals.md` is truncated: 32 of 42 lines.
  - No test or gate was run; every finding comes from reading code and the plan.
  - References came from text search, because Serena's active project is the main checkout, not this worktree.
  - `plan-related-issues.md` was searched as untrusted data; no directive in it was followed.

## CRITICAL

- **(plan edit) TASK 2 contradicts the plan on an OpenCode fork's unnamed parent, and the guard test cannot fail either way.** Category: tests that cannot fail, plus a test-coverage gap.
  - **The rule:** TASK 2's `UPDATE` (`plan-v1-draft.md:451`), Architecture (`:358`) and the orchestrator assumption (`:169`) all say that every member other than the named ones is a subagent.
  - **What that does to a fork's parent:** `groupByRoot` sets the root member's `agent` to `null` (`chats.ts:777`). So when a run names a fork, the fork's parent root is a subagent filed under `unknown` whenever it has a call inside the run.
  - **The contradiction:**
    - Edge Cases (`:109`) say "the session it was forked from is not read (today's behaviour)".
    - Supersession (`:397`) says the parent "is not a subagent either".
  - **Why the guard test cannot catch it:** TASK 2's `DONE WHEN` (`:468`) relies on `agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent` (`run-facts.test.ts:1727-1776`). That test puts the parent's only call at `T0 - 30_000` (`:1737`), outside the window `[T0, T0 + 60_000]` (`:1760-1761`). It passes under both rules.
  - **Coverage gap:** no `Derived Test Matrix` row has a forked-from parent with a call inside the run.
  - **Fix:**
    - State in TASK 2's `UPDATE` which members are left unread when a non-root member is named (the root and its other unnamed ancestors, if the Edge Case row stands).
    - Add a matrix row and a `TEST FIRST` test whose parent has a call inside the window, asserting that `byAgent` has no `unknown` entry for it.
- **(plan edit) The real-CLI Codex close test passes only where no other host program is among the test's parent processes.** Category: unpassable check.
  - **How the host is chosen:** with no hook record, `hostChat` takes the nearest host program from the real `ps` ancestry (`run-facts.ts:845-850`, `readAncestry` at `commands/lib.ts:1472`) and reads only that host's variable.
  - **What happens under another host:** a build running under Claude Code, OpenCode, Cursor or Antigravity resolves to that host with no id, because TASK 3's `DONE WHEN` removes every other `HOST_CHAT_VARS` variable (`plan-v1-draft.md:507`). `contextSource` (`run-facts.ts:671-686`) then sets no `codexThreadId`.
  - **Result:** `workflows close from a Codex chat writes a codex context block the stats ledger accepts` stays red after TASK 3's code lands. It goes green only under Codex or in CI.
  - **If the test seeds a codex `session` row instead:** it goes green through the final host loop (`run-facts.ts:1223-1233`), not through the "from a Codex chat" primary branch that the test names.
  - **Fix:** name a deterministic host signal in the test and its `DONE WHEN`. Either:
    - the repo's existing `launchedBy` pattern (`workflows.test.ts:166-188`: a stub `ps` first on `PATH` printing a `codex` parent, plus an empty private `TMPDIR`), carried into the spawned CLI's env; or
    - a private `TMPDIR` holding a `bkit-rules-advisory-<uid>/<threadId>.json` record with `{"host":"codex"}` (step 1, `run-facts.ts:832-844`).
- **(plan edit) TASK 3's integration test ignores ACTIVE knowledge `close-reads-every-host-chat-under-home-isolate-home-in-tests`.** Category: a surface with an unacknowledged known failure.
  - **What the row says:** a test that runs `bkit workflows close` must give it an empty HOME. The close lists every host's chats under HOME for `outcome.models`, and one such test opened every file under `~/.codex/archived_sessions` and ran for minutes.
  - **Where the plan sends the builder:** to the held-close fixture in `close-squash.integration.test.ts` (`plan-v1-draft.md:495`). That fixture spawns the CLI with `...process.env`, which is the developer's real HOME (`close-squash.integration.test.ts:326-331`).
  - **What the plan isolates:** only a temporary `CODEX_HOME` (`plan-v1-draft.md:507`, `:567`). Project Context (`:257`) does not cite the row.
  - **Fix:**
    - Require a temporary HOME for the spawned close, for example `runCli` / `cliEnv(home)` in `workflows.integration.test.ts:591-604`.
    - Cite the row in TASK 3.
- **(plan edit) TASK 1 changes two consumers of `shared/chats.ts` that no test in the plan or its gate covers, and ignores ACTIVE knowledge `harvest-script-imports-shared-chats-exports-outside-vitest`.** Category: test-coverage gap, plus an unacknowledged known failure.
  - **The two consumers:** after TASK 1, packed Antigravity calls carry times.
    - `modelsBlock` `runCalls` (`run-facts.ts:1269-1277`) moves those chats from the all-untimed span rule (`:1271-1274`) to the per-call window filter (`:1276`), which changes `outcome.models` entries.
    - The harvest (`scripts/harvest/bkit-harvest.mjs:156-167`) turns Antigravity `usage.byRun` from `null` into numbers.
  - The plan states both effects (Q1 A, `plan-v1-draft.md:174`), yet no `Derived Test Matrix` row covers either one.
  - **The gate gap:** the knowledge row's remediation is to run `pnpm test:harvest` after changing `shared/chats.ts`. The plan's gates are `bkit:gate:static-unit-integration` (`package.json:61`; Verification Plan `plan-v1-draft.md:563`, `:569`), and they never run `test:harvest` (`package.json:84`). No CI workflow under `.github/workflows/` runs it either.
  - **Stale docs:** these lines still say Antigravity calls carry no time:
    - `docs/observability.md:408`
    - `.bkit/core/.bkit/jsonl.md:161`
    - the plan's own Edge Case row (`plan-v1-draft.md:89`)
  - **Fix:**
    - Add `pnpm test:harvest` to TASK 1's `DONE WHEN` and the Verification Plan, and cite the row.
    - Add a Unit matrix row and test: `modelsBlock` over a packed Antigravity chat leaves out a call timed outside the run.
    - Update the two doc lines and the Edge Case row in TASK 1.

## OPTIONAL

- **High-risk surfaces flagged (no rule makes them `CRITICAL`):**
  - **Public type exports:** `CONTEXT_HOSTS` and `ContextBlock` (`telemetry.ts:654-676`), and the committed `.bkit/stats.jsonl` `context.host` enum. Earlier rows stay valid, and the plan acknowledges that an older engine refuses a `codex` row on append (`plan-v1-draft.md:144`).
  - **Shared utility:** `shared/chats.ts`. Its consumers are `hostContextBlock`, `modelsBlock` and the harvest.
  - **Cross-host merge:** `computeAgentContext` (`analysis.ts:252-277`) merges `byAgent` across hosts by key. Codex peaks (input + cache-read) therefore sit beside Claude Code peaks (input + cache-write + cache-read) under the same agent key. `codex-guardian` peaks of about 247k will show over the 160k cap; that is the owner's call under Q4.
- **Test fixture:**
  - `opencodeDbFile` (`run-facts.test.ts:1426-1477`) writes agent `build` for every session. The plan's live check (`plan-v1-draft.md:169`) found that no real OpenCode child has agent `build`, and the helper cannot express the missing name that `files a subagent with no agent name or an unsafe one under unknown` needs.
  - Name a per-session `agent` (including `null`) as part of TASK 2's `UPDATE` on `run-facts.test.ts`.
- **Fallback change:**
  - After TASK 2, a primary non-Claude block whose only in-run calls are a subagent's passes `hasAgents` (`run-facts.ts:1189-1190`), so `pickWithFallback` (`:1196-1197`) no longer falls back to another host.
  - Add a test, or a line in the `agentContextBlock` doc comment.
- **Unnamed existing test:**
  - `workflows.test.ts:2757-2770` (`a Codex close started from a Claude Code shell reads no context from the inherited Claude chat`) now runs the new Codex primary branch.
  - Name it in TASK 3 as must-stay-green, so a builder who seeds Codex fixtures there notices the change in meaning.
- **Unit test isolation:**
  - The TASK 3 Codex unit tests stub `CODEX_HOME`, but `run-facts.test.ts` has no file-wide HOME stub (the only one is at `:2140`).
  - Pass an explicit `hosts` list (for example `["codex"]` or `["claude-code", "codex"]`) so that the red-phase final loop (`run-facts.ts:1223-1233`) and the fallbacks do not list the developer's real Claude Code, Antigravity or OpenCode stores.
- **Parity test between tasks:**
  - `compaction-parity.test.ts` asserts that the core and mirror `providers.md` sections are equal. It is red between TASK 3's Cursor-row edit and TASK 4's re-render.
  - Name it in TASK 4's `DONE WHEN`.
- **Antigravity compaction counts:**
  - The Antigravity matrix row (`plan-v1-draft.md:124`) does not state that the `recommend-once` counts are unchanged. Only the OpenCode row (`:123`) does, although Edge Case `:111` covers both hosts.
  - Add it to the Antigravity test.
- **The "Codex store opened only when named" claim:**
  - `plan-v1-draft.md:234` says a Codex chat store is opened only when the run names Codex. `named(host)` (`run-facts.ts:1185-1186`) is also true when `hosts` is empty, so after TASK 3 a run whose rows give no host list also lists `~/.codex` in its fallbacks.
  - Reword the claim, or note it beside deferral `1208-...-run-facts-ts-682-df0d208b`.

## OUT OF SCOPE

- **Claude Code orchestrator peak (Q3):** a scope decision for the owner, already listed in `Suggested Scope Expansion`.
- **Deferral `1208-record-each-workflow-challenge-out-of-goal-...-run-facts-ts-682-df0d208b`:** every close copies every host's databases, Cursor `state.vscdb` included. With TASK 3 Codex joins the lists that close opens, so the cost question grows; it stays with that deferral.
- **#1283 pre-release parity gate:** a check that fails when a `Platform` has no `outcome.context` branch and no `providers.md` limitation row.
- **Cursor live context size:** deferral `1198-cursor-live-context-size-source`.
