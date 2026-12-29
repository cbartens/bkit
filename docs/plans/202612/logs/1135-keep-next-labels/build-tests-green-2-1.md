Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1135-keep-next-labels-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/issues.test.ts` "bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 6 `.bkit/core/engine/commands/workflow/issues.test.ts` "bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira", async () => {
       expect(await checkNextProviderWrites()).toEqual(["github", "linear", "jira"]);
     });
  ```

