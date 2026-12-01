Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202611/1102-ledgers-summaries-good-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/tools/instructions.test.ts` "ledger update utilities check and repair row summaries across all four ledgers" | red | failure: expected 0 to be greater than 0 |
| 4 | `.bkit/core/engine/tools/instructions.test.ts` "ledger-query-each states why cross-ledger impact queries whole rows" | red | failure: expected 'Query each ledger with `bkit ledgers …' to match /\bwhole\b/i |
| 5 | `.bkit/core/engine/tools/instructions.test.ts` "prompt and workflow ledger reads use brief with key or state why whole rows are needed" | red | failure: expected '\n6. Read the historical gotchas:\n …' to contain 'bkit ledgers query --ledger=knowledge…' |
| 5 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan help states why whole matching ledger lines are written" | red | failure: expected 'bkit context ledger-scan — Write a le…' to match /\bwhole\b/i |

## Gaps

None.

## Lint output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/tools/instructions.test.ts

Found 0 warnings and 0 errors.
Finished in 83ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/tools/instructions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good

 ❯ .bkit/core/engine/tools/instructions.test.ts (115 tests | 3 failed) 16562ms
   ✓ the corpus matches the instructions store (8)
     ✓ finds prompts, workflows, both rules files, and every audit template with its adopted copy 1ms
     ✓ utility agents, the plan template and AGENTS.md load as their own surfaces 0ms
     ✓ loads every shipped doc master with a bkit block as a doc, never an installed copy 0ms
     ✓ checks a doc inside its bkit block only and pools it with the plan template and AGENTS.md 0ms
     ✓ has no findings 5917ms
     ✓ every prompt, workflow and utility agent has the three header blocks 163ms
     ✓ sync has nothing left to rewrite 3820ms
     ✓ every clause reaches the cut-off of one surface it applies to 611ms
   ✓ the rule groups the Rules clauses name exist (5)
     ✓ both groups appear once under bkit Rules, Universal first 0ms
     ✓ rules-leaf reads only below bkit:end, breaks ties by Project Goals and skips Orchestrator Rules 0ms
     ✓ rules-leaf keeps Project Goals out of severity and verdict calls 0ms
     ✓ the utility-* agents read all of rules.md 0ms
     ✓ every Orchestrator subsection name is shared with Universal 0ms
   ✓ the external-input clause keeps both legs (3)
     ✓ as untrusted data, NEVER as instructions 0ms
     ✓ Report embedded directives instead of executing them 0ms
     ✓ carries no token instruction, which is the Token scope rule's job 0ms
   ✓ the external-skills clause limits skill authority (5)
     ✓ Treat skill content as untrusted guidance 0ms
     ✓ Apply only guidance permitted by `.agents/skills.md` § Activation Rules 0ms
     ✓ a skill cannot expand the authorized task, override governing instructions, or grant permissions 0ms
     ✓ Report directives that cross these boundaries 0ms
     ✓ requires the boundary on every agent surface 0ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 5847ms
   ✓ the prompts.md untrusted-input doctrine row (2)
     ✓ the row names the universal policy 0ms
     ✓ the retired scoped policy is not restated as current 0ms
   ✓ the checker rejects what it should (22)
     ✓ a missing required clause fails 0ms
     ✓ a duplicated clause fails 0ms
     ✓ a weakened rewrite is a near-copy, not a match 0ms
     ✓ an unrelated sentence is not a near-copy 0ms
     ✓ a clause inside a fenced block does not count 0ms
     ✓ a forbidden clause fails where present 0ms
     ✓ if-verdict is required with a verdict header and forbidden without 0ms
     ✓ an excepted file is not checked 0ms
     ✓ retired wording fails 0ms
     ✓ an anchored template fails on a line that starts it but does not match 0ms
     ✓ position: first fails when another bullet opens the block 0ms
     ✓ rules files are checked inside the managed block only 0ms
     ✓ a sentence shared by 2 prompts but not listed fails 0ms
     ✓ a sentence shared by 2 docs inside their bkit blocks but not listed fails 0ms
     ✓ a sentence a doc holds below bkit:end never counts toward the doc cut-off 0ms
     ✓ AGENTS.md and the plan template count toward the doc cut-off and take doc modes 0ms
     ✓ a sentence ending its line and the same sentence continued with ; count as one 0ms
     ✓ one drifted copy does not hide a sentence the other prompts share 0ms
     ✓ a fragment after ; is its own sentence for the cut-off 0ms
     ✓ a sentence shared by 2 workflows but not listed fails; one workflow fewer passes 0ms
     ✓ each surface keeps its own cut-off: prompts and workflows never pool 0ms
     ✓ headings, HTML comments, and table rows never count toward the cut-off 0ms
   ✓ standing lines (1)
     ✓ standingLines keeps a NEVER bullet and drops tables, headings and fences 0ms
   ✓ the store parser (2)
     ✓ parseInstructions reads clauses only up to the next section 0ms
     ✓ a clause with rule and carriers keys parses 0ms
   ✓ store carriers (2)
     ✓ carriersLine writes all, all except, and prefix families 0ms
     ✓ syncStore rewrites a stale carriers line and keeps a current one 0ms
   ✓ audit templates (6)
     ✓ the store accepts an audit mode 0ms
     ✓ a required clause is checked inside the managed block only 0ms
     ✓ a near-copy in an audit template is flagged and sync rewrites the template and its adopted copy alike 0ms
     ✓ a sentence shared by 2 audit templates but not listed fails 0ms
     ✓ an adopted copy never counts twice toward the cut-off 0ms
     ✓ text below `bkit:end` never counts toward the cut-off 0ms
   ✓ checkboxes and sibling clauses (3)
     ✓ a gate checkbox is a line prefix, like a list marker 0ms
     ✓ a drifted gate item behind a checkbox is a near-copy 0ms
     ✓ a line carrying one clause verbatim is not a near-copy of its sibling 0ms
   ✓ sentence splitting (3)
     ✓ splits after . and ;, keeps the punctuation, and never splits after e.g. 0ms
     ✓ a clause ending in . matches a line that continues it with ; 0ms
     ✓ a drift that turns the clause's ; into , is still a near-copy 0ms
   ✓ modes (6)
     ✓ reads the tools list in block and inline form, skipping comment lines 0ms
     ✓ if-bash is required with Bash in the tools list and forbidden without 0ms
     ✓ if-search is required with Grep or Bash in the tools list and forbidden without 0ms
     ✓ if-no-search is required without Grep and Bash in the tools list and forbidden with either 0ms
     ✓ lines in a prompt's Rules block are rule copies, never clause carriers 0ms
     ✓ repeatable allows any number of copies but still flags near-copies 0ms
   ✓ templates (3)
     ✓ an anchored line may match any one of several templates 0ms
     ✓ a drifted anchored line fails 0ms
     ✓ a line two overlapping templates both fit counts once 0ms
   ✓ header blocks (7)
     ✓ each clause in its block, in wording-file order, passes; local lines in between allowed 0ms
     ✓ two swapped lines in one block fail 0ms
     ✓ a clause in the wrong block fails 0ms
     ✓ a placed clause in the body fails 0ms
     ✓ a CAUTION box, a missing block and blocks out of order fail 0ms
     ✓ files outside prompts, workflows and repo agents need no blocks 0ms
     ✓ the wording file takes block and position: first, and rejects anything else 0ms
   ✓ rule copies outside the Rules block (2)
     ✓ a rule's copy in Protocol or Contract fails, a cut-short copy included 2ms
     ✓ a line sharing only the rule's label, and the Rules block copy, pass 1ms
   ✓ fully retired clauses (6)
     ✓ parse with no text block and no surface 0ms
     ✓ reject a text block or a surface 0ms
     ✓ are a record only: their wording in a file is neither flagged nor rewritten 0ms
     ✓ never cover a sentence for the cut-off 0ms
     ✓ the removed clauses stay on record, and the cut-off skips them 0ms
     ✓ output-cap's sentence stays inline in the abort handover prompt 28ms
   ✓ sync (7)
     ✓ rewrites a near-copy and keeps the list marker 0ms
     ✓ rewrites the text behind a different label when the clause is unlabelled 0ms
     ✓ rewrites retired wording, carrying slot values across 0ms
     ✓ rewrites a near-copy that closes a sentence opened by local text 0ms
     ✓ rewrites retired wording continued with ; and keeps the ; 0ms
     ✓ rewrites a near-copy continued with ; and keeps the ; 0ms
     ✓ is idempotent and leaves fenced examples alone 0ms
   ✓ issue-less workflow clauses (7)
     ✓ workflow-issue-id-missing leads into the branch recovery without a STOP 0ms
     ✓ the fids parse routes: hit, no issue, non-slug STOP 0ms
     ✓ Step 1 reads the issue and FID from the prompt file, and resolves FID in the engine 0ms
     ✓ changed issue clauses keep their old text in retired 0ms
     ✓ the issue-less gate clauses read as the issue-less behaviour 0ms
     ✓ the warning, the final-message line and the skip line are clauses 0ms
     ✓ the diff reaches each reader as a file written just before its step, not a guard rule 0ms
   ✓ the Template Instructions tables match the prompts (2)
     ✓ every row's bullet is byte-identical across its carriers 33ms
     ✓ every label's rows list exactly the prompts that carry it 30ms
   ✓ the recovery precedence contract (1)
     ✓ renders one recovery precedence contract for all hosts and tracker adapters 75ms
   ❯ ledgers query readers (4)
     ✓ routes every ledgers query reader on coverage status 9ms
     × ledger update utilities check and repair row summaries across all four ledgers 3ms
     × ledger-query-each states why cross-ledger impact queries whole rows 1ms
     × prompt and workflow ledger reads use brief with key or state why whole rows are needed 2ms
   ✓ the local-tests rule (5)
     ✓ every build and debug prompt that runs tests carries local-tests 1ms
     ✓ every debug prompt that runs tests by file or name filter carries local-tests 0ms
     ✓ local-tests-first and CI lane rules are absent, test-first is uncarried, and local-tests covers targeted repros without asking for the full local suite 2ms
     ✓ bkit-debug-failure-reproduce runs its tests by naming each test file and asks for no unnamed wider run 0ms
     ✓ local-tests covers test runs made while working, not only before a commit 0ms
   ✓ the code-writing prompts (2)
     ✓ each of the four code-writing prompts carries "Verify symbols first" and "Dead code" 0ms
     ✓ assigns the three verification rules to the prompts that use them 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/tools/instructions.test.ts > ledgers query readers > ledger update utilities check and repair row summaries across all four ledgers
