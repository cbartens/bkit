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
| 7 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers" | taken-over | passed |
| 8 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "has no coverage findings" | passed-accepted | passed |

## Gaps

None.

## Already landed

- Task 8 `.bkit/core/engine/tools/instructions-coverage.test.ts` "has no coverage findings" — passed at the group's red, and the tests step accepted it: owner-approved removal of the no-blank-line assertion and its file read; bkit-build.md already has the blank line restored; no red is due

## Taken over

- Task 7 `.bkit/core/engine/commands/workflow/status.test.ts` "status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers" — taken over from Task 3; changed hands and passes after the rewrite: not proven failing, and never a gap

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
  -    const recorded = (route: string, step: string, group?: object) =>
  +    const recorded = (route: string, step: string, group?: Record<string, unknown>) =>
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

