Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202612/1399-cloud-code-push-plan.md

**Q1 — Plan review:** May the build start with this plan and make the protected edits listed below? Protected edits change how bkit's checks run, so only you can approve them. The plan removes the causes that make 20 tests fail on Claude on the web, and two test causes that depend on the speed of a Codex machine. No test is skipped and no assertion is loosened. One change reaches every project: the wrapper that runs the checks will list the running processes about once a second during a chain of commands. Two points to check first: a worker process that starts just before Ctrl-C can still be missed in rare cases, and only the last push of this run proves that the new test start works inside a whole push. The list holds two additions made after the first version of the plan: `bkit:test:awake` in `package.json` also runs the new script's test, and `SHIPPED_AWAKE_HASHES` also gets the hash of the 6.2.0 wrapper. Accepting also allows three files that the build's instructions did not name: `.bkit/core/engine/audits/repo/package-json.test.ts`, the new `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs` and one row in `docs/migrations.md`.
Sensitive-file changes: The owner accepted these edits on 29 December 2026: ["Q19 A, Q20 A"](https://github.com/cbartens/bkit/issues/1399#issuecomment-8201310371).

- `.bkit/templates/scripts/ci/bkit-test-awake.mjs` (TASK 2, shipped): `runAwake` records a `--shell` chain's process tree from the start of the command, with the tracking `holdLimit` already does. `cancelShell` adds the recorded processes that still run, matched by pid and start time, to the ones its own lists find. When its own list cannot be had, it behaves as today. No `setpriv` start goes into this file.
- `scripts/ci/bkit-test-awake.mjs` (TASK 2): the same bytes as the template.
- `.bkit/core/engine/install/modules/core.ts` (TASK 2, shipped): two entries added to `SHIPPED_AWAKE_HASHES`: `"4e3f08ea380afcd93d46f194aa637b015cd47254cfc302b30fd18118bf88a202"`, the wrapper of release 6.2.0, and `"4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8"`, the hash of the template text that TASK 2 replaces.
- `dist/install/modules/core.js` (TASK 2): rebuilt by `pnpm build` from that change, with both hashes.
- `scripts/ci/bkit-test-powers.mjs` (TASK 5 = issue TASK 8, new): on Linux, as `root`, with `setpriv` on `PATH`, it starts a command as `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search <command>`. Everywhere else it starts the command unchanged.
- `package.json` (TASK 5 = issue TASK 8), five script keys. Each holds `vitest run` once, and only the part shown changes:
  - `test`: `node scripts/ci/bkit-test-awake.mjs vitest run` becomes `node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-powers.mjs vitest run`
  - `test:integration`: `node scripts/ci/bkit-test-awake.mjs vitest run integration.test` becomes `node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-powers.mjs vitest run integration.test`
  - `test:coverage:unit`: the start `node scripts/ci/bkit-test-awake.mjs vitest run -c vitest.unit.config.ts` becomes `node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-powers.mjs vitest run -c vitest.unit.config.ts`
  - `bkit:gate:min`: inside the `--shell` string, `&& vitest run .bkit/core/engine/audits/repo/ledger-integrity.test.ts` becomes `&& node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/audits/repo/ledger-integrity.test.ts`
  - `bkit:generate`: `${BKIT_LOCK_WAIT_S:+env LOCAL_STACK_LOCK_WAIT_S=${LOCAL_STACK_LOCK_WAIT_S:-$BKIT_LOCK_WAIT_S}} vitest run .bkit/core/engine/render -u` becomes `${BKIT_LOCK_WAIT_S:+env LOCAL_STACK_LOCK_WAIT_S=${LOCAL_STACK_LOCK_WAIT_S:-$BKIT_LOCK_WAIT_S}} node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/render -u`
- `package.json` (TASK 5 = issue TASK 8), the script key `bkit:test:awake`: `node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/ci/bkit-test-awake.test.mjs` becomes `node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-powers.test.mjs`
- `scripts/ci/bkit-test-file.mjs` (TASK 5 = issue TASK 8), function `runCli`: old `spawnSync(spec.cmd, spec.args, …)`. New: for the `vitest` kind, `spawnSync` gets the command and arguments from `startCommand(spec.cmd, spec.args)`. The `.bats` and `.mjs` kinds are unchanged. `runnerCommand` is unchanged.
- `scripts/gate/bkit-gate-changed.mjs` (TASK 5 = issue TASK 8), function `run`: old `spawnSync(cmd, args, …)`. New: when `cmd` is `bin("vitest")` (stages `unit`, `related` and the Vitest batch of `named`), `spawnSync` gets `startCommand(cmd, args)`. The printed stage line keeps the original command.
- `.bkit/version` and installed copies: no change expected, because no mirrored source changes. If `bkit:generate`, which the code step runs, rewrites one from the changes above, that rewrite only.
- Test files that decide whether a check passes. They are listed because `.agents/rules.md` § Sensitive files says to treat a file as sensitive when unsure:
  - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` (TASK 1): one guard test reads the controlled clock.
  - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`: one new test (TASK 2), and two `process.kill(pid, 0)` assertions become `isRunning` assertions, which count a finished process as stopped (TASK 4 = issue TASK 7).
  - `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` (TASK 3 = issue TASK 6): the helper `pathWithoutDirenv`.
  - `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` (TASK 4 = issue TASK 7): the helper `pidAlive` counts state `Z` as stopped.
  - `.bkit/core/engine/install/modules/core.integration.test.ts` and `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs` (TASK 2): one new test and its fixture.
  - `scripts/ci/bkit-test-powers.test.mjs` (TASK 5, new).
  - `scripts/gate/bkit-gate-changed.test.mjs` (TASK 5): the fixture's file list gains the new script.
  - `.bkit/core/engine/audits/repo/package-json.test.ts` (TASK 5): the `bkit:generate` fixture gains `node` and the two scripts. No assertion changes.

A) Accept — the plan and every protected edit listed above are approved, and the build starts with the first tests
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-29):

> Q19 A, Q20 A

The owner wrote these words in the manager's chat at 22:35 UTC. Q20 is this plan review, and Q19 belongs to another build: https://github.com/cbartens/bkit/issues/1399#issuecomment-8201310371
