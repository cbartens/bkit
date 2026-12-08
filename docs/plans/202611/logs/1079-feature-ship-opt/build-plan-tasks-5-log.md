Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 17: old-map intro prose carried into the canonical map (project-docs.ts reconcileBothMaps)
DONE — TASK 18: intro comparison ignores the components anchor line; interrupted rerun converges (project-docs.ts)
DONE — TASK 19: same-repo tag refs (loose and packed) stay pinned (project-docs.ts readRepoTags)
DONE — TASK 20: only legacy bkit maps migrate; others left alone with one note; report.leftAlone; docs/migrations.md row updated; six old-map fixtures in project-docs.test.ts given the purpose line (deduplicates identical maps, keeps conflicting boundaries, dry run and rerun, symlink and concurrent inputs); no assertion changed
DONE — TASK 21: untrusted-data rule added to the guide Rules block (.bkit/core/.bkit/trackers.md)
DONE — TASK 20 note: reverted my fixture edits to the two takeover-owned tests (tasks 22/23: conflicting boundaries; dry run and rerun); they fail until those tasks land. Replaced findLastIndex with a loop; tsc --noEmit passes
