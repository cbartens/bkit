Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A consumer keeps Codex read-only with `sandbox_mode = "read-only"`, `bkit upgrade` writes the `bkit` profile beside it, and the new advisory then says to remove the read-only line, without saying that this turns on network, `.git` and home folder writes
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/host-permissions.ts:259` · **Goal:** in · **Confidence:** proven · **Evidence:** the compiled `mergeCodexConfigToml` on a file holding only `sandbox_mode = "read-only"` keeps that line and adds `default_permissions = "bkit"` with `network.enabled = true`, so bkit itself creates the pair the advisory looks for. The compiled `detectHostPermissionAsks` on such a project returned one finding with the action "Remove legacy sandbox_mode and any [sandbox_workspace_write] table from .codex/config.toml." `projectSandboxFindings` never looks at the value, and the text does not say what removal opens. `.bkit/core/.bkit/install.md:34` and `:52` tell the installing agent to apply every advisory's **Action** unless truly N/A. Where bkit's hooks run, the guard refuses the agent's own edit of this file (`.bkit/core/hooks/guardrails-tiers.js:1049`) and sends it to the user, who then sees only this advice. The home advisory (`host-permissions.ts:323`) gives the same advice for a home file that holds `"read-only"` and a `default_permissions`, also run. New against the owner's answer Q65 A, which approved the warning on the statement that it "loosens nothing": the planned test covers only `"workspace-write"` and `"danger-full-access"`. The effect inside Codex was not run (no Codex binary here)
  - **DONE WHEN:** with `sandbox_mode = "read-only"`, in either quote style, no `bkit check` finding for the project or the home Codex file advises removing it; if a finding is still raised, it says that read-only is stricter than the `bkit` profile and stays. `"workspace-write"` and `"danger-full-access"` keep today's advisory. `.bkit/core/.bkit/providers.md:86` names the same exception. The changed text has the owner's recorded approval as a sensitive-file change, and `dist/` and the mirrors are rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `never advises removing a read-only sandbox_mode from a Codex config` fails on the action "Remove legacy sandbox_mode" being returned for a project file, and for a home file, that holds `sandbox_mode = "read-only"` and `default_permissions`

<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A consumer turns Codex's network off with `[sandbox_workspace_write] network_access = false`, and `bkit upgrade` adds a selected profile with `network.enabled = true` that takes its place, with no warning
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/install/codex-config.ts:48` · **Goal:** in · **Confidence:** likely · **Evidence:** reproduction: `mergeCodexConfigToml('[sandbox_workspace_write]\nnetwork_access = false\n')` from `dist/` keeps both lines and adds `default_permissions = "bkit"` and `network.enabled = true`; a second merge changes nothing, and the strip gives the input back. It loosens something the consumer wrote, for as long as bkit is installed. `isCovered` (`codex-config.ts:122`) reads only the plugin and `permissions.bkit` paths. `.bkit/core/.bkit/providers.md:86` says that `sandbox_mode` overrides the profile, and this file has none, so by that text the profile applies. The compiled project advisory returned no finding for the merged form. With `sandbox_mode = "workspace-write"` beside it, the advisory asks to remove the whole table and does not say that network opens. Whether Codex ignores the legacy table here was not run or looked up (no Codex binary, docs request held by the guard)
  - **DONE WHEN:** no agent can settle this, because the owner's answer Q66 B limits `codex-config.ts` to its last round: a further gap in that file is reported, not fixed. The owner decides: A) the merge adds no `network.enabled` while the consumer's file holds `network_access = false`, or B) the file stays as it is, and `bkit check` and `providers.md` say that the `bkit` profile opens the network although `network_access = false` is set
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `adds no network entry while the consumer's legacy sandbox table turns the network off` fails on `network.enabled = true` in the merged text of a file that holds `[sandbox_workspace_write]` with `network_access = false`

<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->

- [ ] **TASK 3:** After `.codex/agents` was removed by hand, `bkit uninstall --codex` leaves the `bkit` profile, its network and write grants and the four tool approvals selected in `.codex/config.toml`, and calls every line the consumer's
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/install/uninstall.ts:471` · **Goal:** in · **Confidence:** proven · **Evidence:** the compiled `buildDecisionTable(["codex"], …)` on a project whose `.codex/config.toml` holds bkit's selector and `[permissions.bkit]` table but which has no `.codex/agents` folder returned `preserve` with the reason "codex config — the Codex module is not installed". `detectInstalledHostModules` (`.bkit/core/engine/install/hosts.ts:27`) knows the module only by that folder, so the comment at `uninstall.ts:470` ("bkit never merged into the file") does not hold here. It loosens nothing the consumer wrote: bkit's own grants stay behind
  - **DONE WHEN:** without the Codex module, a `.codex/config.toml` that defines `[permissions.bkit]` is still stripped of the entries that hold bkit's value, and a file without that table stays `preserve` byte for byte, as TASK 8 of the plan requires; the comment matches the code, and `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/uninstall.test.ts` `uninstall --codex strips a bkit profile left behind when the agents folder is gone` fails on the decision `preserve` for a merged file in a project with no `.codex/agents`

<!-- bkit:task 3 end -->
