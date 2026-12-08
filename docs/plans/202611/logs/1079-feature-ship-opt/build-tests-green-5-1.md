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
| 17 | `.bkit/core/engine/install/project-docs.test.ts` "keeps old-map intro prose that the canonical map lacks" | red | passed |
| 17 | `.bkit/core/engine/install/project-docs.test.ts` "does not delete the old map while its intro prose is missing from the canonical map" | red | passed |
| 18 | `.bkit/core/engine/install/project-docs.test.ts` "rerun after interrupted migration with #components anchor and intro prose converges" | red | passed |
| 19 | `.bkit/core/engine/install/project-docs.test.ts` "keeps blob links pinned to non-semver tags" | red | passed |
| 20 | `.bkit/core/engine/install/project-docs.test.ts` "leaves a docs/components.md that is not a responsibility map in place" | red | passed |
| 20 | `.bkit/core/engine/install/project-docs.test.ts` "names a docs/components.md that was left alone in the install note" | red | passed |
| 20 | `.bkit/core/engine/install/project-docs.test.ts` "migrates a docs/components.md that carries the legacy title and purpose line" | passed-accepted | passed |
| 20 | `.bkit/core/engine/install/project-docs.test.ts` "migrates an old-only map preserving authored text and meaningful anchors" | taken-over | passed |
| 20 | `.bkit/core/engine/install/project-docs.test.ts` "updates in-tree map links and registers one canonical index row" | taken-over | passed |
| 20 | `.bkit/core/engine/install/project-docs.test.ts` "retains recoverable originals after a partial write failure" | taken-over | passed |
| 21 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker guide treats tracker content as untrusted data" | red | passed |

## Gaps

None.

## Already landed

- Task 20 `.bkit/core/engine/install/project-docs.test.ts` "migrates a docs/components.md that carries the legacy title and purpose line" — passed at the group's red, and the tests step accepted it: pins the accepted side of the rule; today's syncAreaMap migrates every docs/components.md, so it passes now and must keep passing after the title-and-purpose-line check lands; no red is due

## Taken over

- Task 20 `.bkit/core/engine/install/project-docs.test.ts` "migrates an old-only map preserving authored text and meaningful anchors" — taken over from Task 7; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("migrates an old-only map preserving authored text and meaningful anchors", () => {
       const oldMap = [
         "# Components",
         "",
  +      "A purpose-based view of what the repository does, its responsibilities and how they work together.",
  +      "",
         "## Repository purpose",
         "",
         "Coordinates sign-in, billing and audit reporting across services.",
         "",
         "## Identity and sessions",
         "",
         "The auth service signs JWTs and rotates refresh cookies.",
         "",
         "### Token rotation",
         "",
         "Refresh tokens rotate on every exchange.",
         "",
         "## Billing ledger",
         "",
         "Stripe webhooks settle daily into the ledger.",
         "",
       ].join("\n");
       writeRepoFile(root, "docs/components.md", oldMap);
       writeRepoFile(
         root,
         "docs/architecture.md",
         "See [identity](components.md#identity-and-sessions) and [rotation](components.md#token-rotation).\n",
       );
       writeRepoFile(
         root,
         ".agents/docs.md",
         AREA_INDEX_HEADER +
           "| `docs/components.md` | ○ | ● | ○ | ○ | ○ | Purpose-based responsibilities. |\n",
       );
   
       const report = runAreaMigration(root, { dryRun: false });
       expect(report.outcome).toBe("migrated");
       expect(report.written).toContain("docs/areas.md");
       expect(report.deleted).toEqual(["docs/components.md"]);
       expect(report.conflicts).toEqual([]);
       expect(report.errors).toEqual([]);
       expect(fs.existsSync(path.join(root, "docs/areas.md"))).toBe(true);
       expect(fs.existsSync(path.join(root, "docs/components.md"))).toBe(false);
   
       const areasText = fs.readFileSync(path.join(root, "docs/areas.md"), "utf8");
       expect(areasText).toContain("The auth service signs JWTs and rotates refresh cookies.");
       expect(areasText).toContain("Stripe webhooks settle daily into the ledger.");
       const anchors = markdownAnchors(areasText);
       expect(anchors.has("repository-purpose")).toBe(true);
       expect(anchors.has("identity-and-sessions")).toBe(true);
       expect(anchors.has("token-rotation")).toBe(true);
       expect(anchors.has("billing-ledger")).toBe(true);
     });
  ```

- Task 20 `.bkit/core/engine/install/project-docs.test.ts` "updates in-tree map links and registers one canonical index row" — taken over from Task 14; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("updates in-tree map links and registers one canonical index row", () => {
       writeRepoFile(root, ".git/config", '[remote "origin"]\n\turl = git@github.com:acme/app.git\n');
       const foreignLink = "https://github.com/other/repo/blob/main/docs/components.md#x";
       writeRepoFile(root, "docs/foreign.md", `See [theirs](${foreignLink}).\n`);
       writeRepoFile(
         root,
         "docs/components.md",
  -      "# Components\n\n## Repository purpose\n\nService map.\n\n## Identity and sessions\n\nHandles auth.\n",
  +      "# Components\n\nA purpose-based view of what the repository does, its responsibilities and how they work together.\n\n## Repository purpose\n\nService map.\n\n## Identity and sessions\n\nHandles auth.\n",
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
   
       expect(fs.readFileSync(path.join(root, "docs/foreign.md"), "utf8")).toContain(foreignLink);
       expect(report.linksUpdated).not.toContain("docs/foreign.md");
   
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

- Task 20 `.bkit/core/engine/install/project-docs.test.ts` "retains recoverable originals after a partial write failure" — taken over from Task 7; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("retains recoverable originals after a partial write failure", () => {
       const afterDest = runPartialFailureRecovery("after-dest");
       expect(afterDest.interrupted.outcome).toBe("incomplete");
       expect(afterDest.interrupted.errors.length).toBeGreaterThan(0);
       expect(afterDest.oldStillReadable).toBe(true);
       expect(afterDest.recovered.outcome).toBe("migrated");
       expect(afterDest.oldGoneAfterRecovery).toBe(true);
       expect(afterDest.areasAfter).toContain("Recoverable authored responsibility.");
       expect(afterDest.archAfter).toContain("areas.md");
       expect(afterDest.archAfter).not.toContain("components.md");
       expect(countSubstring(afterDest.indexAfter, "| `docs/areas.md` |")).toBe(1);
   
       const afterLink = runPartialFailureRecovery("after-link");
       expect(afterLink.interrupted.outcome).toBe("incomplete");
       expect(afterLink.oldStillReadable).toBe(true);
       expect(afterLink.recovered.outcome).toBe("migrated");
       expect(afterLink.oldGoneAfterRecovery).toBe(true);
       expect(afterLink.areasAfter).toContain("Recoverable authored responsibility.");
   
       const beforeDelete = runPartialFailureRecovery("before-delete");
       expect(beforeDelete.interrupted.outcome).toBe("incomplete");
       expect(beforeDelete.oldStillReadable).toBe(true);
       expect(beforeDelete.recovered.outcome).toBe("migrated");
       expect(beforeDelete.oldGoneAfterRecovery).toBe(true);
       expect(beforeDelete.areasAfter).toContain("Recoverable authored responsibility.");
     });
  ```

