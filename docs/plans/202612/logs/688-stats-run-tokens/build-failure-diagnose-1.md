Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL` — the slop gate names the exact file and lines and the same file holds a cast-free replacement, and the directed `modelsBlock` change is pinned to `run-facts.ts:1471-1495` by the challenge probe.

## CI Run

NOT CHECKED: the failing run is the local `build-run-tests` gate (`status.jsonl` `test-run` row, `"source":"local"`, scope `pnpm bkit:gate:static-unit-integration`); no remote CI run belongs to this step.

## Prior Attempts Reviewed

None

## Prior Knowledge

None — `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` (157 rows, `coverage.status: clean`, `nextCursor: null`) matched only `kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba`, opened in full and refuted (Hypothesis 2). Decisions ledger (994 rows over 5 pages, final `coverage.status: clean`): `slop-boundary-type-and-gate-suppression-rules` states the plugin "flags escape-hatch casts, ts-* suppression directives …" — applied as the pointer that the double cast is an intended finding, not a gate false positive. No reverted commit touches `.bkit/core/engine/commands/workflow/run-facts.test.ts` (`git log --grep=revert -- <file>` empty; corroborated by 0 of 23 file commits matching `revert`). Web research not run: the failure is a local gate finding on branch code, not an external issue.

## Related Issues

None — `gh issue list --search 'slop type-suppression in:title,body'` returned #1281, #294, #1025, #783, #851, none a prior incident of this failure; `gh issue list --search 'gate:changed slop'` returned `[]`. The GitHub MCP server failed to connect (HTTP 401), so `gh` was used.

## Failures

One failure: `pnpm bkit:slop:delta` (`bkit ci slop`, base `5377231935effe4d3d460a2b0a4ff438dd64cb13`) FAILs with `added 2, resolved 0, worsened 0; net findings 1, net score 2.00`:

- `.bkit/core/engine/commands/workflow/run-facts.test.ts:2916` `boundary/type-suppression`
- `.bkit/core/engine/commands/workflow/run-facts.test.ts:2988` `boundary/type-suppression`

Both are one defect repeated in two tests. Every earlier link of `bkit:gate:static` passed (typecheck, lint, `format:check`, `format:tables:check`, `bkit:lint:prose` with 3 pre-existing warnings). Because the chain uses `&&`, `test:coverage:unit`, `bkit:test:bats`, `bkit:test:awake` and `test:integration` never ran, so their state is unknown (Hypothesis 5).

Directed change, not a gate failure: the owner's `directed-change` row (`status.jsonl`, `2026-12-19T10:39:44Z`, episode `688-models-follow-descendants-rule`, `"by":"owner","via":"manager"`) orders `outcome.models` to follow the descendants rule that `outcome.context` uses. It supersedes deferral `688-stats-run-tokens-challenge-out-of-goal-bkit-core-engine-commands-workflow-run-facts-ts-1478-5424f332` (`status: OPEN`, MEDIUM, from `build-challenge-1.md` TASK 1). It is unrelated to the slop failure and goes to the same Step 14 remediate pass.

## Root Cause

- **Proximate cause:** The `finally` cleanup of two prototype-pollution tests deletes the probe keys with `delete (Object as unknown as Record<string, unknown>)[k];` (`run-facts.test.ts:2916` in the Codex `__proto__` test, `:2988` in "agentContextBlock files Antigravity subagents named orchestrator or after an Object.prototype property under unknown without polluting built-ins"). `scripts/slop/bkit-slop-type-suppression.mjs` matches `DOUBLE_CAST = /\bas\s+unknown\s+as\b/g`, and the base has no such hit, so both count as net-new. They arrived in `cee4468eb` (plan-tests group 2 attempt 1) and `ecc39cbca` (plan-gaps-remediate group 2 attempt 1).
- **Design fragility:** A cast was used to make `delete` on a built-in typecheck, although `Reflect.deleteProperty(target: object, key: PropertyKey)` takes `Object` and `Object.prototype` with no cast. The same file already uses it (`run-facts.test.ts:4969-4971`).
- **Contributing factor:** The per-group and holistic gates run `bkit:gate:changed`, which by design runs no slop delta (`docs/testing.md:725`: "(`prose`, never `bkit:slop:delta`)"). The casts therefore passed two holistic gates and first surfaced at `build-run-tests` (Hypothesis 4).

Directed change (`outcome.models` vs `outcome.context`, Hypothesis 6):

- **Proximate cause:** `modelsBlock` (`run-facts.ts:1428`) reads each chat entry through `readChatSync(entry)` (`:1478`), which makes `members[0]` (the entry's root) the `main` chat and every other member a subagent. It adds only the root's fingerprint to `found` (`:1474`), so a `session` row naming a child chat adds a second `main` entry with `model: null` (`:1519-1525`). The challenge probe showed `models` = `[main mgr-model, subagent w1-model build, subagent w2-model planner, subagent x-model explore, main null]` beside `context.byAgent` = `{orchestrator: {peak: 10, runs: 1}}`.
- **Design fragility:** The descendants rule (each member the run names, else the root, is the orchestrator; only descendants of those count; an unnamed root is left out once a member is named) lives inline in `hostContextBlock` (`run-facts.ts:1088-1104`), which `agentContextBlock` (`:1213`) calls. The two readers of the same chat entry therefore apply two rules.
- **Contributing factor:** The plan's Success Criteria covered `outcome.context` only, so the build changed one reader and left the other.

## Rot Signals

architecture — the run's chat-member selection rule is embedded in one consumer (`hostContextBlock`, `run-facts.ts:1088-1104`) instead of a shared helper, so `modelsBlock` (`:1471-1495`) diverged and one `outcome` row now disagrees with itself; remediation item 2 removes this.

## Recommended Remediation

### Item 1: Remove the two net-new double casts (slop gate failure)

1. `.bkit/core/engine/commands/workflow/run-facts.test.ts:2915-2916` (the `finally` block of the Codex `__proto__` test): replace the two `delete (… as …)[k];` statements with the file's existing idiom from `:4969-4970`:

   ```ts
   for (const k of ["runs", "peak"]) {
     Reflect.deleteProperty(Object.prototype, k);
     Reflect.deleteProperty(Object, k);
   }
   ```

   Only `:2916` is flagged. `:2915` (`Object.prototype as Record<string, unknown>`) matches no plugin pattern, but it sits in the same two-line statement block, so convert it too and keep the cleanup in one form (`Decision order` step 2: the file's existing idiom at `:4969-4970`).
2. `.bkit/core/engine/commands/workflow/run-facts.test.ts:2987-2988` (the `finally` block of the Antigravity test): the same replacement.
3. Keep both tests' assertions (`hasPolluted()`, `Object.hasOwn(o, k)`) and expected values unchanged. Use no other cast, `@ts-*` directive, slop baseline change or `slop-scan.config.json` override.

### Item 2: Make `outcome.models` follow the descendants rule (owner-directed change)

Authority: the owner's `directed-change` row, episode `688-models-follow-descendants-rule` (`Decision order` step 1: an owner decision settles the scope change; the deferral's "No agent can settle it" is answered by it). Carry out the steps in this order.

1. **Failing test first.** In `.bkit/core/engine/commands/workflow/run-facts.test.ts`, add `it("modelsBlock records a run worked in a named child chat with that chat as main and leaves out its unnamed root and siblings", …)`. Run it and see it fail before any change to `run-facts.ts`.
   - Placement: inside `describe("agentContextBlock")`, directly after "agentContextBlock leaves out the subagents of an unnamed sibling of the run's named child chat" (`:2733`), because `opencodeDbFile` (`:1436`), `ocMsg` (`:2062`) and that describe's `T0` (`:852`) are scoped there. Do not hoist `opencodeDbFile` to module scope: it reads `T0`, and the module-level `T0` (`:80`) is a different date.
   - Fixture: the same five-session tree as `:2734-2759` (`ses_mgr` → `ses_w1` → `ses_w1_kid` `review`; `ses_mgr` → `ses_w2` `planner` → `ses_w2_kid` `explore`). Give `opencodeDbFile` an optional per-session `model?: string` whose default is today's `"anthropic/claude-opus-5.5"` (`:1482`), so existing callers are unchanged. Give `ses_mgr`, `ses_w1`, `ses_w1_kid`, `ses_w2` and `ses_w2_kid` distinct models.
   - Where `modelsBlock` reads it: it lists OpenCode from `path.join(home, ".local", "share", "opencode", "opencode.db")` (`shared/chats.ts:1180`) and takes no `opencodeDb` override. Create that folder under a `home = tmp()` and move the file `opencodeDbFile` returns there (`fs.renameSync`).
   - Call: `modelsBlock({ rows: [{ type: "session", workflow: "build", at: <iso inside the run>, platform: "opencode", session: chatFingerprint("opencode", "ses_w1") }], startMs: T0, endMs: T0 + 60_000, chat: { platform: "opencode", id: "ses_w1" }, root: tmp(), home })`. `Row` is `StatusRow = { type: string } & Record<string, unknown>` (`ledgers/status.ts:535`), so the literal needs no cast.
   - Expect exactly `[{ role: "main", host: "opencode", model: <ses_w1 model>, effort: "high", agent: null, source: "read" }, { role: "subagent", host: "opencode", model: <ses_w1_kid model>, effort: "high", agent: "review", source: "read" }]`. Against today's code this fails on the `main` entry carrying `ses_mgr`'s model, on `subagent` entries for `ses_w1` (`build`), `ses_w2` (`planner`) and `ses_w2_kid` (`explore`), and on a trailing `main` entry with `model: null` for `ses_w1`.
2. **Change `modelsBlock` (`run-facts.ts:1428`) to use the same rule as `agentContextBlock` (`:1213`), as shared code, not a copy.**
   - Extract the member selection now inline in `hostContextBlock` (`:1088-1104`: `root`, `matched`, `orchestrators`, `parentOf`, `isDescendant`, and the skip at `:1104`) into one module-level function beside `hostContextBlock`. It takes `(entry: ChatEntry, linked: ReadonlySet<string>)` and returns each counted member's role (`"orchestrator"` or `"subagent"`) in `entry.members` order, leaving out every other member. Use `chatFingerprint(entry.platform, m.id)` and the member type `ChatEntry["members"][number]` (the `Member` interface in `shared/chats.ts:116` is not exported, and `hostContextBlock` already writes `(typeof entry.members)[number]`).
   - `hostContextBlock`: its non-Claude loop (`:1102-1133`) calls the new function with `linkedSessions` and keeps every other line, so `outcome.context` is byte-for-byte unchanged. Leave its Claude Code branch (`:1070-1086`) as it is.
   - `modelsBlock`: build `linked` from `sessions` (`runChats(o.rows)`, `:1430`) plus `chatFingerprint(chatId.platform, chatId.id)` when `chatId` is defined. For each entry, take the roles from the new function, then:
     - for each `orchestrator` member in member order: read `member.read()` in its own `try` (log `[bkit-telemetry] ${host} chat not read: …` as today and use `[]` on error), push one `main` entry with `mostUsed(runCalls(records, startMs, endMs))`, `agent: null`, `source`, and add `chatFingerprint(host, member.id)` to `found`;
     - for each `subagent` member in member order: read it the same way, skip it when `runCalls` is empty, else push a `subagent` entry with `member.agent` and count it in `readAgents`, as `:1490-1495` does;
     - run the `configured` loop (`:1496-1517`) over `agentCallsInRun` of each `orchestrator` member's records instead of `chat.main`.
     - Keep `found.add(host)`, the named-host loop (`:1519-1526`) and `plainEntry` unchanged.
   - Apply it on every host, Claude Code included: Claude Code members are the root plus subs whose `parent` is the root (`shared/chats.ts:918-921`), and every other host groups through `groupByRoot` (`shared/chats.ts:750-786`), so a run that names the root, or links by `matched`, gets today's output (Hypothesis 7).
   - `readChatSync` stays in use by `hostContextBlock`'s Claude Code branch (`:1073`), so it is not dead code.
   - Update the `modelsBlock` JSDoc bullet at `run-facts.ts:1416-1418` to state the new rule (one `main` entry per chat the run names, else the entry's root; one `subagent` entry per descendant with a model call in the run; an unnamed root and unnamed siblings with their children are left out).
   - Then run `pnpm build` and stage `dist/` with the change (`.agents/rules.md` § Repo Authoring, Engine builds).
3. **Update the contract.** In `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields, row `outcome` (`:154`), the `models?` parenthesis: replace "one `main` entry per chat of the run, … and one `subagent` entry per subagent chat with a model call in the run, with its agent" with the rule `context?` already states on the same line: each chat the run names (else the entry's root) gives one `main` entry; each descendant of those chats with a model call in the run gives one `subagent` entry; a root the run does not name is left out when one of its members is named; an unnamed sibling and its children are left out. Keep the rest of the parenthesis as it is. Before editing, read the `.bkit/authoring.md` sections § Which Sections Apply lists for this file. Then re-render the copy `.bkit/jsonl.md` with `pnpm tsx .bkit/core/engine/cli.ts upgrade`, and run `bkit check` to confirm no drift is reported.
4. **Close the deferral.** Append one row to `docs/deferrals.jsonl` with `bkit ledgers append --ledger=deferrals --rows=-`, reusing key `688-stats-run-tokens-challenge-out-of-goal-bkit-core-engine-commands-workflow-run-facts-ts-1478-5424f332` verbatim.
   - The closing value is `status: "CLOSED"`. `RESOLVED` is not a valid value: `.bkit/jsonl.md:157` gives `status:"OPEN"|"TRIAGED"|"CLOSED"?`, and § Updating a Row says `work closes (OPEN → CLOSED)`.
   - Copy the prior row and drop `schema`, `ts`, `bkit`, `firstTs` and `updates`. Keep `reason: "out-of-goal"` verbatim: § Updating a Row says `reason` is "carried verbatim by every later row". Set `by` to the remediate step's writer (`workflow: "build"`). Add to `references` the commit of this fix and the episode `688-models-follow-descendants-rule`.

### Then

Re-run the full gate, because the unit, bats, awake and integration tiers did not run in attempt 1.

## Out-of-Scope Recommendations

None

## Blast Radius

- Item 1: localised. It touches only cleanup statements inside two `finally` blocks of one test file.
- Item 2, new shared member-selection function in `run-facts.ts` (module-private): its callers are `hostContextBlock` (refactored) and `modelsBlock`. Compatible: `outcome.context` must stay unchanged, and the existing `agentContextBlock` tests (among them `:2733` and the two pollution tests at `:2837` and `:2951`) prove it.
- Item 2, `outcome.models` written by `bkit workflows close` (`workflows.ts:1988`, the only caller per `find_referencing_symbols`): values change only for a run that names a non-root member, and the entry shape is unchanged. Compatible with `validate` in `ledgers/telemetry.ts` (shape unchanged). `bkit stats` (`commands/analysis.ts`) now shows the named chat's model as the first `main` entry, which is the intended correction. `scripts/harvest` copies rows and is unaffected by values. Rows already in `.bkit/stats.jsonl` are not rewritten; no engine reader matches the old values by exact text, so no migration is needed (`.agents/rules.md` § bkit migrations).
- Item 2, contract text in `.bkit/core/.bkit/jsonl.md` and its rendered copy `.bkit/jsonl.md`: compatible once `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders it; `bkit check` reports drift otherwise.
- Item 2, `dist/commands/workflow/run-facts.js`: must be rebuilt (`pnpm build`) in the same change, or CI's dist-freshness check fails.
- Item 2, `docs/capabilities.md:305` (`run-facts<br/>71 symbols · 1 files`): a new function can change the symbol count. Run `pnpm bkit:graph:check`, and on drift `pnpm bkit:graph:refresh` after staging the engine change (it reads staged files).
- No sensitive file is touched by either item.

## Suggested Tests

- Item 1: no new test is needed. The two existing pollution tests already assert that `Object.prototype` and `Object` have no own `runs` / `peak` after the call, and the cleanup only resets state if that assertion fails. Regression check: `pnpm bkit:slop:delta` must report no `boundary/type-suppression` finding in `run-facts.test.ts`.
- Item 2: `modelsBlock records a run worked in a named child chat with that chat as main and leaves out its unnamed root and siblings` (spec in Recommended Remediation item 2, step 1), seen red before the code change and green after.
- Item 2, existing tests whose expectation should change: none predicted (Hypothesis 7). Every `modelsBlock` test names a root chat (`runRows(["claude-code", SID])`, `["antigravity", MAIN]`, `["antigravity", BAD]`, `["cursor", P]`) or links by `matched`, and `workflows.test.ts:3046` / `:3128` name roots (`CL`, `AG`); for those the shared rule gives today's entries. If a run shows otherwise, a test fails only by asserting the old root-as-`main` output for a run that names a child chat; change its expectation to the named chat as `main`, its descendants as `subagent`, and no entry for the unnamed root or siblings. Do not weaken any other assertion.

## Verification Commands

Run `uptime` as its own command before each test command, and start only when the 1-minute load is below 10.

1. `grep -n 'as unknown as' .bkit/core/engine/commands/workflow/run-facts.test.ts` — expect no output.
2. Item 2 red: `pnpm exec vitest run .bkit/core/engine/commands/workflow/run-facts.test.ts -t "modelsBlock records a run worked in a named child chat"` before touching `run-facts.ts` — expect 1 failed; after the change — expect 1 passed.
3. `pnpm bkit:gate:changed .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/.bkit/jsonl.md` — runs every test file naming those paths, Oxlint, Prettier, prose and typecheck.
4. `pnpm build`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade`, then `node dist/cli.js check` — expect no drift.
5. `node dist/cli.js ledgers query --ledger=deferrals --key=688-stats-run-tokens-challenge-out-of-goal-bkit-core-engine-commands-workflow-run-facts-ts-1478-5424f332` — expect `status: CLOSED` and `reason: out-of-goal`.
6. `pnpm bkit:graph:check` — expect no capability-map drift.
7. `pnpm bkit:slop:delta` — expect `passed: true` and no `run-facts.test.ts` or `run-facts.ts` finding.
8. `pnpm bkit:gate:static-unit-integration` (through `bkit tests run`, as the build step does) — the full gate, including the tiers attempt 1 never reached.

## Hypotheses

### Hypothesis 1: The two slop findings are real double casts this branch added in the cleanup of two prototype-pollution tests

#### Reason

The gate log names `.bkit/core/engine/commands/workflow/run-facts.test.ts:2916` and `:2988` under `boundary/type-suppression`, and the plugin `scripts/slop/bkit-slop-type-suppression.mjs` counts only `as unknown as`, `as any` and `@ts-*` directives.

#### Act

`sed -n 2890,3010p .bkit/core/engine/commands/workflow/run-facts.test.ts`; `grep -n 'as unknown as' …run-facts.test.ts`; `git show 5377231935effe4d3d460a2b0a4ff438dd64cb13:…run-facts.test.ts | grep -n 'Object.prototype\|as unknown as'`; `git log --oneline -S 'delete (Object as unknown as Record<string, unknown>)[k]' -- …run-facts.test.ts`.

#### Observe

```
2915:        delete (Object.prototype as Record<string, unknown>)[k];
2916:        delete (Object as unknown as Record<string, unknown>)[k];
2987:        delete (Object.prototype as Record<string, unknown>)[k];
2988:        delete (Object as unknown as Record<string, unknown>)[k];
```

The base file has no `as unknown as` hit. The pickaxe search returns `ecc39cbca chore(688-stats-run-tokens): plan-gaps-remediate group 2 attempt 1` and `cee4468eb chore(688-stats-run-tokens): plan-tests group 2 attempt 1`. Plugin: `const DOUBLE_CAST = /\bas\s+unknown\s+as\b/g;`.

#### Result

CONFIRMED — both flagged lines are `as unknown as` double casts added on this branch in the `finally` cleanup of the Codex test (`:2914-2917`) and the Antigravity test (`:2986-2989`); the single casts on `:2915` / `:2987` match no plugin pattern.

### Hypothesis 2: The findings are phantoms from the live-tree vs clean-base scan asymmetry

#### Reason

Knowledge row `kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba` records `bkit ci slop` reporting untracked or gitignored build output as "added".

#### Act

Opened the row with `bkit ledgers query --ledger=knowledge --key=kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba`; checked `git status --short` and whether the flagged file is tracked and changed against the base.

#### Observe

`git status --short` shows only ` M docs/plans/202612/logs/688-stats-run-tokens/status.jsonl` and `?? …/build-failure-diagnose-1.md`. The flagged path is tracked and its casts arrive in commits `cee4468eb` and `ecc39cbca`.

#### Result

REFUTED — the flagged file is tracked source changed by this branch, not build output.

### Hypothesis 3: The same file already carries a cast-free way to delete a property from `Object` and `Object.prototype`

#### Reason

A cast-free replacement that the repo already compiles and lints is the lowest-risk fix (`Decision order` step 2: existing code is a strong pointer).

#### Act

`git grep -n 'Reflect.deleteProperty(Object' -- '.bkit/core/engine/**'`; the base file grep from Hypothesis 1.

#### Observe

```
.bkit/core/engine/commands/workflow/run-facts.test.ts:4969:        Reflect.deleteProperty(Object.prototype, prop);
.bkit/core/engine/commands/workflow/run-facts.test.ts:4970:        Reflect.deleteProperty(Object, prop);
.bkit/core/engine/commands/workflow/run-facts.test.ts:4971:        Reflect.deleteProperty(Object.prototype.toString, prop);
```

The base revision has the same calls at `:3964` and `:3966`.

#### Result

CONFIRMED — `Reflect.deleteProperty(target, key)` is the file's existing cleanup idiom; it already passes `tsc -p tsconfig.test.json` and Oxlint in this tree, so it needs no cast.

### Hypothesis 4: Earlier gates missed the casts because the per-group and holistic gates never run the slop delta

#### Reason

The casts landed at 18:49 local time, yet `build-holistic-gate-2.log` (20:18) passed and the first slop FAIL came at `build-run-tests`.

#### Act

`head -5` and `grep -n 'bkit-ci\]\|slop'` on `/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/688-stats-run-tokens/build-holistic-gate-2.log`; read `docs/testing.md:725`.

#### Observe

The holistic log runs `bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs …` and holds no `[bkit-ci]` slop line. `docs/testing.md:725` says the changed-files gate runs "`bkit ci prose` on changed non-symlink `.md` files … (`prose`, never `bkit:slop:delta`)".

#### Result

CONFIRMED — the changed-files gate runs no slop delta by design, so a net-new cast first surfaces in `bkit:gate:static`; this explains the timing and is not a separate defect.

### Hypothesis 5: Unit, bats, awake and integration tiers also fail on this tree

#### Reason

The gate chain is `pnpm bkit:gate:static && pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake` then `pnpm test:integration`; the run stopped at the first link.

#### Act

Read `run-tests-1.log` to its end.

#### Observe

The log ends after `passed: false` of `bkit:slop:delta` with four `ELIFECYCLE  Command failed with exit code 1.` lines; no Vitest, bats or integration output appears.

#### Result

INCONCLUSIVE — the later tiers never ran in this attempt, so their state is unknown; the holistic gate 2 changed-files run is the latest evidence for the touched test files.

### Hypothesis 6: `modelsBlock` and `agentContextBlock` disagree for a run worked in a named child chat because only `hostContextBlock` applies the descendants rule

#### Reason

The owner's `directed-change` row (`status.jsonl`, episode `688-models-follow-descendants-rule`, `"by":"owner","via":"manager"`) orders the fix, superseding deferral `688-stats-run-tokens-challenge-out-of-goal-bkit-core-engine-commands-workflow-run-facts-ts-1478-5424f332`, whose source is build challenge round 2 TASK 1 (MEDIUM, `Confidence: proven`).

#### Act

Read `run-facts.ts:1011-1185` (`hostContextBlock`), `:1428-1528` (`modelsBlock`), `shared/chats.ts:750-786` (`groupByRoot`), `:917-925` (Claude Code members) and `:1915-1921` (`readChatSync`).

#### Observe

`hostContextBlock`: `const matched = entry.members.filter((m) => linkedSessions.has(chatFingerprint(host, m.id)));` / `const orchestrators = matched.length > 0 ? matched : root === undefined ? [] : [root];` / `if (!isOrchestrator && (member === root || !isDescendant(member))) continue;` (`:1089-1104`).
`modelsBlock`: `found.add(chatFingerprint(host, entry.id));` (`:1474`), `chat = readChatSync(entry);` (`:1478`), `role: "main"` from `chat.main` (`:1482-1488`), every `chat.subs` member as `subagent` (`:1490-1495`), then `out.push({ role: "main", host, model: null, … source: "read" })` for a named session not in `found` (`:1519-1525`).
`readChatSync`: `const [main, ...subs] = entry.members;`. Challenge evidence: `models` = `[main mgr-model, subagent w1-model build, subagent w2-model planner, subagent x-model explore, main null]` while `context.byAgent` = `{orchestrator: {peak: 10, runs: 1}}`.

#### Result

CONFIRMED — `modelsBlock` always treats `members[0]` as `main` and every other member as `subagent`, and records only the root's fingerprint in `found`; the descendants rule exists only inline in `hostContextBlock`.

### Hypothesis 7: Applying the shared descendants rule to `modelsBlock` changes no existing test's expectation

#### Reason

The coordinator asks for every existing test the change breaks. Output changes only where the rule picks other members than "root as `main`, all others as `subagent`".

#### Act

`groupByRoot` (`shared/chats.ts:750-786`) is used by Codex (`:1083`), OpenCode (`:1228`), Cursor (`:1533`) and Antigravity (`:1835`); Claude Code members are the root plus subs with `parent: sessionId` (`:918-921`). Listed every chat each `modelsBlock` test names (`awk` over `run-facts.test.ts:3592-4260` for `runRows(` / `chat: {`) and the close tests in `workflows.test.ts:3016-3175`; `find_referencing_symbols modelsBlock` (only caller `workflows.ts:1988`); `git grep -l` for `modelsBlock` / `outcome.models`.

#### Observe

Every `modelsBlock` test names a root: `runRows(["claude-code", SID])`, `runRows(["antigravity", MAIN])`, `runRows(["antigravity", BAD])`, `runRows(["cursor", P])`, or `runRows(["unknown", …])` (link `matched`, so no member is named). `workflows.test.ts` names `sessionRow("build", …, "claude-code", CL)` and `sessionRow("design", …, "antigravity", AG)`. In `groupByRoot` every kid's parent chain reaches the root, so with the root named or no member named the rule yields `orchestrator` = root and `subagent` = every other member, which is today's output.

#### Result

INCONCLUSIVE — static reading predicts no existing test changes its expectation, but no test was run (diagnosis only); the remediator must confirm with the commands in `Verification Commands`.
