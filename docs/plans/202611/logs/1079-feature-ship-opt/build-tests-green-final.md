Enforced: true
Verdict: null
Gaps: 4
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1079-feature-ship-opt-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker guide retains every required baseline section and role field" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker adoption requires a complete approved proposal before writes" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker guide preserves local reruns and separate refresh choices" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker guide examples parse with installed plan and blocker readers" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker hierarchy matches the approved diagram and text ownership" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker diagram exception remains confined to the guide hierarchy" | red | passed |
| 2 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "filing starters expose exactly Feature Task and Bug types and labels" | changed | passed |
| 2 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "filing starters preserve all consumed headings and reference fields" | red | passed |
| 2 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "a settled Feature can use change evidence and enter planning" | red | passed |
| 2 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "every template has an entry, and every entry is a template" | red | passed |
| 3 | `.bkit/core/engine/checks/before/repo.test.ts` "checks renamed Task form caps and reports its actual path" | red | passed |
| 3 | `.bkit/core/engine/checks/before/repo.test.ts` "checks both Task and legacy change form caps during transition" | red | passed |
| 3 | `.bkit/core/engine/checks/before/index.test.ts` "reports the renamed Task form cap advisory through normal preflight" | red | passed |
| 4 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "connected install and upgrade offer the exact tracker adoption sentence" | red | passed |
| 4 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "disconnected install and upgrade expose the self-contained guide without tracker setup calls" | red | passed |
| 4 | `.bkit/core/engine/install/template-copies.test.ts` "guide template updates name the changed embedded source" | red | passed |
| 4 | `.bkit/core/engine/install/template-copies.test.ts` "renamed forms report added and removed starters without applying copies" | red | passed |
| 5 | `.bkit/core/engine/audits/templates/template-path-refs.test.ts` "active responsibility map references resolve to the canonical area map" | red | passed |
| 5 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "every template has an entry, and every entry is a template" | red | passed |
| 5 | `.bkit/core/engine/install/project-docs.test.ts` "capabilities starter has the Generated document opener, Fill these first, register row and completion checks" | red | passed |
| 6 | `.bkit/core/engine/checks/after/tools.test.ts` "reports the canonical area map when missing or unpopulated" | red | passed |
| 6 | `.bkit/core/engine/checks/after/tools.test.ts` "recognises a populated canonical area map" | red | passed |
| 6 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "project documentation tip follows canonical area map state" | red | passed |
| 7 | `.bkit/core/engine/install/project-docs.test.ts` "migrates an old-only map preserving authored text and meaningful anchors" | red | passed |
| 7 | `.bkit/core/engine/install/project-docs.test.ts` "preserves a new-only map and creates the canonical starter when neither exists" | red | passed |
| 7 | `.bkit/core/engine/install/project-docs.test.ts` "deduplicates identical maps and reconciles compatible unique sections" | red | passed |
| 7 | `.bkit/core/engine/install/project-docs.test.ts` "keeps conflicting boundaries and anchor collisions for owner resolution" | red | passed |
| 7 | `.bkit/core/engine/install/project-docs.test.ts` "updates in-tree map links and registers one canonical index row" | red | passed |
| 7 | `.bkit/core/engine/install/project-docs.test.ts` "area migration dry run and completed rerun write nothing" | red | passed |
| 7 | `.bkit/core/engine/install/project-docs.test.ts` "rejects symlink escape unreadable and concurrently changed migration inputs" | red | passed |
| 7 | `.bkit/core/engine/install/project-docs.test.ts` "retains recoverable originals after a partial write failure" | red | passed |
| 8 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "install and upgrade converge old new both and fresh map shapes" | red | passed |
| 8 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "area migration runs with no tracker and with adoption declined" | red | passed |
| 8 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "customised local guides forms and project rules survive upgrade" | red | passed |
| 8 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "resolved migration repeats with identical repository bytes" | red | passed |
| 8 | `.bkit/core/engine/install/template-copies.integration.test.ts` "renamed form sources leave adopted chooser copies owner-controlled" | red | passed |
| 9 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "project-owned guide pointer is the only adoption signal" | red | passed |
| 9 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "adopted audit findings have delivery parents and durable audit references" | red | passed |
| 9 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "missing guide pointer retains existing audit filing behaviour" | red | passed |
| 9 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "standing audit lookup includes adopted templates awaiting first run" | red | passed |
| 9 | `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` "all host and tracker renders preserve guide adoption conditions" | red | passed |
| 10 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "standing area audit manage and guide records have readiness exemptions" | red | passed |
| 10 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "only Task and Bug roles receive executable size estimates" | red | passed |
| 10 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "feature phase selection preserves later phases and child-only evidence" | red | passed |
| 10 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "guide consultation preserves tracker utility mutation limits" | red | passed |
| 11 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "Linear walkthrough uses the required blocker direction and workflow states" | red | passed |
| 11 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "Jira walkthrough preserves hierarchy limits fields and workflow states" | red | passed |
| 11 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "provider walkthrough CLI rejects build while a prerequisite is open" | red | passed |
| 11 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker fallback preserves supplied Markdown and machine markers" | red | passed |
| 12 | `.bkit/core/engine/commands/install/install.integration.test.ts` "built package installs the guide canonical map and three renamed form starters" | passed-accepted | passed |
| 12 | `.bkit/core/engine/commands/install/install.integration.test.ts` "built package upgrade preserves customised maps and form copies" | passed-accepted | passed |
| 12 | `.bkit/core/engine/commands/install/install.integration.test.ts` "built package reinstall preserves host tracker and guide choices" | passed-accepted | passed |
| 16 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "Jira walkthrough hierarchy fallback names hierarchy levels not a Task-cannot-parent-Task rule" | red | passed |
| 16 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "guide uses work type for Jira and links the Linear issue-property page" | red | passed |
| 14 | `.bkit/core/engine/install/project-docs.test.ts` "updates in-tree map links and registers one canonical index row" | red | passed |
| 15 | `.bkit/core/engine/install/project-docs.test.ts` "rejects symlink escape unreadable and concurrently changed migration inputs" | red | passed |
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
| 22 | `.bkit/core/engine/install/project-docs.test.ts` "keeps conflicting boundaries and anchor collisions for owner resolution" | taken-over | passed |
| 23 | `.bkit/core/engine/install/project-docs.test.ts` "area migration dry run and completed rerun write nothing" | taken-over | passed |
| 24 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "resolved migration repeats with identical repository bytes" | taken-over | passed |
| 25 | `.bkit/core/engine/commands/install/install.integration.test.ts` "built package upgrade preserves customised maps and form copies" | taken-over | passed |
| 26 | `.bkit/core/engine/install/project-docs.test.ts` "never leaves the index listing a deleted docs/components.md when another row is unreadable" | red | passed |
| 27 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker guide reuses only a collaborator-authored guide issue and locks its conversation" | red | passed |
| 28 | `.bkit/core/engine/install/project-docs.atomic.test.ts` "keeps the canonical map's original bytes when the merged write fails partway" | red | passed |
| 28 | `.bkit/core/engine/install/project-docs.atomic.test.ts` "keeps a linked document's original bytes when its link rewrite fails partway" | red | passed |
| 29 | `.bkit/core/engine/install/project-docs.test.ts` "keeps non-semver tag citations when run from a linked worktree" | red | passed |
| 30 | `.bkit/core/engine/install/project-docs.test.ts` "migrations row and changelog state when the unreadable-row warning appears" | red | passed |

