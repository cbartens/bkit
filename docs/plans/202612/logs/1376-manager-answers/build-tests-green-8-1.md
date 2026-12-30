Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1376-manager-answers-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 23 | `.bkit/core/engine/commands/workflow/summary.test.ts` "workflows summary keeps the guard FAIL after the build is started again" | taken-over | passed |
| 24 | `.bkit/core/engine/commands/workflow/summary.test.ts` "an earlier manager answer whose reason alone names a guard file does not fail the next summary" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 23 `.bkit/core/engine/commands/workflow/summary.test.ts` "workflows summary keeps the guard FAIL after the build is started again" — taken over from Task 11; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("workflows summary keeps the guard FAIL after the build is started again", async () => {
       const guard = ".bkit/core/hooks/guardrails-tiers.js";
       const plan = "docs/plans/202611/412-export-csv-plan.md";
       const status = `${LOG}/status.jsonl`;
       const repo = guardRepo({
         [guard]: "// guard\n",
         [HARD_CASES]: denied(["sudo ls", "git stash clear"]),
       });
       try {
         repo.commit({ [guard]: "// guard, fixed\n", [HARD_CASES]: denied(["sudo ls"]) });
         repo.write("package.json", JSON.stringify({ bkit: { tracker: { default: "none" } } }));
         repo.write(plan, donePlan);
  -      const row = managerRow(guard, { at: "2026-12-29T00:02:00Z" });
  +      const row = managerRow(guard, { at: "2026-12-29T00:02:00Z", guardFiles: [guard] });
         const { decText, statusText } = managerFix(guard, row);
         repo.write(DEC, decText);
         repo.write(status, `${statusText}\n`);
   
         const summarise = async () => {
           const out: string[] = [];
           const err: string[] = [];
           const code = await runCommand(
             [
               "workflows",
               "summary",
               "--workflow=build",
               `--file=${status}`,
               `--plan=${plan}`,
               "--json",
             ],
             COMMANDS,
             {
               cwd: repo.root,
               classicVerbs: new Set(),
               io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
             },
           );
           expect(code, err.join("")).toBe(0);
           const { verdict } = JSON.parse(out.join("")) as { verdict: string };
           const markdown = fs.readFileSync(path.join(repo.root, LOG, "build-summary.md"), "utf-8");
           return { verdict, markdown };
         };
   
         const first = await summarise();
         expect(first.verdict).toBe("FAIL");
         expect(first.markdown).toContain("git stash clear");
   
         fs.appendFileSync(
           path.join(repo.root, status),
           `${JSON.stringify({
             type: "workflow-started",
             workflow: "build",
             at: "2026-12-30T00:00:00Z",
             decisionLayout: "rows",
           })}\n`,
         );
         const second = await summarise();
         expect(second.markdown).toContain("git stash clear");
         expect(second.verdict).toBe("FAIL");
       } finally {
         fs.rmSync(repo.root, { recursive: true, force: true });
       }
     });
  ```

- Task 24 `.bkit/core/engine/commands/workflow/summary.test.ts` "an earlier manager answer whose reason alone names a guard file does not fail the next summary" — taken over from Task 21; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("an earlier manager answer whose reason alone names a guard file does not fail the next summary", async () => {
       const guard = ".claude/hooks/block.cjs";
       const file = `${LOG}/debug-decision-1-1.md`;
       // No must-block cases, so a summary that takes a row for a guard fix reads `FAIL`.
       const repo = guardRepo({ "src/retry.ts": "// retry\n" });
       const started = (at: string) => ({ type: "workflow-started", workflow: "debug", at });
       const answered = {
         type: "decision-answer",
         workflow: "debug",
         at: "2026-12-29T00:02:00Z",
         by: "manager",
         why: "managed-run",
       };
       /** A row of `decisions apply`: it names the decision file and the question number. */
       const applied = (title: string, reason: string) => ({
         ...answered,
         point: "debug.verify-gaps",
         file,
         q: 1,
         question: title,
         chose: "B) Fix now",
         answer: `Fix now — ${reason} (manager, 2026-12-29)`,
         reason,
       });
       /** The next debug run's summary, after an earlier run that holds `row`. */
       const nextSummary = (title: string, row: object) => {
         repo.write(
           file,
           [
             "Question: VERIFY_GAPS",
             "From: verify",
             "Group: 1",
             "Verify attempt: 1",
             "",
             `**Q1 — ${title}:** The retry has no cap.`,
             "A) Accept — the item is recorded as accepted",
             "B) Fix now — a fix task is added to the plan",
             "Recommended: none — only you can decide",
             "Default if unanswered: the run waits for you",
             "",
           ].join("\n"),
         );
         repo.write(
           `${LOG}/status.jsonl`,
           [started("2026-12-29T00:00:00Z"), row, started("2026-12-30T00:00:00Z")]
             .map((r) => `${JSON.stringify(r)}\n`)
             .join(""),
         );
         return summaryOf(repo, "debug");
       };
       try {
         repo.commit({ "src/retry.ts": "// retry, capped\n" });
         repo.write("package.json", JSON.stringify({ bkit: { tracker: { default: "none" } } }));
   
         // `decisions record` checks the reason, so a row without a decision file keeps it.
         const recorded = await nextSummary("Task 4", {
           ...answered,
           point: "debug.sensitive-file",
           question: "Q1 — Sensitive file: src/retry.ts",
           chose: "A) Approve",
           reason: `the retry is capped in ${guard}`,
         });
         expect(recorded.markdown).toContain("no must-block cases");
         expect(recorded.verdict).toBe("FAIL");
   
         const title = `Task 4 [${guard}:3]`;
  -      const asked = await nextSummary(title, applied(title, "fixes the retry"));
  +      const asked = await nextSummary(title, {
  +        ...applied(title, "fixes the retry"),
  +        guardFiles: [guard],
  +      });
         expect(asked.markdown).toContain("no must-block cases");
         expect(asked.verdict).toBe("FAIL");
   
         const mentioned = await nextSummary(
           "Task 4",
           applied("Task 4", `fixes the retry, leaves ${guard} alone`),
         );
         expect(mentioned.markdown).not.toContain("no must-block cases");
         expect(mentioned.verdict).toBe("PASS");
       } finally {
         fs.rmSync(repo.root, { recursive: true, force: true });
       }
     });
  ```

