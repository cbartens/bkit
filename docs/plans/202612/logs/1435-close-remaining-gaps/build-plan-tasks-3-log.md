Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 9: tracked link on the way to the file — one loop over every link replaces the start folder check, and every link passed is judged (.bkit/core/engine/commands/launch.ts, docs/security.md, .bkit/core/.bkit/providers.md)
DONE — TASK 10: case-only rename — Git folders compared by device and inode (.bkit/core/engine/commands/launch.ts)
DONE — TASK 11: the judged path is the read path — links followed as the disk does, spelling from fs.realpathSync.native (.bkit/core/engine/commands/launch.ts)
DONE — TASK 12: tracked link to an ignored file — ignored with a warning that names the link (.bkit/core/engine/commands/launch.ts)
DONE — TASK 13: Git gives no answer — the disk answers, Git runs in the repo root with GIT_CEILING_DIRECTORIES and safe.bareRepository is gone; an empty superproject answer with an unlistable parent also counts as no answer (.bkit/core/engine/commands/launch.ts)
DONE — TASK 13: size — launch.ts grew by 51 lines over cad616d97 without comment and blank lines (225 to 276, limit 60); both launch test files pass, 105 of 105; bkit tests changed passed
