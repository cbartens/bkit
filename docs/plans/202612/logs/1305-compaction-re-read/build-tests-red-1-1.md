Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1305-compaction-re-read-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "the post-compaction constant names the workflow file and the run record with no run-specific value" | red | failure: expected '[bkit] Your context was just summaris…' to contain 'carry on from there without first run…' |
| 5 | `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` "under /bin/bash a Claude compaction sends the whole fixed message as one JSON document" | red | failure: expected '[bkit] Your context was just summaris…' to contain 'carry on from there without first run…' |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1305-compaction-re-read
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1305-compaction-re-read
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1305-compaction-re-read

 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts (30 tests | 1 failed) 2259ms
   ✓ opencode plugin — the rules-read advisory (9)
     ✓ opencode plugin appends the rules advisory to the first tool result 26ms
     ✓ opencode plugin appends nothing on the second call in the same session 2ms
     ✓ opencode plugin fails open on a malformed hook input 2ms
     ✓ opencode plugin keeps the advisory for the next call when the first result is missing 2ms
     ✓ the 1.x driver delivers the same advisory once per session 2ms
     ✓ the 1.x driver keeps the advisory when the first output is not an object 1ms
     ✓ opencode plugin advises once per session when no state dir can be written 3ms
     ✓ opencode bkit-rules re-arms post-compaction advisory for v2.6.5 compaction events 14ms
     ✓ opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended 13ms
   ✓ codex hook — the rules-read advisory (5)
     ✓ codex hook writes the rules advisory as additionalContext once per session 98ms
     ✓ codex hook fails open on an empty payload 46ms
     ✓ an unknown session id still yields the advisory once and never throws 96ms
     ✓ an unwritable state dir returns the advisory once per session, not on every call 242ms
     ✓ codex bkit-rules.cjs emits compact advisory on SessionStart source compact and startup advisory otherwise 150ms
   ✓ antigravity hook — the rules-read advisory (3)
     ✓ antigravity hook injects systemMessage once on SessionStart and suppresses repeat / PreToolUse 159ms
     ✓ antigravity hook falls back to deny-once on PreToolUse when SessionStart has not run 115ms
     ✓ the antigravity retry store never persists a raw command line 107ms
   ✓ every rendered advisory hook (1)
     ✓ every rendered advisory hook names .agents/rules.md and not AGENTS.md 106ms
   ❯ the shared rules-read advisory (4)
     ✓ the shared advisory names .agents/rules.md and not AGENTS.md 1ms
     ✓ the shell part and the JS part hold the byte-identical advisory string 0ms
     ✓ RULES_COMPACT_ADVISORY matches BKIT_RULES_COMPACT_ADVISORY in preflight-rules.sh byte for byte 0ms
     × the post-compaction constant names the workflow file and the run record with no run-specific value 8ms
   ✓ group 2 — post-compaction advisory resilience and state-dir hardening (3)
     ✓ delivers compact advisory once when an existing session state file cannot be overwritten 21ms
     ✓ refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks 208ms
     ✓ opencode bkit-rules.js fails open on null v1 event payload and rejecting v2 event.subscribe 11ms
   ✓ group 4 — non-POSIX rules advisory state persistence (2)
     ✓ persists rules advisory state across invocations on non-POSIX platforms without process.getuid and synthetic 0o777 dir mode 4ms
     ✓ tightens a pre-existing 0o775 uid-owned state dir to 0o700 and persists state across calls while rejecting 0o777 158ms
   ✓ session-start host records (3)
     ✓ each host's session-start hook records its host for its session id in the state dir 202ms
     ✓ a hook that cannot write its host record still emits the advisory and exits 0 390ms
     ✓ a consumer driver that names no host still records its host from the managed block 59ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts > the shared rules-read advisory > the post-compaction constant names the workflow file and the run record with no run-specific value
AssertionError: expected '[bkit] Your context was just summaris…' to contain 'carry on from there without first run…'

