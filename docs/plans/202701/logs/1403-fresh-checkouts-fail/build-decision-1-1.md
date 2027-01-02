Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202701/1403-fresh-checkouts-fail-plan.md

**Q1 — Plan review:** Is this plan ready to build, and do you approve its 15 protected-file changes? After the build, a project can name one script that prepares a new checkout, and setup runs it after the install. The agent that writes code checks whether a secret is set before it reports it as missing. A design, plan or build run without separate working folders moves from a clean `dev` to its feature branch instead of stopping, and with uncommitted changes it still stops and names the files. Check first: the setup script also runs when a project has turned the install off (`bkit.workflows.worktrees.install` set to false), so such a project gets the script without an install. The last protected change raises the word limit for prompts from 90062 to 90110, 48 words, all of them the one added rule `Check secrets first`. `Accept` approves the protected-file changes listed here, the word limit included.

Sensitive-file changes:

- `.bkit/core/engine/commands/workflow/worktrees.ts`: Task 1, `worktrees setup` runs the declared `package.json` script `bkit:worktree:setup` after the install step and fails when it fails (exit 5, or 6 when it could not run). Task 4, design, plan and build in adopt mode on a clean `dev` switch to `feat/{fid}` instead of refusing, and on a `dev` with uncommitted changes refuse and name the files.
- `dist/commands/workflow/worktrees.js`: Tasks 1 and 4, the compiled copy of those two changes, written by `pnpm build`.
- `.bkit/core/.bkit/workflows.md`: Task 1, § Local gate scripts gains one paragraph on `bkit:worktree:setup`. Task 4, § Worktree Model and § Design Rationale say that a clean `dev` is left for `feat/{fid}` and an unclean one is refused.
- `.bkit/workflows.md`: Tasks 1 and 4, the re-rendered installed copy of those edits.
- `.bkit/core/prompts/bkit-build-plan-tasks.md`: Task 3, one bullet is added to the `**Rules:**` block: "- **Check secrets first:** Before asking for a secret, token or env var, probe direnv for its presence with `direnv exec . sh -c '[ -n "${VAR}" ] && echo set || echo unset'`, and ask only when it prints `unset`. Report names, NEVER values (`Secrets in output`)."
- `.claude/agents/bkit-build-plan-tasks.md`: Task 3, the same bullet in the re-rendered copy.
- `.cursor/agents/bkit-build-plan-tasks.md`: Task 3, the same bullet in the re-rendered copy.
- `.opencode/agents/bkit-build-plan-tasks.md`: Task 3, the same bullet in the re-rendered copy.
- `.codex/agents/bkit-build-plan-tasks.toml`: Task 3, the same bullet in the re-rendered copy.
- `.agents/plugins/bkit/agents/bkit-build-plan-tasks.md`: Task 3, the same bullet in the re-rendered copy.
- `.bkit/instructions.md`: Task 3, in `### check-secrets-first`, `bkit-build-plan-tasks` joins the `- carry:` line and the prompt `verbatim` line, as `pnpm instructions:sync` writes them.
- `.bkit/core/.bkit/prompts.md`: Task 3, the `bkit-build-plan-tasks` row of the subagent behaviour table gains the sentence "Probes direnv for a secret before it logs it as missing."
- `.bkit/prompts.md`: Task 3, the re-rendered installed copy of that sentence.
- `.bkit/version`: Tasks 1, 3 and 4, the `canonicalHashes` entries of `.bkit/workflows.md`, `.bkit/prompts.md` and the `.claude`, `.cursor`, `.opencode` and `.codex` copies of `bkit-build-plan-tasks` take the new hashes.
- `scripts/gate/bkit-text-ceiling.json`: Task 3, `prompts.ceiling` rises from 90062 to 90110 (48 words, the added bullet), with its `reason` naming #1403 and the approval. Under a manager's approval, `managerRaises` also gains `"1403": 48`.

A) Accept — the plan is recorded as accepted, all 15 protected-file changes are approved, and the build moves on
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked
