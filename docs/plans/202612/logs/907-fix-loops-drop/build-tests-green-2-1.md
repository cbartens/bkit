Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/907-fix-loops-drop-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly" | taken-over | passed |
| 7 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "workflows pass Repeat tests without Strategy, --strategy, or --require=strategy" | taken-over | passed |
| 8 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "buildBlock omits strategy from gapsRemediate entries" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 6 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly", async () => {
       const { root, logs } = checkout();
       const status = path.join(logs, "status.jsonl");
       fs.writeFileSync(
         status,
         [
           { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
           {
             type: "step-done",
             workflow: "build",
             step: "build-plan-verify",
             status: "DONE",
             at: "2026-10-01T00:10:00Z",
             parentSha: "a".repeat(40),
             artifacts: [],
             group: 1,
             attempt: 1,
             verdict: "FAIL",
             failures: 4,
           },
           {
             type: "step-done",
             workflow: "build",
             step: "build-plan-verify",
             status: "DONE",
             at: "2026-10-01T00:20:00Z",
             parentSha: "a".repeat(40),
             artifacts: [],
             group: 1,
             attempt: 2,
             verdict: "FAIL",
             failures: 4,
           },
         ]
           .map((r) => JSON.stringify(r))
           .join("\n") + "\n",
       );
       const out = path.join(logs, "build-decision-verify-1-2.md");
  -    fs.writeFileSync(out, "# Decision Pause\n\nGate: verify\nFrom: build-plan-verify\n");
  +    fs.writeFileSync(
  +      out,
  +      [
  +        "Question: VERIFY_GAPS",
  +        "From: verify",
  +        "Pause step: 8",
  +        "Plan: docs/plans/202610/7-x-plan.md",
  +        "Group: 1",
  +        "Verify attempt: 2",
  +        "",
  +        "**Q2 — Verify gap:** Keep it?",
  +        "A) Accept — the item is recorded as accepted and the build moves on",
  +        "B) Fix now — one more fix round runs before the build moves on",
  +        "Recommended: A) Accept — step 1: already handled",
  +        "Default if unanswered: A) Accept",
  +        "",
  +      ].join("\n"),
  +    );
   
       const counted = await run(
         [
           "decisions",
           "counts",
           `--decision=${out}`,
           "--loop=verify",
           `--file=${status}`,
           "--group=1",
           "--attempt=2",
           "--max=2",
         ],
         root,
       );
       expect(counted.code).toBe(0);
       const rows = fs
         .readFileSync(status, "utf-8")
         .trim()
         .split("\n")
         .map((l) => JSON.parse(l) as Record<string, unknown>);
       const countsEntry = rows.find((r) => r.type === "decision-counts") as {
         loop?: { progress?: Record<string, unknown> };
       };
       expect(countsEntry?.loop?.progress).toBeDefined();
       expect("lastStrategy" in countsEntry.loop!.progress!).toBe(false);
       expect("nextStrategy" in countsEntry.loop!.progress!).toBe(false);
       expect("finalSpent" in countsEntry.loop!.progress!).toBe(false);
       const shown = (counted.json.show as string[]).join("\n");
       expect(shown).toContain("## Progress");
       expect(shown).not.toContain("Strategy:");
   
       // Legacy decision-counts rows carrying strategy fields still render cleanly without a Strategy: line.
       const legacy = checkout();
       const legacyDecision = path.join(legacy.logs, "build-decision-verify-1-3.md");
       fs.writeFileSync(
         legacyDecision,
         [
  -        "# Decision Pause",
  -        "",
  -        "Gate: verify",
  -        "From: build-plan-verify",
  -        "",
  -        "## Q2 — Legacy check",
  -        "",
  -        "Accept legacy row?",
  -        "",
  -        "- **A) Accept** — keep it",
  -        "- **B) Fix now** — change it",
  +        "Question: VERIFY_GAPS",
  +        "From: verify",
  +        "Pause step: 8",
  +        "Plan: docs/plans/202610/7-x-plan.md",
  +        "Group: 1",
  +        "Verify attempt: 2",
           "",
  -        "Recommended: A) Accept — already handled",
  +        "**Q2 — Legacy check:** Accept legacy row?",
  +        "A) Accept — the item is recorded as accepted and the build moves on",
  +        "B) Fix now — one more fix round runs before the build moves on",
  +        "Recommended: A) Accept — step 1: already handled",
           "Default if unanswered: A) Accept",
           "",
         ].join("\n"),
       );
       fs.writeFileSync(
         path.join(legacy.logs, "status.jsonl"),
         [
           { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
           {
             type: "decision-counts",
             at: "2026-10-01T00:25:00Z",
             file: path.relative(legacy.root, legacyDecision),
             loop: {
               title: "Verify",
               question: "decide the items below instead of another round? No progress.",
               options: ["Try again", "Decide"],
               recommended: "Decide",
               reason: "no progress",
               step: 3,
               attempt: 2,
               max: 2,
               progress: {
                 problems: "4 → 4",
                 codeChanged: false,
                 lastStrategy: "PIVOT",
                 nextStrategy: "FINAL",
                 finalSpent: true,
                 minutesPerRound: 10,
                 trend: "stuck",
               },
             },
           },
         ]
           .map((r) => JSON.stringify(r))
           .join("\n") + "\n",
       );
       const checked = await run(["decisions", "check", `--file=${legacyDecision}`], legacy.root);
       expect(checked.code).toBe(0);
       const legacyShown = (checked.json.show as string[]).join("\n");
       expect(legacyShown).toContain("## Progress");
       expect(legacyShown).not.toContain("Strategy:");
     });
  ```

- Task 7 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "workflows pass Repeat tests without Strategy, --strategy, or --require=strategy" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("workflows pass Repeat tests without Strategy, --strategy, or --require=strategy", () => {
       for (const phase of PHASES) {
         const text = workflow(phase);
         expect(text, phase).not.toContain("--require=strategy");
         expect(text, phase).not.toContain("--strategy");
         expect(text, phase).not.toContain("nextStrategy");
         expect(text, phase).not.toContain("`Strategy`");
         expect(text, phase).not.toContain("{STRATEGY}");
         expect(text, phase).not.toMatch(/`strategy`\s*\(`?STANDARD\|PIVOT\|FINAL`?\)/);
       }
   
       const build = workflow("build");
       const debug = workflow("debug");
       const routeSites: Array<[string, string]> = [
         ["build-plan-gaps-remediate", build],
         ["build-plan-gaps-remediate-holistic", build],
         ["build-failure-diagnose", build],
         ["debug-failure-diagnose", debug],
       ];
       for (const [step, text] of routeSites) {
         const idx = text.indexOf(`--step=${step}`);
         expect(idx, step).toBeGreaterThan(-1);
  -      const window = text.slice(idx, idx + 1500);
  +      const window = text.slice(idx, idx + 4500);
         expect(window, step).toContain("repeatTests");
         expect(window, step).toContain("REPEAT_TESTS");
         expect(window, step).toContain("Repeat tests");
       }
   
       const step13 = section(build, /Step 13 — Failure Diagnose/);
       expect(step13).toContain("build-failure-diagnose-*.md");
       expect(step13).toContain("build-failure-remediate-*-log.md");
     });
  ```

- Task 8 `.bkit/core/engine/commands/workflow/run-facts.test.ts` "buildBlock omits strategy from gapsRemediate entries" — taken over from Task 4; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("buildBlock omits strategy from gapsRemediate entries", () => {
       const rows: Row[] = [
         { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
         {
           type: "step-done",
           workflow: "build",
           step: "build-plan-gaps-remediate",
           status: "DONE",
           at: "2026-10-01T00:05:00Z",
           parentSha: "a".repeat(40),
           artifacts: [],
           group: 1,
           attempt: 1,
           verdict: "PASS",
           strategy: "STANDARD",
         },
       ];
       const block = buildBlock(rows, [], []);
       expect(block.gapsRemediate).toEqual([{ group: 1, attempt: 1, verdict: "PASS" }]);
  -    expect("strategy" in block.gapsRemediate[0]!).toBe(false);
  +    expect("strategy" in block.gapsRemediate![0]!).toBe(false);
     });
  ```

