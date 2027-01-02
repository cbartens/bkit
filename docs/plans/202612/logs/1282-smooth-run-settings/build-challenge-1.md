Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A project writes its Codex profiles as one inline table (`permissions = { mine = { ... } }`) and selects `":workspace"`; `bkit upgrade` changes the selection to `"bkit"` without being able to add that profile, and Codex then refuses to start in the project
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/codex-config.ts:254` · **Goal:** in · **Confidence:** proven · **Evidence:** `applyEntry` replaces `default_permissions` at line 254 before any profile entry is tried, and the `taken` check at lines 259-262 then skips every `[permissions.bkit]` entry, because `permissions` is already a value. Checked with codex-cli 0.179.0 (`codex app-server --print-startup-config`, own `CODEX_HOME` per case), on the text that `mergeCodexConfigToml` in `dist/` returns: the file `default_permissions = ":workspace"` plus `permissions = { mine = { extends = ":workspace" } }` loads before the merge (exit 0) and fails after it (exit 1, "default_permissions refers to undefined profile `bkit`"). A second merge changes nothing, so `bkit check` reports no drift. The same profile under a `[permissions.mine]` header loads before and after. In the same check, 44 other file shapes all loaded after the merge and after the strip. Row `1282-smooth-run-settings-challenge-low-bkit-core-engine-install-codex-config-ts-216-d750213c` covers an inline `filesystem` table, where only the grants are missing and Codex still starts; this case is not in it
  - **DONE WHEN:** while `permissions` is an inline table at the root of the file, the merge neither adds nor changes `default_permissions`, so it never selects a profile that the file does not define. It still adds `approval_policy` and the four `codex_app` approvals, a second merge changes nothing, and `dist/` is rebuilt. The owner limited `codex-config.ts` to named rounds (Q66 B, Q69 A, Q71 B), so this needs one more
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `selects no bkit profile while the project writes permissions as an inline table` fails on `default_permissions = "bkit"` in the merged text of `default_permissions = ":workspace"` plus `permissions = { mine = { extends = ":workspace" } }`, which holds no `bkit` profile

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** In a project that has bkit for another host only, `bkit check` says to remove `sandbox_mode = "read-only"` and run `bkit upgrade` to get the `bkit` profile; the read-only setting is then gone and no profile arrives
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/host-permissions.ts:281` · **Goal:** in · **Confidence:** likely · **Evidence:** `projectSandboxFindings` (`host-permissions.ts:264`) never asks whether the Codex module is installed, while `bkit upgrade` writes `.codex/config.toml` only under `renderModules.has("codex")` (`upgrade.ts:1083`). The planned test `says that bkit left a project's older Codex sandbox settings alone` raises the advisory in a folder without `.codex/agents`, so it fixes this behaviour in place. The text also says "Nothing is to do if these settings are intended", which keeps this LOW. Already recorded as OPEN in `docs/failures.jsonl` (`older-codex-sandbox-advisory-promises-profile-without-codex-module`), with no plan task and no row in `docs/deferrals.jsonl`
  - **DONE WHEN:** without the Codex module, a project file with older sandbox settings and no `default_permissions` gets no advisory; with the module, the advisory stays as it is. The fixtures of `says that bkit left a project's older Codex sandbox settings alone` and `flags a legacy sandbox_mode in the project Codex config` hold a `.codex/agents/bkit-x.toml`, with every assertion unchanged. `dist/` is rebuilt and the failure row is closed. `host-permissions.ts` is a sensitive file, and "Q69 A" does not cover this change
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `promises no bkit profile for older Codex settings in a project without the Codex module` fails on one finding that names `bkit upgrade`, for a project file holding only `sandbox_mode = "read-only"` and no `.codex/agents` folder

<!-- bkit:task 2 end -->
