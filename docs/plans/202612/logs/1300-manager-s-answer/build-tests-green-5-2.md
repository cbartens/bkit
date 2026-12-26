Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1300-manager-s-answer-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a question the owner already answered" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=worker refuses a plan review passed with another build point when build.plan asks the owner" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "counts shows the manager command and both owner command forms with the absolute decision file path" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "counts handover show holds no absolute checkout path in a bound managed run" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "check prints the same handover show on resume" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "counts and check write no absolute checkout path to the decision file or the status log in a bound managed run" | passed-accepted | passed |
| 15 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Decision Pause step 7 quotes the handover show, never PAUSE_SHOW" | red | passed |

## Gaps

None.

## Already landed

- Task 15 `.bkit/core/engine/commands/workflow/decisions.test.ts` "counts and check write no absolute checkout path to the decision file or the status log in a bound managed run" — passed at the group's red, and the tests step accepted it: the current code already writes no absolute checkout path to the decision file or status log; the test guards the code step against adding one; no red is due

## Taken over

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

