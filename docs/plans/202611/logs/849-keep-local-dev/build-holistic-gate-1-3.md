
> @cbartens/bkit@6.4.0 bkit:gate:changed /home/user/bkit
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs docs/observability.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests docs/observability.md

 RUN  v5.1.2 /home/user/bkit

No affected test files found, exiting with code 0

JUNIT report written to /tmp/bkit-gate-exec-gen-1798654083343-6921-8166f5e75e33-MUBkbS/reports/vitest-7070.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/checks/after/index.test.ts

 RUN  v5.1.2 /home/user/bkit

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (36 tests) 280ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (319 tests) 406ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 356ms
(node:7157) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:7157) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (90 tests) 108ms

 Test Files  4 passed (4)
      Tests  502 passed (502)
   Start at  18:08:05
   Duration  957ms (tests 61%, import 21%, transform 12%, setup 6%, worker 1%)

JUNIT report written to /tmp/bkit-gate-exec-gen-1798654083343-6921-8166f5e75e33-MUBkbS/reports/vitest-7099.xml

[bkit:gate:changed] format: prettier --check --ignore-unknown docs/observability.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=docs/observability.md
✔ 0 errors, 0 warnings and 0 suggestions in 1 file.
passed: true
skipped: null
files: 1

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check docs/observability.md

0/1 files need formatting

[bkit:gate:changed] every stage passed
