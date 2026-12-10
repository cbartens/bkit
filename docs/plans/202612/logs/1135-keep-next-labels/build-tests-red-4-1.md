Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1135-keep-next-labels-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/tools/instructions.test.ts` "auto failure label fallback reads labels before applying the delta" | red | failure: expected 'Add `bkit:failed` (null `labels`: app…' to match /one read[^\n]*MCP\|MCP[^\n]*one read/i |
| 12 | `.bkit/core/engine/tools/instructions.test.ts` "Tracker Integration label fallback matches the workflow-labels-transition clause" | red | failure: expected '## Tracker Integration\n\nPluggable v…' not to contain 'Omit fallback label writes' |
| 13 | `.bkit/core/engine/tools/instructions.test.ts` "workflow-labels-transition fallback writes only the rule additions from an empty snapshot" | red | failure: expected '`labels: null`: via MCP one read, wri…' to match /(?:only\|alone)[^\n]*`add`\|`add`[^\n]…/i |
| 13 | `.bkit/core/engine/tools/instructions.test.ts` "phase-start label write keeps the snapshot when labels is null" | red | failure: expected '--phase=build --board=progress --issu…' to match /keep[^\n]*`--label`\|`--label`[^\n]*(…/i |

## Gaps

None.

## Lint output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1135-keep-next-labels
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/tools/instructions.test.ts

```

## Runner output — `.bkit/core/engine/tools/instructions.test.ts`

