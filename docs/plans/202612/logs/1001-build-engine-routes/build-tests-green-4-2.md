Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1001-build-engine-routes-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed" | taken-over | passed |
| 12 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions skip refuses continue when a decision header says no source change while git diff shows modified source" | taken-over | passed |
| 12 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once" | taken-over | passed |
| 12 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone" | taken-over | passed |
| 12 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route overrides a header claiming no source change when git diff shows a source change since verify" | taken-over | passed |
| 12 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses" | taken-over | passed |
| 12 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red" | taken-over | passed |
| 13 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source" | taken-over | passed |
| 13 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers" | taken-over | passed |
| 13 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false" | taken-over | passed |
| 13 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 12 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed", async () => {
       const { root, logs, sha, src } = verifiedCheckout();
       const file = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
       const status = writeStatus(logs, [verifiedAt(sha)]);
  +    commitAll(root, "chore(9-x): plan-verify attempt 1");
   
       // The flag is gone: the orchestrator no longer supplies the fact.
       const before = fs.readFileSync(status, "utf-8");
       const flagged = await run(
         ["decisions", "counts", `--decision=${file}`, "--source-changed=false"],
         root,
       );
       expect(flagged.code).toBe(2);
       expect(fs.readFileSync(status, "utf-8")).toBe(before);
   
       // A pause with no loop, no --file and no --group: the status log and group come from the pause.
       const clean = await run(["decisions", "counts", `--decision=${file}`], root);
       expect(clean.code).toBe(0);
       expect(countsRowsOf(logs).at(-1)).toMatchObject({ sourceChanged: false });
   
  +    // An uncommitted edit is no source change since the verify step's commit.
       fs.writeFileSync(src, "export const a = 2;\n");
  +    const uncommitted = await run(["decisions", "counts", `--decision=${file}`], root);
  +    expect(uncommitted.code).toBe(0);
  +    expect(countsRowsOf(logs).at(-1)).toMatchObject({ sourceChanged: false });
  +
  +    // The same edit committed after the verify step's commit is.
  +    commitAll(root, "fix: change a");
       const changed = await run(["decisions", "counts", `--decision=${file}`], root);
       expect(changed.code).toBe(0);
       expect(countsRowsOf(logs).at(-1)).toMatchObject({ sourceChanged: true });
   
       // A loop question reads the same fact from the verified rounds' commit.
       const loop = await run(
         [
           "decisions",
           "counts",
           `--decision=${file}`,
           "--loop=verify",
           `--file=${status}`,
           "--group=1",
           "--attempt=2",
           "--max=2",
         ],
         root,
       );
       expect(loop.code).toBe(0);
       expect(countsRowsOf(logs).at(-1)).toMatchObject({ sourceChanged: true });
   
       // Unknown evidence is omitted, never false, null or "null", and an older clean value is not kept.
       fs.writeFileSync(src, "export const a = 1;\n");
       writeStatus(logs, [...countsRowsOf(logs), { ...verifiedAt(sha), parentSha: "0".repeat(40) }]);
       const unknown = await run(["decisions", "counts", `--decision=${file}`], root);
       expect(unknown.code).toBe(0);
       const last = countsRowsOf(logs).at(-1)!;
       expect(last).not.toHaveProperty("sourceChanged");
       expect(JSON.stringify(unknown.json)).not.toMatch(/"sourceChanged":\s*(false|null|"null")/);
     });
  ```

- Task 12 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions skip refuses continue when a decision header says no source change while git diff shows modified source" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("decisions skip refuses continue when a decision header says no source change while git diff shows modified source", async () => {
       const { root, logs, sha, src } = verifiedCheckout();
       const file = path.join(logs, "build-decision-1-1.md");
       fs.writeFileSync(
         file,
         [
           "Status: DECIDED",
           "From: verify",
           "Group: 1",
           "Source changed: false",
           "",
           "**Q1 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
           "A) Accept — the item is recorded as accepted",
           "B) Fix now — a fix task is added to the plan",
           "Recommended: A) Accept — the caller already caps it",
           "Decision: Accept — the caller caps it",
           "",
         ].join("\n"),
       );
       const skip = () => run(["decisions", "skip", `--file=${file}`], root);
   
       writeStatus(logs, [verifiedAt(sha)]);
  +    commitAll(root, "chore(9-x): plan-verify attempt 1");
       const clean = await skip();
       expect(clean.code).toBe(0);
       expect(clean.json).toEqual({ route: "continue", problem: null });
   
  +    // An uncommitted edit is no source change since the verify step's commit.
       fs.writeFileSync(src, "export const a = 2;\n");
  +    const uncommitted = await skip();
  +    expect(uncommitted.code).toBe(0);
  +    expect(uncommitted.json).toEqual({ route: "continue", problem: null });
  +
  +    // The same edit committed after the verify step's commit is.
  +    commitAll(root, "fix: change a");
       const changed = await skip();
       expect(changed.code).toBe(1);
       expect(changed.json.route).toBeNull();
       expect(changed.json.problem).toMatch(/source/i);
   
       // No applicable verification evidence: the saved false header is no proof.
       fs.writeFileSync(src, "export const a = 1;\n");
       writeStatus(logs, []);
       const unknown = await skip();
       expect(unknown.code).toBe(1);
       expect(unknown.json.route).toBeNull();
       expect(unknown.json.problem).toMatch(/verif/i);
     });
  ```

