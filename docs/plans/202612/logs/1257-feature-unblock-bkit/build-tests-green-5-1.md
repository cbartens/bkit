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
| 21 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout" | taken-over | passed |

## Gaps

None.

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