Expected: "carry on from there without first running Steps 1-2 again"
Received: "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it."

 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:799:24
    797|       "in the manager notes for /bkit-manage",
    798|     ]) {
    799|       expect(advisory).toContain(phrase);
       |                        ^
    800|     }
    801|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 29 passed (30)
   Start at  02:16:49
   Duration  2.65s (tests 97%, setup 1%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-76Tny5/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1305-compaction-re-read
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1305-compaction-re-read
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1305-compaction-re-read

 ❯ .bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts (30 tests | 1 failed) 27807ms
   ✓ BAR-186 — Claude SessionStart preflight.sh runtime behaviour (4)
     ✓ emits the rules advisory on a Claude IDE session 22ms
     ✓ a cloud session prints one JSON document carrying the advisory and the Linear guard result 153ms
     ✓ missing BKIT_LINEAR_API_KEY hard-stops when LINEAR_ISSUE_ID is present (regression guard) 146ms
     ✓ a context carrying a control character still yields one parseable JSON document 148ms
   ✓ Claude SessionStart preflight.sh — Jira session without an issue (2)
     ✓ a Jira session (token set, no LINEAR_ISSUE_ID) emits the advisory and exits 0 21ms
     ✓ neither generated hook reads the Jira token or calls Atlassian 1ms
   ✓ Cursor sessionStart preflight.sh runtime behaviour (4)
     ✓ a Cursor session emits the advisory without python3 and exits 0 24ms
     ✓ a background agent without BKIT_LINEAR_API_KEY hard-stops in Cursor's shape 193ms
     ✓ a background agent with a key but no LINEAR_ISSUE_ID hard-stops 196ms
     ✓ a background agent with no tracker gets the advisory and no warning 189ms
   ❯ preflight.sh — the rules-read advisory (4)
     ✓ names .agents/rules.md and never AGENTS.md 47ms
     ✓ a Claude session that restarts after a compaction is told to read the rules again 64ms
     ✓ every other session start keeps the startup advisory, word for word 98ms
     × under /bin/bash a Claude compaction sends the whole fixed message as one JSON document 30ms
   ✓ preflight.sh — generated from one tracker guard (1)
     ✓ both generated hooks carry the shared guard verbatim and never call bkit 1ms
   ✓ BAR-186 — SessionStart preflight.sh source-level checks (1)
     ✓ brew-bin loop is wrapped in a Darwin OS gate 0ms
   ✓ preflight-tracker.sh — GitHub tracker (5)
     ✓ github issue without bkit:auto stops the Cursor background session 580ms
     ✓ github closed issue stops the session and an open labelled one passes 1052ms
     ✓ github read failure stops the session naming the tracker and the reason 447ms
     ✓ github read failure stops the session naming the tracker and the reason 180ms
     ✓ a GITHUB_ISSUE_ID that is not digits stops the session before any API call 184ms
   ✓ preflight-tracker.sh — unknown tracker name (1)
     ✓ a mistyped bkit.tracker.default stops the session naming the value and the valid names 180ms
   ✓ preflight-tracker.sh — Linear tracker by state category (1)
     ✓ linear completed state renamed Shipped stops the session 608ms
   ✓ preflight-tracker.sh — Jira and session issue sources (6)
     ✓ jira terminal issue stops the Cursor background session 1035ms
     ✓ jira session without node_modules/.bin/bkit stops naming the missing bin 213ms
     ✓ jira fetch %s stops the session naming the tracker and the reason 20585ms
     ✓ %s session with no issue id records bkit:auto not verified and exits 0 404ms
     ✓ Claude session carrying GITHUB_ISSUE_ID runs the tracker guard 537ms
     ✓ unset tracker without LINEAR_ISSUE_ID adds advisory context and exits 0 369ms
   ✓ preflight-tracker.sh — one shared part (1)
     ✓ generated Claude and Cursor hooks carry the one preflight-tracker.sh part 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts > preflight.sh — the rules-read advisory > under /bin/bash a Claude compaction sends the whole fixed message as one JSON document
AssertionError: expected '[bkit] Your context was just summaris…' to contain 'carry on from there without first run…'

Expected: "carry on from there without first running Steps 1-2 again"
Received: "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it."

 ❯ .bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts:227:21
    225|     expect(result.stdout.trim().split("\n")).toHaveLength(1);
    226|     const compact = emittedContext(result.stdout);
    227|     expect(compact).toContain("carry on from there without first runni…
       |                     ^
    228|     expect(compact).toBe(
    229|       "[bkit] Your context was just summarised, so your earlier read o…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 29 passed (30)
   Start at  02:16:53
   Duration  28.20s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-QWNYHN/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
