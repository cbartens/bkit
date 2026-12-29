Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A new Cursor Cloud Build may stop at `pnpm install`, because Cursor's own Node 22.24.0 can come first on the search path and pnpm now refuses it
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.cursor/environment.json:5` · **Goal:** in · **Confidence:** possible · **Evidence:** `.bkit/core/.bkit/cloud.md:292-295` says that Cursor sets `PATH` itself and that commands its daemon starts directly run on Cursor's Node; https://github.com/cbartens/bkit/issues/1365 records that Node as v22.24.0. `pnpm bkit:gate:format` on Node v22.24.0 in this checkout exits 1 with `ERR_PNPM_UNSUPPORTED_ENGINE`; before `pnpm-workspace.yaml:1` it only warned. Not known: which Node the Build's `install` command gets. #1365 ran that command by hand in an agent shell, where the pinned Node comes first. Cursor reads the file from `main`, so a failure would show only after the next release.
  - **DONE WHEN:** the `install` command in `.bkit/templates/.cursor/environment.json` and its identical copy `.cursor/environment.json` runs pnpm on the image's pinned Node whatever `PATH` Cursor sets (for example by putting `/usr/local/bin` first). Both are environment files, so the owner approves the exact change first. A Cursor Build of a commit that holds `engineStrict: true` and passes its `install` command closes this finding with no change.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `the Cursor install command runs pnpm on the pinned Node when another Node comes first on PATH` fails on the command setting no `PATH`, so a stub Node placed first is the one pnpm starts on

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `bkit tests run` on an older Node records pnpm's refusal as a failing gate, so a run would try to fix code when only the Node version is wrong
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:3181` · **Goal:** in · **Confidence:** proven · **Evidence:** on Node v24.16.0, `bkit tests run --gate=bkit:gate:format` printed `verdict: FAIL`, `exitCode: 1`, `failures: null`, and its log holds only `ERR_PNPM_UNSUPPORTED_ENGINE`. The command's contract gives exit 4 and a null verdict to a gate that could not run, but line 3181 knows only exits 126 and 127. `bkit-build.md` Step 12 sends exit 1 to Failure Diagnose. LOW because `worktrees setup` runs `pnpm install` first and stops a workflow there; what is left is a gate run by hand or a Node that changes during a run.
  - **DONE WHEN:** a gate whose log opens with pnpm's `ERR_PNPM_UNSUPPORTED_ENGINE` and that wrote no JUnit report returns exit 4 with a null verdict and a line naming the required Node version, and a gate that ran and failed still returns FAIL.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a gate that pnpm refuses for the Node version could not run: exit 4, verdict null, never FAIL` fails on exit 1 and verdict FAIL for `FAKE_EXIT=1` with `FAKE_OUTPUT` holding the refusal

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `pnpm exec vitest run <file>` still starts on Node 24.16.0, so a test run typed by hand can hit the same random SIGSEGV with no warning
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `pnpm-workspace.yaml:1` · **Goal:** out · **Confidence:** proven · **Evidence:** on Node v24.16.0 in this checkout, `pnpm exec vitest --version` printed `vitest/5.1.2 linux-x64 node-v24.16.0` and exited 0, while `pnpm bkit` exited 1. pnpm applies `engineStrict` to package scripts and installs, not to `pnpm exec`. The crash reproduction in the `docs/failures.jsonl` row uses this same `pnpm exec vitest run` form. LOW and out of goal because the plan promises the refusal for package scripts only and rules out a guard of its own (Reuse Inventory), and the commit hook, the push hook and `bkit:test:file` all refuse.
  - **DONE WHEN:** a Vitest run started without a package script on a Node below `engines.node` stops before any test and names the required version.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/package-json.test.ts` `a Vitest run on a Node below engines.node is refused before any test` fails on no Vitest setup or config file comparing `process.version` with `engines.node`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Renovate will offer every new Node 24 release for `.nvmrc`, and each of those pull requests fails the new floor test
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.nvmrc:1` · **Goal:** in · **Confidence:** likely · **Evidence:** Renovate's `nvm` manager reads `.nvmrc` (https://docs.renovatebot.com/modules/manager/nvm/) and has changed it here before (`cdf0119e9`, 20 to 24). The old value `24` left only major updates to offer; the full version `24.22.0` also gets minor and patch updates. `.github/renovate.json5` has no rule for that manager. `.bkit/core/engine/audits/repo/package-json.test.ts:171` expects exactly `24.22.0`, and the plan wants CI on exactly the floor. LOW because updates wait for a tick on the Dependency Dashboard and the result is a red pull request, not a wrong floor.
  - **DONE WHEN:** Renovate offers no update for `.nvmrc`, so the file moves only when the floor in `package.json` moves, and `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` lists the added rule as specific to this repo.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/package-json.test.ts` `Renovate leaves the .nvmrc floor alone` fails on `.github/renovate.json5` having no rule that turns the `nvm` manager off

<!-- bkit:task 4 end -->