- Task 12 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once", async () => {
       const cases: Array<{
         name: string;
         pause: string;
         route: string;
         step: string;
         number: number;
         shape?: { subStep: number };
         ticked: number[];
       }> = [
         {
           name: "verify settled",
           pause: pauseText({ from: "verify", loop: "B", items: ACCEPT }),
           route: "continue",
           step: "build-plan-tasks",
           number: 7,
           ticked: [1, 3],
         },
         {
           name: "holistic settled",
           pause: pauseText({ from: "holistic", loop: "B", items: ACCEPT }),
           route: "continue",
           step: "build-challenge",
           number: 11,
           ticked: [1, 3],
         },
         {
           name: "fix now",
           pause: pauseText({
             from: "verify",
             loop: "B",
             items: [ACCEPT[0]!, ["Task 2 gap", "Fix now — add it"]],
           }),
           route: "fix",
           step: "build-plan-tasks",
           number: 7,
           shape: { subStep: 1 },
           ticked: [],
         },
         {
           name: "verify unsettled",
           pause: pauseText({
             from: "verify",
             headers: ["Gate: FAIL", "Source changed: false"],
             loop: "B",
             items: ACCEPT,
           }),
           route: "verify",
           step: "build-plan-verify",
           number: 8,
           ticked: [],
         },
         {
           name: "holistic unsettled",
           pause: pauseText({
             from: "holistic",
             headers: ["Gate: FAIL", "Source changed: false"],
             loop: "B",
             items: ACCEPT,
           }),
           route: "holistic",
           step: "build-plan-verify-holistic",
           number: 10,
           ticked: [],
         },
         {
           name: "verify retry",
           pause: pauseText({ from: "verify", loop: "A", items: ACCEPT }),
           route: "retry",
           step: "build-plan-gaps-remediate",
           number: 9,
           ticked: [],
         },
         {
           name: "holistic retry",
           pause: pauseText({ from: "holistic", loop: "A", items: ACCEPT }),
           route: "retry",
           step: "build-plan-gaps-remediate-holistic",
           number: 10,
           ticked: [],
         },
         {
           name: "tests retry",
           pause: pauseText({ from: "tests", loop: "A", items: [] }),
           route: "retry",
           step: "build-failure-diagnose",
           number: 13,
           ticked: [],
         },
         {
           name: "tests",
           pause: pauseText({ from: "tests", loop: "B", items: [] }),
           route: "tests",
           step: "build-run-tests",
           number: 12,
           ticked: [],
         },
         {
           name: "summary",
           pause: pauseText({ from: "summary", items: [["Changed tests", "Accept — fine"]] }),
           route: "summary",
           step: "build-summary",
           number: 15,
           ticked: [],
         },
       ];
       for (const c of cases) {
         const f = fixture({ pause: c.pause });
         const r = await f.route();
         expect(r.code, c.name).toBe(0);
         expect(r.json, c.name).toMatchObject({
           route: c.route,
           step: c.step,
           number: c.number,
           ticked: c.ticked,
           ...c.shape,
         });
         expect(ticks(f.plan), c.name).toEqual(c.ticked);
         // A second call ticks nothing again and routes the same way.
         const again = await f.route();
         expect(again.json, c.name).toMatchObject({ route: c.route, step: c.step, ticked: [] });
         expect(ticks(f.plan), c.name).toEqual(c.ticked);
       }
   
       // An OPEN pause, and an invalid one, are refused with exit 6 and no write.
       const invalid = [
         "Status: DECIDED",
         "From: verify",
         "Group: 1",
         "Source changed: false",
         "",
         "**Q1 — Task 1 gap:** accept it?",
         "Recommended: Accept — minor",
         "Decision: Accept — minor",
         "",
       ].join("\n");
       for (const pause of [pauseText({ from: "verify", items: [["Task 1 gap", null]] }), invalid]) {
         const f = fixture({ pause });
         const before = f.bytes();
         const r = await f.route();
         expect(r.code).toBe(EXIT_BAD_DECISION);
         expect(f.bytes()).toEqual(before);
       }
     });
  ```

- Task 12 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone", async () => {
       const used = [
         {
           from: "verify",
           point: "build.verify",
           items: ACCEPT,
           shape: { group: 1 },
           rows: (sha: string) => [rowOf("build-plan-verify", 4, sha, { group: 1 })],
         },
         {
           from: "holistic",
           point: "build.holistic",
           items: ACCEPT,
           shape: {},
           rows: (sha: string) => [
             rowOf("build-plan-gaps-remediate-holistic", 4, sha),
             rowOf("build-plan-gaps-remediate-holistic", 5, sha),
           ],
         },
         {
           from: "tests",
           point: "build.tests",
           items: [] as Item[],
           shape: {},
           rows: (sha: string) => [rowOf("build-run-tests", 4, sha), rowOf("build-run-tests", 5, sha)],
         },
       ];
       for (const u of used) {
         const f = fixture({
           pause: pauseText({ from: u.from, loop: "B", items: u.items }),
           rows: u.rows,
         });
         const first = await f.route();
         expect(first.code, u.from).toBe(0);
         expect(first.json, u.from).toMatchObject({ granted: true });
         expect(f.allowances(), u.from).toHaveLength(1);
         expect(f.allowances()[0], u.from).toMatchObject({
           workflow: "build",
           point: u.point,
           ...u.shape,
         });
         const again = await f.route();
         expect(again.code, u.from).toBe(0);
         expect(again.json, u.from).toMatchObject({ granted: false, ticked: [] });
         expect(f.allowances(), u.from).toHaveLength(1);
       }
       // Below the limit nothing is granted.
       const below = fixture({ pause: pauseText({ from: "tests", loop: "B", items: [] }) });
       expect((await below.route()).json).toMatchObject({ granted: false });
       expect(below.allowances()).toHaveLength(0);
   
       // A challenge pause: an open task of the active round that no item names sends the run to fix.
       const challengePause = (items: Item[]) =>
         pauseText({ from: "challenge", headers: [], items }).replace("Group: 1\n", "");
       const challengeRow = (round: number) => (sha: string) => [
         rowOf("build-challenge", 4, sha, { round }),
       ];
       const roundOne = fixture({
         pause: challengePause([["Task 4 [src/a.ts:1]", "Accept — fine"]]),
         plan: {
           challenge: [
             { n: 4, round: 1 },
             { n: 5, round: 1 },
           ],
         },
         rows: challengeRow(1),
       });
       expect((await roundOne.route()).json).toMatchObject({
         route: "fix",
         challengeRound: 2,
         challengeDone: false,
       });
       const lastRound = fixture({
         pause: challengePause([["Task 4 [src/a.ts:1]", "Fix now — add the cap"]]),
         plan: { challenge: [{ n: 4, round: 2 }] },
         rows: challengeRow(2),
       });
       expect((await lastRound.route()).json).toMatchObject({
         route: "fix",
         challengeRound: 2,
         challengeDone: true,
       });
       // A task left from an earlier round is not the active round's: the pause goes on to tests.
       const oldRound = fixture({
         pause: challengePause([["Task 4 [src/a.ts:1]", "Accept — fine"]]),
         plan: {
           challenge: [
             { n: 4, round: 2 },
             { n: 5, round: 1 },
           ],
         },
         rows: challengeRow(2),
       });
       expect((await oldRound.route()).json).toMatchObject({
         route: "tests",
         challengeRound: 2,
         challengeDone: false,
       });
       // A non-challenge pause leaves the challenge state as the rows give it.
       const verifyPause = fixture({
         pause: pauseText({ from: "verify", loop: "B", items: ACCEPT }),
         rows: challengeRow(1),
       });
       expect((await verifyPause.route()).json).toMatchObject({
         challengeRound: 1,
         challengeDone: false,
       });
     });
  ```

