Enforced: true
Verdict: null
Gaps: 1
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1300-manager-s-answer-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/ledgers/migrate.test.ts` "migrateStatusAnswerText rewrites old decision-answer by values to worker and owner with why rerun" | red | passed |
| 1 | `.bkit/core/engine/ledgers/migrate.test.ts` "migrateStatusAnswerText leaves other rows, by ship and rewritten rows unchanged and drops an old copy of a rewritten row" | red | passed |
| 1 | `.bkit/core/engine/install/version-file.test.ts` "mergeCanonicalHashes keeps status logs out of canonicalHashes" | red | passed |
| 1 | `.bkit/core/engine/install/modules/core.integration.test.ts` "migrateDecisionAnswerBy (via runBkitDocs) rewrites old status rows once and a dry run records the same writes" | red | passed |
| 1 | `.bkit/core/engine/install/modules/core.integration.test.ts` "migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged" | no row | passed |
| 2 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an automatic Stop by worker stays automatic in a live session" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/counters.test.ts` "a Try again with why rerun does not count as the owner continuing" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a gate re-run answered by owner with why rerun resolves the failed gate" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a gate re-run answered by manager with why rerun resolves the failed gate" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a gate-only Try again by worker clears the no-code fixer's FAIL when its gate passes directly" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a gate-only Try again by manager clears the no-code fixer's FAIL when its gate passes directly" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=worker records by worker with why ask:false at an ask:false point" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=worker records why headless in a headless run" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=worker refuses an ask:true point in an attended run" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply refuses a retired --by value and names owner, manager and worker" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "route --rerun records Try again by owner with why rerun" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record writes by worker on every row" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a choice line names who decided before how" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager answer in a managed run reaches the build summary" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager Accept is listed as assumed, not confirmed by you, at ship" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "the build, debug and design lines end in summaries listing every choice" | red | passed |
| 4 | `.bkit/core/engine/commands/lib.test.ts` "managedRunFor matches a marker line naming the FID or its issue number" | red | passed |
| 4 | `.bkit/core/engine/commands/lib.test.ts` "managedRunFor finds the marker from a linked worktree" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "route --rerun in a bound managed run records Try again by manager with why rerun" | red | passed |
| 11 | `.bkit/core/engine/install/modules/core.integration.test.ts` "migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "route --rerun records Try again by owner with why rerun" | taken-over | passed |
| 5 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a verify loop question is the manager's for every option" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a verify gap is the manager's to fix and the owner's to accept" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a challenge Accept is the manager's for MEDIUM and the owner's for HIGH" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a challenge finding with no readable severity is the owner's to accept" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an item with no recommended option is the owner's for every option" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a Sensitive files item is the owner's for every option" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a plan review is the owner's and names ask:build.plan" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an unknown pause question is the owner's and reads unclassified" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "each owner-only pause question names its table point" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "the engine's who-may-answer points match the authority table groups" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager answers a verify loop question in a bound managed run" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses when no active marker lists the FID" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager needs --step and --goal at step 6" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager records Accept as Accept (assumed)" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a manager Try again at a used-up verify loop grants one more fix round" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a plan review and names ask:build.plan" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager writes no row when one answer in the call is owner only" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses an owner-only pause and route still waits for the owner" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer reads a challenge task's severity from the plan's task blocks, not a fenced example" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager takes a MEDIUM challenge Accept when a fenced example shows the same task as HIGH" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "answers nulls a manager answer outside an active managed run and flags it" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Decision Pause step 5 asks the owner about an item decisions answers flags" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "counts shows who may answer each option in a bound managed run" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "counts shows an unclassified pause as owner only" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "counts shows the manager command and both owner command forms with the absolute decision file path" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "counts shows only the owner command form for the host the run's host file names" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "check shows the same who-may-answer lines on resume" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a question the owner already answered" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=worker refuses a plan review passed with another build point when build.plan asks the owner" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "counts shows the manager command and both owner command forms with the absolute decision file path" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "counts handover show holds no absolute checkout path in a bound managed run" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "check prints the same handover show on resume" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "counts and check write no absolute checkout path to the decision file or the status log in a bound managed run" | passed-accepted | passed |
| 15 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Decision Pause step 7 quotes the handover show, never PAUSE_SHOW" | red | passed |
| 17 | `.bkit/core/engine/ledgers/migrate.test.ts` "migrateStatusLogs leaves the target of a symbolic link at its temporary path unchanged" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "counts in a linked worktree prints the owner command with the main checkout's bkit path" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a question whose recorded answer already carries a fix task" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a pause a build-decision row already routed" | red | passed |

