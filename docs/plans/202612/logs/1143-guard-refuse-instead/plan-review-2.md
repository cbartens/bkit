Verdict: CONCERNS
Failures: 9
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

- **Task 1:** `adviseOnceDelivery` in `.bkit/core/hooks/antigravity-hook.js:285-323` (the return shape gains `retried`). Consumers: Codex guardrails `decideShell` (`"codex-ask"`), Antigravity gateguard (:101) and guardrails (:125), and `adviseOnce` (readguard, rules). New `.bkit/core/hooks/guardrails-retry.js` (`redactCommand`, `logRetry`) writes `<git-common>/bkit-outbox/guard/retries.jsonl` and `manage/*/inbox.jsonl`. Readers: Task 12 `bkit guard retries` and the manage inbox; no engine code writes `bkit-outbox/manage` today. HIGH-RISK: a shared hook part spliced into every host.
- **Task 2:** `SHELL_DENY_TABLE` (`guardrails-deny.js`), the `SHELL_ASK_TABLE` rows (`guardrails-tiers.js:13-122`), `composeAdvice`, and `appendOpencodeDenyEntries` / `CANONICAL_REPRESENTATIVES` (`shell-permissions.ts`), which generate the Claude deny rows and OpenCode bash globs. Consumers: the rendered `.claude/settings.json` and `opencode.json`, plus the existing tests listed in the CRITICAL findings.
- **Task 3:** `classifyShell` (`guardrails-tiers.js:476`): verdict names move from `ask` to `hard` / `refuse-once`; the limit branch is at :505-510; the Codex `tests jump` branch at :482-488 is deleted. Covers all five guardrails drivers inside `bkit:start`/`bkit:end` (Claude :35-92, Codex `decideShell` :85, Cursor :26-166, Antigravity :36-135, OpenCode `ocPendingHolds` block) and `loadHookRuntime`. Consumer-owned driver code below `bkit:end` maps the verdict names (Claude :100-122 maps deny/ask; Codex maps deny/hold; OpenCode passes every tool). HIGH-RISK: base classifier and multi-host verdict shape.
- **Task 4:** `secretFileKind`, `shellSecretRead`, `privateKeyContentRead` (the host gate at `guardrails-tiers.js:492` is removed), and the fetch tier.
- **Task 5:** new `.bkit/core/hooks/guardrails-context.js` (`guardContext`, `workAtRisk`). It reads the workflow `.lock` (the `workflowLockLive` shape) and `<git-common>/bkit-outbox/manage/{PARENT_FID}/active`, and spawns `git status`. All five drivers splice it.
- **Task 6:** production rows carrying the `{{DEFAULT_BRANCH}}` token, the first token inside a hook part (no file under `.bkit/core/hooks/` or `.bkit/core/.*/hooks/` holds it today), and `PROMPTING_HOSTS`. Render paths: `applyTokens` at `write.ts:826/1004/1048/1076`, and the `EMPTY_TOKENS` fallback at `upgrade.ts:99-103`, `:320`, `:786`. Mirror test: `guardrails-cursor.integration.test.ts:1107-1152`.
- **Task 7:** `readBkitConfig` (`.bkit/core/engine/shared/settings.ts`): the public config type gains `guard`. Also `detectInvalidGuardConfig` in `checks/before/repo.ts`, and the hook reads the consumer `package.json`.
- **Task 8:** `classifyRead` (`guardrails-read.js`), consumed by Cursor `decideRead` (:110) and Antigravity `decideRead` (:80). The Claude driver starts handling `Read`. The `.bkit/shared/.claude/settings.json` guardrails matcher changes from `Bash` to `Bash|Read`, merged by `write.ts:255-291`; consumer extras move into the template group at :272-289. OpenCode gains the `read` / `webfetch` tools. HIGH-RISK: shipped settings shape.
- **Task 9:** `editTier` in `gateguard-engine.js`, which already holds `GATE_CONFIG_PATTERNS` basename regexes, the substring `isTemplateCopy` (:48-53) and `isBkitRepo`. Covers the five gateguard drivers and the `shellEditTargets` redirect targets. HIGH-RISK: an edit gate on every host.
- **Task 10:** `.bkit/shared/.claude/settings.json` (`permissions.ask` removed), `.bkit/shared/.opencode/opencode.json`, `buildClaudeShellPermissions`, `renderClaudeSettingsJson` and `buildOpencodeShellPermissions`. Deletes `appendOpencodeAskEntries` and `claudePatternsForAskRule`. Changes `RETIRED_SETTINGS_ENTRIES` (`write.ts:476-503`, 12 entries) and `RETIRED_OPENCODE_BASH_ENTRIES` (`write.ts:474`, a type widening), and adds `RETIRED_OPENCODE_PERMISSION_ENTRIES`, governed by `assertRetirableEntry` (:514), plus `reconcileOpencodeJson`. HIGH-RISK: the upgrade prune of consumer settings.
- **Task 11:** `appendFrictionRow` (`journal.ts:229`) gains an optional `amount`. Callers `lib.ts:870`, `status.ts:1083`, `steps.ts:138/187` and `tracker.ts:1629` pass two args, so the change is additive. Also touches `recurrence` (:263).
- **Task 12:** new `.bkit/core/engine/commands/workflow/guard.ts`, the registry, outbox `guard/rollup.json` and `rollup.lock`, and the friction ledger write through `sessionCheckout`.
- **Task 13:** `runUpgradeCommand` calls `migrateLocalAsks`, which writes consumer `.claude/settings.local.json`, Codex `.rules`, OpenCode local config and `package.json` `bkit.guard`. HIGH-RISK: a migration writing consumer-owned files.
- **Task 14:** `runPostInstallCheck` (`checks/after/index.ts:349`) `phase3`. Reads user-level host config, and every existing test that runs `bkit check` is a consumer.
- **Task 15:** the matrix block in `guardrails-parity.integration.test.ts` and the five fixtures.
- **Task 16:** the `.bkit/core/.agents/rules.md` git bullets. Two of them are copied into 34 `.bkit/core/prompts/*.md` files (grep: 2 hits each), which feeds the `scripts/gate/bkit-text-ceiling.json` totals. Also `HOOK_SOURCES`.
- **Task 17:** `providers.md`, `prompts.md`, `security.md` and the three `utility-new-release` copies.
- **Task 18:** the `providers.md` live record; may edit `host-permissions.ts`.
- **Task 19:** `dist/`, the host mirrors (the T6 mirror test reads them) and the graph.
- **Design artifact:** none. The plan states no parent design exists, so step 7 has nothing to cover.

