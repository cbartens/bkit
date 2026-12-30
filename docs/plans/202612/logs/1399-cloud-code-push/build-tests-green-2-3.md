Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1399-cloud-code-push-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a PATH folder that may not be entered changes nothing about a --shell run" | red | passed |
| 6 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal also stops a recorded process outside the terminal's group" | red | passed |
| 6 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM" | red | passed |
| 6 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal lets a worker finish its cleanup after its runner has exited, with no TERM" | red | passed |
| 6 | `scripts/ci/bkit-test-powers.test.mjs` "starts the command when a PATH folder may not be entered" | red | passed |
| 6 | `.bkit/core/engine/install/modules/core.integration.test.ts` "replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once" | taken-over | passed |
| 7 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal also stops a recorded process outside the terminal's group" | red | passed |
| 7 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM" | red | passed |
| 7 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running" | red | passed |
| 7 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each" | red | passed |
| 7 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal stops the job of a shell that replaced itself with exec" | red | passed |
| 7 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal lets a nested script's background job finish its cleanup, with no TERM" | red | passed |

## Gaps

None.

## Taken over

- Task 6 `.bkit/core/engine/install/modules/core.integration.test.ts` "replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once", () => {
       const previousAwake = fs.readFileSync(
  -      path.join(getPkgRoot(), "tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs"),
  +      path.join(getPkgRoot(), "tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt"),
       );
       seed();
       fs.writeFileSync(awake, previousAwake);
       const dry = migrateAwake(true);
       expect(fs.readFileSync(awake)).toEqual(previousAwake);
       expect(dry.writes).toEqual([{ path: awake, action: "update", unhashed: true }]);
       expect(migrateAwake()).toEqual(dry);
       expect(fs.readFileSync(awake)).toEqual(currentAwake);
       expect(migrateAwake().writes).toEqual([]);
     });
  ```

- Task 7 `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal also stops a recorded process outside the terminal's group" — taken over from Task 6; recorded `red` after the rewrite

  ```diff
   test(
     "a Ctrl-C at a terminal also stops a recorded process outside the terminal's group",
     { skip: process.platform === "win32", timeout: 12000 },
     async (t) => {
       const fixture = terminalFixture(t);
       if (!fixture) return;
       const { file, read, pidOf, node } = fixture;
       writeDetachedHelpers(fixture, ["helper"]);
       // Stands for a long command in the wrapper's own group, and counts the INTs that reach it.
       writeFileSync(
         file("stayer.cjs"),
         `
         const fs = require("node:fs");
         const path = require("node:path");
         let interrupts = 0;
         process.on("SIGINT", () => {
           fs.writeFileSync(path.join(__dirname, "interrupts"), String(++interrupts));
           setTimeout(() => process.exit(130), 300);
         });
         fs.writeFileSync(path.join(__dirname, "pid-stayer"), String(process.pid));
         setTimeout(() => process.exit(0), 60000);
       `,
       );
       fixture.start(
         `${node("starter.cjs")}; ${node("stayer.cjs")}; echo later > ${quote(file("later"))}`,
       );
       await until(() => pidOf("helper") > 0, "the detached helper");
       await until(() => pidOf("stayer") > 0, "the command after the helper's starter");
       const helperPid = pidOf("helper");
       const stayerPid = pidOf("stayer");
   
       fixture.press();
       await assertLateExit(fixture);
   
       assert.equal(read("signals-helper"), "SIGTERM\n", "one TERM and no INT for the orphan");
       assert.equal(read("interrupts"), "1", "INT reaches its own group once");
       assert.equal(existsSync(file("later")), false);
       await until(() => !isRunning(helperPid), "helper exit");
       assert.equal(isRunning(stayerPid), false);
     },
   );
  ```

- Task 7 `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM" — taken over from Task 6; recorded `red` after the rewrite

  ```diff
   test(
     "a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM",
     { skip: process.platform === "win32", timeout: 12000 },
     async (t) => {
       const fixture = terminalFixture(t);
       if (!fixture) return;
       const { file, read, pidOf, node } = fixture;
       // Ignores INT, counts each TERM and lives on for 300 ms after the first.
       writeFileSync(
         file("job.cjs"),
         `
         const fs = require("node:fs");
         const path = require("node:path");
         let terms = 0;
         process.on("SIGINT", () => {});
         process.on("SIGTERM", () => {
           fs.writeFileSync(path.join(__dirname, "terms"), String(++terms));
           if (terms === 1) setTimeout(() => process.exit(0), 300);
         });
         fs.writeFileSync(path.join(__dirname, "pid-job"), String(process.pid));
         setTimeout(() => process.exit(0), 25000);
       `,
       );
       writeFileSync(file("fg.cjs"), lingerScript("fg"));
       writeFileSync(file("nested.sh"), `${node("job.cjs")} &\n${node("fg.cjs")}\n`);
       fixture.start("sh nested.sh");
       await until(() => pidOf("job") > 0 && pidOf("fg") > 0, "the job and the command after it");
       const jobPid = pidOf("job");
       const fgPid = pidOf("fg");
       // Time for the wrapper to record the job while its parent is still there.
       await delay(1500);
   
       fixture.press();
       await assertLateExit(fixture);
   
       assert.equal(read("terms"), "1", "the job gets one TERM");
       await until(() => !isRunning(jobPid) && !isRunning(fgPid), "no process left running");
     },
   );
  ```

