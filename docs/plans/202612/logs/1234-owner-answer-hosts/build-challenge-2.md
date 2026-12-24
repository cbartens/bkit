Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Grok Build in ask or auto-review mode: the owner presses Enter once on the owner-answer prompt, Grok saves an "Always allow" grant for the bkit prefix, and every later owner answer in that project and its worktrees runs with no person
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/install/shell-permissions.ts:1038` · **Goal:** in · **Confidence:** likely · **Evidence:** `~/.grok/docs/user-guide/22-permissions-and-safety.md:139` (a remembered grant can satisfy an `ask` rule instead of prompting again), `:494-502` (the "Always allow" row saves a short command prefix, `bkit` is not on the exact-only list of runners, and the row comes first when allowing the first step would stop the prompt), `:506` (worktrees use the main checkout's grants), `:145` (only always-approve skips saved grants); `buildGrokAskRows` ships plain `[permission]` `ask` rows, no bkit hook sees Grok's `Shell` call (`.bkit/core/.bkit/providers.md:315`), and a project `.grok/config.toml` cannot set `[ui] remember_tool_approvals` (`~/.grok/docs/user-guide/05-configuration.md:337`)
  - **DONE WHEN:** The owner decides how Grok's saved grants are handled, because no project file bkit writes can turn them off: a `bkit check` advisory for `[ui] remember_tool_approvals = false` in `~/.grok/config.toml`, Grok recorded as not certain to prompt in a managed run, or the risk accepted in the verification record. The verification record then shows Grok's result after an "Always allow" answer under the chosen route.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › names Grok's remembered approvals while the Cursor module ships the owner-answer ask rows` fails while nothing reports that a saved "Always allow" grant answers bkit's Grok ask row

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** OpenCode with `--auto`: a broad `experimental.tool.auto` allow row in the root `opencode.json`, the `OPENCODE_CONFIG` file or the global config outranks bkit's rows, the hook still lifts the managed-run refusal, and OpenCode approves the owner answer with no person
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1336` · **Goal:** in · **Confidence:** likely · **Evidence:** `opencodeConfigAsks` reads only `<checkout>/.opencode/opencode.json`; the source embedded in `~/.opencode/bin/opencode` (the 2.6.5 build) loads config documents in the order managed, integrations, well-known, global, `OPENCODE_CONFIG`, root `opencode.json(c)`, `.opencode/` folders, builds the policy list from them in reverse and takes the last matching row (`findLast`), so a matching row in any file loaded before `.opencode/` beats bkit's `deny` rows; with no forced ask, a saved "always" answer then also applies without `--auto`
  - **DONE WHEN:** In a managed run the OpenCode owner answer is refused unless no policy source that OpenCode ranks above `.opencode/opencode.json` and the hook can read (the global `opencode.json(c)`, the `OPENCODE_CONFIG` file, each `opencode.json(c)` from the call's folder up to the checkout root) holds an `experimental.tool.auto` row with another effect that matches the command, and the refusal names the file that holds it.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a managed run on OpenCode refuses the owner answer when a higher-ranked config allows auto-approval` fails because `classifyShell` returns null with bkit's rows in `.opencode/opencode.json` and an `experimental.tool.auto` allow row for every shell command in the checkout's root `opencode.json`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Codex with reviewer `user`: a checkout whose `.codex/rules/bkit.rules` is missing or lacks the owner-answer `prompt` rule still gets the managed-run refusal lifted, so Codex runs the owner answer in its sandbox with no prompt
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1361` · **Goal:** in · **Confidence:** likely · **Evidence:** the Codex branch of `ownerPromptGap` checks only `approvalsReviewer()` and the command shape, while the OpenCode branch checks that its config holds bkit's rows (`opencodeConfigAsks`, `:1336`); the Task 1 tier test runs in `ownerAnswerRepo` (`.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1399`), which holds no `.codex/rules/bkit.rules`, and expects null for reviewer `user`
  - **DONE WHEN:** In a managed run on Codex the owner answer is refused unless the call's checkout holds `.codex/rules/bkit.rules` with the owner-answer `prompt` rules that `buildCodexRules` renders, and the refusal names `bkit upgrade` and the terminal command.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a managed run on Codex refuses the owner answer when the checkout lacks bkit's prompt rule` fails because `classifyShell` returns null for reviewer `user` with no `.codex/rules/bkit.rules`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Grok Build, where no bkit hook runs by default: the manager writes the owner answer with an unquoted path, `--by owner`, `npx bkit` or a doubled space, no Grok ask row matches, and the answer runs with no prompt and no refusal
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:1038` · **Goal:** unnamed-attacker · **Confidence:** likely · **Evidence:** `buildGrokAskRows` writes only the quoted-path `--by=owner` globs, which the other hosts pair with a hook that refuses every other spelling; on Grok no bkit hook sees the `Shell` call unless the user-level `cursor_hook_entries` is on (`.bkit/core/.bkit/providers.md:315`); Grok matches an `ask` rule against the raw string as written, otherwise against parsed words joined by single spaces without quotes, and matches a rule's program written with a path (`~/.grok/docs/user-guide/22-permissions-and-safety.md:367`, `:397`, `:403`)
  - **DONE WHEN:** The Grok rows also ask for the unquoted program form that Grok normalizes to (which covers a path, quotes and spacing), for `--by owner` and for `npx bkit`, and a command that only quotes the phrase still gets no ask.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the Grok ask rows ask for every owner-answer spelling Grok normalizes` fails because the rows give no ask for an unquoted path, `--by owner` or `npx bkit`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** `bkit check` reports Grok's owner-answer rows as present when their quoted text sits anywhere in `.grok/config.toml` (a comment, an `allow` list, or a file shape bkit refuses and the owner edited by hand), so check stays clean while Grok's `ask` list lacks them
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:1369` · **Goal:** in · **Confidence:** likely · **Evidence:** `holdsGrokRow` is a substring test over the whole file; `writeGrokAskArtifact` (`:1385`) computes `missing` from it, and `missingGrokAsks` (`.bkit/core/engine/checks/after/host-permissions.ts:254`) and `grokAskByHand` report only `missing`; the refused-shape test in `.bkit/core/engine/install/shell-permissions.test.ts` counts hand-added rows under `[[permission]]` as present, a shape Grok's reading of is not verified
  - **DONE WHEN:** A row counts as present only as an item of the `permission.ask` list the scanner reads, and for a file bkit cannot read, check names the rows as not verifiable instead of reporting nothing.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectHostPermissionAsks › names a Grok ask row that only a comment or another list holds` fails because `missing` is empty and no finding is returned

<!-- bkit:task 5 end -->

