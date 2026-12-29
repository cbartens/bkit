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
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 28 `.bkit/core/engine/commands/workflow/decisions.test.ts` "owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits", async () => {
       const { root, logs } = checkout();
       fs.writeFileSync(
         path.join(root, "package.json"),
         JSON.stringify({
           name: "demo",
           private: true,
           bkit: { workflows: { build: { plan: { ask: false } } } },
         }),
       );
  +    fs.writeFileSync(
  +      path.join(root, "docs/plans/202610/7-x-plan.md"),
  +      [
  +        "# Feature Plan",
  +        "",
  +        "## Breaking Changes & Naming Review",
  +        "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
  +        "",
  +        "### Human Confirmation",
  +        "- [ ] **Breaking Changes confirmed**",
  +        "",
  +      ].join("\n"),
  +    );
       bindManagedRun(root);
   
       const sensitivePause = path.join(logs, "build-decision-1-1.md");
       fs.writeFileSync(
         sensitivePause,
         [
           "Question: PLAN_REVIEW",
           "From: plan",
           "Pause step: 4",
           "",
           "**Q1 — Plan review:** Sensitive-file changes: `.github/workflows/ci.yml` — add cache step. Choosing Accept approves those listed edits. Accept the plan?",
           "A) Accept — the plan is built and the listed sensitive-file changes are approved",
           "B) Stop — the run ends here with a handover; the next run resumes here",
  -        "Recommended: A) Accept — step 5: the plan is ready to build",
  +        "Recommended: none — only you can approve a sensitive-file change",
           "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
           "",
         ].join("\n"),
       );
       seedStatus(logs);
       const counted = await run(["decisions", "counts", `--decision=${sensitivePause}`], root);
       expect(counted.code, counted.err).toBe(0);
   
       const readRel = readerFor(root);
       const q1 = decisionItems(readRel, sensitivePause)[0]!;
       expect(whoMayAnswer(readRel, sensitivePause, q1, "Accept")).toMatchObject({ by: "owner" });
   
       // Worker auto-accept is refused even when build.plan.ask is false.
       const workerApply = await run(
         ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${sensitivePause}`],
         root,
       );
       expect(workerApply.code).toBe(EXIT_HARD_BLOCKERS);
       expect(workerApply.json.applied).toEqual([]);
       expect(workerApply.json.hardBlockers).toEqual([1]);
   
       // Manager Accept is refused on a PLAN_REVIEW listing sensitive-file changes.
       const managerApply = await run(
         [
           "decisions",
           "apply",
           "--by=manager",
           `--file=${sensitivePause}`,
           "--answer=Q1=A",
           "--step=5",
           "--reason=ready",
         ],
         root,
       );
       expect(managerApply.code).toBe(EXIT_OWNER_ONLY);
   
       // Owner Accept authorizes only the listed sensitive-file changes, including across resume.
       const ownerApply = await run(
         ["decisions", "apply", "--by=owner", `--file=${sensitivePause}`, "--answer=Q1=A"],
         root,
       );
       expect(ownerApply.code, ownerApply.err).toBe(0);
   
       const answers = await run(["decisions", "answers", `--file=${sensitivePause}`], root);
       expect(answers.code, answers.err).toBe(0);
       expect(answers.json.status).toBe("DECIDED");
       expect(answers.json.approvedSensitive).toContain(".github/workflows/ci.yml");
       expect(answers.json.approvedSensitive).toContain("add cache step");
       expect(answers.json.approvedSensitive).not.toContain(".github/workflows/release.yml");
   
       // Re-reading on resume preserves the verified owner-approved list.
       const resumed = await run(["decisions", "answers", `--file=${sensitivePause}`], root);
       expect(resumed.code, resumed.err).toBe(0);
       expect(resumed.json.approvedSensitive).toBe(answers.json.approvedSensitive);
   
       // Generic PLAN_REVIEW omitting Sensitive-file changes never authorizes sensitive edits.
  -    const genericPause = path.join(logs, "build-decision-1-2.md");
  +    const generic = checkout();
       fs.writeFileSync(
  +      path.join(generic.root, "docs/plans/202610/7-x-plan.md"),
  +      [
  +        "# Feature Plan",
  +        "",
  +        "## Breaking Changes & Naming Review",
  +        "**Sensitive-file changes:** None.",
  +        "",
  +      ].join("\n"),
  +    );
  +    seedStatus(generic.logs);
  +    const genericPause = path.join(generic.logs, "build-decision-1-2.md");
  +    fs.writeFileSync(
         genericPause,
         [
           "Question: PLAN_REVIEW",
           "From: plan",
           "Pause step: 4",
           "",
           "**Q1 — Plan review:** The plan is ready to build. Accept it?",
           "A) Accept — the plan is built",
           "B) Stop — the run ends here",
           "Recommended: A) Accept — step 5: the plan is ready to build",
           "Default if unanswered: the run waits for you",
           "",
         ].join("\n"),
       );
  -    expect((await run(["decisions", "counts", `--decision=${genericPause}`], root)).code).toBe(0);
       expect(
  +      (await run(["decisions", "counts", `--decision=${genericPause}`], generic.root)).code,
  +    ).toBe(0);
  +    expect(
         (
           await run(
             ["decisions", "apply", "--by=owner", `--file=${genericPause}`, "--answer=Q1=A"],
  -          root,
  +          generic.root,
           )
         ).code,
       ).toBe(0);
  -    const genericAnswers = await run(["decisions", "answers", `--file=${genericPause}`], root);
  +    const genericAnswers = await run(
  +      ["decisions", "answers", `--file=${genericPause}`],
  +      generic.root,
  +    );
       expect(genericAnswers.code, genericAnswers.err).toBe(0);
       expect(genericAnswers.json.approvedSensitive).toBeFalsy();
   
       // Forged worker or manager answer rows on a sensitive PLAN_REVIEW never authorize edits.
       const workerForged = path.join(logs, "build-decision-1-3.md");
       fs.copyFileSync(sensitivePause, workerForged);
       expect((await run(["decisions", "counts", `--decision=${workerForged}`], root)).code).toBe(0);
       fs.appendFileSync(
         path.join(logs, "status.jsonl"),
         JSON.stringify({
           type: "decision-answer",
           workflow: "build",
           at: "2026-12-27T00:05:00Z",
           file: path.relative(root, workerForged),
           q: 1,
           answer: "Accept (assumed) — ready",
           by: "worker",
           assumed: true,
         }) + "\n",
       );
       const workerAnswers = await run(["decisions", "answers", `--file=${workerForged}`], root);
       expect(workerAnswers.code, workerAnswers.err).toBe(0);
       expect(workerAnswers.json.approvedSensitive).toBeFalsy();
   
       const managerForged = path.join(logs, "build-decision-1-4.md");
       fs.copyFileSync(sensitivePause, managerForged);
       expect((await run(["decisions", "counts", `--decision=${managerForged}`], root)).code).toBe(0);
       fs.appendFileSync(
         path.join(logs, "status.jsonl"),
         JSON.stringify({
           type: "decision-answer",
           workflow: "build",
           at: "2026-12-27T00:06:00Z",
           file: path.relative(root, managerForged),
           q: 1,
           answer: "Accept — ready",
           by: "manager",
           assumed: false,
         }) + "\n",
       );
       const managerAnswers = await run(["decisions", "answers", `--file=${managerForged}`], root);
       expect(managerAnswers.code, managerAnswers.err).toBe(0);
       expect(managerAnswers.json.approvedSensitive).toBeFalsy();
     });
  ```

