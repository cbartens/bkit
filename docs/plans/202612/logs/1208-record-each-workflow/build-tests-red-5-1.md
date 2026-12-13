Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/1208-record-each-workflow-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type" | red | failure: no such column: step_payload |
| 13 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "close writes its outcome row when an Antigravity conversation database cannot be queried" | red | failure: no such column: step_payload |
| 14 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a Codex run from a Claude Code shell is codex even when only the inherited Claude Code chat has a hook record" | red | failure: expected { platform: 'claude-code', …(1) } to deeply equal { platform: 'codex', …(1) } |
| 14 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a Cursor run launched by bkit cursor from a Claude Code shell is cursor when only the Claude Code hook record exists" | red | failure: expected { platform: 'claude-code', …(1) } to deeply equal { platform: 'cursor', …(1) } |
| 15 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort" | red | failure: expected [ { role: 'main', …(5) } ] to deeply equal [ { role: 'main', …(5) } ] |
| 16 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a Cursor subagent transcript last written before the run gets no subagent entry" | red | failure: expected [ { role: 'subagent', …(5) }, …(1) ] to have a length of 1 but got 2 |
| 17 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build" | red | failure: expected [ { role: 'main', …(5) } ] to deeply equal [] |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/run-facts.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts (73 tests | 6 failed) 1739ms
   ✓ lineClass (1)
     ✓ splits changed files into code, tests and docs 1ms
   ✓ timeBlock / minutesOf (1)
     ✓ is start to end in minutes, to one decimal 0ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 98ms
     ✓ counts deleted lines into changed 117ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 199ms
     ✓ is null when first is not an ancestor of last, or either is missing 131ms
     ✓ is all zero for an empty range 55ms
   ✓ runStatusRows / stepsBlock / ciList (13)
     ✓ takes the workflow's rows from its start on, in time order 0ms
     ✓ leaves out engine-action rows (they carry no workflow) 2ms
     ✓ counts each step's rows and the minutes since the row before each; total = sum of byStep 0ms
     ✓ leaves a run's step minutes unchanged when journal rows land between step rows 0ms
     ✓ leaves a run's step minutes unchanged when a run-commits row lands between step rows 0ms
     ✓ starts a step clock at the previous step row, not at an invocation row 0ms
     ✓ starts a step clock at the previous step row, not at a ci-handoff row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-rejected row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-candidate row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-succeeded row 0ms
     ✓ is empty when the run has only its start row 0ms
     ✓ lists every close step's CI dispatch, in order, with outcome as status 0ms
     ✓ stepsBlock skips auto-decision rows in step minutes 0ms
   ✓ planBlock (6)
     ✓ counts task headings, not every `- [` line: sub-step checkboxes are not tasks 2ms
     ✓ planBlock reports converted when a convert row exists 1ms
     ✓ planBlock reads groups from the plan 1ms
     ✓ reads per task its Test first tests and distinct test files; null for a task without the field 1ms
     ✓ planTasks counts tasks per group 0ms
     ✓ is undefined when the feature has no plan file 0ms
   ✓ buildBlock (6)
     ✓ reads every verify and gaps-remediate round, the last holistic and challenge, and the red-test runs 0ms
     ✓ buildBlock keys verify attempts by group 0ms
     ✓ its totals match their parts: findings total = the four severities, redTests = the build-tests-red rows 0ms
     ✓ carries the latest challenge size gate on the challenge block 0ms
     ✓ counts challenge findings from appended tasks 0ms
     ✓ counts findings once the merge ran; empty without the build's steps 0ms
   ✓ restateOutcome (4)
     ✓ appends the run's outcome again with the dispatch added to ci; it supersedes the close's 36ms
     ✓ ending is close-failed when the dispatch is unresolved 34ms
     ✓ is logged and returns false with no workflow-done row carrying parentSha, or no outcome row for it 17ms
     ✓ restateOutcome writes an updated summary and handles older summaryless outcome rows 55ms
   ❯ agentContextBlock (16)
     ✓ per agent type: the largest context of any of its subagents and how many ran 2ms
     ✓ leaves out model calls outside the run, synthetic messages and malformed lines 2ms
     ✓ context block counts calls by their own time across the run's chats 2ms
     ✓ a chat fingerprint is fp: and the first 12 hex of sha256 of `<platform>:<id>` 0ms
     ✓ runChats: the run's session fingerprints, each once, in row order 0ms
     ✓ stepsBlock skips session and owner rows when timing a step 0ms
     ✓ stepsBlock times a gate step across its test-run rows 0ms
     ✓ a subagent without a meta file counts as `unknown` 1ms
     ✓ undefined, never a throw, without a session id, a transcript or a subagent in the run 1ms
     ✓ undefined, never a throw, when a folder cannot be read 1ms
     ✓ the block passes outcome-row validation 1ms
     ✓ hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID 0ms
     ✓ agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl 3ms
     ✓ antigravity transcripts handle partial fields, missing files and invalid brain entries 2ms
     ✓ agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls 5ms
     × agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type 6ms
   ✓ claudeTranscripts (1)
     ✓ reads the session id from CLAUDE_CODE_SESSION_ID 0ms
   ✓ antigravityTranscripts (2)
     ✓ reads ANTIGRAVITY_CONVERSATION_ID and names a folder only when ANTIGRAVITY_APP_DATA_DIR is set 0ms
     ✓ agentContextBlock reads an agy CLI chat when ANTIGRAVITY_APP_DATA_DIR is unset 1ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 872ms
   ✓ planFiles (2)
     ✓ a single plan is the plan file 1ms
     ✓ reads only the plan file, never {FID}-plan-N.md files; none without it 1ms
   ❯ hostChat — host detection (8)
     ✓ a Codex run started from a Claude Code shell is codex: the nearest host process wins and the inherited CLAUDE_CODE_SESSION_ID is ignored 0ms
     ✓ a Cursor or OpenCode run launched by bkit cursor or bkit opencode from a Claude Code shell is recorded as that host with its own chat id 0ms
     ✓ each host's chat id comes from its own variable 0ms
     ✓ one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk 0ms
     × a Codex run from a Claude Code shell is codex even when only the inherited Claude Code chat has a hook record 2ms
     × a Cursor run launched by bkit cursor from a Claude Code shell is cursor when only the Claude Code hook record exists 0ms
     ✓ no hook record, no host program and no variable gives platform unknown 0ms
     ✓ a hook record confirms only the chat-id variable of the host and id it names 1ms
   ❯ modelsBlock (7)
     ✓ modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read 3ms
     ✓ a chat found only by repo, issue and time is marked matched 29ms
     × a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build 28ms
     ✓ a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not 2ms
     ✓ Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty 13ms
     × an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort 2ms
     × a Cursor subagent transcript last written before the run gets no subagent entry 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type
