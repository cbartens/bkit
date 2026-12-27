Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1290-guard-hooks-refused-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 2 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "a secret-file read is never logged as read" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "the identical .env retry passes guardrails and ReadGuard" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` "plan-mode write under ~/.claude/plans is not held" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "each host exempts only its own plan file" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` "a subagent's first cat .env is held after the parent's hold" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "a Codex subagent's read log is separate from its parent's" | passed-accepted | passed |
| 4 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "a Codex subagent gets its own first-edit checklist" | passed-accepted | passed |
| 5 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "a subagent's first cat .env is held after the parent's hold" | missing | not passed |

## Gaps

- Task 5 `not-green` — the named test "a subagent's first cat .env is held after the parent's hold" did not run; the report holds "cursor guardrails.cjs — shell > denies git push --force and --force-with-lease", "cursor guardrails.cjs — shell > refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", "cursor guardrails.cjs — shell > denies rm -rf / and denies git reset --hard while work could be lost", "cursor guardrails.cjs — shell > allows ordinary commands", "cursor guardrails.cjs — shell > denies a force-push hidden as `git -C ../other push --force` (global -C option before the subcommand)", … — Fixable: true — log: TASK 5: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `a subagent's first cat .env is held after the parent's hold` — not-green — Fixable: true

## Already landed

- Task 4 `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "a Codex subagent's read log is separate from its parent's" — passed at the group's red, and the tests step accepted it: .bkit/core/.codex/hooks/bkit-readguard.cjs already keys the read log by (session_id, agent_id) when present, so it passes before the code step; its header comment is the only stale part; no red is due
- Task 4 `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "a Codex subagent gets its own first-edit checklist" — passed at the group's red, and the tests step accepted it: .bkit/core/.codex/hooks/bkit-gateguard.cjs:90 already uses dedupKey(payload.session_id, payload.agent_id), so it passes before the code step; no red is due

## Unproven

- Task 5 `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "a subagent's first cat .env is held after the parent's hold" — the tests step left it as `missing`, not red; the owner answers it at the end of the build

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`

```
     ✓ grep for a quoted rm -rf pattern is allowed 316ms
     ✓ a force push inside dollar-parentheses in quotes is refused 377ms
     ✓ a force push inside bash -c is refused 331ms
     ✓ a force push behind timeout, env and nice is refused 623ms
     ✓ a heredoc body of data is allowed and a heredoc fed to bash is judged 619ms
     ✓ a command over 256 KiB is cut on a character boundary 453ms
   ✓ cursor guardrails.cjs — deny, ask and secret rules read parsed words (7)
     ✓ rm -rf of root or home is refused and of a project path is allowed 2998ms
     ✓ chmod -R 777 / is refused 1551ms
     ✓ sudo as a program or wrapper is denied and sudo in a quote is not 1196ms
     ✓ bkit tests jump is refused once on every host 1926ms
     ✓ BKIT_PUSH_FAST=1 is refused once on every host, and text that names it is not 2599ms
     ✓ cat of an env file asks and a grep for the word env in docs does not 540ms
     ✓ a stdin redirect from an env file asks 433ms
   ✓ cursor guardrails.cjs — shell reads of secret files (23)
     ✓ refuses once curl/wget to unknown hosts; allows tooling hosts from shipped list 487ms
     ✓ matches the URL HOST, not a substring of the command 432ms
     ✓ reads hosts from the words of the parsed curl or wget only 572ms
     ✓ allows subdomains of an allowlisted apex but not lookalikes 418ms
   ✓ cursor guardrails.cjs — read (1)
     ✓ denies private-key reads and refuses .env once 518ms
   ✓ cursor guardrails.cjs — shell edit advice for known writers (19)
     ✓ each known writer warns and names its target 5224ms
     ✓ a known writer with a variable target warns without a file name 1293ms
     ✓ node and python script runs are silent 1403ms
     ✓ prettier --check and git checkout -b are silent 1755ms
     ✓ judges the commands that run, not quoted text or heredoc data 1512ms
     ✓ treats stdout-carrying fd redirects as edits 370ms
     ✓ resolves targets against literal working directories without guessing 1018ms
     ✓ stops analysis at each internal bound 697ms
     ✓ redirects under /private/tmp outside the workspace root are silent 564ms
   ✓ T6 — guardrails.cjs installed mirror is its rendered template (6)
     ✓ T6 — guardrails.cjs installed mirror is its rendered template 335ms

 Test Files  1 passed (1)
      Tests  131 passed (131)
   Start at  19:55:15
   Duration  44.29s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-NGmIKs/junit.xml
```
