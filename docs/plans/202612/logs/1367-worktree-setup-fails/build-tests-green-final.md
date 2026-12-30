Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1367-worktree-setup-fails-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "setup exits 5 when the repeated install fails too" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "reports a failed install with its own exit code, after the worktree is ready" | passed-accepted | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "an install with a time limit repeats once inside the same limit" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "setup removes its own node_modules and repeats the install without CI when pnpm has no terminal" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "setup exits 5 when the repeated install fails too" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "an install with a time limit repeats once inside the same limit" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "an install does not repeat when the worktree has no node_modules" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "setup does not repeat the install when node_modules is a link" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "removing node_modules keeps a file outside the worktree that a link inside it points to" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "an install does not repeat when node_modules cannot be removed" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "an install does not repeat when a package's node_modules is a link to a folder outside the worktree" | no row | not passed |

## Gaps

- Task 7 `not-green` — the named test "an install does not repeat when a package's node_modules is a link to a folder outside the worktree" did not run; the report holds "ship feature reconciliation wiring > reconciles cloud and laptop feature commits through the command boundary", "ship feature reconciliation wiring > keeps a newer remote feature tip while closing the landed local tip", "bkit worktrees setup — mint (create) > cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev", "bkit worktrees setup — mint (create) > cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead", "bkit worktrees setup — mint (create) > cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so", … — Fixable: true — log: TASK 7: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `an install does not repeat when a package's node_modules is a link to a folder outside the worktree` — not-green — Fixable: true

## Test exceptions

- Task 7 — honoured; cleared the red for `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "an install does not repeat when a package's node_modules is a link to a folder outside the worktree"

## Already landed

- Task 1 `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "reports a failed install with its own exit code, after the worktree is ready" — passed at the group's red, and the tests step accepted it: install() in worktrees.ts runs the package manager once today, so the added one-install check already holds; it guards against repeating on other errors; no red is due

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


## Runner output — `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`

```
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 3543ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 2425ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 2586ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 2497ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 2662ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 2517ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 2331ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 2107ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1515ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 2013ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 672ms
     ✓ leaves a clean worktree's history alone 1667ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 3378ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 4547ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 4513ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 4805ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 3450ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2586ms
     ✓ does not mark a resumed worktree it did not create 1274ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 1067ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 979ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 926ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 895ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 765ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 930ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 2071ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 3106ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1908ms

 Test Files  1 passed (1)
      Tests  124 passed (124)
   Start at  12:01:24
   Duration  355.33s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-if97Dh/junit.xml
```