Error: no such column: step_payload
 ❯ .bkit/core/engine/shared/chats.ts:1545:16
    1543|       db && tables.has("steps")
    1544|         ? bytesOf(
    1545|             db.prepare("select step_payload from steps where idx = 1 a…
       |                ^
    1546|               ?.step_payload,
    1547|           )
 ❯ Object.listAntigravity [as antigravity] .bkit/core/engine/shared/chats.ts:1538:43
 ❯ .bkit/core/engine/shared/chats.ts:1631:81
 ❯ listChatsSync .bkit/core/engine/shared/chats.ts:1631:57
 ❯ hostContextBlock .bkit/core/engine/commands/workflow/run-facts.ts:509:19
 ❯ agentContextBlock .bkit/core/engine/commands/workflow/run-facts.ts:572:7
 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1289:12

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > hostChat — host detection > a Codex run from a Claude Code shell is codex even when only the inherited Claude Code chat has a hook record
AssertionError: expected { platform: 'claude-code', …(1) } to deeply equal { platform: 'codex', …(1) }

- Expected
+ Received

  {
-   "id": "019a0b0c-1111-7222-8333-444455556666",
-   "platform": "codex",
+   "id": "c1c1c1c1-1111-2222-3333-444455556666",
+   "platform": "claude-code",
  }

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1552:7
    1550|         },
    1551|       ),
    1552|     ).toEqual({ platform: "codex", id: CX });
       |       ^
    1553|   });
    1554|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > hostChat — host detection > a Cursor run launched by bkit cursor from a Claude Code shell is cursor when only the Claude Code hook record exists
