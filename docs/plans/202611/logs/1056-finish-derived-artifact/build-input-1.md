## Session Prompt — this run's, newer than everything below

/bkit-build #1056 publish=false

## Issue description — oldest

### Failing test or CI run

No failing test or CI run is identified separately. See **What happened** for the original evidence.

### What happened

"Keep the steps placeholder scan off derived external-content dumps" (https://github.com/cbartens/bkit/issues/812) gave `bkit steps finish` a `--derived-artifact` flag for files of copied external text. The build's two reviews and its own notes left eight things open. None is reachable from the one call site today (`.bkit/core/workflows/bkit-plan.md:331`). Rows 1 to 3 have deferral rows in `docs/deferrals.jsonl` whose keys start with `812-keep-steps-placeholder-challenge-low-bkit-core-engine-commands-workflow-steps-ts-`. Nothing here was run; all of it comes from reading code.

<!-- prettier-ignore -->
| # | Where | What goes wrong |
| --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/steps.ts:1175` | A derived file joins the list that `--agent` reads its verdict from by position. A finish with an `--agent` and no `--artifact` of its own would read `Verdict:` from copied issue text, so a forged header in another issue's body could set the step's verdict. |
| 2 | `steps.ts:1161` | The same list feeds `--comment-body`, the `<done>` commit text, the `artifacts[0]` reads (BLOCKED lines, `continueCheck`) and the build-challenge findings parse. A finish with only a derived file would post a commenter's text as bkit's own comment. |
| 3 | `steps.ts:871` | The scan is skipped by path. One path given as both `--artifact` and `--derived-artifact` escapes the PENDING scan. |
| 4 | `steps.ts:1561` | No test proves that `--derived-artifact` patterns count in the later-attempt check that `.bkit/core/.bkit/workflows.md:428` documents. Removing `...list(f.derivedArtifact)` fails no test. |
| 5 | `.bkit/core/engine/commands/workflow/issues.ts:1017` | `bkit issues related` writes other issues' bodies and comments into `related-issues.md` with no `===== BEGIN UNTRUSTED =====` markers, and the plan's Step 5 reviewers read that file. |
| 6 | `.bkit/core/workflows/bkit-debug.md:434` | Other `steps finish` calls still scan text the run did not write, such as the test-runner log `context-tests-local-{DEBUG_ATTEMPT}.md`. A bare PENDING line there would refuse that step the same way. |
| 7 | `bkit-design.md`, `bkit-plan.md` | Both write `related-issues.md` in one log folder. On the MCP fallback the plan agent appends to the design's copy. True before this change too. |
| 8 | `docs/failures.jsonl` | The row `steps-placeholder-gate-false-positive-on-derived-issue-dump` still points at the old `steps.ts` line. |

### What should happen

- A derived file is checked for presence, recorded and linked, and nothing else in `finish` reads it as the run's own output.
- An entry from `--artifact` or `--optional-artifact` is always scanned, whatever `--derived-artifact` holds.
- Copied tracker text that agents read carries the untrusted markers.

### How bad

Low for every row today. Rows 1 and 2 become real the first time a second workflow step uses the flag without an artifact of its own. Row 5 is the one with a security angle: related issues are not the run's task, yet their text reaches review agents unfenced.

### Possible fix

- Rows 1 to 3: keep derived files in a list of their own; build the position-based list from `--artifact` and `--optional-artifact` only; refuse a path given under two artifact flags with a usage error. The reviews wrote a DONE WHEN and a TEST FIRST for each, in `docs/plans/202611/logs/812-keep-steps-placeholder/build-challenge-1.md` and `build-challenge-2.md`.
- Row 4: one test with an `<attempt>` pattern under `--derived-artifact` and a higher-numbered file on disk, expecting exit 12.
- Row 5: wrap what `bkit issues related` writes in the markers `docs/security.md` § Untrusted Content & Prompt Injection names.
- Row 6: list every `steps finish` call whose artifact holds text the run did not write, and pass each as `--derived-artifact`.
- Row 7: give the plan's copy its own file name, or have the plan read the design's copy and write none.
- Row 8: close the failures row with `bkit ledgers append`, since the false positive is fixed.

Reproduce rows 1 to 3 first; drop any that does not reproduce.

### Removes

Nothing known. Row 7 may remove a second copy of the same fetched text.

### Steps to reproduce

Use the conditions and observations in **What happened**. No separate reproduction sequence was recorded.

## Issue comment — posted 2026-11-24T07:48:39.000Z

2026-11-24 · Tracker organisation

Filed [#1056 — Finish derived-artifact cleanup after placeholder scanning](https://github.com/cbartens/bkit/issues/1056) as a **Bug** under [#753 — Area: Development coordination](https://github.com/cbartens/bkit/issues/753) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

Status: Backlog · Priority: Medium · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T23:37:54.000Z

2026-11-25 · Aligned this description with the bug report headings in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080). The original evidence and discussion remain available here.

<!-- bkit-guide-form-alignment-20261125 -->
