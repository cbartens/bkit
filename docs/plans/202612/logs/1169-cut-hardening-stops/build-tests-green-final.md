Enforced: true
Verdict: null
Gaps: 20
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1169-cut-hardening-stops-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/launch.test.ts` "loadBkitEnv passes proxy, certificate, GIT_* and NPM_CONFIG_* keys from .bkit/.env" | red | passed |
| 1 | `.bkit/core/engine/commands/launch.test.ts` "launchApp starts the program BKIT_CURSOR_BIN names in .bkit/.env, and a shell value still wins" | red | passed |
| 1 | `.bkit/core/engine/commands/launch.test.ts` "launchApp reports binary not found naming the missing path BKIT_CURSOR_BIN sets in .bkit/.env" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "reads a symlinked .mcp.json and a config under a symlinked folder" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "lists a plugin folder whose name has a space or a leading dot" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "tests base accepts --out under a linked folder and keeps its accident refusals" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/branches.test.ts` "sync writes --sentinel under a linked folder inside the repository" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/branches.test.ts` "sync reports a failed --sentinel write as sentinelError and keeps its exit code" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "bkit-ship-conflict-resolve Step 11 writes the marker with one mkdir -p and touch line" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11" | red | passed |
| 6 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "shell-lex reads $'...' as one quoted word and does not decode its escapes" | red | passed |
| 7 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/runs.test.ts` "accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/status.test.ts` "issues an invocation for a status file that is a link inside the checkout, and the invocation resolves" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "rejects source edits and unsafe generated output claims" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "keeps source verified after a prior checkout-relative diagnostic output is removed" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task" | taken-over | passed |
| 11 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task" | taken-over | passed |
| 12 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in" | taken-over | passed |
| 13 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown" | taken-over | passed |
| 14 | `.bkit/core/engine/commands/launch.test.ts` "loadBkitEnv ignores a .bkit/.env that git tracks and says so" | red | passed |
| 14 | `.bkit/core/engine/commands/launch.test.ts` "launchApp does not spawn the BKIT_CURSOR_BIN that a git-tracked .bkit/.env names" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/branches.test.ts` "sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/branches.test.ts` "sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work" | red | passed |
| 17 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "secret tier › a command substitution inside a ${VAR:-...} default is still a secret read" | red | passed |
| 17 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "a force push inside a ${X:-$(...)} default is refused on every host" | red | passed |
| 18 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a .bkit/.env that git tracks through a committed .bkit folder link" | red | passed |
| 18 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a .bkit/.env that git tracks under another letter case" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel" | red | passed |

## Gaps

