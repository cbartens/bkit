Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1180-rules-one-decision-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/tools/instructions-sources.test.ts` "decision-order and decide-or-ask match their rules.md master" | red | passed |
| 2 | `.bkit/core/engine/tools/instructions.test.ts` "every decision-order carrier holds the rule and no prompt holds decide-or-ask" | red | passed |
| 2 | `.bkit/core/engine/tools/instructions.test.ts` "Decision order preserves floors and ordered goal decisions" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "check refuses a new Recommended line without a step" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "strict new recommendation checks preserve both historical pause layouts" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "headless apply and record carry the step" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "assumed grill rows keep each question's reason" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "decisions taken without you print the step" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "new recommendations reject invalid steps and preserve unresolved blockers" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "generated loop recommendations carry a deciding step" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "CLI decision provenance survives persistence and resume" | red | passed |
| 5 | `.bkit/core/engine/ledgers/telemetry.test.ts` "decided.by follows the writer kind" | red | passed |
| 5 | `.bkit/core/engine/ledgers/telemetry.test.ts` "a hand-written decided.by is refused" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "append records step and goal in decided" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "agent-written decision rows are listed for the owner" | red | passed |
| 5 | `.bkit/core/engine/ledgers/telemetry.test.ts` "optional decided provenance validates its new fields without requiring a legacy backfill" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "real ledger append refuses supplied attribution without changing bytes" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "real appended decision revisions reach only their run summary after resume" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "build pause Recommended lines name a step" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "a headless tests-loop Stop reaches the handover" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "build exhausted limits take their recommendation without asking" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "build and debug unattended loops and used-up limits take their recommendation" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "the soak switch is recorded as a decision" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "a used-up merge limit with ask false stops with a handover" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "recommended merge Stop records its deciding step without confirming assumed items" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "build design and debug Recommended lines name a step" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "decision context reaches design and plan readers on every dispatch" | red | passed |
| 9 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "design prompts name the Decision order step and goal" | red | passed |
| 9 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "no source keeps a competing tie-break" | red | passed |
| 10 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "plan prompts and template name the Decision order step and goal" | red | passed |
| 10 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "no source keeps a competing tie-break" | red | passed |
| 11 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "the decisions corrector leaves owner rows to the owner" | red | passed |
| 11 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "debug diagnosis reads decisions and remediation names decision provenance" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a resumed pause with nobody to ask stops again on its recorded Stop" | passed-accepted | passed |
| 13 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "an owner answer settles a pause whose automatic Stop stays listed" | passed-accepted | passed |
| 13 | `.bkit/core/engine/commands/workflow/counters.test.ts` "grant gives the allowance for an owner answer at an ask:false pause" | red | passed |
| 13 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "build, debug and ship ask the stopped question on a live-session resume with ask false" | red | passed |
| 14 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "build Decision Pause routes a decisions counts exit 6 to fix its problem and retry" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "a decision appended without --invocation is not attributed to the owner" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "a decision row appended without --invocation is never stamped decided.by owner" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "append records step and goal in decided" | taken-over | passed |
| 19 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "real ledger append refuses supplied attribution without changing bytes" | taken-over | passed |
| 20 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "real appended decision revisions reach only their run summary after resume" | taken-over | passed |
| 21 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "the decisions corrector leaves owner rows to the owner" | taken-over | passed |
| 22 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "an in-run decision append without --operation finishes a failed journal link on retry without a second revision" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "an agent revision of an owner decision key is refused before any write" | red | passed |
| 24 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "the decisions corrector reports a stale owner decision as a finding and writes nothing" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "a decisions-corrector revision through its own standalone invocation is never stamped owner" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/status.test.ts` "a standalone invocation named for a shipped subagent without --agent is refused" | red | passed |
| 26 | `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` "every dispatch of a decision-writing subagent hands it an Invocation id" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "an agent revision unioned in after an owner decision on the same key never becomes the winner" | no row | not passed |

## Gaps

- Task 28 `not-green` — the named test "an agent revision unioned in after an owner decision on the same key never becomes the winner" did not run; the report holds "bkit ledgers commit (tests/book-commit.bats) > modified ledger under the FID logdir is staged and committed", "bkit ledgers commit (tests/book-commit.bats) > tracked-but-deleted skill mirror is staged as a deletion (scope=full)", "bkit ledgers commit (tests/book-commit.bats) > brand-new untracked ledger is staged and committed", "bkit ledgers commit (tests/book-commit.bats) > unmatched plan-logs glob does not abort the sweep of other ledgers", "bkit ledgers commit (tests/book-commit.bats) > path containing a space is staged and committed", … — Fixable: true — log: TASK 28: `.bkit/core/engine/commands/workflow/ledgers.test.ts` `an agent revision unioned in after an owner decision on the same key never becomes the winner` — not-green — Fixable: true

