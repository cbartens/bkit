Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1155-ask-owner-change-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 19 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 19 `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered" — taken over from Task 9; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered", () => {
  -    const step8 = section(read("workflows/bkit-debug.md"), /Step 8 — Failure Remediate Soak/);
  +    const debug = read("workflows/bkit-debug.md");
  +    const step8 = section(debug, /Step 8 — Failure Remediate Soak/);
  +    const step6 = section(debug, /Step 6 — Failure Diagnose/);
       expect(step8, "reads the soak log's block").toMatch(/Sensitive files: .*not approved/);
       expect(step8).toContain("**Q1 — Sensitive file:**");
       expect(step8).toContain("Approve");
  -    expect(step8).toContain("Stop — the run ends here with a handover; the next run resumes here");
  -    expect(step8).toContain("Recommended: none — only you can approve a sensitive-file change");
  +    expect(step8, "asks Step 6's question").toContain("Step 6 sub-step 5");
  +    expect(step6).toContain("Stop — the run ends here with a handover; the next run resumes here");
  +    expect(step6).toContain("Recommended: none — only you can approve a sensitive-file change");
  +    expect(step8, "Approve scopes the approval to the blocked file").toMatch(
  +      /`SENSITIVE_APPROVED` to that file and change only/,
  +    );
       expect(step8, "Approve reruns the blocked soak round").toMatch(/\b(again|rerun|re-run)\b/i);
       expect(step8).toMatch(/never the \*\*Failure Path\*\*/);
       const askAt = step8.indexOf("**Q1 — Sensitive file:**");
       expect(askAt, "asks after the soak round's finish").toBeGreaterThan(
         step8.indexOf("--step=debug-failure-soak"),
       );
     });
  ```

