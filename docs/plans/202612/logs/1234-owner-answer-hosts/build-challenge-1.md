Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A user-level, managed or repo-root OpenCode policy that allows auto-approval outranks bkit's rows, so the guard lifts the managed-run refusal and `--auto` runs the owner answer with no prompt
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1336` · **Goal:** in · **Confidence:** likely · **Evidence:** `opencodeConfigAsks` (`.bkit/core/hooks/guardrails-tiers.js:1336-1351`) reads only `<root>/.opencode/opencode.json`. OpenCode 2.6.5's bundled source (`~/.opencode/bin/opencode`: `u6` reverses the loaded config documents before it flattens their `policies`, `sW` takes the last matching row with `findLast`, and `Config.load` lists the managed, well-known, global and `OPENCODE_CONFIG` documents before the project ones) lets a `{"action":"experimental.tool.auto","resource":"shell:*","effect":"allow"}` row in `~/.config/opencode/opencode.json(c)` win over bkit's project `deny` rows. Decision `1234-cursor-keeps-managed-run-owner-answer-refusal` lifts a host only under the settings a verification run covered.
  - **DONE WHEN:** In a managed run on OpenCode the guard keeps the refusal, and names the file, when any config the hook can read that OpenCode loads beside `.opencode/opencode.json` (the user's global `opencode.json` / `opencode.jsonc`, the `OPENCODE_CONFIG` file, the repo-root `opencode.json` / `opencode.jsonc`, `.opencode/opencode.jsonc`) holds an `experimental.tool.auto` row whose effect is not `deny` for a `*` or `shell:` resource.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a managed run on OpenCode keeps the refusal when another config allows auto-approval` fails on the current `null` verdict for bkit's rows in `.opencode/opencode.json` plus a `shell:*` allow row in the repo-root `opencode.json` or in the global config under a temporary `XDG_CONFIG_HOME`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A Codex session log the hook cannot read (no `transcript_path`, a compressed `.jsonl.zst`, a latest turn more than 64 MiB back) gets the reviewer refusal, which tells the owner to set `approvals_reviewer = "user"` and start a new chat even when that is already the setting
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1362` · **Goal:** in · **Confidence:** likely · **Evidence:** `ownerPromptGap` treats an `approvalsReviewer()` result of `null` the same as `auto_review` (`.bkit/core/hooks/guardrails-tiers.js:1362-1363`); `latestReviewer` returns `null` for every read failure and for the 64 MiB cap (`.bkit/core/.codex/hooks/bkit-guardrails.cjs:134-183`); the planned test `a managed run on Codex leaves the owner answer to the host prompt when the reviewer is user` asserts the reviewer-setting text for `null` and `undefined`. The plan's Success Criteria require each refusal to name the setting to change; for an unreadable log there is none, so the owner restarts the manager chat for nothing.
  - **DONE WHEN:** When the session log cannot be read or its latest `turn_context` row cannot be found, the Codex refusal says the hook could not read the chat's approvals reviewer and gives the terminal command; it names `approvals_reviewer = "user"` only when the log names another reviewer. The planned test's `null` and `undefined` cases are taken over to the new text.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a managed run on Codex names the unreadable session log instead of the reviewer setting` fails on the current fix text, which names `approvals_reviewer = "user"` for a reader that cannot read the log

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `bkit check` counts a bkit Grok ask row that sits only in a comment, under another key or in another table as present, so its advisory names no missing row
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:1393` · **Goal:** in · **Confidence:** likely · **Evidence:** `writeGrokAskArtifact` computes `missing` with `holdsGrokRow`, a text search of the whole file (`.bkit/core/engine/install/shell-permissions.ts:1369-1370`, `:1393`), while `mergeGrokAskRows` reads only the parsed `permission.ask` list; `missingGrokAsks` returns no finding when `missing` is empty (`.bkit/core/engine/checks/after/host-permissions.ts:257`). A file bkit can merge still fails `bkit check` through the dry-run write (`.bkit/core/engine/commands/install/install.ts:522`), which names the file but not the row; a file bkit cannot merge gets no finding and no write.
  - **DONE WHEN:** For a file bkit can parse, `missing` lists every bkit row absent from the parsed `permission.ask` list, so the advisory names a row that is only in a comment, under `allow` or in another table. The whole-file text search stays only for a file bkit cannot parse.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectHostPermissionAsks › names a Grok ask row that is only in a comment` fails on the current text search, which finds the row inside the comment and returns no finding

<!-- bkit:task 3 end -->
