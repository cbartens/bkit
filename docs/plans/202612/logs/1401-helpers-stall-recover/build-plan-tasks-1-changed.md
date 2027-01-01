# Cut-off `bkit tests changed` run of the code step

The run was stopped at the one-hour hold limit (exit 124). The full log is `bkit-outbox/1401-helpers-stall-recover/build-plan-tasks-1-changed.log` in the Git folder.

## Counts per part

```text
10 [bkit:gate:changed] related: vitest related --run --passWithNoTests .agents/plugins/bkit/agents/bkit-build-pla 4091
35182 [bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/hooks/antigravity-hook-comman 9680
segment 10 files with result 150 not passed: [('.bkit/core/engine/commands/workflow/tests.test.ts', ('❯', '340 tests | 1 failed) 221747ms')), ('.bkit/core/engine/audits/workflows/workflow-shape.test.ts', ('❯', '457 tests | 1 failed) 2284ms'))]
[' FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests run --artifact > exit 5 when the artifact cannot be written; the verdict is still printed', ' FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > rendered workflow header ceiling > keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header', ' Test Files  2 failed | 148 passed (150)', '      Tests  2 failed | 10303 passed | 3 skipped (10308)', '   Duration  2039.94s (tests 99%, import 1%)']
['     × exit 5 when the artifact cannot be written; the verdict is still printed 659ms', '     × keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header 66ms']
listed tests 3
segment 35182 files with result 97 not passed: [('.bkit/core/engine/audits/workflows/workflow-shape.test.ts', ('❯', '457 tests | 1 failed) 1406ms')), ('.bkit/core/engine/commands/workflow/tests.test.ts', ('❯', '340 tests | 1 failed) 130357ms')), ('.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts', ('❯', '69 tests | 1 failed) 72509ms'))]
[]
['     × keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header 40ms', '     × exit 5 when the artifact cannot be written; the verdict is still printed 481ms', "     × bkit's own workflow, prompt and rules text sits exactly at the committed ceilings 1539ms"]
listed tests 172
no result in named: 75 of which had a result in related: 32
```

## Files of the `named` part with no result

The second column says whether the `related` part gave the file a result.

```text
.bkit/core/engine/audits/hooks/antigravity-hook-commands.integration.test.ts	none
.bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts	none
.bkit/core/engine/audits/repo/lint-staged.integration.test.ts	none
.bkit/core/engine/audits/repo/package-json.test.ts	none
.bkit/core/engine/audits/repo/readme-models.test.ts	related
.bkit/core/engine/audits/repo/release-workflow.integration.test.ts	none
.bkit/core/engine/audits/repo/release-workflow.test.ts	none
.bkit/core/engine/audits/repo/rules-sync.test.ts	none
.bkit/core/engine/audits/repo/test-file-script.integration.test.ts	related
.bkit/core/engine/audits/repo/version-hashes.test.ts	none
.bkit/core/engine/audits/templates/auto-route-marker.integration.test.ts	none
.bkit/core/engine/audits/templates/branding.test.ts	related
.bkit/core/engine/audits/templates/ci-scripts.test.ts	none
.bkit/core/engine/audits/templates/compaction-parity.test.ts	related
.bkit/core/engine/audits/templates/context-vercel-block.test.ts	none
.bkit/core/engine/audits/templates/insert-ignore.test.ts	none
.bkit/core/engine/audits/templates/mcp-toolsets.test.ts	related
.bkit/core/engine/audits/templates/secrets-sync.integration.test.ts	none
.bkit/core/engine/audits/templates/template-no-userpath.test.ts	none
.bkit/core/engine/audits/templates/template-shape.test.ts	none
.bkit/core/engine/audits/workflows/block-locality-audit.test.ts	none
.bkit/core/engine/audits/workflows/catalog-parity.test.ts	related
.bkit/core/engine/audits/workflows/close-squash.integration.test.ts	none
.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts	none
.bkit/core/engine/audits/workflows/generated-marker.test.ts	none
.bkit/core/engine/audits/workflows/language-server-switch.test.ts	none
.bkit/core/engine/audits/workflows/model-presets-parity.test.ts	related
.bkit/core/engine/audits/workflows/models-table-parity.test.ts	related
.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts	related
.bkit/core/engine/audits/workflows/prompt-notation.test.ts	none
.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts	none
.bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts	none
.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts	none
.bkit/core/engine/audits/workflows/untrusted-fence.test.ts	related
.bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts	related
.bkit/core/engine/audits/workflows/workflow-archive-snippet.integration.test.ts	none
.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts	none
.bkit/core/engine/checks/after/host-permissions.test.ts	related
.bkit/core/engine/checks/after/managed.test.ts	related
.bkit/core/engine/checks/before/files.integration.test.ts	related
.bkit/core/engine/checks/before/version.test.ts	none
.bkit/core/engine/commands/ci/pins.test.ts	none
.bkit/core/engine/commands/conventions.test.ts	related
.bkit/core/engine/commands/stats.test.ts	related
.bkit/core/engine/commands/workflow/audit-report.test.ts	none
.bkit/core/engine/commands/workflow/compaction-advice.test.ts	related
.bkit/core/engine/commands/workflow/completeness.test.ts	related
.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts	none
.bkit/core/engine/commands/workflow/plan-versions.test.ts	none
.bkit/core/engine/commands/workflow/repo.test.ts	related
.bkit/core/engine/commands/workflow/test-identity.test.ts	related
.bkit/core/engine/commands/workflow/tracker.integration.test.ts	none
.bkit/core/engine/install/modules/antigravity.test.ts	related
.bkit/core/engine/install/modules/claude.integration.test.ts	related
.bkit/core/engine/install/modules/claude.test.ts	related
.bkit/core/engine/install/modules/core.test.ts	related
.bkit/core/engine/install/modules/opencode.test.ts	related
.bkit/core/engine/install/modules/v6-fixtures.test.ts	related
.bkit/core/engine/install/network-allowlist.test.ts	related
.bkit/core/engine/install/placeholders.test.ts	none
.bkit/core/engine/install/template-copies.test.ts	related
.bkit/core/engine/install/template-notes.test.ts	none
.bkit/core/engine/install/version-file.integration.test.ts	related
.bkit/core/engine/install/version-file.test.ts	none
.bkit/core/engine/install/write.integration.test.ts	none
.bkit/core/engine/render/hosts.test.ts	related
.bkit/core/engine/render/models.test.ts	related
.bkit/core/engine/render/trackers.test.ts	none
.bkit/core/engine/shared/bkit-latest.test.ts	none
.bkit/core/engine/shared/dep-updater.test.ts	none
.bkit/core/engine/shared/package-json.test.ts	none
.bkit/core/engine/shared/package-roots.test.ts	none
.bkit/core/engine/shared/protected-paths.test.ts	none
.bkit/core/engine/tools/cli-doc.test.ts	related
.bkit/core/engine/tools/instructions-sources.test.ts	none
```
