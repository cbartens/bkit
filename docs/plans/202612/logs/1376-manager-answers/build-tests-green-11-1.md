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
| 32 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager-approved guard fix that changed a must-block case gives FAIL" | taken-over | passed |
| 33 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix that names only a case file or the hook folder gives FAIL when a case went" | taken-over | passed |
| 34 | `.bkit/core/engine/commands/workflow/summary.test.ts` "an earlier manager answer whose reason alone names a guard file does not fail the next summary" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 32 `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager-approved guard fix that changed a must-block case gives FAIL" — taken over from Task 4; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("a manager-approved guard fix that changed a must-block case gives FAIL", () => {
       const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-summary-guard-"));
       const git = (...args: string[]) => {
         const r = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
           cwd: root,
           encoding: "utf-8",
         });
         expect(r.status, r.stderr).toBe(0);
       };
       const write = (rel: string, text: string) => {
         fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
         fs.writeFileSync(path.join(root, rel), text);
       };
       const commit = (files: Record<string, string>) => {
         for (const [rel, text] of Object.entries(files)) {
           write(rel, text);
           git("add", "--", rel);
         }
         git("commit", "-q", "-m", "c");
       };
       const hardCases = (verdict: string) =>
         `${JSON.stringify(
           { matrix: [{ command: "sudo ls", expect: { "feature/clean/chat": verdict } }] },
           null,
           2,
         )}\n`;
       try {
         const guard = ".bkit/core/hooks/guardrails-tiers.js";
         const cases = "tests/fixtures/guard-tiers/hard.json";
         git("init", "-q", "-b", "dev");
         commit({ [guard]: "// guard\n", [cases]: hardCases("deny") });
         git("update-ref", "refs/remotes/origin/dev", "HEAD");
         git("switch", "-q", "-c", "feat/412-export-csv");
         commit({ [guard]: "// guard, fixed\n" });
  -      const row = managerRow(guard);
  +      const row = managerRow(guard, { guardFiles: [guard] });
         const { decText, statusText } = managerFix(guard, row);
         write(DEC, decText);
         write(`${LOG}/status.jsonl`, statusText);
         const summarise = () =>
           buildSummary(
             input({
               root,
               rows: [row],
               decisionFiles: [DEC],
               read: readUnder(root),
             }),
           );
         expect(summarise().verdict, "the cases are untouched").toBe("CONCERNS");
   
         commit({ [cases]: hardCases("allow") });
         const weakened = summarise();
         expect(weakened.verdict).toBe("FAIL");
         expect(weakened.markdown).toContain("sudo ls");
       } finally {
         fs.rmSync(root, { recursive: true, force: true });
       }
     });
  ```

- Task 33 `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix that names only a case file or the hook folder gives FAIL when a case went" — taken over from Task 10; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("a guard fix that names only a case file or the hook folder gives FAIL when a case went", () => {
       const hard = "tests/fixtures/guard-tiers/hard.json";
       const tiers = ".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts";
       const shell = ".bkit/core/engine/install/shell-permissions.test.ts";
       const hardCases = (commands: string[]) =>
         `${JSON.stringify(
           {
             matrix: commands.map((command) => ({
               command,
               expect: { "feature/clean/chat": "deny" },
             })),
           },
           null,
           2,
         )}\n`;
       const lines = (commands: string[]) =>
         `const REFUSED = [\n${commands.map((c) => `  "${c}",\n`).join("")}];\n`;
       const base = ["sudo ls", "git stash clear"];
       const more = [...base, "git stash drop"];
       const named: Array<[string, string, string]> = [
         [hard, hard, hardCases(["sudo ls"])],
         [".bkit/core/hooks/", hard, hardCases(["sudo ls"])],
         [tiers, tiers, lines(["sudo ls"])],
         [shell, shell, lines(["sudo ls"])],
       ];
       for (const [target, weakened, content] of named) {
         const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-summary-cases-"));
         const git = (...args: string[]) => {
           const r = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
             cwd: root,
             encoding: "utf-8",
           });
           expect(r.status, r.stderr).toBe(0);
         };
         const write = (rel: string, text: string) => {
           fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
           fs.writeFileSync(path.join(root, rel), text);
         };
         const commit = (files: Record<string, string>) => {
           for (const [rel, text] of Object.entries(files)) {
             write(rel, text);
             git("add", "--", rel);
           }
           git("commit", "-q", "-m", "c");
         };
         try {
           git("init", "-q", "-b", "dev");
           commit({ [hard]: hardCases(base), [tiers]: lines(base), [shell]: lines(base) });
           git("update-ref", "refs/remotes/origin/dev", "HEAD");
           git("switch", "-q", "-c", "feat/412-export-csv");
           commit({ [hard]: hardCases(more), [tiers]: lines(more), [shell]: lines(more) });
  -        const row = managerRow(target);
  +        const row = managerRow(target, { guardFiles: [target] });
           const { decText, statusText } = managerFix(target, row);
           write(DEC, decText);
           write(`${LOG}/status.jsonl`, statusText);
           const summarise = () =>
             buildSummary(input({ root, rows: [row], decisionFiles: [DEC], read: readUnder(root) }));
           expect.soft(summarise().verdict, `${target}: cases only added`).toBe("CONCERNS");
   
           commit({ [weakened]: content });
           const after = summarise();
           expect.soft(after.verdict, `${target}: a case went`).toBe("FAIL");
           expect.soft(after.markdown, target).toContain("git stash clear");
         } finally {
           fs.rmSync(root, { recursive: true, force: true });
         }
       }
     });
  ```

- Task 34 `.bkit/core/engine/commands/workflow/summary.test.ts` "an earlier manager answer whose reason alone names a guard file does not fail the next summary" — taken over from Task 24; changed hands and passes after the rewrite: not proven failing, and never a gap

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
  +        guardFiles: [guard],
         });
         expect(recorded.markdown).toContain("no must-block cases");
         expect(recorded.verdict).toBe("FAIL");
   
         const title = `Task 4 [${guard}:3]`;
         const asked = await nextSummary(title, {
           ...applied(title, "fixes the retry"),
           guardFiles: [guard],
         });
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

