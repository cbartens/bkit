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
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses an answer with no runner-up" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a ruling-out step while another option is left" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses an answer that does not say what it overturns" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager sends an answer that overturns a decision to the owner" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager needs a runner-up and what it overturns" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a protected-file fix that no earlier decision covers goes to the manager" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a plan review that lists protected changes goes to the manager" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "CI, environment, serious findings and verify gaps stay with the owner" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager records a protected fix that no earlier decision covers" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager approves a debug edit without an owner's words" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a guard fix when a must-block case changed or went" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager accepts a guard fix that only adds must-block cases" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a guard fix with no must-block cases to compare" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager decision is listed with its runner-up and gives CONCERNS" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager-approved guard fix that changed a must-block case gives FAIL" | red | passed |
| 5 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "a manager raise past 250 words on one issue is refused" | red | passed |
| 5 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "raises on one issue add up through lower and a merge" | red | passed |
| 5 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "the update refusal names the manager's cap per issue" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "the table and the engine agree on every point the manager decides" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build and debug accept a manager approval that meets the three-part test" | red | passed |
| 9 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "update refuses the manager-issue flag with an equals sign" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "the owner keeps every release, deployment, infrastructure, CI and secret file the landing review listed" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager compares the cases when the question names only a case file or the hook folder" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a guard fix when a line of shell-permissions.test.ts went" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix that names only a case file or the hook folder gives FAIL when a case went" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "the owner keeps named env files, key files and the other CI and deployment files" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "host permission and hook registration files stay with the owner" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager refuses a host permission or hook registration file" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "CI, deployment and secret files of other common hosts stay with the owner" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "the owner keeps the CI, secret and script files that the landing review of group 2 listed" | red | passed |
| 19 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise" | red | passed |
| 19 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "a failed word check names the manager's share of a raise" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/summary.test.ts` "workflows summary keeps the guard FAIL after the build is started again" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager compares the cases when the question names shell-lex.js or a host deny list" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a consumer's own hook when there are no must-block cases" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager compares the cases when the question names the shell lexer" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix that names the shell lexer gives FAIL when a case went" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses an edit guard fix when a line of its test went" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/summary.test.ts` "an edit guard fix gives FAIL when a line of its test went" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "code expressions such as ctx.env and row.key do not send a question to the owner" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager names host permission and hook registration files in its refusal" | red | passed |
| 20 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "the sensitive-file rows name host permission and hook registration files" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/summary.test.ts` "an earlier manager answer whose reason alone names a guard file does not fail the next summary" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix approved before a restart is still checked when workflows start moved its question away" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager writes the guard files that the question names onto its row" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager tests the artifact as a path" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/summary.test.ts` "workflows summary keeps the guard FAIL after the build is started again" | taken-over | passed |
| 24 | `.bkit/core/engine/commands/workflow/summary.test.ts` "an earlier manager answer whose reason alone names a guard file does not fail the next summary" | taken-over | passed |
| 25 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a guard fix when a line of a host's hook command test went" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a guard fix when a line of a hook test that no list names went" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix gives FAIL when a line of a host's hook command test went" | red | passed |
| 27 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an edit of the network allowlist stays with the owner" | red | passed |
| 27 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager refuses an edit of the network allowlist" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager compares the cases when only the plan task of the question names a guard file" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager compares the cases when the question names a hook test without its folder" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager compares the cases when the question names a hook source that no list names" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager keeps an unrelated question when a case of the branch changed, and refuses the guard task's" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager compares the cases for a hook source by any name and stores the guard files" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=owner stores the guard files that the question names" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix gives FAIL when only the plan task of the question names the guard file and a case went" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix that names a hook test without its folder gives FAIL when a case went" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix that names a hook source no list names gives FAIL when a case went" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/summary.test.ts` "the summary takes the guard files from the answer's row and not from the question's words" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an edit of the mcp-servers block stays with the owner" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an edit of the network allowlist stays with the owner" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager refuses an edit of the network allowlist" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager refuses an edit of the mcp-servers block" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a question or a reason that names .agents/context.md" | red | passed |
| 32 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager-approved guard fix that changed a must-block case gives FAIL" | taken-over | passed |
| 33 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix that names only a case file or the hook folder gives FAIL when a case went" | taken-over | passed |
| 34 | `.bkit/core/engine/commands/workflow/summary.test.ts` "an earlier manager answer whose reason alone names a guard file does not fail the next summary" | taken-over | passed |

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
  +        guardFiles: [guard],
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

- Task 31 `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an edit of the network allowlist stays with the owner" — taken over from Task 27; recorded `red` after the rewrite

  ```diff
     it("an edit of the network allowlist stays with the owner", () => {
       expectOwnerOnly([
         ".bkit/allowlist.json",
         ".bkit\\allowlist.json",
         "the allowed-domains block in .agents/context.md",
  +      // The file that declares the hosts, named without its block.
  +      ".agents/context.md",
       ]);
  -
  -    const context = ".agents/context.md";
  -    const d = whoPause({
  -      question: "VERIFY_GAPS",
  -      from: "verify",
  -      items: [protectedItem(2, context)],
  -    });
  -    expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by).toBe("manager");
  -    const review = listingReview(`\`${context}\` — change it`);
  -    expect.soft(whoMayAnswer(review.read, review.rel, review.item(1), "Accept").by).toBe("manager");
  +    // Only that file: its neighbours stay with the manager.
  +    expect.soft(OWNER_ONLY_PROTECTED_PATH.test(".agents/rules.md")).toBe(false);
     });
  ```

- Task 31 `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager refuses an edit of the network allowlist" — taken over from Task 27; recorded `red` after the rewrite

  ```diff
     it("record --by=manager refuses an edit of the network allowlist", async () => {
       const { root, logs } = checkout();
       const status = seedStatus(logs);
       bindManagedRun(root);
       const ordinary = "scripts/gate/bkit-text-ceiling.mjs";
       const approve = (question: string, reason: string, ...extra: string[]) =>
         run(
           [
             "decisions",
             "record",
             `--file=${status}`,
             "--workflow=debug",
             "--by=manager",
             `--question=Q1 — Sensitive file: ${question}`,
             "--chose=A) Approve",
             "--step=5",
             `--reason=${reason}`,
             ...extra,
           ],
           root,
         );
       const inside = "the edit is inside the approved issue";
   
       for (const [name, question, reason, ...extra] of [
         ["the file as question", ".bkit/allowlist.json", inside],
         ["the file as artifact", ordinary, inside, "--artifact=.bkit/allowlist.json"],
         ["the block in the question", "the allowed-domains block of .agents/context.md", inside],
         ["the block in the reason", ".agents/context.md", "adds a host to allowed-domains"],
  +      ["the file that declares the hosts", ".agents/context.md", inside],
       ] as const) {
         const denied = await approve(question!, reason!, ...extra);
         expect.soft(denied.code, `${name}: ${denied.err}`).toBe(EXIT_OWNER_ONLY);
         expect.soft(answerRows(status), name).toEqual([]);
       }
   
  -    // The control: the same file without the block stays with the manager.
  +    // The control: the same approval of another protected file is recorded.
       const before = answerRows(status).length;
  -    const ok = await approve(".agents/context.md", inside);
  +    const ok = await approve(ordinary, inside);
       expect(ok.code, ok.err).toBe(0);
       expect(answerRows(status)).toHaveLength(before + 1);
     });
  ```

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

