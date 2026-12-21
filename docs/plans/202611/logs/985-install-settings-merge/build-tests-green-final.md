Enforced: true
Verdict: null
Gaps: 10
Unproven: 7

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/985-install-settings-merge-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/install/write.test.ts` "retired settings entries — find and prune > prunes a retired map key whose value matches and keeps the person's keys" | red | passed |
| 1 | `.bkit/core/engine/install/write.test.ts` "retired settings entries — find and prune > keeps a retired member or key the rendered template still ships" | red | passed |
| 1 | `.bkit/core/engine/install/write.test.ts` "retired settings entries — find and prune > finds a retired curl key and gives no finding for sudo, which the rendered OpenCode template ships as deny" | red | passed |
| 1 | `.bkit/core/engine/install/write.test.ts` "retired settings entries — find and prune > reports a retired map key held with another value as edited and keeps it" | red | passed |
| 1 | `.bkit/core/engine/install/write.test.ts` "retired settings list — shipped settings > retired settings list holds the 55 OpenCode bash keys, 2 read keys and the webfetch wildcard" | red | passed |
| 2 | `.bkit/core/engine/install/write.test.ts` "writeTier2JsonContained — retired settings entries > a second file's retired entries join the retired-settings-entry advisory already in the list" | red | passed |
| 2 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "reconcileOpencodeJson — retired entries reporting > a dry run with an advisory list reports a retired key as a retired-settings-entry advisory" | red | passed |
| 2 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "reconcileOpencodeJson — retired entries reporting > a real run names each key it removed" | red | passed |
| 2 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "reconcileOpencodeJson — retired entries reporting > a run without an advisory list warns once that a retired key with another value is kept" | red | passed |
| 2 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "#985 — upgrade takes back a retired settings grant > upgrade dry run with two OpenCode providers names each retired key once" | red | passed |
| 3 | `.bkit/core/engine/install/write.test.ts` "writeTier2JsonContained — retired settings entries > a dry run reports a moved bkit hook as a retired-settings-entry advisory" | missing | not passed |
| 3 | `.bkit/core/engine/install/write.test.ts` "writeTier2JsonContained — retired settings entries > a real run names the moved bkit hook, its old event and every event the template runs it under" | missing | not passed |
| 3 | `.bkit/core/engine/install/write.test.ts` "writeTier2JsonContained — retired settings entries > a moved bkit hook in .claude/settings.json is named without the grant-keeping advice" | missing | not passed |
| 3 | `.bkit/core/engine/install/write.test.ts` "writeTier2JsonContained — retired settings entries > a contained hooks file still loses and reports a moved bkit hook" | missing | not passed |
| 3 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "#985 — upgrade takes back a retired settings grant > check over five installed hosts names each file holding a retired entry and exits 1" | missing | not passed |
| 3 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "#985 — upgrade takes back a retired settings grant > upgrade over five installed hosts removes and names each retired entry and a second check is clean" | missing | not passed |
| 4 | `.bkit/core/engine/install/write.test.ts` "retired settings entries — find and prune > prunes a retired hook command from its group and keeps the person's hook beside it" | red | passed |
| 4 | `.bkit/core/engine/install/write.test.ts` "retired settings entries — find and prune > drops a hook group the retired hook command emptied" | red | passed |
| 4 | `.bkit/core/engine/install/write.test.ts` "retired settings entries — find and prune > keeps a retired hook command the rendered template still runs under that event" | red | passed |
| 4 | `.bkit/core/engine/install/write.test.ts` "retired settings entries — find and prune > finds a retired hook command under its event and gives no finding for a command that only starts like it" | red | passed |
| 4 | `.bkit/core/engine/install/write.test.ts` "reportRetiredSettingsEntries — hook-command rows > names a retired hook command by its event in the advisory and the removed line, with no grant-keeping advice" | red | passed |
| 4 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "#985 — upgrade takes back a retired settings grant > upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook" | red | passed |
| 6 | `.bkit/core/engine/install/write.test.ts` "writeTier2JsonContained — retired settings entries > a moved bkit hook command holding a line break is named on one line in the advisory and the removed line" | red | passed |
| 7 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "reconcileOpencodeJson — retired entries reporting > a failed opencode.json write prints no removed line and leaves the retired key in the file" | red | passed |
| 7 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "reconcileOpencodeJson — retired entries reporting > a permission.webfetch map the run replaces with the shipped value gets no is-kept warning" | red | passed |
| 10 | `tests/shell/bkit-rotate-gh-token.bats` "runs no bkit-secrets.mjs from a folder outside the trusted checkouts" | no row | file missing |
| 11 | `.bkit/core/engine/install/write.test.ts` "writeTier2JsonContained — retired settings entries > a moved bkit hook command holding a Unicode line separator is named on one line in the advisory and the removed line" | red | passed |

## Gaps

- Task 3 `not-green` — the named test "writeTier2JsonContained — retired settings entries > a dry run reports a moved bkit hook as a retired-settings-entry advisory" did not run; the report holds "writeTier1 > writes file when dest missing", "writeTier1 > rewrites file when dest exists with different content (idempotent rewrite)", "writeTier1 > no-op when dest matches src (idempotent — no double-count)", "writeTier1 > substitutes tokens in dest content", "writeTier1 > dry-run does not write to disk but records write in WriteSet", … — Fixable: true — log: TASK 3: `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a dry run reports a moved bkit hook as a retired-settings-entry advisory` — not-green — Fixable: true
- Task 3 `not-green` — the named test "writeTier2JsonContained — retired settings entries > a real run names the moved bkit hook, its old event and every event the template runs it under" did not run; the report holds "writeTier1 > writes file when dest missing", "writeTier1 > rewrites file when dest exists with different content (idempotent rewrite)", "writeTier1 > no-op when dest matches src (idempotent — no double-count)", "writeTier1 > substitutes tokens in dest content", "writeTier1 > dry-run does not write to disk but records write in WriteSet", … — Fixable: true — log: TASK 3: `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a real run names the moved bkit hook, its old event and every event the template runs it under` — not-green — Fixable: true
- Task 3 `not-green` — the named test "writeTier2JsonContained — retired settings entries > a moved bkit hook in .claude/settings.json is named without the grant-keeping advice" did not run; the report holds "writeTier1 > writes file when dest missing", "writeTier1 > rewrites file when dest exists with different content (idempotent rewrite)", "writeTier1 > no-op when dest matches src (idempotent — no double-count)", "writeTier1 > substitutes tokens in dest content", "writeTier1 > dry-run does not write to disk but records write in WriteSet", … — Fixable: true — log: TASK 3: `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a moved bkit hook in .claude/settings.json is named without the grant-keeping advice` — not-green — Fixable: true
- Task 3 `not-green` — the named test "writeTier2JsonContained — retired settings entries > a contained hooks file still loses and reports a moved bkit hook" did not run; the report holds "writeTier1 > writes file when dest missing", "writeTier1 > rewrites file when dest exists with different content (idempotent rewrite)", "writeTier1 > no-op when dest matches src (idempotent — no double-count)", "writeTier1 > substitutes tokens in dest content", "writeTier1 > dry-run does not write to disk but records write in WriteSet", … — Fixable: true — log: TASK 3: `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a contained hooks file still loses and reports a moved bkit hook` — not-green — Fixable: true
- Task 3 `not-green` — the named test "#985 — upgrade takes back a retired settings grant > check over five installed hosts names each file holding a retired entry and exits 1" did not run; the report holds "upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)", "upgrade integration: consumer customizations > does not silently overwrite consumer drift in --non-interactive mode", "upgrade integration: consumer customizations > conflict list has relPath and both content versions for AI-actionable diff", "upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file", "issue #129 §5 — upgrade does not force-create opt-in module files > does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer", … — Fixable: true — log: TASK 3: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant > check over five installed hosts names each file holding a retired entry and exits 1` — not-green — Fixable: true
- Task 3 `not-green` — the named test "#985 — upgrade takes back a retired settings grant > upgrade over five installed hosts removes and names each retired entry and a second check is clean" did not run; the report holds "upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)", "upgrade integration: consumer customizations > does not silently overwrite consumer drift in --non-interactive mode", "upgrade integration: consumer customizations > conflict list has relPath and both content versions for AI-actionable diff", "upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file", "issue #129 §5 — upgrade does not force-create opt-in module files > does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer", … — Fixable: true — log: TASK 3: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant > upgrade over five installed hosts removes and names each retired entry and a second check is clean` — not-green — Fixable: true
- Task 10 `not-green` — `tests/shell/bkit-rotate-gh-token.bats` does not exist — Fixable: true — log: TASK 10: `tests/shell/bkit-rotate-gh-token.bats` `runs no bkit-secrets.mjs from a folder outside the trusted checkouts` — not-green — Fixable: true
- Task 1 `delete-still-referenced` — DELETE `RETIRED_OPENCODE_BASH_ENTRIES` in `.bkit/core/engine/install/write.ts` is still referenced: `docs/decisions.jsonl:1136`, `docs/plans/202612/1006-make-shell-hooks-plan.md:327`, `docs/plans/202612/1171-use-each-host-plan.md:255`, `docs/plans/202612/1171-use-each-host-plan.md:443`, `docs/plans/202612/1171-use-each-host-plan.md:504`, and 3 more — Fixable: null — log: TASK 1: delete-still-referenced — Fixable: null
- Task 1 `delete-still-referenced` — DELETE `RETIRED_OPENCODE_PERMISSION_ENTRIES` in `.bkit/core/engine/install/write.ts` is still referenced: `docs/decisions.jsonl:1136`, `docs/plans/202612/archive/20261219T134635Z-1143-guard-refuse-instead-plan.md:1324`, `docs/plans/202612/archive/20261219T134635Z-1143-guard-refuse-instead-plan.md:745` — Fixable: null — log: TASK 1: delete-still-referenced — Fixable: null
- Task 1 `delete-still-referenced` — DELETE `pruneRetiredPermissionMap` in `.bkit/core/engine/install/modules/opencode.ts` is still referenced: `docs/decisions.jsonl:1134` — Fixable: null — log: TASK 1: delete-still-referenced — Fixable: null

## Unproven

- Task 3 `.bkit/core/engine/install/write.test.ts` "writeTier2JsonContained — retired settings entries > a dry run reports a moved bkit hook as a retired-settings-entry advisory" — the tests step left it as `missing`, not red; the owner answers it at the end of the build
- Task 3 `.bkit/core/engine/install/write.test.ts` "writeTier2JsonContained — retired settings entries > a real run names the moved bkit hook, its old event and every event the template runs it under" — the tests step left it as `missing`, not red; the owner answers it at the end of the build
- Task 3 `.bkit/core/engine/install/write.test.ts` "writeTier2JsonContained — retired settings entries > a moved bkit hook in .claude/settings.json is named without the grant-keeping advice" — the tests step left it as `missing`, not red; the owner answers it at the end of the build
- Task 3 `.bkit/core/engine/install/write.test.ts` "writeTier2JsonContained — retired settings entries > a contained hooks file still loses and reports a moved bkit hook" — the tests step left it as `missing`, not red; the owner answers it at the end of the build
- Task 3 `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "#985 — upgrade takes back a retired settings grant > check over five installed hosts names each file holding a retired entry and exits 1" — the tests step left it as `missing`, not red; the owner answers it at the end of the build
- Task 3 `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "#985 — upgrade takes back a retired settings grant > upgrade over five installed hosts removes and names each retired entry and a second check is clean" — the tests step left it as `missing`, not red; the owner answers it at the end of the build
- Task 10 `tests/shell/bkit-rotate-gh-token.bats` "runs no bkit-secrets.mjs from a folder outside the trusted checkouts" — no tests step recorded a red for it (`bkit tests red --group=4`); the owner answers it at the end of the build

## Runner output — `.bkit/core/engine/install/write.test.ts`

```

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
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-E0dk6q/.agents/plugins/bkit/hooks.json: removed "node .agents/plugins/bkit/hooks/bkit-rules.cjs" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-fEmtf7/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.toString, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-fEmtf7/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.constructor, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-fEmtf7/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.__proto__, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-aqaXS5/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-dMD2Uz/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ✓ .bkit/core/engine/install/write.test.ts (155 tests) 276ms

 Test Files  1 passed (1)
      Tests  155 passed (155)
   Start at  21:14:33
   Duration  590ms (tests 65%, import 16%, transform 11%, setup 7%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-VCcizO/junit.xml
```

## Runner output — `.bkit/core/engine/commands/install/upgrade.integration.test.ts`

```
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1268ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 1611ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 1553ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 1552ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 1467ms
   ✓ #985 — upgrade takes back a retired settings grant (10)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 2926ms
     ✓ upgrade names each retired entry it removed 1480ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1358ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 2845ms
     ✓ upgrade over a contained settings file changes only the retired line 1601ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1176ms
     ✓ upgrade dry run with two OpenCode providers names each retired key once 1870ms
     ✓ five installed hosts (2)
       ✓ check over five installed hosts names each file holding a retired entry and exits 1 1707ms
       ✓ upgrade over five installed hosts removes and names each retired entry and a second check is clean 2798ms
     ✓ upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook 734ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 2098ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 4008ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 1697ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 1612ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 1712ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 1582ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 5811ms
     ✓ area migration runs with no tracker and with adoption declined 3357ms
     ✓ customised local guides forms and project rules survive upgrade 1762ms
     ✓ resolved migration repeats with identical repository bytes 2528ms

 Test Files  1 passed (1)
      Tests  100 passed (100)
   Start at  21:14:36
   Duration  202.28s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-TFSp1p/junit.xml
```
