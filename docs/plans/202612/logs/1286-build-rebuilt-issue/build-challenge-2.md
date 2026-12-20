Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A committed `build-run-{n}` symbolic link in a feature's log folder makes the next build run's `workflows start` move the earlier run's step files, issue text in `build-input-*.md` included, into whatever folder the link names, outside the repository
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1797` · **Goal:** unnamed-attacker · **Confidence:** likely · **Evidence:** `archiveBuildRun` checks only `fs.existsSync(path.join(target, name))` (`workflows.ts:1790`), then `fs.mkdirSync(target, { recursive: true })` (`:1797`) accepts an existing link to a folder and `fs.renameSync` (`:1798`) resolves through it; nothing runs `lstatSync` on `build-run-{n}`, while the same file refuses a non-regular branch path with `lstatSync` before writing (`workflows.ts:2342-2347`). The plan's `Security & Privacy` line ("renames files inside the run's own log folder") rests on this. The link arrives through a merged commit and `bkit branches sync --merge-docs`. No bkit code creates it, so `.agents/rules.md` § Threat model gives it the lowest severity. Decision `1169-bypass-only-hardening-goes-outside-party-guards-stay` keeps a guard against an outside party. `docs/security.md` § Trust boundaries lists repository paths as CLI input that the CLI validates.
  - **DONE WHEN:** `archiveBuildRun` refuses with a usage error naming `build-run-{n}` when that path exists and `lstatSync` reports anything other than a real directory, before any file moves; a real `build-run-{n}` folder still works as the third-run case expects.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start > a build-run-n symbolic link fails the start and moves nothing` fails on the start exiting 0 and `build-summary.md` landing in the link's target folder outside the scratch repo

<!-- bkit:task 1 end -->
