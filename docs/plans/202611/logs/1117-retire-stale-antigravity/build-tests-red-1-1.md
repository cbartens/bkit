Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202611/1117-retire-stale-antigravity-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/install/write.test.ts` "replaces unedited retired antigravity readguard and rules drivers" | red | failure: expected [ { …(2) } ] to deeply equal [ { …(2) } ] |
| 1 | `.bkit/core/engine/install/write.test.ts` "warns on edited stale antigravity readguard and rules drivers" | red | failure: expected '' to contain 'bkit-readguard.cjs' |
| 2 | `.bkit/core/engine/install/write.test.ts` "prunes bkit-rules.cjs from PreToolUse when template moves it to SessionStart" | red | failure: expected '[{"matcher":"write_to_file\|replace_fi…' not to contain 'bkit-rules.cjs' |
| 2 | `.bkit/core/engine/install/write.test.ts` "prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained" | red | failure: expected [] to deeply equal [ { …(2) } ] |
| 2 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers" | red | failure: expected '#!/usr/bin/env node\n// bkit-readguar…' not to contain 'hookSpecificOutput' |

## Gaps

None.

## Lint output — `.bkit/core/engine/install/write.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1117-retire-stale-antigravity
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/install/write.test.ts

Found 0 warnings and 0 errors.
Finished in 252ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/install/write.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1117-retire-stale-antigravity
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/install/write.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1117-retire-stale-antigravity

stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-81z6wR/architecture.md — skipping (expected exactly one start/end)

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

 ❯ .bkit/core/engine/install/write.test.ts (117 tests | 4 failed) 162ms
   ✓ writeTier1 (5)
     ✓ writes file when dest missing 5ms
     ✓ rewrites file when dest exists with different content (idempotent rewrite) 2ms
     ✓ no-op when dest matches src (idempotent — no double-count) 1ms
     ✓ substitutes tokens in dest content 1ms
     ✓ dry-run does not write to disk but records write in WriteSet 1ms
   ✓ writeTier2 — html-comment markers (5)
     ✓ appends block at EOF when dest exists with no markers (consumer content preserved) 2ms
     ✓ updates only bkit block when dest already has markers 1ms
     ✓ writes whole file when dest is missing 1ms
     ✓ dry-run records write without touching disk 1ms
     ✓ does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption) 2ms
   ❯ writeTier2 — retired Antigravity drivers (docs/migrations.md) (8)
     ✓ bkit-gateguard.cjs: an unedited 5.1.0 driver is replaced by the whole new file 7ms
     ✓ bkit-gateguard.cjs: dry-run reports the replacement without writing 2ms
     ✓ bkit-gateguard.cjs: an edited 5.1.0 driver is kept and gets a printed fix 3ms
     ✓ bkit-guardrails.cjs: an unedited 5.1.0 driver is replaced by the whole new file 7ms
     ✓ bkit-guardrails.cjs: dry-run reports the replacement without writing 3ms
     ✓ bkit-guardrails.cjs: an edited 5.1.0 driver is kept and gets a printed fix 6ms
     × replaces unedited retired antigravity readguard and rules drivers 13ms
     × warns on edited stale antigravity readguard and rules drivers 3ms
   ✓ writeTier2 — retired Claude Code guardrails driver (docs/migrations.md) (5)
     ✓ an unedited 6.1.1 driver is replaced by the whole new file, which emits the deny 6ms
     ✓ an edited driver without a permissionDecision emit is kept and gets a printed fix 3ms
     ✓ an edited driver that already emits permissionDecision is kept with no warning 3ms
     ✓ the Antigravity fix never fires for a Claude driver writing hookSpecificOutput 2ms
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
     ✓ marker quoted in prose → null 1ms
     ✓ hash marker with a trailing label → null 0ms
     ✓ indented hash marker → null 0ms
     ✓ marker embedded mid-line → null 1ms
     ✓ no markers → null 0ms
     ✓ empty content → null 1ms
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
     ✓ does not strip slash-comment block when style is html-comment 0ms
   ✓ stripManagedBlock — whitespace handling (BAR-138 lesson) (2)
     ✓ does not use greedy whitespace regex — only removes the managed block region 0ms
     ✓ handles marker with no blank lines around it 1ms
   ✓ deepMergeJson (8)
     ✓ (1) primitives: override wins over base 0ms
     ✓ (2) arrays: override replaces base entirely (no concat) 1ms
     ✓ (3) objects: merge recursively; override keys win; base keys retained 0ms
     ✓ (4) array inside object: override array replaces base array (not concat) 0ms
     ✓ (5) claude settings.json case: consumer Stop hook survives bkit SessionStart update 0ms
     ✓ (6) null base with object override: override wins wholesale 0ms
     ✓ (7) template (override) key order wins for order-significant maps (#255 P2-10) 0ms
     ✓ (8) template keys first (template order), consumer-only keys appended 0ms
   ✓ deepContains (8)
     ✓ (1) ok=true when consumer is a superset of template (objects nested 4 levels) 0ms
     ✓ (2) ok=false with missing paths when a template key is absent from consumer 0ms
     ✓ (3) ok=false with mismatched paths when a leaf primitive differs 0ms
     ✓ (4) array-of-primitives uses subset semantics 0ms
     ✓ (5) array-of-objects uses order-insensitive deep-equal element-wise containment 0ms
     ✓ (6) array-of-objects asymmetric size: template 1 element, consumer 2 elements → ok=true 0ms
     ✓ (7) mixed-array (primitives + objects) uses element-wise per-type semantics; missing reports element index path 0ms
     ✓ (8) null-input boundary cases: (null,null)→ok; (null,obj)→ok; (obj,null)→missing 0ms
   ❯ writeTier2JsonContained (6)
     ✓ writes template as-is when destination is missing 1ms
     ✓ deep-merges and idempotents on re-run with identical state 2ms
     ✓ schema-flip: type-mismatched same-path values → template wins on deep-merge 2ms
     ✓ malformed destination → throws with actionable error message (does NOT overwrite) 4ms
     ✓ dry-run: records write in WriteSet without touching disk 1ms
     × prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained 3ms
   ✓ retired settings entries — find and prune (10)
     ✓ shipped list holds mcp__claude_ai_Linear__* for .claude/settings.json permissions.allow 1ms
     ✓ removes a retired entry and keeps the person's entries beside it 0ms
     ✓ returns a document without the retired entry unchanged and a second prune changes nothing 0ms
     ✓ reports an edited variant as edited and never removes it 1ms
     ✓ does not report an entry the template ships as edited 0ms
     ✓ matches the file by repo-relative path whether the destination is relative or absolute 0ms
     ✓ does not remove a deny rule named by an injected retired list 0ms
     ✓ removes every Linear connector tool grant bkit shipped in v0.4.0-v2.2.3 and reports none as edited 2ms
     ✓ reports a look-alike that starts like two retired entries once, naming the closer one 0ms
     ✓ prunes a retired entry in any host file the list names 0ms
   ✓ writeTier2JsonContained — retired settings entries (16)
     ✓ drops a retired entry even when the template is otherwise contained 3ms
     ✓ dry run records the same write and leaves the file untouched 2ms
     ✓ a second run after pruning writes nothing 1ms
     ✓ keeps an edited variant and warns with the file and the entry 1ms
     ✓ warns that a look-alike starts like the retired entry and is kept, without calling it an edited copy 4ms
     ✓ with an advisory list (dry run true), a look-alike adds no advisory and prints nothing 1ms
     ✓ with an advisory list (dry run false), a look-alike adds no advisory and prints nothing 1ms
     ✓ a contained template with a retired entry writes the pruned document in the file's own order 1ms
     ✓ a real run with an advisory list prints that it removed the entry and adds no upgrade advisory 1ms
     ✓ a dry run with an advisory list reports the retired entry as an advisory to run bkit upgrade 1ms
     ✓ a real run without an advisory list names each entry it removed 3ms
     ✓ a real run prints the advice to keep a removed grant once per file, naming the personal and the team route 2ms
     ✓ a dry run words the advice as a grant bkit would remove 1ms
     ✓ a removed grant that a derived wildcard covers is named as covered, with no route to keep it (dry run false) 1ms
     ✓ a removed grant that a derived wildcard covers is named as covered, with no route to keep it (dry run true) 1ms
     ✓ a retired value held twice is named once, in the printed lines and in the advisory 1ms
   ✓ retired settings list — shipped settings (1)
     ✓ no retired value is in the shipped .bkit/shared/.claude/settings.json at its path 1ms
   ✓ retired settings list — docs/migrations.md (1)
     ✓ every entry on the retired settings list has a docs/migrations.md row naming its source tags 1ms
   ✓ Phase 3 — install/write.ts doc-block no Tier 1/2/3 strings (1)
     ✓ install/write.ts contains no 'Tier 1', 'Tier 2', or 'Tier 3' strings (single-model semantics) 1ms
   ✓ cursor-v1-schema (1)
     ✓ parsed template has version===1, hooks.sessionStart/sessionStop arrays, no __bkit__, no flat-array hooks 1ms
   ✓ writeTier2 — markdown dest holding an older unmarked copy (2)
     ✓ skips instead of appending a second copy below the old one 1ms
     ✓ still appends to the consumer's own doc that only shares the title 1ms
   ✓ executable bit drift (4)
     ✓ writeTier2 dry run records a hook that lost its bit and leaves the mode alone 1ms
     ✓ writeTier2 restores the bit once, recorded once 2ms
     ✓ writeTier1 restores the bit on byte-identical content 1ms
     ✓ a non-executable source leaves the destination mode alone 1ms
   ❯ mergeManagedJson (3)
     ✓ merges managed lists while keeping consumer-added entries 1ms
     ✓ keeps a consumer hook placed inside a bkit hook group 0ms
     × prunes bkit-rules.cjs from PreToolUse when template moves it to SessionStart 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/write.test.ts > writeTier2 — retired Antigravity drivers (docs/migrations.md) > replaces unedited retired antigravity readguard and rules drivers
AssertionError: expected [ { …(2) } ] to deeply equal [ { …(2) } ]

- Expected
+ Received

  [
    {
-     "action": "write",
+     "action": "update",
      "path": "/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-wNeaCR/.agents/plugins/bkit/hooks/bkit-readguard.cjs",
    },
  ]

 ❯ .bkit/core/engine/install/write.test.ts:453:36
    451|     const dryReadguard = runTier2WithWarnings("bkit-readguard.cjs", re…
    452|     expect(fs.readFileSync(readguardDst, "utf-8")).toBe(readguardBefor…
    453|     expect(dryReadguard.ws.writes).toEqual([{ path: readguardDst, acti…
       |                                    ^
    454|
    455|     const realReadguard = runTier2WithWarnings("bkit-readguard.cjs", r…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/install/write.test.ts > writeTier2 — retired Antigravity drivers (docs/migrations.md) > warns on edited stale antigravity readguard and rules drivers
AssertionError: expected '' to contain 'bkit-readguard.cjs'

- Expected
+ Received

- bkit-readguard.cjs

 ❯ .bkit/core/engine/install/write.test.ts:502:38
    500|     );
    501|     expect(staleReadguardRun.ws.writes).toEqual([{ path: staleReadguar…
    502|     expect(staleReadguardRun.warned).toContain("bkit-readguard.cjs");
       |                                      ^
    503|     expect(staleReadguardRun.warned).toContain("Antigravity ignores");
    504|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained
AssertionError: expected [] to deeply equal [ { …(2) } ]

- Expected
+ Received

- [
-   {
-     "action": "update",
-     "path": "/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-xigkT3/.agents/plugins/bkit/hooks.json",
-   },
- ]
+ []

 ❯ .bkit/core/engine/install/write.test.ts:1217:26
    1215|     writeTier2JsonContained(src, dst, true, dryWs);
    1216|     expect(fs.readFileSync(dst, "utf-8")).toBe(before);
    1217|     expect(dryWs.writes).toEqual([{ path: dst, action: "update" }]);
       |                          ^
    1218|
    1219|     const ws = makeWriteSet();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/install/write.test.ts > mergeManagedJson > prunes bkit-rules.cjs from PreToolUse when template moves it to SessionStart
AssertionError: expected '[{"matcher":"write_to_file|replace_fi…' not to contain 'bkit-rules.cjs'

Expected: "bkit-rules.cjs"
Received: "[{"matcher":"write_to_file|replace_file_content|multi_replace_file_content|write_file|edit_file","hooks":[{"type":"command","command":"f=hooks/bkit-gateguard.cjs; test -f \"$f\" || f=.agents/plugins/bkit/$f; test -f \"$f\" && node \"$f\" || true","statusMessage":"bkit GateGuard"}]},{"matcher":"view_file|read_file|run_command","hooks":[{"type":"command","command":"f=hooks/bkit-guardrails.cjs; test -f \"$f\" || f=.agents/plugins/bkit/$f; test -f \"$f\" && node \"$f\" || true","statusMessage":"bkit guardrails"}]},{"matcher":"view_file|read_file|run_command","hooks":[{"type":"command","command":"f=hooks/bkit-readguard.cjs; test -f \"$f\" || f=.agents/plugins/bkit/$f; test -f \"$f\" && node \"$f\" || true","statusMessage":"bkit ReadGuard"}]},{"matcher":"write_to_file|replace_file_content|view_file|run_command","hooks":[{"type":"command","command":"f=hooks/bkit-rules.cjs; test -f \"$f\" || f=.agents/plugins/bkit/$f; test -f \"$f\" && node \"$f\" || true","statusMessage":"bkit rules"}]},{"matcher":"run_command","hooks":[{"type":"command","command":"node scripts/consumer-audit.cjs"}]}]"

 ❯ .bkit/core/engine/install/write.test.ts:1901:57
    1899|     };
    1900|     expect(merged.hooks.SessionStart).toEqual(template.hooks.SessionSt…
    1901|     expect(JSON.stringify(merged.hooks.PreToolUse)).not.toContain("bki…
       |                                                         ^
    1902|     expect(merged.hooks.PreToolUse).toEqual([...template.hooks.PreTool…
    1903|     expect(merged.hooks.Stop).toEqual(consumerStop);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 113 passed (117)
   Start at  14:03:42
   Duration  368ms (tests 70%, setup 11%, import 10%, transform 8%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-jdDccN/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/install/upgrade.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1117-retire-stale-antigravity
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/install/upgrade.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 155ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/install/upgrade.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1117-retire-stale-antigravity
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/install/upgrade.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1117-retire-stale-antigravity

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

 ❯ .bkit/core/engine/commands/install/upgrade.integration.test.ts (87 tests | 1 failed) 193789ms
   ✓ upgrade integration: consumer customizations (4)
     ✓ detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved) 14ms
     ✓ does not silently overwrite consumer drift in --non-interactive mode 2ms
     ✓ conflict list has relPath and both content versions for AI-actionable diff 2ms
     ✓ upgrades non-conflicting file while preserving conflicting consumer file 4ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 550ms
     ✓ install --claude does not write Serena or graphify examples 886ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 550ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 585ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 706ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 905ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 3481ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 1765ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 2127ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 3952ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 3398ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 4055ms
     ✓ malformed .mcp.json fails install instead of being overwritten 592ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 4469ms
     ✓ an adopted copy of every template survives upgrade and check 4335ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 4887ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 4052ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1169ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 5190ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 5488ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 3164ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 4399ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 4338ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 2343ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 1959ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 4529ms
     ✓ branded script migration is idempotent and dry-run writes nothing 4327ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 1903ms
     ✓ a dry-run hook and CI token migration writes nothing 761ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 3422ms
     ✓ a second check-name migration writes nothing 2992ms
     ✓ a dry-run check-name migration writes and moves nothing 1377ms
     ✓ a second Vale migration and a dry run write nothing 3505ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 2343ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 1511ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 1599ms
   ✓ upgrade-preservation (9)
     ✓ upgrade preserves consumer content outside the bkit block (markered-text) (4)
       ✓ .gitignore — consumer secret-protection rules survive; bkit block is updated (the #129 case) 3ms
       ✓ .gitattributes — consumer custom attributes outside the block survive 2ms
       ✓ docs/*.md — consumer prose AFTER bkit:end survives even with NO manifest entry (content-detected) 2ms
       ✓ dest has NO bkit markers — block is appended at EOF, all consumer content preserved 2ms
     ✓ upgrade preserves consumer keys (json deep-merge) (1)
       ✓ .claude/settings.json — consumer mcpServers survives; bkit keys merged in (the #129 case) 4ms
     ✓ upgrade is idempotent for block-merge formats (1)
       ✓ records the merged on-disk hash and skips on the second run 2ms
     ✓ upgrade of an owned whole-file candidate (2)
       ✓ auto-updates when there is no consumer drift 2ms
       ✓ honors contentOverride — writes rendered content, never the raw template 2ms
     ✓ upgrade substitutes template tokens (#129 §2) (1)
       ✓ seeds an absent byte-equal file with {{DEFAULT_BRANCH}} resolved, not literal 3ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 1311ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 2101ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1744ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 1337ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 2193ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 3611ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 3511ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 4119ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 4894ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 4597ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 2038ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 475ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 413ms
     ✓ passes -w when the consumer is a pnpm workspace root 373ms
     ✓ starts the package runner for the install and the re-exec 1075ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 418ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 5267ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 6390ms
     ✓ migrates legacy ownership without changing project text or core ownership 4443ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 2616ms
     ✓ previews project document migration without mutating the checkout 1505ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 2924ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 1838ms
     ✓ upgrade names the missing root lint-staged config with the copy command 1432ms
     ✓ install names the missing root lint-staged config under its own log prefix 1582ms
     ✓ check names the missing root lint-staged config under its own log prefix 1818ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1560ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 1774ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 1972ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 1871ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 1731ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 3954ms
     ✓ upgrade names each retired entry it removed 3003ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 3263ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 5980ms
     ✓ upgrade over a contained settings file changes only the retired line 2680ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1835ms
   ❯ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (1)
     × migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 2479ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/install/upgrade.integration.test.ts > #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group > migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers
AssertionError: expected '#!/usr/bin/env node\n// bkit-readguar…' not to contain 'hookSpecificOutput'

- Expected
+ Received

- hookSpecificOutput
+ #!/usr/bin/env node
+ // bkit-readguard.cjs — bkit ReadGuard advisory hook (Google Antigravity).
+ //
+ // Twin of `.claude/hooks/bkit-readguard.cjs`, same stdout shape as bkit's other
+ // Antigravity hooks. Reads arrive as `view_file` (`AbsolutePath`, optional `StartLine` /
+ // `EndLine`) and shell as `run_command` (`CommandLine`); the adapter accepts both the
+ // `tool_name` / `tool_input` envelope and the documented `toolCall: { name, args }` one.
+ // When an agent re-reads a line range of a file it already read in this conversation,
+ // and the file has not changed since, it injects a note so the agent uses the earlier
+ // output. Plain shell forms only: `cat FILE`, `sed -n 'A,Bp' FILE`, `head` / `tail`
+ // with a line count.
+ //
+ // REGISTRATION: `.agents/plugins/bkit/hooks.json`, PreToolUse matcher
+ // `view_file|run_command`. Antigravity has no compaction hook, so the log is never
+ // cleared on a summary; the note tells the agent to re-read when the earlier output is
+ // no longer in its context. See .bkit/providers.md § ReadGuard.
+ //
+ // CONTRACT — do not regress:
+ //   - ADVISORY ONLY: emits `additionalContext`, never blocks.
+ //   - FAIL OPEN: one top-level catch swallows every error and exits 0.
+ //   - PER SESSION: Antigravity's payload carries no agent id.
+ //   - STATE: OS temp dir, GC'd after 24h. Never writes into the consumer repo.
+ //
+ // MODES (BKIT_READGUARD): unset → advisory [DEFAULT] | "off" → no-op.
+ //
+ // OWNERSHIP: everything between the markers is bkit-managed and overwritten on every
+ // `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.
+
+ "use strict";
+
+ // bkit:start
+
+ // bkit:managed v6.2.0 — do not edit; run `bkit upgrade` to refresh
+
+ const fs = require("node:fs");
+ const os = require("node:os");
+ const path = require("node:path");
+ const crypto = require("node:crypto");
+
+ // --- ReadGuard engine: identical in every host's hook (bkit renders it from one source).
+ // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
+
+ // Read tools stop here when the call gives no limit (Claude Code, opencode).
+ const READ_TOOL_DEFAULT_LIMIT = 2000;
+ // Larger files are not line-counted: a whole-file read of one stays open-ended and a
+ // `tail` of one is not tracked.
+ const LINE_COUNT_MAX_BYTES = 4 * 1024 * 1024;
+ // Stored end of an open-ended range (`cat`, `sed -n 'A,$p'`) on an uncounted file.
+ const OPEN_END = Number.MAX_SAFE_INTEGER;
+
+ // Outside quotes, any of these makes a command more than one plain read (pipe, list,
+ // redirect, substitution, glob, escape); such a command is not tracked.
+ const SHELL_COMPLEX_CHARS = new Set([..."|;&<>`$(){}*?[]\\\n"]);
+
+ /**
+  * Words of a single plain shell command, quotes removed; null when the command
+  * carries anything ReadGuard does not model (see SHELL_COMPLEX_CHARS, `$` or a
+  * backtick inside double quotes, unbalanced quotes).
+  */
+ function shellWords(cmd) {
+   const words = [];
+   let word = null;
+   let quote = null;
+   for (const ch of String(cmd).trim()) {
+     if (quote) {
+       if (ch === quote) quote = null;
+       else if (quote === '"' && (ch === "$" || ch === "`" || ch === "\\")) return null;
+       else word += ch;
+       continue;
+     }
+     if (ch === "'" || ch === '"') {
+       quote = ch;
+       word = word ?? "";
+     } else if (ch === " " || ch === "\t") {
+       if (word !== null) words.push(word);
+       word = null;
+     } else if (SHELL_COMPLEX_CHARS.has(ch)) {
+       return null;
+     } else {
+       word = (word ?? "") + ch;
+     }
+   }
+   if (quote) return null;
+   if (word !== null) words.push(word);
+   return words;
+ }
+
+ /** `head` / `tail` line count: `-n N`, `-nN`, `-N`, `--lines=N`; tail also `+N`. */
+ function lineCountArg(args) {
+   const rest = [];
+   let count = { n: 10, fromStart: false };
+   for (let i = 0; i < args.length; i++) {
+     const a = args[i];
+     let v = null;
+     if (a === "-n" || a === "--lines") v = args[++i];
+     else if (/^-n.+/.test(a)) v = a.slice(2);
+     else if (/^--lines=/.test(a)) v = a.slice("--lines=".length);
+     else if (/^-\d+$/.test(a)) v = a.slice(1);
+     else if (a.startsWith("-")) return null;
+     else {
+       rest.push(a);
+       continue;
+     }
+     const m = /^(\+)?(\d+)$/.exec(v ?? "");
+     if (!m) return null;
+     count = { n: Number(m[2]), fromStart: Boolean(m[1]) };
+   }
+   return { count, files: rest };
+ }
+
+ /**
+  * File reads a shell command performs, as `[{ file, start, end }]` or
+  * `[{ file, tail }]`: `cat FILE…`, `sed -n 'A,Bp' FILE…`, `head` / `tail` with a
+  * line count. Anything else (pipes, globs, other programs, other flags) → [].
+  */
+ function shellReadTargets(cmd, cwd) {
+   const words = shellWords(cmd);
+   if (!words || words.length < 2) return [];
+   const prog = words[0].replace(/^.*\//, "");
+   const args = words.slice(1);
+   const at = (f) => path.resolve(cwd, f);
+
+   if (prog === "cat") {
+     const files = args.filter((a) => !a.startsWith("-"));
+     return files.map((f) => ({ file: at(f), start: 1, end: OPEN_END }));
+   }
+   if (prog === "sed") {
+     if (args[0] !== "-n" || args.length < 3) return [];
+     const m = /^(\d+)(?:,(\d+|\$))?p$/.exec(args[1]);
+     if (!m || args.slice(2).some((a) => a.startsWith("-"))) return [];
+     const start = Number(m[1]);
+     const end = m[2] === undefined ? start : m[2] === "$" ? OPEN_END : Number(m[2]);
+     return args.slice(2).map((f) => ({ file: at(f), start, end }));
+   }
+   if (prog === "head" || prog === "tail") {
+     const parsed = lineCountArg(args);
+     if (!parsed) return [];
+     const { count, files } = parsed;
+     if (prog === "head") return files.map((f) => ({ file: at(f), start: 1, end: count.n }));
+     if (count.fromStart) return files.map((f) => ({ file: at(f), start: count.n, end: OPEN_END }));
+     return files.map((f) => ({ file: at(f), tail: count.n }));
+   }
+   return [];
+ }
+
+ /** A read tool's target: 1-based `start` plus `limit` lines, or an explicit `end`. */
+ function toolReadTarget(file, cwd, start, limit, end) {
+   if (typeof file !== "string" || !file) return [];
+   const s = Number.isInteger(start) && start > 0 ? start : 1;
+   const e =
+     Number.isInteger(end) && end >= s
+       ? end
+       : s + (Number.isInteger(limit) && limit > 0 ? limit : READ_TOOL_DEFAULT_LIMIT) - 1;
+   return [{ file: path.resolve(cwd, file), start: s, end: e }];
+ }
+
+ function countLines(file) {
+   const text = fs.readFileSync(file, "utf-8");
+   if (text.length === 0) return 0;
+   let n = 0;
+   for (let i = text.indexOf("\n"); i >= 0; i = text.indexOf("\n", i + 1)) n++;
+   return text.endsWith("\n") ? n : n + 1;
+ }
+
+ /** `[start, end]` clipped to the file's line count, or null when not trackable. */
+ function resolveRange(target, lines) {
+   if (target.tail !== undefined) {
+     if (lines === null) return null;
+     return [Math.max(1, lines - target.tail + 1), Math.max(1, lines)];
+   }
+   const end = lines === null ? target.end : Math.min(target.end, Math.max(1, lines));
+   return target.start > end ? null : [target.start, end];
+ }
+
+ function mergeRanges(ranges) {
+   const sorted = [...ranges].sort((a, b) => a[0] - b[0]);
+   const out = [];
+   for (const r of sorted) {
+     const last = out[out.length - 1];
+     if (last && r[0] <= last[1] + 1) last[1] = Math.max(last[1], r[1]);
+     else out.push([r[0], r[1]]);
+   }
+   return out;
+ }
+
+ function isCovered(ranges, [start, end]) {
+   return mergeRanges(ranges).some(([s, e]) => s <= start && end <= e);
+ }
+
+ // Per user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
+ function readStateDir() {
+   return path.join(
+     os.tmpdir(),
+     typeof process.getuid === "function" ? `bkit-readguard-${process.getuid()}` : "bkit-readguard",
+   );
+ }
+
+ // Read logs this process could not write, standing in for them for the process's life.
+ const readLogsInProcess = new Map();
+
+ function safeKey(value, fallback) {
+   const s = typeof value === "string" ? value.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) : "";
+   return s || fallback;
+ }
+
+ // One log per (session, agent). A subagent that shares its parent's session id still
+ // gets its own log when the host passes an agent id.
+ function readLogFile(sessionId, agentId) {
+   return path.join(
+     readStateDir(),
+     `${safeKey(sessionId, "no-session")}.${safeKey(agentId, "main")}.json`,
+   );
+ }
+
+ // Absent log is the normal first-read case (guarded, no throw); a corrupt one throws
+ // to the host's top-level fail-open boundary and that one call no-ops.
+ function loadReadLog(file) {
+   if (readLogsInProcess.has(file)) return readLogsInProcess.get(file);
+   if (!fs.existsSync(file)) return { files: {} };
+   const parsed = JSON.parse(fs.readFileSync(file, "utf-8"));
+   return parsed && typeof parsed.files === "object" && parsed.files ? parsed : { files: {} };
+ }
+
+ // Opportunistic TTL: drops logs older than 24h.
+ function gcOldReadLogs() {
+   const dir = readStateDir();
+   if (!fs.existsSync(dir)) return;
+   const cutoff = Date.now() - 24 * 60 * 60 * 1000;
+   for (const name of fs.readdirSync(dir)) {
+     const f = path.join(dir, name);
+     const stat = fs.statSync(f, { throwIfNoEntry: false });
+     if (stat && stat.mtimeMs < cutoff) fs.rmSync(f, { force: true });
+   }
+ }
+
+ /**
+  * Forgets every read of a session, all its agents included. Hosts call it when the
+  * conversation is summarised: earlier read output is no longer in context.
+  */
+ function resetReadLog(sessionId) {
+   const prefix = `${safeKey(sessionId, "no-session")}.`;
+   for (const file of readLogsInProcess.keys()) {
+     if (path.basename(file).startsWith(prefix)) readLogsInProcess.delete(file);
+   }
+   const dir = readStateDir();
+   if (!fs.existsSync(dir)) return;
+   for (const name of fs.readdirSync(dir)) {
+     if (name.startsWith(prefix)) fs.rmSync(path.join(dir, name), { force: true });
+   }
+ }
+
+ function displayPath(file, cwd) {
+   const rel = path.relative(cwd, file);
+   return rel && !rel.startsWith("..") && !path.isAbsolute(rel) ? rel : file;
+ }
+
+ function repeatReadMessage(repeats, cwd) {
+   const lines = repeats.map(
+     ({ file, range }) =>
+       `- \`${displayPath(file, cwd)}\` lines ${range[0]}-${range[1] === OPEN_END ? "end" : range[1]}`,
+   );
+   return (
+     `[bkit ReadGuard] Repeat read in this conversation. These lines are unchanged since your last read:\n` +
+     `${lines.join("\n")}\n` +
+     `Use the earlier output instead of reading these lines again.\n` +
+     `If that output is no longer in your context (summarised, or read by another agent), re-read the lines.\n` +
+     `Advisory: proceed once satisfied.`
+   );
+ }
+
+ /**
+  * The advisory for reading `targets` again, or null when ReadGuard is off, nothing is
+  * trackable, or no target repeats an earlier read of the same unchanged file by the
+  * same (session, agent). Records every trackable target. Fail-open: a log write error
+  * still returns the note and the process keeps the log, so a long-lived host (opencode)
+  * still sees its repeats.
+  */
+ function repeatReadAdvice(targets, sessionId, agentId, cwd) {
+   if (process.env.BKIT_READGUARD === "off") return null;
+   if (!Array.isArray(targets) || targets.length === 0) return null;
+
+   const logFile = readLogFile(sessionId, agentId);
+   const log = loadReadLog(logFile);
+   const repeats = [];
+   let changed = false;
+
+   for (const target of targets) {
+     const stat = fs.statSync(target.file, { throwIfNoEntry: false });
+     if (!stat || !stat.isFile()) continue;
+     const lines = stat.size <= LINE_COUNT_MAX_BYTES ? countLines(target.file) : null;
+     const range = resolveRange(target, lines);
+     if (!range) continue;
+
+     const prev = log.files[target.file];
+     const fresh = Boolean(prev) && prev.mtimeMs === stat.mtimeMs && prev.size === stat.size;
+     if (fresh && isCovered(prev.ranges, range)) repeats.push({ file: target.file, range });
+     log.files[target.file] = {
+       mtimeMs: stat.mtimeMs,
+       size: stat.size,
+       ranges: mergeRanges([...(fresh ? prev.ranges : []), range]),
+     };
+     changed = true;
+   }
+
+   try {
+     if (changed) {
+       fs.mkdirSync(readStateDir(), { recursive: true });
+       fs.writeFileSync(logFile, JSON.stringify(log), "utf-8");
+       readLogsInProcess.delete(logFile);
+     }
+     gcOldReadLogs();
+   } catch {
+     readLogsInProcess.set(logFile, log);
+   }
+
+   return repeats.length > 0 ? repeatReadMessage(repeats, cwd) : null;
+ }
+
+ // Read / shell payload adapter, shared by the Claude Code, Cursor, Codex and Antigravity
+ // hooks: `{ tool_name, tool_input, session_id | conversation_id, agent_id?, cwd }`.
+ // Antigravity's own envelope is converted first (`antigravity-hook.js`).
+ const READ_TOOLS = new Set(["Read", "view_file", "read_file"]);
+ const SHELL_TOOLS = new Set([
+   "Bash",
+   "bash",
+   "Shell",
+   "shell",
+   "local_shell",
+   "exec",
+   "exec_command",
+   "run_command",
+   "RunCommand",
+ ]);
+ const COMPACT_EVENTS = new Set(["PreCompact", "preCompact"]);
+ const SHELL_WRAPPERS = new Set(["bash", "sh", "zsh"]);
+
+ /** A shell command as one string; unwraps an argv `["bash", "-lc", "<cmd>"]`. */
+ function shellCommand(input) {
+   const cmd = input.command ?? input.cmd ?? input.CommandLine;
+   if (!Array.isArray(cmd)) return typeof cmd === "string" ? cmd : "";
+   const isWrapped =
+     cmd.length === 3 &&
+     SHELL_WRAPPERS.has(String(cmd[0]).replace(/^.*\//, "")) &&
+     /^-l?c$/.test(cmd[1]);
+   return isWrapped ? String(cmd[2]) : cmd.join(" ");
+ }
+
+ function intOrUndefined(value) {
+   const n = typeof value === "string" ? Number(value) : value;
+   return Number.isInteger(n) ? n : undefined;
+ }
+
+ // Pure: takes the already-parsed hook payload, returns the advisory text or null. A
+ // compaction event clears the session's read log and returns null. Never touches
+ // process.stdin / process.stdout — the driver below owns both.
+ function bkitReadguard(payload) {
+   const sessionId = payload.session_id ?? payload.conversation_id;
+   if (COMPACT_EVENTS.has(payload.hook_event_name)) {
+     resetReadLog(sessionId);
+     return null;
+   }
+   const tool = payload.tool_name;
+   const input = payload.tool_input ?? {};
+   const roots = payload.workspace_roots;
+   const cwd =
+     payload.cwd ??
+     input.working_directory ??
+     (Array.isArray(roots) && typeof roots[0] === "string" ? roots[0] : process.cwd());
+
+   let targets = [];
+   if (READ_TOOLS.has(tool)) {
+     const file =
+       input.file_path ??
+       input.path ??
+       input.filePath ??
+       input.target_file ??
+       input.AbsolutePath ??
+       input.Path;
+     targets = toolReadTarget(
+       file,
+       cwd,
+       intOrUndefined(input.offset ?? input.StartLine),
+       intOrUndefined(input.limit),
+       intOrUndefined(input.EndLine),
+     );
+   } else if (SHELL_TOOLS.has(tool)) {
+     targets = shellReadTargets(shellCommand(input), cwd);
+   }
+   return repeatReadAdvice(targets, sessionId, payload.agent_id, cwd);
+ }
+
+ // --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
+ // it from one source). Needs `fs`, `os`, `path` and `crypto` in scope; the host's own code
+ // above declares them.
+ //
+ // Live-verified on the agy CLI: PreToolUse stdin is `{ conversationId, toolCall: { name,
+ // args }, workspacePaths, stepIdx, ... }` — no tool_name / tool_input / session_id / cwd.
+ // Args: IDE/CLI `view_file` AbsolutePath / StartLine / EndLine, `write_to_file` /
+ // `replace_file_content` / `multi_replace_file_content` TargetFile; App 2.0 `read_file`
+ // Path / StartLine / EndLine, `write_file` / `edit_file` Path; `run_command` CommandLine /
+ // Cwd. Stdout is `{ decision, reason }`, and only a `deny`'s reason reaches the model.
+
+ /**
+  * Antigravity's envelope in the Claude-family shape bkit's shared engines read. A payload
+  * already in that shape (a consumer's own matcher, a test) passes through unchanged.
+  */
+ function fromAntigravityPayload(payload) {
+   if (!payload || typeof payload !== "object" || !payload.toolCall) return payload;
+   const args =
+     payload.toolCall.args && typeof payload.toolCall.args === "object" ? payload.toolCall.args : {};
+   const roots = payload.workspacePaths;
+   const root = Array.isArray(roots) && typeof roots[0] === "string" ? roots[0] : undefined;
+   return {
+     tool_name: payload.toolCall.name,
+     tool_input: args,
+     session_id: payload.conversationId,
+     cwd: typeof args.Cwd === "string" ? args.Cwd : root,
+     workspace_roots: Array.isArray(roots) ? roots : [],
+   };
+ }
+
+ // Model-written labels that differ between two otherwise identical calls.
+ const AG_LABEL_ARGS = new Set(["toolAction", "toolSummary", "Description", "Instruction"]);
+
+ /** The call's identity: tool name plus its arguments, labels dropped, keys sorted. */
+ function agCallSignature(toolName, input) {
+   const args = input && typeof input === "object" ? input : {};
+   const kept = Object.keys(args)
+     .filter((k) => !AG_LABEL_ARGS.has(k))
+     .sort()
+     .map((k) => [k, args[k]]);
+   return JSON.stringify([toolName, kept]);
+ }
+
+ // One record per (hook, conversation): two hooks on the same call each let its retry through.
+ // Per user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
+ function agRetryFile(hook, sessionId) {
+   const safe =
+     typeof sessionId === "string" ? sessionId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) : "";
+   const user = typeof process.getuid === "function" ? `-${process.getuid()}` : "";
+   return path.join(
+     os.tmpdir(),
+     `bkit-antigravity-retry${user}`,
+     `${hook}.${safe || "no-session"}.json`,
+   );
+ }
+
+ /**
+  * Delivers an advisory the only way Antigravity shows one to the model: deny the call
+  * with the advisory as the reason, once. The identical call right after is the agent's
+  * retry and is allowed. Fail-open: a retry-store error allows the call — each call is
+  * its own process, so a deny it cannot record would block every retry.
+  */
+ function adviseOnce(hook, sessionId, signature, advisory) {
+   return adviseOnceDelivery(hook, sessionId, signature, advisory).decision;
+ }
+
+ const AG_RETRY_SUFFIX =
+   "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
+
+ /**
+  * `adviseOnce` with its transport outcome: `{ decision, delivered }`. `delivered` is true
+  * only when the call was denied with the advisory as the reason. An identical retry or an
+  * unusable retry store returns the bare allow with `delivered` false, so the caller leaves
+  * the advised targets unacknowledged.
+  */
+ function adviseOnceDelivery(hook, sessionId, signature, advisory) {
+   const file = agRetryFile(hook, sessionId);
+   // One-way digest of the call signature: the retry store is world-readable and has no
+   // TTL, so no tool argument (a shell command line with an inline secret, a file path)
+   // may rest on disk in cleartext.
+   const digest = crypto.createHash("sha256").update(signature).digest("hex");
+   try {
+     const last = fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
+     if (last === digest) {
+       fs.rmSync(file, { force: true });
+       return { decision: { decision: "allow" }, delivered: false };
+     }
+     fs.mkdirSync(path.dirname(file), { recursive: true });
+     fs.writeFileSync(file, digest, "utf-8");
+   } catch {
+     return { decision: { decision: "allow" }, delivered: false };
+   }
+   return {
+     decision: {
+       decision: "deny",
+       reason: `${advisory}${AG_RETRY_SUFFIX}`,
+     },
+     delivered: true,
+   };
+ }
+
+ // Pure: takes the already-parsed hook payload, returns Antigravity's `{ decision, reason }`
+ // or null for no opinion. Never touches process.stdin / process.stdout.
+ function bkitAntigravityReadguard(payload) {
+   const p = fromAntigravityPayload(payload);
+   if (!p || typeof p !== "object") return null;
+   const note = bkitReadguard(p);
+   if (!note) return null;
+   return adviseOnce("readguard", p.session_id, agCallSignature(p.tool_name, p.tool_input), note);
+ }
+
+ // bkit:end
+
+ function emit(payload) {
+   process.stdout.write(JSON.stringify({ hookSpecificOutput: payload }));
+ }
+
+ try {
+   const raw = fs.readFileSync(0, "utf-8");
+   if (raw.trim()) {
+     const context = bkitReadguard(JSON.parse(raw));
+     if (context) emit({ hookEventName: "PreToolUse", additionalContext: context });
+   }
+ } catch {
+   process.exitCode = 0; // fail open — never block, never error out
+ }
+

 ❯ .bkit/core/engine/commands/install/upgrade.integration.test.ts:3204:32
    3202|
    3203|     const readguardAfter = fs.readFileSync(readguardPath, "utf-8");
    3204|     expect(readguardAfter).not.toContain("hookSpecificOutput");
       |                                ^
    3205|     expect(readguardAfter).toContain("bkitAntigravityReadguard(JSON.pa…
    3206|     expect(readguardAfter).toContain('emit(result ?? { decision: "allo…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 86 passed (87)
   Start at  14:03:44
   Duration  194.21s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-6FOv4i/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
