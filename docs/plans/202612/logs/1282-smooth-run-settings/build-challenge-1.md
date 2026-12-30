Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A repo that never installed the Codex module runs a bare `bkit uninstall`, and bkit deletes or edits the consumer's own `.codex/config.toml`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/install/uninstall.ts:468` · **Goal:** in · **Confidence:** likely · **Evidence:** `resolveModules` in `.bkit/core/engine/cli.ts:212-218` gives a bare uninstall every module, installed or not, and the new branch strips by value with no check that bkit wrote the file. Probe of the built code: `stripCodexConfigToml('approval_policy = "on-request"\n')` returns `null`, which line 473 turns into `delete`. Before this diff uninstall never touched the file. The open deferral `1282-codex-config-merge-low-review-findings` (3) covers a line equal to bkit's value after a Codex install, not a repo without the module. The full CLI run was not made: the guard refuses a shell write to that path
  - **DONE WHEN:** when `detectInstalledHostModules(cwd)` has no `codex`, the decision for `.codex/config.toml` is `preserve` and its bytes stay the same, while an installed Codex module is still stripped as today
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/uninstall.test.ts` `a bare uninstall preserves a Codex config when the Codex module was never installed` fails on `buildDecisionTable` returning `delete` for a file holding only `approval_policy = "on-request"` in a project with no `.codex/agents`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A project `.codex/config.toml` that still sets `sandbox_mode` gets the `bkit` profile written beside it, Codex silently ignores the profile, and `bkit check` reports nothing
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/host-permissions.ts:301` · **Goal:** in · **Confidence:** likely · **Evidence:** a probe of `mergeCodexConfigToml` on `sandbox_mode = "workspace-write"` keeps that line and adds `default_permissions = "bkit"` below it. `.bkit/core/.bkit/providers.md:86` says `sandbox_mode` silently overrides `default_permissions` in any loaded Codex config file, yet `alignmentFindings` reads only the user-level file (`USER_FILES`, line 32), and no other engine code reads the project key. `git worktree add` then stays blocked, which is the failure this change is meant to remove
  - **DONE WHEN:** `bkit check` raises one advisory that names the project `.codex/config.toml` when it sets `sandbox_mode`, in either quote style, and says to remove it with `[sandbox_workspace_write]`; the merge still leaves the consumer's key as written
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `flags a legacy sandbox_mode in the project Codex config` fails on no finding being raised for a project file that holds both `sandbox_mode` and `default_permissions = "bkit"`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A consumer makes every `codex_app` tool prompt with a server-wide `default_tools_approval_mode = "prompt"`, and `bkit upgrade` approves four of those tools without a word
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/codex-config.ts:55` · **Goal:** in · **Confidence:** likely · **Evidence:** a probe of the merge on `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app]` with `default_tools_approval_mode = "prompt"` appends the `tools` table with `approval_mode = "approve"` for all four tools. `applyEntry` compares only the exact per-tool path (line 200), so the stricter server-wide value is never seen. The plan's second success criterion says stricter consumer values survive. That Codex lets the per-tool value win over the server-wide one was not run here, because no Codex binary was used
  - **DONE WHEN:** when the consumer's `codex_app` table sets `default_tools_approval_mode` to one of the stricter values in `MANAGED` (`"prompt"`, `"writes"`, `"auto"`), the merge adds no per-tool approval, and `bkit check` reports no drift for it
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `adds no codex_app tool approval under a stricter server-wide approval mode` fails on the merged text holding `create_thread.approval_mode = "approve"`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `bkit uninstall --codex` removes `[permissions.bkit]` but keeps a line that still selects it, so the project config names a profile that no longer exists
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/codex-config.ts:131` · **Goal:** in · **Confidence:** proven · **Evidence:** two probes of the built code. `default_permissions = 'bkit'` (single quotes) counts as bkit's value in the merge but not in the strip, so strip after merge returns only `default_permissions = 'bkit'`. A consumer profile `[permissions.mine]` with `extends = "bkit"` is kept while the profile it extends is removed. `.bkit/core/engine/checks/after/host-permissions.ts:324` says a project without the named profile cannot load it; the real Codex error was not run
  - **DONE WHEN:** after a strip, no remaining `default_permissions` or `extends` value names `bkit` unless `[permissions.bkit]` is still defined: a single-quoted `'bkit'` selector is removed as bkit's own, and the `bkit` profile tables stay while a consumer profile extends them
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `strips a single-quoted bkit selector together with the profile it names` fails on the strip returning `default_permissions = 'bkit'` instead of `null`
    - `.bkit/core/engine/install/codex-config.test.ts` `keeps the bkit profile while a consumer profile extends it` fails on the stripped text holding `extends = "bkit"` and no `[permissions.bkit]` table

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** A consumer writes the profile's `filesystem` as an inline table, so bkit's grants are never added, and install, upgrade and check all stay silent
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/codex-config.ts:216` · **Goal:** in · **Confidence:** proven · **Evidence:** a probe of the merge on `[permissions.bkit]` with `filesystem = { "~/.npm" = "write" }` writes the selector and `network.enabled`, but none of the four filesystem entries, because the `taken` guard skips them without a message. The selected profile then lacks the `.git` write grant. The second success criterion says `bkit check` reports a missing managed entry. Leaving the inline table alone is planned (Task 7); the missing message is not
  - **DONE WHEN:** `writeCodexConfigToml` prints one warning, in the style of its unclosed-bracket warning, that names each managed entry an inline table keeps it from adding, and still leaves that table unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `warns when an inline table keeps a managed entry out` fails on `console.warn` never being called for an inline `filesystem` table

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** `bkit uninstall` crashes with `ENOTDIR` before it removes anything when `.codex` is a regular file
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/codex-config.ts:286` · **Goal:** in · **Confidence:** likely · **Evidence:** on Node v24.22.2, `fs.lstatSync` on a path under a regular file throws `ENOTDIR` even with `throwIfNoEntry: false`, while `fs.existsSync` returns `false`. `isLinkedCodexConfig` runs before the `existsSync` check at `uninstall.ts:436`, so a bare uninstall that used to report `skip-absent` now throws while it builds the table. The open failure `uninstall-linked-codex-folder-enotdir-crash` is another path: the empty-folder pruning of a linked folder
  - **DONE WHEN:** `isLinkedCodexConfig` returns `false` when `.codex` is a regular file, and the decision table lists `.codex/config.toml` as `skip-absent`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/uninstall.test.ts` `lists the Codex config as absent when .codex is a regular file` fails on `buildDecisionTable` throwing `ENOTDIR`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** A user whose Antigravity `Deny` list holds the broader `command(git push)` and `command(git stash)` is told on every `bkit check` that five grants are missing
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/host-permissions.ts:362` · **Goal:** in · **Confidence:** likely · **Evidence:** `granted.has(grant)` compares whole strings, while the advisory's own action says matching is by literal command prefix, so a shorter prefix already denies the listed commands. The stricter setup can never clear the advisory without redundant rows
  - **DONE WHEN:** a listed grant counts as present when any `command(<prefix>)` row in the `deny` list is a prefix of its command at a word boundary, and an unrelated or longer row still leaves it missing
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `counts a broader Antigravity Deny prefix as covering the listed grants` fails on the advisory listing `command(git push --force)` beside a granted `command(git push)`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** A consumer file that opens with a `#:schema` line and then a table gets bkit's root keys above that line, so the editor stops reading the schema
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/codex-config.ts:150` · **Goal:** in · **Confidence:** possible · **Evidence:** a probe of the merge on `#:schema https://developers.openai.com/codex/config-schema.json`, a blank line and `[mcp_servers.x]` returns text that starts with `default_permissions = "bkit"` and has the directive on line 4. With no root key in the file, `insertInSection` always inserts at line 0. That the editor extension needs the directive above the first key was not checked here
  - **DONE WHEN:** with no root key in the file, the root keys land after the leading comment block when a blank line ends it, and still above the first `[table]` header; a comment that touches the first header stays with that header
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `keeps a leading schema comment on the first line` fails on the merged text starting with `default_permissions`

<!-- bkit:task 8 end -->
