## Owner answers

Relayed via manager (`Manage 1094 v6.4`), 2026-12-20. The manager asked the owner: "Go with my recommendations on #688, #1234 and #1143?" The #1143 recommendations were Q1 A, Q2 A, Q3 A, Q4 A (adopt the draft Narrative and Success Criteria as written), Q5 A and Q6 A. The owner replied: "Yes".

Apply each answer below. Mark each question resolved with its answer. Do NOT tick any Human Confirmation box or the Gate 1 box: the owner has not yet accepted the whole plan, its `Sensitive-file changes` or the manual Cursor check.

### Q1 — Cursor's newer settings file

Question: The Cursor command-line tool on this machine is a newer build that keeps its "ask before running" choice in a different file, `~/.grok/config.toml`, not in `~/.cursor/cli-config.json`. Should `bkit check` read that file too?

Answer: A) Check only the older file's setting, `approvalMode` in `~/.cursor/cli-config.json`, as the scope revision says.

Decision: none (deferral `1143-cursor-grok-config-permission-mode-check` keeps the newer file)

### Q2 — Which Cursor mode values to report

Question: Which values should `bkit check` report?

Answer: A) Only the ask-before-everything value, `"allowlist"`.

Decision: 1143-cursor-approval-mode-allowlist-user-advisory

### Q3 — Overlap with #1234

Question: Which change exempts bkit's own owner-answer ask rows, and in which order do the two land?

Answer: A) #1234 exempts its own rows, the Codex one in `.codex/rules/bkit.rules` and the conditional Cursor one in `.cursor/cli.json`, in `readLocalAsks`, with the test, in its own change. No task in this plan touches `codexPromptCalls` or `readLocalAsks`.

Decision: 1143-1234-exempts-its-own-owner-answer-ask-rows

### Q4 — Narrative and Success Criteria

Question: No design or change-shape issue supplies them, so both fields read `MISSING`. The owner adopts or rewrites this draft.

Answer: A) Adopt the draft as written. Copy it word for word into the plan, replacing the `MISSING` Narrative and Success Criteria lines:

- Narrative: "The owner runs `bkit check` on a machine where Cursor or OpenCode would stop an unattended run to ask a person. `bkit check` names the setting, the file and the fix, and changes no file."
- Success Criteria: (1) `bkit check` reports `"approvalMode": "allowlist"` in the user-level Cursor file as an advisory with the fix, and no other `approvalMode` value. (2) `bkit check` lists OpenCode V2 `permissions` rules with `effect: "ask"` in the user-level file and the repo-root `opencode.json`, beside V1 `permission` asks. (3) Every new finding is an advisory, and no host file is written. (4) `host-permissions.ts` states in a code comment that OpenCode has no separate global permission-mode preset, so its only user-level check is its ask rules.

Decision: none

### Q5 — Per-agent OpenCode rules

Question: Should this change read each OpenCode agent's own permission rules?

Answer: A) Leave them out.

Decision: none (deferral `1143-opencode-per-agent-permission-asks`)

### Q6 — Landing order with #1279 and #1282

Question: In which order do they land, and does this plan close #1279's Cursor and OpenCode item?

Answer: A) Land this plan first; #1279 reuses the Cursor and OpenCode findings from Tasks 1-2 instead of planning a second copy, and #1282 merges onto them when its hold lifts.

Decision: none
