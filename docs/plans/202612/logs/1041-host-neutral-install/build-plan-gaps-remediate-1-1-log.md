Verdict: CONCERNS
Fixed: 5

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
DONE — Gap 1: Task 1 auth.test.ts Antigravity plugin returns false — test added (.bkit/core/engine/checks/after/auth.test.ts)
DONE — Gap 2: Task 1 auth.test.ts user-global Antigravity config returns false — test added (.bkit/core/engine/checks/after/auth.test.ts)
DONE — Gap 3: Task 2 detect.test.ts only named header, never Authorization — test added (.bkit/core/engine/checks/tips/detect.test.ts)
DONE — Gap 4: Task 2 detect.test.ts malformed JSON/TOML skipped — test added (.bkit/core/engine/checks/tips/detect.test.ts)
DONE — Gap 5: Task 2 detect.test.ts Codex http_headers adds no server — test added (.bkit/core/engine/checks/tips/detect.test.ts)
NOT RUN — bkit tests changed gate: exit 81 twice after 1200 s load waits (1-minute load 11.6 to 34.8, limit 10.00; lock held by other worktrees). Targeted vitest on auth.test.ts and detect.test.ts: 2 files, 118 tests passed; pnpm typecheck exit 0; prettier clean.
