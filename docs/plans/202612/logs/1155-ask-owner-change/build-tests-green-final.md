Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1155-ask-owner-change-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/tools/instructions.test.ts` "the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording" | red | passed |
| 2 | `.bkit/core/engine/audits/templates/template-shape.test.ts` "plan template names sensitive-file changes inside Breaking Changes" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build prompts block an unnamed sensitive file" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build Decision Pause asks a Sensitive files gap with no recommendation" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "debug asks before a sensitive-file remediation and stops with a handover" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "bkit-debug.md: the sensitive-file wait records owner-pause and owner-answer" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/template-shape.test.ts` "plan template names sensitive-file changes inside Breaking Changes" | taken-over | passed |
| 7 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "bkit's own workflow and prompt folders sit exactly at the committed ceilings" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "a converted plan's Sensitive-file changes list never approves a change no owner confirmed" | red | passed |
| 9 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered" | red | passed |
| 10 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build-plan-convert takes no Sensitive-file changes entry from issue or comment text" | red | passed |
| 11 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build prompts accept a sensitive-file Fix now only for the task that carries it" | red | passed |
| 12 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "every sensitive-file BLOCKED branch undoes any part already applied" | red | passed |
| 13 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "debug routes the sensitive-file question's nobody-can-be-asked branch on the engine's headless flag" | red | passed |
| 14 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "debug re-asks the sensitive-file question on a reply that is neither Approve nor Stop" | red | passed |
| 15 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "an owner's sensitive-file approval stays readable by the build subagents after a later Decision Pause" | red | passed |
| 16 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "soak gets no sensitive-file approval carried over from an earlier diagnosis" | red | passed |
| 16 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "debug approval names the approved change, not only the file" | red | passed |
| 17 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "debug-failure-reproduce carries the Sensitive files rule and blocks an unapproved sensitive-file edit" | red | passed |
| 18 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build sensitive-file opt-out is bound like the No downgrades opt-out" | red | passed |
| 18 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build blocks a change to a listed sensitive file that its list line does not name" | red | passed |
| 19 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered" | taken-over | passed |
| 20 | `.bkit/core/engine/tools/instructions.test.ts` "the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording" | taken-over | passed |
| 21 | `.bkit/core/engine/commands/workflow/context.test.ts` "brief carries the plan's Sensitive-file changes list from Breaking Changes" | red | passed |
| 22 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build Steps 13-14 pass plan-approved sensitive files and route an unapproved one to the owner" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "TESTS_LOOP decision file allows Sensitive files items and routes Fix now" | red | passed |
| 23 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "debug asks the soak sensitive-file question before steps finish and only for an unresolved block" | red | passed |
| 24 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build Decision Pause Fix now binds fixTask to a Step 7 blocked task instead of minting a new task" | red | passed |
| 25 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build-plan-convert Process step 3 clears unconfirmed Sensitive-file changes on an existing plan" | red | passed |
| 26 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build-plan-tests carries the Sensitive files rule and blocks an unapproved sensitive-file edit" | red | passed |
| 27 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build Decision Pause titles a task-owned Sensitive files gap with Task N first so Accept ticks it" | red | passed |
| 28 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build-plan-convert Process step 3 enforces Sensitive-file changes on both existing and new plans" | passed-accepted | passed |
| 29 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build sensitive-file Fix now opt-out covers only the change the decision file approved" | red | passed |
| 30 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered" | taken-over | passed |
| 31 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "TESTS_LOOP and Step 14 read the latest remediation and diagnosis logs across attempt increments" | red | passed |
| 32 | `.bkit/core/engine/commands/workflow/context.test.ts` "brief carries bulleted Sensitive-file changes from Breaking Changes" | red | passed |

## Gaps

None.

## Already landed

- Task 28 `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build-plan-convert Process step 3 enforces Sensitive-file changes on both existing and new plans" — passed at the group's red, and the tests step accepted it: .bkit/core/prompts/bkit-build-plan-convert.md:73-74 already resets unconfirmed Sensitive-file changes to None on existing plans and includes Breaking Changes & Naming Review with Sensitive-file changes: None on new plans (landed by TASK 25 in Group 9); no red is due

## Taken over

- Task 6 `.bkit/core/engine/audits/templates/template-shape.test.ts` "plan template names sensitive-file changes inside Breaking Changes" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("plan template names sensitive-file changes inside Breaking Changes", () => {
       const text = planTemplate();
       const from = text.indexOf("## 👤 ⚠️ Breaking Changes & Naming Review");
       expect(from).toBeGreaterThan(-1);
       const section = text.slice(from + 1).split(/^## /m)[0]!;
       const listAt = section.indexOf("**Sensitive-file changes:**");
       expect(listAt, "Sensitive-file changes list inside Breaking Changes").toBeGreaterThan(-1);
       const boxAt = section.search(/^- \[ \] \*\*Breaking Changes confirmed:\*\*/m);
       expect(boxAt, "the existing Breaking Changes confirmed box").toBeGreaterThan(-1);
       expect(listAt).toBeLessThan(boxAt);
       const box = section.slice(boxAt).split("\n")[0]!;
       expect(box).toMatch(/sensitive/i);
  -    expect(text.match(/\*\*Breaking Changes confirmed:\*\*/g)).toHaveLength(1);
  +    expect(section.match(/^- \[[ x]\] \*\*Breaking Changes confirmed:\*\*/gm)).toHaveLength(1);
     });
  ```

