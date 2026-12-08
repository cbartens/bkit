Enforced: true
Red: 9
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/947-compaction-agents-skip-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "RULES_COMPACT_ADVISORY matches BKIT_RULES_COMPACT_ADVISORY in preflight-rules.sh byte for byte" | red | failure: RULES_COMPACT_ADVISORY not found in session-rules-advisory.js: expected null not to be null |
| 1 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "codex bkit-rules.cjs emits compact advisory on SessionStart source compact and startup advisory otherwise" | red | failure: expected false to be true // Object.is equality |
| 1 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended" | red | failure: expected 'undefined' to be 'function' // Object.is equality |
| 2 | `.bkit/core/engine/install/write.test.ts` "replaces unedited retired codex and opencode bkit-rules drivers and warns on edited stale drivers" | red | failure: .codex/hooks/bkit-rules.cjs dryRun: expected [ { …(2) } ] to deeply equal [ { …(2) } ] |
| 2 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers" | red | failure: expected false to be true // Object.is equality |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header" | red | failure: expected 'undefined' to be 'function' // Object.is equality |
| 4 | `scripts/harvest/bkit-harvest.test.mjs` "counts post-compaction .agents/rules.md re-reads beside compactions" | red | failure: Expected values to be strictly equal: undefined !== 1 |
| 4 | `.bkit/core/engine/ledgers/telemetry.test.ts` "accepts additive compactionRulesRereads and rejects mismatched totals while keeping older rows valid" | red | failure: expected { …(2) } to deeply equal { …(2) } |
| 4 | `.bkit/core/engine/commands/analysis.test.ts` "aggregates post-compaction rules re-read counts and rate and handles zero-compaction runs" | red | failure: expected '[bkit-analysis] Telemetry rows: 2 \| m…' to contain '[bkit-analysis] (workflow) Post-compa…' |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 308ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip

 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts (20 tests | 3 failed) 1273ms
   ❯ opencode plugin — the rules-read advisory (8)
     ✓ opencode plugin appends the rules advisory to the first tool result 37ms
     ✓ opencode plugin appends nothing on the second call in the same session 3ms
     ✓ opencode plugin fails open on a malformed hook input 2ms
     ✓ opencode plugin keeps the advisory for the next call when the first result is missing 2ms
     ✓ the 1.x driver delivers the same advisory once per session 2ms
     ✓ the 1.x driver keeps the advisory when the first output is not an object 2ms
     ✓ opencode plugin advises once per session when no state dir can be written 4ms
     × opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended 22ms
   ❯ codex hook — the rules-read advisory (5)
     ✓ codex hook writes the rules advisory as additionalContext once per session 124ms
     ✓ codex hook fails open on an empty payload 58ms
     ✓ an unknown session id still yields the advisory once and never throws 112ms
     ✓ an unwritable state dir returns the advisory once per session, not on every call 282ms
     × codex bkit-rules.cjs emits compact advisory on SessionStart source compact and startup advisory otherwise 3ms
   ✓ antigravity hook — the rules-read advisory (3)
     ✓ antigravity hook injects systemMessage once on SessionStart and suppresses repeat / PreToolUse 202ms
     ✓ antigravity hook falls back to deny-once on PreToolUse when SessionStart has not run 143ms
     ✓ the antigravity retry store never persists a raw command line 135ms
   ✓ every rendered advisory hook (1)
     ✓ every rendered advisory hook names .agents/rules.md and not AGENTS.md 128ms
   ❯ the shared rules-read advisory (3)
     ✓ the shared advisory names .agents/rules.md and not AGENTS.md 1ms
     ✓ the shell part and the JS part hold the byte-identical advisory string 0ms
     × RULES_COMPACT_ADVISORY matches BKIT_RULES_COMPACT_ADVISORY in preflight-rules.sh byte for byte 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts > opencode plugin — the rules-read advisory > opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended
AssertionError: expected 'undefined' to be 'function' // Object.is equality

