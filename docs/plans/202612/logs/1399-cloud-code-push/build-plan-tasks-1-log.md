Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/flaky-tests.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/vitest/references/core-test-api.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/systematic-debugging/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
DONE — TASK 1: Take the machine's speed out of the guard test — the test failed with the real CPU clock forced past 200 ms (verdict analysis-deadline), then passed after the edit; whole file 75/75 (.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts)
DONE — TASK 2: Make the wrapper find every worker after Ctrl-C — template and scripts/ci copies identical; wrapper suite 41 passed, 1 skipped (macOS-only); Ctrl-C test passes with ps 350 ms slower; core.integration 185/185, test-file-script 17/17, check:dist exit 0; packed tarball run: upgrade replaced unedited 6.2.0 (4e3f08ea) and 6.4.0 (4bc1c11e) wrappers with the new one (bd998159), left an edited copy byte-identical, bkit check exit 0 in all three (.bkit/templates/scripts/ci/bkit-test-awake.mjs)
DONE — TASK 3: Let the hook tests without direnv keep the machine's own PATH folders — both tests failed before and pass with the rm stand-in first on PATH, also with a stand-in direnv folder on PATH; whole file 156/156; a guard held the first test command once (its -t filter names .bkit/.env) and the identical repeat ran (.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts)
DONE — TASK 4: Count a finished process as stopped before the machine clears it — both grandchild tests pass; ps reports state S for a sleeping process, which pidAlive counts as running; bkit:test:awake 41 passed, 1 skipped (macOS-only) (.bkit/core/engine/audits/templates/machine-lock.integration.test.ts)
DONE — TASK 5: Run bkit's own tests without root's file-permission powers — as root without the setpriv prefix, all 16 permission tests pass; bkit:test:awake 43 passed, 1 skipped, including both new tests; package-json and test-file-script 29/29; gate-changed 25/25 (25/25 before); the only .bkit/core file it touches is package-json.test.ts, which the task names (scripts/ci/bkit-test-powers.mjs)
DONE — AFTER-RUNS: the 20 tests that failed before now pass without the setpriv prefix, as uid 0 — 9 files under commands exit 0 in 47 s (1386 passed, 1 skipped by its own existing root skipIf; the ninth file here is junit.test.ts, as before-evidence does not name it); husky-pre-push exit 0 in 50 s (156 passed); machine-lock exit 0 in 165 s (118 passed); also repo audits exit 0 in 82 s, gate-changed exit 0 in 128 s, awake exit 0 in 20 s; raw outputs in tmp/after-1399/
BLOCKED — gate bkit:slop:delta: the required fixture tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs is a third copy of the wrapper's functions, so structure.duplicate-function-signatures reports 3 net findings (15 added lines) on the template, scripts/ci copy and fixture; without the fixture bkit ci slop passes with 0. Exact change needed, not made (protected gate config, not in the plan): add "tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs" to "ignores" in slop-scan.config.json; on a scratch copy of the three files that gives 0 findings, while a rule override for the fixture alone leaves 2
DONE — CHECKS: bkit:generate exit 0 (graphify missing, capability register skipped; no extra file rewritten); bkit tests changed --fallback=bkit:gate:static exit 1 in 359 s: unit 211 files, 11217 passed, 6 skipped; node test, lint, format, prose, types, instructions, mirror and tables stages passed; only slop failed; ledger-integrity 31/31 after the new rows
