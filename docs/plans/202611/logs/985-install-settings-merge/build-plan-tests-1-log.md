Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: finding/row shape `{file,path,key,value}` and prune(rel, doc, list, template) from the brief's TASK 1 UPDATE lines (write.ts:466, :807 today)
SOURCE — TASK 1: rendered OpenCode template ships `"sudo *": "deny"` and no `curl *` from `renderOpencodeJson` run against .bkit/shared/.opencode/opencode.json (opencode.ts:249)
SOURCE — TASK 3: moved-hook strip rule (event not in template, file in template under another event) from .bkit/core/engine/install/write.ts:309
SOURCE — TASK 4: `bkitHookFile` regex for `bkit-*.cjs` hook files from .bkit/core/engine/install/write.ts:238
WROTE — TASK 1: `.bkit/core/engine/install/write.test.ts` `prunes a retired map key whose value matches and keeps the person's keys`
WROTE — TASK 1: `.bkit/core/engine/install/write.test.ts` `keeps a retired member or key the rendered template still ships`
WROTE — TASK 1: `.bkit/core/engine/install/write.test.ts` `finds a retired curl key and gives no finding for sudo, which the rendered OpenCode template ships as deny`
WROTE — TASK 1: `.bkit/core/engine/install/write.test.ts` `reports a retired map key held with another value as edited and keeps it`
WROTE — TASK 1: `.bkit/core/engine/install/write.test.ts` `retired settings list holds the 55 OpenCode bash keys, 2 read keys and the webfetch wildcard`
WROTE — TASK 2: `.bkit/core/engine/install/write.test.ts` `a second file's retired entries join the retired-settings-entry advisory already in the list`
WROTE — TASK 2: `.bkit/core/engine/install/modules/opencode.integration.test.ts` `a dry run with an advisory list reports a retired key as a retired-settings-entry advisory`
WROTE — TASK 2: `.bkit/core/engine/install/modules/opencode.integration.test.ts` `a real run names each key it removed`
WROTE — TASK 2: `.bkit/core/engine/install/modules/opencode.integration.test.ts` `a run without an advisory list warns once that a retired key with another value is kept`
WROTE — TASK 2: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `upgrade dry run with two OpenCode providers names each retired key once`
WROTE — TASK 3: `.bkit/core/engine/install/write.test.ts` `a dry run reports a moved bkit hook as a retired-settings-entry advisory`
WROTE — TASK 3: `.bkit/core/engine/install/write.test.ts` `a real run names the moved bkit hook, its old event and every event the template runs it under`
WROTE — TASK 3: `.bkit/core/engine/install/write.test.ts` `a moved bkit hook in .claude/settings.json is named without the grant-keeping advice`
WROTE — TASK 3: `.bkit/core/engine/install/write.test.ts` `a contained hooks file still loses and reports a moved bkit hook`
WROTE — TASK 3: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `check over five installed hosts names each file holding a retired entry and exits 1`
WROTE — TASK 3: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `upgrade over five installed hosts removes and names each retired entry and a second check is clean`
WROTE — TASK 4: `.bkit/core/engine/install/write.test.ts` `prunes a retired hook command from its group and keeps the person's hook beside it`
WROTE — TASK 4: `.bkit/core/engine/install/write.test.ts` `drops a hook group the retired hook command emptied`
WROTE — TASK 4: `.bkit/core/engine/install/write.test.ts` `keeps a retired hook command the rendered template still runs under that event`
WROTE — TASK 4: `.bkit/core/engine/install/write.test.ts` `finds a retired hook command under its event and gives no finding for a command that only starts like it`
WROTE — TASK 4: `.bkit/core/engine/install/write.test.ts` `names a retired hook command by its event in the advisory and the removed line, with no grant-keeping advice`
WROTE — TASK 4: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook`
NOTE — red report 1-1 listed all 22 tests as missing because of the old suite path separator; each test already carries the describe and test name of the plan TEST FIRST lines (checked in order in its file), so no test was changed or renamed.