- Task 1 `delete-still-referenced` — DELETE `BLOCKED_DOTENV_KEYS` in `.bkit/core/engine/commands/launch.ts` is still referenced: `docs/decisions.jsonl:958`, `docs/plans/202611/1120-add-bkit-antigravity-plan.md:180`, `docs/plans/202611/1120-add-bkit-antigravity-plan.md:190`, `docs/plans/202611/logs/1120-add-bkit-antigravity/build-brief-3-1.md:71`, `docs/plans/202611/logs/1120-add-bkit-antigravity/build-brief-3-1.md:80`, and 23 more — Fixable: null — log: TASK 1: delete-still-referenced — Fixable: null
- Task 1 `delete-still-referenced` — DELETE `BLOCKED_DOTENV_PREFIXES` in `.bkit/core/engine/commands/launch.ts` is still referenced: `docs/decisions.jsonl:958`, `docs/plans/202611/logs/1120-add-bkit-antigravity/build-diff-3-1.md:203`, `docs/plans/202611/logs/1120-add-bkit-antigravity/build-diff-3-1.md:210`, `docs/plans/202611/logs/1120-add-bkit-antigravity/build-diff-3-1.md:267`, `docs/plans/202611/logs/1120-add-bkit-antigravity/build-diff-3-1.md:272`, and 2 more — Fixable: null — log: TASK 1: delete-still-referenced — Fixable: null
- Task 1 `delete-still-referenced` — DELETE `isBlockedDotenvKey` in `.bkit/core/engine/commands/launch.ts` is still referenced: `docs/decisions.jsonl:958`, `docs/plans/202611/1120-add-bkit-antigravity-plan.md:178`, `docs/plans/202611/1120-add-bkit-antigravity-plan.md:180`, `docs/plans/202611/1120-add-bkit-antigravity-plan.md:190`, `docs/plans/202611/logs/1120-add-bkit-antigravity/build-brief-3-1.md:63`, and 23 more — Fixable: null — log: TASK 1: delete-still-referenced — Fixable: null
- Task 2 `delete-still-referenced` — DELETE `resolveRepoRegularFile` in `.bkit/core/engine/checks/tips/detect.ts` is still referenced: `docs/plans/202611/logs/1123-align-mcp-tool/build-diff-5-1.md:455`, `docs/plans/202611/logs/1123-align-mcp-tool/build-diff-5-1.md:483`, `docs/plans/202611/logs/1123-align-mcp-tool/build-diff-5-1.md:495`, `docs/plans/202611/logs/1123-align-mcp-tool/build-diff-5-1.md:931`, `docs/plans/202611/logs/1123-align-mcp-tool/build-diff-5-1.md:962`, and 10 more — Fixable: null — log: TASK 2: delete-still-referenced — Fixable: null
- Task 2 `delete-still-referenced` — DELETE `isSafePluginDirName` in `.bkit/core/engine/checks/tips/detect.ts` is still referenced: `docs/plans/202611/1123-align-mcp-tool-plan.md:712`, `docs/plans/202611/1123-align-mcp-tool-plan.md:714`, `docs/plans/202611/1123-align-mcp-tool-plan.md:716`, `docs/plans/202611/1123-align-mcp-tool-plan.md:717`, `docs/plans/202611/logs/1123-align-mcp-tool/build-brief-6-1.md:68`, and 31 more — Fixable: null — log: TASK 2: delete-still-referenced — Fixable: null
- Task 3 `delete-still-referenced` — DELETE `checkoutRelativeForContainment` in `.bkit/core/engine/commands/workflow/tests.ts` is still referenced: `docs/decisions.jsonl:964`, `docs/decisions.jsonl:965`, `docs/plans/202611/logs/1052-helper-timers-build/build-diff-2-1.md:1317`, `docs/plans/202611/logs/1052-helper-timers-build/build-diff-2-1.md:1353`, `docs/plans/202611/logs/1052-helper-timers-build/build-diff-2-1.md:822`, and 10 more — Fixable: null — log: TASK 3: delete-still-referenced — Fixable: null
- Task 3 `delete-still-referenced` — DELETE `publishTargetProblem` in `.bkit/core/engine/commands/workflow/tests.ts` is still referenced: `.bkit/core/engine/commands/workflow/junit.ts:270`, `.bkit/core/engine/commands/workflow/tests-base.ts:41`, `.bkit/core/engine/commands/workflow/tests-base.ts:808`, `.bkit/core/engine/commands/workflow/tests.ts:385`, `.bkit/core/engine/commands/workflow/tests.ts:390`, and 15 more — Fixable: null — log: TASK 3: delete-still-referenced — Fixable: null
- Task 3 `delete-still-referenced` — DELETE `checkoutRelativeForOutContainment` in `.bkit/core/engine/commands/workflow/tests-base.ts` is still referenced: `docs/decisions.jsonl:964`, `docs/decisions.jsonl:965`, `docs/plans/202611/logs/1052-helper-timers-build/build-diff-3-1.md:1069`, `docs/plans/202611/logs/1052-helper-timers-build/build-diff-3-1.md:1124`, `docs/plans/202611/logs/1052-helper-timers-build/build-diff-3-1.md:610`, and 12 more — Fixable: null — log: TASK 3: delete-still-referenced — Fixable: null
- Task 3 `delete-still-referenced` — DELETE `assertSafeWriteTarget` in `.bkit/core/engine/commands/workflow/tests-base.ts` is still referenced: `docs/decisions.jsonl:964`, `docs/decisions.jsonl:965`, `docs/plans/202611/logs/1052-helper-timers-build/build-diff-4-1.md:1634`, `docs/plans/202611/logs/1052-helper-timers-build/build-diff-4-1.md:1687`, `docs/plans/202611/logs/1052-helper-timers-build/build-diff-4-1.md:1690`, and 11 more — Fixable: null — log: TASK 3: delete-still-referenced — Fixable: null
- Task 4 `delete-still-referenced` — DELETE `sentinelSafeParent` in `.bkit/core/engine/commands/workflow/branches.ts` is still referenced: `docs/deferrals.jsonl:558` — Fixable: null — log: TASK 4: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `changedTestItemMatches` in `.bkit/core/engine/commands/workflow/tests.ts` is still referenced: `docs/decisions.jsonl:957`, `docs/plans/202611/1002-build-one-planned-plan.md:100`, `docs/plans/202611/1002-build-one-planned-plan.md:101`, `docs/plans/202611/1002-build-one-planned-plan.md:372`, `docs/plans/202611/1002-build-one-planned-plan.md:374`, and 85 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `decisionCommitAllowed` in `.bkit/core/engine/commands/workflow/tests.ts` is still referenced: `docs/decisions.jsonl:957`, `docs/plans/202611/logs/1002-build-one-planned/build-diff-5-1.md:1105`, `docs/plans/202611/logs/1002-build-one-planned/build-diff-5-1.md:1235`, `docs/plans/202611/logs/1002-build-one-planned/build-diff-5-1.md:1346`, `docs/plans/202611/logs/1002-build-one-planned/build-diff-5-1.md:983`, and 7 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `decisionApprovalRowIndex` in `.bkit/core/engine/commands/workflow/tests.ts` is still referenced: `docs/decisions.jsonl:957`, `docs/plans/202611/logs/1002-build-one-planned/build-diff-6-1.md:501`, `docs/plans/202611/logs/1002-build-one-planned/build-diff-6-1.md:575`, `docs/plans/202611/logs/1002-build-one-planned/build-diff-6-1.md:752`, `docs/plans/202611/logs/1002-build-one-planned/build-diff-6-1.md:794`, and 2 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `buildChangedTestApprovals` in `.bkit/core/engine/commands/workflow/tests.ts` is still referenced: `docs/decisions.jsonl:957`, `docs/plans/202611/1002-build-one-planned-plan.md:320`, `docs/plans/202611/1002-build-one-planned-plan.md:322`, `docs/plans/202611/1002-build-one-planned-plan.md:324`, `docs/plans/202611/1002-build-one-planned-plan.md:349`, and 76 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `LockApprovalContext` in `.bkit/core/engine/commands/workflow/tests.ts` is still referenced: `docs/plans/202611/logs/1002-build-one-planned/build-diff-4-1.md:1310`, `docs/plans/202611/logs/1002-build-one-planned/build-diff-4-1.md:1352`, `docs/plans/202611/logs/1002-build-one-planned/build-diff-4-1.md:1438`, `docs/plans/202611/logs/1002-build-one-planned/build-diff-4-1.md:1552`, `docs/plans/202611/logs/1002-build-one-planned/build-diff-5-1.md:1030`, and 2 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `verifyRowLoosened` in `.bkit/core/engine/commands/workflow/steps.ts` is still referenced: `docs/decisions.jsonl:963` — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `realpathNative` in `.bkit/core/engine/commands/workflow/steps.ts` is still referenced: `docs/decisions.jsonl:963` — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `canonicalPath` in `.bkit/core/engine/commands/workflow/steps.ts` is still referenced: `.bkit/core/engine/commands/workflow/tracker.ts:1977`, `.bkit/core/engine/commands/workflow/tracker.ts:2003`, `.bkit/core/engine/commands/workflow/tracker.ts:2022`, `.bkit/core/engine/commands/workflow/tracker.ts:2023`, `dist/commands/workflow/tracker.js:1648`, and 23 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `requireUnprovenOrLoosenedPlanTests` in `.bkit/core/engine/commands/workflow/steps.ts` is still referenced: `docs/decisions.jsonl:963` — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 9 `delete-still-referenced` — DELETE `manifestMatchesReceipt` in `.bkit/core/engine/commands/workflow/tests-base.ts` is still referenced: `docs/deferrals.jsonl:633`, `docs/plans/202611/logs/1052-helper-timers-build/build-diff-1-1.md:3001`, `docs/plans/202611/logs/1052-helper-timers-build/build-diff-1-1.md:3113`, `docs/plans/202611/logs/1052-helper-timers-build/build-diff-1-1.md:5173`, `docs/plans/202611/logs/1052-helper-timers-build/build-diff-1-1.md:5266`, and 13 more — Fixable: null — log: TASK 9: delete-still-referenced — Fixable: null

