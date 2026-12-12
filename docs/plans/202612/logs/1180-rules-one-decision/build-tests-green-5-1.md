Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1180-rules-one-decision-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 18 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "append records step and goal in decided" | taken-over | passed |
| 19 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "real ledger append refuses supplied attribution without changing bytes" | taken-over | passed |
| 20 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "real appended decision revisions reach only their run summary after resume" | taken-over | passed |

## Gaps

None.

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

