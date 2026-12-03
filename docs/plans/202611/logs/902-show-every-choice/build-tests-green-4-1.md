Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/902-show-every-choice-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md records an ask-off Loop Question choice before it narrates" | taken-over | passed |
| 12 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md records on the would-have-asked branch and never on a routine continue" | taken-over | passed |
| 13 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md records the choice when the progress read fails" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 11 `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md records an ask-off Loop Question choice before it narrates" — taken over from Task 6; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("bkit-debug.md records an ask-off Loop Question choice before it narrates", () => {
       const body = loopQuestion();
  -    const recordAt = body.findIndex((l) =>
  -      /decisions record .*--point=debug\.\{LOOP_POINT\}/.test(l),
  -    );
  +    const records = recordLines(body);
  +    expect(records, "exactly one decisions record per choice").toHaveLength(1);
  +    const recordAt = body.findIndex((l) => l.includes(RECORD_CMD));
  +    expect(body[recordAt]).toMatch(LOOP_RECORD);
  +    expect(body[recordAt]).toContain('--reason="{LOOP_TREND_LINE}"');
  +    expect(body[recordAt]).toContain('"$@"');
  +    expect(body[recordAt]).not.toMatch(/--artifact=\{LOOP_ARTIFACT\}/);
  +    const fixAt = body.findIndex((l) => FIX_POINT_LINE.test(l));
  +    const soakAt = body.findIndex((l) => SOAK_POINT_LINE.test(l));
  +    const artifactAt = body.findIndex((l) => ARTIFACT_LINE.test(l));
  +    expect(soakAt, "no soak set -- line").toBeGreaterThanOrEqual(0);
  +    expect(fixAt, "no fix set -- line").toBeGreaterThan(soakAt);
  +    expect(artifactAt, "no quoted optional --artifact line").toBeGreaterThan(fixAt);
  +    expect(recordAt).toBeGreaterThan(artifactAt);
       const narrateAt = body.findIndex((l) => l.includes("taken without asking"));
  -    expect(
  -      recordAt,
  -      "no `decisions record --point=debug.{LOOP_POINT}` line",
  -    ).toBeGreaterThanOrEqual(0);
       expect(narrateAt).toBeGreaterThanOrEqual(0);
       expect(recordAt).toBeLessThan(narrateAt);
  -    expect(body.find((l) => /decisions record/.test(l))).toContain("--artifact={LOOP_ARTIFACT}");
  +    const askAt = body.findIndex((l) => /^3\. Ask the owner/.test(l));
  +    expect(askAt).toBeGreaterThanOrEqual(0);
  +    expect(recordAt).toBeLessThan(askAt);
     });
  ```

- Task 12 `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md records on the would-have-asked branch and never on a routine continue" — taken over from Task 6; changed hands and passes after the rewrite: not proven failing, and never a gap

  ````diff
     it("bkit-debug.md records on the would-have-asked branch and never on a routine continue", () => {
       const body = loopQuestion();
       const routineAt = body.findIndex((l) => /`LOOP_LIMIT` is not held/.test(l));
  -    const recordAt = body.findIndex((l) =>
  -      /decisions record .*--point=debug\.\{LOOP_POINT\}/.test(l),
  -    );
  +    const recordAt = body.findIndex((l) => l.includes(RECORD_CMD));
       expect(routineAt).toBeGreaterThanOrEqual(0);
       expect(recordAt, "no record line in the Loop Question").toBeGreaterThanOrEqual(0);
       expect(body[routineAt]).not.toContain("decisions record");
  +    expect(body[routineAt]).toContain("`LOOP_ROUTINE` = true");
       expect(recordAt).toBeGreaterThan(routineAt);
  -    const arm = body.slice(Math.max(0, recordAt - 4), recordAt + 1).join("\n");
  -    expect(arm).toMatch(/`LOOP_ASK` = false/);
  +    const guardAt = body.findIndex((l) =>
  +      /`LOOP_ASK` = false \*\*and\*\* `LOOP_ROUTINE` is not held → record the choice/.test(l),
  +    );
  +    expect(guardAt, "no not-routine guard arm above the record").toBeGreaterThanOrEqual(0);
  +    expect(guardAt).toBeLessThan(recordAt);
  +    expect(body.slice(guardAt + 1, recordAt).some((l) => /^\s*```bash/.test(l))).toBe(true);
       const askAt = body.findIndex((l) => /^3\. Ask the owner/.test(l));
       expect(recordAt).toBeLessThan(askAt);
     });
  ````

- Task 13 `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md records the choice when the progress read fails" — taken over from Task 6; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("bkit-debug.md records the choice when the progress read fails", () => {
       const body = loopQuestion();
  -    const arms = body
  -      .filter((l) => /exit non-zero/.test(l))
  -      .filter((l) => /`LOOP_ASK` = false/.test(l));
  -    expect(arms, "no exit non-zero, LOOP_ASK = false arm").toHaveLength(1);
  -    expect(arms[0]).not.toContain("Failure Path");
  -    const records = body
  -      .filter((l) => /decisions record/.test(l))
  -      .filter((l) => l.includes("progress could not be read"));
  -    expect(records, "no record line whose reason is `progress could not be read`").toHaveLength(1);
  +    const failed = body.filter((l) => /exit non-zero/.test(l));
  +    const askOff = failed.filter((l) => /`LOOP_ASK` = false/.test(l));
  +    expect(askOff, "no exit non-zero, LOOP_ASK = false arm").toHaveLength(1);
  +    expect(askOff[0]).not.toContain("Failure Path");
  +    expect(askOff[0]).toContain("`LOOP_TREND_LINE` = `progress could not be read`");
  +    expect(askOff[0]).toMatch(/→ step 2\.?$/);
  +    const askOn = failed.filter((l) => /`LOOP_ASK` = true/.test(l));
  +    expect(askOn).toHaveLength(1);
  +    expect(askOn[0]).toContain("Failure Path");
  +    expect(
  +      recordLines(body),
  +      "one record per choice, no second record on the failed read",
  +    ).toHaveLength(1);
  +    const readAt = body.findIndex((l) => l === askOff[0]);
  +    const recordAt = body.findIndex((l) => l.includes(RECORD_CMD));
  +    expect(readAt).toBeLessThan(recordAt);
     });
  ```

