Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1208-record-each-workflow-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 12 | `.bkit/core/engine/commands/stats.test.ts` "renderStatsMarkdown shows host, model and effort per run" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 12 `.bkit/core/engine/commands/stats.test.ts` "renderStatsMarkdown shows host, model and effort per run" — taken over from Task 10; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("renderStatsMarkdown shows host, model and effort per run", () => {
       const shaA = "a".repeat(40);
       const shaB = "b".repeat(40);
       const withModels = (ts: number, sha: string, workflow: string, models: unknown[]) =>
         row(ts, "outcome", {
           by: { workflow, step: `${workflow}-close-workflow` },
           run: { parentSha: sha },
           models,
         });
       const stats = path.join(root, ".bkit", "stats.jsonl");
       fs.writeFileSync(
         stats,
         [
           withModels(1_700_000_000_001, shaA, "build", [
             {
               role: "main",
               host: "codex",
               model: "gpt-6.1",
               effort: "high",
               agent: null,
               source: "read",
             },
             {
               role: "subagent",
               host: "codex",
               model: "gpt-6.1-sol",
               effort: "medium",
               agent: "bkit-build-plan-tests",
               source: "read",
             },
           ]),
           withModels(1_700_000_000_002, shaB, "plan", [
             {
               role: "main",
               host: "antigravity",
               model: null,
               effort: null,
               agent: null,
               source: "matched",
             },
           ]),
         ].join("\n") + "\n",
       );
       const md = renderStatsMarkdown(runAnalysis([stats]), "bkit stats", "header");
       const lines = md.split("\n");
  -    expect(
  -      lines.some((l) => /^### .*host/i.test(l)),
  -      md,
  -    ).toBe(true);
  -    const buildRow = lines.find((l) => l.startsWith("| build |"));
  +    const heading = lines.indexOf("### Hosts and models per run");
  +    expect(heading, md).toBeGreaterThanOrEqual(0);
  +    // The hosts table is the lines from its heading up to the next heading; the row-count
  +    // table printed earlier also has a `| build |` line, so the search starts at the heading.
  +    const after = lines.slice(heading + 1);
  +    const nextHeading = after.findIndex((l) => l.startsWith("#"));
  +    expect(nextHeading, md).toBeGreaterThan(0);
  +    const section = after.slice(0, nextHeading);
  +    expect(section, md).toContain("| Workflow | Run | Host | Model | Effort | Source |");
  +    const buildRow = section.find((l) => l.startsWith("| build |"));
       expect(buildRow, md).toBeDefined();
       expect(buildRow).toMatch(
         /^\| build \| [^|]*aaaaaaa[^|]* \| codex \| gpt-6\.1 \| high \| read \|$/,
       );
  -    const planRow = lines.find((l) => l.startsWith("| plan |"));
  +    const planRow = section.find((l) => l.startsWith("| plan |"));
       expect(planRow, md).toBeDefined();
       expect(planRow).toMatch(
         /^\| plan \| [^|]*bbbbbbb[^|]* \| antigravity \| [^|]* \| [^|]* \| matched \|$/,
       );
       expect(planRow).not.toContain("null");
   
       // Older rows with no models: no hosts table, so the report over them is unchanged.
       fs.writeFileSync(stats, row(1_700_000_000_003, "outcome", { run: { parentSha: shaA } }) + "\n");
       const older = renderStatsMarkdown(runAnalysis([stats]), "bkit stats", "header");
       expect(
         older.split("\n").some((l) => /^### .*host/i.test(l)),
         older,
       ).toBe(false);
     });
  ```

