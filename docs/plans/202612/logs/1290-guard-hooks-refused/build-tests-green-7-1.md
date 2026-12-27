Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1290-guard-hooks-refused-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 20 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity's swarm plan.json write is not held" | taken-over | passed |
| 21 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 20 `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity's swarm plan.json write is not held" — taken over from Task 10; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("Antigravity's swarm plan.json write is not held", async () => {
     // The `/swarm` coordinator (App 2.41.3) writes
     // `<app data dir>/brain/<conversation-id>/.system_generated/swarm/plan.json`, where the app data
     // dir is `ANTIGRAVITY_APP_DATA_DIR`. Only that file is exempt; the rest of the app data dir
     // and every other host stay refused once.
     await inEditTierRepo(async () => {
       const appData = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "gg-parity-appdata-")));
       const env = { ANTIGRAVITY_APP_DATA_DIR: appData };
  -    const swarm = path.join(appData, "brain", "conv-1", ".system_generated", "swarm");
  +    const session = newSession();
  +    const swarm = path.join(appData, "brain", session, ".system_generated", "swarm");
       fs.mkdirSync(swarm, { recursive: true });
       const plan = path.join(swarm, "plan.json");
       fs.writeFileSync(plan, "{}\n");
  -    const session = newSession();
       const own = await run("antigravity", { file: plan, session, env });
       expect(own.advisory, "antigravity swarm plan.json").not.toContain(
         "lies outside the repository",
       );
   
       // Another file under the same folder, and one under brain/ elsewhere, is still held.
       const sibling = path.join(swarm, "notes.json");
  -    const elsewhere = path.join(appData, "brain", "conv-1", "other.json");
  +    const elsewhere = path.join(appData, "brain", session, "other.json");
       for (const file of [sibling, elsewhere]) {
         fs.writeFileSync(file, "{}\n");
  -      const held = await run("antigravity", { file, session: newSession(), env });
  +      const held = await run("antigravity", { file, session, env });
         expect(held.blocked, file).toBe(true);
         expect(held.advisory, file).toContain("lies outside the repository");
       }
   
       // No other host exempts it.
       for (const host of HOSTS.filter((h) => h !== "antigravity")) {
         const foreign = await run(host, { file: plan, session: newSession(), env });
         expect(foreign.blocked, `${host}: Antigravity's plan path`).toBe(true);
         expect(foreign.advisory, `${host}: Antigravity's plan path`).toContain(
           "lies outside the repository",
         );
       }
     });
   });
  ```

- Task 21 `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold" — taken over from Task 13; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold", async () => {
     const scratchRoot = path.resolve("tmp");
     fs.mkdirSync(scratchRoot, { recursive: true });
     const appData = fs.realpathSync(fs.mkdtempSync(path.join(scratchRoot, "gg-parity-appdata-")));
     try {
       await inEditTierRepo(async () => {
         const env = { ANTIGRAVITY_APP_DATA_DIR: appData };
  -      const swarm = path.join(appData, "brain", "conv-1", ".system_generated", "swarm");
  +      const session = newSession();
  +      const swarm = path.join(appData, "brain", session, ".system_generated", "swarm");
         fs.mkdirSync(swarm, { recursive: true });
         const plan = path.join(swarm, "plan.json");
         fs.writeFileSync(plan, "{}\n");
  -      const own = await run("antigravity", { file: plan, session: newSession(), env });
  +      const own = await run("antigravity", { file: plan, session, env });
         expect(own.blocked).toBe(false);
         expect(own.advisory).toBe("");
       });
     } finally {
       fs.rmSync(appData, { recursive: true, force: true });
     }
   });
  ```

