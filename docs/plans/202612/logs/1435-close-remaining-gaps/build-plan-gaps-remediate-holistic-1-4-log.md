Verdict: PASS
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 13 `runGit` — the answer from Git counts only when it comes from the Git folder of the repo itself, whatever the Git version, and a failed listing is still compared first; 5 tests added (2 seen failing before the change, 3 guards), both launch test files pass 132/132, 0 net code lines in `launch.ts` (working tree: `.bkit/core/engine/commands/launch.ts`, `launch.integration.test.ts`, `dist/commands/launch.js`)
DONE — Gap 2: TASK 14 **Binary override** — the line names the submodule folder without `.git`, as `docs/security.md` does, and the copy and its hash are rendered (working tree: `.bkit/core/.bkit/providers.md`, `.bkit/providers.md`, `.bkit/version`)