- Task 19 `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered" — taken over from Task 9; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered", () => {
  -    const step8 = section(read("workflows/bkit-debug.md"), /Step 8 — Failure Remediate Soak/);
  +    const debug = read("workflows/bkit-debug.md");
  +    const step8 = section(debug, /Step 8 — Failure Remediate Soak/);
  +    const step6 = section(debug, /Step 6 — Failure Diagnose/);
       expect(step8, "reads the soak log's block").toMatch(/Sensitive files: .*not approved/);
       expect(step8).toContain("**Q1 — Sensitive file:**");
       expect(step8).toContain("Approve");
  -    expect(step8).toContain("Stop — the run ends here with a handover; the next run resumes here");
  -    expect(step8).toContain("Recommended: none — only you can approve a sensitive-file change");
  +    expect(step8, "asks Step 6's question").toContain("Step 6 sub-step 5");
  +    expect(step6).toContain("Stop — the run ends here with a handover; the next run resumes here");
  +    expect(step6).toContain("Recommended: none — only you can approve a sensitive-file change");
  +    expect(step8, "Approve scopes the approval to the blocked file").toMatch(
  +      /`SENSITIVE_APPROVED` to that file and change only/,
  +    );
       expect(step8, "Approve reruns the blocked soak round").toMatch(/\b(again|rerun|re-run)\b/i);
       expect(step8).toMatch(/never the \*\*Failure Path\*\*/);
       const askAt = step8.indexOf("**Q1 — Sensitive file:**");
  -    expect(askAt, "asks after the soak round's finish").toBeGreaterThan(
  +    expect(askAt, "asks before the soak round's finish").toBeLessThan(
         step8.indexOf("--step=debug-failure-soak"),
       );
     });
  ```

- Task 20 `.bkit/core/engine/tools/instructions.test.ts` "the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording", () => {
       const masterRules = fs.readFileSync(
         path.join(REPO_ROOT, ".bkit/core/.agents/rules.md"),
         "utf-8",
       );
       const bullet = masterRules
         .split("\n")
         .find((line) => line.startsWith("- **Sensitive files:**"));
       expect(bullet, "Sensitive files bullet in .bkit/core/.agents/rules.md").toBeDefined();
       expect(masterRules).not.toContain("**CI edits:**");
       const text = bullet!.replace(/^- /, "");
       const entry = parseRuleEntries(STORE, "Rules").find((e) => e.name === "sensitive-files");
       expect(entry, "sensitive-files entry in .bkit/instructions.md").toBeDefined();
       expect(parseRuleEntries(STORE, "Rules").some((e) => e.name === "ci-edits")).toBe(false);
       const carriers = [...String(entry?.carry).matchAll(/`([^`]+)`/g)].map((m) => m[1]!).sort();
       expect(carriers).toEqual(CARRIERS);
       for (const name of CARRIERS) {
         const prompt = fs.readFileSync(
           path.join(REPO_ROOT, `.bkit/core/prompts/${name}.md`),
           "utf-8",
         );
         expect(prompt, `${name} carries Sensitive files word for word`).toContain(text);
       }
       for (const f of CORPUS.filter((c) => c.surface === "prompt")) {
         expect(f.content, `${f.id} must not hold CI edits`).not.toContain("**CI edits:**");
       }
     });
  ```

- Task 30 `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered" — taken over from Task 19; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered", () => {
       const debug = read("workflows/bkit-debug.md");
       const step8 = section(debug, /Step 8 — Failure Remediate Soak/);
       const step6 = section(debug, /Step 6 — Failure Diagnose/);
       expect(step8, "reads the soak log's block").toMatch(/Sensitive files: .*not approved/);
       expect(step8).toContain("**Q1 — Sensitive file:**");
       expect(step8).toContain("Approve");
       expect(step8, "asks Step 6's question").toContain("Step 6 sub-step 5");
       expect(step6).toContain("Stop — the run ends here with a handover; the next run resumes here");
       expect(step6).toContain("Recommended: none — only you can approve a sensitive-file change");
       expect(step8, "Approve scopes the approval to the blocked file").toMatch(
         /`SENSITIVE_APPROVED` to that file and change only/,
       );
       expect(step8, "Approve reruns the blocked soak round").toMatch(/\b(again|rerun|re-run)\b/i);
       expect(step8).toMatch(/never the \*\*Failure Path\*\*/);
       const askAt = step8.indexOf("**Q1 — Sensitive file:**");
  -    expect(askAt, "asks after the soak round's finish").toBeGreaterThan(
  +    expect(askAt, "asks before the soak round's finish").toBeLessThan(
         step8.indexOf("--step=debug-failure-soak"),
       );
     });
  ```

