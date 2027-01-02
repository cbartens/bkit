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
| 6 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C at a terminal waits for a nested background job when ps cannot read the commands" | red | passed |
| 6 | `scripts/ci/bkit-test-powers.test.mjs` "starts the command when a PATH folder may not be entered" | red | passed |
| 6 | `.bkit/core/engine/install/modules/core.integration.test.ts` "replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once" | taken-over | passed |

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

