Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202611/1117-retire-stale-antigravity-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/install/write.test.ts` "does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained" | red | failure: expected undefined to deeply equal [ { type: 'command', …(2) } ] |
| 4 | `.bkit/core/engine/install/write.test.ts` "does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson" | red | failure: expected [ { …(2) }, { …(2) }, { …(2) }, …(1) ] to deeply equal [ { …(2) }, { …(2) }, { …(2) } ] |
| 5 | `.bkit/core/engine/install/write.test.ts` "preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name" | red | failure: expected [ { …(2) }, { …(2) }, { …(2) } ] to deeply equal [ { …(2) }, { …(2) }, { …(2) }, …(2) ] |
| 6 | `.bkit/core/engine/install/write.test.ts` "keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks" | red | failure: expected [ { …(2) }, { …(2) }, { …(2) } ] to deeply equal [ { …(2) }, { …(2) }, { …(2) }, …(3) ] |

## Gaps

None.

## Lint output — `.bkit/core/engine/install/write.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1117-retire-stale-antigravity
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/install/write.test.ts

Found 0 warnings and 0 errors.
Finished in 267ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/install/write.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1117-retire-stale-antigravity
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/install/write.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1117-retire-stale-antigravity

stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-ltk1gf/architecture.md — skipping (expected exactly one start/end)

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

 ❯ .bkit/core/engine/install/write.test.ts (121 tests | 4 failed) 185ms
   ✓ writeTier1 (5)
     ✓ writes file when dest missing 6ms
     ✓ rewrites file when dest exists with different content (idempotent rewrite) 2ms
     ✓ no-op when dest matches src (idempotent — no double-count) 1ms
     ✓ substitutes tokens in dest content 1ms
     ✓ dry-run does not write to disk but records write in WriteSet 1ms
   ✓ writeTier2 — html-comment markers (5)
     ✓ appends block at EOF when dest exists with no markers (consumer content preserved) 2ms
     ✓ updates only bkit block when dest already has markers 2ms
     ✓ writes whole file when dest is missing 1ms
     ✓ dry-run records write without touching disk 1ms
     ✓ does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption) 2ms
   ✓ writeTier2 — retired Antigravity drivers (docs/migrations.md) (8)
     ✓ bkit-gateguard.cjs: an unedited 5.1.0 driver is replaced by the whole new file 7ms
     ✓ bkit-gateguard.cjs: dry-run reports the replacement without writing 2ms
     ✓ bkit-gateguard.cjs: an edited 5.1.0 driver is kept and gets a printed fix 4ms
     ✓ bkit-guardrails.cjs: an unedited 5.1.0 driver is replaced by the whole new file 9ms
     ✓ bkit-guardrails.cjs: dry-run reports the replacement without writing 3ms
     ✓ bkit-guardrails.cjs: an edited 5.1.0 driver is kept and gets a printed fix 5ms
     ✓ replaces unedited retired antigravity readguard and rules drivers 11ms
     ✓ warns on edited stale antigravity readguard and rules drivers 9ms
   ✓ writeTier2 — retired Claude Code guardrails driver (docs/migrations.md) (5)
     ✓ an unedited 6.1.1 driver is replaced by the whole new file, which emits the deny 7ms
     ✓ an edited driver without a permissionDecision emit is kept and gets a printed fix 3ms
     ✓ an edited driver that already emits permissionDecision is kept with no warning 3ms
     ✓ the Antigravity fix never fires for a Claude driver writing hookSpecificOutput 3ms
     ✓ no retired hash matches the driver of the template bkit ships today 1ms
   ✓ ensurePackageJsonScripts (9)
     ✓ returns missingPkg=true when package.json does not exist 1ms
     ✓ returns malformed=true when package.json is invalid JSON 1ms
     ✓ seeds scripts block when absent 1ms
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
 0ms
     ✓ hash-prefixed html marker → # <!-- bkit:start -->
x
# <!-- bkit:end -->
 0ms
     ✓ slash-prefixed html marker → // <!-- bkit:start -->
