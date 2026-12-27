Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 2

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1335-plan-review-ignores-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/shared/settings.test.ts` "plan settings contain ask only and ignore retired maxAttempts" | red | passed |
| 1 | `.bkit/core/engine/shared/settings.test.ts` "plan validation ignores a malformed retired limit while rejecting malformed ask" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "plan max preserves legacy and ask-only frozen booleans" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "all-points max emits ask-only plan alongside numeric loop allowances" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "numeric route and grant reject ask-only plan without allowance writes" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "malformed plan ask advisory prints ask-only default and ignores retired limit" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "valid plan ask with invalid retired limit emits no finding" | red | passed |
| 2 | `.bkit/core/engine/install/modules/core.integration.test.ts` "fresh install seeds plan ask without maxAttempts" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "plan counters read new old-run and old-package ask values" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "new and resumed plan runs freeze ask independently of package edits and headless override" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "ship reports and defers assumed items without confirm reject or reply instructions" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/summary.test.ts` "unreviewed and legacy assumed summaries retain concerns without promising ship questions" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "session ship lists and defers an unreviewed plan without owner pause" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "non-plan assumed items defer without owner acceptance and replay with stable keys" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "empty pending items skip writes and deferral errors retain the failure route" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "ship lists and defers assumed items before unchanged merge safeguards" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "plan review is owner-only only when saved ask is enabled" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "ship and local landing report assumptions without another question" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "new and resumed plan runs freeze ask independently of package edits and headless override" | taken-over | passed |
| 9 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "a failed deferral keeps every item listed for the retry" | vacuous | passed |
| 10 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "local landing claims a deferral only where a command writes it" | red | passed |
| 14 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "a failed deferral keeps every item listed for the retry" | taken-over | passed |
| 11 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "plan review is owner-only only when saved ask is enabled" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager-answered item keeps the verdict at CONCERNS" | red | passed |
| 15 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "the local landing deferral command runs as documented" | red | passed |
| 16 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "a manager-answered plan review is recorded as the manager's and keeps the build at CONCERNS" | no row | not passed |
| 18 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a plan review's Accept is the manager's and names ask:build.plan" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager records a plan review's Accept and names ask:build.plan" | red | passed |
| 18 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "the engine's who-may-answer points match the authority table groups" | red | passed |
| 19 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "empty pending items skip writes and deferral errors retain the failure route" | taken-over | passed |

## Gaps

- Task 16 `not-green` — the named test "a manager-answered plan review is recorded as the manager's and keeps the build at CONCERNS" did not run; the report holds "Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) > exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd)", "Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) > stops the step when the ledger could not be written (fail-open append, appended=false)", "Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) > stops the step when the command crashed or was misused", "deferred landing of a held build (ship, matrix: held → landed) > ship pushes the held branch and opens a dev PR", "deferred landing of a held build (ship, matrix: held → landed) > ship gates on CI and merges the pinned head", … — Fixable: true — log: TASK 16: `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `a manager-answered plan review is recorded as the manager's and keeps the build at CONCERNS` — not-green — Fixable: true

## Taken over