## CRITICAL

- **Re-enters a known slop-gate failure in the new hook parts (Tasks 1, 5, 9) (plan edit).**
  - Plan line 538 says `logRetry` "A write failure prints one `[bkit-guard]` line to stderr and returns". A catch whose only action is a log is the exact shape `defensive.error-swallowing` flags. That rule is enabled at `slop-scan.config.json:45`, and the guardrails override at `slop-scan.config.json:155-177` disables only `defensive.empty-catch` and `structure.duplicate-function-signatures`.
  - ACTIVE knowledge row `fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing` records this exact change turning `bkit:slop:delta` RED in `guardrails.cjs` (root + template). The plan's Project Context does not acknowledge it.
  - `guardrails-retry.js` is spliced into all five guardrails drivers and (Task 9) the gateguard drivers, so each rendered mirror adds a finding.
  - `.bkit/core/hooks/guardrails-retry.js` and `.bkit/core/hooks/guardrails-context.js` are missing from the empty-catch override list (`slop-scan.config.json:156-168`). This covers their fail-open catches too: the `workAtRisk` timeout, the `guardContext` default, and the `consumerGuardRules` malformed fallback.
  - No task's `DONE WHEN` names `pnpm bkit:slop:delta`.
  - Fix: Task 1 states a fail-open path that is not a logs-only catch (an empty commented catch, or a value the driver surfaces as advice). Tasks 1 and 5 add both parts to the `slop-scan.config.json` override with a `_reason`, and name `pnpm bkit:slop:delta` in `DONE WHEN`.
