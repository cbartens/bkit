Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1367-worktree-setup-fails-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "setup removes its own node_modules and repeats the install without CI when pnpm has no terminal" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "setup exits 5 when the repeated install fails too" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "an install with a time limit repeats once inside the same limit" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "an install does not repeat when the worktree has no node_modules" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "setup does not repeat the install when node_modules is a link" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "removing node_modules keeps a file outside the worktree that a link inside it points to" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "an install does not repeat when node_modules cannot be removed" | red | passed |

## Gaps

None.

## Taken over

- Task 5 `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "setup exits 5 when the repeated install fails too" — taken over from Task 1; recorded `red` after the rewrite

  ```diff
     it("setup exits 5 when the repeated install fails too", async () => {
       const f = fixture();
  -    stubPnpmRecordingCi(`${noTty} >&2\nexit 1`);
  +    stubPnpmRecordingCi(`mkdir -p node_modules\n${noTty} >&2\nexit 1`);
       const r = await setup(f.repo, "build", "--worktrees");
       expect(r.code).toBe(5);
       expect(r.json).toMatchObject({ mode: "created", installed: false });
  -    const call = `${wtOf(f)} install --frozen-lockfile`;
  -    expect(installCalls().split("\n")).toEqual([`${call} CI=unset`, `${call} CI=true`]);
  +    expect(installCalls().split("\n")).toEqual([cleanCall(wtOf(f)), cleanCall(wtOf(f))]);
       expect(r.err).toContain("ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY");
     });
  ```

- Task 5 `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "an install with a time limit repeats once inside the same limit" — taken over from Task 1; recorded `red` after the rewrite

  ```diff
     it("an install with a time limit repeats once inside the same limit", () => {
       const wt = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-limit-")));
       dirs.push(wt);
       // The first try uses 2s of the 5s limit; the second needs 4s: more than is
       // left, less than the whole limit.
       stubPnpmRecordingCi(
  -      `[ "\${CI-unset}" = "true" ] && { sleep 4; exit 0; }\nsleep 2\n${noTty}\nexit 1`,
  +      `${repeated()} && { sleep 4; exit 0; }\nmkdir -p node_modules\nsleep 2\n${noTty}\nexit 1`,
       );
       const status = install(wt, () => {}, { timeoutMs: 5000 });
       expect(status).toBe(124);
  -    const call = `${wt} install --frozen-lockfile`;
  -    expect(installCalls().split("\n")).toEqual([`${call} CI=unset`, `${call} CI=true`]);
  +    expect(installCalls().split("\n")).toEqual([cleanCall(wt), cleanCall(wt)]);
       expect(process.env.CI).toBeUndefined();
     });
  ```

