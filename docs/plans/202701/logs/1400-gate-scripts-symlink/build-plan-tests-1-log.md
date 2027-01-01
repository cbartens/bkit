Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
SOURCE — TASK 1: start-check lines and the output each main part prints from .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs:194
SOURCE — TASK 1: tmp-prune usage message from .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs:103
WROTE — TASK 1: `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every template script with a start check runs through a symlinked folder`
WROTE — TASK 1: `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every bkit-own script with a start check runs through a symlinked folder`
WROTE — TASK 1: `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `a start check that cannot resolve its path does not pass`
SOURCE — TASK 2: JSON report shape (testResults[].name, .status, .assertionResults) from node_modules/vitest/dist/chunks/cli-api.9v9AxcPO.js:10334
SOURCE — TASK 2: related and named argument lists from scripts/gate/bkit-gate-changed.mjs:737
SOURCE — TASK 2: TEST_GLOBS from scripts/gate/bkit-gate-changed.mjs:38
WROTE — TASK 2: `scripts/gate/bkit-gate-changed.test.mjs` `a test reported by related is left out of named`
WROTE — TASK 2: `scripts/gate/bkit-gate-changed.test.mjs` `the gate leaves out only what a passing related run reported`
WROTE — TASK 2: `scripts/gate/bkit-gate-changed.test.mjs` `the template gate leaves out only what a passing related run reported`
SOURCE — TASK 3: ignores list from slop-scan.config.json:2
WROTE — TASK 3: `.bkit/core/engine/audits/templates/templates-content.test.ts` `slop settings ignore the spike folder`
SOURCE — TASK 4: older wrapper bytes (sha256 4bc1c11e) from .bkit/templates/scripts/ci/bkit-test-awake.mjs:1 at tag v6.4.0
SOURCE — TASK 4: write shape {path, action, unhashed} from .bkit/core/engine/install/modules/core.ts:1066
WROTE — TASK 4: `.bkit/core/engine/install/modules/core.integration.test.ts` `replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, once`