- **Existing hook-verdict tests that assert today's `ask` tier are named by no task (Tasks 2, 3, 4, 8, 10) (plan edit).** Each task's `DONE WHEN` names only `guardrails-parity.integration.test.ts` and `shell-permissions.test.ts`, so these suites go red, and no task is told to move them:
  - `.bkit/core/engine/install/modules/index.integration.test.ts` `describe("permissions-parity")`:
    - the `SHELL_GATES` rows with `expect: "ask"` at :646-751 (lease push :704, `sudo` :649, publish :651-653, `--no-verify` :727-730, `.env` reads :747-751);
    - the `READ_GATES` `.env` rows at :785-787;
    - `sharedOpencodeBashKeys()` `toEqual(["*", "curl *", "wget *"])` at :877, which Task 10 breaks;
    - the `ASK on ...` / `bkit tests jump asks ...` tests at :1006-1121 and `undeclared host: Cursor/opencode ask` at :1514.
  - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` :43 `denies git push --force (asks on --force-with-lease)`, :49, :88, :169, :418 `sudo ... asks`, :429 `bkit tests jump asks`, :453, :461, :528, :588 and :596 `asks on .env`.
  - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` :96-99 (env read → `ask`), :124-126, :133-135 and :148-156.
  - `.bkit/core/engine/audits/templates/settings-ask-rules.test.ts`:
    - :31-39 reads `doc.permissions.ask` from `.bkit/shared/.claude/settings.json` and asserts `toContain("Read(./.bkit/.env)")`. Task 10 deletes that key, so the read throws.
    - :21-29 asserts the repo's `.claude/settings.json` ask holds `Bash(sudo:*)`, which the Task 19 upgrade removes.
  - Fix: name each test in the task whose change flips it, on `TEST FIRST` or as an `UPDATE` with its new expected tier.
- **Old-shape assertions sit in files that Group 3 makes planned test files, so the code step cannot fix them (Tasks 10, 13) (plan edit).**
  - `bkit steps finish` exits 11 when a code step edits a planned test file after its red. This is ACTIVE knowledge row `steps-finish-refuses-a-code-step-whose-planned-test-file-changed`, which the plan does not cite.
  - The Group 3 `TEST FIRST` lines make planned test files of three files that hold contradicting existing tests:
    - `.bkit/core/engine/install/write.test.ts:1477` `expect(RETIRED_SETTINGS_ENTRIES).toHaveLength(12)`. Task 10 adds about 41 entries.
    - `write.test.ts:1839-1850` `no retired value is in the shipped .bkit/shared/.claude/settings.json at its path` asserts `Array.isArray(node)` at each entry's path (:1847). Every new entry's path is `permissions.ask`, which Task 10 deletes.
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` :496-498 (`sudo *`, `curl *`, `wget *` → `"ask"`), :510 (`webfetch["*"]` → `"ask"`), :785-786 and :1009-1010.
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver` at :3673 (`generatedBashEntries(claudeAfter.permissions.ask).length).toBeGreaterThan(0)`), :3680 (lease → `"ask"`) and :3682-3683 (env-wrapped `git reset --hard` → `"ask"`).
  - Tasks 2 and 3 already break :493/:612/:1010 and :3680-3683 in Group 1, where no task names them.
  - Fix: Task 10's `TEST FIRST` names the write and opencode tests with their new expectations, and Task 13's names the `#1006` test, so the tests step rewrites them before the red. Tasks 2 and 3 name the lines they flip in Group 1.
- **Task 5 makes Task 3's planned tests wrong without naming them (plan edit).**
  - Task 3 (plan line 816) makes the lost-work rows `hard` "until Task 5 adds the `git status` check". Its planned test `chained and wrapped forms keep their tier` (line 842) asserts the tier of `git stash list; git stash drop`, a lost-work row.
  - Task 5 (line 882) makes those rows depend on `workAtRisk`. Its `DONE WHEN` (line 894) says "Task 3's lost-work cases in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` pass a context with `workAtRisk` stubbed to unknown", which is an edit to Task 3's tests.
  - Task 5's `TEST FIRST` (lines 896-904) does not name them. `guardrails-tiers.test.ts` is a planned test file in Group 2 (Tasks 6, 7 and 9 name it), so the Task 5 code step that makes that edit is refused (exit 11).
  - Fix: list the Task 3 lost-work tests on Task 5's `TEST FIRST`, with the stubbed context, so the build records them failing again.
