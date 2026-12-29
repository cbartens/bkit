Enforced: true
Red: 18
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1180-rules-one-decision-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/tools/instructions-sources.test.ts` "decision-order and decide-or-ask match their rules.md master" | red | failure: store entry decision-order: expected undefined to be defined |
| 2 | `.bkit/core/engine/tools/instructions.test.ts` "every decision-order carrier holds the rule and no prompt holds decide-or-ask" | red | failure: Decision order bullet in .bkit/core/.agents/rules.md: expected undefined to be defined |
| 2 | `.bkit/core/engine/tools/instructions.test.ts` "Decision order preserves floors and ordered goal decisions" | red | failure: Decision order bullet in .bkit/core/.agents/rules.md: expected undefined to be defined |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "check refuses a new Recommended line without a step" | red | failure: expected +0 to be 6 // Object.is equality |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "strict new recommendation checks preserve both historical pause layouts" | red | failure: expected +0 to be 6 // Object.is equality |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "headless apply and record carry the step" | red | failure: expected { workflow: 'build', …(13) } to match object { q: 1, step: 3 } (13 matching properties omitted from actual) |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "assumed grill rows keep each question's reason" | red | failure: expected { type: 'decision-answer', …(10) } to match object { chose: '30 days', …(3) } (8 matching properties omitted from actual) |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "decisions taken without you print the step" | red | failure: expected '- build.challenge Q1 — Task 3 [src/a.…' to match /step 3\b/ |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "new recommendations reject invalid steps and preserve unresolved blockers" | red | failure: Recommended: A) Accept — step 0: nothing: expected +0 to be 6 // Object.is equality |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "generated loop recommendations carry a deciding step" | red | failure: expected false to be true // Object.is equality |
| 4 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "CLI decision provenance survives persistence and resume" | red | failure: expected { workflow: 'build', …(13) } to match object { step: 3 } (14 matching properties omitted from actual) |
| 5 | `.bkit/core/engine/ledgers/telemetry.test.ts` "decided.by follows the writer kind" | red | failure: expected true to be false // Object.is equality |
| 5 | `.bkit/core/engine/ledgers/telemetry.test.ts` "a hand-written decided.by is refused" | red | failure: "manager": expected true to be false // Object.is equality |
| 5 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "append records step and goal in decided" | red | failure: [bkit-ledgers] unknown flag --step : expected 2 to be +0 // Object.is equality |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "agent-written decision rows are listed for the owner" | red | failure: expected 'None' not to be 'None' // Object.is equality |
| 5 | `.bkit/core/engine/ledgers/telemetry.test.ts` "optional decided provenance validates its new fields without requiring a legacy backfill" | red | failure: step 0: expected true to be false // Object.is equality |
| 5 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "real ledger append refuses supplied attribution without changing bytes" | red | failure: [bkit-ledgers] unknown flag --step : expected 2 to be +0 // Object.is equality |
| 5 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "real appended decision revisions reach only their run summary after resume" | red | failure: expected 2 to be +0 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/tools/instructions-sources.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/tools/instructions-sources.test.ts

```

## Runner output — `.bkit/core/engine/tools/instructions-sources.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/tools/instructions-sources.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/tools/instructions-sources.test.ts (24 tests | 1 failed) 32ms
   ❯ rules and Project Rules (11)
     ✓ ruleBullets reads the bkit block and the Project Rules section, in file order 1ms
     ✓ parseRuleEntries reads name, text, retired and refs 1ms
     ✓ the fixture passes 0ms
     ✓ rule entries match rules.md bullets one to one 0ms
     ✓ a rule inserted mid-list needs no edit to any other entry 0ms
     ✓ two rules with one name fail, since names are rule IDs 0ms
     ✓ a reworded rules.md bullet fails until sync retires the old text 0ms
     ✓ a refs section that does not exist fails 0ms
     ✓ refExists finds files, globs and headings in the repo 1ms
     ✓ the repo store matches rules.md 6ms
     × decision-order and decide-or-ask match their rules.md master 2ms
   ✓ Hook Text (4)
     ✓ hookMessages joins concatenated literals and keeps ${…} holes 0ms
     ✓ the fixture passes 0ms
     ✓ a message without an entry and an entry no longer emitted both fail 0ms
     ✓ every hook message has an entry and every entry is still emitted 7ms
   ✓ Permissions (4)
     ✓ the fixture passes 0ms
     ✓ a pattern missing, extra, doubled or miscounted fails 0ms
     ✓ an opencode permission block that differs fails 0ms
     ✓ shipped permission patterns and store groups match exactly 4ms
   ✓ Special Behaviors and Authoring Rules (5)
     ✓ catalogSection runs to the next heading of the same or a higher level, fences skipped 0ms
     ✓ the fixture passes 0ms
     ✓ an edited row or section fails until sync copies it 0ms
     ✓ a row with no entry fails 0ms
     ✓ each Special Behaviors row and authoring section has one equal entry 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/tools/instructions-sources.test.ts > rules and Project Rules > decision-order and decide-or-ask match their rules.md master