## Taken over

- Task 10 `.bkit/core/engine/commands/workflow/tests.test.ts` "a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task" — taken over from Task 5; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task", () => {
       git("config", "commit.gpgsign", "false");
       const TEST = "src/a.test.ts";
       const NAME = "adds a row";
       const STATUS = "logs/status.jsonl";
       const PLAN_REL = "plan.md";
       const body = (n: number) => `it('${NAME}', () => {\n  expect(rows()).toBe(${n});\n});\n`;
       const planBody = [
         "# Plan",
         "",
         "<!-- bkit:group 1 start -->",
         "### TASK GROUP 1: Rows",
         "<!-- bkit:task 1 start -->",
         "- [x] **TASK 1:** Add rows",
         "  - **DONE WHEN:** passes",
         "  - **TEST FIRST:**",
         `    - \`${TEST}\` \`${NAME}\` fails on the stub`,
         "<!-- bkit:task 1 end -->",
         "<!-- bkit:group 1 end -->",
         "",
       ].join("\n");
   
       fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
       fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
       fs.writeFileSync(path.join(cwd, PLAN_REL), planBody);
       fs.writeFileSync(path.join(cwd, TEST), body(1));
       git("add", "-A");
       git("commit", "-q", "-m", "initial");
   
       const statusAbs = path.join(cwd, STATUS);
  -    const planAbs = path.join(cwd, PLAN_REL);
       const redBlob = git("hash-object", "-w", TEST);
       fs.writeFileSync(
         statusAbs,
         [
           JSON.stringify({
             type: "workflow-started",
             workflow: "build",
             at: "2026-11-01T04:00:00Z",
             parentSha: git("rev-parse", "HEAD"),
             decisionLayout: "rows",
           }),
           JSON.stringify({
             type: "step-done",
             workflow: "build",
             step: "build-tests-red",
             status: "DONE",
             at: "2026-11-01T05:00:00Z",
             parentSha: git("rev-parse", "HEAD"),
             group: 1,
             attempt: 1,
             enforced: true,
             artifacts: ["logs/build-tests-red-1-1.md"],
             tests: [
               {
                 task: 1,
                 test: TEST,
                 testName: NAME,
                 state: "red",
                 blob: redBlob,
                 block: blockHash(body(1), NAME),
               },
             ],
           }),
         ].join("\n") + "\n",
       );
       git("add", "-A");
       git("commit", "-q", "-m", "chore(1-x): tests-red group 1");
   
       fs.writeFileSync(path.join(cwd, TEST), body(2));
       fs.appendFileSync(
         statusAbs,
         JSON.stringify({
           type: "step-done",
           workflow: "build",
           step: "build-plan-tasks",
           status: "DONE",
           at: "2026-11-01T05:05:00Z",
           parentSha: git("rev-parse", "HEAD"),
           group: 1,
           attempt: 1,
           artifacts: ["logs/build-plan-tasks-1-log.md"],
           changedTests: [
             {
               task: 1,
               test: TEST,
               testName: NAME,
               reason: "setup update",
               blob: redBlob,
               after: git("hash-object", "-w", TEST),
               block: blockHash(body(2), NAME),
             },
           ],
         }) + "\n",
       );
       git("add", "-A");
       git("commit", "-q", "-m", "chore(1-x): plan-tasks group 1");
   
       fs.writeFileSync(
         path.join(cwd, "logs/build-decision-1-1.md"),
         [
           "Question: CHANGED_TESTS",
           "From: summary",
           "Pause step: 15",
           "Plan: plan.md",
           "",
           `**Q1 — Task 1 \`${TEST}\` \`${NAME}\`:** Planned test \`${TEST}\` \`${NAME}\` was modified by a code step (setup update). Accept the change?`,
           "A) Accept — keep the recorded test change",
           "B) Stop — stop the build and hand over",
           "Recommended: A) Accept — legacy changedTests approval",
           "Default if unanswered: the run waits for you",
           "",
         ].join("\n"),
       );
       fs.appendFileSync(
         statusAbs,
         [
           JSON.stringify({
             type: "decision-counts",
             workflow: "build",
             at: "2026-11-01T05:10:00Z",
             file: "logs/build-decision-1-1.md",
           }),
           JSON.stringify({
             type: "decision-answer",
             workflow: "build",
             at: "2026-11-01T05:10:01Z",
             file: "logs/build-decision-1-1.md",
             q: 1,
             answer: "Accept — the owner's choice (owner, 2026-11-01)",
             by: "owner",
           }),
           JSON.stringify({
             type: "step-done",
             workflow: "build",
             step: "build-decision",
             status: "DONE",
             at: "2026-11-01T05:10:02Z",
             parentSha: git("rev-parse", "HEAD"),
             attempt: 1,
             route: "summary",
             artifacts: ["logs/build-decision-1-1.md"],
           }),
         ].join("\n") + "\n",
       );
       git("add", "logs/build-decision-1-1.md", STATUS);
       git("commit", "-q", "-m", "chore(1-x): changed-tests decision");
   
  -    expect(touchedTests(cwd, STATUS, "build", planBody, planAbs).map((t) => t.name)).toEqual([
  -      NAME,
  -    ]);
  +    const touched = touchedTests(cwd, STATUS, "build", planBody);
  +    expect(touched.map((t) => t.name)).toEqual([NAME]);
  +    // The answered decision approves nothing: the baseline stays the recorded red, so the test
  +    // is still reported touched and a takeover task follows.
  +    expect(touched[0]).toMatchObject({
  +      task: 1,
  +      test: TEST,
  +      fromChange: false,
  +      reasons: [],
  +      block: blockHash(body(2), NAME),
  +    });
     });
  ```

- Task 11 `.bkit/core/engine/commands/workflow/tests.test.ts` "a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task" — taken over from Task 5; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task", () => {
       git("config", "commit.gpgsign", "false");
       const TEST = "src/a.test.ts";
       const NAME = "adds a row";
       const STATUS = "logs/status.jsonl";
       const PLAN_REL = "plan.md";
       const body = (n: number) => `it('${NAME}', () => {\n  expect(rows()).toBe(${n});\n});\n`;
       const planBody = [
         "# Plan",
         "",
         "<!-- bkit:group 1 start -->",
         "### TASK GROUP 1: Rows",
         "<!-- bkit:task 1 start -->",
         "- [x] **TASK 1:** Add rows",
         "  - **DONE WHEN:** passes",
         "  - **TEST FIRST:**",
         `    - \`${TEST}\` \`${NAME}\` fails on the stub`,
         "<!-- bkit:task 1 end -->",
         "<!-- bkit:group 1 end -->",
         "",
       ].join("\n");
   
       fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
       fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
       fs.writeFileSync(path.join(cwd, PLAN_REL), planBody);
       fs.writeFileSync(path.join(cwd, TEST), body(1));
       git("add", "-A");
       git("commit", "-q", "-m", "initial");
   
       const statusAbs = path.join(cwd, STATUS);
  -    const planAbs = path.join(cwd, PLAN_REL);
       const redBlob = git("hash-object", "-w", TEST);
       fs.writeFileSync(
         statusAbs,
         [
           JSON.stringify({
             type: "workflow-started",
             workflow: "build",
             at: "2026-11-01T04:00:00Z",
             parentSha: git("rev-parse", "HEAD"),
             decisionLayout: "rows",
           }),
           JSON.stringify({
             type: "step-done",
             workflow: "build",
             step: "build-tests-red",
             status: "DONE",
             at: "2026-11-01T05:00:00Z",
             parentSha: git("rev-parse", "HEAD"),
             group: 1,
             attempt: 1,
             enforced: true,
             artifacts: ["logs/build-tests-red-1-1.md"],
             tests: [
               {
                 task: 1,
                 test: TEST,
                 testName: NAME,
                 state: "red",
                 blob: redBlob,
                 block: blockHash(body(1), NAME),
               },
             ],
           }),
         ].join("\n") + "\n",
       );
       git("add", "-A");
       git("commit", "-q", "-m", "chore(1-x): tests-red group 1");
   
       fs.writeFileSync(path.join(cwd, TEST), body(2));
       fs.appendFileSync(
         statusAbs,
         JSON.stringify({
           type: "step-done",
           workflow: "build",
           step: "build-plan-tasks",
           status: "DONE",
           at: "2026-11-01T05:05:00Z",
           parentSha: git("rev-parse", "HEAD"),
           group: 1,
           attempt: 1,
           artifacts: ["logs/build-plan-tasks-1-log.md"],
           changedTests: [
             {
               task: 1,
               test: TEST,
               testName: NAME,
               reason: "setup update",
               blob: redBlob,
               after: git("hash-object", "-w", TEST),
               block: blockHash(body(2), NAME),
             },
           ],
         }) + "\n",
       );
       git("add", "-A");
       git("commit", "-q", "-m", "chore(1-x): plan-tasks group 1");
   
       fs.writeFileSync(
         path.join(cwd, "logs/build-decision-1-1.md"),
         [
           "Question: CHANGED_TESTS",
           "From: summary",
           "Pause step: 15",
           "Plan: plan.md",
           "",
           `**Q1 — Task 1 \`${TEST}\` \`${NAME}\`:** Planned test \`${TEST}\` \`${NAME}\` was modified by a code step (setup update). Accept the change?`,
           "A) Accept — keep the recorded test change",
           "B) Stop — stop the build and hand over",
           "Recommended: A) Accept — legacy changedTests approval",
           "Default if unanswered: the run waits for you",
           "",
         ].join("\n"),
       );
       fs.appendFileSync(
         statusAbs,
         [
           JSON.stringify({
             type: "decision-counts",
             workflow: "build",
             at: "2026-11-01T05:10:00Z",
             file: "logs/build-decision-1-1.md",
           }),
           JSON.stringify({
             type: "decision-answer",
             workflow: "build",
             at: "2026-11-01T05:10:01Z",
             file: "logs/build-decision-1-1.md",
             q: 1,
             answer: "Accept — the owner's choice (owner, 2026-11-01)",
             by: "owner",
           }),
           JSON.stringify({
             type: "step-done",
             workflow: "build",
             step: "build-decision",
             status: "DONE",
             at: "2026-11-01T05:10:02Z",
             parentSha: git("rev-parse", "HEAD"),
             attempt: 1,
             route: "summary",
             artifacts: ["logs/build-decision-1-1.md"],
           }),
         ].join("\n") + "\n",
       );
       git("add", "logs/build-decision-1-1.md", STATUS);
       git("commit", "-q", "-m", "chore(1-x): changed-tests decision");
   
  -    expect(touchedTests(cwd, STATUS, "build", planBody, planAbs).map((t) => t.name)).toEqual([
  -      NAME,
  -    ]);
  +    const touched = touchedTests(cwd, STATUS, "build", planBody);
  +    expect(touched.map((t) => t.name)).toEqual([NAME]);
  +    // The answered decision approves nothing: the baseline stays the recorded red, so the test
  +    // is still reported touched and a takeover task follows.
  +    expect(touched[0]).toMatchObject({
  +      task: 1,
  +      test: TEST,
  +      fromChange: false,
  +      reasons: [],
  +      block: blockHash(body(2), NAME),
  +    });
     });
  ```

- Task 12 `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in" — taken over from Task 7; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in", () => {
     modify(repo);
     expect(git(worktree, ["status", "--porcelain"])).toBe("");
     for (const command of [
       "export GIT_DIR={main}/.git; git reset --hard",
       "export GIT_WORK_TREE={main}; git reset --hard",
       "GIT_DIR={main}/.git; export GIT_DIR; git reset --hard",
  +    "GIT_DIR={main}/.git; git reset --hard",
  +    "GIT_WORK_TREE={main}; git reset --hard",
     ].map(fill)) {
       expect({ command, tier: tierAt(worktree, command) }).toMatchObject({
         command,
         tier: expect.not.stringMatching(/^deny$/),
       });
       expect(RUNS).toContain(tierAt(worktree, command));
     }
     // the kept forms: a GIT_DIR on the git command's own prefix and a cd still follow
     expect(verdictAt(worktree, fill("GIT_DIR={main}/.git git reset --hard"))).toMatchObject({
       tier: "deny",
       table: "hard",
     });
     expect(verdictAt(worktree, fill("cd {main} && git reset --hard"))).toMatchObject({
       tier: "deny",
       table: "hard",
     });
   });
  ```

- Task 13 `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown" — taken over from Task 9; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown", async () => {
       const report = (message: string) =>
         `<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="x"><failure message="${message}"/></testcase></testsuite>`;
       const diagnoseCapture = async (f: ReturnType<typeof producerFixture>) =>
         bkit(
           f.cwd,
           "tests",
           "base",
           "--log=evidence/gate.log",
           `--file=${f.status}`,
           "--workflow=build",
           `--out=${f.out}`,
           "--diagnose",
         );
   
       // Same-size rewrite of a sealed report: no hash check, so it reads as recorded.
       const same = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
       const sameGate = await runFailedGate(
         same,
         { reports: { "gate.xml": report("boom") } },
         { log: "evidence/gate.log" },
       );
       const sameXml = sameGate.capture.sealedFiles.find((p) => p.endsWith(".xml"))!;
       expect(sameXml).toBeTruthy();
       const original = fs.readFileSync(sameXml, "utf8");
       const rewritten = original.replace("boom", "bomb");
       expect(rewritten).not.toBe(original);
       expect(Buffer.byteLength(rewritten)).toBe(Buffer.byteLength(original));
       fs.writeFileSync(sameXml, rewritten);
  -    same.setDiagRunner({ callsFile: path.join(same.root, "sync/same-size-calls.jsonl") });
  +    same.setDiagRunner({
  +      callsFile: path.join(same.root, "sync/same-size-calls.jsonl"),
  +      defaultReport:
  +        '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="x"/></testsuite>',
  +    });
       const asRecorded = await diagnoseCapture(same);
       expect(asRecorded.code, asRecorded.err).toBe(0);
       expect(asRecorded.json.diagnostic.verdict).not.toBe("unknown");
       expect(asRecorded.json.diagnostic).toMatchObject({
         verdict: "PASS",
         sourceStatus: "verified",
         evidenceStatus: "complete",
       });
   
       // A sealed report shorter than the manifest's recorded size is unknown.
       const short = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
       const shortGate = await runFailedGate(
         short,
         { reports: { "gate.xml": report("boom") } },
         { log: "evidence/gate.log" },
       );
       const shortXml = shortGate.capture.sealedFiles.find((p) => p.endsWith(".xml"))!;
       fs.writeFileSync(shortXml, fs.readFileSync(shortXml, "utf8").slice(0, -10));
       short.setDiagRunner({ callsFile: path.join(short.root, "sync/short-calls.jsonl") });
       const cut = await diagnoseCapture(short);
       expect(cut.code, cut.err).toBe(0);
       expect(cut.json.diagnostic).toMatchObject({ verdict: "unknown", evidenceStatus: "unverified" });
     });
  ```

