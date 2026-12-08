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
| 14 | `.bkit/core/engine/install/project-docs.test.ts` "updates in-tree map links and registers one canonical index row" | red | passed |
| 15 | `.bkit/core/engine/install/project-docs.test.ts` "rejects symlink escape unreadable and concurrently changed migration inputs" | red | passed |

## Gaps

None.

## Taken over

- Task 14 `.bkit/core/engine/install/project-docs.test.ts` "updates in-tree map links and registers one canonical index row" — taken over from Task 7; recorded `red` after the rewrite

  ```diff
     it("updates in-tree map links and registers one canonical index row", () => {
  +    writeRepoFile(root, ".git/config", '[remote "origin"]\n\turl = git@github.com:acme/app.git\n');
  +    const foreignLink = "https://github.com/other/repo/blob/main/docs/components.md#x";
  +    writeRepoFile(root, "docs/foreign.md", `See [theirs](${foreignLink}).\n`);
       writeRepoFile(
         root,
         "docs/components.md",
         "# Components\n\n## Repository purpose\n\nService map.\n\n## Identity and sessions\n\nHandles auth.\n",
       );
       writeRepoFile(
         root,
         "docs/architecture.md",
         "See [identity](components.md#identity-and-sessions) and [overview](./components.md).\n",
       );
       writeRepoFile(
         root,
         "README.md",
         "Read [Areas](docs/components.md#identity-and-sessions) and [Repo map](https://github.com/acme/app/blob/main/docs/components.md#identity-and-sessions).\n",
       );
       const shaLink =
         "https://github.com/acme/app/blob/45f4254bd1234567890abcdef1234567890abcde/docs/components.md#identity-and-sessions";
       const tagLink = "https://github.com/acme/app/blob/v6.1.0/docs/components.md";
       writeRepoFile(
         root,
         "docs/plans/202610/history.md",
         `Current: [map](../../components.md#identity-and-sessions)\nCommit: [sha](${shaLink})\nTag: [tag](${tagLink})\n`,
       );
       writeRepoFile(
         root,
         ".agents/docs.md",
         AREA_INDEX_HEADER +
           "| `docs/components.md` | ○ | ● | ○ | ○ | ○ | Custom responsibility map scope. |\n",
       );
   
       const report = runAreaMigration(root, { dryRun: false });
       expect(report.outcome).toBe("migrated");
       expect(report.linksUpdated).toEqual(
         expect.arrayContaining(["docs/architecture.md", "README.md", "docs/plans/202610/history.md"]),
       );
   
       const archAfter = fs.readFileSync(path.join(root, "docs/architecture.md"), "utf8");
       expect(archAfter).toContain("areas.md#identity-and-sessions");
       expect(archAfter).not.toContain("components.md");
   
  +    expect(fs.readFileSync(path.join(root, "docs/foreign.md"), "utf8")).toContain(foreignLink);
  +    expect(report.linksUpdated).not.toContain("docs/foreign.md");
  +
       const readmeAfter = fs.readFileSync(path.join(root, "README.md"), "utf8");
       expect(readmeAfter).toContain("(docs/areas.md#identity-and-sessions)");
       expect(readmeAfter).toContain("blob/main/docs/areas.md#identity-and-sessions");
       expect(readmeAfter).not.toContain("components.md");
   
       const historyAfter = fs.readFileSync(path.join(root, "docs/plans/202610/history.md"), "utf8");
       expect(historyAfter).toContain("(../../areas.md#identity-and-sessions)");
       expect(historyAfter).toContain(shaLink);
       expect(historyAfter).toContain(tagLink);
   
       const areasAfter = fs.readFileSync(path.join(root, "docs/areas.md"), "utf8");
       expect(markdownAnchors(areasAfter).has("identity-and-sessions")).toBe(true);
   
       const indexAfter = fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8");
       expect(indexAfter).not.toContain("docs/components.md");
       expect(countSubstring(indexAfter, "| `docs/areas.md` |")).toBe(1);
     });
  ```

- Task 15 `.bkit/core/engine/install/project-docs.test.ts` "rejects symlink escape unreadable and concurrently changed migration inputs" — taken over from Task 7; recorded `red` after the rewrite

  ```diff
     it("rejects symlink escape unreadable and concurrently changed migration inputs", () => {
       const res = runUnsafeAndConcurrentScenarios();
       expect(res.symReport.outcome).toBe("unsafe");
       expect(res.symReport.errors.length).toBeGreaterThan(0);
       expect(res.secretAfter).toBe("TOP-SECRET-OUTSIDE-MAP\n");
       expect(res.symAreasExists).toBe(false);
   
       expect(res.nonRegularReport.outcome).toBe("unsafe");
       expect(res.nonRegularReport.errors.length).toBeGreaterThan(0);
       expect(res.nonRegularReport.deleted).toEqual([]);
   
       expect(["unsafe", "incomplete", "conflict"]).toContain(res.raceReport.outcome);
       expect(res.raceReport.errors.length + res.raceReport.conflicts.length).toBeGreaterThan(0);
       expect(res.raceReport.deleted).toEqual([]);
       expect(res.raceOldText).toContain("Edited mid-flight.");
  +
  +    expect(res.skipReport.outcome).toBe("migrated");
  +    expect(res.skipReport.skipped).toEqual(["docs/linked.md"]);
     });
  ```