## Gaps

- Task 2 `delete-still-referenced` — DELETE `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml` is still referenced as `bkit-idea`: `.bkit/core/.bkit/templates.md:673`, `.bkit/core/.bkit/trackers.md:169`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1004`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1008`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:319`, and 510 more — Fixable: null — log: TASK 2: delete-still-referenced — Fixable: null
- Task 2 `delete-still-referenced` — DELETE `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml` is still referenced as `bkit-change`: `.bkit/core/.bkit/templates.md:673`, `.bkit/core/.bkit/trackers.md:169`, `.bkit/core/.bkit/workflows.md:1846`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1005`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1012`, and 701 more — Fixable: null — log: TASK 2: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `.bkit/templates/docs/components.md` is still referenced as `components`: `.agents/docs.md:81`, `.agents/plugins/bkit/agents/bkit-build-plan-verify.md:73`, `.agents/plugins/bkit/agents/bkit-build-plan-verify.md:78`, `.agents/plugins/bkit/agents/bkit-design-organise.md:73`, `.agents/skills/brainstorming/SKILL.md:3`, and 336 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `docs/components.md` is still referenced as `components`: `.agents/docs.md:81`, `.agents/plugins/bkit/agents/bkit-build-plan-verify.md:73`, `.agents/plugins/bkit/agents/bkit-build-plan-verify.md:78`, `.agents/plugins/bkit/agents/bkit-design-organise.md:73`, `.agents/skills/brainstorming/SKILL.md:3`, and 336 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null

## Already landed

- Task 12 `.bkit/core/engine/commands/install/install.integration.test.ts` "built package installs the guide canonical map and three renamed form starters" — passed at the group's red, and the tests step accepted it: groups 1 and 2 already ship the guide, docs/areas.md migration and three forms; the built dist/cli.js reads the same source templates, so it passes today; no red is due
- Task 12 `.bkit/core/engine/commands/install/install.integration.test.ts` "built package upgrade preserves customised maps and form copies" — passed at the group's red, and the tests step accepted it: groups 1 and 2 already ship the guide, docs/areas.md migration and three forms; the built dist/cli.js reads the same source templates, so it passes today; no red is due
- Task 12 `.bkit/core/engine/commands/install/install.integration.test.ts` "built package reinstall preserves host tracker and guide choices" — passed at the group's red, and the tests step accepted it: groups 1 and 2 already ship the guide, docs/areas.md migration and three forms; the built dist/cli.js reads the same source templates, so it passes today; no red is due
- Task 20 `.bkit/core/engine/install/project-docs.test.ts` "migrates a docs/components.md that carries the legacy title and purpose line" — passed at the group's red, and the tests step accepted it: pins the accepted side of the rule; today's syncAreaMap migrates every docs/components.md, so it passes now and must keep passing after the title-and-purpose-line check lands; no red is due

## Taken over

- Task 5 `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "every template has an entry, and every entry is a template" — taken over from Task 2; recorded `red` after the rewrite

  ```diff
     it("every template has an entry, and every entry is a template", () => {
       const paths = templatePaths();
       expect(paths).toContain(".github/ISSUE_TEMPLATE/bkit-feature.yml");
       expect(paths).toContain(".github/ISSUE_TEMPLATE/bkit-task.yml");
       expect(paths).not.toContain(".github/ISSUE_TEMPLATE/bkit-idea.yml");
       expect(paths).not.toContain(".github/ISSUE_TEMPLATE/bkit-change.yml");
       expect(ADOPTED[".github/ISSUE_TEMPLATE/bkit-feature.yml"]).toMatchObject({
         status: "adopted",
         copyAs: ".github/ISSUE_TEMPLATE/bkit-idea.yml",
       });
       expect(ADOPTED[".github/ISSUE_TEMPLATE/bkit-task.yml"]).toMatchObject({
         status: "adopted",
         copyAs: ".github/ISSUE_TEMPLATE/bkit-change.yml",
       });
  +    expect(paths).toContain("docs/areas.md");
  +    expect(paths).not.toContain("docs/components.md");
  +    expect(ADOPTED["docs/areas.md"]).toMatchObject({ status: "adopted" });
       expect(Object.keys(ADOPTED).sort()).toEqual(paths);
     });
  ```

