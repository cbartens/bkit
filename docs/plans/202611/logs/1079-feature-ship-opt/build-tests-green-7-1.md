Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1079-feature-ship-opt-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 24 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "resolved migration repeats with identical repository bytes" | taken-over | passed |
| 25 | `.bkit/core/engine/commands/install/install.integration.test.ts` "built package upgrade preserves customised maps and form copies" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 24 `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "resolved migration repeats with identical repository bytes" — taken over from Task 8; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("resolved migration repeats with identical repository bytes", () => {
       const consumer = makeIsolatedConsumer("bkit-repeat-bytes-");
       try {
         writeConsumerFile(
           consumer.dir,
           "docs/components.md",
  -        "# Components\n\n## Repository purpose\n\nIdempotent migration check.\n",
  +        "# Components\n\nA purpose-based view of what the repository does, its responsibilities and how they work together.\n\n## Repository purpose\n\nIdempotent migration check.\n",
         );
         writeConsumerFile(
           consumer.dir,
           "docs/architecture.md",
           "# Architecture\n\nResponsibilities live in [map](components.md).\n",
         );
         const install = runConsumerCli(consumer.dir, consumer.env, [
           "install",
           "--claude",
           "--tracker=none",
         ]);
         expect(install.status, combinedOutput(install)).toBe(0);
   
         const firstUpgrade = runConsumerCli(consumer.dir, consumer.env, ["upgrade", "--auto-apply"]);
         expect(firstUpgrade.status, combinedOutput(firstUpgrade)).toBe(0);
         expect(fs.existsSync(path.join(consumer.dir, "docs/areas.md"))).toBe(true);
         expect(fs.existsSync(path.join(consumer.dir, "docs/components.md"))).toBe(false);
   
         const beforeRepeat = snapshotRepoBytes(consumer.dir);
         const repeatUpgrade = runConsumerCli(consumer.dir, consumer.env, ["upgrade", "--auto-apply"]);
         expect(repeatUpgrade.status, combinedOutput(repeatUpgrade)).toBe(0);
         expect(snapshotRepoBytes(consumer.dir)).toEqual(beforeRepeat);
       } finally {
         fs.rmSync(consumer.dir, { recursive: true, force: true });
       }
     });
  ```

- Task 25 `.bkit/core/engine/commands/install/install.integration.test.ts` "built package upgrade preserves customised maps and form copies" — taken over from Task 12; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("built package upgrade preserves customised maps and form copies", () => {
       expect(fs.existsSync(builtCli), `${builtCli} missing; run pnpm build`).toBe(true);
       seedConsumer();
       expect(run("install", "--claude", "--cursor").status).toBe(0);
   
       // A project that still keeps its map under the retired name, plus its own form copy.
  -    const customMap = "# Areas\n\nOur own responsibility map, written by the team.\n";
  +    const customMap =
  +      "# Components\n\nA purpose-based view of what the repository does, its responsibilities and how they work together.\n\nOur own responsibility map, written by the team.\n";
       fs.rmSync(path.join(tmpDir, "docs", "areas.md"), { force: true });
       fs.writeFileSync(path.join(tmpDir, "docs", "components.md"), customMap, "utf-8");
       const customForm = "name: Our own feature form\ndescription: kept by the team\nbody: []\n";
       fs.mkdirSync(path.join(tmpDir, ".github", "ISSUE_TEMPLATE"), { recursive: true });
       fs.writeFileSync(
         path.join(tmpDir, ".github", "ISSUE_TEMPLATE", "bkit-feature.yml"),
         customForm,
         "utf-8",
       );
   
       const up = run("upgrade");
       expect(up.status, combinedOutput(up)).toBe(0);
   
       expect(read("docs/areas.md")).toContain("Our own responsibility map, written by the team.");
       expect(read(".github/ISSUE_TEMPLATE/bkit-feature.yml")).toBe(customForm);
       const formDir = path.join(tmpDir, ".bkit", "templates", ".github", "ISSUE_TEMPLATE");
       expect(fs.readdirSync(formDir).sort()).toEqual(FORMS);
     });
  ```

