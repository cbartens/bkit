Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 11: classifyShell verdict shape (`ask` for production, `deny` with table `hard`, `refuse-once`) from .bkit/core/hooks/guardrails-tiers.js:855-934
SOURCE — TASK 11: guard context `{ mode, location }` read from `ctx.guard` from .bkit/core/hooks/guardrails-tiers.js:893
SOURCE — TASK 11: hook-part loading, ctx shape `{ cwd, root, dirs, guard }` from .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:40-63
SOURCE — TASK 11: workflow lock and manage `active` marker layout from .bkit/core/hooks/guardrails-context.js:30-115
SOURCE — TASK 11: install renders `DEFAULT_BRANCH` through `resolveTokens` from .bkit/core/engine/install/placeholders.ts:48-64
SOURCE — TASK 12: `readBkitConfig` / `invalidTaskCaps` / `detectInvalidTaskCaps` shapes from .bkit/core/engine/shared/settings.ts:255,346 and .bkit/core/engine/checks/before/repo.ts:67-83
SOURCE — TASK 13: edit-hook adapters and the `Outcome` shape from .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:59-216
SOURCE — TASK 13: `holdOrRetry` hold-once behaviour from .bkit/core/hooks/guardrails-retry.js:94-101
NOTE — TASK 11: `tests/fixtures/guard-tiers/production.json` is named by TASK 11 CREATE, so it was not written; the production probe commands are plain constants in `guardrails-tiers.test.ts` and `guardrails-parity.integration.test.ts` (PRODUCTION_COMMANDS, PRODUCTION_SWEEPS, PRODUCTION_PROBES). The code step may move them into that fixture.
NOTE — TASK 11: the consumer rule shape and the `editTier` refusal texts are not named in the brief, so the tests assert only tiers, blocked flags, and the texts the brief names ("direct Claude Code or Cursor chat", "First edit to").
NOTE — TASK 13: `guardrails-tiers.test.ts` `loadParts` gained an optional fourth parameter `render`, used by the empty DEFAULT_BRANCH test.
NOTE — TASK 13: edit-tier tests run in a scratch repository with `process.chdir`, so no hold or retry log lands in bkit's own `.git`.
WROTE — TASK 11: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › default-branch pushes, v* tags, gh pr merge and gh release delete are production`
WROTE — TASK 11: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › a bare push with an unresolved branch and --all, --mirror or --tags are production`
PASSES — TASK 11: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › a push to a feature branch that tracks main is refused once`: the current `git-push` row already refuses every push once, whatever its upstream; the test guards the over-match the production rows could add
WROTE — TASK 11: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › an empty DEFAULT_BRANCH render reads as main`
WROTE — TASK 11: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › no verdict is ask unless production, chat and a prompting host`
WROTE — TASK 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `production — Claude Code asks only in a direct chat`
WROTE — TASK 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `production — Cursor asks only in a direct chat`
WROTE — TASK 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `production — Codex, OpenCode and Antigravity deny with the advice to use a host that can prompt`
WROTE — TASK 11: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `T6 — guardrails.cjs installed mirror is its rendered template` (updated in place: each mirror test now renders with the resolved default branch and expects the template to carry the `{{DEFAULT_BRANCH}}` token; fails today on the missing token)
WROTE — TASK 12: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `consumer rules › bkit.guard production and refuseOnce join their tiers and the stricter tier wins`
PASSES — TASK 12: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `consumer rules › a malformed bkit.guard falls back to the shipped tiers`: no code reads `bkit.guard` yet, so the shipped tiers already apply; the test guards the new reader against throwing or weakening a shipped tier
WROTE — TASK 12: `.bkit/core/engine/shared/settings.test.ts` `readBkitConfig › reads bkit.guard and reports a malformed value`
WROTE — TASK 12: `.bkit/core/engine/checks/before/repo.test.ts` `detectInvalidGuardConfig › reports bkit-guard-invalid with its fix`
WROTE — TASK 13: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a live hook or permission file edit is a hard deny on all five hosts`
PASSES — TASK 13: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file`: no edit tier exists yet, so these paths already get only the checklist; the test guards `editTier` against a substring or basename match
WROTE — TASK 13: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a ledger hand edit is a hard deny`
WROTE — TASK 13: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a .github/workflows edit is refused once, then runs`
WROTE — TASK 13: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a write outside the repo is refused once`
WROTE — TASK 13: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other`
WROTE — TASK 13: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `edit tiers › a shell redirect into a ledger file is a hard deny`
WROTE — TASK 11: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `T6 — guardrails.cjs installed mirror is its rendered template`: was missing because the plan name was only the describe title and no test carried that name (tests were cursor:/claude:/codex:/agents:); added an it() under that exact name that checks all four host mirrors against their rendered template plus a non-empty resolved DEFAULT_BRANCH; existing four tests untouched; fails today on the template carrying no {{DEFAULT_BRANCH}} token
WROTE — TASK 12: `.bkit/core/engine/shared/settings.test.ts` `readBkitConfig › reads bkit.guard and reports a malformed value`: no change needed; the test is at the planned name and runs and fails alone (CONFIG_DEFAULTS.guard is undefined), so the engine miss was not a title or load problem
WROTE — TASK 12: `.bkit/core/engine/checks/before/repo.test.ts` `detectInvalidGuardConfig › reports bkit-guard-invalid with its fix`: no change needed; runs and fails alone with "detectInvalidGuardConfig is not a function" under the planned name