x
// <!-- bkit:end -->
 0ms
     ✓ slash marker → // bkit:start
x
// bkit:end
 0ms
     ✓ marker quoted in prose → null 0ms
     ✓ hash marker with a trailing label → null 0ms
     ✓ indented hash marker → null 0ms
     ✓ marker embedded mid-line → null 0ms
     ✓ no markers → null 0ms
     ✓ empty content → null 0ms
     ✓ every detected style is one stripManagedBlock can strip 1ms
   ✓ stripManagedBlock — html-comment markers (7)
     ✓ removes the managed block and marker lines from content 0ms
     ✓ returns content unchanged when markers are absent 0ms
     ✓ returns content unchanged when markers are duplicated (safety guard) 0ms
     ✓ returns content unchanged when markers are inverted (safety guard) 0ms
     ✓ is idempotent — calling twice produces same result 0ms
     ✓ strips block when content only contains the managed block 0ms
     ✓ preserves consumer content above AND below the block 0ms
   ✓ stripManagedBlock — slash-comment markers (4)
     ✓ removes slash-comment managed block from JS/TS files 0ms
     ✓ returns content unchanged when slash markers are absent 0ms
     ✓ does not strip html-comment block when style is slash-comment 0ms
     ✓ does not strip slash-comment block when style is html-comment 1ms
   ✓ stripManagedBlock — whitespace handling (BAR-138 lesson) (2)
     ✓ does not use greedy whitespace regex — only removes the managed block region 0ms
     ✓ handles marker with no blank lines around it 1ms
   ✓ deepMergeJson (8)
     ✓ (1) primitives: override wins over base 0ms
     ✓ (2) arrays: override replaces base entirely (no concat) 0ms
     ✓ (3) objects: merge recursively; override keys win; base keys retained 1ms
     ✓ (4) array inside object: override array replaces base array (not concat) 1ms
     ✓ (5) claude settings.json case: consumer Stop hook survives bkit SessionStart update 1ms
     ✓ (6) null base with object override: override wins wholesale 1ms
     ✓ (7) template (override) key order wins for order-significant maps (#255 P2-10) 1ms
     ✓ (8) template keys first (template order), consumer-only keys appended 0ms
   ✓ deepContains (8)
     ✓ (1) ok=true when consumer is a superset of template (objects nested 4 levels) 1ms
     ✓ (2) ok=false with missing paths when a template key is absent from consumer 0ms
     ✓ (3) ok=false with mismatched paths when a leaf primitive differs 0ms
     ✓ (4) array-of-primitives uses subset semantics 0ms
     ✓ (5) array-of-objects uses order-insensitive deep-equal element-wise containment 0ms
     ✓ (6) array-of-objects asymmetric size: template 1 element, consumer 2 elements → ok=true 0ms
     ✓ (7) mixed-array (primitives + objects) uses element-wise per-type semantics; missing reports element index path 0ms
     ✓ (8) null-input boundary cases: (null,null)→ok; (null,obj)→ok; (obj,null)→missing 0ms
   ❯ writeTier2JsonContained (7)
     ✓ writes template as-is when destination is missing 1ms
     ✓ deep-merges and idempotents on re-run with identical state 2ms
     ✓ schema-flip: type-mismatched same-path values → template wins on deep-merge 1ms
     ✓ malformed destination → throws with actionable error message (does NOT overwrite) 2ms
     ✓ dry-run: records write in WriteSet without touching disk 1ms
     ✓ prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained 4ms
     × does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained 11ms
   ✓ retired settings entries — find and prune (10)
     ✓ shipped list holds mcp__claude_ai_Linear__* for .claude/settings.json permissions.allow 1ms
     ✓ removes a retired entry and keeps the person's entries beside it 0ms
     ✓ returns a document without the retired entry unchanged and a second prune changes nothing 0ms
     ✓ reports an edited variant as edited and never removes it 1ms
     ✓ does not report an entry the template ships as edited 0ms
     ✓ matches the file by repo-relative path whether the destination is relative or absolute 0ms
     ✓ does not remove a deny rule named by an injected retired list 1ms
     ✓ removes every Linear connector tool grant bkit shipped in v0.4.0-v2.2.3 and reports none as edited 0ms
     ✓ reports a look-alike that starts like two retired entries once, naming the closer one 1ms
     ✓ prunes a retired entry in any host file the list names 1ms
   ✓ writeTier2JsonContained — retired settings entries (16)
     ✓ drops a retired entry even when the template is otherwise contained 2ms
     ✓ dry run records the same write and leaves the file untouched 1ms
     ✓ a second run after pruning writes nothing 1ms
     ✓ keeps an edited variant and warns with the file and the entry 1ms
     ✓ warns that a look-alike starts like the retired entry and is kept, without calling it an edited copy 1ms
     ✓ with an advisory list (dry run true), a look-alike adds no advisory and prints nothing 1ms
     ✓ with an advisory list (dry run false), a look-alike adds no advisory and prints nothing 1ms
     ✓ a contained template with a retired entry writes the pruned document in the file's own order 1ms
     ✓ a real run with an advisory list prints that it removed the entry and adds no upgrade advisory 1ms
     ✓ a dry run with an advisory list reports the retired entry as an advisory to run bkit upgrade 1ms
     ✓ a real run without an advisory list names each entry it removed 1ms
     ✓ a real run prints the advice to keep a removed grant once per file, naming the personal and the team route 3ms
     ✓ a dry run words the advice as a grant bkit would remove 2ms
     ✓ a removed grant that a derived wildcard covers is named as covered, with no route to keep it (dry run false) 1ms
     ✓ a removed grant that a derived wildcard covers is named as covered, with no route to keep it (dry run true) 1ms
     ✓ a retired value held twice is named once, in the printed lines and in the advisory 1ms
   ✓ retired settings list — shipped settings (1)
     ✓ no retired value is in the shipped .bkit/shared/.claude/settings.json at its path 2ms
   ✓ retired settings list — docs/migrations.md (1)
     ✓ every entry on the retired settings list has a docs/migrations.md row naming its source tags 2ms
   ✓ Phase 3 — install/write.ts doc-block no Tier 1/2/3 strings (1)
     ✓ install/write.ts contains no 'Tier 1', 'Tier 2', or 'Tier 3' strings (single-model semantics) 1ms
   ✓ cursor-v1-schema (1)
     ✓ parsed template has version===1, hooks.sessionStart/sessionStop arrays, no __bkit__, no flat-array hooks 1ms
   ✓ writeTier2 — markdown dest holding an older unmarked copy (2)
     ✓ skips instead of appending a second copy below the old one 1ms
     ✓ still appends to the consumer's own doc that only shares the title 1ms
   ✓ executable bit drift (4)
     ✓ writeTier2 dry run records a hook that lost its bit and leaves the mode alone 2ms
     ✓ writeTier2 restores the bit once, recorded once 2ms
     ✓ writeTier1 restores the bit on byte-identical content 1ms
     ✓ a non-executable source leaves the destination mode alone 1ms
   ❯ mergeManagedJson (6)
     ✓ merges managed lists while keeping consumer-added entries 1ms
     ✓ keeps a consumer hook placed inside a bkit hook group 1ms
     ✓ prunes bkit-rules.cjs from PreToolUse when template moves it to SessionStart 1ms
     × does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson 3ms
     × preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name 2ms
     × keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained
AssertionError: expected undefined to deeply equal [ { type: 'command', …(2) } ]

- Expected:
[
  {
    "command": "f=hooks/bkit-rules.cjs; test -f \"$f\" || f=.agents/plugins/bkit/$f; test -f \"$f\" && node \"$f\" || true",
    "statusMessage": "bkit rules",
    "type": "command",
  },
]

+ Received:
undefined

 ❯ .bkit/core/engine/install/write.test.ts:1265:38
    1263|       hooks: Record<string, JsonValue>;
    1264|     };
    1265|     expect(after.hooks.SessionStart).toEqual(template.hooks.SessionSta…
       |                                      ^
    1266|     expect(after.hooks.PreToolUse).toEqual(template.hooks.PreToolUse);
    1267|     expect(Object.hasOwn(after.hooks, "Stop")).toBe(false);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/install/write.test.ts > mergeManagedJson > does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson
AssertionError: expected [ { …(2) }, { …(2) }, { …(2) }, …(1) ] to deeply equal [ { …(2) }, { …(2) }, { …(2) } ]

- Expected
+ Received

@@ -27,6 +27,15 @@
          "type": "command",
        },
      ],
      "matcher": "view_file|read_file|run_command",
    },
