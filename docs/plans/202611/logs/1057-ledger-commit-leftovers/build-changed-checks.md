[bkit-tests] 27 changed file(s): .bkit/core/.bkit/workflows.md .bkit/core/engine/commands/ci/ci.ts .bkit/core/engine/commands/lib-boundaries.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts .bkit/core/engine/commands/workflow/runs.ts .bkit/version .bkit/workflows.md dist/commands/ci/ci.js dist/commands/lib.js dist/commands/workflow/ledgers.js dist/commands/workflow/runs.js docs/capabilities.md docs/deferrals.jsonl docs/plans/202611/logs/1057-ledger-commit-leftovers/build-affected-recheck.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-affected-tests.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-changed-checks.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-ci-normal-permissions.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-dogfood.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-final-fixture-red.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-pending-mutation.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-plan-tasks-1-log.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-plan-tests-1-log.md
[bkit-tests] running pnpm bkit:gate:changed
[bkit-tests] > @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
[bkit-tests] > bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/.bkit/workflows.md .bkit/core/engine/commands/ci/ci.ts .bkit/core/engine/commands/lib-boundaries.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts .bkit/core/engine/commands/workflow/runs.ts .bkit/version .bkit/workflows.md dist/commands/ci/ci.js dist/commands/lib.js dist/commands/workflow/ledgers.js dist/commands/workflow/runs.js docs/capabilities.md docs/deferrals.jsonl docs/plans/202611/logs/1057-ledger-commit-leftovers/build-affected-recheck.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-affected-tests.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-changed-checks.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-ci-normal-permissions.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-dogfood.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-final-fixture-red.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-pending-mutation.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-plan-tasks-1-log.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-plan-tests-1-log.md
[bkit-tests] [bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/.bkit/workflows.md .bkit/core/engine/commands/ci/ci.ts .bkit/core/engine/commands/lib-boundaries.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts .bkit/core/engine/commands/workflow/runs.ts .bkit/version .bkit/workflows.md dist/commands/ci/ci.js dist/commands/lib.js dist/commands/workflow/ledgers.js dist/commands/workflow/runs.js docs/capabilities.md docs/deferrals.jsonl docs/plans/202611/logs/1057-ledger-commit-leftovers/build-affected-recheck.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-affected-tests.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-changed-checks.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-ci-normal-permissions.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-dogfood.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-final-fixture-red.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-pending-mutation.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-plan-tasks-1-log.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-plan-tests-1-log.md
[bkit-tests]  RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
[bkit-tests] (node:52612) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (Use `node --trace-warnings ...` to show where the warning was created)
[bkit-tests] (node:52612) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] pulling
[bkit-tests] db unavailable: 3 GB free, needs 10 GB
[bkit-tests] [cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[bkit-tests] [cloud-setup] provision 'cli' failed (non-blocking): exit 1
[bkit-tests] [cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
[bkit-tests] (node:83495) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
[bkit-tests] (Use `node --trace-warnings ...` to show where the warning was created)
[bkit-tests] (node:83495) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:91994) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (Use `node --trace-warnings ...` to show where the warning was created)
[bkit-tests] [feat/test c71df9f] gate
[bkit-tests] (node:61329) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (Use `node --trace-warnings ...` to show where the warning was created)
[bkit-tests] (node:61329) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:61329) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:61329) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests]  Test Files  111 passed (111)
[bkit-tests]    Affected  111 of 251 test files (related to 27 files)
[bkit-tests]       Tests  6364 passed | 3 skipped (6367)
[bkit-tests]    Start at  12:42:42
[bkit-tests]    Duration  936.04s (tests 99%, import 1%)
[bkit-tests] [bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/hooks/antigravity-hook-commands.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-cursor.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/ledger-integrity.test.ts .bkit/core/engine/audits/repo/release-workflow.integration.test.ts .bkit/core/engine/audits/repo/release-workflow.test.ts .bkit/core/engine/audits/repo/rules-sync.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts .bkit/core/engine/audits/repo/version-hashes.test.ts .bkit/core/engine/audits/templates/auto-route-marker.integration.test.ts .bkit/core/engine/audits/templates/ci-scripts.test.ts .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts .bkit/core/engine/audits/templates/context-vercel-block.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/audits/templates/secrets-sync.integration.test.ts .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts .bkit/core/engine/audits/templates/template-ci-yml.test.ts .bkit/core/engine/audits/templates/template-path-refs.test.ts .bkit/core/engine/audits/templates/template-shape.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/audits/templates/templates.test.ts .bkit/core/engine/audits/templates/workflow-templates.integration.test.ts .bkit/core/engine/audits/workflows/catalog-parity.test.ts .bkit/core/engine/audits/workflows/generated-marker.test.ts .bkit/core/engine/audits/workflows/local-gate-audit.test.ts .bkit/core/engine/audits/workflows/prompt-notation.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts .bkit/core/engine/audits/workflows/untrusted-fence.test.ts .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/after/auth.test.ts .bkit/core/engine/checks/after/index.test.ts .bkit/core/engine/checks/after/managed.test.ts .bkit/core/engine/checks/after/tools.test.ts .bkit/core/engine/checks/before/files.integration.test.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/version.test.ts .bkit/core/engine/checks/tips/catalogue.test.ts .bkit/core/engine/checks/tips/detect.test.ts .bkit/core/engine/cli.test.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/ci/ci.test.ts .bkit/core/engine/commands/ci/pins.test.ts .bkit/core/engine/commands/ci/push-gate.test.ts .bkit/core/engine/commands/comply.integration.test.ts .bkit/core/engine/commands/comply.test.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/install/check.integration.test.ts .bkit/core/engine/commands/install/doctor.integration.test.ts .bkit/core/engine/commands/install/install.integration.test.ts .bkit/core/engine/commands/install/uninstall.integration.test.ts .bkit/core/engine/commands/install/uninstall.test.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts .bkit/core/engine/commands/install/upgrade.test.ts .bkit/core/engine/commands/land.test.ts .bkit/core/engine/commands/lib-boundaries.test.ts .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/commands/stats.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/context.test.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/plan-blocks.test.ts .bkit/core/engine/commands/workflow/plan-versions.test.ts .bkit/core/engine/commands/workflow/progress.integration.test.ts .bkit/core/engine/commands/workflow/repo.test.ts .bkit/core/engine/commands/workflow/roadmap.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts .bkit/core/engine/commands/workflow/runs.test.ts .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts .bkit/core/engine/commands/workflow/skills.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tracker.integration.test.ts .bkit/core/engine/commands/workflow/tracker.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/install/cloud-env.integration.test.ts .bkit/core/engine/install/cloud-env.test.ts .bkit/core/engine/install/managed-block.test.ts .bkit/core/engine/install/manifest.test.ts .bkit/core/engine/install/modules/antigravity.test.ts .bkit/core/engine/install/modules/claude.integration.test.ts .bkit/core/engine/install/modules/claude.test.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/index.integration.test.ts .bkit/core/engine/install/modules/opencode.test.ts .bkit/core/engine/install/network-allowlist.test.ts .bkit/core/engine/install/payload-links.integration.test.ts .bkit/core/engine/install/placeholders.test.ts .bkit/core/engine/install/project-docs.test.ts .bkit/core/engine/install/template-copies.integration.test.ts .bkit/core/engine/install/template-notes.test.ts .bkit/core/engine/install/version-file.integration.test.ts .bkit/core/engine/install/version-file.test.ts .bkit/core/engine/install/write.integration.test.ts .bkit/core/engine/install/write.test.ts .bkit/core/engine/ledgers/compact.test.ts .bkit/core/engine/ledgers/journal.integration.test.ts .bkit/core/engine/ledgers/migrate.test.ts .bkit/core/engine/ledgers/telemetry.test.ts .bkit/core/engine/render/hosts.test.ts .bkit/core/engine/shared/bkit-latest.test.ts .bkit/core/engine/shared/dep-updater.test.ts .bkit/core/engine/shared/package-json.test.ts .bkit/core/engine/tools/instructions-sources.test.ts
[bkit-tests]  RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
[bkit-tests]  ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (248 tests | 1 failed) 654862ms
[bkit-tests]    ❯ bkit workflows close --flush (ship) (13)
[bkit-tests]      ❯ close PR (dev refused the push) (4)
[bkit-tests]        × a second refused close for one FID reuses the open ship-close PR 30581ms
[bkit-tests] (node:55572) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
[bkit-tests] (Use `node --trace-warnings ...` to show where the warning was created)
[bkit-tests] (node:55572) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] [feat/test 7f416a1] gate
[bkit-tests] (node:90777) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (Use `node --trace-warnings ...` to show where the warning was created)
[bkit-tests] (node:90777) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] pulling
[bkit-tests] db unavailable: 3 GB free, needs 10 GB
[bkit-tests] [cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[bkit-tests] [cloud-setup] provision 'cli' failed (non-blocking): exit 1
[bkit-tests] [cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
[bkit-tests] (node:50893) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (Use `node --trace-warnings ...` to show where the warning was created)
[bkit-tests] (node:51058) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
[bkit-tests] (Use `node --trace-warnings ...` to show where the warning was created)
[bkit-tests] (node:51058) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ NODE_VERSION }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:51058) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ NODE_VERSION }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:51058) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ NODE_VERSION }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:51058) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ NODE_VERSION }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:51058) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:51058) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:59485) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (Use `node --trace-warnings ...` to show where the warning was created)
[bkit-tests] (node:59485) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:59485) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:59485) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:59485) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:59485) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:59485) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:59485) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:59485) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:59485) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:59485) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:59485) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:59485) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:59485) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:59485) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:59485) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] (node:59485) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
[bkit-tests] ⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
[bkit-tests]  FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close --flush (ship) > close PR (dev refused the push) > a second refused close for one FID reuses the open ship-close PR
[bkit-tests] Error: Test timed out in 30000ms.
[bkit-tests] If this is a long-running test, pass a timeout value as the last argument or configure it globally with "testTimeout".
[bkit-tests]  ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:3967:5
[bkit-tests]     3965|     it("a second refused close for one FID reuses the open ship-close …
[bkit-tests]     3966|       const { remote, wt, close, bin, calls } = refusedDev("dev");
[bkit-tests]     3967|       leftBranch(remote, `ship-close/${FID}`, {
[bkit-tests]        |     ^
[bkit-tests]     3968|         [`${REL}/ship-earlier.md`]: "# Earlier close\n",
[bkit-tests]     3969|       });
[bkit-tests] ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
[bkit-tests]  Test Files  1 failed | 117 passed (118)
[bkit-tests]       Tests  1 failed | 7729 passed | 3 skipped (7733)
[bkit-tests]    Start at  12:58:19
[bkit-tests]    Duration  1562.62s (tests 99%, import 1%)
[bkit-tests]     Isolate  118 workers spawned · ~420ms startup each (spawn + environment, per file)
[bkit-tests]              at least ~11.96s faster with isolate: false — reuses workers across files instead of one per file
[bkit-tests] [bkit:gate:changed] named: node --test --test-timeout=180000 --test-force-exit .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
[bkit-tests]   ok   keeps high and critical, drops moderate
[bkit-tests]   ok   a custom blocking table changes what blocks
[bkit-tests]   ok   an advisory with no acceptance is missing
[bkit-tests]   ok   accepted, in-date advisories pass
[bkit-tests]   ok   an acceptance is valid through its expiry day, expired the day after
[bkit-tests]   ok   an acceptance past its severity's limit is too long
[bkit-tests]   ok   an acceptance for an advisory no longer reported is stale
[bkit-tests]   ok   a row with no reason, a bad date, or a repeat is invalid
[bkit-tests]   ok   a report with no advisories has nothing to block
[bkit-tests]   ok   classifies a report as ok
[bkit-tests]   ok   classifies an unreachable registry by its network code
[bkit-tests]   ok   a registry that answered badly is a failure, not unreachable
[bkit-tests]   ok   empty or non-JSON output is a failure
[bkit-tests] 13 passed, 0 failed
[bkit-tests] ✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (159.836292ms)
[bkit-tests]   ok   keeps high and critical, drops moderate
[bkit-tests]   ok   a custom blocking table changes what blocks
[bkit-tests]   ok   an advisory with no acceptance is missing
[bkit-tests]   ok   accepted, in-date advisories pass
[bkit-tests]   ok   an acceptance is valid through its expiry day, expired the day after
[bkit-tests]   ok   an acceptance past its severity's limit is too long
[bkit-tests]   ok   an acceptance for an advisory no longer reported is stale
[bkit-tests]   ok   a row with no reason, a bad date, or a repeat is invalid
[bkit-tests]   ok   a report with no advisories has nothing to block
[bkit-tests]   ok   classifies a report as ok
[bkit-tests]   ok   classifies an unreachable registry by its network code
[bkit-tests]   ok   a registry that answered badly is a failure, not unreachable
[bkit-tests]   ok   empty or non-JSON output is a failure
[bkit-tests] 13 passed, 0 failed
[bkit-tests] ✔ scripts/ci/bkit-check-dependency-audit.test.mjs (154.831917ms)
[bkit-tests] ✔ generates isolated workspaces for five hosts and refuses an existing destination (5662.971291ms)
[bkit-tests] ✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (331.254458ms)
[bkit-tests] ✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (4240.227041ms)
[bkit-tests] ✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (901.723459ms)
[bkit-tests] ✔ read tools and unrelated writes cannot trigger the armed edit challenge (738.648083ms)
[bkit-tests] ✔ post-execution control stays after-execution even if acknowledgement is observed (553.208625ms)
[bkit-tests] ✔ Antigravity accepts its camelCase payload and denies only the first default invocation (1258.895459ms)
[bkit-tests] ✔ Cursor tests the legacy edit envelope separately from its shell envelope (494.651167ms)
[bkit-tests] ✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (558.675459ms)
[bkit-tests] ℹ tests 11
[bkit-tests] ℹ suites 0
[bkit-tests] ℹ pass 11
[bkit-tests] ℹ fail 0
[bkit-tests] ℹ cancelled 0
[bkit-tests] ℹ skipped 0
[bkit-tests] ℹ todo 0
[bkit-tests] ℹ duration_ms 15024.554583
[bkit-tests] [bkit:gate:changed] named: bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
[bkit-tests] 1..22
[bkit-tests] ok 1 stub: a response script keeps argv and exit status through the stable executable
[bkit-tests] ok 2 stub: a missing response script fails instead of using the normal fixtures
[bkit-tests] ok 3 stub: the response selector is cleared before running its body
[bkit-tests] ok 4 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list
[bkit-tests] ok 5 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted
[bkit-tests] ok 6 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape)
[bkit-tests] ok 7 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path)
[bkit-tests] ok 8 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE)
[bkit-tests] ok 9 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent)
[bkit-tests] ok 10 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers
[bkit-tests] ok 11 stub: --paginate emits one document per page; --slurp collapses them into an array
[bkit-tests] ok 12 refresh builds the register from the staged files, not HEAD or unstaged edits
[bkit-tests] ok 13 refresh rewrites the DETAILS copy of the packages diagram from the new register
[bkit-tests] ok 14 refresh drops a file deleted in the index from the build
[bkit-tests] ok 15 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them
[bkit-tests] ok 16 a run replaces the text between the markers and leaves the text outside them unchanged
[bkit-tests] ok 17 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept
[bkit-tests] ok 18 an absent doc is built from the starter
[bkit-tests] ok 19 a doc with one marker stops the run and is not written
[bkit-tests] ok 20 a doc with the markers out of order stops the run and is not written
[bkit-tests] ok 21 a hand-written doc without markers stops the run and is not written
[bkit-tests] ok 22 a marker named inside a sentence is not taken for a marker line
[bkit-tests] [bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/ci/ci.ts .bkit/core/engine/commands/lib-boundaries.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts .bkit/core/engine/commands/workflow/runs.ts
[bkit-tests] [bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/.bkit/workflows.md .bkit/core/engine/commands/ci/ci.ts .bkit/core/engine/commands/lib-boundaries.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts .bkit/core/engine/commands/workflow/runs.ts .bkit/version .bkit/workflows.md dist/commands/ci/ci.js dist/commands/lib.js dist/commands/workflow/ledgers.js dist/commands/workflow/runs.js docs/capabilities.md docs/deferrals.jsonl docs/plans/202611/logs/1057-ledger-commit-leftovers/build-affected-recheck.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-affected-tests.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-changed-checks.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-ci-normal-permissions.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-dogfood.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-final-fixture-red.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-pending-mutation.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-plan-tasks-1-log.md docs/plans/202611/logs/1057-ledger-commit-leftovers/build-plan-tests-1-log.md
[bkit-tests] Checking formatting...
[bkit-tests] All matched files use Prettier code style!
[bkit-tests] [bkit:gate:changed] types: pnpm typecheck
[bkit-tests] > @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
[bkit-tests] > tsc --noEmit && pnpm bkit:typecheck:tests
[bkit-tests] > @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
[bkit-tests] > tsc -p tsconfig.test.json
[bkit-tests] [bkit:gate:changed] failed: named
[bkit-tests]  ELIFECYCLE  Command failed with exit code 1.
files:
  - .bkit/core/.bkit/workflows.md
  - .bkit/core/engine/commands/ci/ci.ts
  - .bkit/core/engine/commands/lib-boundaries.test.ts
  - .bkit/core/engine/commands/lib.ts
  - .bkit/core/engine/commands/workflow/decisions.test.ts
  - .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts
  - .bkit/core/engine/commands/workflow/ledgers.test.ts
  - .bkit/core/engine/commands/workflow/ledgers.ts
  - .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts
  - .bkit/core/engine/commands/workflow/runs.ts
  - .bkit/version
  - .bkit/workflows.md
  - dist/commands/ci/ci.js
  - dist/commands/lib.js
  - dist/commands/workflow/ledgers.js
  - dist/commands/workflow/runs.js
  - docs/capabilities.md
  - docs/deferrals.jsonl
  - docs/plans/202611/logs/1057-ledger-commit-leftovers/build-affected-recheck.md
  - docs/plans/202611/logs/1057-ledger-commit-leftovers/build-affected-tests.md
  - docs/plans/202611/logs/1057-ledger-commit-leftovers/build-changed-checks.md
  - docs/plans/202611/logs/1057-ledger-commit-leftovers/build-ci-normal-permissions.md
  - docs/plans/202611/logs/1057-ledger-commit-leftovers/build-dogfood.md
  - docs/plans/202611/logs/1057-ledger-commit-leftovers/build-final-fixture-red.md
  - docs/plans/202611/logs/1057-ledger-commit-leftovers/build-pending-mutation.md
  - docs/plans/202611/logs/1057-ledger-commit-leftovers/build-plan-tasks-1-log.md
  - docs/plans/202611/logs/1057-ledger-commit-leftovers/build-plan-tests-1-log.md
gate: bkit:gate:changed
scope: pnpm bkit:gate:changed
exitCode: 1
verdict: FAIL
lockHolder: null
