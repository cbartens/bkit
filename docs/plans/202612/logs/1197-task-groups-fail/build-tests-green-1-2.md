Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1197-task-groups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `tests/shell/bkit-graphify-refresh.bats` "refresh --worktree reflects unstaged code edits instead of reverting to HEAD" | red | passed |
| 1 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "lower --worktree updates ceilings from unstaged prompt edits without git add" | vacuous | passed |
| 1 | `tests/shell/bkit-graphify-refresh.bats` "worktree refresh preserves staged defaults and writes only graph documents" | red | passed |
| 1 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "worktree lower preserves staged defaults and refuses increases" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish refuses failing bkit:generate instead of silently landing stale outputs" | red | passed |
| 2 | `.bkit/core/engine/audits/repo/package-json.test.ts` "bkit:generate formats before upgrade and keeps running upgrade when instructions:sync exits non-zero" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish rejects malformed post-generation package for both HEAD workflow shapes" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish bounds generation and records timeout without committing" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "affected normal and takeover tests refresh exactly two graph outputs after existing locks" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish refuses a third output from a successful graph refresh" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish skips an undeclared graph refresh script with Graphify available" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "test graph refresh skips missing Graphify and refuses failed refresh" | red | passed |
| 2 | `.bkit/core/engine/audits/repo/package-json.test.ts` "generate retains lock settings and skips missing Graphify with a notice" | passed-accepted | passed |
| 3 | `scripts/gate/bkit-gate-changed.test.mjs` "planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files" | red | passed |
| 3 | `scripts/gate/bkit-gate-changed.test.mjs` "changed gate executes selected checks and propagates failures" | red | passed |
| 3 | `scripts/gate/bkit-gate-changed.test.mjs` "changed gate skips missing Graphify and avoids unrelated stages" | red | passed |
| 7 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "lower --worktree updates ceilings from unstaged prompt edits without git add" | taken-over | passed |

## Gaps

None.

## Already landed

- Task 2 `.bkit/core/engine/audits/repo/package-json.test.ts` "generate retains lock settings and skips missing Graphify with a notice" — passed at the group's red, and the tests step accepted it: package.json bkit:generate already preserves LOCAL_STACK_LOCK_WAIT_S and skips absent Graphify with its notice.; no red is due

## Taken over

- Task 7 `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "lower --worktree updates ceilings from unstaged prompt edits without git add" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("lower --worktree updates ceilings from unstaged prompt edits without git add", () => {
       const { fx, git } = repoFixture();
       fs.writeFileSync(promptFile(fx, "p1.md"), words(2));
       const index = git("write-tree").out;
       const result = run(["lower", "--worktree"], fx);
       expect(result.status, result.out).toBe(0);
       expect(readRecord(fx).prompts).toEqual({ ceiling: 7, reason: "prompts reason" });
       expect(readRecord(fx).workflows.ceiling).toBe(10);
       expect(readRecord(fx).rules.ceiling).toBe(RULES_WORDS);
       expect(git("write-tree").out).toBe(index);
       expect(git("show", `:${P}/p1.md`).out).toBe(words(5));
     });
  ```


## Unproven

- Task 1 `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "lower --worktree updates ceilings from unstaged prompt edits without git add" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
