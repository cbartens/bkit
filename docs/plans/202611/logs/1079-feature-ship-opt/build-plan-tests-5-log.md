Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

WROTE — TASK 17: `.bkit/core/engine/install/project-docs.test.ts` `keeps old-map intro prose that the canonical map lacks`
WROTE — TASK 17: `.bkit/core/engine/install/project-docs.test.ts` `does not delete the old map while its intro prose is missing from the canonical map`
WROTE — TASK 18: `.bkit/core/engine/install/project-docs.test.ts` `rerun after interrupted migration with #components anchor and intro prose converges`
WROTE — TASK 19: `.bkit/core/engine/install/project-docs.test.ts` `keeps blob links pinned to non-semver tags`
WROTE — TASK 20: `.bkit/core/engine/install/project-docs.test.ts` `leaves a docs/components.md that is not a responsibility map in place`
WROTE — TASK 20: `.bkit/core/engine/install/project-docs.test.ts` `names a docs/components.md that was left alone in the install note`
PASSES — TASK 20: `.bkit/core/engine/install/project-docs.test.ts` `migrates a docs/components.md that carries the legacy title and purpose line`: pins the accepted side of the rule; today's syncAreaMap migrates every docs/components.md, so it passes now and must keep passing after the title-and-purpose-line check lands
PASSES — TASK 20: `.bkit/core/engine/install/project-docs.test.ts` `migrates an old-only map preserving authored text and meaningful anchors`: fixture now carries the purpose line; current code migrates any old map, so no observable difference until the rule exists
PASSES — TASK 20: `.bkit/core/engine/install/project-docs.test.ts` `updates in-tree map links and registers one canonical index row`: fixture now carries the purpose line; same reason
PASSES — TASK 20: `.bkit/core/engine/install/project-docs.test.ts` `retains recoverable originals after a partial write failure`: fixture now carries the purpose line; same reason
WROTE — TASK 21: `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker guide treats tracker content as untrusted data`
SOURCE — TASK 17: old-map intro prose and preamble merge from .bkit/core/engine/install/project-docs.ts:847
SOURCE — TASK 18: `<a id="components"></a>` anchor line from .bkit/core/engine/install/project-docs.ts:832
SOURCE — TASK 19: tag pinning check from .bkit/core/engine/install/project-docs.ts:914
SOURCE — TASK 20: report/log output from .bkit/core/engine/install/project-docs.ts:1401
SOURCE — TASK 21: guide fence from .bkit/core/.bkit/trackers.md:38
