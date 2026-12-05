Enforced: true
Verdict: null
Gaps: 4
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "refuse-once tier › recoverable git commands are refused once" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "refuse-once tier › global installs, global git config, shared-stack commands and broad kills are refused once" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "allow tier › git stash list and show are allowed anywhere" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "allow tier › a bkit [skip ci] commit is not refused" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "chained and wrapped forms keep their tier" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "a command past the analysis limit is a hard deny with split advice" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "a command past the parse deadline is refused once" | red | passed |
| 5 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "refuse once — Claude Code refuses, then runs the identical retry" | red | passed |
| 5 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "refuse once — Codex refuses through adviseOnceDelivery, then runs the identical retry" | red | passed |
| 5 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "refuse once — Cursor refuses, then runs the identical retry" | red | passed |
| 5 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "refuse once — Antigravity refuses, then runs the identical retry" | red | passed |
| 5 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "refuse once — OpenCode refuses through the shared store, then runs the identical retry" | red | passed |
| 5 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "bkit tests jump is refused once on every host" | red | passed |
| 5 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "a command the lexer cannot fully analyse is a hard deny on every host" | red | passed |
| 6 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "fetch tier › curl to an off-allowlist host is refused once" | red | passed |
| 6 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "secret tier › sending a .env file off the machine is a hard deny" | red | passed |
| 6 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "secret tier › a shell read of a .env file is refused once" | red | passed |
| 6 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "secret tier › a private-key content read is a hard deny on every host" | red | passed |
| 6 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the installed Claude hook hard-denies env-wrapped git reset --hard and refuses cat .env once" | red | passed |
| 6 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers" | red | passed |
| 6 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers" | red | passed |
| 6 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts" | red | passed |
| 6 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "private-key shell reads are a hard deny on all five hosts" | red | passed |
| 6 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the Codex hook refuses an .env read once" | red | passed |

## Gaps

- Task 4 `delete-still-referenced` — DELETE `gitAskRule` in `.bkit/core/hooks/guardrails-tiers.js` is still referenced: `docs/plans/202611/1019-git-rules-shell-plan.md:140`, `docs/plans/202611/1019-git-rules-shell-plan.md:158`, `docs/plans/202611/1019-git-rules-shell-plan.md:248`, `docs/plans/202611/logs/1019-git-rules-shell/build-brief-2-1.md:66`, `docs/plans/202611/logs/1019-git-rules-shell/build-brief-tests-2-1.md:66`, and 21 more — Fixable: null — log: TASK 4: delete-still-referenced — Fixable: null
- Task 4 `delete-still-referenced` — DELETE `shellAskRule` in `.bkit/core/hooks/guardrails-tiers.js` is still referenced: `docs/plans/202611/logs/1019-git-rules-shell/build-diff-3-1.md:2386`, `docs/plans/202611/logs/1019-git-rules-shell/build-diff-3-1.md:2404`, `tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt:1979`, `tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt:1997` — Fixable: null — log: TASK 4: delete-still-referenced — Fixable: null
- Task 4 `delete-still-referenced` — DELETE `askRule` in `.bkit/core/hooks/guardrails-tiers.js` is still referenced: `docs/plans/202611/916-tests-lock-waiting-plan.md:344`, `docs/plans/202611/916-tests-lock-waiting-plan.md:435`, `docs/plans/202611/916-tests-lock-waiting-plan.md:818`, `docs/plans/202611/logs/1019-git-rules-shell/build-diff-3-1.md:2401`, `docs/plans/202611/logs/1019-git-rules-shell/build-diff-3-1.md:2673`, and 43 more — Fixable: null — log: TASK 4: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `ocPendingHolds` in `.bkit/core/.opencode/plugin/bkit-guardrails.js` is still referenced: `docs/deferrals.jsonl:554` — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