## Gaps

- Task 5 `delete-still-referenced` — DELETE `SEVERITY` in `.bkit/core/engine/commands/workflow/summary.ts` is still referenced: `.bkit/core/engine/commands/workflow/open-decision.ts:1248`, `.bkit/core/engine/commands/workflow/open-decision.ts:23`, `.bkit/core/engine/commands/workflow/plan-blocks.ts:35`, `.bkit/core/engine/commands/workflow/summary.ts:1068`, `.bkit/core/engine/commands/workflow/summary.ts:1088`, and 10 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null

## Already landed

- Task 15 `.bkit/core/engine/commands/workflow/decisions.test.ts` "counts and check write no absolute checkout path to the decision file or the status log in a bound managed run" — passed at the group's red, and the tests step accepted it: the current code already writes no absolute checkout path to the decision file or status log; the test guards the code step against adding one; no red is due

## Taken over

- Task 11 `.bkit/core/engine/commands/workflow/decisions.test.ts` "route --rerun records Try again by owner with why rerun" — taken over from Task 3; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("route --rerun records Try again by owner with why rerun", async () => {
       const f = fixture({ pause: redGatePause() });
       const r = await f.route("--rerun");
       expect(r.code, r.err).toBe(0);
       const lines = rawAnswers(f.status);
       expect(lines).toHaveLength(1);
  -    expect(lines[0]).toContain('"by":"owner"');
  -    expect(lines[0]).toContain('"why":"rerun"');
  -    expect(lines[0]).not.toContain('"by":"rerun"');
  +    const row = JSON.parse(String(lines[0])) as Record<string, unknown>;
  +    expect(row["by"]).toBe("owner");
  +    expect(row["why"]).toBe("rerun");
     });
  ```

- Task 15 `.bkit/core/engine/commands/workflow/decisions.test.ts` "counts shows the manager command and both owner command forms with the absolute decision file path" — taken over from Task 9; recorded `red` after the rewrite

  ```diff
     it.each([{ host: undefined }, { host: "mystery-host" }])(
       "counts shows the manager command and both owner command forms with the absolute decision file path",
       async ({ host }) => {
         const { root, logs } = checkout();
         fs.mkdirSync(path.join(root, "node_modules/.bin"), { recursive: true });
         fs.writeFileSync(path.join(root, "node_modules/.bin/bkit"), "#!/bin/sh\n");
         bindManagedRun(root, "7-x", host);
  -      const { out, show } = await counted(root, logs);
  +      const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
  +      seedStatus(logs);
  +      const r = await run(["decisions", "counts", `--decision=${out}`], root);
  +      expect(r.code, r.err).toBe(0);
  +      const show = r.json.show as string[];
  +      const handover = r.json.handoverShow as string[];
         const text = show.join("\n");
         const manager = show.find((l) => l.includes("--by=manager"));
         expect(manager).toBeDefined();
         expect(manager).toContain(out);
         expect(manager).toContain("node_modules/.bin/bkit");
         const codex = show.find((l) => l.includes(CODEX_FORM));
         const other = show.find((l) => OTHER_FORM.test(l));
         expect(codex).toBeDefined();
         expect(other).toBeDefined();
         expect(codex).toContain(out);
         expect(other).toContain(out);
         expect(around(show, CODEX_FORM)).toMatch(/codex/i);
         expect(around(show, other as string)).toMatch(/claude/i);
         expect(text).not.toContain("--by=headless");
  +      expect(Array.isArray(handover)).toBe(true);
  +      const handoverText = handover.join("\n");
  +      expect(handoverText).not.toContain("--by=manager");
  +      expect(handoverText).not.toContain("--by=owner");
  +      expect(handoverText).toContain("Who may answer:");
       },
     );
  ```


## Unproven

- Task 1 `.bkit/core/engine/install/modules/core.integration.test.ts` "migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged" — no tests step recorded a red for it (`bkit tests red --group=1`); the owner answers it at the end of the build