````

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1135-keep-next-labels
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/tools/instructions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1135-keep-next-labels

 ❯ .bkit/core/engine/tools/instructions.test.ts (141 tests | 4 failed) 114384ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 407ms
   ✓ update-tracker preserves reviewed workflow queues and excludes active merged and standing issues 3ms
   ✓ update-tracker keeps the waiting next label on a failed issue 0ms
   ✓ workflow-labels-transition fallback applies the delta to one MCP read, else the Step 1 snapshot 4ms
   × auto failure label fallback reads labels before applying the delta 8ms
   × Tracker Integration label fallback matches the workflow-labels-transition clause 7ms
   × workflow-labels-transition fallback writes only the rule additions from an empty snapshot 3ms
   × phase-start label write keeps the snapshot when labels is null 1ms
   ✓ the corpus matches the instructions store (8)
     ✓ finds prompts, workflows, both rules files, and every audit template with its adopted copy 1ms
     ✓ utility agents, the plan template and AGENTS.md load as their own surfaces 0ms
     ✓ loads every shipped doc master with a bkit block as a doc, never an installed copy 1ms
     ✓ checks a doc inside its bkit block only and pools it with the plan template and AGENTS.md 0ms
     ✓ has no findings 15164ms
     ✓ every prompt, workflow and utility agent has the three header blocks 399ms
     ✓ sync has nothing left to rewrite 10306ms
     ✓ every clause reaches the cut-off of one surface it applies to 1571ms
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
     ✓ plan-runbook-tasks requires packing groups within caps 14762ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 16615ms
   ✓ the plan-out-of-scope clause, needed items (1)
     ✓ plan-out-of-scope sends an issue item that plan work needs to the runbook 1ms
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
     ✓ if-verdict is required with a verdict header and forbidden without 1ms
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
     ✓ a sentence shared by 2 workflows but not listed fails; one workflow fewer passes 1ms
     ✓ each surface keeps its own cut-off: prompts and workflows never pool 0ms
     ✓ headings, HTML comments, and table rows never count toward the cut-off 0ms
   ✓ standing lines (1)
     ✓ standingLines keeps a NEVER bullet and drops tables, headings and fences 1ms
   ✓ the store parser (2)
     ✓ parseInstructions reads clauses only up to the next section 0ms
     ✓ a clause with rule and carriers keys parses 0ms
   ✓ store carriers (2)
     ✓ carriersLine writes all, all except, and prefix families 0ms
     ✓ syncStore rewrites a stale carriers line and keeps a current one 0ms
   ✓ audit templates (6)
     ✓ the store accepts an audit mode 0ms
     ✓ a required clause is checked inside the managed block only 1ms
     ✓ a near-copy in an audit template is flagged and sync rewrites the template and its adopted copy alike 1ms
     ✓ a sentence shared by 2 audit templates but not listed fails 0ms
     ✓ an adopted copy never counts twice toward the cut-off 0ms
     ✓ text below `bkit:end` never counts toward the cut-off 0ms
   ✓ checkboxes and sibling clauses (3)
     ✓ a gate checkbox is a line prefix, like a list marker 0ms
     ✓ a drifted gate item behind a checkbox is a near-copy 0ms
     ✓ a line carrying one clause verbatim is not a near-copy of its sibling 0ms
   ✓ sentence splitting (3)
     ✓ splits after . and ;, keeps the punctuation, and never splits after e.g. 0ms
     ✓ a clause ending in . matches a line that continues it with ; 1ms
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
     ✓ each clause in its block, in wording-file order, passes; local lines in between allowed 1ms
     ✓ two swapped lines in one block fail 0ms
     ✓ a clause in the wrong block fails 0ms
     ✓ a placed clause in the body fails 0ms
     ✓ a CAUTION box, a missing block and blocks out of order fail 0ms
     ✓ files outside prompts, workflows and repo agents need no blocks 0ms
     ✓ the wording file takes block and position: first, and rejects anything else 1ms
   ✓ rule copies outside the Rules block (2)
     ✓ a rule's copy in Protocol or Contract fails, a cut-short copy included 5ms
     ✓ a line sharing only the rule's label, and the Rules block copy, pass 4ms
   ✓ fully retired clauses (6)
     ✓ parse with no text block and no surface 0ms
     ✓ reject a text block or a surface 0ms
     ✓ are a record only: their wording in a file is neither flagged nor rewritten 0ms
     ✓ never cover a sentence for the cut-off 0ms
     ✓ the removed clauses stay on record, and the cut-off skips them 0ms
     ✓ output-cap's sentence stays inline in the abort handover prompt 87ms
   ✓ sync (7)
     ✓ rewrites a near-copy and keeps the list marker 0ms
     ✓ rewrites the text behind a different label when the clause is unlabelled 0ms
     ✓ rewrites retired wording, carrying slot values across 0ms
     ✓ rewrites a near-copy that closes a sentence opened by local text 0ms
     ✓ rewrites retired wording continued with ; and keeps the ; 0ms
     ✓ rewrites a near-copy continued with ; and keeps the ; 0ms
     ✓ is idempotent and leaves fenced examples alone 1ms
   ✓ issue-less workflow clauses (7)
     ✓ workflow-issue-id-missing leads into the branch recovery without a STOP 0ms
     ✓ the fids parse routes: hit, no issue, non-slug STOP 0ms
     ✓ Step 1 reads the issue and FID from the prompt file, and resolves FID in the engine 0ms
     ✓ changed issue clauses keep their old text in retired 0ms
     ✓ the issue-less gate clauses read as the issue-less behaviour 0ms
     ✓ the warning, the final-message line and the skip line are clauses 0ms
     ✓ the diff reaches each reader as a file written just before its step, not a guard rule 0ms
   ✓ the Template Instructions tables match the prompts (2)
     ✓ every row's bullet is byte-identical across its carriers 88ms
     ✓ every label's rows list exactly the prompts that carry it 78ms
   ✓ the recovery precedence contract (1)
     ✓ renders one recovery precedence contract for all hosts and tracker adapters 191ms
   ✓ ledgers query readers (4)
     ✓ routes every ledgers query reader on coverage status 12ms
     ✓ ledger update utilities check and repair row summaries across all four ledgers 16659ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 16592ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 21319ms
   ✓ the local-tests rule (5)
     ✓ every build and debug prompt that runs tests carries local-tests 4ms
     ✓ every debug prompt that runs tests by file or name filter carries local-tests 1ms
     ✓ local-tests-first and CI lane rules are absent, test-first is uncarried, and local-tests covers targeted repros without asking for the full local suite 4ms
     ✓ bkit-debug-failure-reproduce runs its tests by naming each test file and asks for no unnamed wider run 1ms
     ✓ local-tests covers test runs made while working, not only before a commit 0ms
   ✓ the code-writing prompts (2)
     ✓ each of the four code-writing prompts carries "Verify symbols first" and "Dead code" 2ms
     ✓ assigns the three verification rules to the prompts that use them 20ms
   ✓ No-commits prompts carry no commit rule (4)
     ✓ no prompt with a No-commits line carries a commit rule 5ms
     ✓ the commit-rule pattern finds exactly the five commit rules in the shipped rules block 0ms
     ✓ a No-commits prompt carrying a commit rule is flagged 0ms
     ✓ a prompt without the No-commits line, and a No-commits contract line naming git commit, are not flagged 0ms
   ✓ Universal rules carry no workflow sentence (3)
     ✓ no Universal rule says what to do inside a workflow 1ms
     ✓ Auto-apply names the route for a rule that asks a person 0ms
     ✓ flags a Universal bullet that says inside a workflow, passes outside, skips Orchestrator bullets 0ms
   ✓ forbidden-step routes in the code-writing prompts (9)
     ✓ forbidden-step route comes before the apply or write bullet in its step 1ms
     ✓ every Fix code not gates carrier refuses a gate opt-out it cannot get confirmed 4ms
     ✓ a gap the fix step refused as forbidden names one file and one rule, and Fix now adds that opt-out line 2ms
     ✓ every Fix code not gates carrier adds an opt-out only on a recorded Fix now answer naming the exact file and rule 4ms
     ✓ Fix code not gates names the manager as a confirmer and carries no workflow sentence 1ms
     ✓ the Step 7 test and code writers read the decision file that records a Fix now 3ms
     ✓ a debug fix prompt carries no opt-out permission it cannot check against a decision record 7ms
     ✓ every Fix code not gates carrier takes a Fix now only from bkit decisions answers on a decision file in its Read 4ms
     ✓ build Step 7 test and code spawns read the decision file 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/tools/instructions.test.ts > auto failure label fallback reads labels before applying the delta
