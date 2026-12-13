Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1208-record-each-workflow-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a Codex run started from a Claude Code shell is codex: the nearest host process wins and the inherited CLAUDE_CODE_SESSION_ID is ignored" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a Cursor or OpenCode run launched by bkit cursor or bkit opencode from a Claude Code shell is recorded as that host with its own chat id" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "each host's chat id comes from its own variable" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "no hook record, no host program and no variable gives platform unknown" | red | passed |
| 6 | `.bkit/core/engine/commands/lib.test.ts` "readAncestry lists ancestor names nearest first and is empty when ps fails" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start writes a session row with platform unknown when no host is found" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a run resumed in another host gets a second session row naming that host" | red | passed |
| 7 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "each host's session-start hook records its host for its session id in the state dir" | red | passed |
| 7 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "a hook that cannot write its host record still emits the advisory and exits 0" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a hook record confirms only the chat-id variable of the host and id it names" | red | passed |
| 8 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validate accepts outcome.models entries and refuses an unknown role or source" | red | passed |
| 8 | `.bkit/core/engine/render/models.test.ts` "configuredModel reads each host's installed agent model and effort, and returns null for a missing or unreadable file without exiting" | red | passed |
| 8 | `.bkit/core/engine/render/models.test.ts` "configuredModel reads OpenCode variant and Codex model_reasoning_effort as the effort" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a chat found only by repo, issue and time is marked matched" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "two runs in one status file each record their own host in outcome.models" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "an unreadable chat file never fails the close and the outcome row is still written" | red | passed |
| 10 | `.bkit/core/engine/commands/analysis.test.ts` "computeRunFigures lists one host row per run from outcome.models and none when no row has models" | red | passed |
| 10 | `.bkit/core/engine/commands/stats.test.ts` "renderStatsMarkdown shows host, model and effort per run" | red | not passed |

## Gaps

- Task 10 `not-green` — "renderStatsMarkdown shows host, model and effort per run" failure: expected '| build | 1 |' to match /^\| build \| [^|]*aaaaaaa[^|]* \| cod…/ — Fixable: true — log: TASK 10: `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown shows host, model and effort per run` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/stats.test.ts`

```
     ✓ shows each agent type's context peak against the 160000-token cap 2ms
     × renderStatsMarkdown shows host, model and effort per run 21ms
     ✓ says there is no context data when no outcome row records any 2ms
     ✓ renders post-compaction rules re-reads counts and rate when compactions are recorded 2ms
     ✓ reports a direct chat's outcome rows in their own section, never in the workflow figures 2ms
     ✓ says a direct chat wrote no run rows when none exist 1ms
     ✓ says there are no rows yet when the ledger is missing 1ms
     ✓ never reads harvest/ 1ms
     ✓ writes .bkit/stats.md, and the same ledgers give the same file 3ms
     ✓ opens with a rules box that marks the file generated 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/stats.test.ts > bkit stats > renderStatsMarkdown shows host, model and effort per run
AssertionError: expected '| build | 1 |' to match /^\| build \| [^|]*aaaaaaa[^|]* \| cod…/

- Expected:
/^\| build \| [^|]*aaaaaaa[^|]* \| codex \| gpt-6\.1 \| high \| read \|$/

+ Received:
"| build | 1 |"

 ❯ .bkit/core/engine/commands/stats.test.ts:200:22
    198|     const buildRow = lines.find((l) => l.startsWith("| build |"));
    199|     expect(buildRow, md).toBeDefined();
    200|     expect(buildRow).toMatch(
       |                      ^
    201|       /^\| build \| [^|]*aaaaaaa[^|]* \| codex \| gpt-6\.1 \| high \| …
    202|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 13 passed (14)
   Start at  18:27:44
   Duration  798ms (import 43%, transform 36%, tests 10%, setup 10%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-F6TOZR/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
