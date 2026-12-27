Enforced: true
Red: 13
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1369-step-15-automatic-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` "registers bkit-build-test-proof in § Models with xhigh effort and 100 maxTurns" | red | failure: expected false to be true // Object.is equality |
| 6 | `.bkit/core/engine/render/models.test.ts` "pairs all 28 Opus roles with Astra and all 13 Sonnet roles with Sol" | red | failure: expected [ 'gpt-6.3-astra', …(26) ] to have a length of 28 but got 27 |
| 6 | `.bkit/core/engine/render/hosts.test.ts` "no shipped bkit prompt source contains autoCompactWindow" | red | failure: expected [ 'bkit-audit-generate.md', …(39) ] to have a length of 41 but got 40 |
| 7 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Step 15 wires bkit tests replay, @bkit-build-test-proof untrusted context, single retry, and build-test-proof steps finish" | red | failure: expected [ { …(4) }, { …(4) }, { …(3) }, …(19) ] to deep equally contain { step: 'build-test-proof', …(3) } |
| 7 | `.bkit/core/engine/checks/status-holes.test.ts` "recognizes conditional build-test-proof step including post-replay Decision Pause before build-summary" | red | failure: expected [ 'build-branch-sync', …(21) ] to include 'build-test-proof' |
| 7 | `.bkit/core/engine/audits/workflows/untrusted-fence.test.ts` "bkit-build.md names build-unproven-evidence untrusted input on the Context: line above Read:" | red | failure: no build-unproven-evidence- Read: line found in .bkit/core/workflows/bkit-build.md: expected 0 to be greater than 0 |
| 8 | `.bkit/core/engine/commands/workflow/summary.test.ts` "renders side-by-side Test Proofs table when test-proof rows exist and omits it on clean builds" | red | failure: expected 'Verdict: PASS\nFailures: 0\n<!-- verd…' to contain '## Test Proofs\n' |
| 9 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "computes outcome.build.testProof counters from test-replay-receipt and test-proof rows" | red | failure: expected { verify: [], gapsRemediate: [], …(3) } to match object { testProof: { …(12) } } (5 matching properties omitted from actual) |
| 9 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "counts load-high tests-replay test-span waitMinutes and giveUps in outcome.testsLock" | red | failure: expected { slots: 2, heldMinutes: 1, …(2) } to deeply equal { slots: 2, heldMinutes: 1, …(2) } |
| 9 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validates outcome.build.testProof counters and rejects unknown replaySkippedByReason keys" | red | failure: expected true to be false // Object.is equality |
| 9 | `.bkit/core/engine/commands/analysis.test.ts` "aggregates and surfaces outcome.build.testProof counters in bkit stats output" | red | failure: expected { outcomes: 2, compliance: +0, …(14) } to match object { testProof: { runs: 2, …(12) } } (74 matching properties omitted from actual) |
| 10 | `scripts/harvest/bkit-harvest.test.mjs` "validates outcome.build.testProof telemetry rows and rejects unknown replaySkippedByReason keys in harvest" | red | failure: Expected values to be strictly equal: true !== false |
| 10 | `scripts/harvest/bkit-harvest.test.mjs` "surfaces outcome.build.testProof counters in harvest stats report" | red | failure: The input did not match the regular expression /test[- ]?proof/i. Input: '# Harvest stats\n' + '\n' + "Generated 2026-10-20 01:00 UTC from 1 chats (2026-10-19 to 2026-10-19) by `scripts/harvest/bkit-harvest.mjs`, across every repo. Each repo's own report is its `.bkit/stats.md` (`bkit stats`). This file is local and gitignored, like all of `harvest/`: it shows the repo names and issue numbers that `harvest/stats.jsonl` stores only as fingerprints.\n" + '\n' + '- A **chat** is one session in one host (Claude Code, Codex, opencode, Cursor, Antigravity) plus all its subagents. **Tokens read** is the context sent on each turn, added up over every turn. Cursor records no token counts: its chats count everywhere except in token medians.\n' + '- **Workflow run**: a `/bkit-*` command ran in the chat. **Workbench**: a workflow chat where non-bkit subagents outnumber bkit ones (reused by hand afterwards); left out of the workflow medians. **bkit agents only**: bkit subagents ran but no `/bkit-*` command. **Other**: no bkit at all; medians use chats of 20 turns or more.\n' + "- **Turns** are model calls. Output tokens are not shown: Claude Code's subagent transcripts record them about 12 times too low. **Written, est.** is the text, thinking and tool input the model wrote, at 4 characters a token.\n" + "- Tokens read come in three types. **Fresh input** was sent without the cache. **Cache written** was sent and stored in the cache. **Cache read** came out of the cache. On a subscription these cost nothing extra, so the report shows tokens, not dollars; the cache-read share says how much of each turn's context the host reused.\n" + '- **Run** rows come from the run logs (`docs/plans/<month>/logs/<feature>/status.jsonl`) of every repo a chat ran in: one row per workflow run, with its steps, verify rounds, challenge findings and plan shape.\n' + '\n' + '## Week by week\n' + '\n' + '\| Week \| bkit versions in use \| Chats \| Workflow runs \| Workbench \| bkit agents only \| Other \| Tokens read, M \| Workflow run median, M \| Other median, M \| Compactions \|\n' + '\| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \|\n' + '\| 2026-W43 (2026-10-19) \| widget-alpha 6.3.0 \| 1 \| 1 \| 0 \| 0 \| 0 \| 0.0 \| 0.0 \| - \| 0 \|\n' + '\n' + '### Workflow runs by week\n' + '\n' + 'Each cell: runs · median tokens read, M.\n' + '\n' + '\| Week \| build \|\n' + '\| --- \| --- \|\n' + '\| 2026-W43 (2026-10-19) \| 1 · 0.0 \|\n' + '\n' + '### Tokens by type, by week\n' + '\n' + 'All chats with token counts. M = millions of tokens.\n' + '\n' + "\| Week \| Tokens read, M \| Fresh input, M \| Cache written, M \| Cache read, M \| Cache-read share \| Workflow runs' cache-read share \| Written, est. M \|\n" + '\| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \|\n' + '\| 2026-W43 (2026-10-19) \| 0.0 \| 0.0 \| 0.0 \| 0.0 \| 0% \| 0% \| 0.0 \|\n' + '\n' + '## By bkit version\n' + '\n' + "Workflow runs only. The version is the one installed in the chat's repo when the chat started.\n" + '\n' + '\| bkit version \| Workflow \| Runs \| Tokens read median, M \| p90, M \| Fresh input median, M \| Cache-read share \| Turns median \| Subagents median \| Orchestrator share \| Compactions per run \| Abort handovers \|\n' + '\| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \|\n' + '\| 6.3.0 \| build \| 1 \| 0.0 \| 0.0 \| 0.0 \| 0% \| 1 \| 0 \| 100% \| 0.0 \| 0 \|\n' + '\n' + '## By platform\n' + '\n' + 'The host the chat ran in. Each cell in the weekly table: chats · tokens read, M.\n' + '\n' + '\| Platform \| Chats \| Workflow runs \| Other \| Tokens read, M \| Workflow run median, M \| Host versions \| Chats without token counts \|\n' + '\| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \|\n' + '\| claude-code \| 1 \| 1 \| 0 \| 0.0 \| 0.0 \| - \| 0 \|\n' + '\n' + '## By model\n' + '\n' + 'Every turn counted under the model that answered it, subagents included. One row per model; **As named** lists how each host spells it.\n' + '\n' + '_none yet_\n' + '\n' + '## Where workflow tokens go\n' + '\n' + 'Workflow runs, all weeks, summed per agent type.\n' + '\n' + '### build (1 runs)\n' + '\n' + '\| Agent \| Share \| Agents \| Turns \|\n' + '\| --- \| --- \| --- \| --- \|\n' + '\| main session \| 100% \| 1 \| 1 \|\n' + '\n' + '## Agents\n' + '\n' + "Every bkit agent type across all chats, plus the main session of workflow runs. **Over 120k / 200k**: agents whose largest turn sent at least that much context (from the stored peaks; the lines are this report's choice). **Turn-10 context**: median context an agent sent on its 10th model call (agents with fewer calls left out). **Plan reads**: reads of a plan file, whole / a line range. Tool columns are calls per agent: **grep** = Grep tool + `grep`/`rg`, **sed / cat** = those shell reads, **find / ls** = Glob + those shell lists, **tests** = test-runner commands, **Serena** = Serena MCP calls.\n" + '\n' + '\| Agent \| Agents \| Tokens read per agent, M \| Cache-read share \| Turns per agent \| Peak context, k \| Over 120k \| Over 200k \| Turn-10 context, k \| Plan reads \| Compactions \| Read \| Edit \| grep \| sed / cat \| find / ls \| tests \| Serena \|\n' + '\| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \|\n' + '\| main session (workflow runs) \| 1 \| 0.00 \| 0% \| 1 \| 0 \| 0 \| 0 \| - \| 0 / 0 \| 0 \| - \| - \| - \| - \| - \| - \| - \|\n' + '\n' + '## By feature\n' + '\n' + "One row per issue: every workflow run in its run logs and every chat that ran a `/bkit-*` command for it. **Tasks** come from the plan run. **Code lines** and **test lines** are lines added plus deleted by the build and debug runs' own commits, from git: each run's first to last commit, cut at every dev merge so merged-in work is left out; plans, run logs and ledgers are left out too. **Active minutes**: time inside the issue's chats with no gap over 5 minutes between events; a gap is a human wait or an idle session. **M per 100 lines**: `-` under 100 code and test lines. **Verify FAIL rounds**: build verify rounds that ended `FAIL`. **Debug after ship**: debug runs for the same issue that started after its ship run ended; a debug run filed under another issue is not counted.\n" + '\n' + '_none yet_\n' + '\n' + '## Workflow runs, from the run logs\n' + '\n' + 'Every run is listed; one whose log changed within the settle window is **open**: counted here, left out of the medians. **Ending**: `done` / `failed` from its last end row; `close-failed` = the work wrote `workflow-done` and only the close after it failed, or its last close found CI never started (a later close that started CI → `done`); with no end row, `decision-pause` when its `build-decision-*.md` is still `Status: OPEN`, else `stopped`; `held` = the last `workflow-done` row says `ending: held` (a local build that published nothing). **Close CI not started**: closes, counted one by one, whose `ciDispatch` found CI never started, by reason.\n' + '\n' + '_none yet_\n' + '\n' + '### Tokens and owner waits per run\n' + '\n' + "The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.\n" + '\n' + '_none yet_\n' + '\n' + '### Build verify loop\n' + '\n' + "**Verify rounds**: per group (an old run's: per sub-plan), each round's verdict and failure count (`P` PASS, `C` CONCERNS, `F` FAIL). **Test-order gaps**: per round, in the same order, `no-red`, `late-red` and the like in the round's report (`-` = report not read); a later build of the same feature overwrites the reports, so an earlier build has them only for files last written during that build. **Gaps fixes**: gaps-remediate rounds by strategy. **Findings** are the reconciled challenge's, by severity (critical / high / medium / low), next to the code and test lines the build's own commits changed.\n" + '\n' + '_none yet_\n' + '\n' + '### Plan shape\n' + '\n' + "Measured on the plan the run closed with: its last version, by group; an old-format run's sub-plans when split. **Tests** and **test files** are per task, median / p90 / max, from each task's `TEST FIRST` entries (`-` = a task without that field); **at each count** = `count:tasks`. No limit is applied: the rows keep every task's numbers. **Complexity** (old-format runs) is the check's own verdict; **Check's reason** quotes its `Session Fit Estimate` from the report on this machine.\n" + '\n' + '_none yet_\n' + '\n' + '### Minutes per step\n' + '\n' + "A step's minutes run from the status row before it to its own, so they include waiting. **Active** is the part of that time inside the issue's chats' active spans (no gap over 5 minutes between events); runs with no counted chat have none. Shares and order use active minutes. Steps that ran more than once in a run (task reds, verify rounds) are summed per run first. Open runs are left out.\n" + '\n' + '## Recent bkit chats and their links\n' + '\n' + '**exact**: the chat printed the `parentSha` of these rows (`bkit workflows close`). **time**: rows from the same repo and workflow written during the chat. **issue**: other chats about the same issue. **Outcome** comes from the exact `outcome` row, or from the time-linked one when there is exactly one.\n' + '\n' + '\| Started \| Repo \| Issue \| Kind \| Workflows \| bkit version \| Tokens read, M \| exact \| time \| issue \| Outcome \|\n' + '\| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \|\n' + '\| 2026-10-19 \| widget-alpha \| - \| workflow \| build \| 6.3.0 \| 0.0 \| - \| - \| - \| - \|\n' + '\n' + '## Biggest chats, last 4 weeks\n' + '\n' + '\| Started \| Repo \| Issue \| Kind \| Tokens read, M \| Turns \| Subagents \| Peak context, k \| Compactions \| Tool errors \| Human prompts \|\n' + '\| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \| --- \|\n' + '\| 2026-10-19 \| widget-alpha \| - \| workflow \| 0.0 \| 1 \| 0 \| 0 \| 0 \| 0 \| \|\n' |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/models-table-parity.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/models-table-parity.test.ts

Found 0 warnings and 0 errors.
Finished in 176ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/models-table-parity.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/models-table-parity.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (5 tests | 1 failed) 45ms
   ❯ § Models table parity with prompt frontmatter (5)
     ✓ the Anthropic column restates every prompt's `model:` 20ms
     ✓ the Effort column restates every prompt's `effort:` 8ms
     ✓ the Max Turns column restates every prompt's `maxTurns:` 6ms
     ✓ every prompt file has a § Models row 2ms
     × registers bkit-build-test-proof in § Models with xhigh effort and 100 maxTurns 7ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/models-table-parity.test.ts > § Models table parity with prompt frontmatter > registers bkit-build-test-proof in § Models with xhigh effort and 100 maxTurns
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/workflows/models-table-parity.test.ts:84:39
     82|   it("registers bkit-build-test-proof in § Models with xhigh effort an…
     83|     const promptPath = path.join(PROMPTS_DIR, "bkit-build-test-proof.m…
     84|     expect(fs.existsSync(promptPath)).toBe(true);
       |                                       ^
     85|     expect(frontmatterField("model").get("bkit-build-test-proof")).toB…
     86|     expect(frontmatterField("effort").get("bkit-build-test-proof")).to…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
   Start at  16:54:59
   Duration  537ms (tests 39%, setup 35%, transform 14%, import 9%, worker 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-opRmz3/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/render/models.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/render/models.test.ts

Found 0 warnings and 0 errors.
Finished in 204ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/render/models.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/render/models.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/render/models.test.ts (41 tests | 1 failed) 91ms
   ❯ parseModelLookup (7)
     ✓ pairs all 27 Opus roles with Astra and all 13 Sonnet roles with Sol 7ms
     × pairs all 28 Opus roles with Astra and all 13 Sonnet roles with Sol 12ms
     ✓ parses one row per agent file in .bkit/prompts/ 2ms
     ✓ all .bkit/prompts/ files have a lookup row 7ms
     ✓ parses model lookup from inline table string 1ms
     ✓ strips backticks from model values (table cells use backtick-wrapped values) 1ms
     ✓ all parsed model values have no backticks 2ms
   ✓ parseEffortMap (5)
     ✓ parses Default | Claude | Cursor | OpenCode 0ms
     ✓ effort columns are keyed on program, not gateway 0ms
     ✓ a gateway key is rejected — the axes must not be mixed 1ms
     ✓ opencode columns ceiling out above low (never below the Default rung) 0ms
     ✓ Claude / Cursor columns are identity with Default 0ms
   ✓ buildOpencodeModelLookup — default column reader (5)
     ✓ parses one row per agent file in .bkit/prompts/ 2ms
     ✓ all .bkit/prompts/ files have an opencode model entry 6ms
     ✓ count matches parseModelLookup count (same catalog) 2ms
     ✓ parses the provider model column from inline table string 1ms
     ✓ all parsed opencode model values have no backticks 2ms
   ✓ buildOpencodeModelLookup — per-provider model resolution (9)
     ✓ openrouter: v4.1-flash-1214 opus+sonnet, glm-5.3-flash haiku, gpt-6.2-sol key gates 1ms
     ✓ openrouter: key gates are gpt-6.2-sol; kimi-k3 and frozen v4-pro slugs stay off the column 1ms
     ✓ openrouter: no Claude model is pinned in the column 3ms
     ✓ ollama (cloud): deepseek-v4.1-flash:1214 on every tier and the key gates 1ms
     ✓ every allowlisted provider ships a curated column 4ms
     ✓ openai (the Codex gateway) ships a column even though it is not an opencode provider 1ms
     ✓ unknown provider throws — no column, no substitute 0ms
     ✓ opencode-zen: curated OpenCode Zen column (opencode/<id> — models.dev built-in id) 2ms
     ✓ opencode-go: curated OpenCode Go column (deepseek-v4.1-flash / gemini-4-argon) 2ms
   ✓ model overrides (consumer-owned, below bkit:end) (7)
     ✓ parses override rows; ignores header + separator 1ms
     ✓ ignores override rows inside the managed block (only below bkit:end counts) 1ms
     ✓ a bkit:end quoted in prose inside the managed block does not open the override region 1ms
     ✓ returns [] when file/section absent 0ms
     ✓ applies only matching-provider rows to known agents (in place) 1ms
     ✓ unknown agent override reported 1ms
     ✓ provider key is matched case-insensitively and does not cross providers 1ms
   ✓ parseModelLookupForColumn regression — header-addressed (2)
     ✓ cursor column resolves to the same values as parseModelLookup (no positional shift) 2ms
     ✓ returns a different set of values for 'opencode model' vs 'Cursor model' 2ms
   ✓ opencodeProviderId — bkit key → opencode-side provider id (4)
     ✓ passes through custom providers (key === opencode id) 0ms
     ✓ opencode-zen CLI key maps to built-in gateway id 'opencode' (models.dev) 0ms
     ✓ opencode-go CLI key maps to built-in gateway id 'opencode-go' 0ms
     ✓ passes through an unknown key unchanged (defensive) 0ms
   ✓ configuredModel — the installed agent file's model and effort (2)
     ✓ configuredModel reads each host's installed agent model and effort, and returns null for a missing or unreadable file without exiting, logging only the unreadable one 9ms
     ✓ configuredModel reads OpenCode variant and Codex model_reasoning_effort as the effort 6ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/render/models.test.ts > parseModelLookup > pairs all 28 Opus roles with Astra and all 13 Sonnet roles with Sol
AssertionError: expected [ 'gpt-6.3-astra', …(26) ] to have a length of 28 but got 27

- Expected
+ Received

- 28
+ 27

 ❯ .bkit/core/engine/render/models.test.ts:107:59
    105|     }
    106|     const pins = [...codex.values()];
    107|     expect(pins.filter((pin) => pin === "gpt-6.3-astra")).toHaveLength…
       |                                                           ^
    108|     expect(pins.filter((pin) => pin === "gpt-6.2-sol")).toHaveLength(1…
    109|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 40 passed (41)
   Start at  16:55:02
   Duration  622ms (tests 51%, setup 28%, transform 9%, import 9%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-8glpoE/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/render/hosts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/render/hosts.test.ts

Found 0 warnings and 0 errors.
Finished in 227ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/render/hosts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/render/hosts.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when model lookup missing for name
[bkit-install] Missing model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when model lookup missing for name
[bkit-install] Missing opencode model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyAntigravityPrompt > exits non-zero when the Google model lookup is missing
[bkit-install] Missing antigravity model lookup for nope

 ❯ .bkit/core/engine/render/hosts.test.ts (150 tests | 1 failed) 161ms
   ✓ renders column-zero skill read examples and scoped read instructions for every build writer 12ms
   ✓ renders build skill-mapping and SKILL — read instructions across all five hosts 3ms
   ✓ applyCodexAgent (7)
     ✓ emits every field Codex requires 1ms
     ✓ maps effort through the Codex column — max ceilings out at xhigh 1ms
     ✓ does NOT emit tools — Codex has no per-agent allowlist (openai/codex#6049) 0ms
     ✓ model pin is bare — Codex names its gateway in [model_providers], not the pin 0ms
     ✓ survives a body containing a triple-quote run without truncating 0ms
     ✓ escapes backslashes before quote runs, not after 0ms
     ✓ escapes quotes and backslashes in single-line values 1ms
   ✓ applyCodexSkill (6)
     ✓ adds the name Codex requires and keeps the description 1ms
     ✓ keeps a workflow body with no subagent calls verbatim 1ms
     ✓ supplies frontmatter when the workflow has none 1ms
     ✓ rewrites `Agent` tool calls to `spawn_agent` with fork_turns none and adds protocol rule 1ms
     ✓ rewrites every shipped phase workflow that spawns helpers 22ms
     ✓ leaves bkit-auto free of spawn_agent and Subagent spawns 1ms
   ✓ T1 — command frontmatter → description line (5)
     ✓ replaces leading --- block with the description as a plain first line 0ms
     ✓ replaces multi-line frontmatter with the description as a plain first line 0ms
     ✓ leaves content without frontmatter unchanged 0ms
     ✓ falls back to a plain strip when frontmatter has no description 0ms
     ✓ preserves trailing newline after replacing 0ms
   ✓ T2 — command body rewrites (12)
     ✓ rewrites `Agent` tool → `Task` tool 0ms
     ✓ rewrites 'using `Agent` tool' 0ms
     ✓ rewrites @name → /name ONLY on **Subagent:** lines 0ms
     ✓ rewrites Invoke `@name` on **Subagent:** lines (real workflow shape) 0ms
     ✓ rewrites indented list **Subagent:** Invoke `@name` lines 0ms
     ✓ rewrites caution placeholder Invoke using `@name` → `/name` 0ms
     ✓ does NOT rewrite @name inside body text 0ms
     ✓ does NOT rewrite npm scopes like @cbartens/bkit 0ms
     ✓ does NOT rewrite email addresses 0ms
     ✓ does NOT rewrite markdown anchors like [text](#section) 0ms
     ✓ does NOT rewrite gate-checklist `@agent` outside **Subagent:** lines 0ms
     ✓ rewrites multiple Agent→Task and multiple Subagent lines 0ms
   ✓ T3 — subagent frontmatter rewrite (10)
     ✓ emits name, description, model, tools (passthrough) + effort from Cursor column 0ms
     ✓ drops Claude-only fields: permissionMode, maxTurns, is_background, readonly (keeps remapped effort) 0ms
     ✓ preserves inline tools list `[Read, Grep]` verbatim 0ms
     ✓ omits tools field when canonical has none 0ms
     ✓ does NOT emit readonly: in Phase A 0ms
     ✓ emits Cursor model from lookup 0ms
     ✓ preserves multi-line YAML description verbatim 0ms
     ✓ preserves subagent body unchanged 0ms
     ✓ exits non-zero when model lookup missing for name 3ms
     ✓ exits non-zero when frontmatter is missing the `name` field 1ms
   ✓ parseFrontmatter (2)
     ✓ parses simple key-value pairs 0ms
     ✓ parses multi-line block scalar 0ms
   ✓ Passthrough byte-equality (2)
     ✓ T1 on content with CRLF line endings 0ms
     ✓ T1 preserves BOM if present after frontmatter (edge case) 0ms
   ✓ applyOpencodeToolRewrites (3)
     ✓ maps `Agent` → `subagent` and `Skill` → `skill` (not Cursor's single `Task`) 0ms
     ✓ maps the 'using `Agent` tool' / 'using `Skill` tool' spelled forms 0ms
     ✓ still respells @name → /name on **Subagent:** lines 0ms
   ✓ applyOpencodeCommand (13)
     ✓ strips leading YAML frontmatter block 0ms
     ✓ strips multi-line frontmatter 0ms
     ✓ leaves body content without frontmatter unchanged (anchor prepended) 0ms
     ✓ rewrites `Agent` tool → `subagent` tool (OpenCode 2.0 name) 0ms
     ✓ rewrites `Skill` tool → `skill` tool (OpenCode 2.0 splits the surfaces) 0ms
     ✓ rewrites @name → /name ONLY on **Subagent:** lines (anchored) 0ms
     ✓ rewrites Invoke `@name` on **Subagent:** lines (real workflow shape) 0ms
     ✓ rewrites indented list **Subagent:** Invoke `@name` lines 0ms
     ✓ rewrites caution placeholder Invoke using `@name` → `/name` 0ms
     ✓ does NOT rewrite @name inside body text (not on **Subagent:** line) 0ms
     ✓ rewrites using `Agent` tool form 0ms
     ✓ prepends the session-prompt $ARGUMENTS anchor at the very top (issue #278) 0ms
     ✓ includes exactly one $ARGUMENTS token (single anchor, not per-reference) 0ms
   ✓ applyOpencodeAgent (16)
     ✓ emits mode: subagent, name, description, model 0ms
     ✓ converts Claude tools array → opencode tools object map with lowercase names 0ms
     ✓ respells MCP tools as opencode's <server>_<tool> ids, wildcard included 0ms
     ✓ maps effort: medium → variant: max (OpenCode column ceilings out) 0ms
     ✓ maps effort: high → variant: max 0ms
     ✓ maps effort: xhigh → variant: max 0ms
     ✓ maps effort: low → variant: none 0ms
     ✓ maps effort: max → variant: max 0ms
     ✓ omits the variant on the ollama gateway — its provider exposes no model variants 0ms
     ✓ opencode provider column: medium/high/xhigh → variant max, low → none 0ms
     ✓ drops Claude-only fields: permissionMode, maxTurns, is_background, readonly 0ms
     ✓ rewrites the tools block to opencode's object map (not the Claude array) 0ms
     ✓ preserves agent body unchanged 0ms
     ✓ exits non-zero when model lookup missing for name 0ms
     ✓ exits non-zero when frontmatter is missing the `name` field 1ms
     ✓ returns content unchanged when there is no frontmatter 0ms
   ✓ #386: line 1 of a rendered command is a description, never the marker (13)
     ✓ covers the whole workflow corpus 0ms
     ✓ cursor: bkit-auto.md 1ms
     ✓ opencode: bkit-auto.md 0ms
     ✓ cursor: bkit-build.md 3ms
     ✓ opencode: bkit-build.md 4ms
     ✓ cursor: bkit-debug.md 2ms
     ✓ opencode: bkit-debug.md 2ms
     ✓ cursor: bkit-design.md 1ms
     ✓ opencode: bkit-design.md 1ms
     ✓ cursor: bkit-plan.md 1ms
     ✓ opencode: bkit-plan.md 1ms
     ✓ cursor: bkit-ship.md 2ms
     ✓ opencode: bkit-ship.md 2ms
   ✓ workflow progress narration (12)
     ✓ preserves the progress contract across hosts: bkit-auto.md 0ms
     ✓ preserves the progress contract across hosts: bkit-build.md 1ms
     ✓ retains explicit first-step gates: bkit-build.md 0ms
     ✓ preserves the progress contract across hosts: bkit-debug.md 1ms
     ✓ retains explicit first-step gates: bkit-debug.md 0ms
     ✓ preserves the progress contract across hosts: bkit-design.md 1ms
     ✓ retains explicit first-step gates: bkit-design.md 0ms
     ✓ preserves the progress contract across hosts: bkit-plan.md 1ms
     ✓ retains explicit first-step gates: bkit-plan.md 0ms
     ✓ preserves the progress contract across hosts: bkit-ship.md 0ms
     ✓ retains explicit first-step gates: bkit-ship.md 0ms
     ✓ retains explicit rowless ship gates 0ms
   ✓ antigravityToolsBlock (4)
     ✓ maps Claude tool names to Antigravity's vocabulary, keeping list shape 0ms
     ✓ maps Grep/Glob and the web tools 0ms
     ✓ keeps MCP tool spelling unchanged 0ms
     ✓ supports the inline array form and returns '' for no tools 0ms
   ✓ applyAntigravityPrompt (4)
     ✓ emits name, description, bare Google model and mapped tools 0ms
     ✓ maps effort through the Antigravity column — xhigh and max ceiling at xhigh 0ms
     ✓ exits non-zero when the Google model lookup is missing 0ms
     ✓ returns content unchanged when there is no frontmatter 0ms
   ✓ applyAntigravityToolRewrites (10)
     ✓ respells `Agent` to the Subagent spawns route and `Skill` to reading the plugin skill 0ms
     ✓ resolves **Subagent:** @name to the plugin prompt file via the Subagent spawns route 0ms
     ✓ Antigravity dispatch preserves the effective role pin through fresh spawns and retries 1ms
     ✓ injects Subagent spawns and Shell cwd protocol bullets into workflows that spawn subagents 0ms
     ✓ rewrites the persistent-cwd Worktrees clause to match Antigravity fresh-shell run_command 0ms
     ✓ leaves @name in body prose untouched and does not inject subagent protocol when no Agent tool exists 0ms
     ✓ documents swarm 24-char name cap and reactive wait in ANTIGRAVITY_SUBAGENT_PROTOCOL 1ms
     ✓ rewrites subagent worktree cd, standalone ship cd, retry @bkit-* refs, and bkit-auto in-session execution 24ms
     ✓ rewrites bkit-debug Step 2 stateful cd and prefixes worktree cd on workflows start 14ms
     ✓ prefixes worktree cd onto bkit-ship workflows start block 4ms
   ✓ applyAntigravitySkill (2)
     ✓ adds name, keeps the description and rewrites invocations in the body 0ms
     ✓ supplies frontmatter when the workflow has none 0ms
   ✓ subagent renderers — shared opening (name required, model looked up, exit 1) (12)
     ✓ cursor: a missing `name` exits 1 with the name message 1ms
     ✓ opencode: a missing `name` exits 1 with the name message 0ms
     ✓ codex: a missing `name` exits 1 with the name message 1ms
     ✓ antigravity: a missing `name` exits 1 with the name message 0ms
     ✓ cursor: a missing model exits 1 with the lookup message 1ms
     ✓ opencode: a missing model exits 1 with the lookup message 0ms
     ✓ codex: a missing model exits 1 with the lookup message 1ms
     ✓ antigravity: a missing model exits 1 with the lookup message 1ms
     ✓ cursor: content without frontmatter passes through 0ms
     ✓ opencode: content without frontmatter passes through 0ms
     ✓ codex: content without frontmatter passes through 0ms
     ✓ antigravity: content without frontmatter passes through 0ms
   ❯ autoCompactWindow — Claude-only per-agent compaction window (4)
     ✓ opencode agent drops autoCompactWindow 0ms
     ✓ codex agent drops autoCompactWindow 0ms
     ✓ cursor and antigravity agents drop autoCompactWindow 0ms
     × no shipped bkit prompt source contains autoCompactWindow 9ms
   ✓ clampOpencodeVariant — the variant a model actually exposes on its gateway (6)
     ✓ clamps max down to the model's top rung 0ms
     ✓ keeps a supported value and passes unknown models and gateways through 0ms
     ✓ raises a rung the model cannot express to its lowest 0ms
     ✓ clamps none to low for deepseek-v4.1-flash on opencode-zen and opencode-go 0ms
     ✓ reads kimi-k3's effort levels per gateway — none of them is toggle-only 0ms
     ✓ writes no variant for mimo-v2.6-pro on opencode-go 0ms
   ✓ applyOpencodeAgent — the clamp follows the gateway (3)
     ✓ renders low effort on deepseek-v4.1-flash as variant: low on Zen and Go, none on OpenRouter 0ms
     ✓ keeps the agent's own effort on a model at or above the sonnet bar 1ms
     ✓ raises a model under the sonnet bar to its top rung 0ms
   ✓ applyAntigravityPrompt — effort beyond the model's ceiling (1)
     ✓ clamps each Gemini model to its top effort rung and leaves unlisted models alone 0ms
   ✓ Workflows / commands orchestrator rule (1)
     ✓ keeps Workflows / commands rule host-neutral across rules template and instructions store 7ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/render/hosts.test.ts > autoCompactWindow — Claude-only per-agent compaction window > no shipped bkit prompt source contains autoCompactWindow
AssertionError: expected [ 'bkit-audit-generate.md', …(39) ] to have a length of 41 but got 40

- Expected
+ Received

- 41
+ 40

 ❯ .bkit/core/engine/render/hosts.test.ts:1345:19
    1343|
    1344|   it("no shipped bkit prompt source contains autoCompactWindow", () =>…
    1345|     expect(files).toHaveLength(41);
       |                   ^
    1346|     const withKey = files.filter((f) =>
    1347|       /\bautoCompactWindow\b/.test(fs.readFileSync(path.join(src, f), …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 149 passed (150)
   Start at  16:55:04
   Duration  844ms (tests 39%, import 33%, transform 17%, setup 10%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-9JxYQs/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

Found 0 warnings and 0 errors.
Finished in 315ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (429 tests | 1 failed) 1306ms
   ✓ bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read: 6ms
   ✓ build writers re-read briefed skills in each fresh invocation 14ms
   ✓ bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md 2ms
   ✓ holistic remediation reads only the newest brief of each gap group 1ms
   ✓ build writers open only the linked skill files their brief lists 6ms
   ✓ checks installation and group mapping separately at Gate 6 3ms
   ✓ bkit-build-install-skills keeps the full third-party skill quality bar 1ms
   ✓ holistic remediation reads only engine-validated skill paths 1ms
   ✓ workflow queue handoffs (2)
     ✓ close issues labels lines pass the lifecycle --next value 101ms
     ✓ build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP 4ms
   ✓ challenge round 1 workflow findings (4)
     ✓ build Failure Path re-runs workflows fail without --next-step on exit 6 1ms
     ✓ close next-label writes carry a current label snapshot for the fallback 37ms
     ✓ close next-label snapshots single-quote each label name 35ms
     ✓ every rendered {LABEL_FLAGS} definition passes each label as one single-quoted argument 46ms
   ✓ interrupted reviewers (3)
     ✓ routes a different refused reviewer through its own continuation 3ms
     ✓ indexes interrupted review between Finish and Resume with its three carriers 5ms
     ✓ bounds interrupted reviewer recovery before completion 5ms
   ✓ finish repair (1)
     ✓ continues after a successful finish repair in every phase 4ms
   ✓ engine calls (19)
     ✓ auto calls only verbs and flags the CLI has 1ms
     ✓ design calls only verbs and flags the CLI has 2ms
     ✓ plan calls only verbs and flags the CLI has 1ms
     ✓ build calls only verbs and flags the CLI has 4ms
     ✓ debug calls only verbs and flags the CLI has 2ms
     ✓ ship calls only verbs and flags the CLI has 2ms
     ✓ the call check reports an unknown verb and an unknown flag 3ms
     ✓ no workflow names a removed sub-plan flag 2ms
     ✓ no prompt names a Result: launch line or a structured result file 5ms
     ✓ no workflow names a Result: line, a -result.json file or a result-file render 5ms
     ✓ no prompt or workflow names --result-file 7ms
     ✓ no workflow names decision-items.json or decisions compose 3ms
     ✓ no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log 3ms
     ✓ every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr 4ms
     ✓ no prompt or workflow writes a file with a shell heredoc 6ms
     ✓ no bkit-build bash block puts the owner's words inside a double-quoted argument 2ms
     ✓ no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason 4ms
     ✓ bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check 2ms
     ✓ the steps finish re-ask passes the printed problem 3ms
   ✓ bkit lookup (6)
     ✓ auto resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ design resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ plan resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ build resolves the binary once, in Step 1, and holds it as BKIT 2ms
     ✓ debug resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ ship resolves the binary once, in Step 1, and holds it as BKIT 1ms
   ✓ gate logs (13)
     ✓ auto writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ design writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ plan writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ build writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ debug writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ ship writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 2ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ debug writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build never copies or clamps a gate log by hand 1ms
     ✓ debug never copies or clamps a gate log by hand 1ms
     ✓ build routes the test failures on the engine's count, never a count from the log 1ms
     ✓ debug routes the test failures on the engine's count, never a count from the log 0ms
   ✓ debug Step 1 start decisions (3)
     ✓ decides attempt, mode, repro and gates with one `status route --prompt-file` 3ms
     ✓ reconstructs nothing in shell or prose 1ms
     ✓ Step 3 reads `[live=off]` from the gates, never from the input file 1ms
   ✓ Step 1 FID check (10)
     ✓ design resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ plan resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ build resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ debug resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ ship resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ design writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ plan writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ build writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ debug writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ ship writes the session prompt to a file and reads it with `fids parse` 1ms
   ✓ resume facts (15)
     ✓ build resumes an open decision from `openDecision`, not a file scan 1ms
     ✓ build re-runs a red gate pause instead of asking it 1ms
     ✓ resume takes every pause returned by the engine, including a readable uncounted legacy pause 1ms
     ✓ the verify gate retry preserves its selected files and finishes with only the current run's evidence 25ms
     ✓ the holistic gate retry preserves its selected files and finishes with only the current run's evidence 22ms
     ✓ the Decision Pause holds the display from decisions counts and leaves rerunFrom to decisions route 1ms
     ✓ each ordinary pause replaces its display and route after its final successful check 1ms
     ✓ a Try again on a gate-only verify or holistic pause takes the Gate rerun route from decisions route 2ms
     ✓ a resumed counted pause leaves rerunFrom to decisions route before owner-answer routing 1ms
     ✓ a repaired pause uses the successful check's route and word-for-word loop display 1ms
     ✓ a valid counted resume refreshes its display and a readable legacy pause uses its own questions 1ms
     ✓ Resume asks every other open pause at Decision Pause step 3 1ms
     ✓ build leaves the red-gate re-run conditions to status resume 1ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 1ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 1ms
   ✓ pre-worktree commit (3)
     ✓ design passes the repo root explicitly 1ms
     ✓ plan passes the repo root explicitly 1ms
     ✓ build passes the repo root explicitly 1ms
   ✓ Failure Path (25)
     ✓ design records the failure through one `workflows fail` call 1ms
     ✓ plan records the failure through one `workflows fail` call 1ms
     ✓ build records the failure through one `workflows fail` call 1ms
     ✓ debug records the failure through one `workflows fail` call 1ms
     ✓ ship records the failure through one `workflows fail` call 1ms
     ✓ every phase workflow Failure Path routes workflows fail exit 8 handoff, --escalate-declined, and exit 17 3ms
     ✓ Failure Path owner escalate allow stops and hands back to manager and workflows fail declares exit 3 4ms
     ✓ design always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ plan always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ build always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ debug always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ design follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ plan follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ build follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ debug follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ ship follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ bkit-debug.md: the Loop Question's Stop takes the Failure Path's handover route, exit 80 included 1ms
     ✓ bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch 1ms
     ✓ bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch 1ms
     ✓ design removes only files the run created by mistake, never other agents' changes 0ms
     ✓ plan removes only files the run created by mistake, never other agents' changes 0ms
     ✓ build removes only files the run created by mistake, never other agents' changes 1ms
     ✓ debug removes only files the run created by mistake, never other agents' changes 0ms
     ✓ ship flushes through `workflows handover --flush` 0ms
     ✓ build routes exit 5 (lock left in place) on, like exit 0 1ms
   ✓ build (55)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 0ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 1ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 1ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 1ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 0ms
     ✓ the decision row records its route, which `status resume` maps 0ms
     ✓ the last allowed challenge round never runs another 2ms
     ✓ challenge merge exit 23 gets the same one retry as exit 22 1ms
     ✓ an execute cap stop is a handover, never a FAIL attempt 1ms
     ✓ Step 7 sub-step 9 gates handover re-run on TASKS_HANDOVER = true rather than TASKS_VERDICT = HANDOVER 0ms
     ✓ build challenge runs the size gate first 1ms
     ✓ build challenge holds the merge's trend and overflow locations for the Decision Pause 1ms
     ✓ the challenge Decision Pause asks about each task on a stuck or worse trend 1ms
     ✓ Branch Sync merges docs and finishes as its own step 1ms
     ✓ Plan Convert checks the plan, converts one with no task markers, and re-checks 1ms
     ✓ Plan Convert leaves a valid plan with no newer comments alone 1ms
     ✓ build's comment numbers match the step table 12ms
     ✓ the convert step posts under Plan Convert's number and title 1ms
     ✓ Plan Convert's finish carries the plan-check log as an optional artifact 0ms
     ✓ Plan Current posts a comment whether it runs or skips 0ms
     ✓ Plan Current's skipped comment says no plan anchor 1ms
     ✓ issue comments newer than a valid plan send the build through convert once 1ms
     ✓ only convert reads the build-input file, and nothing reads a sub-plan 2ms
     ✓ Step 7 takes the next group's brief and hands execute its path 1ms
     ✓ Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute 1ms
     ✓ a re-run gate that is still red reaches the Decision Pause through the round count 1ms
     ✓ a green re-run gate continues without asking 1ms
     ✓ Step 8 verifies a diff cut from the group's start commit 1ms
     ✓ the Decision Pause checks a red gate against the base commit before counting 1ms
     ✓ a red holistic gate routes to the holistic fix round with a Holistic gate Context line 1ms
     ✓ a holistic pause with a red gate asks the loop question and never routes continue 1ms
     ✓ the Decision Pause reads a red holistic gate's log for the base check 1ms
     ✓ Step 10 reads no cleanBase and holds no HOLISTIC_BASE 1ms
     ✓ a no-progress round after a red gate pauses with the loop question 1ms
     ✓ a failing gate or suite test is never a pause item 1ms
     ✓ group-mode verify logs no gap for a test the group gate runs 0ms
     ✓ the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read 0ms
     ✓ a Fix now edit is checked with plan-check before the loop goes on 0ms
     ✓ a verify Fix now placed in a new group ticks the gapped task as carried by the new fix task 1ms
     ✓ a Fix now challenge task is rewritten to the owner's direction in place 1ms
     ✓ a hard blocker answered Fix now with no direction is asked again 1ms
     ✓ each Fix now item records its Fix task line before the decision row is finished 1ms
     ✓ Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now 1ms
     ✓ Decision Pause step 5 asks the owner about an item decisions answers flags 0ms
     ✓ Decision Pause step 7 quotes the handover show, never PAUSE_SHOW 1ms
     ✓ Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check 0ms
     ✓ mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing 2ms
     ✓ the owner decisions contract names the task block as the Fix now carrier 0ms
     ✓ Decision Pause step 5 writes no second acceptance for a reopened DECIDED or ASSUMED pause 0ms
     ✓ an Accept replaces the task's TEST EXCEPTION field with the owner's reason and date 0ms
     ✓ build writes one input file with every input in Step 2, before any plan check 1ms
     ✓ convert and plan-generate prompts (3)
       ✓ convert copies an input's TEST EXCEPTION and never writes its own 0ms
       ✓ convert names no plan format but the task-block one 0ms
       ✓ convert reads the whole input file; the newer text wins where it and the plan disagree 0ms
     ✓ records the PR URL in artifacts, not a prUrl field 1ms
   ✓ live docs (1)
     ✓ live docs name no build step the table does not carry 3ms
   ✓ resume (10)
     ✓ design: the Resume line calls `status resume` 1ms
     ✓ plan: the Resume line calls `status resume` 0ms
     ✓ build: the Resume line calls `status resume` 1ms
     ✓ debug: the Resume line calls `status resume` 1ms
     ✓ ship: the Resume line calls `status resume` 1ms
     ✓ design: the step table matches the step headings and their --step= calls 2ms
     ✓ plan: the step table matches the step headings and their --step= calls 1ms
     ✓ build: the step table matches the step headings and their --step= calls 3ms
     ✓ debug: the step table matches the step headings and their --step= calls 2ms
     ✓ ship: the step table matches the step headings and their --step= calls 1ms
   ✓ plan convert skip row (1)
     ✓ writes a build-plan-convert row on the no-conversion route 2ms
   ✓ promoted parsers (1)
     ✓ holds the workflows to the step table 6ms
   ✓ debug (1)
     ✓ records the PR URL in artifacts, not a prUrl field 1ms
   ✓ verdict headers re-ask on PENDING (exit 5) as well as invalid (exit 6) (10)
     ✓ design: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ plan: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ build: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ debug: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ ship: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ design never reads a verdict outside `steps finish` 1ms
     ✓ plan never reads a verdict outside `steps finish` 1ms
     ✓ build never reads a verdict outside `steps finish` 1ms
     ✓ debug never reads a verdict outside `steps finish` 1ms
     ✓ ship never reads a verdict outside `steps finish` 4ms
   ✓ status route repeatTests (3)
     ✓ status route is used at all four fix-loop repeatTests sites without --require=strategy 3ms
     ✓ every fix-loop route site holds repeatTests and passes Repeat tests in the agent Context 2ms
     ✓ gaps remediate and failure diagnose apply retry and BLOCKED rules for Repeat tests 0ms
   ✓ auto (2)
     ✓ resolves phase, mode and the CI context with one `runs context` call 0ms
     ✓ workflows impose no blanket runtime deadline on workflows or subagents 2ms
   ✓ diff per reader (10)
     ✓ build /Failure Path/ writes the diff right before its agents 1ms
     ✓ build /Step 10 — / writes the diff right before its agents 1ms
     ✓ build /Step 11 — Build Challenge/ writes the diff right before its agents 1ms
     ✓ debug /Failure Path/ writes the diff right before its agents 1ms
     ✓ ship /Failure Path/ writes the diff right before its agents 1ms
     ✓ ship /Step 5 — / writes the diff right before its agents 1ms
     ✓ build group verify cuts its own diff from the group's start, right before the agent 1ms
     ✓ build hands no agent a raw `git diff` 1ms
     ✓ debug hands no agent a raw `git diff` 1ms
     ✓ ship hands no agent a raw `git diff` 1ms
   ✓ ship (8)
     ✓ ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-12 1ms
     ✓ post-merge check reads the capstone job alone, at the squash commit 0ms
     ✓ the post-merge gate does its own wait: one command, no separate probe or wait 1ms
     ✓ the close removes the worktree and deletes the branch through the command, then leaves it 0ms
     ✓ brings local dev level through `branches sync-dev`, never a checkout 0ms
     ✓ skill prune warns and carries on rather than stopping the ship 0ms
     ✓ re-validates through `runs revalidate` and merges through `prs merge --match-head` 1ms
     ✓ closes through `workflows close --flush` 0ms
   ✓ plan caps (2)
     ✓ no prompt or workflow states a literal group cap 10ms
     ✓ plan and build hold the caps `repo info` prints 1ms
   ✓ plan (4)
     ✓ plan runs one review round 1ms
     ✓ bkit-plan runs plan-check after every plan-writing step 1ms
     ✓ Fetch Context passes related-issues.md as a derived artifact 0ms
     ✓ carries draft formatting findings through review and update, with a strict final check 1ms
   ✓ design and plan close (9)
     ✓ uses phase-owned related issue paths for every tracker 26ms
     ✓ replaces each phase fallback with one complete fenced result 11ms
     ✓ design lands on dev through `branches land` 1ms
     ✓ plan lands on dev through `branches land` 1ms
     ✓ design reads its related issues through one `issues related` call 1ms
     ✓ plan reads its related issues through one `issues related` call 1ms
     ✓ debug reads its related issues through one `issues related` call 1ms
     ✓ design close names the file that holds the open questions 1ms
     ✓ plan close names the file that holds the open questions 1ms
   ✓ PR fallback (6)
     ✓ auto: every create_pull_request step passes the printed bodyFile 0ms
     ✓ design: every create_pull_request step passes the printed bodyFile 1ms
     ✓ plan: every create_pull_request step passes the printed bodyFile 1ms
     ✓ build: every create_pull_request step passes the printed bodyFile 1ms
     ✓ debug: every create_pull_request step passes the printed bodyFile 1ms
     ✓ ship: every create_pull_request step passes the printed bodyFile 1ms
   ✓ highest-version lookups (2)
     ✓ design never lists versions with an `ls` glob 0ms
     ✓ plan never lists versions with an `ls` glob 0ms
   ✓ summary step (5)
     ✓ design writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ plan writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ build writes its summary with `workflows summary`, no summary subagent 2ms
     ✓ debug writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ ship writes its summary with `workflows summary`, no summary subagent 1ms
   ✓ locks (5)
     ✓ design's Locks header no longer waits on the lock file's age 1ms
     ✓ plan's Locks header no longer waits on the lock file's age 1ms
     ✓ build's Locks header no longer waits on the lock file's age 1ms
     ✓ debug's Locks header no longer waits on the lock file's age 1ms
     ✓ ship's Locks header no longer waits on the lock file's age 1ms
   ✓ final return at the close (10)
     ✓ design builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ plan builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ build builds its final message in `workflows close` and displays it verbatim 2ms
     ✓ debug builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ ship builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ design passes its summary file 1ms
     ✓ plan passes its summary file 1ms
     ✓ build passes its summary file 1ms
     ✓ debug passes its summary file 1ms
     ✓ ship passes its summary path plus the missing-summary line 1ms
   ✓ issue-less runs (74)
     ✓ design: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 3ms
     ✓ plan: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ build: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 3ms
     ✓ debug: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ ship: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ design: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ plan: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ build: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ debug: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ ship: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ design: no wired-tracker block STOPs on a missing issue 1ms
     ✓ plan: no wired-tracker block STOPs on a missing issue 1ms
     ✓ build: no wired-tracker block STOPs on a missing issue 1ms
     ✓ debug: no wired-tracker block STOPs on a missing issue 1ms
     ✓ ship: no wired-tracker block STOPs on a missing issue 1ms
     ✓ design: fids resolve and steps gate carry --issue in every workflow 5ms
     ✓ plan: fids resolve and steps gate carry --issue in every workflow 3ms
     ✓ build: fids resolve and steps gate carry --issue in every workflow 7ms
     ✓ debug: fids resolve and steps gate carry --issue in every workflow 4ms
     ✓ ship: fids resolve and steps gate carry --issue in every workflow 3ms
     ✓ design: the No issue bullet sits in a tracker true block 1ms
     ✓ plan: the No issue bullet sits in a tracker true block 1ms
     ✓ build: the No issue bullet sits in a tracker true block 1ms
     ✓ debug: the No issue bullet sits in a tracker true block 1ms
     ✓ ship: the No issue bullet sits in a tracker true block 1ms
     ✓ design: final messages start with the no-issue warning clause 1ms
     ✓ plan: final messages start with the no-issue warning clause 1ms
     ✓ build: final messages start with the no-issue warning clause 1ms
     ✓ debug: final messages start with the no-issue warning clause 1ms
     ✓ ship: final messages start with the no-issue warning clause 1ms
     ✓ design: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ plan: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ build: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ debug: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ ship: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ design: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ plan: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ build: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ debug: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship checks the plan with `fids plans`; build checks it with `tests plan-check` 2ms
     ✓ plan reads the parent design and audit reports from `fids design` 1ms
     ✓ design: the merge MCP fallback asserts base.ref = dev before merging 1ms
     ✓ plan: the merge MCP fallback asserts base.ref = dev before merging 1ms
     ✓ ship's merge MCP fallback proves the scoped dev base through the engine before merging 0ms
     ✓ design: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ plan: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ build: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ debug: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ ship: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ design: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ plan: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ debug: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ design: tracker gate items name the attempt, never its skip rule 1ms
     ✓ plan: tracker gate items name the attempt, never its skip rule 1ms
     ✓ build: tracker gate items name the attempt, never its skip rule 2ms
     ✓ debug: tracker gate items name the attempt, never its skip rule 1ms
     ✓ ship: tracker gate items name the attempt, never its skip rule 1ms
     ✓ design: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ plan: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ build: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ debug: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ ship: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ design: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ plan: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build: the no-issue warning flag sits outside every issue-only span 2ms
     ✓ debug: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ ship: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build 16.9 and debug 11.9 post-push label re-reads skip when ISSUE_ID is empty 2ms
     ✓ build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing 2ms
     ✓ build Step 1 blocker check skips when ISSUE_ID is empty 1ms
     ✓ design Step 11 requires an issue 1ms
     ✓ design Step 11 posts plans 1ms
     ✓ debug Step 1 never probes for a PR on dev or main 1ms
   ✓ workflow routing (5)
     ✓ AGENTS.md sends only a bkit-{command} prompt to router.md 0ms
     ✓ router.md hands back a prompt that only mentions a workflow 0ms
     ✓ router.md reads the issue through bkit verbs, never a tracker MCP tool 0ms
     ✓ router.md names an existing command file for every host and command 1ms
     ✓ phase workflows read the issue themselves, never from AGENTS.md 2ms
   ✓ debug on dev (5)
     ✓ debug passes --base only when it runs in place on dev, outside the no-leak scan 1ms
     ✓ build migration scan and debug off-dev no-leak scan pass --base=origin/dev 2ms
     ✓ debug Steps 9 and 10 push nothing on dev 1ms
     ✓ the TRIGGER_PR commit is unreachable on dev 1ms
     ✓ debug stops and asks on a foreign path 0ms
   ✓ ship deferred sweep base (1)
     ✓ ship sweep and Failure Path context diff lines pass --base=origin/dev 1ms
   ✓ input files (2)
     ✓ every agent that reads a `*-input-*.md` file carries the newer-wins bullet 6ms
     ✓ a re-run reads its previous design or plan as superseded context, never as a constraint 1ms
   ✓ fix loops ask only when the last round made no progress (5)
     ✓ build takes a further test round without asking unless the trend is stuck or worse 1ms
     ✓ debug takes a further fix or soak attempt without asking unless the engine says askNow 1ms
     ✓ debug Loop Question shows the engine's lines word for word, never a fixed claim 1ms
     ✓ debug Loop Question grants soak one more allowance on Try again at the used-up limit 0ms
     ✓ ship asks the Merge Question only when the merge attempts are used up 1ms
   ✓ build publish ending (8)
     ✓ resolves publish through status route 0ms
     ✓ re-derives publish on resume 1ms
     ✓ warns when a non-LOCAL run resolves publish false 0ms
     ✓ skips push, PR and CI on a held close 1ms
     ✓ keeps the publish=true close path 1ms
     ✓ appends the held roadmap row without roadmap mirror 1ms
     ✓ makes Gate 15 conditional on the held path 0ms
     ✓ runs only the close gate on the held path 0ms
   ✓ build Decision Pause continue route (4)
     ✓ the Decision Pause takes the continue route only through decisions route 1ms
     ✓ the engine ticks the accepted tasks before the build-decision row is recorded 1ms
     ✓ both VERIFY_GAPS lists title an item Task {N} for the decision tick 1ms
     ✓ a verify or holistic decision file leaves Source changed to the engine 1ms
   ✓ questions never re-run a check without a change (1)
     ✓ debug and ship questions offer no answer that re-runs a check without a change 2ms
   ✓ rendered build planned-test lock (3)
     ✓ build exit 11 re-asks pass the engine problem without the planned-test escape 11ms
     ✓ the build summary asks about unproven tests without creating a changed-test question 16ms
     ✓ Pending takeovers loops until every pending takeover group is recorded 15ms
   ✓ recorded planned-test instructions (3)
     ✓ code agents follow the engine refusal and preserve source changes 1ms
     ✓ summary creates only the unproven test question 5ms
     ✓ verify reviews updates made before a recorded baseline for loosened expectations 0ms
   ✓ build planned-test takeovers (2)
     ✓ the build routes a tests-step exit 11 once, and leaves the takeover write to the engine 1ms
     ✓ Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7 2ms
   ✓ build gaps-fix source checks (4)
     ✓ bkit-build gaps-fix source checks measure from the previous step, never HEAD~1 1ms
     ✓ Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff 1ms
     ✓ build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0 120ms
     ✓ build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0 2ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 2ms
   ✓ rendered workflow header ceiling (1)
     ✓ keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header 47ms
   ✓ challenge reviewer prompts (3)
     ✓ each challenge prompt's Output format task block parses with a Goal mark 8ms
     ✓ the security challenge prompt still checks the rest of the OWASP Top 10 1ms
     ✓ the security challenge prompt still has an Input validation line 1ms
   ✓ challenge trend pause recommendation (1)
     ✓ a challenge trend pause recommends Fix now for every CRITICAL or HIGH task 1ms
   ✓ plan conversion goal sections (1)
     ✓ plan conversion creates every goal section the challenge reviewers judge against 0ms
   ✓ Decision Pause routing and Debug loop questions live in the engine (5)
     ✓ bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed 3ms
     ✓ bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table 4ms
     ✓ bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options 1ms
     ✓ bkit-build resumes missing verification commits through full verification and fresh verdicts 2ms
     ✓ bkit-build Limits line names decisions route as the allowance grant 1ms
   ✓ plan reviewer smaller-alternative finding (5)
     ✓ the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked 0ms
     ✓ the smaller-alternative checks skip every plan that has a source design 1ms
     ✓ the plan reviewer's smaller-alternative question defaults to the plan as written 0ms
     ✓ the converter takes a smallest fix only by owner choice and never one that leaves out a safeguard 0ms
     ✓ the plan generator's smallest-alternative question keeps safeguards and defaults to the plan as written 1ms
   ✓ verify ceiling record exemption (5)
     ✓ holistic integration step exempts a reason-carrying ceiling raise 0ms
     ✓ verify's ceiling bullet says a lowered ceiling is no gap 1ms
     ✓ verify reads the ceiling record from git when a partial diff leaves it out 0ms
     ✓ holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet 0ms
     ✓ verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json 0ms
   ✓ build challenge shared findings workflow shape (7)
     ✓ bkit-build Step 11 routes validate, bounds second validate to Failure Path, and uses bkit review open on round 2 14ms
     ✓ bkit-build Step 15 opens UNSETTLED hard-blocker pause with Try again and Stop and skips only on open or post-latest-challenge UNSETTLED 16ms
     ✓ bkit-build Decision Pause names finding id after Task N for CHALLENGE items and id before location for overflow items 5ms
     ✓ bkit-build Step 11 opens CHECK_HARM pause before harmful check and Resume maps UNSETTLED to build.challenge 18ms
     ✓ bkit-build Step 11 passes --round to review open, passes evidence flags to review check, holds validationFindings, and sets CHALLENGE_VALIDATED after CHECK_HARM 9ms
     ✓ bkit-build Step 11 review check single-quotes FINDING_KEY, CHECK_WHY and CHECK_RUN to prevent shell expansion 11ms
     ✓ build review check command single-quotes FINDING_KEY, CHECK_WHY, CHECK_RUN and EVIDENCE_FILE to prevent shell expansion 8ms
   ✓ verify and challenge Fixable rules (3)
     ✓ plan-verify marks takeover-fixable tests and decision-settled gaps Fixable: true and reserves Fixable: false for unmade choices 1ms
     ✓ bkit-build-challenge-1 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
     ✓ bkit-build-challenge-2 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
   ✓ owner Stop writes full handover (3)
     ✓ bkit-debug.md: Loop Question Stop invokes bkit-debug-abort-handover before workflows handover 1ms
     ✓ bkit-build.md: Decision Pause Stop invokes bkit-debug-abort-handover before workflows handover 1ms
     ✓ bkit-ship.md: Merge Question Stop invokes bkit-debug-abort-handover and separates handover from lock release 1ms
   ✓ orchestrators settle open questions before close (4)
     ✓ design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary 1ms
     ✓ plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary 1ms
     ✓ plan and design take an owner override of a settled question through the Owner answers round 1ms
     ✓ design Step 10 and plan Step 7 pass settled questions to decisions record via a file rather than double-quoted shell placeholders 1ms
   ✓ Plan review workflow wiring (2)
     ✓ bkit-build wires plans summary and PLAN_REVIEW Decision Pause matching step-table routes 1ms
     ✓ bkit-ship Confirm Assumed Items covers unreviewed plans alongside other assumed items 1ms
   ✓ fix loops drop strategy labels (3)
     ✓ workflows pass Repeat tests without Strategy, --strategy, or --require=strategy 6ms
     ✓ fix and handover prompts enforce retry rule, BLOCKED escape hatch, and drop Strategy 6ms
     ✓ context.md triggers web block on retry rounds or SOAK without strategy labels 1ms
   ✓ challenge round 1 prompt invariants (group 3) (2)
     ✓ bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation 1ms
     ✓ gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds 1ms
   ✓ challenge round 2 prompt invariants (group 4) (1)
     ✓ bkit-debug-failure-remediate Step 5 scopes BLOCKED handling per remediation step and advances to the next remediation 1ms
   ❯ plan and design shared findings prompts and workflows (8)
     ✓ plan and design review prompts declare shared confidence, evidence, and list-item shape without adding Failures to design review 4ms
     ✓ plan and design update prompts read the open-findings artifact, skip rejected items with reasons without Verdict FAIL, and surface unsettled CRITICAL items 2ms
     ✓ bkit-plan.md binds RUNTIME_HEADLESS in Step 2, carries round-1 open findings into round 2, bypasses checks on round-2 FAIL, and runs resume-safe validation in Step 6 3ms
     ✓ bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings 1ms
     ✓ bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts 51ms
     ✓ plan and design review check commands single-quote FINDING_KEY, CHECK_WHY, and CHECK_RUN to prevent shell expansion 1ms
     ✓ plan and design review check commands single-quote EVIDENCE_FILE so a dollar sign in a file name is not expanded 1ms
     × Step 15 wires bkit tests replay, @bkit-build-test-proof untrusted context, single retry, and build-test-proof steps finish 14ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > plan and design shared findings prompts and workflows > Step 15 wires bkit tests replay, @bkit-build-test-proof untrusted context, single retry, and build-test-proof steps finish
AssertionError: expected [ { …(4) }, { …(4) }, { …(3) }, …(19) ] to deep equally contain { step: 'build-test-proof', …(3) }

- Expected:
{
  "number": 15,
  "resumeAt": "build-summary",
  "step": "build-test-proof",
  "title": "Test Proof",
}

+ Received:
[
  {
    "number": 1,
    "setup": true,
    "step": "build-start-workflow",
    "title": "Start Workflow",
  },
  {
    "number": 2,
    "setup": true,
    "step": "build-worktree-setup",
    "title": "Worktree Setup",
  },
  {
    "number": 3,
    "step": "build-branch-sync",
    "title": "Branch Sync",
  },
  {
    "number": 4,
    "resumeAt": "build-plan-convert",
    "step": "build-plan-convert",
    "title": "Plan Convert",
  },
  {
    "number": 5,
    "step": "build-plan-current",
    "title": "Plan Current",
  },
  {
    "number": 6,
    "step": "build-install-skills",
    "title": "Install Skills",
  },
  {
    "number": 7,
    "resumeAt": "build-plan-tasks",
    "step": "build-group-start",
    "title": "Plan Execute",
  },
  {
    "number": 7,
    "resumeAt": "build-plan-tests",
    "step": "build-plan-tests",
    "title": "Plan Execute",
  },
  {
    "number": 7,
    "resumeOnVerdict": {
      "HANDOVER": "build-plan-tasks",
    },
    "step": "build-plan-tasks",
    "title": "Plan Execute",
  },
  {
    "number": 8,
    "resumeAt": "build-plan-verify",
    "step": "build-plan-verify",
    "title": "Plan Verify",
  },
  {
    "number": 8,
    "resumeAt": "build-plan-verify",
    "step": "build-group-gate",
    "title": "Plan Verify",
  },
  {
    "number": 9,
    "resumeAt": "build-plan-verify",
    "step": "build-plan-gaps-remediate",
    "title": "Plan Gaps Remediate",
  },
  {
    "number": 10,
    "resumeAt": "build-plan-verify-holistic",
    "step": "build-plan-verify-holistic",
    "title": "Plan Verify Holistic",
  },
  {
    "number": 10,
    "resumeAt": "build-plan-verify-holistic",
    "step": "build-holistic-gate",
    "title": "Plan Verify Holistic",
  },
  {
    "number": 10,
    "resumeAt": "build-plan-tasks",
    "step": "build-plan-gaps-remediate-holistic",
    "title": "Plan Verify Holistic",
  },
  {
    "number": 11,
    "resumeAt": "build-challenge",
    "step": "build-challenge",
    "title": "Build Challenge",
  },
  {
    "number": 12,
    "resumeAt": "build-run-tests",
    "step": "build-run-tests",
    "title": "Run Tests",
  },
  {
    "number": 13,
    "step": "build-failure-diagnose",
    "title": "Failure Diagnose",
  },
  {
    "number": 14,
    "resumeAt": "build-run-tests",
    "step": "build-failure-remediate",
    "title": "Failure Remediate",
  },
  {
    "number": 15,
    "step": "build-summary",
    "title": "Summary",
  },
  {
    "number": 16,
    "step": "build-create-pr",
    "title": "Close Workflow & Create PR",
  },
  {
    "number": 16,
    "step": "build-close-workflow",
    "title": "Close Workflow & Create PR",
  },
]

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:5469:34
    5467|
    5468|   it("Step 15 wires bkit tests replay, @bkit-build-test-proof untruste…
    5469|     expect(WORKFLOW_STEPS.build).toContainEqual({
       |                                  ^
    5470|       step: "build-test-proof",
    5471|       number: 15,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 428 passed (429)
   Start at  16:55:08
   Duration  2.36s (tests 70%, import 16%, transform 11%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Kw97rB/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/status-holes.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/status-holes.test.ts

Found 0 warnings and 0 errors.
Finished in 271ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/checks/status-holes.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/status-holes.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/checks/status-holes.test.ts (82 tests | 1 failed) 2850ms
   ✓ source derivation (9)
     ✓ derives the expected step universe for every workflow 265ms
     ✓ puts the design grill record call on a branch arm 13ms
     ✓ reports table drift without failing 1ms
     ✓ records every BKIT literal in a step as a required call 1ms
     ✓ derives a required call from each {BKIT} literal of every live step section 108ms
     ✓ parses a synthetic md with headings + literals 1ms
     ✓ leaves a fix agent's gate label out of the universe when its gate step is named 1ms
     ✓ keeps a key that ends in -fix when no step names its stem 0ms
     ✓ flags a status write that lives outside any numbered step (orphanSteps) 0ms
   ✓ classifyRun (6)
     ✓ classifies a clean Path A run (no conflict-resolve) 1ms
     ✓ classifies a Path B run (conflict-resolve present) 1ms
     ✓ classifies a MERGED-on-entry run (Step 2 routed to Step 11 before its writes) 0ms
     ✓ does NOT read a double hole as MERGED_ON_ENTRY (regression) 0ms
     ✓ classifies an aborted run (workflow-failed, no close-workflow) 0ms
     ✓ classifies an in-progress run (no close-workflow, no workflow-failed) 0ms
   ✓ computeMandatoryForPath (5)
     ✓ Path A excludes conflict-resolve 0ms
     ✓ Path B includes conflict-resolve 0ms
     ✓ MERGED-on-entry excludes the entire middle 0ms
     ✓ ABORTED returns empty mandatory set 0ms
     ✓ IN_PROGRESS returns empty mandatory set 0ms
   ✓ detectHoles (7)
     ✓ reports no holes for a clean Path A run 0ms
     ✓ reports ship-regression-guard as missing when skipped in a completed Path A run 0ms
     ✓ reports conflict-resolve as missing when skipped in a completed Path B run 0ms
     ✓ surfaces invented step names as unexpected (ship-resume-human-override) 0ms
     ✓ detectHoles reports a pre-change run's ship-failure rows as unexpected and no step as missing 0ms
     ✓ aborted run: flags pre-abort holes but not post-abort absences 0ms
     ✓ in-progress run: no holes reported 0ms
   ✓ auditStatusJsonl (end-to-end) (10)
     ✓ Path A: no holes against real bkit-ship.md 19ms
     ✓ Path A with engine-action rows interleaved: same report 34ms
     ✓ Path B: no holes against real bkit-ship.md 21ms
     ✓ MERGED-on-entry: no holes against real bkit-ship.md 18ms
     ✓ a pre-change run's ship-failure rows are unexpected against the current ship workflow 14ms
     ✓ holey fixture: ship-regression-guard missing surfaces in advisory report 15ms
     ✓ invented name (ship-resume-human-override) surfaces as unexpected 15ms
     ✓ aborted run with pre-abort hole detected 16ms
     ✓ empty status.jsonl → IN_PROGRESS, no holes, no crash 18ms
     ✓ unparseable lines skipped without crash 19ms
   ✓ formatAdvisoryReport (2)
     ✓ includes ADVISORY prefix + fail-open note 83ms
     ✓ includes path classification in output 44ms
   ✓ CLI main() — advisory exit 0 (4)
     ✓ exits 0 with advisory output on a known-holey fixture (no throw) 47ms
     ✓ finds bkit-ship.md from the built dist/ layout, not only from source 169ms
     ✓ main() with no args writes skip message and returns (exit 0) 0ms
     ✓ main() with missing file writes skip message and returns (exit 0) 0ms
   ✓ step conditionality (2)
     ✓ classifies a step conditional only under the column-0 marker rule 114ms
     ✓ does not report a conditional step as a step hole 1ms
   ✓ resume re-run of a red group gate (1)
     ✓ reports no hole for a build-decision row followed by a second build-group-gate row under the same verify attempt 0ms
   ✓ CLI sweep summary (2)
     ✓ prints a sweep summary line and exits 0 132ms
     ✓ checks each run of one workflow in a file on its own 231ms
   ✓ check — hole classes (28)
     ✓ audits evidence-first debug rounds without requiring a local discovery run 7ms
     ✓ a counted CI round with its step-done row raises no CI evidence hole 1ms
     ✓ ignores stale CI context-fetch requirements after local replacement 0ms
     ✓ ignores stale CI context-fetch requirements after new generation 0ms
     ✓ ignores stale CI context-fetch requirements after changed identity 4ms
     ✓ ignores stale CI context-fetch requirements after invalid selection 0ms
     ✓ a tracker-none run that journals every rendered call is CLEAN 184ms
     ✓ names an evidence hole with its missing calls 6ms
     ✓ a run whose journal starts mid-run reports no evidence hole for steps finished before its first engine-call row 1ms
     ✓ a run whose journal saw only ambient calls reports no evidence hole for steps whose finish call was not journaled 1ms
     ✓ a visit whose row writer sits below workflows close is judged steps-only when the journal saw none of its calls 1ms
     ✓ reports a missing required step as a step hole 1ms
     ✓ reports unexercised calls without marking the run holey 1ms
     ✓ charges calls below a step's finish line to that step 474ms
     ✓ calls outside the journal window are matched but never required 1ms
     ✓ never requires the workflows start call, which a fresh run cannot journal 291ms
     ✓ reports an untaken route arm as unexercised 108ms
     ✓ credits a repeated route-arm call to the step that names it next 1ms
     ✓ credits a post route-arm call before a next step's required call only when a second call follows for the next step 2ms
     ✓ never reports the rows build writes outside its numbered steps as unexpected 104ms
     ✓ gives each group-loop repeat its own gaps 1ms
     ✓ charges a row two steps write to the step whose visit it sits in 1ms
     ✓ treats a call written after an inline If arrow in the same sentence as a route arm 1ms
     ✓ treats a numbered If sub-step as a route arm 0ms
     ✓ treats a named block an If line picks as a route arm 0ms
     ✓ charges a call below a step's first finish line to that step when its optional finish is skipped 1ms
     ✓ matches a call the Contract allows at any point 198ms
     ✓ matches workflow-level calls outside any step 1ms
   ❯ check — verdict metadata (6)
     ✓ gives a pre-journal run a steps-only verdict 0ms
     ✓ names a call no contract step owns 0ms
     ✓ excludes its own journaled call 1ms
     ✓ takes the last completeness row and recomputes when rows follow it 1ms
     ✓ reports a hole in a long-closed run with no baseline 0ms
     × recognizes conditional build-test-proof step including post-replay Decision Pause before build-summary 46ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > check — verdict metadata > recognizes conditional build-test-proof step including post-replay Decision Pause before build-summary
AssertionError: expected [ 'build-branch-sync', …(21) ] to include 'build-test-proof'
 ❯ .bkit/core/engine/checks/status-holes.test.ts:2165:36
    2163|   it("recognizes conditional build-test-proof step including post-repl…
    2164|     const buildContract = deriveContract(flowMd("build"), "build");
    2165|     expect(buildContract.universe).toContain("build-test-proof");
       |                                    ^
    2166|
    2167|     const step15Md = [

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 81 passed (82)
   Start at  16:55:13
   Duration  3.91s (tests 84%, transform 7%, import 7%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-hJUsmq/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/untrusted-fence.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/untrusted-fence.test.ts

Found 0 warnings and 0 errors.
Finished in 258ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/untrusted-fence.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/untrusted-fence.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (25 tests | 1 failed) 54ms
   ❯ untrusted-fence (25)
     ✓ the fence is written once, by bkit context run-block (8)
       ✓ enumerates workflow files (not vacuous) 3ms
       ✓ .bkit/core/workflows/bkit-auto.md prints no fence line of its own 1ms
       ✓ .bkit/core/workflows/bkit-build.md prints no fence line of its own 1ms
       ✓ .bkit/core/workflows/bkit-debug.md prints no fence line of its own 1ms
       ✓ .bkit/core/workflows/bkit-design.md prints no fence line of its own 1ms
       ✓ .bkit/core/workflows/bkit-plan.md prints no fence line of its own 1ms
       ✓ .bkit/core/workflows/bkit-ship.md prints no fence line of its own 1ms
       ✓ any other copy of the instruction lines is the whole fence, in order 26ms
     ✓ the payload is wrapped once, never twice (14)
       ✓ .agents/context.md fetch blocks emit no fence of their own 1ms
       ✓ .bkit/templates/context/bkit-cloudrun.md fetch blocks emit no fence of their own 1ms
       ✓ .bkit/templates/context/bkit-expo.md fetch blocks emit no fence of their own 1ms
       ✓ .bkit/templates/context/bkit-github.md fetch blocks emit no fence of their own 1ms
       ✓ .bkit/templates/context/bkit-inngest.md fetch blocks emit no fence of their own 1ms
       ✓ .bkit/templates/context/bkit-maestro.md fetch blocks emit no fence of their own 0ms
       ✓ .bkit/templates/context/bkit-playwright.md fetch blocks emit no fence of their own 0ms
       ✓ .bkit/templates/context/bkit-resend.md fetch blocks emit no fence of their own 0ms
       ✓ .bkit/templates/context/bkit-sentry.md fetch blocks emit no fence of their own 0ms
       ✓ .bkit/templates/context/bkit-serena.md fetch blocks emit no fence of their own 0ms
       ✓ .bkit/templates/context/bkit-stripe.md fetch blocks emit no fence of their own 0ms
       ✓ .bkit/templates/context/bkit-supabase.md fetch blocks emit no fence of their own 0ms
       ✓ .bkit/templates/context/bkit-tavily.md fetch blocks emit no fence of their own 0ms
       ✓ .bkit/templates/context/bkit-vercel.md fetch blocks emit no fence of their own 0ms
     ❯ subagents reading untrusted artifacts are told so on spawn (3)
       ✓ announces related external evidence to every consuming agent 3ms
       ✓ .bkit/core/workflows/bkit-debug.md names untrusted input on the Context: line above each Read: 1ms
       × bkit-build.md names build-unproven-evidence untrusted input on the Context: line above Read: 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/untrusted-fence.test.ts > untrusted-fence > subagents reading untrusted artifacts are told so on spawn > bkit-build.md names build-unproven-evidence untrusted input on the Context: line above Read:
AssertionError: no build-unproven-evidence- Read: line found in .bkit/core/workflows/bkit-build.md: expected 0 to be greater than 0
 ❯ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts:190:9
    188|         readLines.length,
    189|         `no build-unproven-evidence- Read: line found in ${rel}`,
    190|       ).toBeGreaterThan(0);
       |         ^
    191|       for (const { i } of readLines) {
    192|         expect(namesUntrustedInput(lines[i - 1]), `${rel}:${i + 1}`).t…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 24 passed (25)
   Start at  16:55:19
   Duration  1.12s (transform 47%, import 36%, tests 8%, setup 8%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-lUwsBK/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/summary.test.ts

Found 0 warnings and 0 errors.
Finished in 237ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/summary.test.ts`