## Test exceptions

- Task 27 — honoured; cleared the task's `TEST FIRST` check

## Already landed

- Task 13 `.bkit/core/engine/commands/workflow/decisions.test.ts` "a resumed pause with nobody to ask stops again on its recorded Stop" — passed at the group's red, and the tests step accepted it: the headless Stop row already reads back as the pause's answer; it guards the headless half of the owner direction; no red is due
- Task 13 `.bkit/core/engine/commands/workflow/decisions.test.ts` "an owner answer settles a pause whose automatic Stop stays listed" — passed at the group's red, and the tests step accepted it: apply --by=owner already appends a second row after the automatic Stop at .bkit/core/engine/commands/workflow/decisions.ts; the test pins that it stays so; no red is due

## Taken over

- Task 18 `.bkit/core/engine/commands/workflow/ledgers.test.ts` "append records step and goal in decided" — taken over from Task 5; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("append records step and goal in decided", async () => {
       const r = repo();
  -    const res = await appendDecisions(r, [dec()], ["--step=6", "--goal=Fewer tokens"]);
  +    // With no verified invocation the append is refused and nothing is written.
  +    const unbound = await appendDecisions(r, [dec({ key: "unbound" })], ["--step=6"]);
  +    expect(unbound.code, "an append with no verified invocation is refused").not.toBe(0);
  +    expect(fs.existsSync(path.join(r, FILE))).toBe(false);
  +
  +    const res = await appendOwned(r, [dec()], ["--step=6", "--goal=Fewer tokens"]);
       expect(res.code, res.err).toBe(0);
       expect(rowsOf(r)[0]).toMatchObject({
         key: "pick-csv",
         decided: { by: "owner", step: 6, goal: "Fewer tokens" },
       });
  -    const plain = await appendDecisions(r, [dec({ key: "pick-json" })], ["--step=3"]);
  +    const plain = await appendOwned(r, [dec({ key: "pick-json" })], ["--step=3"]);
       expect(plain.code, plain.err).toBe(0);
       const stepOnly = rowsOf(r).find((x) => x.key === "pick-json")!;
       expect(stepOnly.decided).toEqual({ by: "owner", step: 3 });
   
       // query prints the fields the row carries.
       const q = await run(r, ["query", `--root=${r}`, "--ledger=decisions", "--key=pick-csv"]);
       expect(q.code, q.err).toBe(0);
       expect(q.json.rows[0]).toMatchObject({
         key: "pick-csv",
         decided: { by: "owner", step: 6, goal: "Fewer tokens" },
       });
   
       // An out-of-range step is refused and nothing is written.
       const bytes = fs.readFileSync(path.join(r, FILE), "utf-8");
       for (const step of ["0", "7", "x"]) {
  -      const bad = await appendDecisions(r, [dec({ key: `bad-${step}` })], [`--step=${step}`]);
  +      const bad = await appendOwned(r, [dec({ key: `bad-${step}` })], [`--step=${step}`]);
         expect(bad.code, step).not.toBe(0);
         expect(fs.readFileSync(path.join(r, FILE), "utf-8")).toBe(bytes);
       }
     });
  ```

- Task 19 `.bkit/core/engine/commands/workflow/ledgers.test.ts` "real ledger append refuses supplied attribution without changing bytes" — taken over from Task 5; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("real ledger append refuses supplied attribution without changing bytes", async () => {
       const r = repo();
  -    const first = await appendDecisions(r, [dec()], ["--step=6", "--goal=Fewer tokens"]);
  +    const first = await appendOwned(r, [dec()], ["--step=6", "--goal=Fewer tokens"]);
       expect(first.code, first.err).toBe(0);
       const bytes = fs.readFileSync(path.join(r, FILE), "utf-8");
   
       for (const decided of [{ by: "agent" }, { by: "owner", step: 3 }, { by: "manager", step: 3 }]) {
  -      const refused = await appendDecisions(r, [dec({ key: "forged", decided })]);
  +      const refused = await appendOwned(r, [dec({ key: "forged", decided })]);
         expect(refused.code, JSON.stringify(decided)).toBe(EXIT_ROW_REFUSED);
         expect(refused.err, JSON.stringify(decided)).toContain("decided");
         expect(fs.readFileSync(path.join(r, FILE), "utf-8")).toBe(bytes);
       }
   
  +    // The same forged attribution with no verified invocation is refused too.
  +    const unbound = await appendDecisions(r, [dec({ key: "forged", decided: { by: "owner" } })]);
  +    expect(unbound.code).not.toBe(0);
  +    expect(fs.readFileSync(path.join(r, FILE), "utf-8")).toBe(bytes);
  +
       // The canonical row still carries its provenance after the refusals.
       const q = await run(r, ["query", `--root=${r}`, "--ledger=decisions", "--key=pick-csv"]);
       expect(q.json.rows[0]).toMatchObject({
         decided: { by: "owner", step: 6, goal: "Fewer tokens" },
       });
     });
  ```

