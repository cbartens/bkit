Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1197-task-groups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 14 | `scripts/gate/bkit-gate-changed.test.mjs` "planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/context.test.ts` "briefText budgets Documentation Updates within BRIEF_WORK_WARN_BYTES without starving Reuse Inventory" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/context.test.ts` "briefText matches trailing tasks in Oxford-comma Documentation Updates lists" | red | passed |
| 17 | `tests/shell/bkit-graphify-refresh.bats` "refresh --worktree cleans up its scratch index and prints its error when snapshotting fails" | red | passed |
| 18 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "lower --worktree refuses before counting while a prompt file is unmerged" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 18 `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "lower --worktree refuses before counting while a prompt file is unmerged" — taken over from Task 12; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("lower --worktree refuses before counting while a prompt file is unmerged", () => {
       const fx = makeFixture({ "a.md": 10 }, { "p1.md": 30 });
       const git = gitIn(fx);
       expect(git("init", "-q", "-b", "main").status).toBe(0);
       expect(git("add", "-A").status).toBe(0);
       expect(git("commit", "-q", "-m", "baseline").status).toBe(0);
       expect(git("branch", "b").status).toBe(0);
       fs.writeFileSync(promptFile(fx, "p1.md"), "alpha beta\n");
       expect(git("commit", "-q", "-am", "main side").status).toBe(0);
       expect(git("checkout", "-q", "b").status).toBe(0);
       fs.writeFileSync(promptFile(fx, "p1.md"), "gamma delta\n");
       expect(git("commit", "-q", "-am", "b side").status).toBe(0);
       expect(git("checkout", "-q", "main").status).toBe(0);
       expect(git("merge", "-q", "--no-edit", "b").status).not.toBe(0);
       const unmerged = git("diff", "--name-only", "--diff-filter=U").out.trim().split("\n");
       expect(unmerged).toEqual([`${P}/p1.md`]);
       const before = fs.readFileSync(fx.record);
       const r = run(["lower", "--worktree"], fx);
       expect(r.status).toBe(1);
       expect(r.out).toContain("still unmerged");
       expect(fs.readFileSync(fx.record).equals(before)).toBe(true);
  +
  +    // Also refuse when both a prompt file and the ceiling record are in conflict.
  +    const fx2 = makeFixture({ "a.md": 10 }, { "p1.md": 30 });
  +    const git2 = gitIn(fx2);
  +    expect(git2("init", "-q", "-b", "main").status).toBe(0);
  +    expect(git2("add", "-A").status).toBe(0);
  +    expect(git2("commit", "-q", "-m", "baseline").status).toBe(0);
  +    expect(git2("branch", "b").status).toBe(0);
  +    fs.writeFileSync(promptFile(fx2, "p1.md"), "alpha beta\n");
  +    fs.writeFileSync(
  +      fx2.record,
  +      `${JSON.stringify({ workflows: { ceiling: 10, reason: "main" }, prompts: { ceiling: 30, reason: "main" } }, null, 2)}\n`,
  +    );
  +    expect(git2("commit", "-q", "-am", "main side").status).toBe(0);
  +    expect(git2("checkout", "-q", "b").status).toBe(0);
  +    fs.writeFileSync(promptFile(fx2, "p1.md"), "gamma delta\n");
  +    fs.writeFileSync(
  +      fx2.record,
  +      `${JSON.stringify({ workflows: { ceiling: 10, reason: "b" }, prompts: { ceiling: 30, reason: "b" } }, null, 2)}\n`,
  +    );
  +    expect(git2("commit", "-q", "-am", "b side").status).toBe(0);
  +    expect(git2("checkout", "-q", "main").status).toBe(0);
  +    expect(git2("merge", "-q", "--no-edit", "b").status).not.toBe(0);
  +    const before2 = fs.readFileSync(fx2.record);
  +    const r2 = run(["lower", "--worktree"], fx2);
  +    expect(r2.status).toBe(1);
  +    expect(r2.out).toContain("still unmerged");
  +    expect(fs.readFileSync(fx2.record).equals(before2)).toBe(true);
     });
  ```