AssertionError: store entry decision-order: expected undefined to be defined
 ❯ .bkit/core/engine/tools/instructions-sources.test.ts:186:44
    184|     ] as const) {
    185|       const entry = entries.find((e) => e.name === name);
    186|       expect(entry, `store entry ${name}`).toBeDefined();
       |                                            ^
    187|       const master = masterBullets.filter((b) => b.startsWith(label));
    188|       expect(master, `${label} bullet in .bkit/core/.agents/rules.md`)…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
   Start at  13:17:41
   Duration  171ms (tests 42%, setup 25%, import 18%, transform 13%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-3RSWpN/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/tools/instructions.test.ts

```

## Runner output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/tools/instructions.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/tools/instructions.test.ts (135 tests | 2 failed) 43399ms
   ✓ the corpus matches the instructions store (8)
     ✓ finds prompts, workflows, both rules files, and every audit template with its adopted copy 1ms
     ✓ utility agents, the plan template and AGENTS.md load as their own surfaces 0ms
     ✓ loads every shipped doc master with a bkit block as a doc, never an installed copy 1ms
     ✓ checks a doc inside its bkit block only and pools it with the plan template and AGENTS.md 0ms
     ✓ has no findings 6215ms
     ✓ every prompt, workflow and utility agent has the three header blocks 173ms
     ✓ sync has nothing left to rewrite 4068ms
     ✓ every clause reaches the cut-off of one surface it applies to 620ms
   ✓ the rule groups the Rules clauses name exist (5)
     ✓ both groups appear once under bkit Rules, Universal first 0ms
     ✓ rules-leaf reads only below bkit:end, breaks ties by Project Goals and skips Orchestrator Rules 0ms
     ✓ rules-leaf keeps Project Goals out of severity and verdict calls 0ms
     ✓ the utility-* agents read all of rules.md 0ms
     ✓ every Orchestrator subsection name is shared with Universal 0ms
   ❯ the Decision order rule (2)
     × every decision-order carrier holds the rule and no prompt holds decide-or-ask 3ms
     × Decision order preserves floors and ordered goal decisions 0ms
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
     ✓ plan-runbook-tasks requires packing groups within caps 5805ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 5720ms
   ✓ the plan-out-of-scope clause, needed items (1)
     ✓ plan-out-of-scope sends an issue item that plan work needs to the runbook 0ms
   ✓ the plan-out-of-scope clause, record of needed items (1)
     ✓ plan-out-of-scope never drops a needed issue Out of Scope item without a record 0ms
   ✓ the prompts.md untrusted-input doctrine row (1)
     ✓ the row names the universal policy 0ms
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
     ✓ every row's bullet is byte-identical across its carriers 32ms
     ✓ every label's rows list exactly the prompts that carry it 30ms
   ✓ the recovery precedence contract (1)
     ✓ renders one recovery precedence contract for all hosts and tracker adapters 72ms
   ✓ ledgers query readers (4)
     ✓ routes every ledgers query reader on coverage status 2ms
     ✓ ledger update utilities check and repair row summaries across all four ledgers 5903ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 6331ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 8354ms
   ✓ the local-tests rule (5)
     ✓ every build and debug prompt that runs tests carries local-tests 2ms
     ✓ every debug prompt that runs tests by file or name filter carries local-tests 0ms
     ✓ local-tests-first and CI lane rules are absent, test-first is uncarried, and local-tests covers targeted repros without asking for the full local suite 2ms
     ✓ bkit-debug-failure-reproduce runs its tests by naming each test file and asks for no unnamed wider run 0ms
     ✓ local-tests covers test runs made while working, not only before a commit 0ms
   ✓ the code-writing prompts (2)
     ✓ each of the four code-writing prompts carries "Verify symbols first" and "Dead code" 1ms
     ✓ assigns the three verification rules to the prompts that use them 11ms
   ✓ No-commits prompts carry no commit rule (4)
     ✓ no prompt with a No-commits line carries a commit rule 2ms
     ✓ the commit-rule pattern finds exactly the five commit rules in the shipped rules block 0ms
     ✓ a No-commits prompt carrying a commit rule is flagged 0ms
     ✓ a prompt without the No-commits line, and a No-commits contract line naming git commit, are not flagged 0ms
   ✓ Universal rules carry no workflow sentence (3)
     ✓ no Universal rule says what to do inside a workflow 0ms
     ✓ Auto-apply names the route for a rule that asks a person 0ms
     ✓ flags a Universal bullet that says inside a workflow, passes outside, skips Orchestrator bullets 0ms
   ✓ forbidden-step routes in the code-writing prompts (9)
     ✓ forbidden-step route comes before the apply or write bullet in its step 0ms
     ✓ every Fix code not gates carrier refuses a gate opt-out it cannot get confirmed 1ms
     ✓ a gap the fix step refused as forbidden names one file and one rule, and Fix now adds that opt-out line 1ms
     ✓ every Fix code not gates carrier adds an opt-out only on a recorded Fix now answer naming the exact file and rule 1ms
     ✓ Fix code not gates names the manager as a confirmer and carries no workflow sentence 0ms
     ✓ the Step 7 test and code writers read the decision file that records a Fix now 1ms
     ✓ a debug fix prompt carries no opt-out permission it cannot check against a decision record 3ms
     ✓ every Fix code not gates carrier takes a Fix now only from bkit decisions answers on a decision file in its Read 1ms
     ✓ build Step 7 test and code spawns read the decision file 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/tools/instructions.test.ts > the Decision order rule > every decision-order carrier holds the rule and no prompt holds decide-or-ask
AssertionError: Decision order bullet in .bkit/core/.agents/rules.md: expected undefined to be defined
 ❯ .bkit/core/engine/tools/instructions.test.ts:304:83
    302|
    303|   it("every decision-order carrier holds the rule and no prompt holds …
    304|     expect(decisionOrder, "Decision order bullet in .bkit/core/.agents…
       |                                                                                   ^
    305|     const text = decisionOrder!.replace(/^- /, "");
    306|     const carriers = carryNames("decision-order");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/tools/instructions.test.ts > the Decision order rule > Decision order preserves floors and ordered goal decisions
AssertionError: Decision order bullet in .bkit/core/.agents/rules.md: expected undefined to be defined
 ❯ .bkit/core/engine/tools/instructions.test.ts:325:83
    323|
    324|   it("Decision order preserves floors and ordered goal decisions", () …
    325|     expect(decisionOrder, "Decision order bullet in .bkit/core/.agents…
       |                                                                                   ^
    326|     const text = decisionOrder!;
    327|     // Seven numbered steps, in order.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 133 passed (135)
   Start at  13:17:42
   Duration  43.58s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-GyC16k/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (170 tests | 6 failed) 4863ms
   ✓ bkit decisions apply --by=rerun (6)
     ✓ records the re-run under Q1 and closes the file 45ms
     ✓ records the re-run as a Q1 row and the pause reads DECIDED 30ms
     ✓ refuses a file without Gate: FAIL or not OPEN 13ms
     ✓ refuses a Gate: FAIL file whose Q1 is an item, not the loop question 12ms
     ✓ refuses a loop file with an undecided item question 32ms
     ✓ refuses a file whose only Gate: FAIL line is in an item body 16ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 13ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 12ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 13ms
     ✓ decisions skip exits 1 when the Source changed header is missing 12ms
     ✓ decisions skip exits 1 when an item is not Accept 12ms
     ✓ decisions skip exits 1 when the loop question is not Decide 12ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 13ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 31ms
     ✓ decisions skip exits 2 for a missing file 12ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 36ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 39ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 30ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 30ms
     ✓ apply --by=headless leaves a Recommended: none item for the owner 19ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 71ms
   ✓ parseDecisionItems (11)
     ✓ parseDecisionItems keeps the bare option name, dropping the letter 0ms
     ✓ a decision file written before the letters still parses 0ms
     ✓ parseDecisionItems reads a lettered decision as the option its letter labels 0ms
     ✓ parseDecisionItems reads one option per line and drops each effect 0ms
     ✓ parseDecisionItems reads Recommended: none as a hard blocker 0ms
     ✓ a lettered decision in a per-line file reads as the option its letter labels 0ms
     ✓ a per-line option whose text holds a slash or a middle dot stays one option 0ms
     ✓ a file mixing both layouts parses each item in its own layout 0ms
     ✓ reads the task a Fix now item names on its Fix task line 0ms
     ✓ decisionHeader reads the header block only 0ms
     ✓ a lettered assumed Accept decision still reads as assumed 0ms
   ✓ applyRecommendations (4)
     ✓ a Try again loop answer settles the loop alone; the items wait for the next round 0ms
     ✓ a lettered recommendation still settles its item by name 0ms
     ✓ with no loop, an item offering Try again is an ordinary item and the others are still applied 0ms
     ✓ applyRecommendations reads a lettered Try again decision as the loop answer 0ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ pending lists each assumed Accept nobody confirmed 46ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 97ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 49ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 88ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 54ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 42ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 85ms
     ✓ pending --defer keeps the answer and marks it needs-decision 92ms
     ✓ --defer letters the options in the deferral row 79ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 51ms
     ✓ refuses a malformed --month 22ms
   ✓ bkit decisions check (12)
     ✓ refuses a question without lettered options, naming it 12ms
     ✓ refuses Q1 when the engine file holds the loop question 12ms
     ✓ refuses a question line written with an en dash, naming the line 12ms
     ✓ refuses a question whose bold closes before the colon, naming the line 12ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 11ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 13ms
     ✓ accepts a correctly written question numbered Q10 14ms
     ✓ refuses a file with no question when the engine file holds no loop question 12ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 37ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 11ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 13ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 47ms
   ✓ bkit decisions counts (38)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 32ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 39ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 12ms
     ✓ check returns no loop display for a bare counts row 12ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 25ms
     ✓ counts appends a separate row when the last status line has no final newline 30ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 31ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 108ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 152ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 46ms
     ✓ counts does not promise a fix when no failing test fails on the base 27ms
     ✓ counts does not claim progress on a first round 30ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 31ms
     ✓ carries the attempt, max and progress numbers in the row's loop 29ms
     ✓ recommends Decide when the last round changed no source 29ms
     ✓ recommends Try again when the last round made progress 26ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 36ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 28ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 32ms
     ✓ prints the attempt, progress, base and loop question lines in show 30ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 29ms
     ✓ holistic limit pause prints the rounds run, never above max 33ms
     ✓ prints the group gate's failing tests per round for the verify loop 29ms
     ✓ --loop on an unknown trend says the limit is used up 27ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 28ms
     ✓ base check all in adopt mode adds the merge sentence 58ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 29ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 31ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 29ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 30ms
     ✓ base check all says a gate still red after resume comes from this branch 32ms
     ✓ base check some names the split 30ms
     ✓ base check none keeps the trend and names the branch 31ms
     ✓ base check unknown keeps the trend and says why 29ms
     ✓ Try again is offered for every base verdict 238ms
     ✓ base check prints how many failing tests are also red on base 57ms
     ✓ a missing or malformed base check is a usage error that names the problem 25ms
     ✓ --loop needs --file 12ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 42ms
   ✓ bkit decisions apply --by=owner and pending (9)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 51ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 24ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 24ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 25ms
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 53ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 54ms
     ✓ refuses an --answer that is not Q{n} and an option letter 25ms
     ✓ refuses --reason as an unknown flag 28ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 68ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ exits non-zero on a decision file with no readable question 12ms
   ✓ bkit decisions apply --by=headless (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 13ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 13ms
     ✓ prints an old single-file decision's in-file answers 11ms
   ✓ a pause file and its decision-counts row (34)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 28ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 31ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 30ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 35ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 33ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 35ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 34ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 35ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 13ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 12ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, with no loop 29ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, on a loop pause 14ms
     ✓ headless apply writes no row when the loop question was built for a different question count 14ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 46ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 13ms
     ✓ apply --by=owner --fix-task alone on a file decisions check refuses writes no row and exits 6 11ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 11ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 12ms
     ✓ apply --by=rerun on a file decisions check refuses writes no row and exits 6 12ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 14ms
     ✓ apply --by=owner --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 14ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 13ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 13ms
     ✓ apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6 13ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 14ms
     ✓ apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6 13ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 38ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 35ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 30ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 40ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 29ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 29ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 30ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 29ms
   ✓ bkit decisions record (6)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 26ms
     ✓ sets why to headless under GITHUB_ACTION 29ms
     ✓ refuses a point of another workflow or an unknown point 12ms
     ✓ refuses an empty or multi-line field and writes nothing 35ms
     ✓ exits 3 and writes nothing when the status file is missing 24ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 34ms
   ✓ bkit decisions record --from-grill (6)
     ✓ writes one row per assumed grill answer, each needing confirmation 29ms
     ✓ writes nothing and exits 0 for None. 23ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 22ms
     ✓ refuses a malformed assumed line and writes no row at all 23ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 12ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 33ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ writes one auto-decision row per item it settles 41ms
     ✓ writes the loop answer alone on Try again 29ms
     ✓ writes no row for a hard blocker 28ms
     ✓ refuses a missing --point and writes nothing 12ms
     ✓ refuses a point outside build 13ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 12ms
   ❯ decision provenance on new pauses (6)
     × check refuses a new Recommended line without a step 35ms
     × strict new recommendation checks preserve both historical pause layouts 32ms
     × headless apply and record carry the step 54ms
     × assumed grill rows keep each question's reason 28ms
     × new recommendations reject invalid steps and preserve unresolved blockers 28ms
     × generated loop recommendations carry a deciding step 30ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > decision provenance on new pauses > check refuses a new Recommended line without a step
AssertionError: expected +0 to be 6 // Object.is equality

- Expected
+ Received

- 6
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3577:26
    3575|     const file = freshPause(logs, ["Recommended: A) Accept — the calle…
    3576|     const refused = await register(root, file);
    3577|     expect(refused.code).toBe(EXIT_BAD_DECISION);
       |                          ^
    3578|     expect(`${JSON.stringify(refused.json)}${refused.err}`).toMatch(/Q…
    3579|     expect(countsRowsOf(file)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > decision provenance on new pauses > strict new recommendation checks preserve both historical pause layouts
AssertionError: expected +0 to be 6 // Object.is equality

- Expected
+ Received

- 6
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3594:57
    3592|       "Recommended: A) Accept — the caller already caps it",
    3593|     ]);
    3594|     expect((await register(fresh.root, stepless)).code).toBe(EXIT_BAD_…
       |                                                         ^
    3595|
    3596|     // ... while the header layout (a `Status` line, no counts row) ke…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > decision provenance on new pauses > headless apply and record carry the step
AssertionError: expected { workflow: 'build', …(13) } to match object { q: 1, step: 3 }
(13 matching properties omitted from actual)

- Expected
+ Received

  {
    "q": 1,
-   "step": 3,
  }

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3644:21
    3642|     const status = path.join(logs, "status.jsonl");
    3643|     const rows = answerRows(status);
    3644|     expect(rows[0]).toMatchObject({ q: 1, step: 3 });
       |                     ^
    3645|     expect(rows[0]!.goal).toBeUndefined();
    3646|     expect(rows[1]).toMatchObject({ q: 2, step: 6, goal: "Fewer tokens…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > decision provenance on new pauses > assumed grill rows keep each question's reason
AssertionError: expected { type: 'decision-answer', …(10) } to match object { chose: '30 days', …(3) }
(8 matching properties omitted from actual)

- Expected
+ Received

  {
    "assumed": true,
-   "chose": "30 days",
-   "reason": "the shorter window costs less to keep",
-   "step": 5,
+   "chose": "30 days — step 5: the shorter window costs less to keep",
+   "reason": "the grill took its recommendation without asking the owner",
  }

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3686:21
    3684|     const rows = answerRows(status);
    3685|     expect(rows).toHaveLength(3);
    3686|     expect(rows[0]).toMatchObject({
       |                     ^
    3687|       chose: "30 days",
    3688|       reason: "the shorter window costs less to keep",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > decision provenance on new pauses > new recommendations reject invalid steps and preserve unresolved blockers
AssertionError: Recommended: A) Accept — step 0: nothing: expected +0 to be 6 // Object.is equality

- Expected
+ Received

- 6
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3718:27
    3716|       const file = freshPause(logs, [bad]);
    3717|       const r = await register(root, file);
    3718|       expect(r.code, bad).toBe(EXIT_BAD_DECISION);
       |                           ^
    3719|       expect(`${JSON.stringify(r.json)}${r.err}`, bad).toContain("Q1");
    3720|       expect(countsRowsOf(file), bad).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > decision provenance on new pauses > generated loop recommendations carry a deciding step
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3777:41
    3775|     expect(r.code, r.err).toBe(0);
    3776|     const loop = countsRowsOf(file)[0]!.loop as Record<string, unknown…
    3777|     expect(Number.isInteger(loop.step)).toBe(true);
       |                                         ^
    3778|     expect(loop.step as number).toBeGreaterThanOrEqual(1);
    3779|     expect(loop.step as number).toBeLessThanOrEqual(6);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  6 failed | 164 passed (170)
   Start at  13:18:26
   Duration  5.24s (tests 95%, transform 3%, import 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Nm1bag/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/summary.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/summary.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts (117 tests | 2 failed) 40ms
   ✓ refOf (3)
     ✓ gives #N for a numeric issue segment 1ms
     ✓ gives the uppercase key for a prefixed issue segment 0ms
     ✓ gives no ref for a FID with no issue segment, or under no tracker 0ms
   ✓ buildSummary (95)
     ✓ writes the header every reader expects, and the next step with the ref 2ms
     ✓ the summary lists tests that changed hands 1ms
     ✓ writes Publish: held when publish is false 0ms
     ✓ writes Publish: pr by default 0ms
     ✓ writes Docs: not synced on a held summary 0ms
     ✓ keeps the verdict and next step unchanged by publish 0ms
     ✓ a plan review resolved by its passing apply step leaves a passing summary and history 0ms
     ✓ a group check whose fix moved to a new group is resolved by the later whole-run checks 0ms
     ✓ a group check's CONCERNS is not cleared by the whole-run checks 0ms
     ✓ a build challenge cannot be cleared by unrelated fix tasks or a decision 0ms
     ✓ design clears only the review covered by a passing update 0ms
     ✓ plan clears only the review covered by a passing update 0ms
     ✓ does not inherit a previous summary verdict when recomputing resolved work 0ms
     ✓ retains unrelated concerns after resolving a review 0ms
     ✓ an update that applies critical review findings leaves only its optional concerns 0ms
     ✓ a spike's disproven claims can be addressed without hiding unsettled claims 0ms
     ✓ retains remediation warnings and unrelated group failures after a verification PASS 0ms
     ✓ uses the latest verification and preserves earlier attempts in history 0ms
     ✓ resolves two challenge findings at one line through their own verified tasks 1ms
     ✓ a closed LOW deferral resolves its finding under the title key or a location-only key 1ms
     ✓ resolves challenge findings only through their matching round's verified tasks 2ms
     ✓ a later verification covering the complete plan resolves its currency findings 0ms
     ✓ a group's failed execution stays unresolved when verification still has concerns 0ms
     ✓ a group's gaps fix FAIL resolved by that group's later PASS verify is historical 0ms
     ✓ a holistic gaps fix FAIL resolved by a later PASS holistic verify is historical 0ms
     ✓ a red holistic gate (2)
       ✓ a red holistic gate is resolved by a later passing Step 12 run 0ms
       ✓ a red holistic gate with no later passing Step 12 run stays a finding 0ms
     ✓ a fix round answered by the gate re-run (9)
       ✓ a gate-only Try again by owner clears the no-code fixer's FAIL when its gate passes directly 1ms
       ✓ a gate-only Try again by headless clears the no-code fixer's FAIL when its gate passes directly 1ms
       ✓ keeps a fix round red when a retry lacks a qualifying pause or a direct passing gate for that attempt 5ms
       ✓ a holistic fix round FAIL is answered by the holistic gate passing on the re-run 0ms
       ✓ a group fix round FAIL with no passing holistic verify after it is answered by that group's gate passing on the re-run 0ms
       ✓ a fix round FAIL whose pause saw source change, or recorded no source-changed fact, stays FAIL 0ms
       ✓ a pause for the other loop, a gate whose last run is not a clean PASS, or a re-run before the fix round leaves the FAIL 1ms
       ✓ a fix round FAIL with no later passing gate, or a pause not closed by the re-run, stays FAIL 0ms
       ✓ a group fix round FAIL followed by another group's passing gate stays FAIL 0ms
     ✓ a holistic pause (4)
       ✓ an all-Accept holistic pause settles the holistic FAIL before it 0ms
       ✓ an all-Accept holistic pause with a Decide loop question settles the holistic FAIL 0ms
       ✓ a holistic pause with a Fix now item settles nothing 0ms
       ✓ a holistic pause settled by an accepted pause resolves the whole-run failed rows before it 0ms
     ✓ a later PASS whole-plan verify resolves a group's failed execution and gaps fix 0ms
     ✓ a later passing test run resolves a failed test-failure fix 0ms
     ✓ a test-fix FAIL resolved by a later passing test run on the same scope is historical 0ms
     ✓ a debug fix FAIL resolved by a later passing debug test run is historical 0ms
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
     ✓ copies the plan's Acceptance Scenario and Open Questions word for word 0ms
     ✓ a build with no plan file fails, even when every step passed 0ms
     ✓ a missing plan file fails only the build summary 0ms
     ✓ a build's last unanswered verify FAIL fails it 0ms
     ✓ lists open BLOCKED lines, accepted gaps, undecided pauses and TEST EXCEPTION fields 0ms
     ✓ keeps a repaired Task blocker in history rather than current action items 0ms
     ✓ keeps a repaired Step blocker in history rather than current action items 0ms
     ✓ keeps a repaired Gap blocker in history rather than current action items 0ms
     ✓ lists each sub-bullet of a nested TEST EXCEPTION field with its task and reason 0ms
     ✓ consolidates documentation warnings from the active run without changing its verdict 0ms
     ✓ counts a lettered Accept decision as accepted at the Decision Pause 0ms
     ✓ an uncounted VERIFY_GAPS pause from verify in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted TESTS_LOOP pause from tests in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted CHALLENGE pause from challenge in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q1 0ms
     ✓ buildSummary reads a lettered decision in a per-line file as Accept 0ms
     ✓ includes a design artifact's warning record in the design summary 0ms
     ✓ reads pretty-printed and one-line warning records from a jsonl fence 0ms
     ✓ a documentation warning with line breaks and a backtick renders as one line per field 0ms
     ✓ excludes raw tracker text in related-issues.md from documentation warnings 0ms
     ✓ excludes the debug tracker sweep context-related-N.md from documentation warnings 0ms
     ✓ ignores a warning record placed after a forged closing marker in a fenced context artifact 0ms
     ✓ ignores warning records inside an UNTRUSTED fence 0ms
     ✓ a plan built from the unfilled bkit-plan.md template yields no documentation warning 0ms
     ✓ a verify pause's group (11)
       ✓ a verify pause's Fix now group is resolved once each fix task is verified 1ms
       ✓ a verify pause before the round limit resolves its Fix now group the same way 0ms
       ✓ a verify pause clears its group's FAIL only when every item is answered 0ms
       ✓ a Fix now item clears its group's FAIL only through a ticked task its own group verified after the pause 1ms
       ✓ a verify pause clears only the group its Group header names 0ms
       ✓ a Fix now item without a Fix task line or naming a missing task keeps its group's FAIL 0ms
       ✓ a paused group's CONCERNS rows stay concerns after its Fix now task is verified 0ms
       ✓ a holistic or challenge decision file clears no group rows 0ms
       ✓ a group that paused more than once is settled by its latest qualifying decision 0ms
       ✓ an Accept-only verify pause resolves its group's FAIL rows before the pause 0ms
       ✓ a verify pause settled by an accepted pause resolves the same failed rows as the two blocks it replaces 0ms
   ❯ buildSummary (19)
     ✓ puts Decisions Taken Without You right after the Verdict block in every workflow 0ms
     ✓ reads None when the run took no choice without the owner 0ms
     ✓ renders a build row with its point, choice, reason, why, runtime and file 0ms
     ✓ marks a build row that needs confirmation 0ms
     ✓ renders a grill row as the design assumes 0ms
     × decisions taken without you print the step 4ms
     × agent-written decision rows are listed for the owner 0ms
     ✓ lists automatic Fix now and Try again rows and keeps the verdict PASS 0ms
     ✓ lists a headless Fix now once after its fix task is recorded 0ms
     ✓ makes a design CONCERNS for assumed grill answers 0ms
     ✓ lists build's assumed accepts once, not under Risks and Action Items 0ms
     ✓ lists legacy assumed accepts when no row covers them 0ms
     ✓ lists a union-merged duplicate row once 0ms
     ✓ ship lists the feature's earlier design, build and debug rows 0ms
     ✓ ship gives each rolled-up assumed accept its state at ship 1ms
     ✓ ship lists unconfirmed items in the section with no separate heading 0ms
     ✓ lists a rolled-up grill row and keeps a PASS ship at PASS 0ms
     ✓ ship reports state unknown, not confirmed, for an assumed accept no answer row settles 0ms
     ✓ ship renders state unknown for a rolled-up build row whose decision file is gone 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > decisions taken without you print the step
AssertionError: expected '- build.challenge Q1 — Task 3 [src/a.…' to match /step 3\b/

- Expected:
/step 3\b/

+ Received:
"- build.challenge Q1 — Task 3 [src/a.ts:10]: taken as A) Accept — the caller already caps it (headless, GITHUB_ACTION). Needs your confirmation: ship asks. (`docs/plans/202611/logs/412-export-csv/build-decision-1-1.md`)"

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2919:44
    2917|     const lines = sectionOf(md).split("\n");
    2918|     const lineOf = (needle: string) => lines.filter((l) => l.includes(…
    2919|     expect(lineOf("Task 3 [src/a.ts:10]")).toMatch(/step 3\b/);
       |                                            ^
    2920|     expect(lineOf("Task 3 [src/a.ts:10]")).not.toContain("goal");
    2921|     expect(lineOf("Task 4 [src/b.ts:2]")).toMatch(/step 6\b/);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > agent-written decision rows are listed for the owner
AssertionError: expected 'None' not to be 'None' // Object.is equality
 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2950:25
    2948|     const md = buildSummary(input({ agentDecisions: rows } as Partial<…
    2949|     const section = sectionOf(md);
    2950|     expect(section).not.toBe("None");
       |                         ^
    2951|     expect(section).toContain("csv-over-json");
    2952|     expect(section).toMatch(/csv-over-json[^\n]*step 6\b/);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 115 passed (117)
   Start at  13:18:32
   Duration  336ms (transform 39%, import 36%, tests 17%, setup 8%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-JRoAcy/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (10 tests | 1 failed) 10282ms
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 482ms
     ✓ stops the step when the ledger could not be written (fail-open append, appended=false) 188ms
     ✓ stops the step when the command crashed or was misused 1103ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
     ✓ ship pushes the held branch and opens a dev PR 1158ms
     ✓ ship gates on CI and merges the pinned head 1523ms
   ❯ choices taken without the owner reach the summary (headless, built CLI) (5)
     ✓ the build, debug and design lines end in summaries listing every choice 1133ms
     ✓ the comment body and the final message carry the same section 1362ms
     ✓ ship rolls up a design grill assumption and a build assumed accept 2360ms
     × CLI decision provenance survives persistence and resume 686ms
     ✓ a status file written before the change still produces a summary 286ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts > choices taken without the owner reach the summary (headless, built CLI) > CLI decision provenance survives persistence and resume
AssertionError: expected { workflow: 'build', …(13) } to match object { step: 3 }
(14 matching properties omitted from actual)

- Expected
+ Received

  {
-   "step": 3,
+   "answer": "Accept (assumed) — step 3: the caller already caps it (headless, GITHUB_ACTION, 2026-12-10)",
+   "assumed": true,
+   "at": "2026-12-10T03:18:43Z",
+   "by": "headless",
+   "chose": "A) Accept",
+   "file": "docs/plans/202611/logs/412-export-csv/build-decision-1-1.md",
+   "point": "build.challenge",
+   "q": 1,
+   "question": "Task 3 [src/a.ts:10]",
+   "reason": "step 3: the caller already caps it",
+   "runtime": "GITHUB_ACTION",
+   "type": "decision-answer",
+   "why": "headless",
+   "workflow": "build",
  }

 ❯ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts:715:42
    713|     runLine(lineStarting(wfFile("bkit-design.md"), '"{BKIT}" decisions…
    714|     const fresh = answers();
    715|     expect(fresh.find((r) => r.q === 1)).toMatchObject({ step: 3 });
       |                                          ^
    716|     expect(fresh.find((r) => r.q === 2)).toMatchObject({ step: 6, goal…
    717|     expect(fresh.find((r) => r.question === "Q2 Retention")).toMatchOb…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
   Start at  13:18:33
   Duration  10.41s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-9iAC58/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/ledgers/telemetry.test.ts

```

## Runner output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/ledgers/telemetry.test.ts


 RUN  v5.1.0 .

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts (316 tests | 3 failed) 199ms
   ✓ test-run status row validation (2)
     ✓ accepts bounded CI evidence rows while preserving local exit validation 1ms
     ✓ accepts a counted CI evidence round and refuses 0 0ms
   ✓ identity — per-kind composite tuples (7)
     ✓ compliance: keyed by (repo, by.workflow, run.parentSha, rule.id) 0ms
     ✓ outcome: keyed by (repo, by.workflow, run.parentSha) — run.pr fallback when no parentSha 0ms
     ✓ counter: keyed by (repo, by.workflow, run.parentSha, counter.name) 0ms
     ✓ friction: keyed by (kind, repo, key) 0ms
     ✓ deferral: keyed by (kind, repo, key) 0ms
     ✓ failure: keyed by (kind, repo, key) 0ms
     ✓ composite tuple is DISTINCT from bare ts — same ts, different key → different identity 0ms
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
     ✓ accepts severity CRITICAL 0ms
     ✓ accepts severity HIGH 0ms
     ✓ accepts severity MEDIUM 0ms
     ✓ accepts severity LOW 0ms
     ✓ rejects a friction row with severity missing 0ms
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
     ✓ rejects status on a kind that must not carry it 0ms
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
     ✓ parse still reads legacy free-text status rows 0ms
     ✓ parse still reads pre-severity rows 0ms
   ✓ updating a row — supersede by same-key append (4)
     ✓ a later same-key row wins the fold; the earlier one stays as history 0ms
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
     ✓ is a valid kind keyed by kind + repo + key 0ms
     ✓ rejects a row without the join keys readers depend on 0ms
     ✓ carries no severity or status 0ms
     ✓ a resumed chat's new row folds over the first one 0ms
     ✓ leaves a workflow's telemetry report unchanged 0ms
   ✓ run kind — .bkit/stats.jsonl run rows (6)
     ✓ is a valid kind keyed by kind + repo + key 0ms
     ✓ rejects a row without the join keys readers depend on 0ms
     ✓ takes only the five endings 0ms
     ✓ carries no severity or status 0ms
     ✓ a grown run log's new row folds over the first one 0ms
     ✓ leaves the telemetry report of the same workflow unchanged 0ms
   ✓ jsonl.md examples — validated against the codec (6)
     ✓ every full example row is a valid event 1ms
     ✓ every example field is a Generic Field or listed in its kind's Per-Kind Fields row 1ms
     ✓ every kind has a worked example 1ms
     ✓ no example puts an agent name in by.step 0ms
     ✓ by.model appears exactly where by.subagent does — never on an orchestrator row 0ms
     ✓ the triaged kinds' examples carry severity and references 1ms
   ✓ repo slug — one resolver, from the git remote (13)
     ✓ parses "https://github.com/owner/repo.git" -> "owner/repo" 0ms
     ✓ parses "https://github.com/owner/repo" -> "owner/repo" 0ms
     ✓ parses "git@github.com:owner/repo.git" -> "owner/repo" 0ms
     ✓ parses "ssh://git@github.com/owner/repo.git" -> "owner/repo" 0ms
     ✓ parses "  https://github.com/owner/repo.git\n" -> "owner/repo" 0ms
     ✓ returns empty rather than guessing for "" 0ms
     ✓ returns empty rather than guessing for "not-a-url" 0ms
     ✓ returns empty rather than guessing for "https://github.com/" 0ms
     ✓ returns empty rather than guessing for "reponame" 0ms
     ✓ a scoped npm package name must NEVER become the slug 0ms
     ✓ resolves the slug from a repo's origin remote 26ms
     ✓ returns empty for a git repo with no origin remote 17ms
     ✓ returns empty for a directory that is not a git repo 6ms
   ✓ resolveGitSha — parentSha must be a real SHA before it reaches a row (7)
     ✓ resolves a rev to a hex SHA the grader's guard accepts 7ms
     ✓ never returns the rev it was given 6ms
     ✓ gives DIFFERENT SHAs for different revs — so identity cannot collapse runs 12ms
     ✓ returns empty for unresolvable "no-such-rev" 6ms
     ✓ returns empty for unresolvable "HEAD~99999" 6ms
     ✓ returns empty for unresolvable "" 6ms
     ✓ returns empty outside a git repo rather than throwing 6ms
   ✓ workflowTelemetry — ledger-health readout (no workflow) (5)
     ✓ names the unknown-version bucket instead of leaving it empty 1ms
     ✓ reports 0 malformed as a single 0 when nothing is malformed 0ms
     ✓ counts malformed lines by parsing, not by regex 0ms
     ✓ counts per-workflow ENTITIES, so an updated row is not counted twice 0ms
     ✓ omits the chain line when no workflow is given 0ms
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
     ✓ withLineage stamps a first row firstTs = ts, updates = 1 0ms
     ✓ withLineage carries forward from same-identity prior rows only 0ms
     ✓ withLineage replaces caller-supplied firstTs / updates 0ms
     ✓ withLineage passes keyless and non-aged rows through untouched 0ms
   ✓ parse — tolerant reader (8)
     ✓ parses valid NDJSON lines 0ms
     ✓ skips blank lines, does NOT count them as malformed 0ms
     ✓ counts a malformed (truncated trailing) line via malformedLineCount, does NOT throw 0ms
     ✓ counts a malformed line in the MIDDLE of the file, does NOT throw 0ms
     ✓ parses empty string → zero events, zero malformed 0ms
     ✓ NEVER throws on any input (fuzz) 0ms
     ✓ keeps ALL well-formed rows regardless of bkitVersion (no version gating) 0ms
     ✓ parse keeps an old row with subPlans 0ms
   ✓ outcome — shape and inline-jq parity (7)
     ✓ close-gate-shaped outcome validates successfully 0ms
     ✓ validate refuses plan.source brief on write 0ms
     ✓ accepts held in outcome and run endings 0ms
     ✓ keeps publish false on the outcome row 0ms
     ✓ rejects a non-boolean publish 0ms
     ✓ folds outcome by (repo, run.pr) 0ms
     ✓ inline-jq parity: jq-shaped row parses identically under parse() 0ms
   ✓ appendLine (1)
     ✓ serializes event to JSON string parseable back to same shape 0ms
   ✓ constants (1)
     ✓ MAX_ROWS_BEFORE_ROLLUP is a concrete number (not TODO) 0ms
   ✓ foldFrom — several ledger files (5)
     ✓ reads hot file and returns rowCount 0ms
     ✓ folds two files together 0ms
     ✓ missing paths are silently skipped 0ms
     ✓ emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP 13ms
     ✓ surfaces malformedLineCount from hot file 0ms
   ✓ workflowTelemetry — per-workflow summary signals (2)
     ✓ produces lines with rowCount, malformed, and per-version counts 0ms
     ✓ emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded 11ms
   ✓ workflowTelemetry — this-run vs med·5 baseline (7)
     ✓ shows THIS run's values against med·5 of the previous same-workflow runs 1ms
     ✓ workflowTelemetry splits the baseline on converted 1ms
     ✓ shows an ending row for a held close 0ms
     ✓ prints — for the baseline until at least 3 prior runs exist 0ms
     ✓ omits absent conditional metrics but shows ledgers.friction.added even at 0 0ms
     ✓ adds a this-run compliance line matched by run.parentSha 0ms
     ✓ adds the run's *_ATTEMPT counter matched by run.parentSha 0ms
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
     ✓ moves a whole-second clock reading 1 ms on 1ms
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
     ✓ decisions / decision: the doc row names docs/decisions.jsonl and the same writers 0ms
     ✓ deferrals / deferral: the doc row names docs/deferrals.jsonl and the same writers 0ms
     ✓ failures / failure: the doc row names docs/failures.jsonl and the same writers 0ms
     ✓ knowledge / knowledge: the doc row names docs/knowledge.jsonl and the same writers 0ms
     ✓ friction / friction: the doc row names .bkit/friction.jsonl and the same writers 0ms
     ✓ stats / compliance: the doc row names .bkit/stats.jsonl, a close-step writer and no subagent 0ms
     ✓ stats / counter: the doc row names .bkit/stats.jsonl, a close-step writer and no subagent 0ms
     ✓ stats / outcome: the doc row names .bkit/stats.jsonl, a close-step writer and no subagent 0ms
   ✓ normalize — schema-1 rows to schema 2 (13)
     ✓ compliance: rule / result / evidence / parentSha move into run and rule; phase is dropped 0ms
     ✓ counter: counterName / Value / Source and parentSha move into counter and run 1ms
     ✓ outcome: run fields move into their blocks; the fields with no place are dropped 0ms
     ✓ chat: every schema-1 field lands in its block, and the totals hold 1ms
     ✓ run: every schema-1 field lands in its block, and the totals hold 0ms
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
     ✓ lines.total.added = code + tests + docs 0ms
     ✓ lines.total.deleted = code + tests + docs 0ms
     ✓ lines.total.files = code + tests + docs 0ms
     ✓ lines.total.changed = added + deleted 0ms
     ✓ time.totalMinutes = end - start, within 0.1 0ms
     ✓ chat time.activeMinutes = the sum of time.spans 0ms
     ✓ usage.*.tokens.read = input + cacheWrite + cacheRead 0ms
     ✓ usage.total.turns / tokens = the sum of usage.byModel 0ms
     ✓ usage.total.compactions = usage.main + every agent's usage 0ms
     ✓ accepts additive compactionRulesRereads and rejects mismatched totals while keeping older rows valid 0ms
     ✓ usage.total.context.peak = the max of usage.main and every agent instance 0ms
     ✓ agents.total.n = the sum of byAgent 0ms
     ✓ agents.total.errors = the sum of byAgent 0ms
     ✓ agents.byAgent.*.n = the length of its instances 0ms
     ✓ tools.total.calls = the sum of byTool 0ms
     ✓ tools.total.errors = the sum of byTool 0ms
     ✓ bkit.cli.total = the sum of byVerb 0ms
     ✓ steps.total.n = the sum of byStep 0ms
     ✓ steps.total.totalMinutes = the sum of byStep, within 0.1 per part 0ms
     ✓ steps.total.activeMinutes = the sum of byStep, within 0.1 per part 0ms
     ✓ totalsProblem sums groups 0ms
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
     ✓ folds numeric timestamps and equal timestamp ties before filtering 0ms
   ✓ queryLedger — status default for rows with no status (3)
     ✓ a friction, deferral or failure winner with no status matches the OPEN filter 0ms
     ✓ a status-less winner whose newer row is CLOSED does not match OPEN 0ms
     ✓ defaultStatus gives OPEN for severity kinds, ACTIVE for decision and knowledge, none otherwise 0ms
   ✓ provenance compatibility through the ledger read paths (5)
     ✓ keeps a old row with no provenance row intact through validate, normalize, fold and compact 0ms
     ✓ keeps a observed model row intact through validate, normalize, fold and compact 0ms
     ✓ keeps a unavailable model row intact through validate, normalize, fold and compact 0ms
     ✓ keeps a unknown optional field row intact through validate, normalize, fold and compact 0ms
     ✓ diagnoses a row with no timestamp or no key instead of reading it as clean 0ms
   ✓ summary validation across all 11 kinds and legacy read tolerance (2)
     ✓ validate requires a single-line non-empty summary across all 11 kinds with no length cap 1ms
     ✓ older rows without summary remain readable through parse fold and queryLedger 1ms
   ✓ queryLedger — composite stats identity on empty or blank key fields (1)
     ✓ queryLedger matches composite identity when a stats row carries an empty string key 0ms
   ✓ validate — compactionRulesRereads requires compactions (2)
     ✓ rejects compactionRulesRereads when compactions is omitted 0ms
     ✓ rejects compactionRulesRereads when compactions is omitted on outcome and chat rows 0ms
   ✓ validate — chat usage.byRun object maps and sub-blocks (1)
     ✓ rejects malformed compaction fields inside chat usage.byRun object maps and sub-blocks 0ms
   ❯ decision rows: decided provenance (3)
     × decided.by follows the writer kind 4ms
     × a hand-written decided.by is refused 0ms
     × optional decided provenance validates its new fields without requiring a legacy backfill 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > decision rows: decided provenance > decided.by follows the writer kind
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:3540:27
    3538|     expect(validate(decided(orchestrator, { by: "owner" })).ok).toBe(t…
    3539|     const wrongAgent = validate(decided(subagent, { by: "owner" }));
    3540|     expect(wrongAgent.ok).toBe(false);
       |                           ^
    3541|     expect(wrongAgent.reason).toContain("decided.by");
    3542|     const wrongOwner = validate(decided(orchestrator, { by: "agent" })…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > decision rows: decided provenance > a hand-written decided.by is refused
AssertionError: "manager": expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:3550:40
    3548|     for (const by of ["manager", "headless", "", 5, null, ["agent"]]) {
    3549|       const r = validate(decided(subagent, { by }));
    3550|       expect(r.ok, JSON.stringify(by)).toBe(false);
       |                                        ^
    3551|       expect(r.reason, JSON.stringify(by)).toContain("decided.by");
    3552|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > decision rows: decided provenance > optional decided provenance validates its new fields without requiring a legacy backfill
AssertionError: step 0: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:3565:52
    3563|     for (const step of [0, 7, 2.5, "3", null, -1]) {
    3564|       const r = row({ by: "agent", step });
    3565|       expect(r.ok, `step ${JSON.stringify(step)}`).toBe(false);
       |                                                    ^
    3566|       expect(r.reason, `step ${JSON.stringify(step)}`).toContain("deci…
    3567|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 313 passed (316)
   Start at  13:18:45
   Duration  377ms (tests 69%, transform 19%, setup 6%, import 5%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-wUdKFV/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/ledgers.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/ledgers.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts (163 tests | 3 failed) 14027ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 142ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 127ms
     ✓ brand-new untracked ledger is staged and committed 116ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 116ms
     ✓ path containing a space is staged and committed 121ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 100ms
     ✓ staging failure: exit 4 and no commit is created, no false success 94ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 134ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 71ms
     ✓ a --month that is not six digits is refused and commits nothing 63ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 139ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 111ms
     ✓ empty pathspec list under commit-allow-empty also exits 6, no commit created 102ms
     ✓ --mode=stage stages the sweep but creates no commit 132ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 360ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 163ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 146ms
     ✓ scope=pr refuses to commit on main (exit 12) with nothing committed 86ms
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 88ms
     ✓ scope=pr refuses to commit on a detached HEAD (exit 12) with nothing committed 85ms
     ✓ usage error ["--scope=wide","--mode=commit","--message=m"] exits 2 25ms
     ✓ usage error ["--scope=core","--mode=push","--message=m"] exits 2 24ms
     ✓ usage error ["--scope=core","--mode=commit"] exits 2 24ms
     ✓ root that is not a directory or not a repo exits 3 7ms
     ✓ --root defaults to the working directory 96ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 171ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 163ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 155ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 209ms
     ✓ commits a deleted literal file and a filename beginning with two dots 241ms
     ✓ commits a new dangling symlink as one file 138ms
     ✓ refuses removed directories and staged directory replacements without changing the index 113ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 146ms
     ✓ refuses --path with --mode=stage or --stage-tracked-updates 74ms
     ✓ a path outside the checkout exits 6 with nothing committed 67ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 120ms
   ✓ commitOwnSet (1)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 59ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 208ms
     ✓ --path records its commit on the run's record, like every other commit mode 264ms
     ✓ a recorded ledger commits only the rows the run appended 277ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 319ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 280ms
     ✓ commitBookkeeping refuses when a recorded path changed 155ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 191ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 220ms
     ✓ under --mode=commit counts the squashed paths as something to commit 233ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 126ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ does nothing when only untracked files are present 84ms
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 127ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 92ms
   ✓ bkit ledgers union (union-ledgers) (6)
     ✓ merges rows append-only without duplicating existing ones 66ms
     ✓ an unmatched glob in src does not abort; exits 0 with nothing unioned 55ms
     ✓ never carries .bkit/issues.jsonl (a pre-merge SHIPPED row must not reach dev) 59ms
     ✓ carries untracked ledgers too 58ms
     ✓ keeps rows on separate lines when the destination has no final newline 61ms
     ✓ src that is not a git repo exits 3 6ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 128ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 166ms
     ✓ a source file in the range: exit 7, path listed 118ms
     ✓ only-bookkeeping refuses a wildcard or climbing --fid instead of passing a source change 76ms
     ✓ only-bookkeeping refuses --month=* from the command line 85ms
     ✓ another FID's plan file in the range: exit 7 113ms
     ✓ from not an ancestor of to: exit 7 107ms
     ✓ unknown commit exits 3; a missing flag exits 2 71ms
   ✓ bookPathspecs (2)
     ✓ grows core -> full -> pr 0ms
     ✓ appends the repo's extra bookkeeping paths as :(glob) pathspecs under pr only 0ms
   ✓ bookPathspecs — frozen bookkeeping allow-list (1)
     ✓ scope=pr reaches every frozen entry, the FID log dir, and the docs/*.jsonl ledger glob 0ms
   ✓ bkit ledgers append (25)
     ✓ append mints ts and fills the top section: schema, repo and bkit.version 47ms
     ✓ append keeps a row's own repo 41ms
     ✓ append refuses a supplied ts 30ms
     ✓ append refuses a supplied schema or bkit 48ms
     ✓ append refuses a flat top-level field the top section moved into by 37ms
     ✓ append writes nothing when one row is invalid 38ms
     ✓ append refuses a row whose kind is not the ledger's 32ms
     ✓ append --ledger=stats takes compliance, counter and outcome rows 54ms
     ✓ append --ledger=stats refuses another kind, a non-closing writer, and a total that does not match its parts 57ms
     ✓ append bumps a round-second mint 50ms
     ✓ append refuses an empty rows file 26ms
     ✓ append refuses an unknown or issues ledger 26ms
     ✓ append refuses a writer not listed for the kind 70ms
     ✓ append starts a new line when the ledger lacks its final newline 45ms
     ✓ append creates the ledger and its directory 45ms
     ✓ append stamps a keyed row's first write firstTs = ts, updates = 1 44ms
     ✓ append carries firstTs forward and counts updates, across calls and within one batch 70ms
     ✓ append replaces a supplied firstTs / updates with the computed values 50ms
     ✓ append continues the count from a compacted winner 50ms
     ✓ append leaves rows outside the five keyed-ledger kinds without firstTs / updates 51ms
     ✓ append writes status OPEN on a friction row given none 51ms
     ✓ append writes status OPEN on a deferral row given none 51ms
     ✓ append writes status OPEN on a failure row given none 55ms
     ✓ append keeps a given status next to a defaulted one 50ms
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 1344ms
   ✓ bkit ledgers compact (5)
     ✓ compacts every keyed ledger by default and reports per-ledger counts 30ms
     ✓ --ledger narrows the run to one ledger 7ms
     ✓ --dry-run counts without writing 7ms
     ✓ a second run changes nothing 13ms
     ✓ refuses an unknown --ledger with a usage error 0ms
   ✓ bkit ledgers findings (7)
     ✓ prints the totals and the ledger rows from a report 6ms
     ✓ prints zero totals and no ledger rows for a report with no findings 0ms
     ✓ lands a finding on an open row another workflow wrote, keeping that row's fields 1ms
     ✓ keeps the other row's severity when the audit rates the finding lower 1ms
     ✓ replaces its own earlier note on another workflow's row, never stacking a second one 1ms
     ✓ refuses a Key that names no row of the failures ledger, naming the finding's ID 0ms
     ✓ refuses a Key that names a closed row 1ms
   ✓ bkit ledgers check (12)
     ✓ passes when every key on the Ledger rows line has a decision or deferral row 1ms
     ✓ names the keys no row carries and exits EXIT_ROWS_MISSING 1ms
     ✓ passes on None 1ms
     ✓ refuses a plan with no Ledger rows line or an unfilled one 1ms
     ✓ reads bare keys, and a trailing full stop is not part of a key 1ms
     ✓ names a bare key no row carries and exits EXIT_ROWS_MISSING 1ms
     ✓ reads every entry of a line that mixes backticked and bare keys 1ms
     ✓ keeps PENDING, an empty value and the template's bracketed text unfilled 1ms
     ✓ keeps a line unfilled when a prose entry sits next to a backticked key 0ms
     ✓ keeps a line unfilled when an entry holds a backtick but no backticked key 1ms
     ✓ reads a backticked key with a note in round brackets in the same entry 1ms
     ✓ keeps a sentence of prose unfilled 1ms
   ✓ bkit ledgers triage (15)
     ✓ triage keeps a low-severity deferral exempt 51ms
     ✓ triage keeps an out-of-goal deferral exempt 77ms
     ✓ triage keeps an out-of-goal row exempt after a same-key update by another step 51ms
     ✓ triage keeps an own-cycle deferral exempt 51ms
     ✓ triage does not count a pulled in Out of Scope row as a declaration 90ms
     ✓ triage marks an unjustified deferral lazy 74ms
     ✓ triage writes an unjustified row with a minted ts 73ms
     ✓ triage writes no row for a closed deferral 82ms
     ✓ triage reports an adjudicated unjustified row outside exempt 53ms
     ✓ triage ignores another feature's deferral rows 74ms
     ✓ triage writes nothing when the FID has no deferral row 55ms
     ✓ triage refuses a plan with no task blocks 91ms
     ✓ triage refuses a plan whose task blocks do not parse 81ms
     ✓ triage marks a scope-declared row whose only declaration is itself lazy 71ms
     ✓ triage backfills summary when adjudicating an older summaryless deferral row 73ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 239ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 141ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 193ms
     ✓ lands a standalone corrected candidate and reports the spend 122ms
     ✓ the correction-events file has mode 0600 124ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 116ms
     ✓ issues the same operation for rows whose keys are reordered 120ms
   ✓ bkit ledgers query (8)
     ✓ pages canonical winners with diagnostics and rejects stale cursors 28ms
     ✓ query --brief lists each winner as key, status and summary only; --key still prints the whole row 28ms
     ✓ query --brief leaves out a field the stored row does not carry 26ms
     ✓ query --brief lists a row that has no summary by the start of its description, never blank 26ms
     ✓ query --status=OPEN returns a deferral winner that has no status, printed as stored 25ms
     ✓ a negative --cursor offset is refused 26ms
     ✓ marks a page with a next cursor as not clean 26ms
     ✓ query brief lists issues and stats ledgers including older summaryless rows and opens stats rows by key 26ms
   ✓ bkit ledgers append --operation (6)
     ✓ returns durable append receipt and permits a deliberate same-key update 81ms
     ✓ a replayed operation whose rows are gone is not reported as recorded 58ms
     ✓ a replayed operation whose rows a rebase moved is still reported as recorded 66ms
     ✓ a replayed operation whose rows are gone says it was recorded and must not be retried under a new id 51ms
     ✓ keeps ledger operation intents and receipts out of committed book paths 164ms
     ✓ refuses --issue-operation without an invocation or beside --operation, writing nothing 38ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 84ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 97ms
     ✓ is invisible to the record listing and removes by fid 103ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 84ms
     ✓ commitBookkeeping refuses a climbing fid from any caller 70ms
   ✓ bkit ledgers query --brief stats fallback and composite key edge cases (2)
     ✓ query brief synthesizes clean single-line fallback summaries for schema-1 null ordinals and blank or multiline stats fields 24ms
     ✓ query brief and key filter resolve null or empty key on composite stats rows to composite identity 25ms
   ✓ bkit ledgers query --brief — linear-time stats fallback sanitization (1)
     ✓ query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS 26ms
   ❯ bkit ledgers append --ledger=decisions provenance (3)
     × append records step and goal in decided 29ms
     × real ledger append refuses supplied attribution without changing bytes 26ms
     ❯ Integration: append to the run summary (1)
       × real appended decision revisions reach only their run summary after resume 79ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers append --ledger=decisions provenance > append records step and goal in decided
AssertionError: [bkit-ledgers] unknown flag --step
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:3895:31
    3893|     const r = repo();
    3894|     const res = await appendDecisions(r, [dec()], ["--step=6", "--goal…
    3895|     expect(res.code, res.err).toBe(0);
       |                               ^
    3896|     expect(rowsOf(r)[0]).toMatchObject({
    3897|       key: "pick-csv",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers append --ledger=decisions provenance > real ledger append refuses supplied attribution without changing bytes
AssertionError: [bkit-ledgers] unknown flag --step
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:3925:35
    3923|     const r = repo();
    3924|     const first = await appendDecisions(r, [dec()], ["--step=6", "--go…
    3925|     expect(first.code, first.err).toBe(0);
       |                                   ^
    3926|     const bytes = fs.readFileSync(path.join(r, FILE), "utf-8");
    3927|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers append --ledger=decisions provenance > Integration: append to the run summary > real appended decision revisions reach only their run summary after resume
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:4030:57
    4028|       const idA = await issue(r, STATUS_A);
    4029|       const idB = await issue(r, STATUS_B);
    4030|       expect((await decide(r, idA, "run-a-pick")).code).toBe(0);
       |                                                         ^
    4031|       const own = await decide(r, idB, "run-b-pick");
    4032|       expect(own.code, own.err).toBe(0);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 160 passed (163)
   Start at  13:18:46
   Duration  14.32s (tests 99%, transform 1%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-JX502p/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