- Task 20 `.bkit/core/engine/commands/workflow/ledgers.test.ts` "real appended decision revisions reach only their run summary after resume" — taken over from Task 5; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
       it("real appended decision revisions reach only their run summary after resume", async () => {
         const r = repo();
         put(r, STATUS_A, started("2026-11-09T10:00:00Z"));
         put(r, STATUS_B, started("2026-12-01T10:00:00Z"));
  -      // A row from before runs were linked: an agent revision with no receipt.
  -      const legacyFile = path.join(tmp(), "legacy.json");
  +      // An agent row with no verified invocation and no subagent or model is refused, not stamped to the owner.
  +      const unboundFile = path.join(tmp(), "unbound.json");
         fs.writeFileSync(
  -        legacyFile,
  +        unboundFile,
           JSON.stringify([
             {
               kind: "decision",
  -            key: "legacy-pick",
  -            summary: "an older agent choice",
  -            by: {
  -              workflow: "plan",
  -              step: "plan-generate",
  -              subagent: "bkit-plan-generate",
  -              model: "m",
  -            },
  +            key: "unbound-pick",
  +            summary: "an unbound agent choice",
  +            by: { workflow: "plan", step: "plan-update" },
             },
           ]),
         );
  -      expect(
  -        (await run(r, ["append", `--root=${r}`, "--ledger=decisions", `--rows=${legacyFile}`]))
  -          .code,
  -      ).toBe(0);
  +      const unbound = await run(r, [
  +        "append",
  +        `--root=${r}`,
  +        "--ledger=decisions",
  +        `--rows=${unboundFile}`,
  +      ]);
  +      expect(unbound.code, "an append with no verified invocation is refused").not.toBe(0);
  +      expect(rowsIfAny(r).filter((x) => x.key === "unbound-pick")).toEqual([]);
  +      // A row from before runs were linked: an agent revision with no receipt, already on disk.
  +      put(
  +        r,
  +        FILE,
  +        `${JSON.stringify({
  +          kind: "decision",
  +          key: "legacy-pick",
  +          summary: "an older agent choice",
  +          by: {
  +            workflow: "plan",
  +            step: "plan-generate",
  +            subagent: "bkit-plan-generate",
  +            model: "m",
  +          },
  +          decided: { by: "agent" },
  +        })}\n`,
  +      );
   
         const idA = await issue(r, STATUS_A);
         const idB = await issue(r, STATUS_B);
         expect((await decide(r, idA, "run-a-pick")).code).toBe(0);
         const own = await decide(r, idB, "run-b-pick");
         expect(own.code, own.err).toBe(0);
         expect((await decide(r, idB, "shared-key")).code).toBe(0);
         // Run A revises run B's key later: the canonical winner is now run A's revision.
         expect((await decide(r, idA, "shared-key")).code).toBe(0);
   
         // The append wrote its durable receipt into the run's own journal before reporting success.
         const journalB = fs.readFileSync(path.join(r, STATUS_B), "utf-8");
         expect(journalB).toContain("decision-ledger-append");
         expect(journalB).toContain("run-b-pick");
         expect(journalB).not.toContain("run-a-pick");
   
         const before = await section(r, STATUS_B);
         expect(count(before, "run-b-pick"), before).toBe(1);
         expect(before).toContain("Fewer tokens");
         expect(before).toMatch(/step 6\b/);
         expect(before).not.toContain("run-a-pick");
         expect(before).not.toContain("legacy-pick");
         expect(before).not.toContain("shared-key");
         const sectionA = await section(r, STATUS_A);
         expect(count(sectionA, "run-a-pick")).toBe(1);
         expect(count(sectionA, "shared-key")).toBe(1);
         expect(sectionA).not.toContain("run-b-pick");
   
         // Resume: a new invocation of the same run adds a row; earlier rows stay, each once.
         const resumed = await issue(r, STATUS_B);
         expect((await decide(r, resumed, "after-resume-pick")).code).toBe(0);
         const after = await section(r, STATUS_B);
         expect(count(after, "run-b-pick")).toBe(1);
         expect(count(after, "after-resume-pick")).toBe(1);
         expect(after).not.toContain("run-a-pick");
   
         // Private invocation and operation receipts gone: the persisted links still read.
         fs.rmSync(path.join(r, ".git", "bkit-outbox"), { recursive: true, force: true });
         const bare = await section(r, STATUS_B);
         expect(count(bare, "run-b-pick")).toBe(1);
         expect(count(bare, "after-resume-pick")).toBe(1);
         expect(bare).not.toContain("run-a-pick");
   
         // A journal write that fails after the ledger append replays without a second revision.
         const failing = await issue(r, STATUS_B);
         const statusFile = path.join(r, STATUS_B);
         const ledgerBefore = rowsOf(r).length;
         fs.chmodSync(statusFile, 0o444);
         const failed = await decide(r, failing, "journal-pick", ["--operation=op-journal"]);
         fs.chmodSync(statusFile, 0o644);
         expect(failed.code).not.toBe(0);
         expect(rowsOf(r).length).toBeLessThanOrEqual(ledgerBefore + 1);
         const replay = await decide(r, failing, "journal-pick", ["--operation=op-journal"]);
         expect(replay.code, replay.err).toBe(0);
         expect(rowsOf(r).filter((x) => x.key === "journal-pick")).toHaveLength(1);
         const finished = await section(r, STATUS_B);
         expect(count(finished, "journal-pick")).toBe(1);
       });
  ```

- Task 21 `.bkit/core/engine/audits/repo/agent-wording.test.ts` "the decisions corrector leaves owner rows to the owner" — taken over from Task 11; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("the decisions corrector leaves owner rows to the owner", () => {
       const lines = own(`${PR}/bkit-utility-update-decisions.md`);
       expect(
         lines.some((l) => both(l, /\bowner\b/i, /\bLeft\b/, /evidence/i)),
         "a contradicted owner row goes under Left with its evidence",
       ).toBe(true);
       expect(
         lines.some((l) => both(l, /legacy|accepted[- ]by[- ]owner/i, /\bowner\b/i)),
         "a legacy owner rationale counts as an owner row",
       ).toBe(true);
       expect(
         lines.some((l) =>
           both(l, /\bowner\b/i, /never|no |not |leave|without/i, /rewrit|correct|append/i),
         ),
         "no status, summary or locator correction rewrites an owner row",
       ).toBe(true);
  +    expect(
  +      lines.some((l) => both(l, /--agent=bkit-utility-update-decisions/, /\bAdd\b/)),
  +      "the corrector's invocation names its agent, so its rows are stamped decided.by agent",
  +    ).toBe(true);
     });
  ```


