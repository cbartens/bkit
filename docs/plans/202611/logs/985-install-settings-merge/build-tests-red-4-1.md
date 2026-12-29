Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 2

Plan: `docs/plans/202611/985-install-settings-merge-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/install/write.test.ts` "writeTier2JsonContained — retired settings entries > a moved bkit hook command holding a Unicode line separator is named on one line in the advisory and the removed line" | red | failure: expected '/var/folders/td/lj74ml2d0jz3thjqszy13…' not to match /[\u0080-\u009f\u2028\u2029]/ |

## Gaps

None.

## Lint output — `.bkit/core/engine/install/write.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/985-install-settings-merge
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/install/write.test.ts

```

## Runner output — `.bkit/core/engine/install/write.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/985-install-settings-merge
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/install/write.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/985-install-settings-merge

stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-fdS5wl/architecture.md — skipping (expected exactly one start/end)

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-JM3CWU/.agents/plugins/bkit/hooks.json: would remove "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-JM3CWU/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-17IOGI/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.Stop, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > retired settings entries — find and prune › upgrade prunes the over-broad Claude root rows and keeps the bare root rows
[bkit] .claude/settings.json: removed "Bash(rm -rf /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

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

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a consumer hook beside a moved bkit hook is kept and not reported
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-Zb2mDA/.agents/plugins/bkit/hooks.json: removed "node .agents/plugins/bkit/hooks/bkit-rules.cjs" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-qJ7vV3/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.toString, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-qJ7vV3/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.constructor, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-qJ7vV3/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.__proto__, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-d5ExpJ/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-9ddyXG/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ❯ .bkit/core/engine/install/write.test.ts (155 tests | 1 failed) 221ms
   ✓ writeTier1 (5)
     ✓ writes file when dest missing 2ms
     ✓ rewrites file when dest exists with different content (idempotent rewrite) 1ms
     ✓ no-op when dest matches src (idempotent — no double-count) 1ms
     ✓ substitutes tokens in dest content 1ms
     ✓ dry-run does not write to disk but records write in WriteSet 1ms
   ✓ writeTier2 — html-comment markers (5)
     ✓ appends block at EOF when dest exists with no markers (consumer content preserved) 1ms
     ✓ updates only bkit block when dest already has markers 1ms
     ✓ writes whole file when dest is missing 1ms
     ✓ dry-run records write without touching disk 1ms
     ✓ does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption) 1ms
   ✓ writeTier2 — retired Antigravity drivers (docs/migrations.md) (8)
     ✓ bkit-gateguard.cjs: an unedited 5.1.0 driver is replaced by the whole new file 6ms
     ✓ bkit-gateguard.cjs: dry-run reports the replacement without writing 2ms
     ✓ bkit-gateguard.cjs: an edited 5.1.0 driver is kept and gets a printed fix 3ms
     ✓ bkit-guardrails.cjs: an unedited 5.1.0 driver is replaced by the whole new file 7ms
     ✓ bkit-guardrails.cjs: dry-run reports the replacement without writing 2ms
     ✓ bkit-guardrails.cjs: an edited 5.1.0 driver is kept and gets a printed fix 4ms
     ✓ replaces unedited retired antigravity readguard and rules drivers 8ms
     ✓ warns on edited stale antigravity readguard and rules drivers 6ms
   ✓ writeTier2 — retired Claude Code guardrails driver (docs/migrations.md) (6)
     ✓ an unedited 6.1.1 driver is replaced by the whole new file, which emits the deny 6ms
     ✓ an edited driver without a permissionDecision emit is kept and gets a printed fix 4ms
     ✓ an edited driver that already emits permissionDecision is kept with no warning 4ms
     ✓ the Antigravity fix never fires for a Claude driver writing hookSpecificOutput 3ms
     ✓ no retired hash matches the driver of the template bkit ships today 2ms
     ✓ replaces an unedited v6.2.0 Claude guardrails driver and warns when an edited driver drops ask verdicts 14ms
   ✓ writeTier2 — retired Codex guardrails driver (docs/migrations.md) (3)
     ✓ an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command 7ms
     ✓ an edited Codex driver is kept and gets a printed fix 5ms
     ✓ an edited Codex driver that already handles hold is kept with no warning 6ms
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
     ✓ every detected style is one stripManagedBlock can strip 0ms
   ✓ stripManagedBlock — html-comment markers (7)
     ✓ removes the managed block and marker lines from content 0ms
     ✓ returns content unchanged when markers are absent 0ms
     ✓ returns content unchanged when markers are duplicated (safety guard) 0ms
     ✓ returns content unchanged when markers are inverted (safety guard) 0ms
     ✓ is idempotent — calling twice produces same result 0ms
     ✓ strips block when content only contains the managed block 0ms
     ✓ preserves consumer content above AND below the block 1ms
   ✓ stripManagedBlock — slash-comment markers (4)
     ✓ removes slash-comment managed block from JS/TS files 0ms
     ✓ returns content unchanged when slash markers are absent 0ms
     ✓ does not strip html-comment block when style is slash-comment 0ms
     ✓ does not strip slash-comment block when style is html-comment 0ms
   ✓ stripManagedBlock — whitespace handling (BAR-138 lesson) (2)
     ✓ does not use greedy whitespace regex — only removes the managed block region 0ms
     ✓ handles marker with no blank lines around it 0ms
   ✓ deepMergeJson (8)
     ✓ (1) primitives: override wins over base 0ms
     ✓ (2) arrays: override replaces base entirely (no concat) 0ms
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
   ✓ writeTier2JsonContained (7)
     ✓ writes template as-is when destination is missing 1ms
     ✓ deep-merges and idempotents on re-run with identical state 1ms
     ✓ schema-flip: type-mismatched same-path values → template wins on deep-merge 1ms
     ✓ malformed destination → throws with actionable error message (does NOT overwrite) 1ms
     ✓ dry-run: records write in WriteSet without touching disk 0ms
     ✓ prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained 2ms
     ✓ does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained 1ms
   ✓ retired settings entries — find and prune › upgrade prunes the v6.2.0 Claude ask entries 1ms
   ✓ retired settings entries — find and prune › upgrade prunes the over-broad Claude root rows and keeps the bare root rows 3ms
   ✓ retired settings list holds the 12 earlier entries plus every v6.2.0 shipped ask and over-broad root row 1ms
   ✓ retired settings entries — find and prune (22)
     ✓ shipped list holds mcp__claude_ai_Linear__* for .claude/settings.json permissions.allow 0ms
     ✓ removes the retired force-with-lease allow row and keeps the person's entries 0ms
     ✓ removes a retired entry and keeps the person's entries beside it 0ms
     ✓ returns a document without the retired entry unchanged and a second prune changes nothing 0ms
     ✓ reports an edited variant as edited and never removes it 0ms
     ✓ does not report an entry the template ships as edited 0ms
     ✓ matches the file by repo-relative path whether the destination is relative or absolute 0ms
     ✓ does not remove a deny rule named by an injected retired list 0ms
     ✓ removes every Linear connector tool grant bkit shipped in v0.4.0-v2.2.3 and reports none as edited 1ms
     ✓ reports a look-alike that starts like two retired entries once, naming the closer one 0ms
     ✓ prunes a retired entry in any host file the list names 0ms
     ✓ prunes a retired map key whose value matches and keeps the person's keys 1ms
     ✓ keeps a retired member or key the rendered template still ships 1ms
     ✓ finds a retired curl key and gives no finding for sudo, which the rendered OpenCode template ships as deny 3ms
     ✓ reports a retired map key held with another value as edited and keeps it 0ms
     ✓ keeps a retired map key holding an object or another non-matching value 0ms
     ✓ throws on an injected map-key row the list does not register 0ms
     ✓ throws on an injected hook-command row whose command names no bkit hook file 0ms
     ✓ prunes a retired hook command from its group and keeps the person's hook beside it 0ms
     ✓ drops a hook group the retired hook command emptied 0ms
     ✓ keeps a retired hook command the rendered template still runs under that event 0ms
     ✓ finds a retired hook command under its event and gives no finding for a command that only starts like it 1ms
   ❯ writeTier2JsonContained — retired settings entries (26)
     ✓ drops a retired entry even when the template is otherwise contained 1ms
     ✓ dry run records the same write and leaves the file untouched 1ms
     ✓ a second run after pruning writes nothing 2ms
     ✓ keeps an edited variant and warns with the file and the entry 1ms
     ✓ warns that a look-alike starts like the retired entry and is kept, without calling it an edited copy 1ms
     ✓ with an advisory list (dry run true), a look-alike adds no advisory and prints nothing 1ms
     ✓ with an advisory list (dry run false), a look-alike adds no advisory and prints nothing 1ms
     ✓ a contained template with a retired entry writes the pruned document in the file's own order 1ms
     ✓ a real run with an advisory list prints that it removed the entry and adds no upgrade advisory 1ms
     ✓ a dry run with an advisory list reports the retired entry as an advisory to run bkit upgrade 1ms
     ✓ a real run without an advisory list names each entry it removed 1ms
     ✓ a real run prints the advice to keep a removed grant once per file, naming the personal and the team route 1ms
     ✓ a dry run words the advice as a grant bkit would remove 1ms
     ✓ a removed grant that a derived wildcard covers is named as covered, with no route to keep it (dry run false) 1ms
     ✓ a removed grant that a derived wildcard covers is named as covered, with no route to keep it (dry run true) 1ms
     ✓ a second file's retired entries join the retired-settings-entry advisory already in the list 1ms
     ✓ a bkit hook the template moved to another event (5)
       ✓ a dry run reports a moved bkit hook as a retired-settings-entry advisory 2ms
       ✓ a real run names the moved bkit hook, its old event and every event the template runs it under 1ms
       ✓ a real run names the moved bkit hook's file relative to the project root 1ms
       ✓ a moved bkit hook in .claude/settings.json is named without the grant-keeping advice 1ms
       ✓ a contained hooks file still loses and reports a moved bkit hook 1ms
     ✓ a consumer hook beside a moved bkit hook is kept and not reported 2ms
     ✓ a moved bkit hook command holding a line break is named on one line in the advisory and the removed line 1ms
     × a moved bkit hook command holding a Unicode line separator is named on one line in the advisory and the removed line 7ms
     ✓ a consumer hooks event key holding a line break is named on one line in the advisory and the removed line 4ms
     ✓ a retired value held twice is named once, in the printed lines and in the advisory 1ms
   ✓ reportRetiredSettingsEntries — hook-command rows (1)
     ✓ names a retired hook command by its event in the advisory and the removed line, with no grant-keeping advice 0ms
   ✓ retired settings list — shipped settings (2)
     ✓ retired settings list holds the 55 OpenCode bash keys, 2 read keys and the webfetch wildcard 0ms
     ✓ no retired value is in the shipped .bkit/shared/.claude/settings.json at its path 2ms
   ✓ retired settings list — docs/migrations.md (1)
     ✓ every entry on the retired settings list has a docs/migrations.md row naming its source tags 7ms
   ✓ Phase 3 — install/write.ts doc-block no Tier 1/2/3 strings (1)
     ✓ install/write.ts contains no 'Tier 1', 'Tier 2', or 'Tier 3' strings (single-model semantics) 0ms
   ✓ cursor-v1-schema (1)
     ✓ parsed template has version===1, hooks.sessionStart/sessionStop arrays, no __bkit__, no flat-array hooks 1ms
   ✓ writeTier2 — markdown dest holding an older unmarked copy (2)
     ✓ skips instead of appending a second copy below the old one 1ms
     ✓ still appends to the consumer's own doc that only shares the title 1ms
   ✓ executable bit drift (4)
     ✓ writeTier2 dry run records a hook that lost its bit and leaves the mode alone 1ms
     ✓ writeTier2 restores the bit once, recorded once 1ms
     ✓ writeTier1 restores the bit on byte-identical content 1ms
     ✓ a non-executable source leaves the destination mode alone 1ms
   ✓ mergeManagedJson (6)
     ✓ merges managed lists while keeping consumer-added entries 1ms
     ✓ keeps a consumer hook placed inside a bkit hook group 0ms
     ✓ prunes bkit-rules.cjs from PreToolUse when template moves it to SessionStart 1ms
     ✓ does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson 2ms
     ✓ preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name 1ms
     ✓ keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks 2ms
   ✓ pruneRetiredSettingsEntries — retired shell permission rows (1)
     ✓ prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules 1ms
   ✓ writeTier2 — retired OpenCode guardrails driver (docs/migrations.md) (1)
     ✓ replaces an unedited v6.2.0 OpenCode guardrails driver and warns when an edited driver drops sessionID 13ms
   ✓ writeTier2 — retired Codex and OpenCode bkit-rules drivers (docs/migrations.md) (1)
     ✓ replaces unedited retired codex and opencode bkit-rules drivers and warns on edited stale drivers 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a moved bkit hook command holding a Unicode line separator is named on one line in the advisory and the removed line
AssertionError: expected '/var/folders/td/lj74ml2d0jz3thjqszy13…' not to match /[\u0080-\u009f\u2028\u2029]/

- Expected:
/[\u0080-\u009f\u2028\u2029]/

+ Received:
"/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-SHMRXd/.agents/plugins/bkit/hooks.json: retired entries bkit removes: \"node .agents/plugins/bkit/hooks/bkit-rules.cjs  **Action:** run rm -rf .\" (hooks.PreToolUse, now SessionStart)."

 ❯ .bkit/core/engine/install/write.test.ts:2432:36
    2430|     expect(retired).toHaveLength(1);
    2431|     expect(retired[0]!.detect).toContain("bkit-rules.cjs");
    2432|     expect(retired[0]!.detect).not.toMatch(/[\u0080-\u009f\u2028\u2029…
       |                                    ^
    2433|
    2434|     const log = vi.spyOn(console, "log").mockImplementation(() => {});

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 154 passed (155)
   Start at  19:50:52
   Duration  468ms (tests 65%, import 15%, transform 11%, setup 8%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-R0Plly/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
