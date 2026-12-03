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
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record > writes one auto-decision row with why and runtime from the runtime classification" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record > sets why to headless under GITHUB_ACTION" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record > refuses a point of another workflow or an unknown point" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record > refuses an empty or multi-line field and writes nothing" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record > exits 3 and writes nothing when the status file is missing" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record > refuses an absolute or out-of-repo --artifact and writes nothing" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/status.test.ts` "bkit status row > refuses --type=auto-decision and names bkit decisions record" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "runStatusRows / stepsBlock / ciList > stepsBlock skips auto-decision rows in step minutes" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record --from-grill > writes one row per assumed grill answer, each needing confirmation" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record --from-grill > writes nothing and exits 0 for None." | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record --from-grill > refuses a grill file with no Assumed, not confirmed heading" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record --from-grill > refuses a malformed assumed line and writes no row at all" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record --from-grill > refuses a point other than design.grill, or --question/--chose/--reason beside it" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record --from-grill > splits each assumed line at the first colon, so the answer keeps its own" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions apply --by=headless > writes one auto-decision row per item it settles" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions apply --by=headless > writes the loop answer alone on Try again" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions apply --by=headless > writes no row for a hard blocker" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions apply --by=headless > refuses a missing --point and writes nothing" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions apply --by=headless > refuses a point outside build" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions apply --by=headless > exits 3 and leaves the decision file unchanged without a status file" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > puts Decisions Taken Without You right after the Verdict block in every workflow" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > reads None when the run took no choice without the owner" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > renders a build row with its point, choice, reason, why, runtime and file" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > marks a build row that needs confirmation" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > renders a grill row as the design assumes" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists automatic Fix now and Try again rows and keeps the verdict PASS" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > makes a design CONCERNS for assumed grill answers" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists build's assumed accepts once, not under Risks and Action Items" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists legacy assumed accepts when no row covers them" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists a union-merged duplicate row once" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship lists the feature's earlier design, build and debug rows" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship gives each rolled-up assumed accept its state at ship" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship lists unconfirmed items in the section with no separate heading" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists a rolled-up grill row and keeps a PASS ship at PASS" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship renders state unknown for a rolled-up build row whose decision file is gone" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows summary > ship reads the auto-decision rows of earlier runs in the status file" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-build.md passes its ask point to decisions apply --by=headless" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md records an ask-off Loop Question choice before it narrates" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md records on the would-have-asked branch and never on a routine continue" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md records the choice when the progress read fails" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-design.md records its assumed grill answers only when nobody was asked" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > finds the record line of every classified point (not vacuous)" | red | passed |
| 7 | `.bkit/core/engine/checks/status-holes.test.ts` "source derivation > puts the design grill record call on a branch arm" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > the build, debug and design lines end in summaries listing every choice" | passed-accepted | passed |
| 8 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > the comment body and the final message carry the same section" | passed-accepted | passed |
| 8 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > ship rolls up a design grill assumption and a build assumed accept" | passed-accepted | passed |
| 8 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > a status file written before the change still produces a summary" | passed-accepted | passed |
| 11 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md records an ask-off Loop Question choice before it narrates" | taken-over | passed |
| 12 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md records on the would-have-asked branch and never on a routine continue" | taken-over | passed |
| 13 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md records the choice when the progress read fails" | taken-over | passed |
| 14 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists a headless Fix now once after its fix task is recorded" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship reports state unknown, not confirmed, for an assumed accept no answer row settles" | red | passed |
| 16 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md holds LOOP_ARTIFACT as a docs/plans/{YYYYMM}/logs/{FID}/ path" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows summary > ship rolls up choice rows written after a resumed ship run started" | red | passed |

## Gaps

None.

## Already landed

- Task 8 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > the build, debug and design lines end in summaries listing every choice" — passed at the group's red, and the tests step accepted it: dist/ was already rebuilt from the Groups 1-2 engine edits (dist/commands/workflow/summary.js and workflows.js hold the section and featureRows code), so the lines already end in the section; no red is due
- Task 8 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > the comment body and the final message carry the same section" — passed at the group's red, and the tests step accepted it: dist/ was already rebuilt from the Groups 1-2 engine edits (dist/commands/workflow/summary.js and workflows.js hold the section and featureRows code), so the lines already end in the section; no red is due
- Task 8 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > ship rolls up a design grill assumption and a build assumed accept" — passed at the group's red, and the tests step accepted it: dist/ was already rebuilt from the Groups 1-2 engine edits (dist/commands/workflow/summary.js and workflows.js hold the section and featureRows code), so the lines already end in the section; no red is due
- Task 8 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "choices taken without the owner reach the summary (headless, built CLI) > a status file written before the change still produces a summary" — passed at the group's red, and the tests step accepted it: dist/ was already rebuilt from the Groups 1-2 engine edits (dist/commands/workflow/summary.js and workflows.js hold the section and featureRows code), so the lines already end in the section; no red is due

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

