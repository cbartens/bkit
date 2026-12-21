
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs docs/observability.md

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1046-measure-idle-time build-holistic-gate is waiting for tests (up to 1200s), 4th in line: in use by 1777-merge-isolated — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1777-email-size-gate (pid 99139, since 12:09:15), last run took 2m52s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1356-dev-email-domain (pid 3179, since 12:13:31), last run took 23m33s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1046-measure-idle-time build-holistic-gate is waiting for tests (still, 1 min so far) (up to 1200s), 3rd in line: in use by 1777-merge-isolated — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1777-email-size-gate (pid 99139, since 12:09:15), last run took 2m52s; 1866-fix-pair — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1866-render-only-mockups (pid 96681, since 12:33:19), last run took 0m54s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1046-measure-idle-time build-holistic-gate is waiting for tests (still, 2 min so far) (up to 1200s), 2nd in line: in use by 1777-merge-isolated — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1777-email-size-gate (pid 99139, since 12:09:15), last run took 2m52s; vitest .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/test-file-script.integration.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/tools/instructions.test.ts — /Users/christian/Documents/GitHub/bkit (pid 6952, since 12:34:45), last run took 0m1s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1046-measure-idle-time build-holistic-gate is waiting for tests (still, 3 min so far) (up to 1200s), 1st in line: in use by bkit tests run bkit:gate:changed 1288-opencode-v2-plugins build-group-gate-1 — /Users/christian/Documents/GitHub/bkit/.worktrees/1288-opencode-v2-plugins (pid 7907, since 12:36:06), last run took 0m2s; vitest .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/test-file-script.integration.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/tools/instructions.test.ts — /Users/christian/Documents/GitHub/bkit (pid 6952, since 12:34:45), last run took 0m1s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1046-measure-idle-time build-holistic-gate is waiting for tests (still, 4 min so far) (up to 1200s), 1st in line: in use by bkit tests run bkit:gate:changed 1288-opencode-v2-plugins build-group-gate-1 — /Users/christian/Documents/GitHub/bkit/.worktrees/1288-opencode-v2-plugins (pid 7907, since 12:36:06), last run took 0m2s; vitest .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/test-file-script.integration.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/tools/instructions.test.ts — /Users/christian/Documents/GitHub/bkit (pid 6952, since 12:34:45), last run took 0m1s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1046-measure-idle-time build-holistic-gate is waiting for tests (still, 5 min so far) (up to 1200s), 1st in line: in use by bkit tests run bkit:gate:changed 1288-opencode-v2-plugins build-group-gate-1 — /Users/christian/Documents/GitHub/bkit/.worktrees/1288-opencode-v2-plugins (pid 7907, since 12:36:06), last run took 0m2s; vitest .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/test-file-script.integration.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/tools/instructions.test.ts — /Users/christian/Documents/GitHub/bkit (pid 6952, since 12:34:45), last run took 0m1s

[bkit:gate:changed] related: vitest related --run --passWithNoTests docs/observability.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time

No affected test files found, exiting with code 0

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797820397698-7995-0a173b5fa3f8-CWw5oI/reports/vitest-73218.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts .bkit/core/engine/checks/after/index.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time

(node:75215) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:75215) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (86 tests) 149ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (309 tests) 443ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 414ms

 Test Files  3 passed (3)
      Tests  452 passed (452)
   Start at  12:38:21
   Duration  1.07s (tests 58%, import 19%, transform 12%, setup 10%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797820397698-7995-0a173b5fa3f8-CWw5oI/reports/vitest-74748.xml

[bkit:gate:changed] format: prettier --check --ignore-unknown docs/observability.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=docs/observability.md
✔ 0 errors, 0 warnings and 0 suggestions in 1 file.
passed: true
skipped: null
files: 1

[bkit:gate:changed] every stage passed
