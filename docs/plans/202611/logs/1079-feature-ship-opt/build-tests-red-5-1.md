Enforced: true
Red: 7
Accepted: 1
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202611/1079-feature-ship-opt-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 17 | `.bkit/core/engine/install/project-docs.test.ts` "keeps old-map intro prose that the canonical map lacks" | red | failure: expected '# Areas\n\n## Identity\n\nOwns sign-i…' to contain 'A purpose-based view of what the repo…' |
| 17 | `.bkit/core/engine/install/project-docs.test.ts` "does not delete the old map while its intro prose is missing from the canonical map" | red | failure: expected '# Areas\n\n## Identity\n\nOwns sign-i…' to contain 'A purpose-based view of what the repo…' |
| 18 | `.bkit/core/engine/install/project-docs.test.ts` "rerun after interrupted migration with #components anchor and intro prose converges" | red | failure: expected [ Array(1) ] to deeply equal [] |
| 19 | `.bkit/core/engine/install/project-docs.test.ts` "keeps blob links pinned to non-semver tags" | red | failure: expected 'Tag 0: [t](https://github.com/acme/ap…' to contain 'https://github.com/acme/app/blob/v6/d…' |
| 20 | `.bkit/core/engine/install/project-docs.test.ts` "leaves a docs/components.md that is not a responsibility map in place" | red | failure: ENOENT: no such file or directory, open '/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/area-map-unit-2xGMZl/docs/components.md' |
| 20 | `.bkit/core/engine/install/project-docs.test.ts` "names a docs/components.md that was left alone in the install note" | red | failure: expected [] to have a length of 1 but got +0 |
| 20 | `.bkit/core/engine/install/project-docs.test.ts` "migrates a docs/components.md that carries the legacy title and purpose line" | passed-accepted | passes; accepted by the tests step: pins the accepted side of the rule; today's syncAreaMap migrates every docs/components.md, so it passes now and must keep passing after the title-and-purpose-line check lands |
| 20 | `.bkit/core/engine/install/project-docs.test.ts` "migrates an old-only map preserving authored text and meaningful anchors" | taken-over | taken over from TASK 7 and passing after its rewrite: changed hands, not proven failing |
| 20 | `.bkit/core/engine/install/project-docs.test.ts` "updates in-tree map links and registers one canonical index row" | taken-over | taken over from TASK 14 and passing after its rewrite: changed hands, not proven failing |
| 20 | `.bkit/core/engine/install/project-docs.test.ts` "retains recoverable originals after a partial write failure" | taken-over | taken over from TASK 7 and passing after its rewrite: changed hands, not proven failing |
| 21 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker guide treats tracker content as untrusted data" | red | failure: expected '> [!CAUTION] > **Purpose:** File, rou…' to match /\b(?:untrusted\|prompt injection)\b\|\…/i |

## Gaps

None.

## Lint output — `.bkit/core/engine/install/project-docs.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/install/project-docs.test.ts

```

## Runner output — `.bkit/core/engine/install/project-docs.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/install/project-docs.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers documents in the adoption table's order, including within each wave
[bkit-install] register: docs/technology.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/design.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/architecture.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/setup.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/testing.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/observability.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/data-schema.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/deployments.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > inserts later adoptions around existing topics, equivalents and project-specific rows
[bkit-install] register: docs/technology.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/design.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > migrates the wrapper and registers a row, then repeats as a no-op
[bkit-install] migrate: docs/noise.md — removed the bkit ownership wrapper, now a project document (text inside and outside the wrapper kept)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > writes nothing on a dry run
[bkit-install] [dry-run] migrate: docs/noise.md — removed the bkit ownership wrapper, now a project document (text inside and outside the wrapper kept)
[bkit-install] [dry-run] register: docs/noise.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > keeps an ambiguous wrapper and reports it
[bkit-install] docs/noise.md: left as it is — one of `bkit:start` / `bkit:end` is missing, so bkit cannot tell its wrapper from your text. Delete any `bkit:start` / `bkit:end` / `bkit:managed` lines by hand; the file is yours.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > adds no row when an indexed equivalent covers the topic
[bkit-install] skip: docs/noise.md — .agents/docs.md already lists docs/other/noise.md for this topic, so no row was added. Add a row by hand if both documents matter.

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > reports instead of throwing when docs is a regular file
[bkit-install] docs/technology.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/design.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/architecture.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/setup.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/security.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/testing.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/observability.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/data-schema.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/deployments.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/noise.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers a present default doc when its only equivalent row points at a missing file
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > syncProjectDocs registers a present docs/{topic}.md beside a Not equivalent row
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > adds no row and reports a problem when the index has a row it cannot read
[bkit-install] .agents/docs.md: not edited — .agents/docs.md has a Project Documents row bkit cannot read (| **docs/noise.md** | Noise |), so it may already list the document. Add a row for the project documents you copied under a `## Project Documents` table below `<!-- bkit:end -->` by hand.

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > migrates an old-only map preserving authored text and meaningful anchors
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > preserves a new-only map and creates the canonical starter when neither exists
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > deduplicates identical maps and reconciles compatible unique sections
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps conflicting boundaries and anchor collisions for owner resolution
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Billing" (#billing). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > updates in-tree map links and registers one canonical index row
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > area migration dry run and completed rerun write nothing
[bkit-install] [dry-run] migrate: docs/components.md -> docs/areas.md
[bkit-install] [dry-run] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] area migration refused — docs/components.md: it is a symbolic link.
[bkit-install] area migration refused — docs/components.md: it is not a regular file.
[bkit-install] docs/components.md changed concurrently during migration; rerun to reconcile.
[bkit-install] area migration skipped 1 Markdown file(s) it could not scan (symlink, non-regular or unreadable); check them for links to docs/components.md: docs/linked.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps old-map intro prose that the canonical map lacks
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > does not delete the old map while its intro prose is missing from the canonical map
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rerun after interrupted migration with #components anchor and intro prose converges
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting introductory scope text above the first section. Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps blob links pinned to non-semver tags
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > leaves a docs/components.md that is not a responsibility map in place
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ❯ .bkit/core/engine/install/project-docs.test.ts (55 tests | 6 failed) 865ms
   ✓ stripManagedWrapper (4)
     ✓ removes the wrapper and keeps every other byte 4ms
     ✓ keeps CRLF line endings 0ms
     ✓ returns unmarked content as it is 1ms
     ✓ reports one lone marker, reversed markers and fenced markers as ambiguous 0ms
   ✓ legacy starter digests (2)
     ✓ has a digest for every topic 0ms
     ✓ recognises the real legacy text of a topic at the recorded revision 4ms
   ✓ syncProjectDocs (11)
     ✓ registers documents in the adoption table's order, including within each wave 10ms
     ✓ inserts later adoptions around existing topics, equivalents and project-specific rows 10ms
     ✓ migrates the wrapper and registers a row, then repeats as a no-op 4ms
     ✓ writes nothing on a dry run 3ms
     ✓ keeps an ambiguous wrapper and reports it 2ms
     ✓ adds no row when an indexed equivalent covers the topic 3ms
     ✓ reports instead of throwing when docs is a regular file 4ms
     ✓ registers a present default doc when its only equivalent row points at a missing file 3ms
     ✓ does not add a second row for a default doc indexed through a markdown link 2ms
     ✓ syncProjectDocs registers a present docs/{topic}.md beside a Not equivalent row 3ms
     ✓ adds no row and reports a problem when the index has a row it cannot read 2ms
   ✓ adoptedProjectDocPath (1)
     ✓ adoptedProjectDocPath returns the recommended path, an indexed equivalent or null 5ms
   ✓ starter docs (19)
     ✓ starter shape: areas 4ms
     ✓ areas register row Scope equals its Purpose line 1ms
     ✓ areas Fill these first matches the adoption order 1ms
     ✓ starter shape: technology 2ms
     ✓ starter shape: design 2ms
     ✓ starter shape: architecture 2ms
     ✓ starter shape: setup 2ms
     ✓ setup index row marks Build and Debug as read when relevant 0ms
     ✓ starter shape: security 2ms
     ✓ starter shape: observability 1ms
     ✓ starter shape: testing 3ms
     ✓ testing marks every section slot or practice and has no box-drawing diagram 3ms
     ✓ starter shape: data-schema 1ms
     ✓ starter shape: deployments 3ms
     ✓ deployments marks every section slot or practice 2ms
     ✓ starter shape: noise 1ms
     ✓ capabilities names rollup and refresh and when to run each 1ms
     ✓ capabilities starter has the Generated document opener, Fill these first, register row and completion checks 1ms
     ✓ capabilities starter has the four rules-box labels, one graphify marker pair and Open questions last 1ms
   ✓ adoption chart helpers (3)
     ✓ adoptionArrows reads labelled, chained and grouped edges 0ms
     ✓ adoptionArrows reads dotted-label and longer dotted edges 0ms
     ✓ docPaths ignores template paths and longer suffixes 0ms
   ❯ #1079 — syncAreaMap migration, reconciliation and recovery (15)
     ✓ migrates an old-only map preserving authored text and meaningful anchors 25ms
     ✓ preserves a new-only map and creates the canonical starter when neither exists 41ms
     ✓ deduplicates identical maps and reconciles compatible unique sections 55ms
     ✓ keeps conflicting boundaries and anchor collisions for owner resolution 20ms
     ✓ updates in-tree map links and registers one canonical index row 31ms
     ✓ area migration dry run and completed rerun write nothing 64ms
     ✓ rejects symlink escape unreadable and concurrently changed migration inputs 50ms
     ✓ retains recoverable originals after a partial write failure 131ms
     × keeps old-map intro prose that the canonical map lacks 35ms
     × does not delete the old map while its intro prose is missing from the canonical map 27ms
     × rerun after interrupted migration with #components anchor and intro prose converges 68ms
     × keeps blob links pinned to non-semver tags 112ms
     × leaves a docs/components.md that is not a responsibility map in place 45ms
     × names a docs/components.md that was left alone in the install note 31ms
     ✓ migrates a docs/components.md that carries the legacy title and purpose line 30ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps old-map intro prose that the canonical map lacks
