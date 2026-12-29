Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `bkit tests run` on an older Node records pnpm's refusal as a failing gate, so a run would try to fix code when only the Node version is wrong
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:3181` · **Goal:** in · **Confidence:** proven · **Evidence:** round 1 saw `bkit tests run --gate=bkit:gate:format` on Node v24.16.0 print `verdict: FAIL`, `exitCode: 1`, `failures: null`. Round 2 has not changed `tests.ts`: line 3181 still treats only exits 126 and 127 (`COULD_NOT_RUN_EXIT_CODES`, `.bkit/core/engine/shared/package-manager.ts:51`) as a gate that could not run, and pnpm's refusal still exits 1 (seen again in round 2 with a package script on Node v22.24.0). `docs/deferrals.jsonl` holds it as `OPEN`. LOW because `worktrees setup` runs `pnpm install` first and stops a workflow there; what is left is a gate run by hand or a Node that changes during a run. · **Prior:** C1-2
  - **DONE WHEN:** a gate whose log opens with pnpm's `ERR_PNPM_UNSUPPORTED_ENGINE` and that wrote no JUnit report returns exit 4 with a null verdict and a line naming the required Node version, and a gate that ran and failed still returns FAIL.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a gate that pnpm refuses for the Node version could not run: exit 4, verdict null, never FAIL` fails on exit 1 and verdict FAIL for `FAKE_EXIT=1` with `FAKE_OUTPUT` holding the refusal

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `pnpm exec vitest run <file>` still starts on Node 24.16.0, so a test run typed by hand can hit the same random SIGSEGV with no warning
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `pnpm-workspace.yaml:1` · **Goal:** out · **Confidence:** proven · **Evidence:** round 1 saw `pnpm exec vitest --version` start on Node v24.16.0. Round 2 ran it on Node v22.24.0, also below the floor: it printed `vitest/5.1.2 linux-x64 node-v22.24.0` and exited 0, while `pnpm bkit` exited 1 with `ERR_PNPM_UNSUPPORTED_ENGINE`. No `vitest.config.ts`, `vitest.setup.ts` or other root `vitest.*.ts` file reads `process.version` or `engines`. `docs/deferrals.jsonl` holds it as `OPEN`. LOW and out of goal because the plan promises the refusal for package scripts only and rules out a guard of its own (Reuse Inventory), and the commit hook, the push hook and `bkit:test:file` all refuse. · **Prior:** C1-3
  - **DONE WHEN:** a Vitest run started without a package script on a Node below `engines.node` stops before any test and names the required version.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/package-json.test.ts` `a Vitest run on a Node below engines.node is refused before any test` fails on no Vitest setup or config file comparing `process.version` with `engines.node`

<!-- bkit:task 2 end -->