- Task 14 `.bkit/core/engine/install/project-docs.test.ts` "updates in-tree map links and registers one canonical index row" — taken over from Task 7; recorded `red` after the rewrite

  ```diff
     it("updates in-tree map links and registers one canonical index row", () => {
  +    writeRepoFile(root, ".git/config", '[remote "origin"]\n\turl = git@github.com:acme/app.git\n');
  +    const foreignLink = "https://github.com/other/repo/blob/main/docs/components.md#x";
  +    writeRepoFile(root, "docs/foreign.md", `See [theirs](${foreignLink}).\n`);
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

- Task 22 `.bkit/core/engine/install/project-docs.test.ts` "keeps conflicting boundaries and anchor collisions for owner resolution" — taken over from Task 7; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("keeps conflicting boundaries and anchor collisions for owner resolution", () => {
       const oldConflicting =
  -      "# Components\n\n## Billing\n\nBilling owns tax calculation and Stripe webhooks.\n\n### Checkout flow\n\nLegacy checkout boundary.\n";
  +      "# Components\n\nA purpose-based view of what the repository does, its responsibilities and how they work together.\n\n## Billing\n\nBilling owns tax calculation and Stripe webhooks.\n\n### Checkout flow\n\nLegacy checkout boundary.\n";
       const newConflicting =
         "# Areas\n\n## Billing\n\nBilling owns ledger exports only; tax lives in Finance.\n\n### Checkout flow\n\nCanonical checkout boundary.\n";
       writeRepoFile(root, "docs/components.md", oldConflicting);
       writeRepoFile(root, "docs/areas.md", newConflicting);
   
       const report = runAreaMigration(root, { dryRun: false });
       expect(report.outcome).toBe("conflict");
       expect(report.conflicts.length).toBeGreaterThan(0);
       expect(report.deleted).toEqual([]);
       expect(fs.existsSync(path.join(root, "docs/components.md"))).toBe(true);
       expect(fs.existsSync(path.join(root, "docs/areas.md"))).toBe(true);
   
       const oldAfter = fs.readFileSync(path.join(root, "docs/components.md"), "utf8");
       const newAfter = fs.readFileSync(path.join(root, "docs/areas.md"), "utf8");
       expect(oldAfter).toContain("Billing owns tax calculation and Stripe webhooks.");
       expect(oldAfter).toContain("Legacy checkout boundary.");
       expect(newAfter).toContain("Billing owns ledger exports only; tax lives in Finance.");
       expect(newAfter).toContain("Canonical checkout boundary.");
     });
  ```

