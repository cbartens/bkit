Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1003-ship-merge-gate-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/counters.test.ts` "routeShipMergeAttempt matches ship.merge frozen limits, grants, extraAttempts, and headless ask suppression" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/runs.test.ts` "runs gate emits next, nextStep, and limitNext for merge, step-3, step-9, regenerate, ask, and failure across all exit codes" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/runs.test.ts` "runs gate prints next ask for every used-up limit with mergeAsk false when ask is off or headless" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/runs.test.ts` "exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/runs.test.ts` "runs revalidate exit 21 emits next and limitNext against ship.merge limit" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/prs.test.ts` "prs merge --ship-retry --file emits next and limitNext for merged, revalidate, integrate, ask, and failure" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/prs.test.ts` "prs merge --ship-retry counts the pending attempt and allowance-granted rows against ship.merge" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/prs.test.ts` "prs merge --ship-retry prints reconcileRequired and gate-refusal on revalidate, and next null on exit 80" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "Step 10 routes via runs gate and prs merge next output with zero counters route MERGE_ATTEMPT blocks and fewer than 34 condition lines" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "routes stale bases and refused merges through the bounded integration or validation loop" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "routes late revalidation code and gate seventeen through reconciliation before merge" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "F5: gate code 11 (poll) routes to Step 9 alongside codes 10 and 14" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "Step 10 holds /bkit-debug {FID} as NEXT_STEP on every red-run route to the Failure Path or the Merge Question, and on no other" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` "bounds the re-entry by bkit.workflows.ship.merge through the printed next route, never a local value" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` "one count covers refusals and failed merges: the workflow holds no routing block of its own" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "MERGE_ATTEMPT is granted via counters grant and routed by the engine" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/runs.test.ts` "exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row" | taken-over | passed |
| 6 | `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` "one count covers refusals and failed merges: the workflow holds no routing block of its own" | taken-over | passed |
| 7 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "Step 10 fails a prs merge result only on its always-printed fields, and holds the limit fields only when printed" | red | passed |

## Gaps

None.

## Taken over

- Task 6 `.bkit/core/engine/commands/workflow/runs.test.ts` "exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row", async () => {
       env({ BKIT_RUNTIME: "LOCAL" });
       const file = mergeLog();
       const before = fs.readFileSync(file, "utf-8");
       prThenFixtureGh(null);
       let r = await gate(tmp(), "--pr=7", ...recording(file));
       expect(r.code).toBe(20);
       expect(r.json).toMatchObject({ next: "failure", nextStep: null, limitNext: null });
       expect(fs.readFileSync(file, "utf-8")).toBe(before);
   
       const revalidate = () =>
         cli(tmp(), [
           "revalidate",
           "--pr=7",
           "--branch=feat/7-x",
           "--month=202610",
           "--fid=7-x",
           "--repo=example/example",
           "--entry-head=a",
           "--code-head=a",
           `--file=${file}`,
         ]);
       fakeGhBin({ "pr-view": "EXIT:4" });
       r = await revalidate();
       expect(r.code).toBe(80);
       expect(r.json).toMatchObject({ next: null });
  -    fakeGhBin({
  -      "pr-view": JSON.stringify(openPr({ headRefOid: "moved-head" })),
  -      "repo-view": "example/example",
  -      "run-list": "EXIT:4",
  -    });
  +    // A `gh` that answers the PR query once and is gone when the probe polls.
  +    const vanishing = tmp("bkit-vanishing-gh-");
  +    const script = path.join(vanishing, "response.sh");
  +    fs.writeFileSync(
  +      script,
  +      [
  +        "#!/bin/sh",
  +        '[ "$1 $2" = "pr view" ] || exit 1',
  +        `/bin/rm "${vanishing}/gh"`,
  +        `printf '%s' '${JSON.stringify(openPr({ headRefOid: "moved-head" }))}'`,
  +      ].join("\n"),
  +    );
  +    fs.symlinkSync(FIXTURE_GH, path.join(vanishing, "gh"));
  +    // The fixture `gh` starts through `env bash`.
  +    fs.symlinkSync("/bin/bash", path.join(vanishing, "bash"));
  +    env({ PATH: vanishing, BKIT_FAKE_TOOL_SCRIPT: script });
       r = await revalidate();
       expect(r.code).toBe(80);
  -    expect(r.json).toMatchObject({ next: null });
  +    expect(r.json).toMatchObject({ next: null, revalidated: true });
   
       env({ PATH: tmp() });
       for (const args of [["--head=green-capstone"], ["--pr=7"]]) {
         r = await gate(tmp(), ...args, ...recording(file));
         expect(r.code, args[0]).toBe(80);
         expect(r.json, args[0]).toMatchObject({ next: null });
       }
       expect(fs.readFileSync(file, "utf-8")).toBe(before);
     });
  ```

- Task 6 `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` "one count covers refusals and failed merges: the workflow holds no routing block of its own" — taken over from Task 4; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("one count covers refusals and failed merges: the workflow holds no routing block of its own", () => {
       // Both row types are counted by `routeShipMergeAttempt` (counters.test.ts).
       const blocks = fences(shipMd).filter((f) =>
         /"\{BKIT\}" counters route --name=MERGE_ATTEMPT\b/.test(f),
       );
       expect(blocks, "MERGE_ATTEMPT routing blocks").toEqual([]);
       // Every call that can refuse hands the engine the log it counts from.
  -    for (const [command, flag, count] of [
  -      [/"\{BKIT\}" runs revalidate\b/, '--file="{STATUS}"', 1],
  -      [/"\{BKIT\}" runs gate\b/, '--record="{STATUS}"', 2],
  -      [/"\{BKIT\}" prs merge\b/, '--file="{STATUS}"', 2],
  +    const gate = /"\{BKIT\}" runs gate\b/;
  +    for (const [source, command, flag, count] of [
  +      [shipMd, /"\{BKIT\}" runs revalidate\b/, '--file="{STATUS}"', 1],
  +      [step10, gate, '--record="{STATUS}"', 2],
  +      [shipMd, /"\{BKIT\}" prs merge\b/, '--file="{STATUS}"', 2],
       ] as const) {
  -      const calls = fences(shipMd).filter((f) => command.test(f));
  +      const calls = fences(source).filter((f) => command.test(f));
         expect(calls, String(command)).toHaveLength(count);
         for (const call of calls) expect(call).toContain(flag);
       }
  +    // The one gate call outside Step 10 reads the squash commit's CI after the merge.
  +    const outside = fences(shipMd)
  +      .filter((f) => gate.test(f))
  +      .filter((f) => !fences(step10).includes(f));
  +    expect(outside, "runs gate outside Step 10").toHaveLength(1);
  +    expect(outside[0]).toContain("--capstone-only");
  +    expect(outside[0]).toContain('--record="{STATUS}"');
       expect(shipMd).not.toMatch(/MERGE_ATTEMPT=\$|\bjq\b[^\n]*ship-gate-refusal/);
     });
  ```

