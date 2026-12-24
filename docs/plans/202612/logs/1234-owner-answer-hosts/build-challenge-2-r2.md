Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Grok Build, where no bkit hook runs: the manager writes the owner answer with a launcher the guard reads as one (`pnpm exec bkit`, `pnpm bkit`, `npx -y bkit`, `npx --yes bkit`, `yarn bkit`, `bunx bkit`, `node dist/cli.js`, `pnpm tsx .bkit/core/engine/cli.ts`, or the program in a variable such as `"$BKIT"`), no Grok ask row matches, and the answer runs with no prompt and no refusal
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:1041` · **Goal:** unnamed-attacker · **Confidence:** likely · **Evidence:** `buildGrokAskRows` writes rows only for a command whose program word is `bkit` or `npx bkit`; `ownerAnswerHead` (`.bkit/core/hooks/guardrails-tiers.js:481`) reads any word named `bkit`, `cli.js`, `cli.ts` or a variable, after any launcher, as an owner answer, and the other hosts refuse those spellings with the retry; Grok peels only `timeout`, `nice`, `ionice`, `chrt`, `stdbuf`, `env`, `nohup` and the `sudo`-style launchers, and never expands a variable (`~/.grok/docs/user-guide/22-permissions-and-safety.md:392`, `:398`, `:401`, `:403`); `.bkit/core/.bkit/providers.md:323` says every other spelling the guard reads as an owner answer is a hard deny on every host, which does not hold on Grok; `.agents/rules.md:226-227` tell agents in this repo to run `node dist/cli.js <verb>` and `pnpm tsx .bkit/core/engine/cli.ts`, so those spellings are honest here; the remediation log records these forms as open (`docs/plans/202612/logs/1234-owner-answer-hosts/build-plan-gaps-remediate-1-1-log.md:29`) and no `docs/deferrals.jsonl` row holds them · **Prior:** 4
  - **DONE WHEN:** The Grok ask rows also ask for the owner answer written with each launcher form the guard reads as one (`pnpm bkit`, `pnpm exec bkit`, `npx -y bkit`, `npx --yes bkit`, `npx @cbartens/bkit`, `yarn bkit`, `bunx bkit`, `node <path>/cli.js`, `tsx <path>/cli.ts`, a program in a variable), a command that only quotes the phrase still gets no ask, and `.bkit/core/.bkit/providers.md` § Guardrails names any form still left without a Grok row instead of calling it a hard deny on every host.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the Grok ask rows ask for every launcher form the guard reads as an owner answer` fails because `evaluateGrokAsk(buildGrokAskRows(), …)` returns `allow` for the `pnpm exec bkit`, `npx -y bkit`, `node dist/cli.js` and `"$BKIT"` forms of the owner answer

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A consumer's `.grok/config.toml` that is not valid TOML (`x = True`, a bare-word value such as `model = grok-4`, a key set twice outside `permission.ask`) gets bkit's ask rows merged in and `bkit check` reports nothing, while Grok may load no rule from that file and run the owner answer with no prompt
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:1148` · **Goal:** in · **Confidence:** possible · **Evidence:** `readValue` in `scanToml` accepts any `[\w+.:-]+` word as a value, and `readGrokPermission` refuses only a repeated `[permission]` table or `permission.ask` list, so the scanner reads text the TOML spec rejects; `writeGrokAskArtifact` then returns `refused: null` with the rows present, and `missingGrokAsks` (`.bkit/core/engine/checks/after/host-permissions.ts:257`) returns no finding; the plan's edge case expects a file that cannot be merged safely to stay unchanged with its rows named; Grok's docs do not say what a project `.grok/config.toml` that fails to parse does to its `[permission]` rules (`~/.grok/docs/user-guide/26-config-reference.md:876` covers only UI keys: the files that still parse keep applying), so the silent run is not proven
  - **DONE WHEN:** bkit treats a `.grok/config.toml` that is not valid TOML as a file it cannot merge into: install and upgrade leave it byte for byte, and `bkit check` says it cannot tell whether the rows are there and names them.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `leaves a .grok/config.toml that is not valid TOML unchanged and names the rows to add` fails because `writeGrokAskArtifact` merges the rows into `[ui]\nx = True\n` and returns `refused: null`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** OpenCode with `OPENCODE_CONFIG_DIR` set to an empty value (an unset variable in a shell profile): OpenCode keeps loading `~/.config/opencode/opencode.json(c)`, but the guard reads `opencode.json(c)` from its own working folder instead, so an `experimental.tool.auto` allow row in the global config goes unseen and a managed run under `--auto` approves the owner answer with no prompt
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1381` · **Goal:** in · **Confidence:** possible · **Evidence:** `opencodeOverride` takes `env.OPENCODE_CONFIG_DIR ?? …`, so an empty value yields the relative names `opencode.json` and `opencode.jsonc`; the 2.6.5 CLI in `~/.opencode/bin/opencode` replaces its global folder with `bP(process.env.OPENCODE_CONFIG_DIR ? { config: … } : {})`, and `w6e` falls back to `XDG_CONFIG_HOME || ~/.config` plus `opencode`, so OpenCode treats an empty value as unset; the global config ranks above `.opencode/opencode.json` (`Config.load` order, `u6`, `sW` `findLast`); the default layer `I` in the same binary uses `??`, so which value a plugin process sees is not proven · **Prior:** 2
  - **DONE WHEN:** An empty `OPENCODE_CONFIG_DIR` counts as unset in `opencodeOverride`, as in OpenCode's CLI, so the default global folder's `opencode.json(c)` is checked.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a managed run on OpenCode checks the default global config when OPENCODE_CONFIG_DIR is empty` fails because `classifyShell` returns null with `OPENCODE_CONFIG_DIR` stubbed to an empty string and an `experimental.tool.auto` allow row in `<tmp>/xdg/opencode/opencode.json`

<!-- bkit:task 3 end -->

