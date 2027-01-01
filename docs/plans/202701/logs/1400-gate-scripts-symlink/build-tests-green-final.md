Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202701/1400-gate-scripts-symlink-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` "every template script with a start check runs through a symlinked folder" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` "every bkit-own script with a start check runs through a symlinked folder" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` "a start check that cannot resolve its path does not pass" | red | passed |
| 2 | `scripts/gate/bkit-gate-changed.test.mjs` "a test reported by related is left out of named" | red | passed |
| 2 | `scripts/gate/bkit-gate-changed.test.mjs` "the gate leaves out only what a passing related run reported" | red | passed |
| 2 | `scripts/gate/bkit-gate-changed.test.mjs` "the template gate leaves out only what a passing related run reported" | red | passed |
| 3 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "slop settings ignore the spike folder" | red | passed |
| 4 | `.bkit/core/engine/install/modules/core.integration.test.ts` "replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, once" | red | passed |
| 5 | `scripts/gate/bkit-gate-changed.test.mjs` "the template gate keeps the reporters the project configures" | red | passed |
| 6 | `scripts/gate/bkit-gate-changed.test.mjs` "both gates run a file again that one of its projects has not run" | red | passed |
| 6 | `scripts/gate/bkit-gate-changed.test.mjs` "both gates leave a file out only when every project passed it" | red | passed |
| 7 | `scripts/gate/bkit-gate-changed.test.mjs` "the template gate leaves out only what a passing related run reported" | red | passed |
| 7 | `scripts/gate/bkit-gate-changed.test.mjs` "both gates leave a file out only when every project passed it" | red | passed |

## Gaps

None.

## Taken over

- Task 7 `scripts/gate/bkit-gate-changed.test.mjs` "the template gate leaves out only what a passing related run reported" — taken over from Task 2; recorded `red` after the rewrite

  ```diff
   test("the template gate leaves out only what a passing related run reported", (t) => {
     const script = "scripts/ci/bkit-gate-changed.mjs";
     const run = reportingGate(
       t,
       script,
       // Adopted by copying the template to its consumer path.
       [[`.bkit/templates/${script}`, script]],
       namingTests,
     );
  -  assertOnlyReportedFilesAreLeftOut(run);
  +  assertOnlyReportedFilesAreLeftOut(run, { reportDir: true });
  +  assertRunsEveryFileWithoutReportFolder(run);
   });
  ```

- Task 7 `scripts/gate/bkit-gate-changed.test.mjs` "both gates leave a file out only when every project passed it" — taken over from Task 6; recorded `red` after the rewrite

  ```diff
   test("both gates leave a file out only when every project passed it", (t) => {
     const both = ["alpha.test.ts", "beta.test.ts"];
     const alpha = ["alpha.test.ts"];
     for (const gate of [REPO_GATE, TEMPLATE_GATE]) {
       const gateRun = reportingGate(t, gate.script, gate.copies, namingTests);
       // The template gate leaves a file out only with a report folder.
       const run = (options) => gateRun({ ...options, reportDir: gate === TEMPLATE_GATE });
       const check = (label, options, ran) => {
         const res = run(options);
         const message = `${gate.label}, ${label}: ${res.out}`;
         assert.equal(res.status, 0, message);
         assert.deepEqual(res.vitest, ran, message);
         return res;
       };
   
       check("fewer passed entries than listed", { passed: both, listed: alpha }, [alpha]);
       check("an entry that is not passed", { passed: both, notPassed: alpha }, [alpha]);
   
       for (const [label, passed] of [
         ["one project", both],
         ["two projects", [...both, ...both]],
       ]) {
         const res = check(`passed in ${label}`, { passed }, []);
         assert.equal(res.lists.length, 1, `${gate.label}: ${res.out}`);
         const [args] = res.lists;
         assert.ok(args.includes("--filesOnly"), args.join(" "));
         // Vitest reads a path after `--json` as the file to write the list to.
         assert.equal(args.at(-1), "--json", args.join(" "));
       }
   
       for (const list of ["fail", "unreadable", "silent"]) {
         const res = check(`list ${list}`, { passed: both, list }, [both]);
         assert.match(res.out, /leaves (no file|nothing) out/, `${gate.label}, list ${list}`);
       }
       check("an empty list", { passed: both, list: "empty" }, [both]);
   
       for (const [label, options] of [
         ["nothing passed", { passed: [] }],
         ["related failed", { passed: both, status: 1 }],
         ["no report", { passed: both, report: "missing" }],
       ]) {
         const res = run(options);
         assert.deepEqual(res.vitest, [both], `${gate.label}, ${label}: ${res.out}`);
         assert.deepEqual(res.lists, [], `${gate.label}, ${label}: no file can be left out`);
       }
   
       if (gate === TEMPLATE_GATE) assertRunsEveryFileWithoutReportFolder(gateRun);
     }
   });
  ```

