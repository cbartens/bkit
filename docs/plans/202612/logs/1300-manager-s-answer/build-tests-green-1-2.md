Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1300-manager-s-answer-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/ledgers/migrate.test.ts` "migrateStatusAnswerText rewrites old decision-answer by values to worker and owner with why rerun" | red | passed |
| 1 | `.bkit/core/engine/ledgers/migrate.test.ts` "migrateStatusAnswerText leaves other rows, by ship and rewritten rows unchanged and drops an old copy of a rewritten row" | red | passed |
| 1 | `.bkit/core/engine/install/version-file.test.ts` "mergeCanonicalHashes keeps status logs out of canonicalHashes" | red | passed |
| 1 | `.bkit/core/engine/install/modules/core.integration.test.ts` "migrateDecisionAnswerBy (via runBkitDocs) rewrites old status rows once and a dry run records the same writes" | red | passed |
| 1 | `.bkit/core/engine/install/modules/core.integration.test.ts` "migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged" | no row | not passed |
| 2 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an automatic Stop by worker stays automatic in a live session" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/counters.test.ts` "a Try again with why rerun does not count as the owner continuing" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a gate re-run answered by owner with why rerun resolves the failed gate" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a gate re-run answered by manager with why rerun resolves the failed gate" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a gate-only Try again by worker clears the no-code fixer's FAIL when its gate passes directly" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a gate-only Try again by manager clears the no-code fixer's FAIL when its gate passes directly" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=worker records by worker with why ask:false at an ask:false point" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=worker records why headless in a headless run" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=worker refuses an ask:true point in an attended run" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply refuses a retired --by value and names owner, manager and worker" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "route --rerun records Try again by owner with why rerun" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record writes by worker on every row" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a choice line names who decided before how" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager answer in a managed run reaches the build summary" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager Accept is listed as assumed, not confirmed by you, at ship" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "the build, debug and design lines end in summaries listing every choice" | red | passed |
| 4 | `.bkit/core/engine/commands/lib.test.ts` "managedRunFor matches a marker line naming the FID or its issue number" | red | passed |
| 4 | `.bkit/core/engine/commands/lib.test.ts` "managedRunFor finds the marker from a linked worktree" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "route --rerun in a bound managed run records Try again by manager with why rerun" | red | passed |

## Gaps

- Task 1 `not-green` — the named test "migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged" did not run; the report holds "slop plugin migration > replaces the exact shipped copy and records the same unhashed write in dry run", "slop plugin migration > preserves an edited copy and reports the template to merge by hand", "slop plugin migration > leaves an already corrected copy untouched without a manual-update warning", "slop plugin migration > does not adopt a plugin the consumer never copied", "slop plugin migration > preserves a symlinked file and its target", … — Fixable: true — log: TASK 1: `.bkit/core/engine/install/modules/core.integration.test.ts` `migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged` — not-green — Fixable: true

## Unproven

- Task 1 `.bkit/core/engine/install/modules/core.integration.test.ts` "migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged" — no tests step recorded a red for it (`bkit tests red --group=1`); the owner answers it at the end of the build

## Runner output — `.bkit/core/engine/install/modules/core.integration.test.ts`

```
     ✓ replaces unedited v6.2.0 and v6.3.0 bkit-machine-lock.sh copies idempotently with dry-run parity 318ms
   ✓ bkit canonical docs pass (runBkitDocs, #218) (6)
     ✓ force-overwrites the package .bkit/*.md docs into the consumer's .bkit/, rendered 378ms
     ✓ keeps install tokens literal in the docs, resolving only the managed marker 305ms
     ✓ mirrors the docs into the repo's own .bkit/ in dogfood too 4028ms
     ✓ is idempotent: a second core run writes none of the docs again 514ms
   ✓ core package.json scripts — bkit:gate:* names, add-if-missing (3)
     ✓ an existing gate value is never touched; missing gate names are added 333ms
     ✓ a second install writes nothing once every gate name is present 453ms
   ✓ detectGateAdvisories — gate advisories point at .bkit/templates.md (14)
     ✓ runs in check (dry run) as well as install, with the same findings 308ms
   ✓ detectNoopGates — bkit check warns on a gate that checks nothing (17)
     ✓ runs in check (dry run) as well as install, as an advisory 313ms
   ✓ .bkit-version first-run signal extra-logging (2)
     ✓ first install (no .bkit-version) emits post-install setup in advisories 310ms
     ✓ second install (.bkit-version present at current version) suppresses first-run extra logging 553ms
   ✓ .agents/context.md — bkit owns the managed block, the consumer owns the rest (1)
     ✓ install rewrites a stale block and keeps everything below bkit:end byte-identical 441ms
   ✓ .agents/skills.md — bkit owns the managed block, the consumer owns the rest (1)
     ✓ install rewrites a stale block and keeps everything below bkit:end byte-identical 409ms
   ✓ seedBkitDefaults (via seedCorePackageJsonScripts) (25)
     ✓ is idempotent, and runs on every install through the core module 301ms
   ✓ migrateBkitLayout (via seedCorePackageJsonScripts) (9)
     ✓ is idempotent, and runs on every install through the core module 314ms
   ✓ deterministic bookkeeping contracts in a fresh consumer (1)
     ✓ installs and upgrades fresh consumers with deterministic bookkeeping contracts 9182ms
   ✓ #1053 — a core install run re-records rendered outputs and drops .agents/ entries (3)
     ✓ re-records a stale entry for a rendered output whose file is already current 377ms
     ✓ adds a missing entry for a rendered output when the run writes nothing else 346ms
     ✓ a core install run drops a recorded .agents/docs.md entry 348ms
   ✓ shared hook behaviour footprint (fresh install and upgrade) (3)
     ✓ installs and upgrades shared hook behavior without replacing owned drivers 742ms
     ✓ upgrades shipped registrations without dropping consumer hook groups or permissions 700ms

 Test Files  1 passed (1)
      Tests  181 passed (181)
   Start at  09:39:27
   Duration  29.94s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-report-0QCrLk/junit.xml
```