- Task 12 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route overrides a header claiming no source change when git diff shows a source change since verify" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("decisions route overrides a header claiming no source change when git diff shows a source change since verify", async () => {
       for (const from of ["verify", "holistic"] as const) {
         const f = fixture({ pause: pauseText({ from, loop: "B", items: ACCEPT }) });
         const clean = await f.route();
         expect(clean.json, from).toMatchObject({ route: "continue" });
  -      // A fresh pause whose header still says false, with the source edited since verify.
  +      // Uncommitted edits and untracked files are no source change since the verify step's commit.
  +      const u = fixture({ pause: pauseText({ from, loop: "B", items: ACCEPT }) });
  +      fs.writeFileSync(path.join(u.root, "src/a.ts"), "export const a = 2;\n");
  +      fs.writeFileSync(path.join(u.root, "src/new.ts"), "export const n = 1;\n");
  +      expect((await u.route()).json, from).toMatchObject({ route: "continue" });
  +      // A fresh pause whose header still says false, with the source changed in a commit after verify.
         const g = fixture({ pause: pauseText({ from, loop: "B", items: ACCEPT }) });
         fs.writeFileSync(path.join(g.root, "src/a.ts"), "export const a = 2;\n");
  +      commitAll(g.root, "fix: change a");
         const before = fs.readFileSync(g.plan, "utf-8");
         const r = await g.route();
         expect(r.code, from).toBe(0);
         expect(r.json, from).toMatchObject({ route: from, ticked: [] });
         expect(fs.readFileSync(g.plan, "utf-8"), from).toBe(before);
  -      // An untracked source file counts the same way.
  +      // A committed new source file counts the same way.
         const h = fixture({ pause: pauseText({ from, loop: "B", items: ACCEPT }) });
         fs.writeFileSync(path.join(h.root, "src/new.ts"), "export const n = 1;\n");
  +      commitAll(h.root, "feat: add new");
         expect((await h.route()).json, from).toMatchObject({ route: from, ticked: [] });
       }
     });
  ```

- Task 12 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses", async () => {
       const gateFail = ["Gate: FAIL", "Source changed: false"];
       const cases = [
         {
           name: "gate-only verify",
           pause: pauseText({ from: "verify", headers: gateFail, loop: "A", items: [] }),
           step: "build-plan-verify",
           number: 8,
           shape: { subStep: 8 },
           gateRerun: true,
         },
         {
           name: "gate-only holistic",
           pause: pauseText({ from: "holistic", headers: gateFail, loop: "A", items: [] }),
           step: "build-plan-verify-holistic",
           number: 10,
           shape: { subStep: 5 },
           gateRerun: true,
         },
         {
           name: "mixed verify",
           pause: pauseText({ from: "verify", headers: gateFail, loop: "A", items: ACCEPT }),
           step: "build-plan-gaps-remediate",
           number: 9,
           gateRerun: false,
         },
         {
           name: "mixed holistic",
           pause: pauseText({ from: "holistic", headers: gateFail, loop: "A", items: ACCEPT }),
           step: "build-plan-gaps-remediate-holistic",
           number: 10,
           shape: { subStep: 9 },
           gateRerun: false,
         },
       ];
       for (const c of cases) {
         const f = fixture({ pause: c.pause });
         const r = await f.route();
         expect(r.code, c.name).toBe(0);
         expect(r.json, c.name).toMatchObject({
           route: "retry",
           step: c.step,
           number: c.number,
           gateRerun: c.gateRerun,
           ...c.shape,
         });
       }
       // A takeover whose tests are not recorded red is reported as pending, not skipped.
       const withTakeover = (red: boolean) =>
         fixture({
           pause: pauseText({ from: "verify", headers: gateFail, loop: "A", items: [] }),
           plan: { takeover: true },
           rows: takeoverRows(red),
         });
       const unrecorded = await withTakeover(false).route();
       expect(unrecorded.json).toMatchObject({
         step: "build-plan-verify",
         subStep: 8,
         pendingTakeovers: true,
       });
       const recorded = await withTakeover(true).route();
       expect(recorded.json).toMatchObject({
         step: "build-plan-verify",
         subStep: 8,
         pendingTakeovers: false,
       });
     });
  ```