- Task 6 `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "new and resumed plan runs freeze ask independently of package edits and headless override" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("new and resumed plan runs freeze ask independently of package edits and headless override", () => {
       const { cwd, home } = gitRepo("bkit-plan-ask-resume-");
       const start = () => {
         const res = cli(cwd, home, [
           "workflows",
           "start",
           "--workflow=build",
           `--fid=${fid}`,
           `--month=${month}`,
         ]);
         fs.rmSync(String((res.json?.lock as { path?: string } | undefined)?.path), { force: true });
         return res;
       };
       const rows = () =>
         read(cwd, statusPath)
           .split("\n")
           .filter((l) => l !== "")
           .map((l) => JSON.parse(l) as Record<string, any>);
   
       // New run: the row holds ask only, even with a retired limit in the package.
       setPackage(cwd, { plan: { ask: false, maxAttempts: 5 } });
       write(cwd, statusPath, "");
       const first = start();
       expect(first.code, first.stderr).toBe(0);
       expect(first.json).toMatchObject({ resumed: false });
       const begun = rows().find((r) => r.type === "workflow-started");
       expect(begun?.limits?.["build.plan"]).toEqual({ ask: false });
   
       // Resume after the package flips: no new row, the saved ask stays.
       setPackage(cwd, { plan: { ask: true } });
  -    const bytes = read(cwd, statusPath);
  +    const savedStart = rows().filter((r) => r.type === "workflow-started");
  +    expect(savedStart).toHaveLength(1);
       const second = start();
       expect(second.json).toMatchObject({ resumed: true });
  -    expect(read(cwd, statusPath)).toBe(bytes);
  +    // A resume may append a session row; the saved workflow-started row stays as it was.
  +    expect(rows().filter((r) => r.type === "workflow-started")).toEqual(savedStart);
  +    expect(savedStart[0]?.limits?.["build.plan"]).toEqual({ ask: false });
       expect(maxOf(cwd, home).json).toMatchObject({ ask: false, limitsFrom: "run" });
   
       // A resumed legacy row keeps its saved ask against the package too.
       write(cwd, statusPath, jsonl([startedRow("build", { "build.plan": { ask: true, max: 1 } })]));
       setPackage(cwd, { plan: { ask: false } });
  -    const legacyBytes = read(cwd, statusPath);
  +    const legacyStart = rows().filter((r) => r.type === "workflow-started");
  +    expect(legacyStart).toHaveLength(1);
       expect(start().json).toMatchObject({ resumed: true });
  -    expect(read(cwd, statusPath)).toBe(legacyBytes);
  +    expect(rows().filter((r) => r.type === "workflow-started")).toEqual(legacyStart);
       expect(maxOf(cwd, home).json).toMatchObject({ ask: true });
   
       // Headless never asks, whatever the run saved.
       const headless = maxOf(cwd, home, [], { BKIT_RUNTIME: "GITHUB_ACTION" });
       expect(headless.json).toMatchObject({ ask: false });
     });
  ```

- Task 14 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "a failed deferral keeps every item listed for the retry" — taken over from Task 9; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("a failed deferral keeps every item listed for the retry", () => {
       buildThenSessionShip(DECISION_MD, "build.challenge");
       const step = assumedItemsStep();
       const defer = step.lines.find((l) => l.endsWith("--defer"));
       expect(defer, "no --defer line in the assumed-items step").toBeDefined();
       const listing = `${defer!.replace(/\s+--defer$/, "")} --json`;
       const countOf = (out: string) => (JSON.parse(out) as { count: number }).count;
   
       // The ledger cannot take the deferral, so the first --defer fails.
       const ledger = path.join(repo, "docs", "deferrals.jsonl");
       fs.mkdirSync(ledger, { recursive: true });
       const failed = sh(fillLine(defer!));
       expect(failed.status, `${failed.stdout}\n${failed.stderr}`).not.toBe(0);
       expect(statusRowsOf().filter((r) => "deferred" in r)).toEqual([]);
   
       // The ledger is writable again: the retry still lists the item and defers it.
       fs.rmSync(ledger, { recursive: true, force: true });
       expect(countOf(runLine(listing))).toBe(1);
       runLine(defer!);
       expect(needsDecision()).toHaveLength(1);
       expect(String(needsDecision()[0]!.key)).toMatch(/^412-export-csv-assumed-/);
     });
  ```

- Task 11 `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "plan review is owner-only only when saved ask is enabled" — taken over from Task 4; recorded `red` after the rewrite

  ```diff
     it("plan review is owner-only only when saved ask is enabled", () => {
       const core = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC), CORE_WORKFLOWS_DOC);
       const rendered = parseAuthorityTable(readRepo(RENDERED_WORKFLOWS_DOC), RENDERED_WORKFLOWS_DOC);
       for (const { rows } of [core, rendered]) {
         const row = rows.find((r) => r.point === "ask:build.plan");
         expect(row, "missing ask:build.plan row").toBeDefined();
  -      expect(row!.group).toBe("4");
  -      expect(stripBackticks(row!.attribution)).toBe("owner");
  +      // An enabled plan review is answered by the manager, not held for the owner.
  +      expect(row!.group).toBe("2");
  +      expect(stripBackticks(row!.attribution)).toBe("manager");
         const prose = `${row!.trigger} ${row!.why}`;
  -      // The owner hold applies only while the saved ask is on and the run is attended.
         expect(prose).toMatch(/saved `?ask`?[^.|]*(true|enabled)|`?ask`? (is )?(true|enabled)/i);
         expect(prose).toMatch(/headless/i);
         expect(prose).toMatch(/disabled|false|off|unreviewed/i);
  -      // The manager relays the question; only the owner answers it.
  -      expect(prose).toMatch(/manager relays/i);
  -      expect(prose).toMatch(/only the owner answers/i);
  -      expect(prose).not.toMatch(/always require the owner/i);
  +      expect(prose).toMatch(/Decision order/);
  +      expect(prose).toMatch(/by: manager/);
  +      // The owner is asked only in the escalation cases.
  +      expect(prose).toMatch(/owner/i);
  +      expect(prose).toMatch(/unsure|escalat|no recommended option|cannot classify/i);
  +      expect(prose).not.toMatch(/only the owner answers/i);
  +      // Safety rows stay owner-only.
  +      for (const point of [
  +        "workflow:build.sensitive-file",
  +        "workflow:build.test-exception",
  +        "workflow:build.hard-blocker-accept",
  +      ]) {
  +        const safety = rows.find((r) => r.point === point);
  +        expect(safety, `missing ${point} row`).toBeDefined();
  +        expect(safety!.group, `${point} left Group 4`).toBe("4");
  +        expect(stripBackticks(safety!.attribution)).toBe("owner");
  +      }
       }
       expect(rendered.rows.find((r) => r.point === "ask:build.plan")?.cells).toEqual(
         core.rows.find((r) => r.point === "ask:build.plan")?.cells,
       );
  +    // The Owner-only questions clause no longer lists the plan review.
  +    const ownerOnly = readRepo(".agents/rules.md")
  +      .split("\n")
  +      .filter((line) => line.includes("Owner-only questions"))
  +      .join("\n");
  +    expect(ownerOnly).not.toMatch(/a plan review whose `?ask`? is `?true`?/);
     });
  ```

