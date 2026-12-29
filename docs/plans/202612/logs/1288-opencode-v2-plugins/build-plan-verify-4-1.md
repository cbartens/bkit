Verdict: PASS
Failures: 0
Fixable: false
Tasks: 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4 — tasks 9 and 10, against `build-diff-4-1.md` at `ff2053f3f71c8bc2bd74900e43d49be903160579`.

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None — first Group 4 verification attempt.

## Notes

Each `setup` and `server` call binds its directory into fresh before callbacks in both source plugins and mirrors; GateGuard also binds its after callbacks. The former module-level mutable directory is removed. Guardrails validates the directory while resolving its root, retains explicit `input.workdir` precedence and the v2 event-directory override, and passes that root through allowlist, hold identity and retry-log context. GateGuard retains event-directory precedence, string validation and the plugin-location fallback.

The four Derived Test Matrix rows for tasks 9 and 10 map to their respective TEST FIRST cases and the isolation behaviours in DONE WHEN. Their red report records assertion failures for the intended ordinary-file, allowlist and persistent-denial behaviours; the green audit reports `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. The diff only adds test helpers and cases; it removes or weakens no existing expectation. The separate `task-7-8-regression.md` preserves the exact-final-test old/new evidence and original takeover records; tasks 7 and 8 are outside this group's verdict.

The sensitive diff stays within the approved tasks 1, 2 and 4 project-root plumbing and matching mirror refresh. It adds no policy, migration hash or permission configuration. Both mirrors match their recorded canonical hashes; the GateGuard mirror retains its existing repository-only authoring additions. All four changed source/mirror JavaScript files passed `node --check`. Existing fail-open error handling is unchanged, consistent with the hook contract and observability guidance. The plan's provider, testing and migration documentation updates are present; Group 4 adds no documentation row.

The supplied earlier decision files concern previous groups; no acceptance or assumption from them is used to waive a Group 4 requirement. Serena rejected the worktree path as ignored, so source verification used the exact worktree files and supplied diff.

Fresh verification ran `pnpm bkit:test:file .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` through `direnv` and the ordinary `build-verify-4-1` tests lock, with a 1200-second wait and hold budget. Exit 0: 2 files passed, 172 tests passed, duration 102.00 seconds. This includes all four new isolation cases and the existing explicit-workdir and detached-root regressions. The wrapper emitted: `bkit-test-awake: ps with lstart is not available (procps on Linux), so the --hold-s limit can stop only the command itself, not the processes started under it`. The run completed normally; no test failed or was skipped. No build, install, implementation change or plan edit was performed by this verification.

## Identified Gaps Log

None