+   {
+     "hooks": [
+       {
+         "command": "node scripts/dormant-proto-hook.cjs",
+         "type": "command",
+       },
+     ],
+     "matcher": "run_command",
+   },
  ]

 ❯ .bkit/core/engine/install/write.test.ts:2001:37
    1999|     };
    2000|     expect(merged.hooks.SessionStart).toEqual(template.hooks.SessionSt…
    2001|     expect(merged.hooks.PreToolUse).toEqual(template.hooks.PreToolUse);
       |                                     ^
    2002|     expect(JSON.stringify(merged.hooks.PreToolUse)).not.toContain("dor…
    2003|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/install/write.test.ts > mergeManagedJson > preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name
AssertionError: expected [ { …(2) }, { …(2) }, { …(2) } ] to deeply equal [ { …(2) }, { …(2) }, { …(2) }, …(2) ]

- Expected
+ Received

@@ -27,24 +27,6 @@
          "type": "command",
        },
      ],
      "matcher": "view_file|read_file|run_command",
    },
-   {
-     "hooks": [
-       {
-         "command": "node scripts/my-bkit-rules.cjs",
-         "type": "command",
-       },
-     ],
-     "matcher": "run_command",
-   },
-   {
-     "hooks": [
-       {
-         "command": "node scripts/bkit-rules.cjs.local",
-         "type": "command",
-       },
-     ],
-     "matcher": "run_command",
-   },
  ]

 ❯ .bkit/core/engine/install/write.test.ts:2083:37
    2081|     };
    2082|     expect(merged.hooks.SessionStart).toEqual(template.hooks.SessionSt…
    2083|     expect(merged.hooks.PreToolUse).toEqual([
       |                                     ^
    2084|       ...template.hooks.PreToolUse,
    2085|       hyphenatedRulesGroup,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/install/write.test.ts > mergeManagedJson > keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks
AssertionError: expected [ { …(2) }, { …(2) }, { …(2) } ] to deeply equal [ { …(2) }, { …(2) }, { …(2) }, …(3) ]

- Expected
+ Received

@@ -27,33 +27,6 @@
          "type": "command",
        },
      ],
      "matcher": "view_file|read_file|run_command",
    },
-   {
-     "hooks": [
-       {
-         "command": "node scripts/my-bkit-rules.cjs",
-         "type": "command",
-       },
-     ],
-     "matcher": "run_command",
-   },
-   {
-     "hooks": [
-       {
-         "command": "node scripts/custom.bkit-rules.cjs",
-         "type": "command",
-       },
-     ],
-     "matcher": "run_command",
-   },
-   {
-     "hooks": [
-       {
-         "command": "node scripts/bkit-rules.cjs.local",
-         "type": "command",
-       },
-     ],
-     "matcher": "run_command",
-   },
  ]

 ❯ .bkit/core/engine/install/write.test.ts:2166:37
    2164|     };
    2165|     expect(merged.hooks.SessionStart).toEqual(template.hooks.SessionSt…
    2166|     expect(merged.hooks.PreToolUse).toEqual([
       |                                     ^
    2167|       ...template.hooks.PreToolUse,
    2168|       myBkitRulesGroup,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 117 passed (121)
   Start at  16:04:55
   Duration  441ms (tests 66%, import 12%, setup 11%, transform 9%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-OSezs9/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