- Task 23 `.bkit/core/engine/install/project-docs.test.ts` "area migration dry run and completed rerun write nothing" — taken over from Task 7; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("area migration dry run and completed rerun write nothing", () => {
       writeRepoFile(
         root,
         "docs/components.md",
  -      "# Components\n\n## Repository purpose\n\nAuthored map.\n",
  +      "# Components\n\nA purpose-based view of what the repository does, its responsibilities and how they work together.\n\n## Repository purpose\n\nAuthored map.\n",
       );
       writeRepoFile(root, "docs/architecture.md", "Responsibilities live in [map](components.md).\n");
       writeRepoFile(
         root,
         ".agents/docs.md",
         AREA_INDEX_HEADER + "| `docs/components.md` | ○ | ● | ○ | ○ | ○ | Map. |\n",
       );
   
       const beforeDry = snapshotTree(root);
       const dry = runAreaMigration(root, { dryRun: true });
       expect(dry.outcome).toBe("migrated");
       expect(snapshotTree(root)).toEqual(beforeDry);
   
       const live = runAreaMigration(root, { dryRun: false });
       expect(live.outcome).toBe("migrated");
       const afterLive = snapshotTree(root);
   
       const rerun = runAreaMigration(root, { dryRun: false });
       expect(rerun.outcome).toBe("preserved");
       expect(rerun.written).toEqual([]);
       expect(rerun.deleted).toEqual([]);
       expect(rerun.linksUpdated).toEqual([]);
       expect(snapshotTree(root)).toEqual(afterLive);
     });
  ```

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


## Unproven

- Task 2 `.bkit/core/engine/audits/templates/templates-content.test.ts` "filing starters expose exactly Feature Task and Bug types and labels" — the test's lines changed after its recorded red without an approved takeover, CHANGED_TESTS decision or TEST EXCEPTION; the owner answers it at the end of the build
