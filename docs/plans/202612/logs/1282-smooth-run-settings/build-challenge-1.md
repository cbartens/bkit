Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A project that has its own Codex agents in `.codex/agents/` but no bkit Codex module gets its `.codex/config.toml` loosened by `bkit upgrade`, and a bare `bkit uninstall` still deletes or edits that file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/hosts.ts:27` · **Goal:** in · **Confidence:** proven · **Evidence:** `detectInstalledHostModules` reports `codex` for any `.codex/agents` folder, and Codex keeps a project's own agents there too (`providers.md:54`). The round 1 fix (`uninstall.ts:471`) and the config merge (`upgrade.ts:1083`) both rely on it. Read-only probe of `dist/` on a folder holding only `.codex/agents/reviewer.toml` and a config with `default_permissions = ":workspace"` and `approval_policy = "on-request"`: installed hosts `codex`, uninstall decision `strip-block`, merge would write. A config holding only `approval_policy = "on-request"` strips to `null`, which is `delete`. This loosens lines the consumer wrote: the merge turns `":workspace"` into `"bkit"` and adds network access, `.git` and home-folder writes and four tool approvals. `uninstall --codex` keeps agents without the `bkit-` prefix (`uninstall.ts:993`), so by reading the code the next `bkit upgrade` also writes the profile back after an uninstall. The full `upgrade` command was not run · **Prior:** C1-1
  - **DONE WHEN:** a `.codex/agents` folder that holds files, none of them named `bkit-*.toml`, does not count as an installed Codex module: `bkit upgrade` and `bkit check` leave `.codex/config.toml` byte-identical, and a bare uninstall decides `preserve`. A folder with a `bkit-*.toml` file still counts, and so does an empty one, as the TASK 8 test of the plan expects. Test fixtures that use `.codex/agents/x.toml` for an installed Codex use a `bkit-` name
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/uninstall.test.ts` `a bare uninstall preserves a Codex config beside the project's own Codex agents` fails on `buildDecisionTable` returning `delete` for a file holding only `approval_policy = "on-request"` beside `.codex/agents/reviewer.toml`
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `upgrade leaves a Codex config alone when .codex/agents holds only the project's own agents` fails on the config holding `default_permissions = "bkit"` after `install --claude` and `upgrade`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `bkit uninstall --codex` on a config with an unclosed bracket reports "no bkit entry to strip" while bkit's entries are still there, and a second run after the repair leaves them too
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/install/uninstall.ts:489` · **Goal:** in · **Confidence:** proven · **Evidence:** `stripCodexConfigToml` returns an unclosed file as it is (`codex-config.ts:286`), and the table reads that as nothing to strip. Read-only probe of `dist/` on `notify = [` with no closing bracket, above bkit's selector, policy and one tool approval: `preserve`, "no bkit entry to strip". By reading the code, the same run removes `.codex/agents`, so the next run finds no Codex module: the probe on the repaired file without that folder gives `preserve`, "the Codex module is not installed". Install and upgrade do warn about such a file (`codex-config.ts:349`). This loosens nothing the consumer wrote; it only leaves bkit's own entries in the file
  - **DONE WHEN:** for a file whose string or bracket never closes, uninstall still leaves the bytes unchanged, but its reason names the unclosed string or bracket and says that bkit's entries stay and must be removed by hand
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/uninstall.test.ts` `names the unclosed bracket when it leaves a Codex config unstripped` fails on the reason reading `codex config — no bkit entry to strip`

<!-- bkit:task 2 end -->
