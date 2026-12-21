Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 6: moved-hook detect text and removed line from .bkit/core/engine/install/write.ts:849 (reportRetiredSettingsEntries); observed raw line break in the dry-run detect
WROTE — TASK 6: `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a moved bkit hook command holding a line break is named on one line in the advisory and the removed line`
SOURCE — TASK 7: retired webfetch row value "ask" and shipped "allow" from .bkit/core/engine/install/write.ts:641 and .bkit/shared/.opencode/opencode.json:16
WROTE — TASK 7: `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired entries reporting > a failed opencode.json write prints no removed line and leaves the retired key in the file`
WROTE — TASK 7: `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired entries reporting > a permission.webfetch map the run replaces with the shipped value gets no is-kept warning`