- Task 12 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red", async () => {
       const toStep7 = { step: "build-plan-tasks", number: 7, subStep: 1 };
       for (const [red, label] of [
         [false, "before it"],
         [true, "after build-tests-red"],
       ] as const) {
         // holistic: the gate would run again, but the takeover group is built first.
         const holistic = fixture({
           pause: pauseText({
             from: "holistic",
             headers: ["Gate: FAIL", "Source changed: false"],
             loop: "B",
             items: ACCEPT,
           }),
           plan: { takeover: true },
           rows: takeoverRows(red),
         });
         expect((await holistic.route()).json, `holistic ${label}`).toMatchObject({
           route: "holistic",
           ...toStep7,
         });
         // holistic continue: Step 7 instead of Step 11.
         const cont = fixture({
           pause: pauseText({ from: "holistic", loop: "B", items: ACCEPT }),
           plan: { takeover: true },
           rows: takeoverRows(red),
         });
         expect((await cont.route()).json, `continue ${label}`).toMatchObject({
           route: "continue",
           ...toStep7,
         });
         // --rerun on an OPEN gate-only holistic pause: Step 7, not Step 10 sub-step 5.
         const rerun = fixture({
           pause: pauseText({
             from: "holistic",
             headers: ["Status: OPEN", "Gate: FAIL"],
             loop: "B",
             items: [],
           })
             .replace("Status: DECIDED\n", "Status: OPEN\n")
             .replace("Status: OPEN\nGate", "Gate")
             .replace(/Decision: B\n/, ""),
           plan: { takeover: true },
           rows: takeoverRows(red),
         });
         expect((await rerun.route("--rerun")).json, `--rerun ${label}`).toMatchObject({
           route: "holistic",
           ...toStep7,
         });
       }
       // With the takeover task ticked, the same pauses go where they did before.
       const built = fixture({
         pause: pauseText({ from: "holistic", loop: "B", items: ACCEPT }),
         plan: { takeover: true },
         rows: takeoverRows(true),
       });
       fs.writeFileSync(
         built.plan,
         fs.readFileSync(built.plan, "utf-8").replace("- [ ] **TASK 9:**", "- [x] **TASK 9:**"),
       );
       expect((await built.route()).json).toMatchObject({
         route: "continue",
         step: "build-challenge",
         number: 11,
       });
     });
  ```

- Task 13 `.bkit/core/engine/commands/workflow/open-decision.test.ts` "sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source", () => {
       const r = repo();
       r.write([startRow(true), r.verify({})]);
  +    r.commitStep();
       expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
       // Plan logs and ignored files are never source.
       fs.writeFileSync(path.join(r.root, "ignored.log"), "noise\n");
       expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
   
       const settled = rowDir(orchestratorFile(), [
         startRow(true),
         countsRow({ gate: undefined, sourceChanged: false }),
         answerRow(1, "Decide"),
         answerRow(2, "Accept — the caller caps it"),
       ]);
       expect(skipProblem(settled.read, settled.rel)).toBeNull();
       expect(skipProblem(settled.read, settled.rel, { sourceChanged: false })).toBeNull();
   
  +    // An uncommitted edit and an untracked file are not source changes since the step's commit.
       fs.writeFileSync(path.join(r.root, "src/a.ts"), "export const a = 2;\n");
  -    const modified = sourceChangedSinceVerify(r.status, r.root, 1);
  -    expect(modified).toBe(true);
  -    expect(skipProblem(settled.read, settled.rel, { sourceChanged: modified })).toMatch(/source/i);
  -
  -    r.git("checkout", "--", "src/a.ts");
  -    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
       fs.writeFileSync(path.join(r.root, "src/new.ts"), "export const n = 1;\n");
  -    const untracked = sourceChangedSinceVerify(r.status, r.root, 1);
  -    expect(untracked).toBe(true);
  -    expect(skipProblem(settled.read, settled.rel, { sourceChanged: untracked })).not.toBeNull();
  +    const uncommitted = sourceChangedSinceVerify(r.status, r.root, 1);
  +    expect(uncommitted).toBe(false);
  +    expect(skipProblem(settled.read, settled.rel, { sourceChanged: uncommitted })).toBeNull();
  +
  +    // The same changes, committed after the verify step's commit, count.
  +    r.git("add", "src/a.ts", "src/new.ts");
  +    r.git("commit", "-q", "-m", "fix: change source");
  +    const committed = sourceChangedSinceVerify(r.status, r.root, 1);
  +    expect(committed).toBe(true);
  +    expect(skipProblem(settled.read, settled.rel, { sourceChanged: committed })).toMatch(/source/i);
       // Unknown evidence refuses too, whatever the header says.
       expect(skipProblem(settled.read, settled.rel, { sourceChanged: null })).not.toBeNull();
     });
  ```