- **`editTier` path matching is unspecified and has no negative test, so it can hard-deny bkit's own sources (Task 9) (plan edit).**
  - Task 9 (line 971) makes "live hook and permission files and ledgers" `hard` on every call, with no retry.
  - The engine it extends matches config files by basename (`GATE_CONFIG_PATTERNS`) and template copies by a substring (`isTemplateCopy`, `p.indexOf("/" + TEMPLATE_COPIES_DIR)`, `.bkit/core/hooks/gateguard-engine.js:48-53`).
  - Basename or substring matching would also hit bkit's own sources: `.bkit/core/.claude/hooks/bkit-guardrails.cjs`, `.bkit/shared/.claude/settings.json` and `.bkit/templates/**`. After the Task 19 upgrade installs the new gateguard in this repo, every later edit to the hook sources would be refused for good.
  - None of the five Task 9 tests (lines 983-987) checks that a source or template path is not a live file.
  - Fix: state that `editTier` anchors on repo-root-relative live paths, and add a negative test for `.bkit/core/.claude/hooks/*`, `.bkit/shared/.claude/settings.json` and a `.bkit/templates/` copy.
- **The user-level host-config detector has no test isolation for existing `bkit check` tests, and no stated severity (Task 14) (plan edit).**
  - Task 14 adds `detectUserHostSettings` to `runPostInstallCheck` `phase3` (`checks/after/index.ts:349`). It reads user-level Claude, Codex, OpenCode and Cursor config.
  - The plan sets `BKIT_*_USER_CONFIG` overrides only inside `host-permissions.test.ts` (line 1088). `vitest.setup.ts:95-103` isolates `XDG_CONFIG_HOME`, `XDG_CACHE_HOME` and `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` ("No test reads or writes the developer's real bkit config ..."), but not `HOME`.
  - Every existing test that runs `bkit check` would read the developer's real `~/.claude/settings.json` and `~/.codex/config.toml`, so its output and exit code would depend on the machine.
  - Whether the new findings are `blocker` or `advisory` (`index.ts:80` counts blockers) is not stated. A blocker would fail `bkit check` on any machine with a user-level ask.
  - Fix: Task 14 adds the overrides to `vitest.setup.ts` and states that the user-level findings are advisory.
