Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1257-feature-unblock-bkit-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "resolveFeatureWorktree falls back to .worktrees/{fid} when no linked worktree holds the branch" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup refuses to adopt a dirty detached-HEAD linked worktree" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/runtime.test.ts` "runtime detect reports the registered linked worktree holding feat/{fid} when outside .worktrees" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/locks.test.ts` "liveReason reads status.jsonl from a registered linked worktree outside .worktrees" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "failState aborts an in-progress rebase in a registered linked worktree outside .worktrees" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/branches.test.ts` "land detects uncommitted work in a registered linked worktree outside .worktrees" | red | passed |
| 4 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advises when Codex config sets sandbox_mode = "workspace-write" without a .git-writable permission profile" | red | passed |
| 4 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advises when Codex config sets both sandbox_mode and default_permissions" | red | passed |
| 4 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "emits no sandbox advisory when Codex config uses default_permissions with ".git" = "write" and no sandbox_mode" | passed-accepted | passed |
| 4 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "emits no sandbox advisory when Codex config sets sandbox_mode = "danger-full-access"" | passed-accepted | passed |
| 6 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup does not hijack a clean detached linked worktree inside .worktrees for another feature" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/runtime.test.ts` "resolveFeatureWorktree ignores a prunable or replaced linked worktree belonging to another repository" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "failState does not abort a rebase in an unrelated repository at a stale worktree path" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation" | red | passed |
| 10 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advisory for Codex workspace-write keeps .git/config writable and notes the .git/config caveat" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid}" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "resolveFeatureWorktree ignores a prunable worktree whose directory was deleted on disk" | passed-accepted | passed |
| 13 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable" | red | passed |
| 14 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advisory for Codex sandbox keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid}" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid}" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in" | red | passed |
| 16 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advisory for Codex sandbox names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees" | red | passed |
| 18 | `.bkit/core/engine/commands/lib.test.ts` "statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it" | red | passed |
| 19 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advisory for Codex sandbox states the guardrail limit on .git/config without claiming bkit guardrails protect it" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout" | taken-over | passed |
| 20 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advisory for Codex sandbox names ~/.codex/bkit.config.toml for --profile bkit opt-in" | passed-accepted | passed |
| 20 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in" | passed-accepted | passed |

## Gaps

None.

## Already landed

- Task 4 `.bkit/core/engine/checks/after/host-permissions.test.ts` "emits no sandbox advisory when Codex config uses default_permissions with ".git" = "write" and no sandbox_mode" — passed at the group's red, and the tests step accepted it: alignmentFindings in .bkit/core/engine/checks/after/host-permissions.ts does not emit any Codex sandbox advisory yet, so detectUserHostSettings returns []; no red is due
- Task 4 `.bkit/core/engine/checks/after/host-permissions.test.ts` "emits no sandbox advisory when Codex config sets sandbox_mode = "danger-full-access"" — passed at the group's red, and the tests step accepted it: alignmentFindings in .bkit/core/engine/checks/after/host-permissions.ts does not emit any Codex sandbox advisory yet, so detectUserHostSettings returns []; no red is due
- Task 13 `.bkit/core/engine/commands/workflow/worktrees.test.ts` "resolveFeatureWorktree ignores a prunable worktree whose directory was deleted on disk" — passed at the group's red, and the tests step accepted it: parseWorktreeHolding in .bkit/core/engine/commands/workflow/runtime.ts:254 already skips stanzas marked prunable (landed in Task 9); no red is due
- Task 20 `.bkit/core/engine/checks/after/host-permissions.test.ts` "advisory for Codex sandbox names ~/.codex/bkit.config.toml for --profile bkit opt-in" — passed at the group's red, and the tests step accepted it: Task 16 already updated alignmentFindings in .bkit/core/engine/checks/after/host-permissions.ts:277,283 to keep network.enabled = true and instruct operators to put default_permissions = "bkit" and [permissions.bkit] in ~/.codex/bkit.config.toml and run codex --profile bkit (or configure .codex/config.toml per repository).; no red is due
- Task 20 `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in" — passed at the group's red, and the tests step accepted it: Task 16 already updated CODEX_WORKTREE_GUIDANCE in .bkit/core/engine/commands/workflow/worktrees.ts:410-422 to keep network.enabled = true and instruct operators to put default_permissions = "bkit" and [permissions.bkit] in ~/.codex/bkit.config.toml and run codex --profile bkit (or configure .codex/config.toml per repository).; no red is due

## Taken over

- Task 21 `.bkit/core/engine/commands/workflow/status.test.ts` "status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout" — taken over from Task 18; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout", async () => {
       const git = (cwd: string, ...args: string[]) => {
         const res = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
           cwd,
           encoding: "utf-8",
         });
         expect(res.status, res.stderr).toBe(0);
       };
       const root = tmp();
       git(root, "init", "-q", "-b", "dev");
       fs.writeFileSync(path.join(root, "README.md"), "init\n");
       git(root, "add", "README.md");
       git(root, "commit", "-qm", "init");
   
       const host = path.join(tmp(), "wt");
       git(root, "worktree", "add", "-q", "-b", "feat/7-host", host);
       const statusPath = path.join(host, "docs", "plans", "202610", "logs", "7-host", "status.jsonl");
       fs.mkdirSync(path.dirname(statusPath), { recursive: true });
       fs.writeFileSync(
         statusPath,
         [
           started("debug", "2026-10-01T00:00:00Z"),
  +        { type: "workflow-done", workflow: "debug", at: "2026-10-01T00:01:00Z" },
  +        started("debug", "2026-10-01T00:02:00Z"),
  +        { type: "workflow-done", workflow: "debug", at: "2026-10-01T00:03:00Z" },
  +        started("debug", "2026-10-01T00:04:00Z"),
           {
             type: "workflow-meta",
             workflow: "debug",
  -          at: "2026-10-01T00:01:00Z",
  +          at: "2026-10-01T00:05:00Z",
             debugMode: "SOAK",
  -          debugAttempt: 3,
           },
         ]
           .map((row) => JSON.stringify(row))
           .join("\n") + "\n",
       );
   
       const prompt = path.join(tmp(), "prompt.txt");
       fs.writeFileSync(prompt, "debug 7-host\n");
   
       const r = await run(
         [...base, "--workflow=debug", "--fid=7-host", "--month=202610", `--prompt-file=${prompt}`],
         root,
       );
       expect(r.code, r.err).toBe(0);
       expect(r.json).toMatchObject({ debugAttempt: 3, debugMode: "SOAK" });
     });
  ```