- Task 13 `.bkit/core/engine/commands/workflow/open-decision.test.ts` "sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers", () => {
       const r = repo();
       r.write([startRow(true)]);
       expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();
       expect(sourceChangedSinceVerify(r.status, r.root, null)).toBeNull();
   
       r.write([startRow(true), r.verify({ parentSha: "0".repeat(40) })]);
       expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();
   
       // Another group's verification commit is no evidence for group 1.
       r.write([startRow(true), r.verify({ group: 2 })]);
  +    r.commitStep();
       expect(sourceChangedSinceVerify(r.status, r.root, 2)).toBe(false);
       expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();
   
       // A group verification is no evidence for the whole build.
       expect(sourceChangedSinceVerify(r.status, r.root, null)).toBeNull();
       r.write([startRow(true), r.verify({ step: "build-plan-verify-holistic", group: undefined })]);
  +    r.commitStep();
       expect(sourceChangedSinceVerify(r.status, r.root, null)).toBe(false);
       expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();
   
       // A saved header that says false never turns unknown into verified.
       const saved = rowDir(orchestratorFile(), [startRow(true), countsRow({ gate: undefined })]);
       expect(skipProblem(saved.read, saved.rel, { sourceChanged: null })).not.toBeNull();
     });
  ```

- Task 13 `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false", async () => {
       const cwd = repo();
       write(cwd, "a.ts", "export const a = 1;\n");
       git(cwd, "add", "a.ts");
       git(cwd, "commit", "-q", "-m", "source");
       const sha = git(cwd, "rev-parse", "HEAD");
       write(
         cwd,
         "logs/build-decision-1-1.md",
         [
           "Status: DECIDED",
           "From: verify",
           "Group: 1",
           "Source changed: false",
           "",
           "**Q1 — Task 3 gap:** accept it?",
           "A) Accept — the item is recorded as accepted",
           "B) Fix now — a fix task is added to the plan",
           "Recommended: A) Accept — minor",
           "Decision: Accept — minor",
           "",
         ].join("\n"),
       );
       const started = `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" })}\n`;
       const verified = `${JSON.stringify({
         type: "step-done",
         workflow: "build",
         step: "build-plan-verify",
         status: "DONE",
         at: "2026-10-01T00:10:00Z",
         artifacts: [],
         parentSha: sha,
         group: 1,
       })}\n`;
       const finish = () =>
         run(cwd, [
           ...FINISH,
           "--step=build-decision",
           "--attempt=1",
           "--artifact=logs/build-decision-1-1.md",
           "--field=route=continue",
           "--commit=none",
         ]);
       const statusFile = path.join(cwd, "logs/status.jsonl");
   
       // No applicable verification row: the evidence is unknown, so the saved false header refuses.
       write(cwd, "logs/status.jsonl", started);
       const unknown = await finish();
       expect(unknown.code).toBe(1);
       expect(unknown.err).toMatch(/verif/i);
       expect(fs.readFileSync(statusFile, "utf-8")).toBe(started);
   
  -    // The verified commit is known, and the source changed since: the engine's reading wins.
  +    // The verify step's own commit holds the row; an uncommitted edit is no source change since it.
       write(cwd, "logs/status.jsonl", started + verified);
  +    git(cwd, "add", "-A");
  +    git(cwd, "commit", "-q", "-m", "chore(1-x): plan-verify attempt 1");
       write(cwd, "a.ts", "export const a = 2;\n");
  +    const uncommitted = await finish();
  +    expect(uncommitted.code).toBe(0);
  +    expect(uncommitted.json.row).toMatchObject({ step: "build-decision", route: "continue" });
  +
  +    // The same edit committed after the verify step's commit is a source change: the engine's reading wins.
  +    write(cwd, "logs/status.jsonl", started + verified);
  +    git(cwd, "add", "a.ts");
  +    git(cwd, "commit", "-q", "-m", "fix: change a");
       const changed = await finish();
       expect(changed.code).toBe(1);
       expect(changed.err).toMatch(/source/i);
       expect(fs.readFileSync(statusFile, "utf-8")).toBe(started + verified);
  -
  -    // Source back at the verified commit: the same pause settles.
  -    git(cwd, "checkout", "--", "a.ts");
  -    const clean = await finish();
  -    expect(clean.code).toBe(0);
  -    expect(clean.json.row).toMatchObject({ step: "build-decision", route: "continue" });
     });
  ```

- Task 13 `.bkit/core/engine/commands/workflow/status.test.ts` "status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers" — taken over from Task 7; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers", async () => {
       // An open mixed pause whose group verification commit cannot be resolved: the signal comes
       // before the unanswered question, names the group, and leaves the questions as they are.
       const mixed = recoverable({
         resolvable: false,
         rows: (sha) => [
           started("build", "2026-11-01T00:00:00Z"),
           verifyRow(sha, "build-plan-verify", { group: 1 }),
         ],
         pause: mixedPause("verify"),
       });
       const decisionBefore = fs.readFileSync(
         path.join(path.dirname(mixed.status), "build-decision-1-1.md"),
         "utf-8",
       );
       const open = await resume(mixed);
       expect(open.code).toBe(0);
       expect(open.json).toMatchObject({
         step: "build-plan-verify",
         number: 8,
         verificationRecovery: { scope: "group", group: 1 },
       });
       expect(String(open.json.verificationRecovery.file)).toMatch(/build-decision-1-1\.md$/);
       expect(
         fs.readFileSync(path.join(path.dirname(mixed.status), "build-decision-1-1.md"), "utf-8"),
       ).toBe(decisionBefore);
   
       // The same pause with a resolvable commit asks its question as before: no recovery signal.
       const known = recoverable({
         resolvable: true,
         rows: (sha) => [
           started("build", "2026-11-01T00:00:00Z"),
           verifyRow(sha, "build-plan-verify", { group: 1 }),
         ],
         pause: mixedPause("verify"),
       });
       expect((await resume(known)).json.verificationRecovery).toBeFalsy();
   
       // A recorded settled decision: continue does not skip the verification whose commit is gone.
       const recorded = (route: string, step: string, group?: Record<string, unknown>) =>
         recoverable({
           resolvable: false,
           rows: (sha) => [
             started("build", "2026-11-01T00:00:00Z"),
             verifyRow(sha, step, group),
             done("build", "build-decision", "2026-11-01T00:20:00Z", { route, parentSha: sha }),
           ],
         });
       const group = await resume(recorded("continue", "build-plan-verify", { group: 1 }));
       expect(group.json).toMatchObject({
         step: "build-plan-verify",
         number: 8,
         verificationRecovery: { scope: "group", group: 1 },
       });
       const whole = await resume(recorded("continue", "build-plan-verify-holistic"));
       expect(whole.json).toMatchObject({
         step: "build-plan-verify-holistic",
         number: 10,
         verificationRecovery: { scope: "build" },
       });
   
       // Unfinished takeover code is built first; verification follows it.
       const takeover = recoverable({
         resolvable: false,
         rows: (sha) => [
           started("build", "2026-11-01T00:00:00Z"),
           verifyRow(sha, "build-plan-verify-holistic"),
           { ...takeoverRow, parentSha: sha },
           done("build", "build-decision", "2026-11-01T00:20:00Z", {
             route: "continue",
             parentSha: sha,
           }),
         ],
       });
       expect((await resume(takeover)).json).toMatchObject({
         step: "build-plan-tasks",
         number: 7,
         verificationRecovery: { scope: "build" },
       });
     });
  ```