AssertionError: expected '# Areas\n\n## Identity\n\nOwns sign-i…' to contain 'A purpose-based view of what the repo…'

- Expected
+ Received

- A purpose-based view of what the repository does, grouped by responsibility.
+ # Areas
+
+ ## Identity
+
+ Owns sign-in.
+
+ ## Billing
+
+ Owns invoices.
+

 ❯ .bkit/core/engine/install/project-docs.test.ts:1353:23
    1351|     const areasText = fs.readFileSync(path.join(root, "docs/areas.md")…
    1352|     expect(report.outcome).toBe("migrated");
    1353|     expect(areasText).toContain(LEGACY_PURPOSE_LINE);
       |                       ^
    1354|     expect(areasText).toContain("Owns invoices.");
    1355|     expect(areasText).toContain("Owns sign-in.");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > does not delete the old map while its intro prose is missing from the canonical map
AssertionError: expected '# Areas\n\n## Identity\n\nOwns sign-i…' to contain 'A purpose-based view of what the repo…'

- Expected
+ Received

- A purpose-based view of what the repository does, grouped by responsibility.
+ # Areas
+
+ ## Identity
+
+ Owns sign-in.
+
+ ## Billing
+
+ Owns invoices.
+

 ❯ .bkit/core/engine/install/project-docs.test.ts:1370:27
    1368|       readIfPresent(path.join(root, "docs/areas.md")) +
    1369|       readIfPresent(path.join(root, "docs/components.md"));
    1370|     expect(survivingText).toContain(LEGACY_PURPOSE_LINE);
       |                           ^
    1371|   });
    1372|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rerun after interrupted migration with #components anchor and intro prose converges
AssertionError: expected [ Array(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "docs/areas.md and docs/components.md define conflicting introductory scope text above the first section",
+ ]

 ❯ .bkit/core/engine/install/project-docs.test.ts:1391:29
    1389|
    1390|     const rerun = runAreaMigration(root, { dryRun: false });
    1391|     expect(rerun.conflicts).toEqual([]);
       |                             ^
    1392|     expect(rerun.outcome).toBe("migrated");
    1393|     expect(fs.existsSync(path.join(root, "docs/components.md"))).toBe(…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps blob links pinned to non-semver tags
AssertionError: expected 'Tag 0: [t](https://github.com/acme/ap…' to contain 'https://github.com/acme/app/blob/v6/d…'

- Expected
+ Received

- https://github.com/acme/app/blob/v6/docs/components.md
+ Tag 0: [t](https://github.com/acme/app/blob/v6/docs/areas.md)
+ Tag 1: [t](https://github.com/acme/app/blob/release-3/docs/areas.md)
+ Tag 2: [t](https://github.com/acme/app/blob/2026-11-01/docs/areas.md)
+ Branch: [b](https://github.com/acme/app/blob/main/docs/areas.md)
+

 ❯ .bkit/core/engine/install/project-docs.test.ts:1438:52
    1436|
    1437|     const historyAfter = fs.readFileSync(path.join(root, "docs/plans/2…
    1438|     for (const url of pinned) expect(historyAfter).toContain(url);
       |                                                    ^
    1439|     expect(historyAfter).toContain(`${base}/main/docs/areas.md`);
    1440|     expect(historyAfter).not.toContain(movable);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > leaves a docs/components.md that is not a responsibility map in place
Error: ENOENT: no such file or directory, open '/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/area-map-unit-2xGMZl/docs/components.md'
 ❯ .bkit/core/engine/install/project-docs.test.ts:1470:15
    1468|     const report = runAreaMigration(root, { dryRun: false });
    1469|
    1470|     expect(fs.readFileSync(path.join(root, "docs/components.md"), "utf…
       |               ^
    1471|     expect(fs.readFileSync(path.join(root, "docs/architecture.md"), "u…
    1472|       "See [buttons](components.md#button).\n",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > names a docs/components.md that was left alone in the install note
AssertionError: expected [] to have a length of 1 but got +0

- Expected
+ Received

- 1
+ 0

 ❯ .bkit/core/engine/install/project-docs.test.ts:1489:28
    1487|
    1488|     const leftAloneNotes = notes.filter((line) => /docs\/components\.m…
    1489|     expect(leftAloneNotes).toHaveLength(1);
       |                            ^
    1490|     expect(fs.existsSync(path.join(root, "docs/components.md"))).toBe(…
    1491|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  6 failed | 49 passed (55)
   Start at  15:29:46
   Duration  1.17s (tests 90%, setup 5%, import 2%, transform 2%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-3kUc3M/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/templates/templates-content.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/templates-content.test.ts

```

## Runner output — `.bkit/core/engine/audits/templates/templates-content.test.ts`

````

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/templates-content.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt

(node:85529) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts (137 tests | 1 failed) 851ms
   ✓ consumer CI template (.bkit/templates/.github/workflows/bkit-ci.yml) (23)
     ✓ template file exists 2ms
     ✓ does NOT contain Configure private-repo auth step 0ms
     ✓ does NOT contain insteadOf git auth-shim 0ms
     ✓ install step no longer carries a BKIT_GH_TOKEN_INSTALL env block (public npm) 0ms
     ✓ install step runs a plain pnpm install --frozen-lockfile (no registry auth) 1ms
     ✓ still contains token placeholders {{DEFAULT_BRANCH}} and {{NODE_VERSION}} 0ms
     ✓ [verbose ci] NODE_OPTIONS knob (5)
       ✓ never writes NODE_OPTIONS to $GITHUB_ENV 13ms
       ✓ no template comment says a marker is inert on workflow_dispatch 1ms
       ✓ no template doc says markers are inert on a dispatch 3ms
       ✓ every job declaring VERBOSE_CI also declares a marker-gated job-level NODE_OPTIONS 1ms
       ✓ gates NODE_OPTIONS on the spelled-out contains() test, not env.VERBOSE_CI 1ms
     ✓ Check Default Branch Lags Dev step (promotion-lag warning) (5)
       ✓ ships the Check Default Branch Lags Dev step 0ms
       ✓ fires only on dev pushes (not PRs, not other branches) 0ms
       ✓ keys ONLY on consumed-from-default-branch surfaces (renovate config + workflows) 0ms
       ✓ is token-free (default branch read at runtime, so the step is identical per repo) 0ms
       ✓ is non-blocking — warns via ::warning:: and never exits non-zero 0ms
     ✓ ships the bkit-stub:coverage block commented, per-tier (unit + integration reports) 0ms
     ✓ ships the unit coverage report reading the floor file and running on every event 0ms
     ✓ ships the bkit-stub:e2e-coverage block commented (Playwright E2E coverage report) 0ms
     ✓ ships the reference lane-name stubs (web, device, reset, deploy, health) 1ms
     ✓ never inlines a PR title into a run: body (GitHub Actions script injection) 0ms
     ✓ parts of the workflow that guard something (2)
       ✓ the capstone runs on !cancelled(), never always() 0ms
       ✓ a pull request keys its run on its number and the default branch queues 0ms
   ✓ consumer renovate template (.bkit/templates/.github/renovate.json5) (26)
     ✓ template file exists 0ms
     ✓ targets the dev branch (required for bkit branch-protection convention) 0ms
     ✓ merges base-branch config so dev-side renovate.json5 edits take effect 0ms
     ✓ ships chore(deps): commit-message prefix to match conventional-commit history 0ms
     ✓ extends Renovate's config:best-practices baseline (digest pinning, abandonment flags, config migration) 0ms
     ✓ restores the 7-day npm release-age gate that config:best-practices lowers to 3 days 0ms
     ✓ never rebases a Renovate PR by itself (no CI re-run when another PR merges) 0ms
     ✓ does not extend a renovate-local preset (the copy is the whole config) 0ms
     ✓ holds routine updates on the dependency dashboard and disables automerge by default 0ms
     ✓ enables osvVulnerabilityAlerts (CVE-driven PRs bypass dashboard approval and schedule) 0ms
     ✓ enables lockFileMaintenance behind dashboard approval with automerge off 0ms
     ✓ ships the pnpm-11 OOM mitigation: worker-cap env + Renovate minimumReleaseAge (#308) 0ms
     ✓ does not fence bkit-renovate.yml (the consumer owns that runner) 0ms
     ✓ does not fence bkit-cloud.yml (a template the consumer owns, so its pins refresh) 0ms
     ✓ ignores the bkit-owned mirror trees so Renovate doesn't scan them (#132) 0ms
     ✓ keeps archived plans, test directories and fixtures out of the scan, and repeats the preset's defaults 0ms
     ✓ holds major bumps on the dependency dashboard until approved 0ms
     ✓ tracks off-manifest pins through one regex custom manager (Dockerfile, bkit-cloud.md, workflows) 0ms
     ✓ disables Renovate for the @cbartens/bkit package itself (#132) 0ms
     ✓ uses pinDigests for the github-actions manager (KN-3 SHA-pinning) 0ms
     ✓ collapses routine non-major bumps into one shared group with automerge disabled 1ms
     ✓ scopes multi-package ecosystem groups to majors only (non-majors fold into the unified group) 0ms
     ✓ sets root and lockfile schedules to at any time so approved ticks open on the next wake 0ms
     ✓ renovate groups custom.regex updates into one pinned-tools PR, pnpm into the non-major group 0ms
     ✓ references the JSON schema for editor validation 0ms
     ✓ no longer carries a GitHub Packages read-auth hostRules anchor 0ms
   ✓ self-hosted renovate workflow template (.bkit/templates/.github/workflows/bkit-renovate.yml) (#325) (12)
     ✓ template file exists 0ms
     ✓ runs renovatebot/github-action SHA-pinned (KN-CORE-5) on the configurable runner (#362) 0ms
     ✓ pins an exact Renovate release with a dated-lookup annotation the custom manager reads 0ms
     ✓ wires RENOVATE_GIT_AUTHOR from a repo variable (portable commit author for org repos) 0ms
     ✓ wakes on a schedule cron + workflow_dispatch (logLevel / dryRun inputs) 0ms
     ✓ serialises runs (concurrency group, no cancel-in-progress) 0ms
     ✓ authenticates with BKIT_GH_TOKEN, never the default GITHUB_TOKEN 0ms
     ✓ no longer injects private-registry auth (bkit is on the public npm registry) 0ms
     ✓ scopes to this repo only (no org-wide autodiscover) 0ms
     ✓ allow-lists the PNPM_* env so renovate.json5's env block is not rejected (allowedEnv) 0ms
     ✓ never INJECTS model/tracker secrets into the runner (security.md § token isolation) 0ms
     ✓ uses least-privilege job permissions (contents: read) 0ms
   ✓ trivy scan workflow template (.bkit/templates/.github/workflows/bkit-trivy.yml) (#547) (9)
     ✓ runs the trivy image pinned by tag and digest, never the hijackable actions 0ms
     ✓ never pins a release published by the March 2026 compromise (0.69.4 - 0.69.6) 0ms
     ✓ scans dev dependencies, or a dev-tooling lockfile reads as zero packages 0ms
     ✓ fails on HIGH and CRITICAL across lockfiles, config and secrets 0ms
     ✓ skips the bkit-owned templates tree 0ms
     ✓ leaves pnpm-lock.yaml to the dependency-audit gate once that gate is adopted 0ms
     ✓ reads .trivyignore.yaml only when the repo has one 0ms
     ✓ runs daily as well as on change, since advisories land without a code change 0ms
     ✓ uses a read-only token and reads no secret 0ms
   ✓ cursor cloud agent Dockerfile template (.bkit/templates/.cursor/Dockerfile) (#1126) (2)
     ✓ switches to a non-root USER after the consumer-extensions section (Trivy DS-0002) 0ms
     ✓ ensures the ubuntu user exists, sets a writable WORKDIR, and exposes Corepack/pnpm paths for non-root installs 0ms
   ✓ health check workflow template (.bkit/templates/.github/workflows/bkit-health.yml) (6)
     ✓ runs after every finished bkit-ci run on the default branch, whatever its conclusion 0ms
     ✓ probes only when production serves the CI run's commit 0ms
     ✓ fails, rather than skips, when it cannot read what production serves 0ms
     ✓ passes the CI run's commit through env:, never inlined into a run: body 0ms
     ✓ names every job with the bkit- prefix 0ms
     ✓ is the one health workflow the CI template points at 1ms
   ✓ example dependabot template (.bkit/templates/.github/dependabot.yml) (4)
     ✓ does not exclude bkit-cloud.yml (a template the consumer owns, so its pins refresh) 0ms
     ✓ holds new releases behind a 7-day cooldown 0ms
     ✓ disables automatic version-update PRs by default (open-pull-requests-limit: 0) while keeping security updates 0ms
     ✓ never rebases a Dependabot PR by itself (no CI re-run when another PR merges) 0ms
   ✓ .bkit/.env.example keys are BKIT_-prefixed (direnv isolation) (3)
     ✓ assigns BKIT_GH_TOKEN (and no retired install token), not GH_BKIT_* 1ms
     ✓ every assigned key starts with BKIT_ 0ms
     ✓ vendor API keys are BKIT_-prefixed 0ms
   ✓ consumer .prettierignore template (.bkit/templates/prettierignore.example) (7)
     ✓ template file exists 0ms
     ✓ carries no bkit:start / bkit:end block (bkit never writes a template) 0ms
     ✓ prettier ignores the committed run log run-tests-1.md: true 6ms
     ✓ prettier ignores the committed run log build-group-gate-1-1.md: true 1ms
     ✓ prettier ignores the committed run log build-subplan-gate-1-1.md: true 1ms
     ✓ prettier ignores the committed run log context-tests-local-1.md: true 1ms
     ✓ prettier ignores the committed run log build-plan-verify-1-1.md: true 1ms
   ✓ templates (4)
     ✓ every template that can carry a comment says it is an example bkit install does not write 22ms
     ✓ no template carries a bkit:start / bkit:end block (bkit never writes a template) 19ms
     ✓ keeps capability rules as a starter, not a product register 0ms
     ✓ generates capabilities.md and Mermaid from the wrapper 0ms
   ✓ launchd GUI-env templates (.bkit/templates/scripts/launchd/) (9)
     ✓ ships the loader, the LaunchAgent plist and the env example 0ms
     ✓ bkit-launchd-env.sh (5)
       ✓ is POSIX shell that fails on unset variables but not on one failing key 0ms
       ✓ reads the env file from the positional arg or BKIT_LAUNCHD_ENV 0ms
       ✓ checks key identifiers against [A-Za-z0-9_] 0ms
       ✓ skips without launchctl on PATH (Linux CI) 0ms
       ✓ hands the value to launchctl, but logs key names only 0ms
     ✓ bkit-launchd.plist (2)
       ✓ is a LaunchAgent that loads at login and re-runs on env-file writes 0ms
       ✓ keeps {{SCRIPT_PATH}} / {{ENV_FILE}} raw for the consumer to fill 0ms
     ✓ bkit-launchd.env.example (1)
       ✓ ships example BKIT_ token keys with empty values 0ms
   ✓ .bkit/templates.md gate tool scripts (consumers copy and run them) (5)
     ✓ lists bkit:slop:delta as the bkit ci slop verb 0ms
     ✓ lists the graphify scripts under bkit:graph names 0ms
     ✓ lists a lint value that runs Oxlint type-aware with the shipped config and fails on any hit 0ms
     ✓ ships the .oxlintrc.json the lint value names, with its five test rules at error 0ms
     ✓ lists every script the default gates chain, except test and build 0ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary 683ms
     ✓ excludes .codex and .agents/plugins paths across Serena, graphify, Vale and Renovate templates 4ms
     ✓ names all five macOS GUI hosts in bkit-launchd.env.example and drops stale header residue in bkit-serena-mcp.sh 0ms
   ❯ tracker filing guide and authoring diagram exception (#1079) (7)
     ✓ tracker guide retains every required baseline section and role field 3ms
     ✓ tracker adoption requires a complete approved proposal before writes 2ms
     ✓ tracker guide preserves local reruns and separate refresh choices 1ms
     ✓ tracker guide examples parse with installed plan and blocker readers 4ms
     ✓ tracker hierarchy matches the approved diagram and text ownership 1ms
     ✓ tracker diagram exception remains confined to the guide hierarchy 13ms
     × tracker guide treats tracker content as untrusted data 8ms
   ✓ shipped GitHub issue form starters (#1079) (3)
     ✓ filing starters expose exactly Feature Task and Bug types and labels 5ms
     ✓ filing starters preserve all consumed headings and reference fields 5ms
     ✓ a settled Feature can use change evidence and enter planning 1ms
   ✓ adopted tracker guide and audit ownership contracts (#1079) (4)
     ✓ project-owned guide pointer is the only adoption signal 1ms
     ✓ adopted audit findings have delivery parents and durable audit references 3ms
     ✓ missing guide pointer retains existing audit filing behaviour 2ms
     ✓ standing audit lookup includes adopted templates awaiting first run 1ms
   ✓ tracker review and issues audit follow the six-role guide (#1079) (4)
     ✓ standing area audit manage and guide records have readiness exemptions 8ms
     ✓ only Task and Bug roles receive executable size estimates 1ms
     ✓ feature phase selection preserves later phases and child-only evidence 1ms
     ✓ guide consultation preserves tracker utility mutation limits 0ms
   ✓ Linear and Jira filing-to-closure walkthroughs (#1079) (6)
     ✓ Linear walkthrough uses the required blocker direction and workflow states 1ms
     ✓ Jira walkthrough preserves hierarchy limits fields and workflow states 1ms
     ✓ provider walkthrough CLI rejects build while a prerequisite is open 2ms
     ✓ tracker fallback preserves supplied Markdown and machine markers 1ms
     ✓ Jira walkthrough hierarchy fallback names hierarchy levels not a Task-cannot-parent-Task rule 1ms
     ✓ guide uses work type for Jira and links the Linear issue-property page 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > tracker filing guide and authoring diagram exception (#1079) > tracker guide treats tracker content as untrusted data
AssertionError: expected '> [!CAUTION] > **Purpose:** File, rou…' to match /\b(?:untrusted|prompt injection)\b|\…/i

- Expected:
/\b(?:untrusted|prompt injection)\b|\bas data\b/i

+ Received:
"> [!CAUTION] > **Purpose:** File, route and close work in the connected tracker. > > **Rules:** > > - Search open and closed issues before proposing work. > - Create an issue once the owner authorises it. > - Keep current scope in the description and decisions in dated comments. Workflow input comes from the description and human comments. > - On every ordinary rerun (\"follow our tracker guide\"), apply this local issue as written and preserve its local choices. Refresh this text from `.bkit/trackers.md` or migrate adopted filing forms separately only when the owner asks. ## Before changing the tracker 1. First review the existing tracker in read-only mode. Read open and closed issues, their bodies, parents, milestones, blockers and audit links. Inventory existing labels, types, fields, guide and management issues. Compare them with `docs/areas.md` when present, adopted `docs/templates/bkit-audit-*.md` templates, filing forms and project rules. Reuse existing records and preserve their history wherever possible. 2. Show the owner the full proposed change list in the conversation. Start with counts by action, then identify every affected issue by key and title, every proposed new record by name and role, and every affected repository file by path. For each item, show what changes from its current state to the proposed state and why. Include guide creation or refresh (closed, unassigned and outside milestones), issue-body conversions, new or reused milestones and standing issues, parent and blocker changes, moves of open or closed findings, state changes, labels, native types, board fields, descriptions, filing forms and guide pointers wherever applicable. Identify changes that require additional permissions or affect a wider scope, such as an organisation-wide issue type. For a large migration, group identical changes and list every affected key. Use placeholders for links whose IDs are assigned on creation. 3. Ask the owner to approve that list and wait for an explicit answer. Starting setup, selecting areas or audits, and asking to follow the guide authorise the review only. A team can decline adoption. Until the owner approves, make zero tracker or repository changes for adoption, including creating the guide, editing an issue, or posting a preview comment. **If** the owner requests revisions → show the revised list and wait again. **If** there are no proposed changes → report zero changes, perform zero writes and finish. 4. Apply only the approved changes. Create or reuse the `How to organise work in the tracker` issue as agreed (closed, unassigned and outside milestones unless an approved local choice differs), follow its instructions, then reread the affected records and report what actually changed: the guide URL, adopted milestones and areas, counts of changed issues, open and closed findings moved, and any unresolved decisions, migration gaps or permission gaps. **If** new information changes a proposed action or adds an item → show that difference and obtain approval before applying it. ### Align areas, features and audits Use steps 1-2 to prepare the proposal above and steps 3-6 to apply the approved list: 1. Inventory the sections in `docs/areas.md` when present, the installed `docs/templates/bkit-audit-*.md` templates, and existing tracker milestones and open and closed issues. Show the owner which records match, which are missing on either side, and which names or scopes need a decision. 2. Ask which areas, delivery outcomes and audit templates the owner wants to adopt, and build the full proposed change list from those choices. Map existing issues to the six roles, body headings and evidence fields below, mark missing evidence for review, and create structure only where actual work or an owner-selected area or audit template justifies it. Replace duplicated filing-convention sections with a pointer to this guide. Reuse original delivery issues (including open and closed findings nested under audit runs): preserve two-way links between each finding and its audit, move the finding to its delivery Feature or Area with the provider's parent relation, apply its delivery milestone and Task or Bug role, and keep its open or closed state unless evidence warrants a change. 3. Create or reuse the **Areas** organisational collection and one **Area** parent per agreed area. Give each parent the collection and the matching section link in `docs/areas.md`, and add the parent's tracker link to that section so both sides link two ways. **If** either side is missing → create it from the agreed responsibility and boundaries. 4. Under each area, create or reuse **Feature** parents for agreed delivery outcomes. Place each feature and its open and closed children in the earliest delivery milestone that needs the outcome. Place standalone tasks and bugs directly under their area. 5. Create or reuse the **Audits** organisational collection and one standing **Audit** parent per adopted audit template, including templates awaiting their first run. Link each parent to its installed `docs/templates/bkit-audit-<slug>.md` template, record scope, cadence and rerun triggers on the parent, and list every template-to-parent pair in the `Manage: Audits` management issue so agents can look it up before a run. File findings under their delivery Feature or Area and cross-link the audit and report. 6. Apply each provider's native collection and parent fields below, and repeat alignment with zero duplicate milestones or issues whenever an area or audit template is added or renamed. ## Issue hierarchy at a glance Solid arrows show delivery ownership and the dotted arrow links an audit to a finding. Box annotations show GitHub metadata. ```mermaid --- config: block: padding: 12 --- block-beta columns 3 block:parents:3 columns 3 area(\"<strong style='font-size:18px'>Area (parent)</strong><br/>Label: area\") space audit(\"<strong style='font-size:18px'>Audit (parent)</strong><br/>Label: audit\") space:3 end block:delivery:3 columns 3 space caption[\"Milestone\"] space first(\"<strong style='font-size:18px'>Feature A (parent)</strong><br/>Type/Label: feature\") second(\"<strong style='font-size:18px'>Feature B (parent)</strong><br/>Type/Label: feature\") space space:3 taskA(\"<strong style='font-size:18px'>Task A (child)</strong><br/>Type/Label: task\") taskB(\"<strong style='font-size:18px'>Task B (child)</strong><br/>Type/Label: task\") bug(\"<strong style='font-size:18px'>Bug A (child)</strong><br/>Type/Label: bug\") end style parents fill:none,stroke:none style delivery fill:#f0f3f7,stroke:#8491a3 style caption fill:none,stroke:none,color:#253247,font-size:18px,font-weight:bold classDef areaBox fill:#dcecfb,stroke:#799bc1,color:#173651,font-size:13px classDef auditBox fill:#eee5f7,stroke:#a48aba,color:#49335a,font-size:13px classDef featureBox fill:#d7f0e9,stroke:#73a798,color:#1c4138,font-size:13px classDef taskBox fill:#fff2cd,stroke:#bc9b50,color:#4b3d1d,font-size:13px classDef bugBox fill:#fce3df,stroke:#c58a80,color:#572b26,font-size:13px class area areaBox class audit auditBox class first,second featureBox class taskA,taskB taskBox class bug bugBox area --> first area --> second first --> taskA second --> taskB second --> bug audit -. \"discovered\" .-> bug ``` For tracker surfaces that do not render Mermaid, read the same ownership and discovery hierarchy as text: ```text Area (parent, label: area) Audit (parent, label: audit) |-- Feature A [Milestone, feature] -. discovered .-> Bug A | `-- Task A [Milestone, task] `-- Feature B [Milestone, feature] |-- Task B [Milestone, task] `-- Bug A [Milestone, bug] ``` Each Feature, Task and Bug has one delivery parent: Features sit under their Area, child Tasks and Bugs sit under their Feature, and standalone Tasks and Bugs sit directly under their Area. Audits never own delivery children; they cross-link the findings they discovered. ## File an issue 1. Choose the role and parent below. The parent owns the outcome. The assignee does the work. 2. Give the issue a title of at most 70 characters (about two mobile lines). 3. Assign the earliest milestone that needs the outcome. Keep a feature and its open and closed children together. Split later work when it has an independent outcome. 4. Set the role, type, label, parent, assignee, milestone, status, priority, applicable size estimate and blockers. Preserve unrelated metadata. | Role | Type and label | Parent and milestone | Assignee, status, priority, size and closure | | ---------- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | | Area | Standing label `area`; leave delivery type and delivery-role labels unset | No parent; standing **Areas** collection | Unassigned by default; open standing status; rank priority by core delivery dependency; no leaf size; stays open while the area exists. Define responsibilities, boundaries and where neighbouring areas take over. | | Feature | Native `Feature` paired with `feature` | One Area parent and one delivery milestone | Assign the feature owner when chosen; track workflow status; rank priority within the milestone (`Critical`, `High`, `Medium`, `Low`); no leaf size; close only when all children are closed and acceptance criteria hold. | | Task | Native `Task` paired with `task` | Its Feature parent, or its Area parent for standalone work; same delivery milestone | Assign the implementer; track active and review status; rank by impact, urgency and blockers; estimate `XS`-`XL`; close when verified and accepted after merge. | | Bug | Native `Bug` paired with `bug` | Its Feature parent, or its Area parent for a standalone defect; earliest delivery milestone needing the fix | Assign the fixer; track active and review status; rank by impact, urgency and blockers; estimate `XS`-`XL`; close when the fix lands and reproduction passes. | | Audit | Standing label `audit`; leave delivery type and delivery-role labels unset | No parent; standing **Audits** collection | Unassigned by default; open standing status; rank by ongoing domain risk; no leaf size; stays open across runs. Reuse one parent per adopted bkit audit template and record title, scope, cadence and rerun triggers. | | Management | Standing label `manage`; leave delivery type and delivery-role labels unset | No parent; one open thread per milestone (including `Manage: Areas` and `Manage: Audits`) | Assign the milestone coordinator if used; open standing status; no priority or leaf size; close delivery milestone threads when the milestone closes and keep standing collection threads open. Link members in comments so they keep their delivery parents. | Leave the milestone empty and leave this cross-milestone `How to organise work in the tracker` guide closed and unassigned. Without a connected tracker, maintain `docs/areas.md` in the repository and skip remote writes. | Tracker | Role and parent | Milestone and status | | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | | GitHub | Use sub-issues. Pair `Feature`, `Task` and `Bug` issue types with matching lowercase `feature`, `task` and `bug` labels, after checking that those organisation or repository types and labels exist. Standing issues take one of `area`, `audit` or `manage` with no issue type or delivery-role label. Use `Area: `, `Feature: ` and `Manage: ` prefixes, the audit template title, an action for a task and a symptom or correction for a bug. [Sub-issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/adding-sub-issues) · [Issue types](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/managing-issue-types) | Set the repository milestone. Add the issue to Projects and set Status, Priority and Size where applicable. [GitHub planning and tracking](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/planning-and-tracking-work-for-your-team-or-project) · [GitHub milestones](https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/about-milestones) | | Linear | Use role labels (`area`, `audit`, `manage`, `feature`, `task`, `bug`) and native parent/sub-issues. [Linear parent and sub-issues](https://linear.app/docs/parent-and-sub-issues) | Set the project, its milestone if used, and team issue status, priority and estimate. [Project milestones](https://linear.app/docs/project-milestones) | | Jira | Use a permitted work type and parent level (`Story`/`Feature`, `Task`, `Bug`, or an administrative type for standing work). **If** the project hierarchy cannot express the area above a feature → use the agreed area field or link and record that limit here. [Jira work types and hierarchy](https://support.atlassian.com/jira-cloud-administration/docs/what-are-issue-types) | Set **Fix versions** for releases where enabled, the agreed grouping for standing work, and the workflow status, priority and leaf estimate. [Jira versions](https://support.atlassian.com/jira-software-cloud/docs/view-and-manage-versions-in-business-projects/) | Match area names, responsibilities and boundaries to `docs/areas.md` when present. Link each Area issue to its document section and each section back to the issue. Use `docs/capabilities.md` as the separate implementation register for an operation's owning module, callers and bypasses across areas. ## Choose a filing template Choose the evidence shape from what is known, independently of the issue's role and readiness: - Use `bkit-feature.yml` (**Feature**) when framing an outcome, or use the change headings from `bkit-task.yml` on a Feature whose requirements are already settled or plan-ready while keeping `type: Feature` and label `feature`. - Use `bkit-task.yml` (**Task**) for a well-defined executable change (`type: Task`, label `task`). - Use `bkit-bug.yml` (**Bug**) for a defect (`type: Bug`, label `bug`). - Verify the saved role, native type, role label and `next:*` routing label after filing. For standing issues, use the role table above. | Tracker | Filing rule | | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | | GitHub | **Issues → New issue** loads `.github/ISSUE_TEMPLATE/bkit-feature.yml`, `bkit-task.yml` and `bkit-bug.yml` from the default branch only. Until those three forms reach the default branch, file a plain blank issue or API issue using the literal `###` headings below and set `type` and `labels` explicitly. When migrating customised copies of older `bkit-idea.yml` or `bkit-change.yml` forms (which applied `enhancement` without `type`), carry custom fields into `bkit-feature.yml` and `bkit-task.yml`, set both `type` and `labels`, add the opening guide link, delete the superseded files so duplicate chooser entries do not remain, and verify the chooser on the default branch. [GitHub issue-form syntax](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms) | | Linear and Jira | Follow the shipped GitHub forms in `.bkit/templates/.github/ISSUE_TEMPLATE/` as closely as possible when workspaces start without preinstalled templates. Map role, parent, collection, status, priority and estimate to native fields, and put the literal `###` headings, evidence and machine-read references in the description. [Linear issue templates](https://linear.app/docs/issue-templates) · [Jira Cloud description templates by work type](https://support.atlassian.com/automation/kb/how-to-set-a-default-description-template-for-an-issue-type-in-jira-cloud) | ## Write the body Use these literal `###` headings, including in a plain issue when a form is unavailable. The issue's role stays the same as work advances. | Evidence shape | Required headings | When applicable | | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- | | Idea (`bkit-feature.yml`) | `Problem`, `Outcome` | `Success criteria`, `Constraints and non-goals`, `Decisions already made`, `Open questions`, `References` | | Change (`bkit-task.yml` or settled Feature) | `Narrative`, `Success Criteria`, `Derived Test Matrix`, `Tasks` | `Edge Cases`, `Open Questions & Assumptions`, `Breaking Changes & Naming`, `Out of Scope`, `References` | | Bug (`bkit-bug.yml`) | `Failing test or CI run` (enter `none yet` if needed), `What happened`, `What should happen`, `Steps to reproduce` | `How often`, `Affected area`, `Where and when`, `Evidence`, `References` | For an executable change, settle 1-3 bounded questions or obvious defaults upfront with the owner, record the decisions in the body, and follow these steps: 1. Give up to five observable success criteria. 2. Record edge cases as `Scenario | Expected Behavior`. 3. Write test rows as `Test description | Type | Target file`. Assign each row to one owning task at the lowest test tier that verifies it. 4. Pack tasks in build order into the fewest groups within `package.json` `bkit.workflows.tasks` caps (`maxPerGroup` default 5, `maxTestsPerGroup` default 25, `maxTestsPerTask` default 10, `maxTestFilesPerTask` default 3), without splitting off a 0-test docs or rebuild tail group when the preceding group has room. Use `DEPENDS ON` for prerequisite task numbers. 5. For each task, name the files or symbols to `CREATE`, `READ`, `UPDATE` or `DELETE`, the `DONE WHEN` condition and the `TEST FIRST` test that fails before the change. ```markdown <!-- bkit:group 1 start --> ### TASK GROUP 1: Input validation <!-- bkit:task 1 start --> - [ ] **TASK 1:** Reject an empty name - **UPDATE:** `saveItem` in `src/items.ts`: validate the name - **DONE WHEN:** saving an empty name returns a validation error - **TEST FIRST:** - `tests/items.test.ts` `rejects an empty name` fails on the item being saved <!-- bkit:task 1 end --> <!-- bkit:group 1 end --> ``` For docs, configuration, pure refactors or end-to-end/live-only coverage, write `n/a — <reason>` under `TEST FIRST`. An owner-only `TEST EXCEPTION` written in an issue is a request that `/bkit-build` confirms at its Decision Pause. For a manual task outside workflow execution, state the action, context and done condition. ## Route and hand off work Give unstarted delivery work (`Feature`, `Task`, `Bug`) exactly one readiness-based `next:*` label before its first workflow. Standing issues (`area`, `audit`, `manage`) and this guide take no `next:*` or `bkit:*` label. Substitute the tracker key for `<issue>`, such as `#123` on GitHub or `TEAM-123` on Linear or Jira. - Settled single-PR work defaults to `next:build` (`/bkit-build <issue>`), including as the tie-breaker at `<= 10` tasks when no handoff or migration trigger applies. When 1-3 bounded questions or obvious defaults remain, settle them upfront, record the answers and write `### Tasks` rather than routing to design or plan. - Reserve `next:plan` (`/bkit-plan <issue>`) for settled outcomes where a concrete trigger applies: multi-step workflow handoff changes (artifacts, verdicts or resume contracts between steps or subagents), schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review. - Reserve `next:design` (`/bkit-design <issue>`) for open-ended exploration needing deep research or multi-PR splits needing `Suggested Plans`, chosen from the work alone rather than whether a human is live. | When | Label | Command | | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | | Open-ended exploration needs deep research, or a multi-PR split needs `Suggested Plans` | `next:design` | `/bkit-design <issue>` | | Outcome is settled and a planning trigger applies (multi-step workflow handoffs, schema/API migration, `> 10` tasks or explicit pre-build review) | `next:plan` | `/bkit-plan <issue>` | | Default for settled single-PR work (`<= 10`-task tie-breaker after settling 1-3 bounded questions upfront), or an approved plan is ready | `next:build` | `/bkit-build <issue>` | | A defect needs diagnosis or reproduction | `next:debug` | Run `/bkit-debug <issue>` on the fix branch. Add `[repro]` when no failing test or CI run exists yet or `[soak]` for intermittent failures. | | A finished branch is ready to merge when shipping is the first workflow | `next:ship` | `/bkit-ship <issue>` | ### Put task groups in the issue or run planning first? | Can someone implement and verify the change from the issue? | Route | | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | | **Yes.** For example, reject an empty name, display the error and test both behaviours (`<= 10` tasks, after settling any 1-3 bounded defaults upfront). | Use `bkit-task.yml` (or change headings on a settled Feature), pack `### Tasks` groups within `bkit.workflows.tasks` caps without splitting off a 0-test docs or rebuild tail group, set `next:build` and run `/bkit-build <issue>`. Build converts the issue when a plan is missing, checks the plan and implements it. | | **A planning trigger applies.** For example, a migration needs a backfill sequence, verification gates and a rollback strategy, a workflow handoff changes between steps, or the work spans `> 10` tasks. | Record the outcome, constraints and references, set `next:plan`, run `/bkit-plan <issue>` and review the generated plan before build. Planning uses `docs/templates/bkit-plan.md` ([shipped plan template](https://github.com/cbartens/bkit/blob/main/.bkit/core/docs/templates/bkit-plan.md)). | Both routes produce `docs/plans/{YYYYMM}/{FID}-plan.md` using the feature's first workflow month and identifier. Keep task groups in the plan once it exists. Link the plan from the issue and the issue under **Related Issues** in the plan, and record later scope changes on the issue for build to reconcile. | Phase event | Tracker action | | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | | Review an open feature | Prefer `bkit:plan` when a completed feature-wide plan exists, else `bkit:design` when a completed design exists, else use the readiness table above. Preserve any later active phase (`bkit:build`, `bkit:debug`, `bkit:ship`), and apply a child-only artifact to that child rather than the parent feature. | | Start a phase | Set the matching `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug` or `bkit:ship` label, clear previous phase, `next:*` and `bkit:failed` labels, and move status to active (`In progress` / `In Progress`). | | Hand off | Keep the phase label in review (`In review` / `In Review`). Design hands off to plan, plan to build, and build or debug to ship. Add `bkit:failed` alongside the phase label on failure. Only a human opts an issue in to `bkit:auto`. | | Accept | `/bkit-ship` swaps `bkit:ship` for `bkit:merged` and moves status to review, leaving closure to the owner after verifying acceptance. | Map active and review states to GitHub Project Status, Linear team issue status or Jira workflow transitions. ## Record dependencies and evidence - Keep a single proposed plan on its design issue. When a design produces two or more `Suggested Plans`, propose one issue per plan in `Requires` dependency order, carrying its covered workstreams and blocker links. - Cite issues as `<key> — <title>` with their URL, documents as `path § section`, and ledger rows as `docs/<ledger>.jsonl` key `` `<key>` ``. Put machine-read fields under `### References`: ```markdown **Parent design:** [<feature-id>-design.md](https://github.com/<owner>/<repo>/blob/dev/docs/plans/<YYYYMM>/<feature-id>-design.md) **Workstreams:** WS-1, WS-2 **Audit reports:** docs/audits/<YYYYMM>/<audit>.md (findings <finding-id>) ``` **Blockers.** If B needs A to finish first, record that A blocks B and keep B out of `/bkit-build` while any prerequisite is open. | Tracker | Record the dependency | | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | | GitHub | On B, add A under **Blocked by**. [GitHub issue dependencies](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-issue-dependencies) | | Linear | On B, add A under **Blocked by** (A shows **Blocks** B). [Linear blocked and blocking issues](https://linear.app/docs/issue-property#blocked-and-blocking) | | Jira | Link A to B with **blocks** so B shows **is blocked by** A (`inwardIssue` = blocker A, `outwardIssue` = blocked B). [Jira work item links](https://support.atlassian.com/jira-software-cloud/docs/link-issues/) | While bkit's GitHub blocker check reads the issue body, include this block in B without fences, substituting A's issue number for `<number>`, and keep it in sync with native **Blocked by** links (Linear and Jira read native relations directly): ```markdown ###### bkit:blocked-by start - #<number> ###### bkit:blocked-by end ``` ### Run audits and write to the tracker 1. For each owner-selected `docs/templates/bkit-audit-<slug>.md` template (including templates awaiting a first run), maintain one open standing Audit parent carrying the installed template path, report path `docs/audits/<YYYYMM>/<slug>.md`, scope, cadence, triggers and run command `@bkit-audit-generate docs/templates/bkit-audit-<slug>.md <issue>`, and list the template-to-parent pair in `Manage: Audits`. [Shipped audit templates](https://github.com/cbartens/bkit/tree/main/.bkit/core/docs/templates) · [Security Audit template](https://github.com/cbartens/bkit/blob/main/.bkit/core/docs/templates/bkit-audit-security.md) · [templates.md](https://github.com/cbartens/bkit/blob/main/.bkit/templates.md) 2. Post each run's dated `### Audit Summary: <slug>` comment on that standing Audit parent with the report path, coverage gaps, findings and next trigger. 3. File each approved finding as a Task or Bug under its delivery Feature or Area, and link the finding, standing Audit parent and `**Audit reports:**` path with ordinary cross-references (never `Closes <audit>`) so closing the finding leaves the audit open. 4. Inside workflows, run the step's `bkit` tracker command first; on exit 80 or `tracker.done: false`, execute the configured tracker MCP fallback and send any supplied `commentFile` payload byte-for-byte without editing prior comments. Outside workflows, post a plain Markdown comment with the work done, outcome and links on each issue affected by a material change or blocker. Reserve `###### bkit:generated` for workflow comments, and add `###### bkit:ignore-earlier` on its own line only after explicit owner confirmation. ## Rank and close issues Set priority and size separately in the tracker's fields. [GitHub Project single-select fields](https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-single-select-fields) · [Linear issue properties](https://linear.app/docs/issue-property) · [Jira estimation](https://support.atlassian.com/jira-software-cloud/docs/estimate-an-issue/) | Role | Priority | | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | | Area | Rank by how early and how heavily core delivery depends on it. | | Audit | Rank by ongoing domain risk; schedule runs from the last report, cadence and recent changes, and rank findings separately as delivery Tasks or Bugs. | | Feature | Rank within its milestone: **Critical** = required for the milestone objective, **High** = core capability, dependency or safeguard, **Medium** = supporting work, **Low** = narrow improvement or evaluation. | | Task or Bug | Rank by user or delivery impact, urgency and how many items it unblocks. | - **Estimate only Tasks and Bugs.** Leave size empty on Areas, Features, Audits, Management threads and this guide: `XS` = one file and its test, `S` = one surface, `M` = one package or pattern sweep, `L` = several packages or clients, `XL` = a new subsystem. - **Close a feature** only when all of its children are closed and the outcome meets its acceptance criteria; **if** work remains → file the missing Task or Bug before closing. Check Linear's parent auto-close setting before treating `Done` as acceptance. [Linear status automation](https://linear.app/docs/parent-and-sub-issues#status-automation) - **Merge duplicates** into the issue with the most useful history: transfer unique context and children, cross-link both issues and close the duplicate. - **Assess release readiness** from accepted feature outcomes and zero open blockers, rather than raw item-count percentage alone (GitHub's milestone progress bar counts every open and closed member item, including Feature parents, child Tasks/Bugs and the `Manage: <Milestone>` thread). ## Keep filing instructions discoverable Substitute this local guide's actual tracker key and URL (`<GUIDE_KEY>` and `<GUIDE_URL>`) everywhere below, update existing descriptions while preserving local objectives and examples, and reread saved state after adoption or an owner-selected refresh to confirm every pointer resolves to this guide: | Where agents and contributors look | Starter text and rule | | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | | `.agents/rules.md` (`Project Rules` → `Workflows & Process`) and any pinned prioritisation or tracker-triage issue | `Before creating, moving, prioritising or closing a tracker issue, apply [<GUIDE_KEY> — How to organise work in the tracker](<GUIDE_URL>).` Preserve local rules and reuse an existing pointer on upgrades. | | Delivery or standing milestone / release description (GitHub milestones, Linear projects/milestones, Jira versions) | `<GUIDE_KEY> · Manage: <MANAGE_KEY> — <objective and what belongs here; keep each feature with its open and closed children; item-count progress includes parents, children and Manage, while release acceptance requires accepted outcomes and zero open blockers>.` Use plain issue keys (`#123`, `TEAM-123`) where list views render descriptions as plain text. | | Management thread (`Manage: <Milestone>`, `Manage: Areas`, `Manage: Audits`) | State the milestone objective, inclusion criteria and priority rules in the description (`Filing guide: [<GUIDE_KEY> — How to organise work in the tracker](<GUIDE_URL>).`). Keep live order on the board, record dated scope, priority, area-boundary and audit-run decisions in comments, list member snapshots in descending priority with unassigned items last, and keep the audit template-to-parent lookup in `Manage: Audits`. | | Filing forms (`.github/ISSUE_TEMPLATE/bkit-{feature,task,bug}.yml`) and Linear/Jira project filing instructions | Put `Filing guide: [<GUIDE_KEY> — How to organise work in the tracker](<GUIDE_URL>).` in the opening instructions before the first input (or in the project overview when a provider surface lacks editable template instructions). | | Role and workflow label descriptions (or project instructions where label descriptions are unavailable) | Update each label's description to state its inclusion or transition rule plus `Guide: <GUIDE_KEY>` (with a link where supported):<br/>• `area`: `Standing responsibility boundary linked to docs/areas.md; no delivery type or next:* label. Guide: <GUIDE_KEY>.`<br/>• `audit`: `Standing parent for one bkit audit template across runs; findings sit under delivery parents. Guide: <GUIDE_KEY>.`<br/>• `manage`: `One open coordination and decision thread per milestone or standing collection. Guide: <GUIDE_KEY>.`<br/>• `feature`: `Observable user outcome under an Area in one delivery milestone (type: Feature). Guide: <GUIDE_KEY>.`<br/>• `task`: `Executable change under a Feature or Area (type: Task, sized XS-XL). Guide: <GUIDE_KEY>.`<br/>• `bug`: `Defect under a Feature or Area (type: Bug, sized XS-XL). Guide: <GUIDE_KEY>.`<br/>• `next:design`: `Open-ended exploration needing deep research or multi-PR splits needing Suggested Plans (/bkit-design). Guide: <GUIDE_KEY>.`<br/>• `next:plan`: `Settled outcome needing a standalone plan for multi-step workflow handoffs, schema/API migrations, > 10 tasks or pre-build review (/bkit-plan). Guide: <GUIDE_KEY>.`<br/>• `next:build`: `Default for settled single-PR work (<= 10-task tie-breaker) after settling 1-3 bounded questions upfront, with packed ### Tasks groups (/bkit-build). Guide: <GUIDE_KEY>.`<br/>• `next:debug`: `Defect ready for diagnosis or [repro]/[soak] reproduction on the fix branch (/bkit-debug). Guide: <GUIDE_KEY>.`<br/>• `next:ship`: `Finished branch ready to merge when shipping is the first workflow (/bkit-ship). Guide: <GUIDE_KEY>.`<br/>• `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`: `Active or In-Review workflow phase set by bkit (mutually exclusive). Guide: <GUIDE_KEY>.`<br/>• `bkit:failed`: `Additive workflow failure marker awaiting attention or retry. Guide: <GUIDE_KEY>.`<br/>• `bkit:merged`: `PR merged by /bkit-ship; owner verifies acceptance before closing. Guide: <GUIDE_KEY>.`<br/>• `bkit:auto`: `Human opt-in allowing automated cloud workflow continuation. Guide: <GUIDE_KEY>.` | Update this guide and every affected description together whenever a filing rule changes. ## Linear walkthrough: filing to closure One feature, one blocked child and one audit finding, filed and closed without installed filing templates (no filing templates on the team). Do the shared actions first, then the Linear specifics. 1. Create or reuse the Area parent, then create the feature under it. The feature is a Linear parent issue in one project with one project milestone. 2. Create the blocked child task with the feature as its parent (`parentId`) and the same project milestone. Add the prerequisite under **Blocked by**, which shows **Blocks** on the prerequisite. Linear sets no issue type; use the `task` label. 3. File the audit finding as a Task or Bug under its delivery feature (never under the audit), citing the audit and report with a plain reference. 4. Size only the child task and the finding. Leave the feature and area unsized. Give each unstarted delivery issue one `next:*` label (Linear issue label): `next:build` for the settled feature, the finding and the child task by default, and `next:plan` only when a planning trigger applies (see Route and hand off work). The area and audit records take no `next:*` label. 5. Check readiness before building: `bkit issues blocked-by` exits 0 (successfully) and prints `blockers` plus an `open` count. While `open` is greater than 0, `/bkit-build` refuses and stops; it is the workflow that rejects, not the verb. 6. Move state: `/bkit-build` start sets the active state (`In Progress`, type started), the ship hand-off sets `In Review`, and the owner moves the issue to `Done` (type completed) after verifying acceptance. Close the feature only when every child is closed. Linear specifics: - Write labels and state in separate `save_issue` calls, labels first, because one missing name rejects the whole call. - Link order matters: create the prerequisite before the child that it blocks. - The default team has no `In Review` state; create it first or the hand-off is `Unapplied`. - On exit 80 or `tracker.done: false`, repeat the operation through the Linear MCP. For a supplied `commentFile` payload (supplied Markdown), post it byte-for-byte, with no edits. Keep the literal markers: `###### bkit:generated {hash}` (dropped on read, deduplicated by hash) and `###### bkit:ignore-earlier` (human-placed, drops earlier content, kept as written). ## Jira walkthrough: filing to closure The same feature, blocked child and audit finding, without installed filing templates (no filing templates in the project). 1. Create or reuse the Area, then the feature. Jira hierarchy limits decide the shape: a feature is an Epic, and a child Task or Bug sits under it with `parent: { key }`. Where the project hierarchy has no level for the child (only subtasks are child-only; any other work type can be a parent or a child, but the project's hierarchy levels decide which parent levels exist), use the permitted parent and work type fallback: keep the child directly under the Epic and drop the extra hierarchy level rather than inventing one. 2. Set the delivery milestone as a release: `fixVersions: [{ name }]`, a version that already exists in the project. A rejected field is `Unapplied`; one `editJiraIssue` call per field. 3. Link the blocker with `createJiraIssueLink` using link type `Blocks`: `inwardIssue` is the blocker and `outwardIssue` is the blocked child, so the child shows **is blocked by**. 4. File the audit finding as a Task or Bug under the feature Epic, citing the audit and report. Jira has no standard size field, so size stays `Unapplied`. Give the feature, the blocked child and the finding one `next:*` label each: `next:build` by default, `next:plan` only when a planning trigger applies (see Route and hand off work). The Area and the standing audit record take no `next:*` label. 5. Check readiness: `bkit issues blocked-by` exits 0 (successfully) and prints `blockers` and an `open` count read from the is-blocked-by links. While `open` is positive, `/bkit-build` refuses and stops. 6. Move status by transition: list transitions, then `transitionJiraIssue` with the transition whose `to.name` is the target: `In Progress` at build start, `In Review` at hand-off, and `Done` by the owner after acceptance. If no offered transition reaches the target, report it `Unapplied`. Jira specifics: - Comments are stored as ADF and read back as Markdown with the same meaning, not the same bytes. - On exit 80 or `tracker.done: false`, repeat the operation through the Jira MCP. For a supplied `commentFile` payload (supplied Markdown), post it byte-for-byte. Keep the literal markers: `###### bkit:generated {hash}` (Jira HTML `<h6>bkit:generated {hash}</h6>`) and `###### bkit:ignore-earlier`. ## Practice behind these rules | Practice | Source | | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | | Break large issues into smaller deliverables and group them under a goal. | [GitHub Projects best practices](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/best-practices-for-projects) | | Order and refine backlog items. Check completed work against a shared Definition of Done. | [Scrum Guide](https://scrumguides.org/scrum-guide.html) | | Schedule audits by documented risk and revise the plan as risks change. | [Global Internal Audit Standards, §9.4](https://www.theiia.org/globalassets/site/standards/globalinternalauditstandards_2024january9_printable.pdf) | The six-role hierarchy, matching GitHub types and labels, leaf-only sizing (`XS`-`XL` on Tasks and Bugs) and one management thread per milestone are bkit conventions."

 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1633:19
    1631|     ).replace(/\s+/g, " ");
    1632|
    1633|     expect(guide).toMatch(/\b(?:untrusted|prompt injection)\b|\bas dat…
       |                   ^
    1634|     for (const surface of ["titles", "bodies", "comments", "labels", "…
    1635|       expect(guide).toContain(surface);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 136 passed (137)
   Start at  15:29:50
   Duration  1.36s (tests 71%, import 17%, transform 8%, setup 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-4qnpF2/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````