- **The Task 16 text-ceiling check admits a state the gate rejects, and the known failure is unacknowledged (Task 16) (plan edit).**
  - Task 16's `DONE WHEN` (line 1135) accepts "prompt words at or under 79598 ... and `scripts/gate/bkit-text-ceiling.json` is unchanged or lowered". The Task 16 rule rewrite reaches 34 prompts through `instructions:sync`: two of the six rewritten bullets appear in each `.bkit/core/prompts/*.md` file.
  - `scripts/gate/bkit-text-ceiling.mjs:6` says `check` will "exit 1 when a total is above or below its ceiling, 0 when equal". `lower` counts only staged files (:10-11), and build subagent steps forbid `git add`.
  - ACTIVE knowledge row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps` records this. The plan does not cite it.
  - Fix: require exact word equality (word-neutral edits), or name who runs `pnpm bkit:text:ceiling lower` on staged files and when.
- **The first `{{DEFAULT_BRANCH}}` token in a hook part breaks the T6 mirror test, and an empty render weakens the production tier (Task 6) (plan edit).**
  - Task 6 (line 911) puts `{{DEFAULT_BRANCH}}` into `SHELL_TIER_TABLE`, and "an unrendered token reads as `main`". No hook part carries a token today.
  - `guardrails-cursor.integration.test.ts:1107-1152` (`T6 — guardrails.cjs installed mirror is its rendered template`) renders the cursor, claude, codex and agents templates with `DEFAULT_BRANCH: ""` (:1125-1129). Install renders the mirrors through `applyTokens` with the resolved branch (`write.ts:826`, `:1004`, `:1048`, `:1076`). So after the Task 19 upgrade, four T6 tests fail, and no task names them.
  - `runUpgradeCommand` falls back to `EMPTY_TOKENS` (`DEFAULT_BRANCH: ""`, `upgrade.ts:99-103`, used at :320) when `resolveTokens(process.cwd()).catch(() => undefined)` fails (:786). The token then renders as `""`, not as the literal token, and pushes to `main` drop from `production` to `refuse-once`. No matrix row covers an empty render.
  - Fix: Task 6 treats `""` like the unrendered token, adds a test row for it, and updates the T6 render to a resolved branch on its `TEST FIRST`.
- **The `Bash|Read` matcher change has no test, and it widens consumer hooks to `Read` (Task 8) (plan edit).**
  - Task 8 (line 954) changes the shipped guardrails `PreToolUse` matcher from `Bash` to `Bash|Read`. Its three tests (lines 962-964) run the hook directly, so a wrong or missing matcher passes every planned test.
  - On upgrade, the group merge at `.bkit/core/engine/install/write.ts:272-289` moves any consumer hook from the old `Bash` group into the template group. That consumer hook then starts running on every `Read` call, with a payload that has no `command`.
  - No Derived Test Matrix row covers the shipped or upgraded matcher.
  - Fix: add an Integration test that installs and upgrades a v6.2.0 `.claude/settings.json` with a consumer hook in the guardrails group. It asserts that one guardrails group has matcher `Bash|Read` and that the consumer hook stays on `Bash` (or that the plan states the move and documents it in `docs/migrations.md`).

## OPTIONAL

- **Analysis-limit hard deny also covers the `deadline` limit (Task 3).**
  - The plan's edge case (line 111) scopes the hard deny to "nesting depth or length". But `evidenceExpired` (`.bkit/core/hooks/guardrails-cmd.js:250-262`) also records the limit `deadline`, at more than 200 ms CPU or more than 800 ms wall clock (`deadlineMs * 4`). The limit branch at `guardrails-tiers.js:505-510` treats all limits alike.
  - A stalled hook process could therefore hard-deny an ordinary command with no retry path. Today the same case gets an ask.
  - Add a test that pins the chosen verdict for `deadline`, or scope the hard tier to `depth` / `commandBytes`. This relates to OPEN deferral `967-review-deny-parse-cut-fails-open`.
- **Per-call cost on the hook path.**
  - `workAtRisk` spawns `git status` on each lost-work command.
  - On OpenCode, `adviseOnceDelivery` now runs in-process and its lock waits up to `AG_LOCK_WAIT_MS = 750` with `Atomics.wait`, which blocks the plugin's event loop.
  - Consider a timing assertion in the Task 5 and Task 3 OpenCode tests.
- **Stale `active` marker.** `guardContext` treats any `manage/*/active` file as a managed run (line 903). The marker carries `heartbeatAt` (`docs/plans/202611/260-milestone-orchestrator-autonomous-design.md:151`), but the plan reads no heartbeat. A crashed manager would leave every checkout in `managed` mode: production `hard` everywhere and `decisions apply --by=owner` refused.
- **Fail-open default.** `guardContext` falls back to `chat` on error. Inside a workflow on Claude or Cursor, that turns a production command into an owner ask instead of a refusal. Consider a test that pins the fallback per host.
- **Shared hold-once digests.** The Antigravity gateguard checklist hold and the new `editTier` `refuse-once` both use `adviseOnceDelivery` under the gateguard key. Check that a single edit cannot be held twice or released by the other gate's retry.
- **Task 3 vs Task 6 fixture overlap.** If `tests/fixtures/guard-tiers/refuse-once.json` holds a default-branch push, Task 6's production tier contradicts Task 3's `refuse-once tier › recoverable git commands are refused once`. Keep default-branch pushes out of that fixture, or name the test on Task 6.
- **High-risk surfaces flagged (no rule above makes them CRITICAL):**
  - the `adviseOnceDelivery` return shape;
  - the `classifyShell` verdict-name change read by consumer-owned driver code below `bkit:end`;
  - the `RETIRED_OPENCODE_BASH_ENTRIES` type widening (`write.ts:474`);
  - `readBkitConfig` `guard`;
  - `appendFrictionRow` `amount` (additive; four two-arg callers);
  - `runPostInstallCheck` `phase3`;
  - the Task 13 migration writing consumer `package.json`.

## OUT OF SCOPE

- Whether the deadline / size cut should fail open or closed is the subject of OPEN deferral `967-review-deny-parse-cut-fails-open`. The decision belongs there, not in this plan.
- Retry-store hardening (OPEN deferral `1118-...antigravity-hook-js-77`) now carries more weight, since every host uses the store. Consider scheduling it next to this change.
- The manager due item and friction-amount follow-ups (`1143-manager-due-item...`, `1143-friction-amount...`) and the #764 tier mapping stay as separate work.
