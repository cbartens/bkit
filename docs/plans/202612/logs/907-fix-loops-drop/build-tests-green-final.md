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
| 1 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route returns repeatTests without strategy or nextStrategy fields" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route rejects --require=strategy as an unknown field" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route and status resume read legacy status rows carrying strategy cleanly" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/counters.test.ts` "loop progress omits lastStrategy, nextStrategy, and finalSpent" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly" | red | passed |
| 2 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "workflows pass Repeat tests without Strategy, --strategy, or --require=strategy" | red | passed |
| 2 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "fix and handover prompts enforce retry rule, BLOCKED escape hatch, and drop Strategy" | red | passed |
| 2 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "context.md triggers web block on retry rounds or SOAK without strategy labels" | red | passed |
| 2 | `.bkit/core/engine/audits/workflows/prompt-notation.test.ts` "prompt notation excludes retired STANDARD, PIVOT and FINAL tokens" | red | passed |
| 2 | `.bkit/core/engine/tools/instructions.test.ts` "retired strategy clauses stay recorded and synced carriers match instructions.md" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps gate requires no strategy on fix or diagnose rows and steps done/finish reject --strategy" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` "debug workflow completes diagnosis and remediation without Strategy flags or row fields" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/issues.test.ts` "issues comment rejects the removed --strategy flag" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "buildBlock omits strategy from gapsRemediate entries" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly" | taken-over | passed |
| 7 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "workflows pass Repeat tests without Strategy, --strategy, or --require=strategy" | taken-over | passed |
| 8 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "buildBlock omits strategy from gapsRemediate entries" | taken-over | passed |
| 10 | `.bkit/core/engine/commands/workflow/counters.test.ts` "loopProgress reports stuck when the latest round makes no source change after an earlier closing round" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round" | red | passed |
| 11 | `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` "build Step 14 mints the subagent invocation unconditionally outside the resume-only TEST_ATTEMPT guard" | red | passed |
| 11 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build Step 14 computes APPROVED_SENSITIVE unconditionally outside the resume-only TEST_ATTEMPT guard" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route returns empty repeatTests for build-failure-diagnose and debug-failure-diagnose when the active run has no test-run row" | red | passed |
| 12 | `.bkit/core/engine/ledgers/status.test.ts` "repeatTests ignores null or empty attempt when current is 0 and returns empty when latest test-run belongs to an earlier run" | red | passed |
| 13 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation" | red | passed |
| 14 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/counters.test.ts` "loopProgress rejects option-like and NUL-bearing parentSha values without invoking git" | red | passed |
| 16 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-debug-failure-remediate Step 5 scopes BLOCKED handling per remediation step and advances to the next remediation" | red | passed |
| 17 | `.bkit/core/engine/tools/instructions.test.ts` "retired strategy clauses stay recorded and synced carriers match instructions.md" | taken-over | passed |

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

- Task 17 `.bkit/core/engine/tools/instructions.test.ts` "retired strategy clauses stay recorded and synced carriers match instructions.md" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
  -it("retired strategy clauses stay recorded and synced carriers match instructions.md", () => {
  -  const retiredNames = new Set(CLAUSES.filter((c) => c.fullyRetired).map((c) => c.name));
  -  for (const name of [
  -    "strategy-from-context",
  -    "strategy-header-set",
  -    "strategy-header-missing",
  -    "workflow-strategy-read",
  -    "workflow-strategy-held",
  -    "workflow-strategy-row-held",
  -  ]) {
  -    expect(retiredNames.has(name), `${name} recorded as fullyRetired`).toBe(true);
  -  }
  +it(
  +  "retired strategy clauses stay recorded and synced carriers match instructions.md",
  +  CORPUS_CASE,
  +  () => {
  +    const retiredNames = new Set(CLAUSES.filter((c) => c.fullyRetired).map((c) => c.name));
  +    for (const name of [
  +      "strategy-from-context",
  +      "strategy-header-set",
  +      "strategy-header-missing",
  +      "workflow-strategy-read",
  +      "workflow-strategy-held",
  +      "workflow-strategy-row-held",
  +    ]) {
  +      expect(retiredNames.has(name), `${name} recorded as fullyRetired`).toBe(true);
  +    }
   
  -  for (const name of [
  -    "workflow-status",
  -    "workflow-gate-source-modified",
  -    "decision-record-owner-words",
  -    "remediate-verdict-fail",
  -    "steps-finish-derives",
  -  ]) {
  -    const entry = CLAUSES.find((c) => c.name === name);
  -    expect(entry, name).toBeDefined();
  -    expect(entry!.retired.length, `${name} retains retired wording`).toBeGreaterThan(0);
  -    expect(entry!.texts.join("\n"), `${name} drops Strategy wording`).not.toMatch(
  -      /Strategy|strategy|STANDARD|PIVOT|FINAL/,
  -    );
  -  }
  +    for (const name of [
  +      "workflow-status",
  +      "workflow-gate-source-modified",
  +      "decision-record-owner-words",
  +      "remediate-verdict-fail",
  +      "steps-finish-derives",
  +    ]) {
  +      const entry = CLAUSES.find((c) => c.name === name);
  +      expect(entry, name).toBeDefined();
  +      expect(entry!.retired.length, `${name} retains retired wording`).toBeGreaterThan(0);
  +      expect(entry!.texts.join("\n"), `${name} drops Strategy wording`).not.toMatch(
  +        /Strategy|strategy|STANDARD|PIVOT|FINAL/,
  +      );
  +    }
   
  -  expect(checkClauses(CLAUSES, CORPUS)).toEqual([]);
  -  expect(syncClauses(CLAUSES, CORPUS).size).toBe(0);
  -});
  +    expect(checkClauses(CLAUSES, CORPUS)).toEqual([]);
  +    expect(syncClauses(CLAUSES, CORPUS).size).toBe(0);
  +  },
  +);
  ```

