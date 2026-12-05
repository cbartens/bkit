Enforced: true
Verdict: CONCERNS
Gaps: 2
Unproven: 2

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "production tier › default-branch pushes, v* tags, gh pr merge and gh release delete are production" | red | passed |
| 11 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "production tier › a bare push with an unresolved branch and --all, --mirror or --tags are production" | red | passed |
| 11 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "production tier › a push to a feature branch that tracks main is refused once" | passed-accepted | passed |
| 11 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "production tier › an empty DEFAULT_BRANCH render reads as main" | red | passed |
| 11 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "production tier › no verdict is ask unless production, chat and a prompting host" | red | passed |
| 11 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "production — Claude Code asks only in a direct chat" | red | passed |
| 11 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "production — Cursor asks only in a direct chat" | red | passed |
| 11 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "production — Codex, OpenCode and Antigravity deny with the advice to use a host that can prompt" | red | passed |
| 11 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "T6 — guardrails.cjs installed mirror is its rendered template" | red | passed |
| 12 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "consumer rules › bkit.guard production and refuseOnce join their tiers and the stricter tier wins" | red | passed |
| 12 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "consumer rules › a malformed bkit.guard falls back to the shipped tiers" | passed-accepted | passed |
| 12 | `.bkit/core/engine/shared/settings.test.ts` "readBkitConfig › reads bkit.guard and reports a malformed value" | missing | not passed |
| 12 | `.bkit/core/engine/checks/before/repo.test.ts` "detectInvalidGuardConfig › reports bkit-guard-invalid with its fix" | missing | not passed |
| 13 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "edit tiers › a live hook or permission file edit is a hard deny on all five hosts" | red | passed |
| 13 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file" | passed-accepted | passed |
| 13 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "edit tiers › a ledger hand edit is a hard deny" | red | passed |
| 13 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "edit tiers › a .github/workflows edit is refused once, then runs" | red | passed |
| 13 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "edit tiers › a write outside the repo is refused once" | red | passed |
| 13 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other" | red | passed |
| 13 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "edit tiers › a shell redirect into a ledger file is a hard deny" | red | passed |

## Gaps

- Task 12 `not-green` — the named test "readBkitConfig › reads bkit.guard and reports a malformed value" did not run; the report holds "readBkitConfig > defaults every key without package.json, without a bkit key, or with unparseable JSON", "readBkitConfig > reads each key", "readBkitConfig > reads tracker.default github", "readBkitConfig > reads tracker.default linear", "readBkitConfig > reads tracker.default jira", … — Fixable: true — log: TASK 12: `.bkit/core/engine/shared/settings.test.ts` `readBkitConfig › reads bkit.guard and reports a malformed value` — not-green — Fixable: true
- Task 12 `not-green` — the named test "detectInvalidGuardConfig › reports bkit-guard-invalid with its fix" did not run; the report holds "detectNoPackageJson > returns finding when package.json is absent", "detectNoPackageJson > returns null when package.json exists", "detectMalformedPackageJson > returns finding when package.json contains invalid JSON", "detectMalformedPackageJson > returns null when package.json is valid JSON", "detectMalformedPackageJson > returns null when package.json is absent (no-package-json fires instead)", … — Fixable: true — log: TASK 12: `.bkit/core/engine/checks/before/repo.test.ts` `detectInvalidGuardConfig › reports bkit-guard-invalid with its fix` — not-green — Fixable: true

## Already landed

- Task 11 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "production tier › a push to a feature branch that tracks main is refused once" — passed at the group's red, and the tests step accepted it: the current `git-push` row already refuses every push once, whatever its upstream; the test guards the over-match the production rows could add; no red is due
- Task 12 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "consumer rules › a malformed bkit.guard falls back to the shipped tiers" — passed at the group's red, and the tests step accepted it: no code reads `bkit.guard` yet, so the shipped tiers already apply; the test guards the new reader against throwing or weakening a shipped tier; no red is due
- Task 13 `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file" — passed at the group's red, and the tests step accepted it: no edit tier exists yet, so these paths already get only the checklist; the test guards `editTier` against a substring or basename match; no red is due

## Unproven

- Task 12 `.bkit/core/engine/shared/settings.test.ts` "readBkitConfig › reads bkit.guard and reports a malformed value" — the tests step left it as `missing`, not red; the owner answers it at the end of the build
- Task 12 `.bkit/core/engine/checks/before/repo.test.ts` "detectInvalidGuardConfig › reports bkit-guard-invalid with its fix" — the tests step left it as `missing`, not red; the owner answers it at the end of the build

## Runner output — `.bkit/core/engine/shared/settings.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/shared/settings.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead

 ✓ .bkit/core/engine/shared/settings.test.ts (40 tests) 51ms

 Test Files  1 passed (1)
      Tests  40 passed (40)
   Start at  11:56:58
   Duration  192ms (tests 48%, setup 27%, transform 14%, import 9%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-4t3J0q/junit.xml
```

## Runner output — `.bkit/core/engine/checks/before/repo.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/before/repo.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead

 ✓ .bkit/core/engine/checks/before/repo.test.ts (30 tests) 33ms

 Test Files  1 passed (1)
      Tests  30 passed (30)
   Start at  11:56:59
   Duration  175ms (tests 37%, setup 32%, transform 16%, import 13%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-zvbTlH/junit.xml
```
