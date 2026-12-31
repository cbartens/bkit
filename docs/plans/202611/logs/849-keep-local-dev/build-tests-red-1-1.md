Enforced: true
Red: 19
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202611/849-keep-local-dev-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > equal: local dev matches origin/dev, nothing moves" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > behind with the main checkout on another branch moves only the dev ref" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > behind with the main checkout on dev fast-forwards and runs the frozen install" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > ahead: reports the count and a manual step, keeps local commits" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > divergent: reports both counts and never moves" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > a failed fetch reports unavailable: fetch-failed" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an open close PR reports pending and fetches nothing" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > not-applicable for a runtime that cannot push dev and for a clone without local dev" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > targets the fetched origin/dev tip, not the landed SHA, and says the work landed" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > dev checked out in another worktree reports blocked: occupied" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an edit to a file the update changes reports blocked: edited-files and keeps the edit and index" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an untracked file at a path the update adds reports blocked: edited-files" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an edit to an unrelated file still fast-forwards and keeps the edit" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > a staged change to an unrelated file still fast-forwards and keeps the index" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > a failed frozen install keeps fast-forwarded and names the re-run" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an exception inside the sync reports unavailable: internal and does not throw" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > the routine debug-on-dev wording counts the run's replayed commits" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > the routine failure-handover wording for edited-files" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > two concurrent syncs in one clone end level and never move dev backwards" | red-not-loaded | `.bkit/core/engine/commands/workflow/local-dev.test.ts` did not load: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/local-dev.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/local-dev.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/local-dev.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/local-dev.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/local-dev.test.ts (0 test)

⎯⎯⎯⎯⎯⎯ Failed Suites 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/local-dev.test.ts [ .bkit/core/engine/commands/workflow/local-dev.test.ts ]
Error: Cannot find module '/.bkit/core/engine/commands/workflow/local-dev' imported from /home/user/bkit/.bkit/core/engine/commands/workflow/local-dev.test.ts
 ❯ .bkit/core/engine/commands/workflow/local-dev.test.ts:12:1
     10|
     11| import { PACKAGE_RUNNER } from "../../shared/package-manager";
     12| import { syncLocalDev } from "./local-dev";
       | ^
     13| import {
     14|   GIT_TIMEOUT,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  no tests
   Start at  03:14:11
   Duration  232ms (setup 63%, transform 22%, worker 14%)

JUNIT report written to /tmp/bkit-test-report-nBXjBi/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