````

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/summary.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts (147 tests | 1 failed) 868ms
   ✓ refOf (3)
     ✓ gives #N for a numeric issue segment 3ms
     ✓ gives the uppercase key for a prefixed issue segment 1ms
     ✓ gives no ref for a FID with no issue segment, or under no tracker 0ms
   ✓ buildSummary (102)
     ✓ renders build Skills section with per-group given and deduplicated read SKILL.md paths 9ms
     ✓ omits build Skills when ordinary build logs contain no skill evidence 1ms
     ✓ renders ship Pruned Skills section from ship-prune-skills.md 1ms
     ✓ puts a headingless skipped prune report under the Pruned Skills heading 0ms
     ✓ writes the header every reader expects, and the next step with the ref 1ms
     ✓ the summary lists tests that changed hands 1ms
     ✓ writes Publish: held when publish is false 1ms
     ✓ writes Publish: pr by default 0ms
     ✓ writes Docs: not synced on a held summary 1ms
     ✓ keeps the verdict and next step unchanged by publish 0ms
     ✓ a plan review resolved by its passing apply step leaves a passing summary and history 1ms
     ✓ a group check whose fix moved to a new group is resolved by the later whole-run checks 2ms
     ✓ a group check's CONCERNS is not cleared by the whole-run checks 1ms
     ✓ a build challenge cannot be cleared by unrelated fix tasks or a decision 3ms
     ✓ design clears only the review covered by a passing update 1ms
     ✓ plan clears only the review covered by a passing update 1ms
     ✓ does not inherit a previous summary verdict when recomputing resolved work 1ms
     ✓ retains unrelated concerns after resolving a review 0ms
     ✓ an update that applies critical review findings leaves only its optional concerns 0ms
     ✓ a spike's disproven claims can be addressed without hiding unsettled claims 1ms
     ✓ a spike FAIL before a design update that is not a PASS (5)
       ✓ a CONCERNS update answers the disproven claims and keeps unsettled claims as concerns 1ms
       ✓ a CONCERNS update with no unsettled claims leaves only its own concern 1ms
       ✓ a FAIL update leaves the spike failure 0ms
       ✓ a CONCERNS update leaves the spike failure when `Unsettled` is missing 0ms
       ✓ a CONCERNS update leaves the spike failure when `Unsettled` is empty 0ms
     ✓ retains remediation warnings and unrelated group failures after a verification PASS 0ms
     ✓ uses the latest verification and preserves earlier attempts in history 0ms
     ✓ resolves two challenge findings at one line through their own verified tasks 5ms
     ✓ a closed LOW deferral resolves its finding under the title key or a location-only key 2ms
     ✓ resolves challenge findings only through their matching round's verified tasks 12ms
     ✓ a later verification covering the complete plan resolves its currency findings 1ms
     ✓ a group's failed execution stays unresolved when verification still has concerns 2ms
     ✓ a group's gaps fix FAIL resolved by that group's later PASS verify is historical 1ms
     ✓ a holistic gaps fix FAIL resolved by a later PASS holistic verify is historical 0ms
     ✓ a red holistic gate (2)
       ✓ a red holistic gate is resolved by a later passing Step 12 run 0ms
       ✓ a red holistic gate with no later passing Step 12 run stays a finding 0ms
     ✓ a fix round answered by the gate re-run (12)
       ✓ a gate-only Try again by owner clears the no-code fixer's FAIL when its gate passes directly 6ms
       ✓ a gate-only Try again by worker clears the no-code fixer's FAIL when its gate passes directly 4ms
       ✓ a gate-only Try again by manager clears the no-code fixer's FAIL when its gate passes directly 2ms
       ✓ a gate re-run answered by owner with why rerun resolves the failed gate 1ms
       ✓ a gate re-run answered by manager with why rerun resolves the failed gate 1ms
       ✓ keeps a fix round red when a retry lacks a qualifying pause or a direct passing gate for that attempt 21ms
       ✓ a holistic fix round FAIL is answered by the holistic gate passing on the re-run 1ms
       ✓ a group fix round FAIL with no passing holistic verify after it is answered by that group's gate passing on the re-run 7ms
       ✓ a fix round FAIL whose pause saw source change, or recorded no source-changed fact, stays FAIL 1ms
       ✓ a pause for the other loop, a gate whose last run is not a clean PASS, or a re-run before the fix round leaves the FAIL 2ms
       ✓ a fix round FAIL with no later passing gate, or a pause not closed by the re-run, stays FAIL 1ms
       ✓ a group fix round FAIL followed by another group's passing gate stays FAIL 1ms
     ✓ a holistic pause (5)
       ✓ an all-Accept holistic pause settles the holistic FAIL before it 1ms
       ✓ an all-Accept holistic pause with a Decide loop question settles the holistic FAIL 1ms
       ✓ a holistic pause with a Fix now item settles nothing 1ms
       ✓ buildSummary delegates pause resolution to settledPause and refuses all-Accept pauses missing Source changed, carrying Gate FAIL, or holding rejected items 2ms
       ✓ a holistic pause settled by an accepted pause resolves the whole-run failed rows before it 1ms
     ✓ a later PASS whole-plan verify resolves a group's failed execution and gaps fix 1ms
     ✓ a later passing test run resolves a failed test-failure fix 1ms
     ✓ a test-fix FAIL resolved by a later passing test run on the same scope is historical 1ms
     ✓ a debug fix FAIL resolved by a later passing debug test run is historical 1ms
     ✓ a build-failure-diagnose FAIL resolved by a later passing test run on the same scope is historical 0ms
     ✓ a debug-failure-diagnose FAIL resolved by a later passing test run on the same scope is historical 0ms
     ✓ a debug-failure-diagnose FAIL answered by a later same-scope pass still holds the debug summary at FAIL 0ms
     ✓ a diagnose FAIL with no later passing same-scope test run is still a FAIL 0ms
     ✓ a diagnose FAIL followed by a passing run on a different scope still counts 0ms
     ✓ a diagnose FAIL followed by a passing run with no scope still counts 0ms
     ✓ a debug-failure-soak FAIL followed by a passing same-scope run still counts 0ms
     ✓ a debug fix FAIL after a CI-sourced round is not resolved by a local pass 0ms
     ✓ the Challenge section says when challenge-1 was skipped for a small change 0ms
     ✓ the Challenge section lists out-of-goal deferrals apart from LOW ones 0ms
     ✓ debug with Reproduced: NO recommends a repro re-run, not FAIL 0ms
     ✓ ship PASS says no further command; FAIL goes back to /bkit-ship 0ms
     ✓ prints plans with covered workstreams 0ms
     ✓ a one-workstream design shows one plan and /bkit-plan on its own ref 0ms
     ✓ two plans ask to file plan issues first 0ms
     ✓ copies the organised design's Risks & Open Questions under ## Open Questions 0ms
     ✓ a design with no organised design says None under ## Open Questions 0ms
     ✓ copies the plan's Acceptance Scenario and Open Questions word for word 1ms
     ✓ a build with no plan file fails, even when every step passed 0ms
     ✓ a missing plan file fails only the build summary 0ms
     ✓ a build's last unanswered verify FAIL fails it 0ms
     ✓ lists open BLOCKED lines, accepted gaps, undecided pauses and TEST EXCEPTION fields 2ms
     ✓ keeps a repaired Task blocker in history rather than current action items 1ms
     ✓ keeps a repaired Step blocker in history rather than current action items 0ms
     ✓ keeps a repaired Gap blocker in history rather than current action items 0ms
     ✓ lists each sub-bullet of a nested TEST EXCEPTION field with its task and reason 1ms
     ✓ renders unfilled project docs with path, state, and templates action line and omits section when empty 1ms
     ✓ counts a lettered Accept decision as accepted at the Decision Pause 1ms
     ✓ an uncounted VERIFY_GAPS pause from verify in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted TESTS_LOOP pause from tests in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted CHALLENGE pause from challenge in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q1 0ms
     ✓ buildSummary reads a lettered decision in a per-line file as Accept 1ms
     ✓ a verify pause's group (11)
       ✓ a verify pause's Fix now group is resolved once each fix task is verified 2ms
       ✓ a verify pause before the round limit resolves its Fix now group the same way 1ms
       ✓ a verify pause clears its group's FAIL only when every item is answered 2ms
       ✓ a Fix now item clears its group's FAIL only through a ticked task its own group verified after the pause 5ms
       ✓ a verify pause clears only the group its Group header names 2ms
       ✓ a Fix now item without a Fix task line or naming a missing task keeps its group's FAIL 2ms
       ✓ a paused group's CONCERNS rows stay concerns after its Fix now task is verified 1ms
       ✓ a holistic or challenge decision file clears no group rows 2ms
       ✓ a group that paused more than once is settled by its latest qualifying decision 2ms
       ✓ an Accept-only verify pause resolves its group's FAIL rows before the pause 1ms
       ✓ a verify pause settled by an accepted pause resolves the same failed rows as the two blocks it replaces 2ms
     ✓ renders Manager Unsticks section with episode count, effort/model before and after, files, and why, and omits it when none exist 1ms
     ✓ groups multi-commit episodes once and excludes owner-directed fixes from Manager Unsticks 1ms
   ❯ buildSummary (42)
     ✓ puts Decisions Taken Without You right after the Verdict block in every workflow 1ms
     ✓ reads None when the run took no choice without the owner 1ms
     ✓ renders a build row with its point, choice, reason, why, runtime and file 1ms
     ✓ a choice line names who decided before how 1ms
     ✓ a manager answer in a managed run reaches the build summary 1ms
     ✓ marks a build row that needs confirmation 1ms
     ✓ renders a grill row as the design assumes 1ms
     ✓ renders a settled-question row with its evidence and keeps a PASS run at PASS 1ms
     ✓ decisions taken without you print the step 1ms
     ✓ agent-written decision rows are listed for the owner 1ms
     ✓ reports unavailable linkage for unlinked agent ledger rows without listing them 0ms
     ✓ lists automatic Fix now and Try again rows and keeps the verdict PASS 0ms
     ✓ lists a headless Fix now once after its fix task is recorded 0ms
     ✓ makes a design CONCERNS for assumed grill answers 0ms
     ✓ lists build's assumed accepts once, not under Risks and Action Items 1ms
     ✓ lists legacy assumed accepts when no row covers them 0ms
     ✓ lists a union-merged duplicate row once 0ms
     ✓ ship lists the feature's earlier design, build and debug rows 0ms
     ✓ ship gives each rolled-up assumed accept its state at ship 3ms
     ✓ ship lists unconfirmed items in the section with no separate heading 1ms
     ✓ lists a rolled-up grill row and keeps a PASS ship at PASS 0ms
     ✓ ship reports state unknown, not confirmed, for an assumed accept no answer row settles 1ms
     ✓ a manager Accept is listed as assumed, not confirmed by you, at ship 1ms
     ✓ ship renders state unknown for a rolled-up build row whose decision file is gone 0ms
     ✓ plan review verdict and Decisions Taken Without You (10)
       ✓ holds build verdict at CONCERNS and leads with Built from a plan you haven't reviewed when no owner answer exists 2ms
       ✓ allows build verdict PASS when a real From: plan build-decision artifact has an owner decision-answer row 1ms
       ✓ lists unreviewed plan under Decisions Taken Without You even when boxes in the plan are ticked 0ms
       ✓ ship summary does not flag an earlier assumed PLAN_REVIEW pause when a later PLAN_REVIEW pause is owner-confirmed 14ms
       ✓ does not claim ship asks for confirmation in build summary once owner confirmed an assumed build.plan review 1ms
       ✓ buildSummary preserves Q2 assumed or accepted items on a PLAN_REVIEW decision file 1ms
       ✓ stateAtBuild and stateAtShip do not claim owner confirmation when owner answered Stop over an assumed PLAN_REVIEW 2ms
       ✓ ship summary does not print Not confirmed at ship for an earlier suppressed PLAN_REVIEW choice row when a later PLAN_REVIEW is owner-confirmed 1ms
       ✓ build summary does not print ship asks for an earlier assumed PLAN_REVIEW choice row when a later PLAN_REVIEW pause is owner-confirmed 1ms
       ✓ stateAtBuild does not report Confirmed by you when owner answers Stop on an assumed build.plan pause 1ms
     ✓ buildSummary floors a raw PASS build-challenge row via reviewVerdict when unchecked or unsettled findings remain 2ms
     ✓ buildSummary does not stay PASS when an unsettled HIGH or CRITICAL finding has a verified task without a red test 1ms
     ✓ buildSummary uses later-round finding checks to settle round-1 CRITICAL findings and deduplicates cross-round lists 1ms
     ✓ plan summary floors overall verdict and Steps and Assessment History tables below PASS when plan-review has reviewFindings null or an unchecked possible CRITICAL 44ms
     ✓ design summary keeps CONCERNS in overall verdict and tables when an unsettled CRITICAL finding was applied for Risks and Open Questions 41ms
     ✓ plan summary floors unchecked possible CRITICAL below PASS before check and reads PASS once rejected by finding-check with passing apply step 87ms
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 480ms
     × renders side-by-side Test Proofs table when test-proof rows exist and omits it on clean builds 14ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > renders side-by-side Test Proofs table when test-proof rows exist and omits it on clean builds
