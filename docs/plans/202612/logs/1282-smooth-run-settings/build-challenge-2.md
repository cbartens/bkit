Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A project keeps Codex offline with its own `default_permissions = ":workspace"`, and `bkit upgrade` replaces that line with the `bkit` profile, which opens the network and `.git` writes, without a word
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/install/codex-config.ts:47` · **Goal:** in · **Confidence:** proven · **Evidence:** the compiled `mergeCodexConfigToml` turns a file holding only `default_permissions = ":workspace"` into `default_permissions = "bkit"` with `network.enabled = true` and `".git" = "write"`; with `[sandbox_workspace_write] network_access = false` beside it, that table stays and the network entry is still added. `":workspace"` is the stricter value (it is the base that `bkit` extends), but line 47 lists only `":read-only"` as stricter. `writeCodexConfigToml` in dry-run mode reports a write for such a file, so by reading the code `bkit check` exits 1 (`.bkit/core/engine/commands/install/check.ts:55-73`) until the wider profile is accepted, and the compiled advisories return nothing before or after. `stripCodexConfigToml` then removes the selector, so uninstall does not give the project's line back unless another profile stays. The texts disagree: the plan's Edge Cases say that any built-in name but `":read-only"` is replaced, while its Success Criteria and `.bkit/core/.bkit/providers.md:84` promise that a stricter value stays. The owner's answer Q69 A protects the same wish written in the older settings, because that option "leaves every project's own choice in place"; its table has no row for this line. `build-decision-1-5.md` Q1 names the replacement only as harm to a project without bkit's Codex module, and no `1282-` deferral row covers it. The merged text was run; Codex itself was not run on it
  - **DONE WHEN:** no agent can settle this, because Q66 B, Q69 A and Q71 B each opened `codex-config.ts` for one named rule only, and the plan's Edge Cases ask for the replacement. The owner decides: A) a project's own `":workspace"` stays, like `":read-only"`, the `bkit` profile then applies only when the project selects it, and `bkit check` reports no drift; this loosens nothing, but a project that has the line, also one left by an earlier uninstall, must select `bkit` itself, and the planned test at `codex-config.test.ts:817` needs a takeover; or B) bkit keeps replacing it, `providers.md:84` says so and names what stays closed when the project sets it (`network.enabled = false`, `".git" = "read"`), and the answer is recorded in `docs/decisions.jsonl`
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `keeps a project's own :workspace selection through merge and strip` fails on `default_permissions = "bkit"` in the merged text of a file that holds `default_permissions = ":workspace"`, and on the strip dropping that line (option A)

<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->

- [ ] **TASK 2:** After bkit's install, a project adds `[sandbox_workspace_write] network_access = false` to take Codex offline; the selected `bkit` profile keeps the network open, and `bkit check` calls the file fine
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/host-permissions.ts:270` · **Goal:** in · **Confidence:** likely · **Evidence:** on bkit's own merged file with that table added, the compiled advisories return no finding and the merge reports no drift, with `network.enabled = true` still in the file. Line 270 returns early for any file with a selector and no `sandbox_mode`. By the knowledge row `codex-default-permissions-wins-over-sandbox-mode-in-one-file` and `.bkit/core/.bkit/providers.md:87`, Codex ignores the table there. `LOW`, because bkit changes no line of the project's here and `providers.md` states the rule. The planned test `says that bkit left a project's older Codex sandbox settings alone` expects silence for the selector `":workspace"`, not for `"bkit"`. Codex itself was not run on it
  - **DONE WHEN:** a project file that selects `"bkit"` and holds `sandbox_workspace_write` without `sandbox_mode`, in any TOML form, gets one read-only advisory: Codex ignores the table, the `bkit` profile leaves the network on, and `network.enabled = false` under `[permissions.bkit]` turns it off and is kept by bkit. The selector `":workspace"` stays quiet. The changed check has the owner's recorded approval as a sensitive-file change, because Q69 A covers two named advisories "and no more", and `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `says that the bkit profile ignores an older network_access setting` fails on no finding for a project file with `default_permissions = "bkit"` and `[sandbox_workspace_write]` holding `network_access = false`

<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->

- [ ] **TASK 3:** In a project without bkit's Codex module, `bkit check` says to remove `sandbox_mode = "read-only"` and run `bkit upgrade` for the `bkit` profile; the profile never arrives, and Codex is no longer read-only
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/host-permissions.ts:281` · **Goal:** in · **Confidence:** proven · **Evidence:** on a project with no `.codex/agents`, and on one with only its own `reviewer.toml` there, the compiled `detectInstalledHostModules` reports no host, and the compiled advisory still gives that advice. `bkit upgrade` writes the file only when the Codex module is installed (`.bkit/core/engine/commands/install/upgrade.ts:1083-1096`). The home file or Codex's default then decides: by the table in Q69 the default allows writes in the project, and a home file with full access applies in full. `LOW`, because the text first says that nothing is to do if the setting is intended, and a person makes the edit. The open failure row `older-codex-sandbox-advisory-promises-profile-without-codex-module` already describes this; it is not a `1282-` deferral, so update that row instead of adding one
  - **DONE WHEN:** without bkit's Codex module, a project file with only the older sandbox settings gets no advice to remove them and no promise of the `bkit` profile; with the module, today's advisory stays word for word. The failure row is closed, the changed check has the owner's recorded approval as a sensitive-file change, and `dist/` is rebuilt. The planned test `says that bkit left a project's older Codex sandbox settings alone` and the older-setting case of `flags a legacy sandbox_mode in the project Codex config` use projects without the module, so they need a takeover that adds a `bkit-*.toml` agent
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `promises no bkit profile in a project without the Codex module` fails on the action naming `bkit upgrade` for a file with `sandbox_mode = "read-only"` and no `.codex/agents`

<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `bkit uninstall --codex` leaves `default_permissions = ":workspace"` in a project that never wrote it, without saying so, and that line wins over a stricter `":read-only"` in the home file
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/install/uninstall.ts:490` · **Goal:** in · **Confidence:** possible · **Evidence:** the compiled merge and strip turn a file holding only `[permissions.mine]` with `extends = ":read-only"` into the same table below a new `default_permissions = ":workspace"` (`.bkit/core/engine/install/codex-config.ts:323-326`). The reason at line 490 says only that bkit's entries are stripped and other lines preserved. `providers.md:86` states the change, the command does not. `LOW`, because by the recorded rule Codex refuses such a project file on its own; whether a home selection makes it load was not checked. `build-plan-verify-holistic-1-4.md` notes the case and that no ledger row names it
  - **DONE WHEN:** when the strip leaves `default_permissions = ":workspace"` in place of bkit's selector, the reason that uninstall gives for the file, in a real run too, names that line and says that it wins over the home file. The stripped bytes stay as they are, so `codex-config.ts` does not change, and `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/uninstall.test.ts` `names the :workspace selection that uninstall leaves in a Codex config` fails on the reason `codex config — strip bkit's entries and profile, preserve other consumer lines` for a merged file that holds `[permissions.mine]`

<!-- bkit:task 4 end -->
