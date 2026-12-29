Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1135-keep-next-labels-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 7 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build Failure Path re-runs workflows fail without --next-step on exit 6" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "close next-label writes carry a current label snapshot for the fallback" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail before the lock keeps the waiting next label" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail adds next:debug only when --next-step targets /bkit-debug" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/issues.test.ts` "auto failure uses issues labels and preserves unrelated labels without next:debug" | red | passed |
| 9 | `.bkit/core/engine/tools/instructions.test.ts` "update-tracker keeps the waiting next label on a failed issue" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "fail --post prints the rule delta and no full set after a failed label read" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/issues.test.ts` "issues labels --write --phase=merged prints the rule delta and no full set after a failed read" | red | passed |
| 10 | `.bkit/core/engine/tools/instructions.test.ts` "workflow-labels-transition fallback applies the delta to one MCP read, else the Step 1 snapshot" | red | passed |

## Gaps

None.

## Taken over

- Task 9 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail adds next:debug only when --next-step targets /bkit-debug" — taken over from Task 2; recorded `red` after the rewrite

  ```diff
     it("workflows fail adds next:debug only when --next-step targets /bkit-debug", async () => {
       const cwd = repo();
       for (const workflow of ["design", "plan", "build", "debug", "ship"]) {
         for (const [target, expected] of [
  -        [[], []],
  -        [["--next-step="], []],
  -        [["--next-step=/bkit-build 12"], []],
  -        [["--next-step=/bkit-debugger 12"], []],
  -        [["--next-step=/bkit-debug-more 12"], []],
  -        [["--next-step=/bkit-debug"], ["next:debug"]],
  -        [["--next-step=/bkit-debug 12"], ["next:debug"]],
  +        [[], ["next:ship", "bkit:failed"]],
  +        [["--next-step="], ["next:ship", "bkit:failed"]],
  +        [["--next-step=/bkit-build 12"], ["next:ship", "bkit:failed"]],
  +        [["--next-step=/bkit-debugger 12"], ["next:ship", "bkit:failed"]],
  +        [["--next-step=/bkit-debug-more 12"], ["next:ship", "bkit:failed"]],
  +        [["--next-step=/bkit-debug"], ["bkit:failed", "next:debug"]],
  +        [["--next-step=/bkit-debug 12"], ["bkit:failed", "next:debug"]],
         ] as const) {
           const result = await run(
             cwd,
             wf(
               "fail",
               workflow,
               `--label=bkit:${workflow}`,
               "--label=bkit:auto",
               "--label=customer",
               "--label=next:ship",
               ...target,
             ),
           );
           expect(result.code, `${workflow} ${target.join(" ")}`).toBe(0);
  -        expect(result.json.labels).toEqual([
  +        expect(result.json.labels, `${workflow} ${target.join(" ")}`).toEqual([
             `bkit:${workflow}`,
             "bkit:auto",
             "customer",
  -          "bkit:failed",
             ...expected,
           ]);
         }
       }
  +    // A run that took its lock and fails for a non-debug reason still clears the queue label.
  +    const started = await run(cwd, wf("start", "build"));
  +    const locked = await run(
  +      cwd,
  +      wf(
  +        "fail",
  +        "build",
  +        `--month=${M}`,
  +        `--token=${started.json.lock.token}`,
  +        "--label=bkit:build",
  +        "--label=next:ship",
  +      ),
  +    );
  +    expect(locked.code, locked.err).toBe(0);
  +    expect(locked.json.labels).toEqual(["bkit:build", "bkit:failed"]);
     });
  ```

- Task 9 `.bkit/core/engine/commands/workflow/issues.test.ts` "auto failure uses issues labels and preserves unrelated labels without next:debug" — taken over from Task 2; recorded `red` after the rewrite

  ```diff
     it("auto failure uses issues labels and preserves unrelated labels without next:debug", async () => {
       const cwd = dir({ tracker: { default: "linear" } });
       const key = process.env.BKIT_LINEAR_API_KEY;
       process.env.BKIT_LINEAR_API_KEY = "test-key";
       const calls: Array<{ query: string; variables: { input?: Record<string, unknown> } }> = [];
       const current = ["customer", "bkit:plan", "bkit:auto", "next:build"];
       const answers = [
         { data: { issue: { labels: { nodes: current.map((name) => ({ name })) } } } },
         {
           data: {
             issue: {
               id: "issue",
               team: { id: "team", states: { nodes: [{ id: "review", name: "In Review" }] } },
             },
             issueLabels: {
               nodes: ["bkit:failed", "next:build"].map((name) => ({ id: name, name, team: null })),
             },
           },
         },
         { data: { issueUpdate: { success: true } } },
         { data: { issueUpdate: { success: true } } },
       ];
       vi.stubGlobal(
         "fetch",
         vi.fn(async (_url: string, init: RequestInit) => {
           calls.push(JSON.parse(String(init.body)));
           return new Response(JSON.stringify(answers.shift()));
         }),
       );
       try {
         const result = await run(cwd, [
           "issues",
           "labels",
           "--write",
           "--failed=on",
           "--issue=ENG-4",
         ]);
         expect(result.code, result.err).toBe(0);
         expect(result.json.tracker).toMatchObject({ done: true });
  -      expect(result.json.labels).toEqual(["customer", "bkit:plan", "bkit:auto", "bkit:failed"]);
  -      expect(calls[2]!.variables.input).toEqual({
  -        addedLabelIds: ["bkit:failed"],
  -        removedLabelIds: ["next:build"],
  -      });
  +      expect(result.json.labels).toEqual([
  +        "customer",
  +        "bkit:plan",
  +        "bkit:auto",
  +        "next:build",
  +        "bkit:failed",
  +      ]);
  +      expect(calls[2]!.variables.input?.addedLabelIds).toEqual(["bkit:failed"]);
  +      expect(JSON.stringify(calls[2]!.variables.input)).not.toContain("next:build");
         expect(calls[3]!.variables.input).toEqual({ stateId: "review" });
       } finally {
         vi.unstubAllGlobals();
         restoreQueueEnvironment("BKIT_LINEAR_API_KEY", key);
       }
     });
  ```