AssertionError: expected 'Verdict: PASS\nFailures: 0\n<!-- verd…' to contain '## Test Proofs\n'

- Expected
+ Received

- ## Test Proofs
+ Verdict: PASS
+ Failures: 0
+ <!-- verdict:end -->
+
+ # Build Summary
+
+ ## Verdict
+
+ PASS
+
+ - No unresolved finding, failing check, open task, accepted limitation or open deferral.
+
+ Plan tasks: 1 of 1 ticked in `docs/plans/p-plan.md`.
+
+ Publish: pr
+
+ ## Decisions Taken Without You
+
+ None
+
+ ## Steps
+
+ | Step | Verdict | Failures | Attempts | Artifact |
+ | --- | --- | --- | --- | --- |
+
+ ## Resolved Findings
+
+ None
+
+ ## Assessment History
+
+ | Step | Verdict | Attempt | Artifact |
+ | --- | --- | --- | --- |
+
+ ## Challenge
+
+ None
+
+ ## Tests
+
+ None recorded.
+
+ ## Risks and Action Items
+
+ None
+
+ ## Recommended Next Step
+
+ ```text
+ /bkit-ship #412
+ ```


 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:4686:16
    4684|
    4685|     const md = buildSummary(input({ rows })).markdown;
    4686|     expect(md).toContain("## Test Proofs\n");
       |                ^
    4687|     const section = md.split("## Test Proofs\n")[1]!.split("\n## ")[0]…
    4688|     expect(section).toContain("a.test.ts");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 146 passed (147)
   Start at  16:55:22
   Duration  1.79s (tests 64%, import 18%, transform 14%, setup 4%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-AKzYJm/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````

## Lint output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/run-facts.test.ts

Found 0 warnings and 0 errors.
Finished in 277ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > ignores unreadable Codex rollouts outside the run window unless the run names them
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > keeps an unreadable archived copy of a known Codex descendant in scope after close
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > A Codex rollout that cannot be read while listing makes the host's idle null
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > chatTimestamps returns null when a subagent chat of a single-host run cannot be read
[bkit-telemetry] chat file agent-1.jsonl not read: EACCES: permission denied, open 'agent-1.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > chatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps
[bkit-telemetry] chat file 22222222-3333-4444-5555-666666666666.jsonl not read: EACCES: permission denied, open '22222222-3333-4444-5555-666666666666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts (144 tests | 2 failed) 8441ms
   ✓ lineClass (1)
     ✓ splits changed files into code, tests and docs 4ms
   ✓ timeBlock / minutesOf (1)
     ✓ is start to end in minutes, to one decimal 2ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 438ms
     ✓ counts deleted lines into changed 433ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 754ms
     ✓ is null when first is not an ancestor of last, or either is missing 412ms
     ✓ is all zero for an empty range 196ms
   ✓ runStatusRows / stepsBlock / ciList (14)
     ✓ takes the workflow's rows from its start on, in time order 1ms
     ✓ leaves out engine-action rows (they carry no workflow) 5ms
     ✓ counts each step's rows and the minutes since the row before each; total = sum of byStep 2ms
     ✓ leaves a run's step minutes unchanged when journal rows land between step rows 1ms
     ✓ leaves a run's step minutes unchanged when a run-commits row lands between step rows 0ms
     ✓ starts a step clock at the previous step row, not at an invocation row 0ms
     ✓ starts a step clock at the previous step row, not at a ci-handoff row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-rejected row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-candidate row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-succeeded row 0ms
     ✓ is empty when the run has only its start row 0ms
     ✓ lists every close step's CI dispatch, in order, with outcome as status 1ms
     ✓ stepsBlock skips auto-decision rows in step minutes 0ms
     ✓ stepsBlock skips compaction-advice moment rows 0ms
   ✓ planBlock (6)
     ✓ counts task headings, not every `- [` line: sub-step checkboxes are not tasks 6ms
     ✓ planBlock reports converted when a convert row exists 3ms
     ✓ planBlock reads groups from the plan 4ms
     ✓ reads per task its Test first tests and distinct test files; null for a task without the field 4ms
     ✓ planTasks counts tasks per group 1ms
     ✓ is undefined when the feature has no plan file 3ms
   ✓ buildBlock (6)
     ✓ reads every verify and gaps-remediate round, the last holistic and challenge, and the red-test runs 3ms
     ✓ buildBlock keys verify attempts by group 0ms
     ✓ its totals match their parts: findings total = the four severities, redTests = the build-tests-red rows 2ms
     ✓ carries the latest challenge size gate on the challenge block 1ms
     ✓ counts challenge findings from appended tasks 1ms
     ✓ counts findings once the merge ran; empty without the build's steps 6ms
   ✓ restateOutcome (5)
     ✓ appends the run's outcome again with the dispatch added to ci; it supersedes the close's 78ms
     ✓ ending is close-failed when the dispatch is unresolved 71ms
     ✓ is logged and returns false with no workflow-done row carrying parentSha, or no outcome row for it 35ms
     ✓ restateOutcome writes an updated summary and handles older summaryless outcome rows 95ms
     ✓ restateOutcome ignores failed outcome rows sharing parentSha with a closed run 68ms
   ✓ agentContextBlock (47)
     ✓ per agent type: the largest context of any of its subagents and how many ran 11ms
     ✓ leaves out model calls outside the run, synthetic messages and malformed lines 7ms
     ✓ context block counts calls by their own time across the run's chats 9ms
     ✓ a chat fingerprint is fp: and the first 12 hex of sha256 of `<platform>:<id>` 1ms
     ✓ runChats: the run's session fingerprints, each once, in row order 1ms
     ✓ stepsBlock skips session and owner rows when timing a step 1ms
     ✓ stepsBlock times a gate step across its test-run rows 1ms
     ✓ a subagent without a meta file counts as `unknown` 4ms
     ✓ undefined, never a throw, without a session id, a transcript or a subagent in the run 8ms
     ✓ undefined, never a throw, when a folder cannot be read 8ms
     ✓ the block passes outcome-row validation 5ms
     ✓ hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID 1ms
     ✓ agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl 12ms
     ✓ antigravity transcripts handle partial fields, missing files and invalid brain entries 7ms
     ✓ agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls 20ms
     ✓ agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type 9ms
     ✓ agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host 24ms
     ✓ agentContextBlock for a Claude Code-only run opens no Antigravity conversation database 10ms
     ✓ agentContextBlock reads opencode session peaks using input plus cacheRead only and counts advised, unadvised, and unreadable per chat fingerprint 15ms
     ✓ agentContextBlock evaluates per-fingerprint peaks across multiple antigravity chats and dual-counts a recovered unreadable chat 5ms
     ✓ agentContextBlock emits context with sizeUnreadable on unreadable or tokenless recommend-once chats while preserving cross-host fallback 11ms
     ✓ agentContextBlock emits recommend-once counts when AGY_CLI_AUTO_COMPACT_OVERRIDE is unset and omits them when set 6ms
     ✓ agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent 11ms
     ✓ agentContextBlock classifies an Antigravity db chat with tokenless gen_metadata as sizeUnreadable instead of peak 0 11ms
     ✓ agentContextBlock preserves unreadable recommend-once fallback block when closing Claude Code chat has no subagents 5ms
     ✓ agentContextBlock lists compaction-advice sessions omitted from chats and counts recovered mid-step crossings 11ms
     ✓ agentContextBlock records OpenCode subagent peaks by agent type beside the orchestrator across the run's named chats 27ms
     ✓ agentContextBlock records Antigravity subagent peaks by agent type beside the orchestrator across the run's named chats 72ms
     ✓ agentContextBlock counts only the in-run calls of an OpenCode subagent that began before the run 13ms
     ✓ agentContextBlock counts only the in-run calls of an Antigravity subagent that began before the run 25ms
     ✓ agentContextBlock prefers a later host's unreadable-only block over an orchestrator-only Claude Code fallback 11ms
     ✓ agentContextBlock files a subagent with no agent name or an unsafe one under unknown on Claude Code and OpenCode 26ms
     ✓ agentContextBlock logs once per host for subagent chats whose model calls carry no time 31ms
     ✓ agentContextBlock files a named OpenCode fork's other children as subagents and leaves its unnamed root out 13ms
     ✓ agentContextBlock keeps a primary OpenCode block whose only in-run calls are a subagent's 16ms
     ✓ agentContextBlock records the Claude Code orchestrator peak from the main chat's calls inside the run beside its subagents 6ms
     ✓ agentContextBlock falls back from a Claude Code block holding only orchestrator and keeps it when no other host gives a block 12ms
     ✓ context block counts calls by their own time across the run's Codex chats 10ms
     ✓ agentContextBlock falls back to a Codex chat the run's session rows name when the closing Claude Code chat has no subagent calls 7ms
     ✓ agentContextBlock reads the Codex store only for a run whose session rows name Codex 7ms
     ✓ agentContextBlock tests point CODEX_HOME at a temporary folder 1ms
     ✓ agentContextBlock leaves out the subagents of an unnamed sibling of the run's named child chat 27ms
     ✓ modelsBlock records a run worked in a named child chat with that chat as main and leaves out its unnamed root and siblings 25ms
     ✓ agentContextBlock files a subagent named orchestrator under unknown, apart from the orchestrator chats 19ms
     ✓ agentContextBlock counts a subagent named after an Object.prototype property without polluting built-ins 30ms
     ✓ agentContextBlock files a Codex subagent named orchestrator under unknown 7ms
     ✓ agentContextBlock files Antigravity subagents named orchestrator or after an Object.prototype property under unknown without polluting built-ins 52ms
   ✓ claudeTranscripts (1)
     ✓ reads the session id from CLAUDE_CODE_SESSION_ID 0ms
   ✓ contextSource (3)
     ✓ names the closing chat only for the host hostChat names 0ms
     ✓ drops a Claude Code chat id inherited by a Codex chat 0ms
     ✓ contextSource populates opencodeSessionId only for opencode hostChat and sets overrideSet only when override env is non-empty 0ms
   ✓ antigravityTranscripts (2)
     ✓ reads ANTIGRAVITY_CONVERSATION_ID and names a folder only when ANTIGRAVITY_APP_DATA_DIR is set 0ms
     ✓ agentContextBlock reads an agy CLI chat when ANTIGRAVITY_APP_DATA_DIR is unset 5ms
   ✓ vitest.setup.ts host session isolation (2)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder 3142ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 1053ms
   ✓ planFiles (2)
     ✓ a single plan is the plan file 3ms
     ✓ reads only the plan file, never {FID}-plan-N.md files; none without it 7ms
   ✓ hostChat — host detection (11)
     ✓ a Codex run started from a Claude Code shell is codex: the nearest host process wins and the inherited CLAUDE_CODE_SESSION_ID is ignored 0ms
     ✓ a Cursor or OpenCode run launched by bkit cursor or bkit opencode from a Claude Code shell is recorded as that host with its own chat id 0ms
     ✓ each host's chat id comes from its own variable 0ms
     ✓ one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk 0ms
     ✓ a Codex run from a Claude Code shell is codex even when only the inherited Claude Code chat has a hook record 0ms
     ✓ a Cursor run launched by bkit cursor from a Claude Code shell is cursor when only the Claude Code hook record exists 0ms
     ✓ no hook record, no host program and no variable gives platform unknown 0ms
     ✓ a hook record confirms only the chat-id variable of the host and id it names 7ms
     ✓ readHostHooks reads no record from a state dir other users can write, or one reached through a symbolic link 5ms
     ✓ readHostHooks skips a record file that is a symbolic link and still reads the others 3ms
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 451ms
   ✓ modelsBlock (16)
     ✓ modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read 11ms
     ✓ a chat found only by repo, issue and time is marked matched 76ms
     ✓ a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build 60ms
     ✓ a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not 9ms
     ✓ modelsBlock records no agent name from a Task call that is not a plain agent identifier or names no installed agent file, and logs each one dropped without its value 8ms
     ✓ Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty 54ms
     ✓ modelsBlock leaves out a packed Antigravity call timed outside the run 17ms
     ✓ an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort 7ms
     ✓ a Cursor subagent transcript last written before the run gets no subagent entry 9ms
     ✓ a Claude Code run's models block copies no other host's chat database 9ms
     ✓ a run naming no host copies no host's chat database at close 5ms
     ✓ a run naming no host still reports its Codex chat as matched at close 84ms
     ✓ build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS 3ms
     ✓ build challenge verdict in run-facts folds unsettled round-1 HIGH finding when round 2 finishes PASS with empty findings 1ms
     ✓ buildBlock uses only the latest step-done attempt per round so a superseded null snapshot does not floor build challenge verdict 0ms
     ✓ buildBlock respects owner-accepted challenge findings when computing floored build.challenge.verdict 5ms
   ✓ buildBlock without strategy on gapsRemediate (1)
     ✓ buildBlock omits strategy from gapsRemediate entries 0ms
   ❯ five-way time split helpers in run-facts (21)
     ✓ reads Claude main and subagent chat timestamps for idle and records null on other hosts 6ms
     ✓ Idle minutes from shared/chats.ts record times merge orchestrator and subagent chats, keep only the run window, and feed #952's shared 5-minute calculator 6ms
     ✓ ignores unreadable Codex rollouts outside the run window unless the run names them 22ms
     ✓ keeps an unreadable archived copy of a known Codex descendant in scope after close 11ms
     ✓ A Codex rollout that cannot be read while listing makes the host's idle null 5ms
     ✓ Cursor chats return null without feeding chat start/end timestamps into the idle gap calculator 2ms
     ✓ No records, < 2 timestamps and unreadable chats return null (never 0) 6ms
     ✓ Antigravity conversation record times feed the idle calculator through AntigravityTranscripts 4ms
     ✓ chatTimestamps leaves out the times of an unnamed root and sibling worker chats 16ms
     ✓ chatTimestamps returns null for a run that also ran on Cursor 4ms
     ✓ chatTimestamps returns null when the closing chat is on Cursor 2ms
     ✓ populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied 2ms
     ✓ testsLockBlock prefers test-span rows over test-run rows to avoid double-counting and falls back to test-run when absent 0ms
     ✓ stepsBlock produces validate-clean total.split across many short steps without rounding drift 1ms
     ✓ chatTimestamps returns null when a subagent chat of a single-host run cannot be read 3ms
     ✓ chatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps 4ms
     ✓ testsLockBlock excludes lock-free null-slot and refused spans from heldMinutes 0ms
     ✓ stepsBlock isolates Object.prototype from __proto__ and constructor step names 1ms
     ✓ timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps 1ms
     × computes outcome.build.testProof counters from test-replay-receipt and test-proof rows 12ms
     × counts load-high tests-replay test-span waitMinutes and giveUps in outcome.testsLock 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > computes outcome.build.testProof counters from test-replay-receipt and test-proof rows
AssertionError: expected { verify: [], gapsRemediate: [], …(3) } to match object { testProof: { …(12) } }
(5 matching properties omitted from actual)

- Expected
+ Received

  {
-   "testProof": {
-     "hashDriftRefusals": 0,
-     "managerVerifiedClosures": 0,
-     "ownerWaivers": 0,
-     "replayAttempted": 2,
-     "replayRed": 1,
-     "replayRejectedFloor": 1,
-     "replaySkippedByReason": {
-       "shared-stack": 1,
-     },
-     "reviewerErrors": 0,
-     "unprovenInput": 3,
-     "verdictHistoryEquivalent": 1,
-     "verdictOwnerRequired": 0,
-     "verdictReplayProven": 1,
-   },
+   "challenge": null,
+   "gapsRemediate": [],
+   "holistic": null,
+   "redTests": 0,
+   "verify": [],
  }

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:5673:19
    5671|
    5672|     const block = buildBlock(rows, [], []);
    5673|     expect(block).toMatchObject({
       |                   ^
    5674|       testProof: {
    5675|         unprovenInput: 3,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > counts load-high tests-replay test-span waitMinutes and giveUps in outcome.testsLock
AssertionError: expected { slots: 2, heldMinutes: 1, …(2) } to deeply equal { slots: 2, heldMinutes: 1, …(2) }

- Expected
+ Received

  {
-   "giveUps": 1,
+   "giveUps": 0,
    "heldMinutes": 1,
    "slots": 2,
    "waitMinutes": 2,
  }

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:5721:34
    5719|     ];
    5720|
    5721|     expect(testsLockBlock(rows)).toEqual({
       |                                  ^
    5722|       slots: 2,
    5723|       heldMinutes: 1,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 142 passed (144)
   Start at  16:55:27
   Duration  9.32s (tests 95%, import 2%, transform 2%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-zGAvAU/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/ledgers/telemetry.test.ts

Found 0 warnings and 0 errors.
Finished in 232ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/ledgers/telemetry.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts (329 tests | 1 failed) 683ms
   ✓ test-run status row validation (2)
     ✓ accepts bounded CI evidence rows while preserving local exit validation 4ms
     ✓ accepts a counted CI evidence round and refuses 0 1ms
   ✓ identity — per-kind composite tuples (7)
     ✓ compliance: keyed by (repo, by.workflow, run.parentSha, rule.id) 1ms
     ✓ outcome: keyed by (repo, by.workflow, run.parentSha) — run.pr fallback when no parentSha 0ms
     ✓ counter: keyed by (repo, by.workflow, run.parentSha, counter.name) 0ms
     ✓ friction: keyed by (kind, repo, key) 0ms
     ✓ deferral: keyed by (kind, repo, key) 0ms
     ✓ failure: keyed by (kind, repo, key) 0ms
     ✓ composite tuple is DISTINCT from bare ts — same ts, different key → different identity 1ms
   ✓ severity — per-kind requirement + closed enum (62)
     ✓ friction carries severity 0ms
     ✓ deferral carries severity 0ms
     ✓ failure carries severity 0ms
     ✓ compliance does NOT carry severity 0ms
     ✓ outcome does NOT carry severity 0ms
     ✓ counter does NOT carry severity 0ms
     ✓ knowledge does NOT carry severity 0ms
     ✓ decision does NOT carry severity 0ms
     ✓ VALID_SEVERITIES is exactly CRITICAL|HIGH|MEDIUM|LOW 0ms
     ✓ accepts severity CRITICAL 2ms
     ✓ accepts severity HIGH 1ms
     ✓ accepts severity MEDIUM 0ms
     ✓ accepts severity LOW 0ms
     ✓ rejects a friction row with severity missing 1ms
     ✓ rejects a deferral row with severity missing 0ms
     ✓ rejects a failure row with severity missing 0ms
     ✓ rejects off-enum severity "low" 0ms
     ✓ rejects off-enum severity "normal" 0ms
     ✓ rejects off-enum severity "critical" 0ms
     ✓ rejects off-enum severity "blocker" 0ms
     ✓ rejects off-enum severity "advisory" 0ms
     ✓ rejects off-enum severity "Critical" 0ms
     ✓ rejects off-enum severity "" 0ms
     ✓ rejects severity on a kind that must not carry it 0ms
     ✓ accepts triage status "OPEN" on the severity kinds 0ms
     ✓ accepts triage status "TRIAGED" on the severity kinds 0ms
     ✓ accepts triage status "CLOSED" on the severity kinds 0ms
     ✓ rejects off-ladder status "WORKED_AROUND" on a severity kind 0ms
     ✓ rejects off-ladder status "Resolving" on a severity kind 0ms
     ✓ rejects off-ladder status "resolved" on a severity kind 0ms
     ✓ rejects off-ladder status "open" on a severity kind 0ms
     ✓ rejects off-ladder status "ACTIVE" on a severity kind 0ms
     ✓ rejects off-ladder status "" on a severity kind 0ms
     ✓ accepts decision status "ACTIVE" 0ms
     ✓ accepts decision status "SUPERSEDED" 0ms
     ✓ rejects triage status "OPEN" on a decision 0ms
     ✓ rejects triage status "CLOSED" on a decision 0ms
     ✓ rejects triage status "TRIAGED" on a decision 0ms
     ✓ accepts knowledge status "ACTIVE" 0ms
     ✓ accepts knowledge status "SUPERSEDED" 0ms
     ✓ accepts a knowledge row with status absent 0ms
     ✓ rejects triage status "OPEN" on knowledge 0ms
     ✓ rejects triage status "CLOSED" on knowledge 0ms
     ✓ rejects triage status "TRIAGED" on knowledge 0ms
     ✓ rejects status on a kind that must not carry it 1ms
     ✓ DEFERRAL_REASONS is exactly the four justifications, the two challenge reasons and the adjudicator verdict 0ms
     ✓ accepts deferral reason "scope-declared" 0ms
     ✓ accepts deferral reason "hard-blocked" 0ms
     ✓ accepts deferral reason "needs-decision" 0ms
     ✓ accepts deferral reason "own-cycle" 0ms
     ✓ accepts deferral reason "low-severity" 0ms
     ✓ accepts deferral reason "out-of-goal" 0ms
     ✓ accepts deferral reason "unjustified" 0ms
     ✓ rejects a deferral row with reason missing 0ms
     ✓ rejects off-enum deferral reason "blocked" 0ms
     ✓ rejects off-enum deferral reason "out of scope" 0ms
     ✓ rejects off-enum deferral reason "no time" 0ms
     ✓ rejects off-enum deferral reason "SCOPE-DECLARED" 0ms
     ✓ rejects off-enum deferral reason "" 0ms
     ✓ rejects reason on a kind that must not carry it 0ms
     ✓ parse still reads legacy free-text status rows 1ms
     ✓ parse still reads pre-severity rows 1ms
   ✓ updating a row — supersede by same-key append (4)
     ✓ a later same-key row wins the fold; the earlier one stays as history 1ms
     ✓ fold is last-wins by ts, not by file order 0ms
     ✓ fold orders ISO-string and missing ts deterministically, whatever the file order 0ms
     ✓ a reworded key forks the entry instead of updating it 0ms
   ✓ triage ladder — OPEN -> TRIAGED -> CLOSED (3)
     ✓ TRIAGE_STATUSES is exactly OPEN|TRIAGED|CLOSED 0ms
     ✓ the triaged kinds are exactly the severity-carrying kinds 0ms
     ✓ a triage sweep appends TRIAGED, and the entry stays open 0ms
   ✓ feature kind — .bkit/issues.jsonl (#380) (13)
     ✓ is a valid kind, keyed by (kind, repo, key) 0ms
     ✓ FEATURE_STATUSES is exactly the six-value phase ladder 0ms
     ✓ accepts status DESIGNED 0ms
     ✓ accepts status PLANNED 0ms
     ✓ accepts status BUILT 0ms
     ✓ accepts status DEBUGGED 0ms
     ✓ accepts status SHIPPED 0ms
     ✓ accepts status ABANDONED 0ms
     ✓ rejects a missing status — the roadmap has no phase to project without it 0ms
     ✓ rejects an off-ladder status 0ms
     ✓ does not carry severity — feature is not in SEVERITY_KINDS 0ms
     ✓ requires key, category, and description 0ms
     ✓ a same-key append folds last-wins to the latest phase 0ms
   ✓ chat kind — .bkit/stats.jsonl chat rows (5)
     ✓ is a valid kind keyed by kind + repo + key 1ms
     ✓ rejects a row without the join keys readers depend on 0ms
     ✓ carries no severity or status 0ms
     ✓ a resumed chat's new row folds over the first one 0ms
     ✓ leaves a workflow's telemetry report unchanged 3ms
   ✓ run kind — .bkit/stats.jsonl run rows (6)
     ✓ is a valid kind keyed by kind + repo + key 0ms
     ✓ rejects a row without the join keys readers depend on 0ms
     ✓ takes only the five endings 0ms
     ✓ carries no severity or status 0ms
     ✓ a grown run log's new row folds over the first one 0ms
     ✓ leaves the telemetry report of the same workflow unchanged 1ms
   ✓ jsonl.md examples — validated against the codec (6)
     ✓ every full example row is a valid event 7ms
     ✓ every example field is a Generic Field or listed in its kind's Per-Kind Fields row 5ms
     ✓ every kind has a worked example 3ms
     ✓ no example puts an agent name in by.step 2ms
     ✓ by.model appears exactly where by.subagent does — never on an orchestrator row 1ms
     ✓ the triaged kinds' examples carry severity and references 2ms
   ✓ repo slug — one resolver, from the git remote (13)
     ✓ parses "https://github.com/owner/repo.git" -> "owner/repo" 1ms
     ✓ parses "https://github.com/owner/repo" -> "owner/repo" 0ms
     ✓ parses "git@github.com:owner/repo.git" -> "owner/repo" 0ms
     ✓ parses "ssh://git@github.com/owner/repo.git" -> "owner/repo" 0ms
     ✓ parses "  https://github.com/owner/repo.git\n" -> "owner/repo" 0ms
     ✓ returns empty rather than guessing for "" 0ms
     ✓ returns empty rather than guessing for "not-a-url" 0ms
     ✓ returns empty rather than guessing for "https://github.com/" 0ms
     ✓ returns empty rather than guessing for "reponame" 0ms
     ✓ a scoped npm package name must NEVER become the slug 0ms
     ✓ resolves the slug from a repo's origin remote 85ms
     ✓ returns empty for a git repo with no origin remote 65ms
     ✓ returns empty for a directory that is not a git repo 17ms
   ✓ resolveGitSha — parentSha must be a real SHA before it reaches a row (7)
     ✓ resolves a rev to a hex SHA the grader's guard accepts 15ms
     ✓ never returns the rev it was given 19ms
     ✓ gives DIFFERENT SHAs for different revs — so identity cannot collapse runs 36ms
     ✓ returns empty for unresolvable "no-such-rev" 15ms
     ✓ returns empty for unresolvable "HEAD~99999" 19ms
     ✓ returns empty for unresolvable "" 15ms
     ✓ returns empty outside a git repo rather than throwing 15ms
   ✓ workflowTelemetry — ledger-health readout (no workflow) (5)
     ✓ names the unknown-version bucket instead of leaving it empty 2ms
     ✓ reports 0 malformed as a single 0 when nothing is malformed 2ms
     ✓ counts malformed lines by parsing, not by regex 2ms
     ✓ counts per-workflow ENTITIES, so an updated row is not counted twice 2ms
     ✓ omits the chain line when no workflow is given 1ms
   ✓ validate — A2-mandatory envelope fields (19)
     ✓ accepts a valid compliance event 0ms
     ✓ accepts a valid outcome event 0ms
     ✓ accepts an outcome event with valid per-tier ship.coverage 0ms
     ✓ rejects an outcome event with non-object ship.coverage 0ms
     ✓ rejects an outcome event with a non-numeric coverage metric 0ms
     ✓ accepts a valid counter event 0ms
     ✓ accepts a valid friction event 0ms
     ✓ accepts a valid deferral event 0ms
     ✓ accepts a valid failure event 0ms
     ✓ rejects event missing mandatory field: ts 0ms
     ✓ rejects event missing mandatory field: kind 0ms
     ✓ rejects event missing mandatory field: repo 0ms
     ✓ rejects event missing mandatory field: bkit 0ms
     ✓ rejects event missing mandatory field: by 0ms
     ✓ rejects event missing by.step 0ms
     ✓ rejects event missing bkit.version 0ms
     ✓ rejects unknown kind 0ms
     ✓ rejects non-object input 0ms
     ✓ rejects counter with invalid counter.source 0ms
   ✓ fold — composite-identity dedup (6)
     ✓ folds same-key compliance rows to latest (higher ts) 0ms
     ✓ two same-ts same-key rows (merge=union duplicate) fold to ONE via composite identity 0ms
     ✓ two same-ts DIFFERENT-key rows (same ts, different rule) → TWO entries 0ms
     ✓ folds outcome rows by (repo, run.pr) 0ms
     ✓ folds friction rows by (kind, repo, key) 0ms
     ✓ empty events → empty state 0ms
   ✓ lineage — firstTs / updates on keyed rows (14)
     ✓ AGED_KINDS names the five keyed ledger kinds 0ms
     ✓ validate accepts firstTs <= ts and a positive-integer updates on every aged kind 0ms
     ✓ validate rejects a firstTs later than ts, or not a number 0ms
     ✓ validate rejects updates that is zero, negative or fractional 0ms
     ✓ validate rejects firstTs / updates on kinds outside AGED_KINDS 0ms
     ✓ lineage counts rows and takes the earliest ts 0ms
     ✓ lineage continues a stamped row's count and keeps its firstTs 0ms
     ✓ lineage counts same-ts rows once, keeping the larger stamped count 0ms
     ✓ lineage leaves firstTs out when no row carries a numeric ts 0ms
     ✓ placeLineage puts firstTs + updates right after ts, replacing stale values 0ms
     ✓ withLineage stamps a first row firstTs = ts, updates = 1 1ms
     ✓ withLineage carries forward from same-identity prior rows only 0ms
     ✓ withLineage replaces caller-supplied firstTs / updates 0ms
     ✓ withLineage passes keyless and non-aged rows through untouched 0ms
   ✓ parse — tolerant reader (8)
     ✓ parses valid NDJSON lines 0ms
     ✓ skips blank lines, does NOT count them as malformed 0ms
     ✓ counts a malformed (truncated trailing) line via malformedLineCount, does NOT throw 0ms
     ✓ counts a malformed line in the MIDDLE of the file, does NOT throw 0ms
     ✓ parses empty string → zero events, zero malformed 0ms
     ✓ NEVER throws on any input (fuzz) 1ms
     ✓ keeps ALL well-formed rows regardless of bkitVersion (no version gating) 0ms
     ✓ parse keeps an old row with subPlans 1ms
   ✓ outcome — shape and inline-jq parity (9)
     ✓ close-gate-shaped outcome validates successfully 0ms
     ✓ validate refuses plan.source brief on write 0ms
     ✓ accepts held in outcome and run endings 0ms
     ✓ validate accepts outcome.models entries and refuses an unknown role or source 1ms
     ✓ validate refuses an outcome models entry whose agent is over 128 characters or holds a control character, without echoing it 1ms
     ✓ keeps publish false on the outcome row 1ms
     ✓ rejects a non-boolean publish 0ms
     ✓ folds outcome by (repo, run.pr) 0ms
     ✓ inline-jq parity: jq-shaped row parses identically under parse() 1ms
   ✓ appendLine (1)
     ✓ serializes event to JSON string parseable back to same shape 0ms
   ✓ constants (1)
     ✓ MAX_ROWS_BEFORE_ROLLUP is a concrete number (not TODO) 0ms
   ✓ foldFrom — several ledger files (5)
     ✓ reads hot file and returns rowCount 2ms
     ✓ folds two files together 2ms
     ✓ missing paths are silently skipped 1ms
     ✓ emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP 51ms
     ✓ surfaces malformedLineCount from hot file 1ms
   ✓ workflowTelemetry — per-workflow summary signals (2)
     ✓ produces lines with rowCount, malformed, and per-version counts 1ms
     ✓ emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded 40ms
   ✓ workflowTelemetry — this-run vs med·5 baseline (7)
     ✓ shows THIS run's values against med·5 of the previous same-workflow runs 2ms
     ✓ workflowTelemetry splits the baseline on converted 2ms
     ✓ shows an ending row for a held close 1ms
     ✓ prints — for the baseline until at least 3 prior runs exist 1ms
     ✓ omits absent conditional metrics but shows ledgers.friction.added even at 0 1ms
     ✓ adds a this-run compliance line matched by run.parentSha 1ms
     ✓ adds the run's *_ATTEMPT counter matched by run.parentSha 1ms
   ✓ humanizeDuration (5)
     ✓ formats 45 seconds as 45s 0ms
     ✓ formats 480 seconds as 8m 0ms
     ✓ formats 1980 seconds as 33m 0ms
     ✓ formats 3600 seconds as 1h 0ms
     ✓ formats 7860 seconds as 2h11m 0ms
   ✓ telemetry-invariant (7)
     ✓ WS3-T4: bkit-telemetry-invariant — counters.verifyAttempt == count of plan-verify rows (7)
       ✓ invariant passes when verifyAttempt count matches plan-verify step count (1 attempt) 0ms
       ✓ invariant passes when verifyAttempt count matches plan-verify step count (3 attempts) 0ms
       ✓ fold deduplicates verifyAttempt counter by (repo, by.workflow, run.parentSha, counter.name) identity 0ms
       ✓ non-verifyAttempt counter rows do not count toward the invariant 0ms
       ✓ malformed JSONL lines are tolerated; invariant still passes over valid rows 0ms
       ✓ verifyAttempt counter.source must be shell-bus post-WS3 (structural trust tier) 0ms
       ✓ invariant holds with empty log (zero attempts == zero verify steps) 0ms
   ✓ mintTs (2)
     ✓ moves a whole-second clock reading 1 ms on 3ms
     ✓ follows `after` when the clock has not passed it, never landing on a whole second 0ms
   ✓ writerProblem (16)
     ✓ admits a listed subagent and the listed orchestrator 0ms
     ✓ admits a direct chat (utility) on decision rows 0ms
     ✓ admits a direct chat (utility) on deferral rows 0ms
     ✓ accepts a deferral row written by bkit-design-update 0ms
     ✓ admits a direct chat (utility) on knowledge rows 0ms
     ✓ accepts a knowledge row written by bkit-build-plan-tests 0ms
     ✓ admits any agent on knowledge rows, as a discovered gotcha 0ms
     ✓ admits a direct chat (utility) on friction rows 0ms
     ✓ admits a direct chat (utility) on compliance rows 0ms
     ✓ admits a direct chat (utility) on counter rows 0ms
     ✓ admits a direct chat (utility) on outcome rows 0ms
     ✓ refuses an unlisted subagent or orchestrator 0ms
     ✓ admits the auto orchestrator on friction rows 0ms
     ✓ holds model to subagent rows 0ms
     ✓ admits any author on an any-agent kind 0ms
     ✓ admits each closing workflow on the stats kinds, and refuses audit and any subagent 0ms
   ✓ writer sets in telemetry.ts match the jsonl.md table (9)
     ✓ every kind appears in exactly one ledger 0ms
     ✓ decisions / decision: the doc row names docs/decisions.jsonl and the same writers 1ms
     ✓ deferrals / deferral: the doc row names docs/deferrals.jsonl and the same writers 1ms
     ✓ failures / failure: the doc row names docs/failures.jsonl and the same writers 0ms
     ✓ knowledge / knowledge: the doc row names docs/knowledge.jsonl and the same writers 0ms
     ✓ friction / friction: the doc row names .bkit/friction.jsonl and the same writers 0ms
     ✓ stats / compliance: the doc row names .bkit/stats.jsonl, a close-step writer and no subagent 0ms
     ✓ stats / counter: the doc row names .bkit/stats.jsonl, a close-step writer and no subagent 1ms
     ✓ stats / outcome: the doc row names .bkit/stats.jsonl, a close-step writer and no subagent 0ms
   ✓ normalize — schema-1 rows to schema 2 (13)
     ✓ compliance: rule / result / evidence / parentSha move into run and rule; phase is dropped 0ms
     ✓ counter: counterName / Value / Source and parentSha move into counter and run 0ms
     ✓ outcome: run fields move into their blocks; the fields with no place are dropped 0ms
     ✓ chat: every schema-1 field lands in its block, and the totals hold 2ms
     ✓ run: every schema-1 field lands in its block, and the totals hold 2ms
     ✓ a keyed kind (deferral) moves its top fields into bkit / by and keeps its payload 0ms
     ✓ a row carrying schema passes through unchanged 0ms
     ✓ bkitVersion "none" becomes bkit.version null 0ms
     ✓ a non-object reads as an empty row 0ms
     ✓ phase is dropped, outcome redTests moves into build, any kind's parentSha into run 0ms
     ✓ chat: an opencode row's bash categories land on its lowercase bash tool 0ms
     ✓ chat: usage.total.tokens is the sum of its models, as a fresh scan writes it 0ms
     ✓ null or empty workflow / subagent / model are left out of by 0ms
   ✓ fold — schema-1 and schema-2 rows of one identity (1)
     ✓ fold the two into one entry; the newer ts wins whichever shape it has 0ms
   ✓ totals — validate refuses a total that does not match its parts (23)
     ✓ lines.total.added = code + tests + docs 1ms
     ✓ lines.total.deleted = code + tests + docs 0ms
     ✓ lines.total.files = code + tests + docs 0ms
     ✓ lines.total.changed = added + deleted 0ms
     ✓ time.totalMinutes = end - start, within 0.1 0ms
     ✓ chat time.activeMinutes = the sum of time.spans 0ms
     ✓ usage.*.tokens.read = input + cacheWrite + cacheRead 3ms
     ✓ usage.total.turns / tokens = the sum of usage.byModel 4ms
     ✓ usage.total.compactions = usage.main + every agent's usage 0ms
     ✓ accepts additive compactionRulesRereads and rejects mismatched totals while keeping older rows valid 0ms
     ✓ usage.total.context.peak = the max of usage.main and every agent instance 1ms
     ✓ agents.total.n = the sum of byAgent 1ms
     ✓ agents.total.errors = the sum of byAgent 0ms
     ✓ agents.byAgent.*.n = the length of its instances 0ms
     ✓ tools.total.calls = the sum of byTool 0ms
     ✓ tools.total.errors = the sum of byTool 0ms
     ✓ bkit.cli.total = the sum of byVerb 0ms
     ✓ steps.total.n = the sum of byStep 0ms
     ✓ steps.total.totalMinutes = the sum of byStep, within 0.1 per part 0ms
     ✓ steps.total.activeMinutes = the sum of byStep, within 0.1 per part 0ms
     ✓ totalsProblem sums groups 1ms
     ✓ build.redTests = steps.byStep["build-tests-red"].n 0ms
     ✓ build.challenge.findings.total = the sum of the four severities 0ms
   ✓ validate — schema-2 top section (18)
     ✓ refuses a row without schema: 3 0ms
     ✓ refuses a top-level bkitVersion 0ms
     ✓ refuses a top-level workflow 0ms
     ✓ refuses a top-level step 0ms
     ✓ refuses a top-level subagent 0ms
     ✓ refuses a top-level model 0ms
     ✓ refuses by.model without by.subagent 0ms
     ✓ accepts an outcome with time: null 0ms
     ✓ accepts bkit.version null on chat and run rows 0ms
     ✓ refuses bkit.version null on a compliance row 0ms
     ✓ refuses bkit.version null on a counter row 0ms
     ✓ refuses bkit.version null on a outcome row 0ms
     ✓ refuses bkit.version null on a friction row 0ms
     ✓ refuses bkit.version null on a deferral row 0ms
     ✓ refuses bkit.version null on a failure row 0ms
     ✓ refuses bkit.version null on a knowledge row 0ms
     ✓ refuses bkit.version null on a decision row 0ms
     ✓ refuses bkit.version null on a feature row 0ms
   ✓ verified model attribution (1)
     ✓ accepts verified unavailable model without confusing configured and observed models 0ms
   ✓ queryLedger — canonical winners before filtering (1)
     ✓ folds numeric timestamps and equal timestamp ties before filtering 1ms
   ✓ queryLedger — status default for rows with no status (3)
     ✓ a friction, deferral or failure winner with no status matches the OPEN filter 1ms
     ✓ a status-less winner whose newer row is CLOSED does not match OPEN 0ms
     ✓ defaultStatus gives OPEN for severity kinds, ACTIVE for decision and knowledge, none otherwise 0ms
   ✓ provenance compatibility through the ledger read paths (5)
     ✓ keeps a old row with no provenance row intact through validate, normalize, fold and compact 1ms
     ✓ keeps a observed model row intact through validate, normalize, fold and compact 0ms
     ✓ keeps a unavailable model row intact through validate, normalize, fold and compact 0ms
     ✓ keeps a unknown optional field row intact through validate, normalize, fold and compact 0ms
     ✓ diagnoses a row with no timestamp or no key instead of reading it as clean 0ms
   ✓ summary validation across all 11 kinds and legacy read tolerance (2)
     ✓ validate requires a single-line non-empty summary across all 11 kinds with no length cap 2ms
     ✓ older rows without summary remain readable through parse fold and queryLedger 3ms
   ✓ queryLedger — composite stats identity on empty or blank key fields (1)
     ✓ queryLedger matches composite identity when a stats row carries an empty string key 1ms
   ✓ validate — compactionRulesRereads requires compactions (2)
     ✓ rejects compactionRulesRereads when compactions is omitted 1ms
     ✓ rejects compactionRulesRereads when compactions is omitted on outcome and chat rows 0ms
   ✓ validate — chat usage.byRun object maps and sub-blocks (1)
     ✓ rejects malformed compaction fields inside chat usage.byRun object maps and sub-blocks 0ms
   ✓ decision rows: decided provenance (3)
     ✓ decided.by follows the writer kind 0ms
     ✓ a hand-written decided.by is refused 1ms
     ✓ optional decided provenance validates its new fields without requiring a legacy backfill 1ms
   ✓ outcome rows: build.planReviewed (1)
     ✓ validate accepts boolean build.planReviewed, rejects non-boolean values, and accepts legacy rows omitting planReviewed 1ms
   ✓ failed outcome rows (5)
     ✓ validates failed outcome cause against FAILURE_CAUSES 1ms
     ✓ keys failed outcome identity on time.start without changing done restatement 0ms
     ✓ workflowTelemetry excludes failed outcome rows from close baseline and current close row 0ms
     ✓ enforces time.split, activeSpans and steps.split totals against totalMinutes and accepts idle null 1ms
     ✓ validate rejects outcome testsLock.slots equal to 0 0ms
   ✓ validate — outcome context host and compaction advice counts (2)
     ✓ validate accepts outcome context with opencode host and compaction advice counts, keeps legacy rows valid, and rejects unknown host 0ms
     ✓ validate rejects negative or non-integer compaction advice counts on outcome context 0ms
   ❯ outcome.unsticks (3)
     ✓ validates outcome.unsticks totals and rejects mismatched episode or commit row counts 1ms
     ✓ workflowTelemetry includes manager unstick count when outcome carries unsticks 2ms
     × validates outcome.build.testProof counters and rejects unknown replaySkippedByReason keys 14ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > outcome.unsticks > validates outcome.build.testProof counters and rejects unknown replaySkippedByReason keys
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:4296:27
    4294|       }),
    4295|     );
    4296|     expect(badSkipKey.ok).toBe(false);
       |                           ^
    4297|
    4298|     const badNegative = validate(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 328 passed (329)
   Start at  16:55:38
   Duration  1.28s (tests 83%, import 7%, setup 6%, transform 4%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-vjGh23/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/analysis.test.ts

Found 0 warnings and 0 errors.
Finished in 193ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/analysis.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/commands/analysis.test.ts (55 tests | 1 failed) 115ms
   ✓ newFailuresThisRun — per-run delta over cumulative totals (5)
     ✓ a flat cumulative total is NOT a new failure each run 4ms
     ✓ a rising total marks exactly the run that raised it 1ms
     ✓ deltas are per-repo — another repo's ledger must not leak in 4ms
     ✓ a falling total is not an error run — triage folding duplicates away 1ms
     ✓ uses the newest prior row, not file order 1ms
   ✓ computeRegression — #183 size↔outcome (WS4-T3) (9)
     ✓ computes error rate per size bucket 1ms
     ✓ dispatch-size threshold is the first bucket with errorRate > 50% 1ms
     ✓ defaults dispatch-size threshold to 1000 when no bucket exceeds 50% 1ms
     ✓ counts an outcome row as trusted when a shell-bus counter row shares its repo, workflow and parentSha 1ms
     ✓ counts an outcome row with no counter row as untrusted 1ms
     ✓ counts an outcome row as untrusted when its matching counter row is model-self-report 1ms
     ✓ does not trust an outcome row because of a shell-bus counter from another parentSha, workflow or repo 1ms
     ✓ counts an outcome row without a parentSha as untrusted 1ms
     ✓ handles empty input 1ms
   ✓ computeComplianceRates — per-rule compliance (WS4-T3, WS-2→WS-4 edge) (3)
     ✓ computes pass rate per rule from kind:compliance rows 1ms
     ✓ returns empty array for no compliance rows 1ms
     ✓ handles all-fail rule 1ms
   ✓ computeVersionCompliance (1)
     ✓ computes per-bkit.version compliance trend 12ms
   ✓ computeDeferralDiscipline (6)
     ✓ rates unjustified deferrals per (subagent, model) 1ms
     ✓ splits one subagent across the models that ran it 1ms
     ✓ attributes orchestrator-written rows to the workflow 1ms
     ✓ buckets a missing reason as unspecified, not as a justification 1ms
     ✓ ranks the worst offender first 2ms
     ✓ returns nothing when no deferrals exist 1ms
   ✓ computeElapsedStats (3)
     ✓ computes mean/p50/min/max over time.totalMinutes 1ms
     ✓ leaves out rows whose time is null (start unknown) 1ms
     ✓ handles empty input 0ms
   ✓ computeChallengeGate (1)
     ✓ counts build runs by challenge size, leaving out runs with no gate 1ms
   ✓ computeRunFigures — hosts (1)
     ✓ computeRunFigures lists one host row per run from outcome.models and none when no row has models 2ms
   ✓ computeCounts (2)
     ✓ counts by kind, by.workflow, repo 1ms
     ✓ counts a direct chat's rows of a kind apart from workflow rows 1ms
   ✓ runAnalysis — full report (WS4-T3) (9)
     ✓ produces a report from JSONL files on disk 3ms
     ✓ matches counter rows to outcome rows by parentSha on rows written without schema 2ms
     ✓ reports a direct chat's outcome, counter and compliance rows apart from workflow rows 3ms
     ✓ handles missing files gracefully 1ms
     ✓ folds deferral rows from a ledger path into the discipline rate 2ms
     ✓ aggregates post-compaction rules re-read counts and rate and handles zero-compaction runs 2ms
     ✓ ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent 3ms
     ✓ resolves outcome compaction pairs from one scope and ignores non-integer compaction values 2ms
     ✓ counts harvested chat rows with empty, object-map, and null usage.byRun 2ms
   ✓ computePlanReviewStats (1)
     ✓ computePlanReviewStats counts unreviewed builds out of total builds recording planReviewed and excludes legacy rows 1ms
   ✓ computeRunFigures — failed-run aggregation (5)
     ✓ computes failed-run rate and cause breakdown separately from completed-run elapsed stats 4ms
     ✓ computeBuildTimeSplit counts measured idle runs per host and overall 2ms
     ✓ computes build five-way p50/p90, idle coverage, tests-lock busy share and concurrency advice 2ms
     ✓ guards testsLockBusy against null slots and zero testShare and scopes buildTimeSplit to non-failed runs 3ms
     ✓ computeTestsLockBusy ignores non-positive slots and keeps queueingStartsAtBuilds consistent with adviceLine when activeWindowMinutes is zero 2ms
   ✓ computeCompactionAdvice and computeAgentContext empty-byAgent guard (4)
     ✓ computeCompactionAdvice sums advised, unadvised, and unreadable counts across outcome rows and surfaces runFigureLines 2ms
     ✓ computeCompactionAdvice flags midStepDecisionNeeded only when more than 1 in 5 crossing chats went unadvised over the last 20 runs 1ms
     ✓ computeCompactionAdvice ignores runs older than the last 20 recommend-once runs for the mid-step flag 1ms
     ✓ computeAgentContext skips unreadable-only empty byAgent runs when counting recorded agent context runs 1ms
   ❯ computeUnstickStats (5)
     ✓ computeUnstickStats aggregates episodes, runs, rows, and effort/model transitions 1ms
     ✓ computeUnstickStats ignores outcomes without unsticks and keeps workflow and utility apart 2ms
     ✓ computeUnstickStats skips null, non-array list, missing string fields, and non-finite unsticks payloads without throwing or poisoning totals 2ms
     ✓ computeUnstickStats skips malformed unsticks blocks without crashing runAnalysis 2ms
     × aggregates and surfaces outcome.build.testProof counters in bkit stats output 18ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/analysis.test.ts > computeUnstickStats > aggregates and surfaces outcome.build.testProof counters in bkit stats output
AssertionError: expected { outcomes: 2, compliance: +0, …(14) } to match object { testProof: { runs: 2, …(12) } }
(74 matching properties omitted from actual)

- Expected
+ Received

  {
-   "testProof": {
-     "hashDriftRefusals": 0,
-     "managerVerifiedClosures": 0,
-     "ownerWaivers": 1,
-     "replayAttempted": 2,
-     "replayRed": 1,
-     "replayRejectedFloor": 1,
-     "replaySkippedByReason": {
-       "shared-stack": 1,
+   "agentContext": {
+     "byAgent": [],
+     "cap": 160000,
+     "outcomes": 2,
+     "recorded": 0,
+   },
+   "buildTimeSplit": {
+     "agentWork": {
+       "p50": null,
+       "p90": null,
+     },
+     "idle": {
+       "p50": null,
+       "p90": null,
+     },
+     "idleByHost": {},
+     "idleMeasuredRuns": 0,
+     "lockWait": {
+       "p50": null,
+       "p90": null,
+     },
+     "ownerWait": {
+       "p50": null,
+       "p90": null,
+     },
+     "runs": 0,
+     "tests": {
+       "p50": null,
+       "p90": null,
+     },
+   },
+   "challengeGate": {
+     "large": 0,
+     "runs": 0,
+     "small": 0,
+   },
+   "compactionAdvice": {
+     "advised": 0,
+     "midStepDecisionNeeded": false,
+     "recentAdvised": 0,
+     "recentRuns": 0,
+     "recentUnadvised": 0,
+     "runs": 0,
+     "unadvised": 0,
+     "unreadable": 0,
    },
-     "reviewerErrors": 0,
-     "runs": 2,
-     "unprovenInput": 3,
-     "verdictHistoryEquivalent": 1,
-     "verdictOwnerRequired": 1,
-     "verdictReplayProven": 1,
+   "compactionRereads": {
+     "compactions": 0,
+     "rate": null,
+     "rereads": 0,
+   },
+   "compliance": 0,
+   "complianceRates": [],
+   "elapsed": {
+     "count": 2,
+     "maxMinutes": 60,
+     "meanMinutes": 60,
+     "minMinutes": 60,
+     "p50Minutes": 60,
+     "totalMinutes": 120,
+   },
+   "failures": {
+     "byCause": [],
+     "byWorkflow": [],
+     "failedRuns": 0,
+     "failureRate": 0,
+     "totalRuns": 2,
+   },
+   "hosts": [],
+   "outcomes": 2,
+   "planReview": {
+     "total": 0,
+     "unreviewed": 0,
+   },
+   "regression": {
+     "buckets": [
+       {
+         "count": 0,
+         "errorCount": 0,
+         "errorRate": 0,
+         "label": "XS (0–49)",
+         "maxLines": 49,
+         "minLines": 0,
+       },
+       {
+         "count": 2,
+         "errorCount": 0,
+         "errorRate": 0,
+         "label": "S (50–199)",
+         "maxLines": 199,
+         "minLines": 50,
+       },
+       {
+         "count": 0,
+         "errorCount": 0,
+         "errorRate": 0,
+         "label": "M (200–499)",
+         "maxLines": 499,
+         "minLines": 200,
+       },
+       {
+         "count": 0,
+         "errorCount": 0,
+         "errorRate": 0,
+         "label": "L (500–999)",
+         "maxLines": 999,
+         "minLines": 500,
+       },
+       {
+         "count": 0,
+         "errorCount": 0,
+         "errorRate": 0,
+         "label": "XL (1000+)",
+         "maxLines": Infinity,
+         "minLines": 1000,
+       },
+     ],
+     "dispatchSizeThreshold": 1000,
+     "modelSelfReportCount": 2,
+     "shellBusCount": 0,
+     "totalRows": 2,
    },
+   "testsLockBusy": {
+     "activeWindowMinutes": 0,
+     "adviceLine": "No split build runs with tests-lock timings recorded yet.",
+     "busyShare": null,
+     "giveUps": 0,
+     "heldMinutes": 0,
+     "peakConcurrentBuilds": 0,
+     "queueMinutes": 0,
+     "queueingStartsAtBuilds": null,
+     "runs": 0,
+     "slots": null,
+   },
+   "unsticks": {
+     "episodes": 0,
+     "rows": 0,
+     "runs": 0,
+     "transitions": [],
+   },
+   "versionCompliance": [],
  }

 ❯ .bkit/core/engine/commands/analysis.test.ts:2149:34
    2147|
    2148|     const report = runAnalysis([statsPath]);
    2149|     expect(report.runs.workflow).toMatchObject({
       |                                  ^
    2150|       testProof: {
    2151|         runs: 2,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 54 passed (55)
   Start at  16:55:42
   Duration  630ms (tests 56%, setup 22%, transform 10%, import 9%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-t6ESNu/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern scripts/harvest/bkit-harvest.test.mjs

Found 0 warnings and 0 errors.
Finished in 216ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/harvest/bkit-harvest.test.mjs

bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (0.975292ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (1.535792ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (1.019375ms)
  ✔ modelFamily gives one name per model across hosts (0.38125ms)
  ✔ versionAt is null before the first recorded version (0.176375ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (18.171083ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (88.782666ms)
  ✔ a second scan appends nothing when the chats are unchanged (1.447708ms)
  ✔ a stored chat row without the split across runs is read again (4.883375ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (4.262375ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (6.450083ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (6.861125ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (4.665834ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (10.099875ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (4.847583ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.402917ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (25.773209ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (25.736583ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (21.606458ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (9.981167ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.298125ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.499375ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.8495ms)
  ✔ splitRuns keeps a close step written after the end row in its run (5.185042ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.355709ms)
  ✔ derives held from a workflow-done row ending held (0.092625ms)
  ✔ keeps a normal done run as done (0.097208ms)
  ✔ counts held runs in the workflow report (3.280833ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (28.84475ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (95.583792ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (4.022834ms)
  ✔ the plan shape report reads a group plan (2.847208ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.726125ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (83.306584ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (1.320958ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (768.296667ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.137583ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (2.142709ms)
  ✔ plan marker and fence regexes are the TS parser's (0.539125ms)
  ✔ buildFacts keys verify rounds by group (0.787167ms)
  ✔ buildFacts still reads an old subPlan run (0.620125ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (2.51225ms)
  ✔ planShape reads groups (1.607666ms)
  ✔ planShape still reads an old sub-plan run (1.401417ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (2.244041ms)
  ✔ validateTotals accepts every row the scans wrote (0.775292ms)
  ✔ validateTotals refuses each kind of mismatched total (9.013125ms)
  ✔ the writer skips a row that fails validateTotals and says why (1.153625ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (1.068333ms)
  ✔ a schema-2 chat row reads with context names (0.398916ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.94775ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.231125ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.275167ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.240375ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.389792ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (2.329791ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.547542ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.693667ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.242125ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.380666ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.152708ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.188708ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.902375ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.126125ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.451625ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.356625ms)
  ✔ run usage splits one chat by turn time (1.116791ms)
  ✔ agent instance records context at turn 10 (0.267ms)
  ✔ plan reads count full and partial (0.85825ms)
  ✔ run row records owner waits and stops (1.959875ms)
  ✔ MARK_ROWS is the engine's (0.40125ms)
  ✔ report shows per-run tokens and owner waits (1.895417ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (17.926208ms)
  ✔ writableRows skips a chat or run row missing a summary (1.6485ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (1.1605ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (0.984458ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (35.018541ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (52.134375ms)
  ✔ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (123.026208ms)
  ✔ the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold (148.738375ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (28.638208ms)
  ✔ shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module (2.588458ms)
  ✔ latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs (0.651416ms)
  ✔ renderReport outcomeBySha keys failed outcomes by normalized repo, workflow and time.start (2.724042ms)
  ✔ runRows isolates Object.prototype from __proto__ and constructor step names (2.505208ms)
  ✔ runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha (2.334959ms)
  ✖ validates outcome.build.testProof telemetry rows and rejects unknown replaySkippedByReason keys in harvest (33.543167ms)
  ✖ surfaces outcome.build.testProof counters in harvest stats report (1.456625ms)
✖ bkit-harvest (1938.39575ms)
ℹ tests 89
ℹ suites 0
ℹ pass 86
ℹ fail 3
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 2266.211166

✖ failing tests:

test at scripts/harvest/bkit-harvest.test.mjs:103:8
✖ validates outcome.build.testProof telemetry rows and rejects unknown replaySkippedByReason keys in harvest (33.543167ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  
  true !== false
  
      at TestContext.<anonymous> (/Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/scripts/harvest/bkit-harvest.test.mjs:4205:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.start (node:internal/test_runner/test:1262:17)
      at TestContext.test (node:internal/test_runner/test:400:20)
      at test (/Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/scripts/harvest/bkit-harvest.test.mjs:103:8)
      at <anonymous> (/Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/scripts/harvest/bkit-harvest.test.mjs:4173:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: true,
    expected: false,
    operator: 'strictEqual',
    diff: 'simple'
  }

test at scripts/harvest/bkit-harvest.test.mjs:103:8
✖ surfaces outcome.build.testProof counters in harvest stats report (1.456625ms)
  AssertionError [ERR_ASSERTION]: The input did not match the regular expression /test[- ]?proof/i. Input:
  
  '# Harvest stats\n' +
    '\n' +
    "Generated 2026-10-20 01:00 UTC from 1 chats (2026-10-19 to 2026-10-19) by `scripts/harvest/bkit-harvest.mjs`, across every repo. Each repo's own report is its `.bkit/stats.md` (`bkit stats`). This file is local and gitignored, like all of `harvest/`: it shows the repo names and issue numbers that `harvest/stats.jsonl` stores only as fingerprints.\n" +
    '\n' +
    '- A **chat** is one session in one host (Claude Code, Codex, opencode, Cursor, Antigravity) plus all its subagents. **Tokens read** is the context sent on each turn, added up over every turn. Cursor records no token counts: its chats count everywhere except in token medians.\n' +
    '- **Workflow run**: a `/bkit-*` command ran in the chat. **Workbench**: a workflow chat where non-bkit subagents outnumber bkit ones (reused by hand afterwards); left out of the workflow medians. **bkit agents only**: bkit subagents ran but no `/bkit-*` command. **Other**: no bkit at all; medians use chats of 20 turns or more.\n' +
    "- **Turns** are model calls. Output tokens are not shown: Claude Code's subagent transcripts record them about 12 times too low. **Written, est.** is the text, thinking and tool input the model wrote, at 4 characters a token.\n" +
    "- Tokens read come in three types. **Fresh input** was sent without the cache. **Cache written** was sent and stored in the cache. **Cache read** came out of the cache. On a subscription these cost nothing extra, so the report shows tokens, not dollars; the cache-read share says how much of each turn's context the host reused.\n" +
    '- **Run** rows come from the run logs (`docs/plans/<month>/logs/<feature>/status.jsonl`) of every repo a chat ran in: one row per workflow run, with its steps, verify rounds, challenge findings and plan shape.\n' +
    '\n' +
    '## Week by week\n' +
    '\n' +
    '| Week | bkit versions in use | Chats | Workflow runs | Workbench | bkit agents only | Other | Tokens read, M | Workflow run median, M | Other median, M | Compactions |\n' +
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n' +
    '| 2026-W43 (2026-10-19) | widget-alpha 6.3.0 | 1 | 1 | 0 | 0 | 0 | 0.0 | 0.0 | - | 0 |\n' +
    '\n' +
    '### Workflow runs by week\n' +
    '\n' +
    'Each cell: runs · median tokens read, M.\n' +
    '\n' +
    '| Week | build |\n' +
    '| --- | --- |\n' +
    '| 2026-W43 (2026-10-19) | 1 · 0.0 |\n' +
    '\n' +
    '### Tokens by type, by week\n' +
    '\n' +
    'All chats with token counts. M = millions of tokens.\n' +
    '\n' +
    "| Week | Tokens read, M | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Workflow runs' cache-read share | Written, est. M |\n" +
    '| --- | --- | --- | --- | --- | --- | --- | --- |\n' +
    '| 2026-W43 (2026-10-19) | 0.0 | 0.0 | 0.0 | 0.0 | 0% | 0% | 0.0 |\n' +
    '\n' +
    '## By bkit version\n' +
    '\n' +
    "Workflow runs only. The version is the one installed in the chat's repo when the chat started.\n" +
    '\n' +
    '| bkit version | Workflow | Runs | Tokens read median, M | p90, M | Fresh input median, M | Cache-read share | Turns median | Subagents median | Orchestrator share | Compactions per run | Abort handovers |\n' +
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n' +
    '| 6.3.0 | build | 1 | 0.0 | 0.0 | 0.0 | 0% | 1 | 0 | 100% | 0.0 | 0 |\n' +
    '\n' +
    '## By platform\n' +
    '\n' +
    'The host the chat ran in. Each cell in the weekly table: chats · tokens read, M.\n' +
    '\n' +
    '| Platform | Chats | Workflow runs | Other | Tokens read, M | Workflow run median, M | Host versions | Chats without token counts |\n' +
    '| --- | --- | --- | --- | --- | --- | --- | --- |\n' +
    '| claude-code | 1 | 1 | 0 | 0.0 | 0.0 | - | 0 |\n' +
    '\n' +
    '## By model\n' +
    '\n' +
    'Every turn counted under the model that answered it, subagents included. One row per model; **As named** lists how each host spells it.\n' +
    '\n' +
    '_none yet_\n' +
    '\n' +
    '## Where workflow tokens go\n' +
    '\n' +
    'Workflow runs, all weeks, summed per agent type.\n' +
    '\n' +
    '### build (1 runs)\n' +
    '\n' +
    '| Agent | Share | Agents | Turns |\n' +
    '| --- | --- | --- | --- |\n' +
    '| main session | 100% | 1 | 1 |\n' +
    '\n' +
    '## Agents\n' +
    '\n' +
    "Every bkit agent type across all chats, plus the main session of workflow runs. **Over 120k / 200k**: agents whose largest turn sent at least that much context (from the stored peaks; the lines are this report's choice). **Turn-10 context**: median context an agent sent on its 10th model call (agents with fewer calls left out). **Plan reads**: reads of a plan file, whole / a line range. Tool columns are calls per agent: **grep** = Grep tool + `grep`/`rg`, **sed / cat** = those shell reads, **find / ls** = Glob + those shell lists, **tests** = test-runner commands, **Serena** = Serena MCP calls.\n" +
    '\n' +
    '| Agent | Agents | Tokens read per agent, M | Cache-read share | Turns per agent | Peak context, k | Over 120k | Over 200k | Turn-10 context, k | Plan reads | Compactions | Read | Edit | grep | sed / cat | find / ls | tests | Serena |\n' +
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n' +
    '| main session (workflow runs) | 1 | 0.00 | 0% | 1 | 0 | 0 | 0 | - | 0 / 0 | 0 | - | - | - | - | - | - | - |\n' +
    '\n' +
    '## By feature\n' +
    '\n' +
    "One row per issue: every workflow run in its run logs and every chat that ran a `/bkit-*` command for it. **Tasks** come from the plan run. **Code lines** and **test lines** are lines added plus deleted by the build and debug runs' own commits, from git: each run's first to last commit, cut at every dev merge so merged-in work is left out; plans, run logs and ledgers are left out too. **Active minutes**: time inside the issue's chats with no gap over 5 minutes between events; a gap is a human wait or an idle session. **M per 100 lines**: `-` under 100 code and test lines. **Verify FAIL rounds**: build verify rounds that ended `FAIL`. **Debug after ship**: debug runs for the same issue that started after its ship run ended; a debug run filed under another issue is not counted.\n" +
    '\n' +
    '_none yet_\n' +
    '\n' +
    '## Workflow runs, from the run logs\n' +
    '\n' +
    'Every run is listed; one whose log changed within the settle window is **open**: counted here, left out of the medians. **Ending**: `done` / `failed` from its last end row; `close-failed` = the work wrote `workflow-done` and only the close after it failed, or its last close found CI never started (a later close that started CI → `done`); with no end row, `decision-pause` when its `build-decision-*.md` is still `Status: OPEN`, else `stopped`; `held` = the last `workflow-done` row says `ending: held` (a local build that published nothing). **Close CI not started**: closes, counted one by one, whose `ciDispatch` found CI never started, by reason.\n' +
    '\n' +
    '_none yet_\n' +
    '\n' +
    '### Tokens and owner waits per run\n' +
    '\n' +
    "The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.\n" +
    '\n' +
    '_none yet_\n' +
    '\n' +
    '### Build verify loop\n' +
    '\n' +
    "**Verify rounds**: per group (an old run's: per sub-plan), each round's verdict and failure count (`P` PASS, `C` CONCERNS, `F` FAIL). **Test-order gaps**: per round, in the same order, `no-red`, `late-red` and the like in the round's report (`-` = report not read); a later build of the same feature overwrites the reports, so an earlier build has them only for files last written during that build. **Gaps fixes**: gaps-remediate rounds by strategy. **Findings** are the reconciled challenge's, by severity (critical / high / medium / low), next to the code and test lines the build's own commits changed.\n" +
    '\n' +
    '_none yet_\n' +
    '\n' +
    '### Plan shape\n' +
    '\n' +
    "Measured on the plan the run closed with: its last version, by group; an old-format run's sub-plans when split. **Tests** and **test files** are per task, median / p90 / max, from each task's `TEST FIRST` entries (`-` = a task without that field); **at each count** = `count:tasks`. No limit is applied: the rows keep every task's numbers. **Complexity** (old-format runs) is the check's own verdict; **Check's reason** quotes its `Session Fit Estimate` from the report on this machine.\n" +
    '\n' +
    '_none yet_\n' +
    '\n' +
    '### Minutes per step\n' +
    '\n' +
    "A step's minutes run from the status row before it to its own, so they include waiting. **Active** is the part of that time inside the issue's chats' active spans (no gap over 5 minutes between events); runs with no counted chat have none. Shares and order use active minutes. Steps that ran more than once in a run (task reds, verify rounds) are summed per run first. Open runs are left out.\n" +
    '\n' +
    '## Recent bkit chats and their links\n' +
    '\n' +
    '**exact**: the chat printed the `parentSha` of these rows (`bkit workflows close`). **time**: rows from the same repo and workflow written during the chat. **issue**: other chats about the same issue. **Outcome** comes from the exact `outcome` row, or from the time-linked one when there is exactly one.\n' +
    '\n' +
    '| Started | Repo | Issue | Kind | Workflows | bkit version | Tokens read, M | exact | time | issue | Outcome |\n' +
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n' +
    '| 2026-10-19 | widget-alpha | - | workflow | build | 6.3.0 | 0.0 | - | - | - | - |\n' +
    '\n' +
    '## Biggest chats, last 4 weeks\n' +
    '\n' +
    '| Started | Repo | Issue | Kind | Tokens read, M | Turns | Subagents | Peak context, k | Compactions | Tool errors | Human prompts |\n' +
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n' +
    '| 2026-10-19 | widget-alpha | - | workflow | 0.0 | 1 | 0 | 0 | 0 | 0 |  |\n'
  
      at TestContext.<anonymous> (/Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/scripts/harvest/bkit-harvest.test.mjs:4318:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.start (node:internal/test_runner/test:1262:17)
      at TestContext.test (node:internal/test_runner/test:400:20)
      at test (/Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/scripts/harvest/bkit-harvest.test.mjs:103:8)
      at <anonymous> (/Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/scripts/harvest/bkit-harvest.test.mjs:4225:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: "# Harvest stats\n\nGenerated 2026-10-20 01:00 UTC from 1 chats (2026-10-19 to 2026-10-19) by `scripts/harvest/bkit-harvest.mjs`, across every repo. Each repo's own report is its `.bkit/stats.md` (`bkit stats`). This file is local and gitignored, like all of `harvest/`: it shows the repo names and issue numbers that `harvest/stats.jsonl` stores only as fingerprints.\n\n- A **chat** is one session in one host (Claude Code, Codex, opencode, Cursor, Antigravity) plus all its subagents. **Tokens read** is the context sent on each turn, added up over every turn. Cursor records no token counts: its chats count everywhere except in token medians.\n- **Workflow run**: a `/bkit-*` command ran in the chat. **Workbench**: a workflow chat where non-bkit subagents outnumber bkit ones (reused by hand afterwards); left out of the workflow medians. **bkit agents only**: bkit subagents ran but no `/bkit-*` command. **Other**: no bkit at all; medians use chats of 20 turns or more.\n- **Turns** are model calls. Output tokens are not shown: Claude Code's subagent transcripts record them about 12 times too low. **Written, est.** is the text, thinking and tool input the model wrote, at 4 characters a token.\n- Tokens read come in three types. **Fresh input** was sent without the cache. **Cache written** was sent and stored in the cache. **Cache read** came out of the cache. On a subscription these cost nothing extra, so the report shows tokens, not dollars; the cache-read share says how much of each turn's context the host reused.\n- **Run** rows come from the run logs (`docs/plans/<month>/logs/<feature>/status.jsonl`) of every repo a chat ran in: one row per workflow run, with its steps, verify rounds, challenge findings and plan shape.\n\n## Week by week\n\n| Week | bkit versions in use | Chats | Workflow runs | Workbench | bkit agents only | Other | Tokens read, M | Workflow run median, M | Other median, M | Compactions |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| 2026-W43 (2026-10-19) | widget-alpha 6.3.0 | 1 | 1 | 0 | 0 | 0 | 0.0 | 0.0 | - | 0 |\n\n### Workflow runs by week\n\nEach cell: runs · median tokens read, M.\n\n| Week | build |\n| --- | --- |\n| 2026-W43 (2026-10-19) | 1 · 0.0 |\n\n### Tokens by type, by week\n\nAll chats with token counts. M = millions of tokens.\n\n| Week | Tokens read, M | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Workflow runs' cache-read share | Written, est. M |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| 2026-W43 (2026-10-19) | 0.0 | 0.0 | 0.0 | 0.0 | 0% | 0% | 0.0 |\n\n## By bkit version\n\nWorkflow runs only. The version is the one installed in the chat's repo when the chat started.\n\n| bkit version | Workflow | Runs | Tokens read median, M | p90, M | Fresh input median, M | Cache-read share | Turns median | Subagents median | Orchestrator share | Compactions per run | Abort handovers |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| 6.3.0 | build | 1 | 0.0 | 0.0 | 0.0 | 0% | 1 | 0 | 100% | 0.0 | 0 |\n\n## By platform\n\nThe host the chat ran in. Each cell in the weekly table: chats · tokens read, M.\n\n| Platform | Chats | Workflow runs | Other | Tokens read, M | Workflow run median, M | Host versions | Chats without token counts |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| claude-code | 1 | 1 | 0 | 0.0 | 0.0 | - | 0 |\n\n## By model\n\nEvery turn counted under the model that answered it, subagents included. One row per model; **As named** lists how each host spells it.\n\n_none yet_\n\n## Where workflow tokens go\n\nWorkflow runs, all weeks, summed per agent type.\n\n### build (1 runs)\n\n| Agent | Share | Agents | Turns |\n| --- | --- | --- | --- |\n| main session | 100% | 1 | 1 |\n\n## Agents\n\nEvery bkit agent type across all chats, plus the main session of workflow runs. **Over 120k / 200k**: agents whose largest turn sent at least that much context (from the stored peaks; the lines are this report's choice). **Turn-10 context**: median context an agent sent on its 10th model call (agents with fewer calls left out). **Plan reads**: reads of a plan file, whole / a line range. Tool columns are calls per agent: **grep** = Grep tool + `grep`/`rg`, **sed / cat** = those shell reads, **find / ls** = Glob + those shell lists, **tests** = test-runner commands, **Serena** = Serena MCP calls.\n\n| Agent | Agents | Tokens read per agent, M | Cache-read share | Turns per agent | Peak context, k | Over 120k | Over 200k | Turn-10 context, k | Plan reads | Compactions | Read | Edit | grep | sed / cat | find / ls | tests | Serena |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| main session (workflow runs) | 1 | 0.00 | 0% | 1 | 0 | 0 | 0 | - | 0 / 0 | 0 | - | - | - | - | - | - | - |\n\n## By feature\n\nOne row per issue: every workflow run in its run logs and every chat that ran a `/bkit-*` command for it. **Tasks** come from the plan run. **Code lines** and **test lines** are lines added plus deleted by the build and debug runs' own commits, from git: each run's first to last commit, cut at every dev merge so merged-in work is left out; plans, run logs and ledgers are left out too. **Active minutes**: time inside the issue's chats with no gap over 5 minutes between events; a gap is a human wait or an idle session. **M per 100 lines**: `-` under 100 code and test lines. **Verify FAIL rounds**: build verify rounds that ended `FAIL`. **Debug after ship**: debug runs for the same issue that started after its ship run ended; a debug run filed under another issue is not counted.\n\n_none yet_\n\n## Workflow runs, from the run logs\n\nEvery run is listed; one whose log changed within the settle window is **open**: counted here, left out of the medians. **Ending**: `done` / `failed` from its last end row; `close-failed` = the work wrote `workflow-done` and only the close after it failed, or its last close found CI never started (a later close that started CI → `done`); with no end row, `decision-pause` when its `build-decision-*.md` is still `Status: OPEN`, else `stopped`; `held` = the last `workflow-done` row says `ending: held` (a local build that published nothing). **Close CI not started**: closes, counted one by one, whose `ciDispatch` found CI never started, by reason.\n\n_none yet_\n\n### Tokens and owner waits per run\n\nThe last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.\n\n_none yet_\n\n### Build verify loop\n\n**Verify rounds**: per group (an old run's: per sub-plan), each round's verdict and failure count (`P` PASS, `C` CONCERNS, `F` FAIL). **Test-order gaps**: per round, in the same order, `no-red`, `late-red` and the like in the round's report (`-` = report not read); a later build of the same feature overwrites the reports, so an earlier build has them only for files last written during that build. **Gaps fixes**: gaps-remediate rounds by strategy. **Findings** are the reconciled challenge's, by severity (critical / high / medium / low), next to the code and test lines the build's own commits changed.\n\n_none yet_\n\n### Plan shape\n\nMeasured on the plan the run closed with: its last version, by group; an old-format run's sub-plans when split. **Tests** and **test files** are per task, median / p90 / max, from each task's `TEST FIRST` entries (`-` = a task without that field); **at each count** = `count:tasks`. No limit is applied: the rows keep every task's numbers. **Complexity** (old-format runs) is the check's own verdict; **Check's reason** quotes its `Session Fit Estimate` from the report on this machine.\n\n_none yet_\n\n### Minutes per step\n\nA step's minutes run from the status row before it to its own, so they include waiting. **Active** is the part of that time inside the issue's chats' active spans (no gap over 5 minutes between events); runs with no counted chat have none. Shares and order use active minutes. Steps that ran more than once in a run (task reds, verify rounds) are summed per run first. Open runs are left out.\n\n## Recent bkit chats and their links\n\n**exact**: the chat printed the `parentSha` of these rows (`bkit workflows close`). **time**: rows from the same repo and workflow written during the chat. **issue**: other chats about the same issue. **Outcome** comes from the exact `outcome` row, or from the time-linked one when there is exactly one.\n\n| Started | Repo | Issue | Kind | Workflows | bkit version | Tokens read, M | exact | time | issue | Outcome |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| 2026-10-19 | widget-alpha | - | workflow | build | 6.3.0 | 0.0 | - | - | - | - |\n\n## Biggest chats, last 4 weeks\n\n| Started | Repo | Issue | Kind | Tokens read, M | Turns | Subagents | Peak context, k | Compactions | Tool errors | Human prompts |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| 2026-10-19 | widget-alpha | - | workflow | 0.0 | 1 | 0 | 0 | 0 | 0 |  |\n",
    expected: /test[- ]?proof/i,
    operator: 'match',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```