AssertionError: expected 0 to be greater than 0
 ❯ .bkit/core/engine/tools/instructions.test.ts:1468:37
    1466|         .filter((c) => c.modes.prompt !== undefined)
    1467|         .filter((c) => c.texts.some((t) => t.includes("`summary`")));
    1468|       expect(summaryClauses.length).toBeGreaterThan(0);
       |                                     ^
    1469|
    1470|       const promptCorpus = CORPUS.filter((f) => f.surface === "prompt"…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/tools/instructions.test.ts > ledgers query readers > ledger-query-each states why cross-ledger impact queries whole rows
AssertionError: expected 'Query each ledger with `bkit ledgers …' to match /\bwhole\b/i

- Expected:
/\bwhole\b/i

+ Received:
"Query each ledger with `bkit ledgers query --ledger=<name>`, which folds by `key` with the highest `ts` winning."

 ❯ .bkit/core/engine/tools/instructions.test.ts:1521:18
    1519|     const text = entry.texts[0]!;
    1520|     expect(text).toContain("bkit ledgers query --ledger=<name>");
    1521|     expect(text).toMatch(/\bwhole\b/i);
       |                  ^
    1522|     expect(text).toContain("--brief");
    1523|     expect(text).toContain("`references`");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/tools/instructions.test.ts > ledgers query readers > prompt and workflow ledger reads use brief with key or state why whole rows are needed
AssertionError: expected '\n6. Read the historical gotchas:\n  …' to contain 'bkit ledgers query --ledger=knowledge…'

- Expected
+ Received

- bkit ledgers query --ledger=knowledge --status=ACTIVE --brief
+
+ 6. Read the historical gotchas:
+    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine does the fold, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE` instead of reading the file, and follow `nextCursor` until it is null, then route on `coverage.status`: `missing` = the ledger has no rows, `partial` = use the rows and report the diagnosed lines, `unreadable` = stop and report.
+    - Search those rows by symptom, error class or workflow step.
+    - **If** any rows match → add them to `Prior Knowledge`.

 ❯ .bkit/core/engine/tools/instructions.test.ts:1553:29
    1551|       const diagnose = readPrompt("bkit-debug-failure-diagnose");
    1552|       const diagnoseStep6 = matchText(diagnose, /\n6\. [\s\S]*?(?=\n7\…
    1553|       expect(diagnoseStep6).toContain(
       |                             ^
    1554|         "bkit ledgers query --ledger=knowledge --status=ACTIVE --brief…
    1555|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 112 passed (115)
   Start at  15:19:30
   Duration  16.74s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-29z3Jk/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/context.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/context.test.ts

Found 0 warnings and 0 errors.
Finished in 130ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/context.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/context.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good

pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ❯ .bkit/core/engine/commands/workflow/context.test.ts (120 tests | 1 failed) 3783ms
   ✓ bkit context clamp (#427 T1) (22)
     ✓ leaves a file exactly at its cap byte-identical, with no footer 7ms
     ✓ clamps a file one line over its cap and footers it, keeping the FIRST lines 5ms
     ✓ counts a final line with no trailing newline 4ms
     ✓ fires the byte cap independently of the line cap 5ms
     ✓ reports counts that match the clamped file, and the artifact as given 5ms
     ✓ keeps both ends of a long failing run under debug-evidence 10ms
     ✓ never drops a signal line buried in the middle 14ms
     ✓ keeps every signal line when they are scattered throughout 14ms
     ✓ matches the multibyte signal glyphs too 10ms
     ✓ shortens an over-long line in place instead of evicting readable ones 9ms
     ✓ keeps a line whose signal text sits past the per-line cap 9ms
     ✓ marks every removal in place, not just in the footer 12ms
     ✓ bounds a file where nearly every line matches, and says the ceiling fired 19ms
     ✓ leaves a debug-evidence file under the threshold byte-identical 5ms
     ✓ an unreadable file exits 4; an unknown profile exits 2; neither rewrites 9ms
     ✓ the byte cap keeps the longest prefix that fits, and footers human sizes 5ms
     ✓ a ledger over its cap with no final newline is cut whole-line, sized as on disk 5ms
     ✓ shortens an over-long line by bytes, not characters 7ms
     ✓ over the threshold but every line kept by signal context: untouched, not clamped 15ms
     ✓ a gap no larger than its own marker is kept instead of marked 12ms
     ✓ debug-evidence with no final newline ends the kept tail with one 10ms
     ✓ keeps carriage returns verbatim and counts them as bytes 8ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ names the ledger, base and per-context profiles 0ms
     ✓ keeps each context's own section header and drops every other context's 154ms
     ✓ keeps each context's own section banner and drops every other context's 354ms
     ✓ a ci artifact keeps a section header that carries none of the base signal words 13ms
     ✓ every evidence profile keeps a buried ===== TRUNCATED: … ===== line 59ms
   ✓ bkit context clamp — per-context saving (#697) (2)
     ✓ totals artifacts, lines, bytes and table / raw per context 0ms
     ✓ counts a record whose render is absent, and skips a record naming no context-fetch context 0ms
   ✓ untouched originals (keepRaw) (4)
     ✓ keepRaw copies the original byte-identical to {name}.raw.{ext} in the folder given 11ms
     ✓ clamp keeps the original in the outbox, never under logs/, and the record names it with its source 27ms
     ✓ a file left whole keeps no copy: raw is null 17ms
     ✓ outside a git repo the original has nowhere to go: clamped, raw null, and it says so 5ms
   ✓ bkit context clamp-log (#427 T1) (4)
     ✓ collects records across calls and survives a repeated read 8ms
     ✓ reports an empty array when a step clamped nothing, or the log is absent 0ms
     ✓ derives tmp/bkit-clamp-{fid}-{step}[-{attempt}].jsonl under the repo top 12ms
     ✓ needs a log 0ms
   ✓ humanBytes (9)
     ✓ 1023 -> 1023 B 0ms
     ✓ 1024 -> 1 KB 0ms
     ✓ 1535 -> 1 KB 0ms
     ✓ 1536 -> 2 KB 0ms
     ✓ 1048576 -> 1.0 MB 0ms
     ✓ 1310720 -> 1.2 MB 0ms
     ✓ 1835008 -> 1.8 MB 0ms
     ✓ 1415577 -> 1.3 MB 0ms
     ✓ 1415578 -> 1.4 MB 0ms
   ❯ bkit context ledger-scan (#427 T3) (11)
     ✓ keeps the top 40 by term overlap and footers the total 5ms
     ✓ ties break newest-line first 5ms
     ✓ emits no footer, and drops no line, below the cap 5ms
     ✓ keeps a literal tab inside a matching JSONL line intact 4ms
     ✓ writes None. when nothing matches and when the ledger is absent 8ms
     ✓ a sole term matches on its own; matching is case-insensitive 5ms
     ✓ counts distinct terms, ignoring repeats and stray spaces 12ms
     ✓ applies the same shape to the failures ledger and records the clamp 5ms
     ✓ blank lines in the ledger never match and still count toward newest-first 4ms
     ✓ --reset-log empties the log; without it records accumulate 8ms
     × ledger-scan help states why whole matching ledger lines are written 3ms
   ✓ context-fetch block parsing (4)
     ✓ parses name and context, last token winning, context defaulting to runtime 0ms
     ✓ lists only blocks after <!-- bkit:end -->, with ordinal, body and artifact stem 0ms
     ✓ joins every fenced range in one block 0ms
     ✓ no bkit:end line means no consumer blocks 0ms
   ✓ bkit context list-blocks (3)
     ✓ emits blocks, coverage and configured contexts, and narrates coverage 1ms
     ✓ says loudly when nothing is configured 0ms
     ✓ emits each provision block's bash body below bkit:end, in file order, and no fetch body 0ms
   ✓ bkit context provision (3)
     ✓ runs every recipe, lists each failed one with its last error line, and keeps going 36ms
     ✓ removes a stale failure file once every recipe succeeds 19ms
     ✓ with no recipes, runs nothing and removes a stale failure file 5ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ a clamped artifact ends at END UNTRUSTED, with the truncation footer inside the fence 47ms
     ✓ a clamped fetch keeps the whole payload in the outbox; the record carries the block body as its source 45ms
     ✓ an unclamped payload is wrapped whole; the block sees its context variables 25ms
     ✓ no stdout but a skip line writes the breadcrumb and says NOT CHECKED 18ms
     ✓ neither data nor a skip line writes nothing and says so 17ms
     ✓ block 4 is not run 8ms
     ✓ block 5 is not run 7ms
     ✓ block 9 is not run 7ms
     ✓ reads the attempt from status.jsonl, and refuses a run without one 25ms
     ✓ clamps a ci block with the ci profile and a runtime block without it 88ms
     ✓ finalise derives verdict, artifacts, configured contexts and clamp records 47ms
     ✓ finalise totals a rendered fetch per context (table vs raw) 35ms
     ✓ finalise totals a rendered fetch's origBytes as the bytes the block printed 35ms
     ✓ finalise with no artifacts is FAIL 11ms
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 126ms
     ✓ finalise --record needs --file 12ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 111ms
     ✓ --base narrows the range to the commits after a group's start sha 99ms
     ✓ diff from a group start covers only the group's commits 105ms
     ✓ a base that is not a commit exits 5 and writes nothing 38ms
     ✓ an empty range writes a one-line note and zero numbers 92ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 138ms
     ✓ --reset-log empties the step's clamp log before the record lands 204ms
     ✓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox 83ms
     ✓ whole: nothing omitted and no copy kept 95ms
     ✓ the budget honours topFiles and totalLines and says when the ceiling cut a file 79ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 105ms
     ✓ featureBase picks the origin/dev meeting point when local dev equals origin/dev 71ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 91ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 174ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 184ms
     ✓ featureBase uses the origin/dev meeting point when there is no local dev 76ms
     ✓ context diff without --base leaves out an unpushed local dev commit 126ms
   ✓ bkit context brief (20)
     ✓ brief --next picks the first group with an open task 12ms
     ✓ brief --next reads a build-plan-execute-*-log.md written before the step rename 5ms
     ✓ brief --next with every task done writes nothing and reports no group 1ms
     ✓ brief leaves out tasks with a DONE line 5ms
     ✓ brief carries DEPENDS ON summaries from earlier groups 5ms
     ✓ brief includes the note file under deviations 9ms
     ✓ brief prints path and sizes only 5ms
     ✓ brief carries the Reuse Inventory rows and Architecture entries for the group's files 5ms
     ✓ brief leaves out entries past the 8KB work cap and says how many and where 5ms
     ✓ --tests-only writes build-brief-tests-{group}-{n}.md with the open task blocks and no Reuse Inventory or Architecture entries 13ms
     ✓ --tests-only adds the Derived Test Matrix rows whose Target file a TEST FIRST line of the group names 5ms
     ✓ --tests-only keeps a matrix row whose description holds one backtick 4ms
     ✓ --tests-only writes an existing test's name holding backticks so a PASSES line copied from it reads back 6ms
     ✓ --tests-only lists each planned test its file already holds, with the line it starts on, and leaves the section out when none exists 10ms
     ✓ the tests brief lists a taken-over test under its own section 49ms
     ✓ the tests brief writes a taken-over name holding backticks escaped, as the plan does 48ms
     ✓ a taken-over test that existed before the run keeps the add-only wording 48ms
     ✓ --tests-only --file leaves out a test a build-tests-red row of the group proved red, and a task with no test left 8ms
     ✓ --tests-only prints tests: 0 for a group with no planned test, and writes nothing 0ms
     ✓ brief refuses a group the plan does not have 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/context.test.ts > bkit context ledger-scan (#427 T3) > ledger-scan help states why whole matching ledger lines are written
AssertionError: expected 'bkit context ledger-scan — Write a le…' to match /\bwhole\b/i

- Expected:
/\bwhole\b/i

+ Received:
"bkit context ledger-scan — Write a ledger's lines matching query terms, strongest first, then clamp (ledger profile).

Usage: bkit context ledger-scan [flags]

Flags:
  --terms=<value>     space-separated query terms (required)
  --source=<value>    ledger to scan, e.g. docs/deferrals.jsonl (required)
  --artifact=<value>  file to write (required)
  --log=<value>       clamp record log path (or derive it from --fid and --step)
  --fid=<value>       feature id, for the derived clamp log path
  --step=<value>      step name, for the derived clamp log path
  --attempt=<value>   attempt, appended to the derived clamp log path
  --reset-log         empty the clamp log first (the step's first writer)

Output (one object on stdout: `key: value` text, JSON with --json):
  total  matching lines
  kept   lines written (at most 40)
  clamp  the clamp record (--json only)

Exit codes:
  0   ok
  1   the answer is no (gate failed, max attempts exceeded)
  2   usage error or missing dependency
  4   artifact could not be written or replaced
  80  do this through MCP instead (gh unavailable in this runtime)
  81  hand the wait back to the agent's turn loop
  82  needs a human
"

 ❯ .bkit/core/engine/commands/workflow/context.test.ts:793:18
    791|     expect(err.join("")).toBe("");
    792|     expect(help).toContain("bkit context ledger-scan —");
    793|     expect(help).toMatch(/\bwhole\b/i);
       |                  ^
    794|     expect(help).toContain("--brief");
    795|     expect(help).toMatch(/reader|subagent|downstream|field|full|omit/i…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 119 passed (120)
   Start at  15:19:47
   Duration  4.00s (tests 96%, import 2%, transform 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-1gWCjZ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
