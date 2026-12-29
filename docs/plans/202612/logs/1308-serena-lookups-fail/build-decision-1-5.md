Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1308-serena-lookups-fail-plan.md

**Q1 — Task 12 C2-1 [`.bkit/templates/scripts/serena/bkit-serena.locked.context.yml:47`]:** In-goal challenge findings rose from `5->9` in round 2, and this high-severity issue lets a checkout's project settings file override the locked language-server context and re-enable editing, shell, project-switching, and config-listing tools on shared hosts. Should we fix this now by setting `single_project: false` while keeping `activate_project` and `get_current_config` excluded in `bkit-serena.locked.context.yml`?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: leaving `single_project: true` breaks the security boundary and re-exposes editing and shell tools on Cursor, OpenCode, and Antigravity
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 13 C2-8 [`.bkit/templates/scripts/serena/bkit-serena.locked.context.yml:47`]:** In-goal challenge findings rose from `5->9` in round 2, and this high-severity issue allows an untrusted project settings file to re-enable shell execution and editing tools outside the edit guards through tool-override and backend keys. Should we fix this now by hardening both `bkit-serena.locked.context.yml` and `bkit-serena-mcp.sh` to refuse unsafe project overrides?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: an untrusted project file must not re-enable `execute_shell_command`, editing tools, or JetBrains backend overrides outside guards
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 14 C2-9 [`.bkit/core/.bkit/templates.md:634`]:** In-goal challenge findings rose from `5->9` in round 2, and this high-severity issue leaves an unrestricted global language server running alongside the workspace plugin on Antigravity, exposing editing tools and config listing outside guards, while the project template also omits `get_current_config` from exclusions. Should we fix this now by updating the setup guidance in `.bkit/core/.bkit/templates.md` to warn and remove or lock the global registration and excluding `get_current_config` in `.serena/project.yml`?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: telling users to keep an unrestricted global `serena` active leaves editing tools and `get_current_config` bypassing guards
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q4 — Task 15 C1-6 [`.bkit/core/engine/commands/workflow/worktrees.ts:99`]:** In-goal challenge findings rose from `5->9` in round 2, and this high-severity issue lets a worktree's project settings file run arbitrary shell commands on activation when global trust uses wildcard patterns, because the worktree check does not reject command-execution keys and the setup docs omit wildcard trust warnings and `ls_base_cmd`. Should we fix this now by rejecting `activation_command`, `ls_path`, `ls_base_cmd`, `ls_args`, and `ls_extra_args` in `serenaWorktreeCheck` and documenting wildcard trust warnings in `.bkit/core/.bkit/templates.md`?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: approving worktree project files with command-execution keys loosens security and contradicts owner decision `1B-a`
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q5 — Task 16 C1-2 [`.bkit/core/workflows/bkit-build.md:379`]:** In-goal challenge findings rose from `5->9` in round 2, and four stop or handover exits across the build, debug, and ship workflows omit restoring the language server to the main checkout, leaving the chat pointed at a worktree that may be deleted. Should we fix this now by adding the restoration step to those four exits in `bkit-build.md`, `bkit-debug.md`, and `bkit-ship.md`?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: omitting `{REPO_ROOT}` restoration on stop and handover exits breaks correctness for subsequent lookups in the chat
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q6 — Task 17 C2-3 [`.bkit/core/engine/checks/tips/catalogue.ts:420`]:** In-goal challenge findings rose from `5->9` in round 2, and the setup tip check ignores the documented Antigravity workspace server alias `serena_ws`, causing false-positive warnings that instruct agents to overwrite the workspace plugin. Should we fix this now by recognizing `serena_ws` in `.bkit/core/engine/checks/tips/catalogue.ts`?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: firing a false-positive setup tip on the documented `serena_ws` layout is incorrect and risks clobbering the workspace plugin
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q7 — Task 18 C2-4 [`.bkit/templates/scripts/serena/bkit-serena-mcp.sh:19`]:** In-goal challenge findings rose from `5->9` in round 2, and the launcher script fails on non-TypeScript repositories without Node or npm and crashes when `HOME` is unset. Should we fix this now by guarding `${HOME:-}` and requiring Node or npm only for Node-backed language servers in `bkit-serena-mcp.sh`?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: failing on non-TypeScript repos or unset `HOME` breaks stack-agnostic launcher correctness
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q8 — Task 19 C2-11 [`.bkit/core/engine/commands/workflow/worktrees.ts:104`]:** In-goal challenge findings rose from `5->9` in round 2, and the worktree check currently approves directories outside the repository and accepts non-empty `initial_prompt` values that can inject unfenced instructions into the parent chat. Should we fix this now by constraining `serenaWorktreeCheck` to the current repo or its `.worktrees/` directory and refusing non-empty `initial_prompt`?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: approving out-of-workspace targets and non-empty `initial_prompt` loosens workspace and prompt-injection security boundaries
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q9 — Task 20 C2-12 [`.bkit/instructions.md:7294`]:** In-goal challenge findings rose from `5->9` in round 2, and a failed project activation prints every registered project name on the machine while restoration tells the chat to report why, risking consumer repo name leaks into tracked logs. Should we fix this now by requiring verified existing absolute paths and forbidding quoting Serena's `Existing project names` list in `bkit-serena.context.yml` and `.bkit/instructions.md`?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: quoting registered project names breaks the Consumer names rule by risking consumer repo names in tracked logs
Default if unanswered: the run waits for you; taken as B when nobody can be asked