AssertionError: expected { platform: 'claude-code', …(1) } to deeply equal { platform: 'cursor', …(1) }

- Expected
+ Received

  {
-   "id": "d4d4d4d4-1111-2222-3333-444455556666",
-   "platform": "cursor",
+   "id": "c1c1c1c1-1111-2222-3333-444455556666",
+   "platform": "claude-code",
  }

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1564:7
    1562|         },
    1563|       ),
    1564|     ).toEqual({ platform: "cursor", id: CU });
       |       ^
    1565|   });
    1566|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > modelsBlock > a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build
AssertionError: expected [ { role: 'main', …(5) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "agent": null,
+     "effort": "medium",
+     "host": "claude-code",
+     "model": "claude-sonnet-5-5",
+     "role": "main",
+     "source": "matched",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1853:58
    1851|       issue: 12,
    1852|     });
    1853|     expect(models.filter((m) => m.source === "matched")).toEqual([]);
       |                                                          ^
    1854|     expect(models).toEqual([entry("main", "claude-code", "claude-opus-…
    1855|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > modelsBlock > an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort
AssertionError: expected [ { role: 'main', …(5) } ] to deeply equal [ { role: 'main', …(5) } ]

- Expected
+ Received

  [
    {
      "agent": null,
-     "effort": "high",
+     "effort": null,
      "host": "claude-code",
-     "model": "claude-opus-5-5",
+     "model": null,
      "role": "main",
      "source": "read",
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:2055:20
    2053|       home,
    2054|     });
    2055|     expect(models).toEqual([entry("main", "claude-code", "claude-opus-…
       |                    ^
    2056|   });
    2057|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > modelsBlock > a Cursor subagent transcript last written before the run gets no subagent entry
AssertionError: expected [ { role: 'subagent', …(5) }, …(1) ] to have a length of 1 but got 2

- Expected
+ Received

- 1
+ 2

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:2093:57
    2091|       ]),
    2092|     );
    2093|     expect(models.filter((m) => m.role === "subagent")).toHaveLength(1…
       |                                                         ^
    2094|     expect(models).toHaveLength(2);
    2095|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  6 failed | 67 passed (73)
   Start at  12:00:23
   Duration  1.95s (tests 92%, import 4%, transform 2%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-labxh3/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (264 tests | 1 failed) 162331ms
   ✓ bkit workflows start (21)
     ✓ warns when the previous run for this fid was holey 135ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 490ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 115ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 111ms
     ✓ writes no limits for a workflow with no ask point 109ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 104ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 119ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 511ms
       ✓ a new run in the same chat gets its own session row 246ms
       ✓ names the host with no session field when the host sets no chat-id variable 214ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 462ms
       ✓ workflows start writes a session row with platform unknown when no host is found 537ms
       ✓ a run resumed in another host gets a second session row naming that host 1037ms
     ✓ opens the next run after a finished one, and after another workflow's run 121ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 133ms
     ✓ design / plan / build / debug book in the current worktree 127ms
     ✓ refuses when the lock is live, writing no row 77ms
     ✓ --lock-held checks the lock is ours 130ms
     ✓ rejects an unknown workflow 56ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 116ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 200ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 111ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 100ms
     ✓ an OPEN decision of an earlier run never resurfaces 118ms
     ✓ an OPEN decision mid-build prints its header fields 102ms
     ✓ openDecision carries the Gate header 100ms
     ✓ openDecision carries the Source changed header 103ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 101ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 202ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 100ms
     ✓ openDecision gate is null without the header 101ms
     ✓ openDecision gate ignores a Gate line below the header 101ms
     ✓ reads Test attempt from a tests pause 101ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 592ms
     ✓ workflows fail before the lock keeps the waiting next label 69ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 215ms
     ✓ merged ship failure preserves label order while replacing stale next labels 181ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 158ms
     ✓ writes no row when status.jsonl does not exist 114ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 114ms
     ✓ aborts a rebase only when one is in progress 239ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 189ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 199ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 132ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 441ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 125ms
     ✓ --max-exceeded says a handover is due without any sentinel 110ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 116ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 118ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 130ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 66ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 66ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 68ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 64ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 66ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 103ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 107ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 103ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 106ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 104ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 85ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 115ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 107ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 396ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 400ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 193ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 178ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 168ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 183ms
     ✓ skips an error file in the log folder that is a directory 181ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 184ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 185ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 186ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 92ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 106ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 110ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 106ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 93ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 103ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 91ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 104ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 164ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 106ms
     ✓ bkit workflows fail treats an empty --next-step as absent 89ms
     ✓ a debug run in SOAK mode always needs a handover 109ms
   ❯ bkit workflows close (30)
     ❯ context peaks (5)
       ✓ records each agent type's peak from the closing Claude Code session 256ms
       ✓ counts subagents of an earlier chat the run's session rows name 251ms
       ✓ records no context block, and still closes, outside a Claude Code session 249ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 390ms
       × close writes its outcome row when an Antigravity conversation database cannot be queried 345ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 709ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 388ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 260ms
     ✓ records ending held and publish false on the workflow-done row 254ms
     ✓ defaults the close row to ending done 249ms
     ✓ refuses an unknown ending 89ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 258ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 255ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 252ms
     ✓ always writes the telemetry, whatever the runtime 238ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 163ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 234ms
     ✓ an unwritable stats path is logged and never fails the close 213ms
     ✓ appends the completeness row before the workflow-done row 257ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 244ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 248ms
     ✓ writes one completeness row per close 414ms
     ✓ leaves out the previous run's rows that share a second with this run's start 228ms
     ✓ still closes when the completeness check throws 247ms
     ✓ still closes when the completeness row write throws 253ms
     ✓ refuses without status.jsonl and writes nothing 66ms
     ✓ ship: run.pr, size of the squash commit, and coverage 273ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 400ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 262ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 239ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 306ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 298ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 327ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 290ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 290ms
     ✓ --record-step writes the close step's row before workflow-done 219ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 234ms
     ✓ --number without --outbox is a usage error 222ms
     ✓ --flush is ship only 78ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 271ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 273ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 292ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 288ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 217ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 113ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 102ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 675ms
     ✓ --flush with nothing to record commits and pushes nothing 354ms
     ✓ --flush carries the named worktree's logs into the dev commit 662ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 887ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1351ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1265ms
     ✓ closePr titles the PR by the record it carries 1583ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12331ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1696ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1838ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1033ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1333ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1340ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1309ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1061ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1689ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11813ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1038ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1021ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1412ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1054ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1089ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1152ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1154ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1167ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1084ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1130ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1015ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1796ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2204ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1921ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1253ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1207ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 1907ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1184ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1124ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 294ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 232ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 469ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 313ms
       ✓ --ref, no push → route stop, no message 226ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 437ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 976ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1192ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 995ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 979ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 829ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 849ms
     ✓ --push on dev never carries a row whose references name another feature 819ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 801ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1510ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 932ms
     ✓ --push commits in the named worktree, not the checkout it runs from 414ms
     ✓ rejects --push with --flush, and --flush outside ship 102ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1053ms
     ✓ preserves unlanded file deletions and ledger additions on close 2582ms
     ✓ preserves dirty work and uncertain branch evidence during close 2692ms
     ✓ preserves a local feature ref changed after its cleanup proof 3409ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1658ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1393ms
     ✓ a close that landed releases the lock 1733ms
     ✓ removes the worktree before it releases the lock 1742ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2432ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14097ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 5496ms
       ✓ closePr refuses when the PR base is unknown 2506ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1873ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 132ms
     ✓ exits 12 when there is no versioned draft 122ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 120ms
     ✓ stamps the anchor from the runtime-resolved base commit 125ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 147ms
     ✓ promote copies the plan only 78ms
     ✓ rejects a workflow other than design or plan 65ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 127ms
     ✓ names the branch, not the remote-tracking ref, in each URL 112ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 298ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 141ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 108ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 105ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 310ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 152ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 433ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 189ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 173ms
     ✓ a second run's record does not let this FID's close commit 220ms
     ✓ record is present after workflows close and before the push 436ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 854ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 856ms
       ✓ a run closed by workflow-failed keeps no parked copy 868ms
       ✓ a run closed by workflow-done keeps no parked copy 865ms
       ✓ a FAILED run gets no row 866ms
       ✓ a DONE run gets no row 845ms
     ✓ failed handover from dev removes the record and keeps recorded paths 794ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 97ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 86ms
     ✓ a run with no issue holds the prompt alone 84ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 190ms
     ✓ --plan is appended when the file exists and skipped when it does not 115ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 188ms
     ✓ a missing prompt file exits 13 83ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 107ms
     ✓ a grill file that was never appended is appended once, after a blank line 80ms
     ✓ a workflow with no grill file writes exactly the sections 86ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 344ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 277ms
     ✓ puts each --line after the summary, in flag order 267ms
     ✓ refuses --final-return without --summary-file 64ms
     ✓ --summary prints the file and keeps a copy in --outbox 280ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 384ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 91ms
     ✓ a missing summary file exits 13 before anything is written 92ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 117ms
     ✓ a folder outside the outbox sessions folder is kept 112ms
     ✓ without --session-dir prints no sessionRemoved 100ms
   ✓ bkit workflows summary (15)
     ✓ passes publish into the summary input 31ms
     ✓ lists ship-failure rows from a run started before their removal 11ms
     ✓ counts an assumed item in an engine file once 25ms
     ✓ summary is FAIL when a plan task is not done 12ms
     ✓ summary is CONCERNS when a deferral was written 12ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 13ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 16ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 14ms
     ✓ summary recommends /bkit-debug on FAIL 23ms
     ✓ summary reports the last attempt 11ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 12ms
     ✓ a design summary carries the organised design's open questions 12ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 12ms
     ✓ ship rolls up choice rows written after a resumed ship run started 12ms
     ✓ refuses a status file with no run of the workflow, and a missing one 2ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 229ms
     ✓ a resumed start with another session keeps the run's first link 297ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 210ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > context peaks > close writes its outcome row when an Antigravity conversation database cannot be queried
Error: no such column: step_payload
 ❯ .bkit/core/engine/shared/chats.ts:1545:16
    1543|       db && tables.has("steps")
    1544|         ? bytesOf(
    1545|             db.prepare("select step_payload from steps where idx = 1 a…
       |                ^
    1546|               ?.step_payload,
    1547|           )
 ❯ Object.listAntigravity [as antigravity] .bkit/core/engine/shared/chats.ts:1538:43
 ❯ .bkit/core/engine/shared/chats.ts:1631:81
 ❯ listChatsSync .bkit/core/engine/shared/chats.ts:1631:57
 ❯ hostContextBlock .bkit/core/engine/commands/workflow/run-facts.ts:509:19
 ❯ agentContextBlock .bkit/core/engine/commands/workflow/run-facts.ts:572:7
 ❯ closeWorkflow .bkit/core/engine/commands/workflow/workflows.ts:1606:9
 ❯ Object.run .bkit/core/engine/commands/workflow/workflows.ts:3114:58

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 263 passed (264)
   Start at  12:00:26
   Duration  162.55s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-CnyMee/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