- Task 19 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "empty pending items skip writes and deferral errors retain the failure route" — taken over from Task 3; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("empty pending items skip writes and deferral errors retain the failure route", () => {
       env = { ...env, BKIT_RUNTIME: "LOCAL" };
       startRun("ship");
       const step = assumedItemsStep();
       for (const line of step.lines) runLine(line);
       expect(deferralRowsOf()).toEqual([]);
       expect(assumedPauses()).toEqual([]);
   
       // A deferral the ledger cannot take stops the step instead of reading as success.
       expect(step.text).toMatch(/non-zero[\s\S]*Failure Path/);
       fs.mkdirSync(path.join(repo, "docs", "deferrals.jsonl"), { recursive: true });
       write(`${LOG_REL}/build-decision-1-1.md`, DECISION_MD);
       runLine(`"{BKIT}" decisions counts --decision=${LOG_REL}/build-decision-1-1.md`);
  -    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" decisions apply --by=headless'));
  +    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" decisions apply --by=worker'));
       const defer = step.lines.find((l) => l.endsWith("--defer"));
       expect(defer, "no --defer line in the assumed-items step").toBeDefined();
       const failed = sh(fillLine(defer!));
       expect(failed.status, `${failed.stdout}\n${failed.stderr}`).not.toBe(0);
     });
  ```


## Unproven

- Task 9 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "a failed deferral keeps every item listed for the retry" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
- Task 16 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "a manager-answered plan review is recorded as the manager's and keeps the build at CONCERNS" — no tests step recorded a red for it (`bkit tests red --group=5`); the owner answers it at the end of the build

## Runner output — `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores

 ✓ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (16 tests) 45398ms
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 540ms
     ✓ stops the step when the command crashed or was misused 905ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
     ✓ ship pushes the held branch and opens a dev PR 1988ms
     ✓ ship gates on CI and merges the pinned head 3454ms
   ✓ choices taken without the owner reach the summary (headless, built CLI) (11)
     ✓ the build, debug and design lines end in summaries listing every choice 3934ms
     ✓ the comment body and the final message carry the same section 3944ms
     ✓ ship rolls up a design grill assumption and a build assumed accept 5901ms
     ✓ session ship lists and defers an unreviewed plan without owner pause 3808ms
     ✓ non-plan assumed items defer without owner acceptance and replay with stable keys 4283ms
     ✓ empty pending items skip writes and deferral errors retain the failure route 2359ms
     ✓ a failed deferral keeps every item listed for the retry 4071ms
     ✓ the local landing deferral command runs as documented 3354ms
     ✓ CLI decision provenance survives persistence and resume 4263ms
     ✓ an agent decision row is attributed by the built CLI and listed in its own run summary 1815ms
     ✓ a status file written before the change still produces a summary 489ms

 Test Files  1 passed (1)
      Tests  16 passed (16)
   Start at  23:15:44
   Duration  45.89s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ehB2n5/junit.xml
```
