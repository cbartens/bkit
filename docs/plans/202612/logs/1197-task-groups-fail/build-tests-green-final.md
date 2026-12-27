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
| 4 | `.bkit/core/engine/commands/workflow/context.test.ts` "briefText includes matching Documentation Updates rows for the group's open tasks" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/context.test.ts` "briefText omits missing or unmatched Documentation Updates" | passed-accepted | passed |
| 4 | `.bkit/core/engine/commands/workflow/context.test.ts` "briefText excludes documentation belonging only to closed tasks or other groups" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build-plan-verify notes adversarial-only bypass spellings outside DONE WHEN instead of blocking" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan-verify and plan-tests prompts keep the Fixable entry line and the wording restored after Task 6" | red | passed |
| 9 | `.bkit/core/engine/audits/repo/package-json.test.ts` "bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes" | red | passed |
| 12 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "lower --worktree refuses before counting while a prompt file is unmerged" | red | passed |
| 13 | `scripts/gate/bkit-gate-changed.test.mjs` "planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it" | red | passed |
| 20 | `.bkit/core/engine/audits/repo/package-json.test.ts` "bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist" | taken-over | passed |
| 14 | `scripts/gate/bkit-gate-changed.test.mjs` "planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/context.test.ts` "briefText budgets Documentation Updates within BRIEF_WORK_WARN_BYTES without starving Reuse Inventory" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/context.test.ts` "briefText matches trailing tasks in Oxford-comma Documentation Updates lists" | red | passed |
| 17 | `tests/shell/bkit-graphify-refresh.bats` "refresh --worktree cleans up its scratch index and prints its error when snapshotting fails" | red | passed |
| 18 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "lower --worktree refuses before counting while a prompt file is unmerged" | taken-over | passed |
| 21 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish refuses a third output from a successful graph refresh" | taken-over | passed |
| 19 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes" | passed-accepted | passed |
| 22 | `tests/shell/bkit-graphify-refresh.bats` "refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched" | red | passed |
| 23 | `scripts/gate/bkit-gate-changed.test.mjs` "planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md" | red | passed |
| 24 | `scripts/gate/bkit-gate-changed.test.mjs` "planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs" | red | passed |

## Gaps

None.

## Already landed

- Task 2 `.bkit/core/engine/audits/repo/package-json.test.ts` "generate retains lock settings and skips missing Graphify with a notice" — passed at the group's red, and the tests step accepted it: package.json bkit:generate already preserves LOCAL_STACK_LOCK_WAIT_S and skips absent Graphify with its notice.; no red is due
- Task 4 `.bkit/core/engine/commands/workflow/context.test.ts` "briefText omits missing or unmatched Documentation Updates" — passed at the group's red, and the tests step accepted it: the current brief emits no Documentation Updates subsection at all, so the omission already holds; the test still guards the code step against an empty subsection; no red is due
- Task 19 `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes" — passed at the group's red, and the tests step accepted it: already satisfied by Task 11 implementation in `.bkit/core/engine/commands/workflow/steps.ts` (`packageParseProblem` at line 1352 and post-generation refusal/restore at line 2195); no red is due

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

- Task 20 `.bkit/core/engine/audits/repo/package-json.test.ts` "bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist" — taken over from Task 9; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist", () => {
       const { result, calls } = generationFixture(false, false);
       expect(result.status, result.stdout + result.stderr).toBe(0);
  -    const prettierCore = calls.findLastIndex((line) =>
  -      /(?:prettier.*--write|^--write).*\.bkit\/core(?:\s|$)|^format$/.test(line),
  +    const prettierCorePattern = /(?:prettier.*--write|^--write).*\.bkit\/core(?:\s|$)|^format$/;
  +    const prettierCore = Math.max(
  +      -1,
  +      ...calls
  +        .map((line, index) => ({ line, index }))
  +        .filter(({ line }) => prettierCorePattern.test(line))
  +        .map(({ index }) => index),
       );
       const lastBuild = calls.lastIndexOf("build");
       const upgrade = calls.findIndex((line) => line.startsWith("bkit upgrade"));
       expect(prettierCore, calls.join("\n")).toBeGreaterThanOrEqual(0);
       expect(lastBuild, calls.join("\n")).toBeGreaterThan(prettierCore);
       expect(upgrade, calls.join("\n")).toBeGreaterThan(prettierCore);
     });
  ```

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

- Task 21 `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish refuses a third output from a successful graph refresh" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("steps finish refuses a third output from a successful graph refresh", async () => {
       const fx = graphFinishFixture({ extra: "unexpected.txt" });
       const result = await fx.finish();
       expect(fx.calls()).toEqual(["refresh"]);
       expect(fs.readFileSync(path.join(fx.cwd, "docs/capabilities.md"), "utf-8")).toBe(
  -      "new capabilities\n",
  +      "old capabilities\n",
       );
  -    expect(fs.readFileSync(path.join(fx.cwd, "DETAILS.md"), "utf-8")).toBe("new details\n");
  +    expect(fs.readFileSync(path.join(fx.cwd, "DETAILS.md"), "utf-8")).toBe("old details\n");
       expect(fs.readFileSync(path.join(fx.cwd, "unexpected.txt"), "utf-8")).toBe("unexpected\n");
       expect(result.code).not.toBe(0);
       expect(result.err).toContain("unexpected.txt");
       expect(git(fx.cwd, "rev-parse", "HEAD")).toBe(fx.head);
     });
  ```


## Unproven

- Task 1 `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "lower --worktree updates ceilings from unstaged prompt edits without git add" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