Expected: "function"
Received: "undefined"

 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:309:37
    307|     const v1Hooks = await freshPlugin.server();
    308|     expect(typeof v1Hooks["tool.execute.after"]).toBe("function");
    309|     expect(typeof v1Hooks["event"]).toBe("function");
       |                                     ^
    310|     const v1After = requireHookFn(v1Hooks["tool.execute.after"], "tool…
    311|     const v1Event = requireHookFn(v1Hooks["event"], "event");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts > codex hook — the rules-read advisory > codex bkit-rules.cjs emits compact advisory on SessionStart source compact and startup advisory otherwise
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:467:56
    465|       hooks: Record<string, unknown>;
    466|     };
    467|     expect(Array.isArray(hooksDoc.hooks.SessionStart)).toBe(true);
       |                                                        ^
    468|     expect(JSON.stringify(hooksDoc.hooks.SessionStart)).toContain(".co…
    469|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts > the shared rules-read advisory > RULES_COMPACT_ADVISORY matches BKIT_RULES_COMPACT_ADVISORY in preflight-rules.sh byte for byte
AssertionError: RULES_COMPACT_ADVISORY not found in session-rules-advisory.js: expected null not to be null
 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:677:90
    675|     const jsSrc = fs.readFileSync(path.join(PARTS_DIR, "session-rules-…
    676|     const jsMatch = /^const RULES_COMPACT_ADVISORY =\s*"([^"]*)";$/m.e…
    677|     expect(jsMatch, "RULES_COMPACT_ADVISORY not found in session-rules…
       |                                                                                          ^
    678|
    679|     expect(shellMatch![1]).toContain(".agents/rules.md");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 17 passed (20)
   Start at  12:41:02
   Duration  1.56s (tests 94%, setup 3%, transform 1%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-uUZr8D/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/install/write.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/install/write.test.ts

Found 0 warnings and 0 errors.
Finished in 324ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/install/write.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/install/write.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip

stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-rIPi3P/architecture.md — skipping (expected exactly one start/end)

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > drops a retired entry even when the template is otherwise contained
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > dry run records the same write and leaves the file untouched
[bkit] .claude/settings.json: would remove "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a grant bkit would remove for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a second run after pruning writes nothing
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a contained template with a retired entry writes the pruned document in the file's own order
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

 ❯ .bkit/core/engine/install/write.test.ts (126 tests | 1 failed) 343ms
   ✓ writeTier1 (5)
     ✓ writes file when dest missing 6ms
     ✓ rewrites file when dest exists with different content (idempotent rewrite) 2ms
     ✓ no-op when dest matches src (idempotent — no double-count) 2ms
     ✓ substitutes tokens in dest content 2ms
     ✓ dry-run does not write to disk but records write in WriteSet 1ms
   ✓ writeTier2 — html-comment markers (5)
     ✓ appends block at EOF when dest exists with no markers (consumer content preserved) 3ms
     ✓ updates only bkit block when dest already has markers 3ms
     ✓ writes whole file when dest is missing 2ms
     ✓ dry-run records write without touching disk 1ms
     ✓ does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption) 3ms
   ✓ writeTier2 — retired Antigravity drivers (docs/migrations.md) (8)
     ✓ bkit-gateguard.cjs: an unedited 5.1.0 driver is replaced by the whole new file 8ms
     ✓ bkit-gateguard.cjs: dry-run reports the replacement without writing 3ms
     ✓ bkit-gateguard.cjs: an edited 5.1.0 driver is kept and gets a printed fix 6ms
     ✓ bkit-guardrails.cjs: an unedited 5.1.0 driver is replaced by the whole new file 10ms
     ✓ bkit-guardrails.cjs: dry-run reports the replacement without writing 4ms
     ✓ bkit-guardrails.cjs: an edited 5.1.0 driver is kept and gets a printed fix 6ms
     ✓ replaces unedited retired antigravity readguard and rules drivers 17ms
     ✓ warns on edited stale antigravity readguard and rules drivers 14ms
   ✓ writeTier2 — retired Claude Code guardrails driver (docs/migrations.md) (5)
     ✓ an unedited 6.1.1 driver is replaced by the whole new file, which emits the deny 8ms
     ✓ an edited driver without a permissionDecision emit is kept and gets a printed fix 6ms
     ✓ an edited driver that already emits permissionDecision is kept with no warning 5ms
     ✓ the Antigravity fix never fires for a Claude driver writing hookSpecificOutput 5ms
     ✓ no retired hash matches the driver of the template bkit ships today 3ms
   ✓ writeTier2 — retired Codex guardrails driver (docs/migrations.md) (3)
     ✓ an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command 10ms
     ✓ an edited Codex driver is kept and gets a printed fix 8ms
     ✓ an edited Codex driver that already handles hold is kept with no warning 8ms
   ✓ ensurePackageJsonScripts (9)
     ✓ returns missingPkg=true when package.json does not exist 1ms
     ✓ returns malformed=true when package.json is invalid JSON 2ms
     ✓ seeds scripts block when absent 2ms
     ✓ adds only missing scripts; preserves existing values verbatim 1ms
     ✓ is a no-op (no write) when all scripts already present 1ms
     ✓ dryRun=true records drift in WriteSet but does not write to disk 1ms
     ✓ preserves 4-space indent style of original package.json 1ms
     ✓ preserves trailing newline of original package.json 1ms
     ✓ is idempotent across two consecutive runs 1ms
   ✓ detectMarkerStyle (11)
     ✓ bare html marker → a
<!-- bkit:start -->
x
<!-- bkit:end -->
 1ms
     ✓ hash-prefixed html marker → # <!-- bkit:start -->
x
# <!-- bkit:end -->
 1ms
     ✓ slash-prefixed html marker → // <!-- bkit:start -->
x
// <!-- bkit:end -->
 1ms
     ✓ slash marker → // bkit:start
x
// bkit:end
 1ms
     ✓ marker quoted in prose → null 1ms
     ✓ hash marker with a trailing label → null 1ms
     ✓ indented hash marker → null 1ms
     ✓ marker embedded mid-line → null 1ms
     ✓ no markers → null 1ms
     ✓ empty content → null 0ms
     ✓ every detected style is one stripManagedBlock can strip 1ms
   ✓ stripManagedBlock — html-comment markers (7)
     ✓ removes the managed block and marker lines from content 1ms
     ✓ returns content unchanged when markers are absent 1ms
     ✓ returns content unchanged when markers are duplicated (safety guard) 1ms
     ✓ returns content unchanged when markers are inverted (safety guard) 1ms
     ✓ is idempotent — calling twice produces same result 1ms
     ✓ strips block when content only contains the managed block 1ms
     ✓ preserves consumer content above AND below the block 1ms
   ✓ stripManagedBlock — slash-comment markers (4)
     ✓ removes slash-comment managed block from JS/TS files 1ms
     ✓ returns content unchanged when slash markers are absent 1ms
     ✓ does not strip html-comment block when style is slash-comment 1ms
     ✓ does not strip slash-comment block when style is html-comment 0ms
   ✓ stripManagedBlock — whitespace handling (BAR-138 lesson) (2)
     ✓ does not use greedy whitespace regex — only removes the managed block region 1ms
     ✓ handles marker with no blank lines around it 1ms
   ✓ deepMergeJson (8)
     ✓ (1) primitives: override wins over base 1ms
     ✓ (2) arrays: override replaces base entirely (no concat) 1ms
     ✓ (3) objects: merge recursively; override keys win; base keys retained 1ms
     ✓ (4) array inside object: override array replaces base array (not concat) 1ms
     ✓ (5) claude settings.json case: consumer Stop hook survives bkit SessionStart update 1ms
     ✓ (6) null base with object override: override wins wholesale 1ms
     ✓ (7) template (override) key order wins for order-significant maps (#255 P2-10) 1ms
     ✓ (8) template keys first (template order), consumer-only keys appended 1ms
   ✓ deepContains (8)
     ✓ (1) ok=true when consumer is a superset of template (objects nested 4 levels) 1ms
     ✓ (2) ok=false with missing paths when a template key is absent from consumer 1ms
     ✓ (3) ok=false with mismatched paths when a leaf primitive differs 1ms
     ✓ (4) array-of-primitives uses subset semantics 1ms
     ✓ (5) array-of-objects uses order-insensitive deep-equal element-wise containment 1ms
     ✓ (6) array-of-objects asymmetric size: template 1 element, consumer 2 elements → ok=true 1ms
     ✓ (7) mixed-array (primitives + objects) uses element-wise per-type semantics; missing reports element index path 1ms
     ✓ (8) null-input boundary cases: (null,null)→ok; (null,obj)→ok; (obj,null)→missing 1ms
   ✓ writeTier2JsonContained (7)
     ✓ writes template as-is when destination is missing 2ms
     ✓ deep-merges and idempotents on re-run with identical state 3ms
     ✓ schema-flip: type-mismatched same-path values → template wins on deep-merge 2ms
     ✓ malformed destination → throws with actionable error message (does NOT overwrite) 3ms
     ✓ dry-run: records write in WriteSet without touching disk 2ms
     ✓ prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained 5ms
     ✓ does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained 2ms
   ✓ retired settings entries — find and prune (11)
     ✓ shipped list holds mcp__claude_ai_Linear__* for .claude/settings.json permissions.allow 1ms
     ✓ removes the retired force-with-lease allow row and keeps the person's entries 1ms
     ✓ removes a retired entry and keeps the person's entries beside it 1ms
     ✓ returns a document without the retired entry unchanged and a second prune changes nothing 1ms
     ✓ reports an edited variant as edited and never removes it 1ms
     ✓ does not report an entry the template ships as edited 1ms
     ✓ matches the file by repo-relative path whether the destination is relative or absolute 3ms
     ✓ does not remove a deny rule named by an injected retired list 1ms
     ✓ removes every Linear connector tool grant bkit shipped in v0.4.0-v2.2.3 and reports none as edited 1ms
     ✓ reports a look-alike that starts like two retired entries once, naming the closer one 2ms
     ✓ prunes a retired entry in any host file the list names 0ms
   ✓ writeTier2JsonContained — retired settings entries (16)
     ✓ drops a retired entry even when the template is otherwise contained 3ms
     ✓ dry run records the same write and leaves the file untouched 2ms
     ✓ a second run after pruning writes nothing 2ms
     ✓ keeps an edited variant and warns with the file and the entry 2ms
     ✓ warns that a look-alike starts like the retired entry and is kept, without calling it an edited copy 2ms
     ✓ with an advisory list (dry run true), a look-alike adds no advisory and prints nothing 2ms
     ✓ with an advisory list (dry run false), a look-alike adds no advisory and prints nothing 3ms
     ✓ a contained template with a retired entry writes the pruned document in the file's own order 3ms
     ✓ a real run with an advisory list prints that it removed the entry and adds no upgrade advisory 2ms
     ✓ a dry run with an advisory list reports the retired entry as an advisory to run bkit upgrade 2ms
     ✓ a real run without an advisory list names each entry it removed 2ms
     ✓ a real run prints the advice to keep a removed grant once per file, naming the personal and the team route 2ms
     ✓ a dry run words the advice as a grant bkit would remove 2ms
     ✓ a removed grant that a derived wildcard covers is named as covered, with no route to keep it (dry run false) 3ms
     ✓ a removed grant that a derived wildcard covers is named as covered, with no route to keep it (dry run true) 9ms
     ✓ a retired value held twice is named once, in the printed lines and in the advisory 22ms
   ✓ retired settings list — shipped settings (1)
     ✓ no retired value is in the shipped .bkit/shared/.claude/settings.json at its path 4ms
   ✓ retired settings list — docs/migrations.md (1)
     ✓ every entry on the retired settings list has a docs/migrations.md row naming its source tags 3ms
   ✓ Phase 3 — install/write.ts doc-block no Tier 1/2/3 strings (1)
     ✓ install/write.ts contains no 'Tier 1', 'Tier 2', or 'Tier 3' strings (single-model semantics) 1ms
   ✓ cursor-v1-schema (1)
     ✓ parsed template has version===1, hooks.sessionStart/sessionStop arrays, no __bkit__, no flat-array hooks 1ms
   ✓ writeTier2 — markdown dest holding an older unmarked copy (2)
     ✓ skips instead of appending a second copy below the old one 3ms
     ✓ still appends to the consumer's own doc that only shares the title 2ms
   ✓ executable bit drift (4)
     ✓ writeTier2 dry run records a hook that lost its bit and leaves the mode alone 3ms
     ✓ writeTier2 restores the bit once, recorded once 3ms
     ✓ writeTier1 restores the bit on byte-identical content 3ms
     ✓ a non-executable source leaves the destination mode alone 2ms
   ✓ mergeManagedJson (6)
     ✓ merges managed lists while keeping consumer-added entries 1ms
     ✓ keeps a consumer hook placed inside a bkit hook group 1ms
     ✓ prunes bkit-rules.cjs from PreToolUse when template moves it to SessionStart 1ms
     ✓ does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson 3ms
     ✓ preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name 4ms
     ✓ keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks 3ms
   ❯ writeTier2 — retired Codex and OpenCode bkit-rules drivers (docs/migrations.md) (1)
     × replaces unedited retired codex and opencode bkit-rules drivers and warns on edited stale drivers 17ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/write.test.ts > writeTier2 — retired Codex and OpenCode bkit-rules drivers (docs/migrations.md) > replaces unedited retired codex and opencode bkit-rules drivers and warns on edited stale drivers
AssertionError: .codex/hooks/bkit-rules.cjs dryRun: expected [ { …(2) } ] to deeply equal [ { …(2) } ]

- Expected
+ Received

  [
    {
-     "action": "write",
+     "action": "update",
      "path": "/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-ICxCay/.codex/hooks/bkit-rules.cjs",
    },
  ]

 ❯ .bkit/core/engine/install/write.test.ts:2442:45
    2440|       const dryWs = makeWriteSet();
    2441|       writeTier2(src, dst, TOKENS, "slash-comment", true, dryWs);
    2442|       expect(dryWs.writes, `${rel} dryRun`).toEqual([{ path: dst, acti…
       |                                             ^
    2443|       expect(fs.readFileSync(dst, "utf-8")).toBe(legacy);
    2444|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 125 passed (126)
   Start at  12:41:06
   Duration  665ms (tests 73%, setup 10%, import 10%, transform 7%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-m6Awqq/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/install/upgrade.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/install/upgrade.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 316ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/install/upgrade.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/install/upgrade.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > does not silently overwrite consumer drift in --non-interactive mode
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > conflict list has relPath and both content versions for AI-actionable diff
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] upgrade: .claude/agents/bkit-test.md

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > .gitignore — consumer secret-protection rules survive; bkit block is updated (the #129 case)
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > .gitattributes — consumer custom attributes outside the block survive
[bkit-upgrade] upgrade (merge): .gitattributes

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > docs/*.md — consumer prose AFTER bkit:end survives even with NO manifest entry (content-detected)
[bkit-upgrade] upgrade (merge): docs/testing.md

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > dest has NO bkit markers — block is appended at EOF, all consumer content preserved
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer keys (json deep-merge) > .claude/settings.json — consumer mcpServers survives; bkit keys merged in (the #129 case)
[bkit-upgrade] upgrade (merge): .claude/settings.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade is idempotent for block-merge formats > records the merged on-disk hash and skips on the second run
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade of an owned whole-file candidate > auto-updates when there is no consumer drift
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade of an owned whole-file candidate > honors contentOverride — writes rendered content, never the raw template
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade substitutes template tokens (#129 §2) > seeds an absent byte-equal file with {{DEFAULT_BRANCH}} resolved, not literal
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

 ❯ .bkit/core/engine/commands/install/upgrade.integration.test.ts (88 tests | 1 failed) 295724ms
   ✓ upgrade integration: consumer customizations (4)
     ✓ detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved) 11ms
     ✓ does not silently overwrite consumer drift in --non-interactive mode 9ms
     ✓ conflict list has relPath and both content versions for AI-actionable diff 6ms
     ✓ upgrades non-conflicting file while preserving conflicting consumer file 10ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 947ms
     ✓ install --claude does not write Serena or graphify examples 1481ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 800ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 864ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 1089ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 1110ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 4159ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 2933ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 3211ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 6870ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 4360ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 4088ms
     ✓ malformed .mcp.json fails install instead of being overwritten 858ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 4121ms
     ✓ an adopted copy of every template survives upgrade and check 5069ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 6959ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 4563ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1765ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 6775ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 5845ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 3273ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 9996ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 6479ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 4503ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 4258ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 7790ms
     ✓ branded script migration is idempotent and dry-run writes nothing 6284ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 5073ms
     ✓ a dry-run hook and CI token migration writes nothing 2685ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 5750ms
     ✓ a second check-name migration writes nothing 8077ms
     ✓ a dry-run check-name migration writes and moves nothing 2439ms
     ✓ a second Vale migration and a dry run write nothing 8151ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 5558ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 3655ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 4557ms
   ✓ upgrade-preservation (9)
     ✓ upgrade preserves consumer content outside the bkit block (markered-text) (4)
       ✓ .gitignore — consumer secret-protection rules survive; bkit block is updated (the #129 case) 6ms
       ✓ .gitattributes — consumer custom attributes outside the block survive 4ms
       ✓ docs/*.md — consumer prose AFTER bkit:end survives even with NO manifest entry (content-detected) 5ms
       ✓ dest has NO bkit markers — block is appended at EOF, all consumer content preserved 5ms
     ✓ upgrade preserves consumer keys (json deep-merge) (1)
       ✓ .claude/settings.json — consumer mcpServers survives; bkit keys merged in (the #129 case) 7ms
     ✓ upgrade is idempotent for block-merge formats (1)
       ✓ records the merged on-disk hash and skips on the second run 7ms
     ✓ upgrade of an owned whole-file candidate (2)
       ✓ auto-updates when there is no consumer drift 5ms
       ✓ honors contentOverride — writes rendered content, never the raw template 3ms
     ✓ upgrade substitutes template tokens (#129 §2) (1)
       ✓ seeds an absent byte-equal file with {{DEFAULT_BRANCH}} resolved, not literal 4ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 3406ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 3713ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 6592ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 5967ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 5413ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 3064ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 3100ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 4051ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 4757ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 4219ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 2334ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 715ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 750ms
     ✓ passes -w when the consumer is a pnpm workspace root 701ms
     ✓ starts the package runner for the install and the re-exec 1217ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 699ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 3755ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 4510ms
     ✓ migrates legacy ownership without changing project text or core ownership 5138ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 3941ms
     ✓ previews project document migration without mutating the checkout 2789ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 4860ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 3114ms
     ✓ upgrade names the missing root lint-staged config with the copy command 3934ms
     ✓ install names the missing root lint-staged config under its own log prefix 3328ms
     ✓ check names the missing root lint-staged config under its own log prefix 4342ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 2893ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 2671ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 3982ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 2514ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 4421ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 9298ms
     ✓ upgrade names each retired entry it removed 5204ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 3233ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 4542ms
     ✓ upgrade over a contained settings file changes only the retired line 2217ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1922ms
   ❯ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 3379ms
     × upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 2552ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/install/upgrade.integration.test.ts > #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group > upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/install/upgrade.integration.test.ts:3462:58
    3460|       hooks: Record<string, unknown>;
    3461|     };
    3462|     expect(Array.isArray(hooksAfter.hooks.SessionStart)).toBe(true);
       |                                                          ^
    3463|     expect(JSON.stringify(hooksAfter.hooks.SessionStart)).toContain(".…
    3464|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 87 passed (88)
   Start at  12:41:09
   Duration  296.44s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-dFne6n/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

Found 0 warnings and 0 errors.
Finished in 422ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (354 tests | 1 failed) 588ms
   ✓ interrupted reviewers (3)
     ✓ routes a different refused reviewer through its own continuation 5ms
     ✓ indexes interrupted review between Finish and Resume with its three carriers 3ms
     ✓ bounds interrupted reviewer recovery before completion 5ms
   ✓ finish repair (1)
     ✓ continues after a successful finish repair in every phase 5ms
   ✓ engine calls (19)
     ✓ auto calls only verbs and flags the CLI has 1ms
     ✓ design calls only verbs and flags the CLI has 2ms
     ✓ plan calls only verbs and flags the CLI has 1ms
     ✓ build calls only verbs and flags the CLI has 4ms
     ✓ debug calls only verbs and flags the CLI has 2ms
     ✓ ship calls only verbs and flags the CLI has 3ms
     ✓ the call check reports an unknown verb and an unknown flag 0ms
     ✓ no workflow names a removed sub-plan flag 2ms
     ✓ no prompt names a Result: launch line or a structured result file 5ms
     ✓ no workflow names a Result: line, a -result.json file or a result-file render 4ms
     ✓ no prompt or workflow names --result-file 5ms
     ✓ no workflow names decision-items.json or decisions compose 2ms
     ✓ no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log 2ms
     ✓ every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr 3ms
     ✓ no prompt or workflow writes a file with a shell heredoc 5ms
     ✓ no bkit-build bash block puts the owner's words inside a double-quoted argument 1ms
     ✓ no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason 3ms
     ✓ bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check 2ms
     ✓ the steps finish re-ask passes the printed problem 3ms
   ✓ bkit lookup (6)
     ✓ auto resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ design resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ plan resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ build resolves the binary once, in Step 1, and holds it as BKIT 2ms
     ✓ debug resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ ship resolves the binary once, in Step 1, and holds it as BKIT 1ms
   ✓ gate logs (13)
     ✓ auto writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ design writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ plan writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ build writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ debug writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ ship writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 2ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ debug writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build never copies or clamps a gate log by hand 2ms
     ✓ debug never copies or clamps a gate log by hand 1ms
     ✓ build routes the test failures on the engine's count, never a count from the log 1ms
     ✓ debug routes the test failures on the engine's count, never a count from the log 0ms
   ✓ debug Step 1 start decisions (3)
     ✓ decides attempt, mode, repro and gates with one `status route --prompt-file` 3ms
     ✓ reconstructs nothing in shell or prose 1ms
     ✓ Step 3 reads `[live=off]` from the gates, never from the input file 1ms
   ✓ Step 1 FID check (10)
     ✓ design resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ plan resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ build resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ debug resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ ship resolves the FID at Step 1 with `fids resolve`, outside every tracker block 2ms
     ✓ design writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ plan writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ build writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ debug writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ ship writes the session prompt to a file and reads it with `fids parse` 1ms
   ✓ resume facts (15)
     ✓ build resumes an open decision from `openDecision`, not a file scan 1ms
     ✓ build re-runs a red gate pause instead of asking it 1ms
     ✓ resume takes every pause returned by the engine, including a readable uncounted legacy pause 1ms
     ✓ the verify gate retry preserves its selected files and finishes with only the current run's evidence 22ms
     ✓ the holistic gate retry preserves its selected files and finishes with only the current run's evidence 22ms
     ✓ the Decision Pause holds rerunFrom from decisions counts 1ms
     ✓ each ordinary pause replaces its display and route after its final successful check 1ms
     ✓ a Try again on a gate-only verify or holistic pause takes the Gate rerun route before the fix-round routes 2ms
     ✓ a resumed counted pause restores RERUN_FROM before owner-answer routing 1ms
     ✓ a repaired pause uses the successful check's route and word-for-word loop display 1ms
     ✓ a valid counted resume refreshes its display and a readable legacy pause uses its own questions 1ms
     ✓ Resume asks every other open pause at Decision Pause step 3 1ms
     ✓ build leaves the red-gate re-run conditions to status resume 1ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 1ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 1ms
   ✓ pre-worktree commit (3)
     ✓ design passes the repo root explicitly 1ms
     ✓ plan passes the repo root explicitly 5ms
     ✓ build passes the repo root explicitly 1ms
   ✓ Failure Path (23)
     ✓ design records the failure through one `workflows fail` call 1ms
     ✓ plan records the failure through one `workflows fail` call 1ms
     ✓ build records the failure through one `workflows fail` call 1ms
     ✓ debug records the failure through one `workflows fail` call 1ms
     ✓ ship records the failure through one `workflows fail` call 1ms
     ✓ design always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ plan always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ build always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ debug always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ design follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ plan follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ build follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ debug follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ ship follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ bkit-debug.md: the Loop Question's Stop takes the Failure Path's handover route, exit 80 included 1ms
     ✓ bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch 2ms
     ✓ bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch 1ms
     ✓ design removes only files the run created by mistake, never other agents' changes 1ms
     ✓ plan removes only files the run created by mistake, never other agents' changes 1ms
     ✓ build removes only files the run created by mistake, never other agents' changes 1ms
     ✓ debug removes only files the run created by mistake, never other agents' changes 1ms
     ✓ ship flushes through `workflows handover --flush` 1ms
     ✓ build routes exit 5 (lock left in place) on, like exit 0 1ms
   ✓ build (48)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 1ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 1ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 1ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 1ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 0ms
     ✓ the decision row records its route, which `status resume` maps 1ms
     ✓ the last allowed challenge round never runs another 2ms
     ✓ challenge merge exit 23 gets the same one retry as exit 22 1ms
     ✓ an execute cap stop is a handover, never a FAIL attempt 1ms
     ✓ build challenge runs the size gate first 1ms
     ✓ Branch Sync merges docs and finishes as its own step 1ms
     ✓ Plan Convert checks the plan, converts one with no task markers, and re-checks 1ms
     ✓ Plan Convert leaves a valid plan with no newer comments alone 1ms
     ✓ build's comment numbers match the step table 14ms
     ✓ the convert step posts under Plan Convert's number and title 1ms
     ✓ Plan Convert's finish carries the plan-check log as an optional artifact 1ms
     ✓ Plan Current posts a comment whether it runs or skips 1ms
     ✓ Plan Current's skipped comment says no plan anchor 1ms
     ✓ issue comments newer than a valid plan send the build through convert once 1ms
     ✓ only convert reads the build-input file, and nothing reads a sub-plan 2ms
     ✓ Step 7 takes the next group's brief and hands execute its path 1ms
     ✓ Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute 1ms
     ✓ a re-run gate that is still red reaches the Decision Pause through the round count 1ms
     ✓ a green re-run gate continues without asking 1ms
     ✓ Step 8 verifies a diff cut from the group's start commit 1ms
     ✓ the Decision Pause checks a red gate against the base commit before counting 1ms
     ✓ a red holistic gate routes to the holistic fix round with a Holistic gate Context line 1ms
     ✓ a holistic pause with a red gate asks the loop question and never routes continue 1ms
     ✓ the Decision Pause reads a red holistic gate's log for the base check 1ms
     ✓ Step 10 reads no cleanBase and holds no HOLISTIC_BASE 1ms
     ✓ a no-progress round after a red gate pauses with the loop question 0ms
     ✓ a failing gate or suite test is never a pause item 1ms
     ✓ group-mode verify logs no gap for a test the group gate runs 0ms
     ✓ the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read 0ms
     ✓ a Fix now edit is checked with plan-check before the loop goes on 0ms
     ✓ a Fix now challenge task is rewritten to the owner's direction in place 0ms
     ✓ a hard blocker answered Fix now with no direction is asked again 0ms
     ✓ each Fix now item records its Fix task line before the decision row is finished 0ms
     ✓ Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check 1ms
     ✓ mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing 2ms
     ✓ the owner decisions contract names the task block as the Fix now carrier 0ms
     ✓ Decision Pause step 5 writes no second acceptance for a reopened DECIDED or ASSUMED pause 0ms
     ✓ an Accept replaces the task's TEST EXCEPTION field with the owner's reason and date 0ms
     ✓ build writes one input file with every input in Step 2, before any plan check 1ms
     ✓ convert and plan-generate prompts (3)
       ✓ convert copies an input's TEST EXCEPTION and never writes its own 0ms
       ✓ convert names no plan format but the task-block one 0ms
       ✓ convert reads the whole input file; the newer text wins where it and the plan disagree 0ms
     ✓ records the PR URL in artifacts, not a prUrl field 1ms
   ✓ live docs (1)
     ✓ live docs name no build step the table does not carry 3ms
   ✓ resume (10)
     ✓ design: the Resume line calls `status resume` 1ms
     ✓ plan: the Resume line calls `status resume` 0ms
     ✓ build: the Resume line calls `status resume` 1ms
     ✓ debug: the Resume line calls `status resume` 0ms
     ✓ ship: the Resume line calls `status resume` 0ms
     ✓ design: the step table matches the step headings and their --step= calls 2ms
     ✓ plan: the step table matches the step headings and their --step= calls 1ms
     ✓ build: the step table matches the step headings and their --step= calls 2ms
     ✓ debug: the step table matches the step headings and their --step= calls 3ms
     ✓ ship: the step table matches the step headings and their --step= calls 1ms
   ✓ plan convert skip row (1)
     ✓ writes a build-plan-convert row on the no-conversion route 2ms
   ✓ promoted parsers (1)
     ✓ holds the workflows to the step table 5ms
   ✓ debug (1)
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ verdict headers re-ask on PENDING (exit 5) as well as invalid (exit 6) (10)
     ✓ design: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ plan: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ build: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ debug: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ ship: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ design never reads a verdict outside `steps finish` 1ms
     ✓ plan never reads a verdict outside `steps finish` 1ms
     ✓ build never reads a verdict outside `steps finish` 1ms
     ✓ debug never reads a verdict outside `steps finish` 1ms
     ✓ ship never reads a verdict outside `steps finish` 1ms
   ✓ status route --require=strategy (3)
     ✓ status route --require=strategy is used at exactly the four strategy-routing sites 2ms
     ✓ every strategy route site holds repeatTests and passes Repeat tests in the agent Context 2ms
     ✓ gaps remediate and failure diagnose apply PIVOT and FINAL to Repeat tests only 0ms
   ✓ auto (2)
     ✓ resolves phase, mode and the CI context with one `runs context` call 0ms
     ✓ workflows impose no blanket runtime deadline on workflows or subagents 2ms
   ✓ diff per reader (10)
     ✓ build /Failure Path/ writes the diff right before its agents 1ms
     ✓ build /Step 10 — / writes the diff right before its agents 1ms
     ✓ build /Step 11 — Build Challenge/ writes the diff right before its agents 1ms
     ✓ debug /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Step 5 — / writes the diff right before its agents 1ms
     ✓ build group verify cuts its own diff from the group's start, right before the agent 1ms
     ✓ build hands no agent a raw `git diff` 1ms
     ✓ debug hands no agent a raw `git diff` 1ms
     ✓ ship hands no agent a raw `git diff` 1ms
   ✓ ship (8)
     ✓ ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-12 1ms
     ✓ post-merge check reads the capstone job alone, at the squash commit 0ms
     ✓ the post-merge gate does its own wait: one command, no separate probe or wait 0ms
     ✓ the close removes the worktree and deletes the branch through the command, then leaves it 1ms
     ✓ brings local dev level through `branches sync-dev`, never a checkout 0ms
     ✓ skill prune warns and carries on rather than stopping the ship 1ms
     ✓ re-validates through `runs revalidate` and merges through `prs merge --match-head` 1ms
     ✓ closes through `workflows close --flush` 0ms
   ✓ plan caps (2)
     ✓ no prompt or workflow states a literal group cap 10ms
     ✓ plan and build hold the caps `repo info` prints 1ms
   ✓ plan (4)
     ✓ plan runs one review round 1ms
     ✓ bkit-plan runs plan-check after every plan-writing step 1ms
     ✓ Fetch Context passes related-issues.md as a derived artifact 0ms
     ✓ carries draft formatting findings through review and update, with a strict final check 1ms
   ✓ design and plan close (9)
     ✓ uses phase-owned related issue paths for every tracker 24ms
     ✓ replaces each phase fallback with one complete fenced result 9ms
     ✓ design lands on dev through `branches land` 1ms
     ✓ plan lands on dev through `branches land` 1ms
     ✓ design reads its related issues through one `issues related` call 1ms
     ✓ plan reads its related issues through one `issues related` call 0ms
     ✓ debug reads its related issues through one `issues related` call 1ms
     ✓ design close names the file that holds the open questions 1ms
     ✓ plan close names the file that holds the open questions 0ms
   ✓ PR fallback (6)
     ✓ auto: every create_pull_request step passes the printed bodyFile 0ms
     ✓ design: every create_pull_request step passes the printed bodyFile 0ms
     ✓ plan: every create_pull_request step passes the printed bodyFile 0ms
     ✓ build: every create_pull_request step passes the printed bodyFile 1ms
     ✓ debug: every create_pull_request step passes the printed bodyFile 1ms
     ✓ ship: every create_pull_request step passes the printed bodyFile 1ms
   ✓ highest-version lookups (2)
     ✓ design never lists versions with an `ls` glob 0ms
     ✓ plan never lists versions with an `ls` glob 0ms
   ✓ summary step (5)
     ✓ design writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ plan writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ build writes its summary with `workflows summary`, no summary subagent 2ms
     ✓ debug writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ ship writes its summary with `workflows summary`, no summary subagent 1ms
   ✓ locks (5)
     ✓ design's Locks header no longer waits on the lock file's age 0ms
     ✓ plan's Locks header no longer waits on the lock file's age 0ms
     ✓ build's Locks header no longer waits on the lock file's age 1ms
     ✓ debug's Locks header no longer waits on the lock file's age 0ms
     ✓ ship's Locks header no longer waits on the lock file's age 0ms
   ✓ final return at the close (10)
     ✓ design builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ plan builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ build builds its final message in `workflows close` and displays it verbatim 2ms
     ✓ debug builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ ship builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ design passes its summary file 1ms
     ✓ plan passes its summary file 0ms
     ✓ build passes its summary file 1ms
     ✓ debug passes its summary file 1ms
     ✓ ship passes its summary path plus the missing-summary line 1ms
   ✓ issue-less runs (74)
     ✓ design: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ plan: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ build: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ debug: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ ship: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ design: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ plan: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ build: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ debug: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ ship: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ design: no wired-tracker block STOPs on a missing issue 1ms
     ✓ plan: no wired-tracker block STOPs on a missing issue 1ms
     ✓ build: no wired-tracker block STOPs on a missing issue 1ms
     ✓ debug: no wired-tracker block STOPs on a missing issue 1ms
     ✓ ship: no wired-tracker block STOPs on a missing issue 1ms
     ✓ design: fids resolve and steps gate carry --issue in every workflow 3ms
     ✓ plan: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ build: fids resolve and steps gate carry --issue in every workflow 6ms
     ✓ debug: fids resolve and steps gate carry --issue in every workflow 3ms
     ✓ ship: fids resolve and steps gate carry --issue in every workflow 3ms
     ✓ design: the No issue bullet sits in a tracker true block 1ms
     ✓ plan: the No issue bullet sits in a tracker true block 0ms
     ✓ build: the No issue bullet sits in a tracker true block 1ms
     ✓ debug: the No issue bullet sits in a tracker true block 1ms
     ✓ ship: the No issue bullet sits in a tracker true block 0ms
     ✓ design: final messages start with the no-issue warning clause 1ms
     ✓ plan: final messages start with the no-issue warning clause 1ms
     ✓ build: final messages start with the no-issue warning clause 1ms
     ✓ debug: final messages start with the no-issue warning clause 1ms
     ✓ ship: final messages start with the no-issue warning clause 1ms
     ✓ design: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ plan: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ build: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ debug: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ ship: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ design: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ plan: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ build: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ debug: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship checks the plan with `fids plans`; build checks it with `tests plan-check` 3ms
     ✓ plan reads the parent design and audit reports from `fids design` 2ms
     ✓ design: the merge MCP fallback asserts base.ref = dev before merging 1ms
     ✓ plan: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ ship's merge MCP fallback proves the scoped dev base through the engine before merging 0ms
     ✓ design: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ plan: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ build: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ debug: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ ship: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ design: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ plan: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ debug: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ design: tracker gate items name the attempt, never its skip rule 1ms
     ✓ plan: tracker gate items name the attempt, never its skip rule 1ms
     ✓ build: tracker gate items name the attempt, never its skip rule 2ms
     ✓ debug: tracker gate items name the attempt, never its skip rule 1ms
     ✓ ship: tracker gate items name the attempt, never its skip rule 1ms
     ✓ design: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ plan: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ build: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ debug: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ ship: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ design: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ plan: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ debug: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ ship: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build 16.9 and debug 11.9 post-push label re-reads skip when ISSUE_ID is empty 2ms
     ✓ build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing 2ms
     ✓ build Step 1 blocker check skips when ISSUE_ID is empty 1ms
     ✓ design Step 11 requires an issue 1ms
     ✓ design Step 11 posts plans 1ms
     ✓ debug Step 1 never probes for a PR on dev or main 1ms
   ✓ workflow routing (5)
     ✓ AGENTS.md sends only a bkit-{command} prompt to router.md 0ms
     ✓ router.md hands back a prompt that only mentions a workflow 0ms
     ✓ router.md reads the issue through bkit verbs, never a tracker MCP tool 0ms
     ✓ router.md names an existing command file for every host and command 1ms
     ✓ phase workflows read the issue themselves, never from AGENTS.md 2ms
   ✓ debug on dev (5)
     ✓ debug passes --base only when it runs in place on dev, outside the no-leak scan 1ms
     ✓ build migration scan and debug off-dev no-leak scan pass --base=origin/dev 1ms
     ✓ debug Steps 9 and 10 push nothing on dev 1ms
     ✓ the TRIGGER_PR commit is unreachable on dev 1ms
     ✓ debug stops and asks on a foreign path 0ms
   ✓ ship deferred sweep base (1)
     ✓ ship sweep and Failure Path context diff lines pass --base=origin/dev 1ms
   ✓ input files (2)
     ✓ every agent that reads a `*-input-*.md` file carries the newer-wins bullet 5ms
     ✓ a re-run reads its previous design or plan as superseded context, never as a constraint 0ms
   ✓ fix loops ask only when the last round made no progress (5)
     ✓ build takes a further test round without asking unless the trend is stuck or worse 1ms
     ✓ debug takes a further fix or soak attempt without asking unless the trend is stuck or worse 1ms
     ✓ debug Loop Question states the engine's trend line, never a fixed claim 1ms
     ✓ debug Loop Question at the used-up soak limit states the trend line 1ms
     ✓ ship asks the Merge Question only when the merge attempts are used up 1ms
   ✓ build publish ending (8)
     ✓ resolves publish through status route 0ms
     ✓ re-derives publish on resume 1ms
     ✓ warns when a non-LOCAL run resolves publish false 0ms
     ✓ skips push, PR and CI on a held close 1ms
     ✓ keeps the publish=true close path 1ms
     ✓ appends the held roadmap row without roadmap mirror 0ms
     ✓ makes Gate 15 conditional on the held path 1ms
     ✓ runs only the close gate on the held path 1ms
   ✓ build Decision Pause continue route (8)
     ✓ a verify or holistic pause routes continue before the verify and holistic re-runs 1ms
     ✓ the Decision Pause continue route is taken only through decisions skip 1ms
     ✓ continue sends holistic to Step 11 and verify to the decision tick then Step 7 1ms
     ✓ the continue decision tick runs before the build-decision row is recorded 1ms
     ✓ the holistic continue tick runs without --group before the build-decision row is recorded 1ms
     ✓ both VERIFY_GAPS lists title an item Task {N} for the decision tick 1ms
     ✓ a verify or holistic decision file records Source changed and a resume holds it 2ms
     ✓ the continue decision tick routes a non-zero exit to the Failure Path 1ms
   ✓ questions never re-run a check without a change (1)
     ✓ debug and ship questions offer no answer that re-runs a check without a change 1ms
   ✓ rendered build planned-test lock (3)
     ✓ build exit 11 re-asks pass the engine problem without the planned-test escape 13ms
     ✓ the build summary asks about unproven tests without creating a changed-test question 16ms
     ✓ Pending takeovers loops until every pending takeover group is recorded 15ms
   ✓ recorded planned-test instructions (3)
     ✓ code agents follow the engine refusal and preserve source changes 1ms
     ✓ summary creates only the unproven test question 2ms
     ✓ verify reviews updates made before a recorded baseline for loosened expectations 0ms
   ✓ build planned-test takeovers (2)
     ✓ the build routes a tests-step exit 11 once, and leaves the takeover write to the engine 2ms
     ✓ Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7 1ms
   ✓ build gaps-fix source checks (1)
     ✓ bkit-build gaps-fix source checks measure from the previous step, never HEAD~1 1ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 2ms
   ❯ rendered workflow header ceiling (1)
     × keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header 12ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > rendered workflow header ceiling > keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header
AssertionError: expected 'undefined' to be 'function' // Object.is equality

Expected: "function"
Received: "undefined"

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:3325:71
    3323| describe("rendered workflow header ceiling", () => {
    3324|   it("keeps every rendered workflow header under 20000 characters acro…
    3325|     expect(typeof Reflect.get(trackersMod, "renderedWorkflowHeader")).…
       |                                                                       ^
    3326|     for (const name of ALL) {
    3327|       for (const tracker of ["github", "linear", "jira", "none"] as co…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 353 passed (354)
   Start at  12:46:08
   Duration  1.41s (tests 49%, import 25%, transform 20%, setup 5%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-3jcHb5/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern scripts/harvest/bkit-harvest.test.mjs

Found 0 warnings and 0 errors.
Finished in 188ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/harvest/bkit-harvest.test.mjs

bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (0.833584ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (2.190416ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (1.083958ms)
  ✔ modelFamily gives one name per model across hosts (0.462333ms)
  ✔ versionAt is null before the first recorded version (0.205083ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (22.122291ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (80.945625ms)
  ✔ a second scan appends nothing when the chats are unchanged (1.747459ms)
  ✔ a stored chat row without the split across runs is read again (5.4415ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (5.385292ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (9.239584ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (7.778083ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (6.166208ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (8.177041ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (5.300709ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.352667ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (12.248125ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (19.056792ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (9.918916ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (7.705666ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.225916ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.367583ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.680333ms)
  ✔ splitRuns keeps a close step written after the end row in its run (4.0875ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.347ms)
  ✔ derives held from a workflow-done row ending held (0.084ms)
  ✔ keeps a normal done run as done (0.078875ms)
  ✔ counts held runs in the workflow report (4.605541ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (24.654292ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (66.826417ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (3.403708ms)
  ✔ the plan shape report reads a group plan (1.725083ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.564083ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (56.812833ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (0.872291ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (514.69775ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.1915ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (2.142792ms)
  ✔ plan marker and fence regexes are the TS parser's (0.473417ms)
  ✔ buildFacts keys verify rounds by group (0.672167ms)
  ✔ buildFacts still reads an old subPlan run (0.5425ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (2.415125ms)
  ✔ planShape reads groups (1.497334ms)
  ✔ planShape still reads an old sub-plan run (1.54025ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (2.538417ms)
  ✔ validateTotals accepts every row the scans wrote (0.862334ms)
  ✔ validateTotals refuses each kind of mismatched total (9.376375ms)
  ✔ the writer skips a row that fails validateTotals and says why (1.090209ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (1.037ms)
  ✔ a schema-2 chat row reads with context names (0.23725ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.771542ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.194958ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.21325ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.132625ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.483583ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (3.118833ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.769583ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.831416ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.31225ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.549292ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.194459ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.180291ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.782375ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.147708ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.292084ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.290709ms)
  ✔ run usage splits one chat by turn time (0.786ms)
  ✔ agent instance records context at turn 10 (0.244584ms)
  ✔ plan reads count full and partial (0.646333ms)
  ✔ run row records owner waits and stops (1.673292ms)
  ✔ MARK_ROWS is the engine's (0.519667ms)
  ✔ report shows per-run tokens and owner waits (2.108291ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (16.723334ms)
  ✔ writableRows skips a chat or run row missing a summary (2.079708ms)
  ✖ counts post-compaction .agents/rules.md re-reads beside compactions (1.305125ms)
✖ bkit-harvest (1082.541625ms)
ℹ tests 76
ℹ suites 0
ℹ pass 74
ℹ fail 2
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1193.258

✖ failing tests:

test at scripts/harvest/bkit-harvest.test.mjs:95:8
✖ counts post-compaction .agents/rules.md re-reads beside compactions (1.305125ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  
  undefined !== 1
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip/scripts/harvest/bkit-harvest.test.mjs:3419:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at TestContext.test (node:internal/test_runner/test:380:20)
      at test (file:///Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip/scripts/harvest/bkit-harvest.test.mjs:95:8)
      at file:///Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip/scripts/harvest/bkit-harvest.test.mjs:3395:7
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: 1,
    operator: 'strictEqual',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/ledgers/telemetry.test.ts

Found 0 warnings and 0 errors.
Finished in 218ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/ledgers/telemetry.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts (309 tests | 1 failed) 525ms
   ✓ test-run status row validation (2)
     ✓ accepts bounded CI evidence rows while preserving local exit validation 3ms
     ✓ accepts a counted CI evidence round and refuses 0 1ms
   ✓ identity — per-kind composite tuples (7)
     ✓ compliance: keyed by (repo, by.workflow, run.parentSha, rule.id) 1ms
     ✓ outcome: keyed by (repo, by.workflow, run.parentSha) — run.pr fallback when no parentSha 0ms
     ✓ counter: keyed by (repo, by.workflow, run.parentSha, counter.name) 0ms
     ✓ friction: keyed by (kind, repo, key) 0ms
     ✓ deferral: keyed by (kind, repo, key) 0ms
     ✓ failure: keyed by (kind, repo, key) 0ms
     ✓ composite tuple is DISTINCT from bare ts — same ts, different key → different identity 1ms
   ✓ severity — per-kind requirement + closed enum (61)
     ✓ friction carries severity 0ms
     ✓ deferral carries severity 0ms
     ✓ failure carries severity 0ms
     ✓ compliance does NOT carry severity 0ms
     ✓ outcome does NOT carry severity 0ms
     ✓ counter does NOT carry severity 0ms
     ✓ knowledge does NOT carry severity 0ms
     ✓ decision does NOT carry severity 0ms
     ✓ VALID_SEVERITIES is exactly CRITICAL|HIGH|MEDIUM|LOW 0ms
     ✓ accepts severity CRITICAL 2ms
     ✓ accepts severity HIGH 0ms
     ✓ accepts severity MEDIUM 0ms
     ✓ accepts severity LOW 0ms
     ✓ rejects a friction row with severity missing 0ms
     ✓ rejects a deferral row with severity missing 0ms
     ✓ rejects a failure row with severity missing 0ms
     ✓ rejects off-enum severity "low" 0ms
     ✓ rejects off-enum severity "normal" 0ms
     ✓ rejects off-enum severity "critical" 0ms
     ✓ rejects off-enum severity "blocker" 0ms
     ✓ rejects off-enum severity "advisory" 0ms
     ✓ rejects off-enum severity "Critical" 0ms
     ✓ rejects off-enum severity "" 0ms
     ✓ rejects severity on a kind that must not carry it 0ms
     ✓ accepts triage status "OPEN" on the severity kinds 0ms
     ✓ accepts triage status "TRIAGED" on the severity kinds 0ms
     ✓ accepts triage status "CLOSED" on the severity kinds 0ms
     ✓ rejects off-ladder status "WORKED_AROUND" on a severity kind 0ms
     ✓ rejects off-ladder status "Resolving" on a severity kind 0ms
     ✓ rejects off-ladder status "resolved" on a severity kind 0ms
     ✓ rejects off-ladder status "open" on a severity kind 0ms
     ✓ rejects off-ladder status "ACTIVE" on a severity kind 0ms
     ✓ rejects off-ladder status "" on a severity kind 0ms
     ✓ accepts decision status "ACTIVE" 0ms
     ✓ accepts decision status "SUPERSEDED" 0ms
     ✓ rejects triage status "OPEN" on a decision 0ms
     ✓ rejects triage status "CLOSED" on a decision 0ms
     ✓ rejects triage status "TRIAGED" on a decision 0ms
     ✓ accepts knowledge status "ACTIVE" 0ms
     ✓ accepts knowledge status "SUPERSEDED" 0ms
     ✓ accepts a knowledge row with status absent 0ms
     ✓ rejects triage status "OPEN" on knowledge 0ms
     ✓ rejects triage status "CLOSED" on knowledge 0ms
     ✓ rejects triage status "TRIAGED" on knowledge 0ms
     ✓ rejects status on a kind that must not carry it 0ms
     ✓ DEFERRAL_REASONS is exactly the four justifications, low-severity and the adjudicator verdict 0ms
     ✓ accepts deferral reason "scope-declared" 0ms
     ✓ accepts deferral reason "hard-blocked" 0ms
     ✓ accepts deferral reason "needs-decision" 0ms
     ✓ accepts deferral reason "own-cycle" 0ms
     ✓ accepts deferral reason "low-severity" 0ms
     ✓ accepts deferral reason "unjustified" 0ms
     ✓ rejects a deferral row with reason missing 0ms
     ✓ rejects off-enum deferral reason "blocked" 0ms
     ✓ rejects off-enum deferral reason "out of scope" 0ms
     ✓ rejects off-enum deferral reason "no time" 0ms
     ✓ rejects off-enum deferral reason "SCOPE-DECLARED" 0ms
     ✓ rejects off-enum deferral reason "" 0ms
     ✓ rejects reason on a kind that must not carry it 0ms
     ✓ parse still reads legacy free-text status rows 1ms
     ✓ parse still reads pre-severity rows 1ms
   ✓ updating a row — supersede by same-key append (4)
     ✓ a later same-key row wins the fold; the earlier one stays as history 1ms
     ✓ fold is last-wins by ts, not by file order 0ms
     ✓ fold orders ISO-string and missing ts deterministically, whatever the file order 0ms
     ✓ a reworded key forks the entry instead of updating it 0ms
   ✓ triage ladder — OPEN -> TRIAGED -> CLOSED (3)
     ✓ TRIAGE_STATUSES is exactly OPEN|TRIAGED|CLOSED 0ms
     ✓ the triaged kinds are exactly the severity-carrying kinds 0ms
     ✓ a triage sweep appends TRIAGED, and the entry stays open 0ms
   ✓ feature kind — .bkit/issues.jsonl (#380) (13)
     ✓ is a valid kind, keyed by (kind, repo, key) 0ms
     ✓ FEATURE_STATUSES is exactly the six-value phase ladder 0ms
     ✓ accepts status DESIGNED 0ms
     ✓ accepts status PLANNED 0ms
     ✓ accepts status BUILT 0ms
     ✓ accepts status DEBUGGED 0ms
     ✓ accepts status SHIPPED 0ms
     ✓ accepts status ABANDONED 0ms
     ✓ rejects a missing status — the roadmap has no phase to project without it 0ms
     ✓ rejects an off-ladder status 0ms
     ✓ does not carry severity — feature is not in SEVERITY_KINDS 0ms
     ✓ requires key, category, and description 0ms
     ✓ a same-key append folds last-wins to the latest phase 0ms
   ✓ chat kind — .bkit/stats.jsonl chat rows (5)
     ✓ is a valid kind keyed by kind + repo + key 0ms
     ✓ rejects a row without the join keys readers depend on 0ms
     ✓ carries no severity or status 0ms
     ✓ a resumed chat's new row folds over the first one 0ms
     ✓ leaves a workflow's telemetry report unchanged 1ms
   ✓ run kind — .bkit/stats.jsonl run rows (6)
     ✓ is a valid kind keyed by kind + repo + key 0ms
     ✓ rejects a row without the join keys readers depend on 0ms
     ✓ takes only the five endings 0ms
     ✓ carries no severity or status 0ms
     ✓ a grown run log's new row folds over the first one 0ms
     ✓ leaves the telemetry report of the same workflow unchanged 2ms
   ✓ jsonl.md examples — validated against the codec (6)
     ✓ every full example row is a valid event 5ms
     ✓ every example field is a Generic Field or listed in its kind's Per-Kind Fields row 4ms
     ✓ every kind has a worked example 2ms
     ✓ no example puts an agent name in by.step 1ms
     ✓ by.model appears exactly where by.subagent does — never on an orchestrator row 1ms
     ✓ the triaged kinds' examples carry severity and references 1ms
   ✓ repo slug — one resolver, from the git remote (13)
     ✓ parses "https://github.com/owner/repo.git" -> "owner/repo" 0ms
     ✓ parses "https://github.com/owner/repo" -> "owner/repo" 0ms
     ✓ parses "git@github.com:owner/repo.git" -> "owner/repo" 0ms
     ✓ parses "ssh://git@github.com/owner/repo.git" -> "owner/repo" 0ms
     ✓ parses "  https://github.com/owner/repo.git\n" -> "owner/repo" 0ms
     ✓ returns empty rather than guessing for "" 0ms
     ✓ returns empty rather than guessing for "not-a-url" 0ms
     ✓ returns empty rather than guessing for "https://github.com/" 0ms
     ✓ returns empty rather than guessing for "reponame" 2ms
     ✓ a scoped npm package name must NEVER become the slug 0ms
     ✓ resolves the slug from a repo's origin remote 55ms
     ✓ returns empty for a git repo with no origin remote 35ms
     ✓ returns empty for a directory that is not a git repo 11ms
   ✓ resolveGitSha — parentSha must be a real SHA before it reaches a row (7)
     ✓ resolves a rev to a hex SHA the grader's guard accepts 17ms
     ✓ never returns the rev it was given 17ms
     ✓ gives DIFFERENT SHAs for different revs — so identity cannot collapse runs 31ms
     ✓ returns empty for unresolvable "no-such-rev" 15ms
     ✓ returns empty for unresolvable "HEAD~99999" 16ms
     ✓ returns empty for unresolvable "" 14ms
     ✓ returns empty outside a git repo rather than throwing 12ms
   ✓ workflowTelemetry — ledger-health readout (no workflow) (5)
     ✓ names the unknown-version bucket instead of leaving it empty 2ms
     ✓ reports 0 malformed as a single 0 when nothing is malformed 1ms
     ✓ counts malformed lines by parsing, not by regex 1ms
     ✓ counts per-workflow ENTITIES, so an updated row is not counted twice 1ms
     ✓ omits the chain line when no workflow is given 1ms
   ✓ validate — A2-mandatory envelope fields (19)
     ✓ accepts a valid compliance event 0ms
     ✓ accepts a valid outcome event 0ms
     ✓ accepts an outcome event with valid per-tier ship.coverage 0ms
     ✓ rejects an outcome event with non-object ship.coverage 0ms
     ✓ rejects an outcome event with a non-numeric coverage metric 0ms
     ✓ accepts a valid counter event 0ms
     ✓ accepts a valid friction event 0ms
     ✓ accepts a valid deferral event 0ms
     ✓ accepts a valid failure event 0ms
     ✓ rejects event missing mandatory field: ts 0ms
     ✓ rejects event missing mandatory field: kind 0ms
     ✓ rejects event missing mandatory field: repo 0ms
     ✓ rejects event missing mandatory field: bkit 0ms
     ✓ rejects event missing mandatory field: by 0ms
     ✓ rejects event missing by.step 0ms
     ✓ rejects event missing bkit.version 0ms
     ✓ rejects unknown kind 0ms
     ✓ rejects non-object input 0ms
     ✓ rejects counter with invalid counter.source 0ms
   ✓ fold — composite-identity dedup (6)
     ✓ folds same-key compliance rows to latest (higher ts) 0ms
     ✓ two same-ts same-key rows (merge=union duplicate) fold to ONE via composite identity 0ms
     ✓ two same-ts DIFFERENT-key rows (same ts, different rule) → TWO entries 0ms
     ✓ folds outcome rows by (repo, run.pr) 0ms
     ✓ folds friction rows by (kind, repo, key) 0ms
     ✓ empty events → empty state 0ms
   ✓ lineage — firstTs / updates on keyed rows (14)
     ✓ AGED_KINDS names the five keyed ledger kinds 0ms
     ✓ validate accepts firstTs <= ts and a positive-integer updates on every aged kind 0ms
     ✓ validate rejects a firstTs later than ts, or not a number 0ms
     ✓ validate rejects updates that is zero, negative or fractional 0ms
     ✓ validate rejects firstTs / updates on kinds outside AGED_KINDS 0ms
     ✓ lineage counts rows and takes the earliest ts 0ms
     ✓ lineage continues a stamped row's count and keeps its firstTs 0ms
     ✓ lineage counts same-ts rows once, keeping the larger stamped count 0ms
     ✓ lineage leaves firstTs out when no row carries a numeric ts 0ms
     ✓ placeLineage puts firstTs + updates right after ts, replacing stale values 0ms
     ✓ withLineage stamps a first row firstTs = ts, updates = 1 1ms
     ✓ withLineage carries forward from same-identity prior rows only 0ms
     ✓ withLineage replaces caller-supplied firstTs / updates 0ms
     ✓ withLineage passes keyless and non-aged rows through untouched 0ms
   ✓ parse — tolerant reader (8)
     ✓ parses valid NDJSON lines 0ms
     ✓ skips blank lines, does NOT count them as malformed 0ms
     ✓ counts a malformed (truncated trailing) line via malformedLineCount, does NOT throw 0ms
     ✓ counts a malformed line in the MIDDLE of the file, does NOT throw 0ms
     ✓ parses empty string → zero events, zero malformed 0ms
     ✓ NEVER throws on any input (fuzz) 1ms
     ✓ keeps ALL well-formed rows regardless of bkitVersion (no version gating) 0ms
     ✓ parse keeps an old row with subPlans 1ms
   ✓ outcome — shape and inline-jq parity (7)
     ✓ close-gate-shaped outcome validates successfully 0ms
     ✓ validate refuses plan.source brief on write 0ms
     ✓ accepts held in outcome and run endings 0ms
     ✓ keeps publish false on the outcome row 0ms
     ✓ rejects a non-boolean publish 0ms
     ✓ folds outcome by (repo, run.pr) 0ms
     ✓ inline-jq parity: jq-shaped row parses identically under parse() 0ms
   ✓ appendLine (1)
     ✓ serializes event to JSON string parseable back to same shape 0ms
   ✓ constants (1)
     ✓ MAX_ROWS_BEFORE_ROLLUP is a concrete number (not TODO) 0ms
   ✓ foldFrom — several ledger files (5)
     ✓ reads hot file and returns rowCount 1ms
     ✓ folds two files together 1ms
     ✓ missing paths are silently skipped 0ms
     ✓ emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP 43ms
     ✓ surfaces malformedLineCount from hot file 1ms
   ✓ workflowTelemetry — per-workflow summary signals (2)
     ✓ produces lines with rowCount, malformed, and per-version counts 3ms
     ✓ emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded 37ms
   ✓ workflowTelemetry — this-run vs med·5 baseline (7)
     ✓ shows THIS run's values against med·5 of the previous same-workflow runs 3ms
     ✓ workflowTelemetry splits the baseline on converted 2ms
     ✓ shows an ending row for a held close 1ms
     ✓ prints — for the baseline until at least 3 prior runs exist 1ms
     ✓ omits absent conditional metrics but shows ledgers.friction.added even at 0 1ms
     ✓ adds a this-run compliance line matched by run.parentSha 1ms
     ✓ adds the run's *_ATTEMPT counter matched by run.parentSha 1ms
   ✓ humanizeDuration (5)
     ✓ formats 45 seconds as 45s 0ms
     ✓ formats 480 seconds as 8m 0ms
     ✓ formats 1980 seconds as 33m 0ms
     ✓ formats 3600 seconds as 1h 0ms
     ✓ formats 7860 seconds as 2h11m 0ms
   ✓ telemetry-invariant (7)
     ✓ WS3-T4: bkit-telemetry-invariant — counters.verifyAttempt == count of plan-verify rows (7)
       ✓ invariant passes when verifyAttempt count matches plan-verify step count (1 attempt) 0ms
       ✓ invariant passes when verifyAttempt count matches plan-verify step count (3 attempts) 0ms
       ✓ fold deduplicates verifyAttempt counter by (repo, by.workflow, run.parentSha, counter.name) identity 0ms
       ✓ non-verifyAttempt counter rows do not count toward the invariant 0ms
       ✓ malformed JSONL lines are tolerated; invariant still passes over valid rows 0ms
       ✓ verifyAttempt counter.source must be shell-bus post-WS3 (structural trust tier) 0ms
       ✓ invariant holds with empty log (zero attempts == zero verify steps) 0ms
   ✓ mintTs (2)
     ✓ moves a whole-second clock reading 1 ms on 2ms
     ✓ follows `after` when the clock has not passed it, never landing on a whole second 0ms
   ✓ writerProblem (16)
     ✓ admits a listed subagent and the listed orchestrator 0ms
     ✓ admits a direct chat (utility) on decision rows 0ms
     ✓ admits a direct chat (utility) on deferral rows 0ms
     ✓ accepts a deferral row written by bkit-design-update 0ms
     ✓ admits a direct chat (utility) on knowledge rows 0ms
     ✓ accepts a knowledge row written by bkit-build-plan-tests 0ms
     ✓ admits any agent on knowledge rows, as a discovered gotcha 0ms
     ✓ admits a direct chat (utility) on friction rows 0ms
     ✓ admits a direct chat (utility) on compliance rows 0ms
     ✓ admits a direct chat (utility) on counter rows 0ms
     ✓ admits a direct chat (utility) on outcome rows 0ms
     ✓ refuses an unlisted subagent or orchestrator 0ms
     ✓ admits the auto orchestrator on friction rows 0ms
     ✓ holds model to subagent rows 0ms
     ✓ admits any author on an any-agent kind 0ms
     ✓ admits each closing workflow on the stats kinds, and refuses audit and any subagent 0ms
   ✓ writer sets in telemetry.ts match the jsonl.md table (9)
     ✓ every kind appears in exactly one ledger 0ms
     ✓ decisions / decision: the doc row names docs/decisions.jsonl and the same writers 1ms
     ✓ deferrals / deferral: the doc row names docs/deferrals.jsonl and the same writers 0ms
     ✓ failures / failure: the doc row names docs/failures.jsonl and the same writers 0ms
     ✓ knowledge / knowledge: the doc row names docs/knowledge.jsonl and the same writers 1ms
     ✓ friction / friction: the doc row names .bkit/friction.jsonl and the same writers 1ms
     ✓ stats / compliance: the doc row names .bkit/stats.jsonl, a close-step writer and no subagent 1ms
     ✓ stats / counter: the doc row names .bkit/stats.jsonl, a close-step writer and no subagent 0ms
     ✓ stats / outcome: the doc row names .bkit/stats.jsonl, a close-step writer and no subagent 0ms
   ✓ normalize — schema-1 rows to schema 2 (13)
     ✓ compliance: rule / result / evidence / parentSha move into run and rule; phase is dropped 1ms
     ✓ counter: counterName / Value / Source and parentSha move into counter and run 0ms
     ✓ outcome: run fields move into their blocks; the fields with no place are dropped 0ms
     ✓ chat: every schema-1 field lands in its block, and the totals hold 3ms
     ✓ run: every schema-1 field lands in its block, and the totals hold 2ms
     ✓ a keyed kind (deferral) moves its top fields into bkit / by and keeps its payload 0ms
     ✓ a row carrying schema passes through unchanged 0ms
     ✓ bkitVersion "none" becomes bkit.version null 0ms
     ✓ a non-object reads as an empty row 0ms
     ✓ phase is dropped, outcome redTests moves into build, any kind's parentSha into run 1ms
     ✓ chat: an opencode row's bash categories land on its lowercase bash tool 0ms
     ✓ chat: usage.total.tokens is the sum of its models, as a fresh scan writes it 1ms
     ✓ null or empty workflow / subagent / model are left out of by 0ms
   ✓ fold — schema-1 and schema-2 rows of one identity (1)
     ✓ fold the two into one entry; the newer ts wins whichever shape it has 0ms
   ❯ totals — validate refuses a total that does not match its parts (23)
     ✓ lines.total.added = code + tests + docs 1ms
     ✓ lines.total.deleted = code + tests + docs 0ms
     ✓ lines.total.files = code + tests + docs 0ms
     ✓ lines.total.changed = added + deleted 0ms
     ✓ time.totalMinutes = end - start, within 0.1 0ms
     ✓ chat time.activeMinutes = the sum of time.spans 0ms
     ✓ usage.*.tokens.read = input + cacheWrite + cacheRead 0ms
     ✓ usage.total.turns / tokens = the sum of usage.byModel 1ms
     ✓ usage.total.compactions = usage.main + every agent's usage 0ms
     × accepts additive compactionRulesRereads and rejects mismatched totals while keeping older rows valid 18ms
     ✓ usage.total.context.peak = the max of usage.main and every agent instance 0ms
     ✓ agents.total.n = the sum of byAgent 0ms
     ✓ agents.total.errors = the sum of byAgent 0ms
     ✓ agents.byAgent.*.n = the length of its instances 0ms
     ✓ tools.total.calls = the sum of byTool 0ms
     ✓ tools.total.errors = the sum of byTool 0ms
     ✓ bkit.cli.total = the sum of byVerb 0ms
     ✓ steps.total.n = the sum of byStep 0ms
     ✓ steps.total.totalMinutes = the sum of byStep, within 0.1 per part 0ms
     ✓ steps.total.activeMinutes = the sum of byStep, within 0.1 per part 0ms
     ✓ totalsProblem sums groups 0ms
     ✓ build.redTests = steps.byStep["build-tests-red"].n 0ms
     ✓ build.challenge.findings.total = the sum of the four severities 0ms
   ✓ validate — schema-2 top section (18)
     ✓ refuses a row without schema: 3 0ms
     ✓ refuses a top-level bkitVersion 0ms
     ✓ refuses a top-level workflow 0ms
     ✓ refuses a top-level step 0ms
     ✓ refuses a top-level subagent 0ms
     ✓ refuses a top-level model 0ms
     ✓ refuses by.model without by.subagent 0ms
     ✓ accepts an outcome with time: null 0ms
     ✓ accepts bkit.version null on chat and run rows 0ms
     ✓ refuses bkit.version null on a compliance row 0ms
     ✓ refuses bkit.version null on a counter row 0ms
     ✓ refuses bkit.version null on a outcome row 0ms
     ✓ refuses bkit.version null on a friction row 0ms
     ✓ refuses bkit.version null on a deferral row 0ms
     ✓ refuses bkit.version null on a failure row 0ms
     ✓ refuses bkit.version null on a knowledge row 0ms
     ✓ refuses bkit.version null on a decision row 0ms
     ✓ refuses bkit.version null on a feature row 0ms
   ✓ verified model attribution (1)
     ✓ accepts verified unavailable model without confusing configured and observed models 0ms
   ✓ queryLedger — canonical winners before filtering (1)
     ✓ folds numeric timestamps and equal timestamp ties before filtering 1ms
   ✓ queryLedger — status default for rows with no status (3)
     ✓ a friction, deferral or failure winner with no status matches the OPEN filter 0ms
     ✓ a status-less winner whose newer row is CLOSED does not match OPEN 0ms
     ✓ defaultStatus gives OPEN for severity kinds, ACTIVE for decision and knowledge, none otherwise 0ms
   ✓ provenance compatibility through the ledger read paths (5)
     ✓ keeps a old row with no provenance row intact through validate, normalize, fold and compact 1ms
     ✓ keeps a observed model row intact through validate, normalize, fold and compact 0ms
     ✓ keeps a unavailable model row intact through validate, normalize, fold and compact 0ms
     ✓ keeps a unknown optional field row intact through validate, normalize, fold and compact 0ms
     ✓ diagnoses a row with no timestamp or no key instead of reading it as clean 0ms
   ✓ summary validation across all 11 kinds and legacy read tolerance (2)
     ✓ validate requires a single-line non-empty summary across all 11 kinds with no length cap 2ms
     ✓ older rows without summary remain readable through parse fold and queryLedger 3ms
   ✓ queryLedger — composite stats identity on empty or blank key fields (1)
     ✓ queryLedger matches composite identity when a stats row carries an empty string key 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > totals — validate refuses a total that does not match its parts > accepts additive compactionRulesRereads and rejects mismatched totals while keeping older rows valid
AssertionError: expected { …(2) } to deeply equal { …(2) }

- Expected
+ Received

@@ -1,11 +1,10 @@
  {
    "bad": [
-     StringContaining "usage.total.compactionRulesRereads is ",
+     undefined,
      {
-       "ok": false,
-       "reason": StringContaining "totals: usage.total.compactionRulesRereads is ",
+       "ok": true,
      },
    ],
    "good": [
      undefined,
      {

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:2892:7
    2890|         },
    2891|       ),
    2892|     ).toEqual(refused("usage.total.compactionRulesRereads"));
       |       ^
    2893|
    2894|     expect(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 308 passed (309)
   Start at  12:46:14
   Duration  835ms (tests 82%, import 7%, setup 7%, transform 3%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-pwQEU2/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/analysis.test.ts

Found 0 warnings and 0 errors.
Finished in 178ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/analysis.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip

 ❯ .bkit/core/engine/commands/analysis.test.ts (36 tests | 1 failed) 66ms
   ✓ newFailuresThisRun — per-run delta over cumulative totals (5)
     ✓ a flat cumulative total is NOT a new failure each run 3ms
     ✓ a rising total marks exactly the run that raised it 1ms
     ✓ deltas are per-repo — another repo's ledger must not leak in 1ms
     ✓ a falling total is not an error run — triage folding duplicates away 1ms
     ✓ uses the newest prior row, not file order 1ms
   ✓ computeRegression — #183 size↔outcome (WS4-T3) (9)
     ✓ computes error rate per size bucket 1ms
     ✓ dispatch-size threshold is the first bucket with errorRate > 50% 1ms
     ✓ defaults dispatch-size threshold to 1000 when no bucket exceeds 50% 1ms
     ✓ counts an outcome row as trusted when a shell-bus counter row shares its repo, workflow and parentSha 1ms
     ✓ counts an outcome row with no counter row as untrusted 1ms
     ✓ counts an outcome row as untrusted when its matching counter row is model-self-report 0ms
     ✓ does not trust an outcome row because of a shell-bus counter from another parentSha, workflow or repo 1ms
     ✓ counts an outcome row without a parentSha as untrusted 1ms
     ✓ handles empty input 1ms
   ✓ computeComplianceRates — per-rule compliance (WS4-T3, WS-2→WS-4 edge) (3)
     ✓ computes pass rate per rule from kind:compliance rows 1ms
     ✓ returns empty array for no compliance rows 2ms
     ✓ handles all-fail rule 1ms
   ✓ computeVersionCompliance (1)
     ✓ computes per-bkit.version compliance trend 14ms
   ✓ computeDeferralDiscipline (6)
     ✓ rates unjustified deferrals per (subagent, model) 2ms
     ✓ splits one subagent across the models that ran it 1ms
     ✓ attributes orchestrator-written rows to the workflow 1ms
     ✓ buckets a missing reason as unspecified, not as a justification 0ms
     ✓ ranks the worst offender first 0ms
     ✓ returns nothing when no deferrals exist 0ms
   ✓ computeElapsedStats (3)
     ✓ computes mean/p50/min/max over time.totalMinutes 2ms
     ✓ leaves out rows whose time is null (start unknown) 1ms
     ✓ handles empty input 1ms
   ✓ computeChallengeGate (1)
     ✓ counts build runs by challenge size, leaving out runs with no gate 1ms
   ✓ computeCounts (2)
     ✓ counts by kind, by.workflow, repo 1ms
     ✓ counts a direct chat's rows of a kind apart from workflow rows 1ms
   ❯ runAnalysis — full report (WS4-T3) (6)
     ✓ produces a report from JSONL files on disk 3ms
     ✓ matches counter rows to outcome rows by parentSha on rows written without schema 2ms
     ✓ reports a direct chat's outcome, counter and compliance rows apart from workflow rows 4ms
     ✓ handles missing files gracefully 1ms
     ✓ folds deferral rows from a ledger path into the discipline rate 1ms
     × aggregates post-compaction rules re-read counts and rate and handles zero-compaction runs 12ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/analysis.test.ts > runAnalysis — full report (WS4-T3) > aggregates post-compaction rules re-read counts and rate and handles zero-compaction runs
AssertionError: expected '[bkit-analysis] Telemetry rows: 2 | m…' to contain '[bkit-analysis] (workflow) Post-compa…'

- Expected
+ Received

- [bkit-analysis] (workflow) Post-compaction rules re-reads: 2/3 (66.7%)
+ [bkit-analysis] Telemetry rows: 2 | malformed: 0
+ [bkit-analysis] Kinds: {"outcome":{"workflow":2,"utility":0}}
+ [bkit-analysis] Workflows: {"ship":2}
+ [bkit-analysis] [workflow] Run outcomes: 2 | Compliance rows: 0
+ [bkit-analysis] [workflow] Duration (min): mean=60.0 | p50=60.0 | min=60 | max=60
+ [bkit-analysis] [workflow] #183 Size↔outcome regression (dispatch-size threshold: 1000 lines added):
+   S (50–199): 2 runs, 0 errors (0.0%)
+ [bkit-analysis] [workflow] counter.source trust: shell-bus=0 (trusted) | model-self-report=2 (untrusted)
+ [bkit-analysis] [utility] Run outcomes: 0 | Compliance rows: 0
+ [bkit-analysis] [utility] #183 Size↔outcome regression (dispatch-size threshold: 1000 lines added):
+ [bkit-analysis] [utility] counter.source trust: shell-bus=0 (trusted) | model-self-report=0 (untrusted)

 ❯ .bkit/core/engine/commands/analysis.test.ts:814:43
    812|
    813|     const report = runAnalysis([withCompactionsPath]);
    814|     expect(report.reportLines.join("\n")).toContain(
       |                                           ^
    815|       "[bkit-analysis] (workflow) Post-compaction rules re-reads: 2/3 …
    816|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 35 passed (36)
   Start at  12:46:17
   Duration  326ms (tests 48%, setup 27%, import 11%, transform 11%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-4RpFs4/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
