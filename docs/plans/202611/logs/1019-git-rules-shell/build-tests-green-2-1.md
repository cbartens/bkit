Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 5

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1019-git-rules-shell-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git reset HEAD~1 --soft` (a soft reset moves another agent's work) — all five hosts" | no row | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git stash list` (every stash form asks) — all five hosts" | no row | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git push origin dev` (a plain push needs the human's approval) — all five hosts" | no row | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git push --force-with-lease origin feat` (a lease push is still a push) — all five hosts" | no row | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "a force push stays denied while a plain push and a lease push ask — all five hosts" | red | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "Cursor and Antigravity ask on reset, stash and push in their own payload forms" | red | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "workflow forms of bkit branches push stay allowed on all five hosts while a raw git push asks" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "asks on git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push" | red | passed |
| 2 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "the rendered config ends on ask for a plain push, deny for a force push and ask for a lease push" | red | passed |
| 2 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "an old consumer config holding the lease allow value gives the same three verdicts after the merge" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "hands the ask tier to Antigravity's own approval prompt" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the ask advice names the rules section and no PROHIBITED list on Codex, Cursor and Antigravity" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the Codex hook holds an ask-tier command once with the advice and lets the identical retry pass" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "after a retry passes, a different ask-tier command is held again on Codex" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the Codex hook still denies a force push on every call" | passed-accepted | passed |
| 4 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the Codex hook keeps an .env read advisory" | passed-accepted | passed |
| 4 | `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git push origin dev` (a plain push needs the human's approval) — all five hosts" | no row | passed |

## Gaps

None.

## Already landed

- Task 4 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the Codex hook still denies a force push on every call" — passed at the group's red, and the tests step accepted it: the deny tier already denies on every call; this test pins it so the hold-once change cannot weaken it; no red is due
- Task 4 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the Codex hook keeps an .env read advisory" — passed at the group's red, and the tests step accepted it: the secret tier already emits additionalContext; this test pins it so the hold-once change cannot deny it; no red is due

## Unproven

- Task 2 `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git reset HEAD~1 --soft` (a soft reset moves another agent's work) — all five hosts" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 2 `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git stash list` (every stash form asks) — all five hosts" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 2 `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git push origin dev` (a plain push needs the human's approval) — all five hosts" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 2 `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git push --force-with-lease origin feat` (a lease push is still a push) — all five hosts" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 4 `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git push origin dev` (a plain push needs the human's approval) — all five hosts" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