AssertionError: expected 'Add `bkit:failed` (null `labels`: app…' to match /one read[^\n]*MCP|MCP[^\n]*one read/i

- Expected:
/one read[^\n]*MCP|MCP[^\n]*one read/i

+ Received:
"Add `bkit:failed` (null `labels`: apply `add`/`remove`):
   ```bash
   \"{BKIT}\" issues labels --write --failed=on --issue={ISSUE_ID}
   ```
   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`.
   <!-- bkit:tracker true end -->
   <!-- bkit:tracker github start -->
   Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: \"update\", owner: \"{OWNER}\", repo: \"{REPO}\", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`.
   <!-- bkit:tracker github end -->
   <!-- bkit:tracker linear start -->
   Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: \"{ISSUE_ID}\", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: \"{ISSUE_ID}\", state: \"{TRACKER_STATE}\" })`.
   <!-- bkit:tracker linear end -->
   <!-- bkit:tracker jira start -->
   Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: \"{TRACKER_SITE}\", issueIdOrKey: \"{ISSUE_ID}\", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
   <!-- bkit:tracker jira end -->
3. "

 ❯ .bkit/core/engine/tools/instructions.test.ts:161:16
    159|   expect(end).toBeGreaterThan(start);
    160|   const step = auto.slice(start, end);
    161|   expect(step).toMatch(/one read[^\n]*MCP|MCP[^\n]*one read/i);
       |                ^
    162|   expect(step).toMatch(/labels read[^\n]*plus[^\n]*add[^\n]*minus[^\n]…
    163|   expect(step).not.toContain("labels: [{LABELS}]");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/tools/instructions.test.ts > Tracker Integration label fallback matches the workflow-labels-transition clause
AssertionError: expected '## Tracker Integration\n\nPluggable v…' not to contain 'Omit fallback label writes'

- Expected
+ Received

- Omit fallback label writes
+ ## Tracker Integration
+
+ Pluggable via `bkit install --tracker=<github|linear|jira|none>`. `bkit` verbs read and write the tracker (GitHub through `gh` with `BKIT_GH_TOKEN`, Linear through its GraphQL API, Jira through the Rovo MCP endpoint over HTTP) and print `tracker`; the tracker MCP runs only when a verb exits 80 or prints `done` = false. Per-tracker MCP fallback tool names and call shapes sit in each workflow's header tracker block as `github` / `linear` / `jira` / `none` blocks; installer keeps chosen, drops others when mirroring `.claude/commands/` + `.cursor/commands/` (§ Tracker Blocks). `.bkit/trackers.md` = marker contract + cross-cutting conventions only.
+
+ ### Phase labels (mutually exclusive)
+
+ Phase labels carry the `bkit:` namespace, so they cannot clash with consumer labels. They identify the active or most recently run workflow. A phase start drops the prior phase, every `next:*` queue label and `bkit:failed` (a new run supersedes the failed one).
+
+ <!-- prettier-ignore -->
+ | Label | Meaning |
+ | --- | --- |
+ | `bkit:design` | `/bkit-design` active or most recently completed |
+ | `bkit:plan` | `/bkit-plan` active or most recently completed |
+ | `bkit:build` | `/bkit-build` active or most recently completed |
+ | `bkit:debug` | `/bkit-debug` active or most recently completed |
+ | `bkit:ship` | `/bkit-ship` active or failed |
+ | `bkit:merged` | `/bkit-ship` completed; PR merged to `dev`; issue left **In Review** (open) — a human reviews post-merge and closes manually (bkit never auto-closes) |
+
+ Close keeps the phase label and sets the review status. Independent `next:*` labels identify issues waiting for another workflow, including completed phases. Bare `/bkit-auto` keeps `bkit:*` precedence over `next:*`; queue labels are tracker and board filters.
+
+ When `issues labels --write` or `workflows fail --post` cannot read current labels and has no supplied `--label` snapshot, it prints `labels: null`. Omit fallback label writes in that case, while retaining state and board fallback. A successful read or supplied current labels supports the replacement payload, including an empty array for explicit clearing. A failed write after a successful read retains that read's complete replacement.
+
+ <!-- prettier-ignore -->
+ | Transition | Queue intent |
+ | --- | --- |
+ | Design close | `next:plan` for 0–1 suggested plans; none for a split into 2+ child plans. |
+ | Plan close | `next:build`. |
+ | Build close | `next:ship`, including held local close. |
+ | Debug close | `next:ship` in PR mode; none in direct `dev` mode. |
+ | Ship close | `--phase=merged` replaces the phase and clears every `next:*`. |
+ | Failure | `next:debug` only when `--next-step` targets `/bkit-debug`, in place of other `next:*`. A failure of a run that took its lock otherwise clears `next:*`; a failure before the lock (`workflows fail` without `--token`, `issues labels --failed=on`) keeps the waiting `next:*`. |
+
+ Build Steps 7–14 post-code failures (code, test, gate, challenge, verify or CI) pass `/bkit-debug {FID}` as `--next-step`. Steps 1–6 and open-blocker, missing-plan, lock, auth and argument failures omit it. Ship passes its existing debug target on debuggable failures; design, plan, debug and auto failures require human triage and carry no queue label.
+
+ ### Additive labels (do not drop phase)
+
+ <!-- prettier-ignore -->
+ | Label | Added by | When |
+ | --- | --- | --- |
+ | `bkit:auto` | Human (via tracker UI) at issue creation | Opt-in gate for `/bkit-auto` CI-mode (ship / debug) dispatch: the `bkit_gate` job in `bkit-cloud.yml` starts no agent when it is absent. No workflow removes it; build and debug re-read it after their push and stop nothing. |
+ | `bkit:failed` | Failure Path of any workflow | Workflow hit its Failure Path; the phase persists. A debug next-step adds `next:debug`; other failures require human triage. Cleared by every phase start (`--phase=*` implies `--failed=off`), including `/bkit-debug` Step 1 and `/bkit-ship` Step 12 `bkit:merged`. |
+
+ ### Tracker-specific state
+
+ Issue state semantics (GitHub `open`/`closed` + Projects v2; Linear / Jira `progress` / `review` from `bkit.tracker.linear` / `bkit.tracker.jira`, never done) inline as per-tracker blocks:
+
+ <!-- prettier-ignore -->
+ | Snippet | When |
+ | --- | --- |
+ | `issue-update-phase` | Step 1 of every phase. Sets phase label, tracker-specific "active" state. |
+ | `issue-update-review` | Close Workflow of `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`. Keeps the phase, sets the next queue label where applicable and moves the board or issue state to review. |
+ | `issue-update-merged` | `/bkit-ship` Step 12. Ship terminal — drop phase labels, add `bkit:merged`; GitHub left **open**, Linear / Jira `review`. bkit never closes / never sets Done — a human closes on acceptance (merge != acceptance). |
+ | `issue-update-failed` | Failure Path. Adds `bkit:failed` additive label; a failure before the lock keeps the waiting `next:*`. |
+ | `issue-update-status` | Step 1 (design/plan/build/debug/ship) → "In progress"; phase Close (design/plan/build/debug) → "In review"; `/bkit-ship` Step 12 → "In review" (never "Done" — the board mirrors the issue, which stays open for human close). GitHub Projects v2 board (`bkit.tracker.github.project`; skipped if unset / absent). Linear / Jira no-op (issue state already carries it). |
+
+ ### Comment lifecycle
+
+ Each workflow step posts a new comment through the step's `bkit` verb (`--post`; the tracker MCP when `tracker.done` = false). Step 1 posts the first comment, and each later step posts its own. NEVER edit or paraphrase a comment, and never carry comment IDs forward. The templates are in § Comment Lifecycle.
+
+ ### Issue blockers (`/bkit-build` Step 1)
+
+ `/bkit-build` Step 1: `bkit issues blocked-by --issue` reads the blocker relations (GitHub: the `###### bkit:blocked-by start` … `end` block in the body, then each blocker's state; Linear: the issue's inverse `blocks` relations; Jira: JQL `issue in linkedIssues('{ISSUE_ID}', 'is blocked by')`) and prints `{blockers: [{id, state}], open}`; exit 80 → the tracker MCP reads them. `open` > 0 → Failure Path `Blocked by {BLOCKER_ID} (state: {BLOCKER_STATE})`. Workflows never write those edges. A human sets them, directly or by running `@bkit-utility-update-tracker`.
+

 ❯ .bkit/core/engine/tools/instructions.test.ts:172:23
    170|   expect(start).toBeGreaterThan(-1);
    171|   const section = doc.slice(start).split("\n## ")[0];
    172|   expect(section).not.toContain("Omit fallback label writes");
       |                       ^
    173|   expect(section).not.toContain("has no supplied `--label` snapshot");
    174|   expect(section).toContain("labels: null");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/tools/instructions.test.ts > workflow-labels-transition fallback writes only the rule additions from an empty snapshot
AssertionError: expected '`labels: null`: via MCP one read, wri…' to match /(?:only|alone)[^\n]*`add`|`add`[^\n]…/i

- Expected:
/(?:only|alone)[^\n]*`add`|`add`[^\n]*(?:only|alone)/i

+ Received:
"`labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry."

 ❯ .bkit/core/engine/tools/instructions.test.ts:187:16
    185|   const text = entry!.texts.join("\n");
    186|   expect(text).toMatch(/(?:empty|null|no)[^\n]*`--label`[^\n]*snapshot…
    187|   expect(text).toMatch(/(?:only|alone)[^\n]*`add`|`add`[^\n]*(?:only|a…
       |                ^
    188|   expect(text).toContain("bkit:failed");
    189| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/tools/instructions.test.ts > phase-start label write keeps the snapshot when labels is null
AssertionError: expected '--phase=build --board=progress --issu…' to match /keep[^\n]*`--label`|`--label`[^\n]*(…/i

- Expected:
/keep[^\n]*`--label`|`--label`[^\n]*(?:keep|snapshot)/i

+ Received:
"--phase=build --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
   ```
   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
   **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
   <!-- bkit:tracker true end -->"

 ❯ .bkit/core/engine/tools/instructions.test.ts:199:16
    197|   const line = build.slice(from, to);
    198|   expect(line).toContain("Hold `labels` as `LABELS`");
    199|   expect(line).toMatch(/keep[^\n]*`--label`|`--label`[^\n]*(?:keep|sna…
       |                ^
    200| });
    201|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 137 passed (141)
   Start at  17:20:58
   Duration  114.78s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-KJUVPG/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````
