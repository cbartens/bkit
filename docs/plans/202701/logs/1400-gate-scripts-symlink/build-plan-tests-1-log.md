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
SOURCE — TASK 1: approved start check, split by Prettier, from .bkit/templates/scripts/ci/bkit-unit-budget.mjs:23 and scripts/harvest/bkit-harvest.mjs:4250
PROOF — TASK 1: helper `scriptsWithStartCheck` now searches `/^\s*if \((?:.*|[^{]*)process\.argv\[1\]/m` (the old pattern or the same reaching over later lines); no assertion, exclusion list or other test changed
PROOF — TASK 1: template scripts, before (e07ee275d, old pattern) 8, after (working tree, new pattern) 8, same names, none missing or extra: ci/bkit-check-accepted-divergences.mjs, ci/bkit-check-capstone.mjs, ci/bkit-check-dependency-audit.mjs, ci/bkit-gate-changed.mjs, ci/bkit-test-awake.mjs, ci/bkit-unit-budget.mjs, ci/lanes/bkit-resolve-push-base.mjs, cleanup/bkit-tmp-prune.mjs (all under .bkit/templates/scripts/)
PROOF — TASK 1: own scripts, before (e07ee275d, old pattern) 9, after (working tree, new pattern) 9, same names, none missing or extra: ci/bkit-check-capstone.mjs, ci/bkit-check-dependency-audit.mjs, ci/bkit-test-awake.mjs, ci/bkit-test-file.mjs, ci/bkit-test-powers.mjs, ci/lanes/bkit-resolve-push-base.mjs, cleanup/bkit-tmp-prune.mjs, gate/bkit-gate-changed.mjs, harvest/bkit-harvest.mjs (all under scripts/)
PROOF — TASK 1: on the working tree the old pattern finds only 1 template and 1 own script (ci/lanes/bkit-resolve-push-base.mjs in each)
PROOF — TASK 1: scratch copy, old check `path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)` put in .bkit/templates/scripts/ci/bkit-unit-budget.mjs and scripts/harvest/bkit-harvest.mjs; each of the three forms below gave 3 failed, 30 passed
PROOF — TASK 1: form 1, one line: the template test names bkit-unit-budget.mjs and the own test names bkit-harvest.mjs, each `(full path)` and `(relative path)`: exit 0, output ""
PROOF — TASK 1: form 2, split with `process.argv[1] &&` on the line after `if (`: the same two tests fail with the same names and starts
PROOF — TASK 1: form 3, split with two other conditions first, so `process.argv[1]` is on the third line after `if (`: the same two tests fail with the same names and starts
PROOF — TASK 1: in each form the third test (`a start check that cannot resolve its path does not pass`) also failed and named both scripts
PROOF — TASK 1: approved check put back in the scratch copy: 33 passed, 0 failed; in this checkout: 33 passed, 0 failed, and `pnpm bkit:lint:file` exit 0
WROTE — TASK 1: `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every template script with a start check runs through a symlinked folder`
WROTE — TASK 1: `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every bkit-own script with a start check runs through a symlinked folder`
