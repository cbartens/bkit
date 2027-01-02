Verdict: FAIL
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

RUN — pnpm vitest run .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts -t permission (red)
RUN — pnpm vitest run .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts -t permission (green)
RUN — pnpm vitest run .bkit/core/engine/install/shell-permissions.test.ts (red)
RUN — pnpm vitest run .bkit/core/engine/install/shell-permissions.test.ts (green)
RUN — pnpm vitest run .bkit/core/engine/install/shell-permissions.test.ts (green)
RUN — pnpm build
RUN — pnpm vitest run .bkit/core/engine/tools/instructions.test.ts
RUN — pnpm build
RUN — pnpm build
RUN — pnpm vitest run .bkit/core/engine/render/hosts.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/install/shell-permissions.test.ts
RUN — node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/render/hosts.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/install/shell-permissions.test.ts
RUN — bkit tests changed --fallback=bkit:gate:static-unit
RUN — pnpm build
RUN — pnpm exec node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/render/hosts.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/install/shell-permissions.test.ts .bkit/core/engine/tools/instructions-sources.test.ts
DONE — Gap 1: TASK 2 reply-submission forms — the hook hard-denies scheme-less, variable-base, clustered-flag, `--url=`, `-F` and flag-before-`api` or flag-before-method forms; inspection fixtures keep their classification (.bkit/core/hooks/guardrails-deny.js)
DONE — Gap 2: TASK 3 stale provider-guide row — the row states the one-`edit`-permission limitation; mirror and hash refreshed (.bkit/core/.bkit/providers.md)
BLOCKED — bkit:generate: not run, because it runs `instructions:sync`, which writes .bkit/instructions.md, a generated change outside this run's allowed list
BLOCKED — Group gate: `bkit tests changed` FAIL (stages related, named, instructions; log tmp/1287-gaps-changed.log): .bkit/instructions.md § opencode-permission does not list the new OpenCode globs; `pnpm instructions:sync` writes it and this run may not make that change
RUN — pnpm build
DONE — Globs dropped on the manager's instruction: they also refused an ordinary POST that carries the reply route as data, which HEAD allowed; shell-permissions.ts, its test and dist/install/shell-permissions.js equal HEAD (patch saved at tmp/1287-dropped-globs.patch). This replaces the OpenCode pattern part of the earlier Gap 1 work
DONE — Register: the instructions dry run reports no difference, so the earlier BLOCKED lines about `.bkit/instructions.md` and `instructions:sync` no longer hold
BLOCKED — .opencode/opencode.json: it does not equal HEAD after `pnpm build` and `upgrade`, because `upgrade` keeps the rows an earlier run of it added; the guard refused an Edit of the file, and no other route was tried
BLOCKED — Group gate: not run since the globs were dropped; the named test files were not run either, because the instruction says to stop when a generated file differs
