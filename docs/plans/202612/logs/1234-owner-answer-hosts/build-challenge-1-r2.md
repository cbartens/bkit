Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** With OpenCode's file watcher off, the owner follows the refusal's fix (run `bkit upgrade`, or take the policy out of the named config) and retries in the same session; the guard reads the fixed file from disk and lifts the refusal, while OpenCode still runs on the config it loaded at start, so `--auto` approves the owner answer with no prompt
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1428` · **Goal:** in · **Confidence:** likely · **Evidence:** `ownerPromptGap` decides from the files on disk on every call (`opencodeConfigAsks` at `.bkit/core/hooks/guardrails-tiers.js:1354`, `opencodeOverride` at `:1391`), and its fix texts at `:1429` and `:1439` name no restart (remediation log line 15 dropped it; `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1905-1906` asserts no `restart`). OpenCode 2.6.5 (`~/.opencode/bin/opencode`): `fs.filewatcher` is `!b(OPENCODE_FILEWATCHER_DISABLE ?? OPENCODE_DISABLE_FILEWATCHER)`, the `@opencode/Watcher` layer `va` returns a no-op `subscribe` when `enabled === false`, `Config.reload` runs only on watcher events, integration and well-known events and OpenCode's own config writes, and `Permission` reads `Config.entries()`, the cached `at`. The guard checks the two project-config variables (`:1431-1436`) but not these two.
  - **DONE WHEN:** In a managed run on OpenCode with `OPENCODE_DISABLE_FILEWATCHER` or `OPENCODE_FILEWATCHER_DISABLE` set to `1` or `true`, the guard keeps the refusal when `.opencode/opencode.json` or any override candidate it reads changed after the OpenCode process started (`Date.now() - process.uptime() * 1000`; the plugin runs in that process), and every OpenCode fix text that asks for a config change says to restart OpenCode while the watcher is off. With the watcher on, the verdicts and texts stay as they are.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a managed run on OpenCode with the file watcher off refuses the owner answer when a config changed after OpenCode started` fails on the current `null` verdict for bkit's rows written during the test with `OPENCODE_DISABLE_FILEWATCHER=1` stubbed

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** On Grok Build under `--always-approve`, a manager that spells the owner answer through `node <path>/cli.js`, `pnpm exec bkit`, `pnpm bkit`, `npx -y bkit` or `npx @cbartens/bkit` runs it with no prompt: no Grok ask row matches those program forms, and no bkit hook on Grok refuses them the way the other hosts' guards do
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:1041` · **Goal:** in · **Confidence:** likely · **Evidence:** `buildGrokAskRows` (`.bkit/core/engine/install/shell-permissions.ts:1041-1052`) renders rows only for the program words `bkit` and `npx bkit`, while the tier row also names `cliScripts: ["cli.js", "cli.ts"]` (`.bkit/core/hooks/guardrails-tiers.js:212`); Grok matches each command on its words with only the program's folder dropped (the model `evaluateGrokAsk` in `.bkit/core/engine/install/shell-permissions.test.ts`); `.bkit/core/.bkit/providers.md` § Guardrails says no bkit hook sees a Grok `Shell` call; remediation log line 29 leaves it open, and no `docs/deferrals.jsonl` row holds it. LOW: shipped workflows print `{BKIT}`, which the rows cover.
  - **DONE WHEN:** `buildGrokAskRows` also renders rows for the `cliScripts` forms (`node *cli.js`, `node *cli.ts` and `tsx *cli.ts` before the subwords) and for the package-runner forms `pnpm bkit`, `pnpm exec bkit`, `npx -y bkit`, `npx --yes bkit` and `npx @cbartens/bkit`; `GROK_BKIT_ROW` recognises those rows as bkit's, and a command that only quotes the owner-answer text still gets no ask.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the Grok ask rows ask for the owner answer through node cli.js and package runners` fails on the current rows, for which `evaluateGrokAsk` returns `allow` for the owner answer run as `node /repo/node_modules/@cbartens/bkit/dist/cli.js …` and as `pnpm exec bkit …`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** After the Codex refusal tells the owner to run `bkit upgrade` and start a new chat, an owner who runs the upgrade but retries in the same chat gets the refusal lifted, because the guard reads the new `.codex/rules/bkit.rules` from disk while that chat may still hold the rules Codex loaded when it started, so the owner answer can run in the sandbox with no prompt
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1420` · **Goal:** in · **Confidence:** possible · **Evidence:** `codexRulesAsk` (`.bkit/core/hooks/guardrails-tiers.js:1397-1403`) reads the rules file from disk on every call; the fix text at `:1421` asks for a new chat after the upgrade, which assumes Codex loads rules when a chat starts; nothing compares the file's change time with the chat's start, although the Codex hook already opens the chat's session log (`latestReviewer` in `.bkit/core/.codex/hooks/bkit-guardrails.cjs`). Not verified: whether Codex 0.179.0 reloads `.codex/rules` during a chat. LOW: the path needs the owner to skip half of the fix text.
  - **DONE WHEN:** With reviewer `user`, the guard keeps the refusal, with the new-chat text, when `.codex/rules/bkit.rules` changed after the chat's session log began (its first row's `timestamp`, or the log's birth time); or a live check on the tested Codex version shows that a rules change applies inside the running chat, and the verification record in `.bkit/core/.bkit/providers.md` § Guardrails says so.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a managed run on Codex refuses the owner answer when the rules file changed after the chat started` fails on the current `null` verdict for a rules file written after the chat start that the call's `ctx` reports

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A `.grok/config.toml` that bkit cannot read (a folder at that path, or a file without read permission) makes `bkit install --cursor`, `bkit upgrade`, `bkit check` and `bkit uninstall` stop with a raw file-system error, instead of leaving the path as it is and naming the rows to add
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:1367` · **Goal:** in · **Confidence:** likely · **Evidence:** `editGrokConfig` calls `fs.readFileSync` (`.bkit/core/engine/install/shell-permissions.ts:1367`) outside the `try` that turns a `TomlRefusal` into `refused`, and `writeGrokAskArtifact` calls `fs.mkdirSync` on the folder (`:1402`), which also throws when `.grok` is a file; no caller catches either: `.bkit/core/engine/install/modules/cursor.ts:190`, `.bkit/core/engine/commands/install/upgrade.ts:1016`, `missingGrokAsks` at `.bkit/core/engine/checks/after/host-permissions.ts:259` (called bare from `runPostInstallCheck`, `.bkit/core/engine/checks/after/index.ts:419`) and `buildDecisionTable` at `.bkit/core/engine/commands/install/uninstall.ts:595`. The plan's Edge Cases row for a file that cannot be merged safely expects the file unchanged and the rows named. LOW: no bkit code produces such a path.
  - **DONE WHEN:** A read or folder error on `.grok/config.toml` comes back as `refused` (a phrase that follows "holds", such as "a path bkit cannot read (EISDIR)"), so install, upgrade and `bkit check` leave the path as it is and name the rows to add by hand, and uninstall preserves it with that reason.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `leaves a .grok/config.toml it cannot read unchanged and names the rows to add` fails on the `EISDIR` error that `writeGrokAskArtifact(cwd, false)` throws today when `.grok/config.toml` is a folder

<!-- bkit:task 4 end -->