## Unproven

- Task 28 `.bkit/core/engine/commands/workflow/ledgers.test.ts` "an agent revision unioned in after an owner decision on the same key never becomes the winner" — no tests step recorded a red for it (`bkit tests red --group=9`); the owner answers it at the end of the build

## Runner output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```
     ✓ append refuses a writer not listed for the kind 405ms
     ✓ append stamps a keyed row's first write firstTs = ts, updates = 1 384ms
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 6611ms
   ✓ bkit ledgers triage (15)
     ✓ triage does not count a pulled in Out of Scope row as a declaration 367ms
     ✓ triage marks an unjustified deferral lazy 312ms
     ✓ triage refuses a plan with no task blocks 369ms
     ✓ triage refuses a plan whose task blocks do not parse 491ms
     ✓ triage marks a scope-declared row whose only declaration is itself lazy 301ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 1155ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 567ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 1253ms
     ✓ lands a standalone corrected candidate and reports the spend 464ms
     ✓ the correction-events file has mode 0600 398ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 415ms
     ✓ issues the same operation for rows whose keys are reordered 326ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 860ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 539ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 600ms
     ✓ is invisible to the record listing and removes by fid 520ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 462ms
     ✓ commitBookkeeping refuses a climbing fid from any caller 370ms
   ✓ bkit ledgers append --ledger=decisions provenance (8)
     ✓ append records step and goal in decided 1634ms
     ✓ real ledger append refuses supplied attribution without changing bytes 1427ms
     ✓ an agent revision of an owner decision key is refused before any write 605ms
     ✓ Integration: append to the run summary (2)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 475ms
       ✓ real appended decision revisions reach only their run summary after resume 1732ms

 Test Files  1 passed (1)
      Tests  168 passed (168)
   Start at  14:47:29
   Duration  61.47s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-BoJLg1/junit.xml
```
