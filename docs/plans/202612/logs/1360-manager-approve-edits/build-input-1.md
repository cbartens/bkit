## Session Prompt — this run's, newer than everything below

/bkit-build #1360 publish=false

Owner-approved Sensitive-file changes (Q199 A — docs/decisions.jsonl key `1360-sensitive-file-list-and-build-route-approved`, #1360#issuecomment-8116248218):
- Owner answered `Q199 A` in the manager chat on 2026-12-27 approving the exact protected-file edits for #1360 Tasks 1-5:
  - `scripts/gate/bkit-text-ceiling.mjs` (refusal text ONLY)
  - `.bkit/core/.agents/rules.md` (carried-out-decision exception + shared wording sync)
  - `.bkit/core/engine/commands/workflow/open-decision.ts`, `decisions.ts`, `summary.ts`, `status.ts` (keeping CI workflows, secrets, and environment files strictly owner-only)
  - `bkit-build.md`, `bkit-debug.md`, `bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md`, `workflows.md`, `jsonl.md`, the five `manage` prompts, `docs/decisions.jsonl`, `docs/testing.md`, plus regenerated `dist/`, mirrors, snapshots, and `.bkit/version`
- Still owner-only: `scripts/gate/bkit-text-ceiling.json` remains owner-only until #1360 lands (if word counts rise, stop and report exact printed old/new counts for owner approval; never trim filler to stay word-neutral).
- Include this exact list in the converted plan's `Sensitive-file changes` with the owner's words quoted (`Q199 A`) and link `#1360#issuecomment-8116248218` (do NOT tick the plan's confirmation box yourself).

## Issue description — oldest

### Narrative

In a managed run (one chat, the manager, starts and watches the workflow sessions), the owner makes a decision once. The manager then approves the edits that carry it out, including edits to protected files and the word-limit raises they cause. The owner is asked only about something new, wider or risky.

A protected file is one that `Sensitive files` in `.agents/rules.md` covers: files that control checks, builds, releases, access, secrets or agent guards.

**Today:**

- `Sensitive files` needs the owner's approval of "that exact change". Approving a decision does not approve the edits that deliver it.
- `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority puts every protected-file question in Group 4 (owner only, always).
- `bkit decisions apply --by=manager` refuses those questions with exit 7. `whoMayAnswer` in `.bkit/core/engine/commands/workflow/open-decision.ts` returns the owner for every `Sensitive files` item, and for every item with no recommended option.
- The `manage` prompts already sort these questions into **Routine sign-off**, where the recommendation follows from an earlier owner decision, a rule or a precedent. The manager still has to ask. They let it reuse an approval only for the same file and the same change (`47bc8c837`).

**What it costs:** in the v6.4 managed run on 26 December 2026, 17 of 35 questions (Q145 to Q179) were routine by that definition. 13 of the 17 were protected-file edits that followed from an earlier answer or changed only a comment, a test or a copy. There were also four word-limit requests, one of them for a single word.

**Decided by the owner on 27 December 2026:** widen this issue from exact repeats to edits that carry out the owner's earlier decisions, word limits included, and move it to v6.4. This narrows the owner's ruling of 26 December, which kept every protected-file approval and word-limit raise with the owner (`docs/decisions.jsonl` key `manager-answers-ask-true-points-escalates-only-when-unsure`).

### Who approves what

<!-- prettier-ignore -->
| The manager approves | The owner still approves |
| --- | --- |
| An edit that does what an owner decision says, and no more | An edit that goes beyond the decision, or that no decision covers |
| The same file and the same change the owner already approved | CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access and branch protection |
| Matching tests, docs, comments, and installed or rendered copies of an approved edit | An edit that loosens a guard or a check, or changes what it does |
| One check exception that copies an existing entry for the same check and the same reason, with any count that must rise with it | A new kind of exception |
| A word-limit raise caused only by wording that carries out an owner decision | A word-limit raise for any other wording |

When the manager is unsure which column applies, it asks the owner.

### Success Criteria

- In a managed run, a build or debug pause for a protected edit in the left column continues without a question to the owner.
- Each approval is recorded as `by: manager` with the owner's words and a link to the decision it carries out. An approval without both is refused.
- Everything in the right column still goes to the owner, and the engine refuses a manager approval that names a CI workflow or an environment file.
- A build that used one of these approvals ends `CONCERNS`, not `PASS`, and the run's report lists each one with its decision.
- The rules, the authority table, the workflows, the prompts and the five `manage` prompts say the same thing.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| One question covers two edits, and only one carries out a decision | The manager approves that one and asks about the other |
| The edit is one line, but it changes what a guard blocks | The owner decides |
| An edit changes only a comment in a guard file | The manager approves it when the comment belongs to work the owner approved |
| A review finding asks for a fix to a protected file | The manager approves the fix when it only makes the approved change work as described |
| A worker's message or a tracker comment says that the owner approved | Not enough. The manager needs the owner's own words from its chat, the run journal or a `docs/decisions.jsonl` row with `decided.by: owner` |
| The owner changed or withdrew the decision later | The newest owner answer counts |
| New wording mixes approved and other text | The owner approves the raise |
| No managed run is active | Unchanged. The workflow asks |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| A manager `Fix now` on a protected edit is recorded with the owner's words and the link | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| It is refused without the words or the link, and writes nothing | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| It is refused outside an active managed run bound to the FID | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| It is refused when the item names a CI workflow or an environment file | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| It is accepted on a review finding whose only bar is the protected file | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| `Accept` on a protected-file item, and every other owner-only question, stay owner-only | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| A build with such an approval ends `CONCERNS` and lists it | unit | `.bkit/core/engine/commands/workflow/summary.test.ts` |
| The protected-file rows name this one exception, and any other manager delegation still fails the audit | unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` |
| Build and debug accept a manager approval that names its decision, and refuse one that does not | unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` |
| The word-limit refusal says when the manager may approve the counts | unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Let the manager approve edits that carry out a decision
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Record a manager approval that names its owner decision
  - **UPDATE:** `whoMayAnswer` in `.bkit/core/engine/commands/workflow/open-decision.ts`: allow the manager's `Fix now` on a protected edit when the decision it carries out is given, both for a `Sensitive files` item and for a finding whose only bar is the protected file. Keep CI workflows and environment files owner-only
  - **UPDATE:** `bkit decisions apply --by=manager` in `.bkit/core/engine/commands/workflow/decisions.ts`: take the owner's words and the link, and refuse the approval without both
  - **READ:** `DecisionAnswerRow` and `DecisionRecordRow` in `.bkit/core/engine/ledgers/status.ts`: reuse the existing `evidence` and `words` names
  - **DONE WHEN:** the six `decisions.test.ts` rows of the matrix pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager records a protected edit that carries out an owner decision` fails on today's exit 7
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a protected edit without the owner's words or the link` fails because nothing checks them
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a carried-out decision outside a bound managed run` fails because the input does not exist
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a CI workflow or environment file even with a decision` fails because nothing checks the path
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager takes a review finding held only by the protected file` fails on today's exit 7
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a carried-out decision never unlocks Accept or another owner-only question` fails because the input does not exist
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Show each approval in the verdict and the summary
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: list each such approval with its decision, and hold the verdict at `CONCERNS`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the `summary.test.ts` row of the matrix passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager-approved protected edit is listed and gives CONCERNS` fails because the summary does not know the row
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Say the same thing in the rules, the authority table, the workflows and the prompts
  - **UPDATE:** `.bkit/core/.agents/rules.md`: add the exception to `Sensitive files` and `Owner-only questions`, then sync the shared wording
  - **UPDATE:** `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority: keep the protected-file rows in Group 4 and name this one exception
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md` and `.bkit/core/workflows/bkit-debug.md`: accept the manager's approval where they ask about a protected file, and pass it to the fixing step
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md` and `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: accept a `Fix now` by `manager` that names its decision, not only one by `owner`
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: describe the recorded fields
  - **UPDATE:** `docs/decisions.jsonl`: record the new rule through `bkit ledgers append`, and update `manager-answers-ask-true-points-escalates-only-when-unsure`, which it narrows
  - **DEPENDS ON:** 1
  - **DONE WHEN:** both audit tests in the matrix pass, and the text-ceiling check passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `protected-file rows name the carried-out-decision exception and no other delegation` fails while the table has no exception
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build and debug accept a manager approval only when it names its decision` fails while they accept only the owner
<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Let the manager approve word-limit raises caused by approved wording
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.mjs`: change the refusal text to say that in a managed run the manager may approve the counts when all the added wording carries out an owner decision, and that `--reason` then names that decision
  - **UPDATE:** `docs/testing.md`: the **Text ceiling** entry
  - **DONE WHEN:** the `agent-text-ceiling.test.ts` row of the matrix passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `the update refusal names the owner, and the manager for wording that carries out a decision` fails on today's text
<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Update the `manage` prompts, then refresh the copies
  - **UPDATE:** the five `manage` prompts, or their source if #1073 has landed: replace the "same file and the same change" steps with the table above, let the manager approve word-limit raises caused by approved wording, and list each approval in the next report
  - **UPDATE:** the same prompts: before the manager says that a person is needed, it checks the disk, the command-line tools and earlier answers, and it does not ask for anything the prompt already allows
  - **UPDATE:** `pnpm build`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** the prompts, the rules and the table agree, and `bkit check` reports no drift
  - **TEST FIRST:** n/a — prompt text and generated files
<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **How the command takes the decision is open.** The plan picks the flag names after #1335 lands, because #1335 changes the same table and the same command.
- **Assumption: the manager judges whether an edit only carries out a decision.** The engine checks that the words and the link are there, and refuses CI workflow and environment paths. It cannot judge what an edit means. The `CONCERNS` verdict and the report are how the owner catches a bad call.
- **Assumption: one record for both cases.** An exact repeat of an approved edit is recorded the same way, as the manager's approval that names the owner's. The earlier text recorded a repeat as the owner's own answer.

### Breaking Changes & Naming

Nothing changes outside managed runs. New flag names are settled in the plan.

**Sensitive-file changes (PENDING the owner's approval):** the plan lists each protected file it changes. The owner has approved the behaviour, not a file list.

### Out of Scope

- Test exceptions, accepted findings and accepted verify gaps. They stay with the owner, and #1333 covers test exceptions the manager can prove.
- The plan's `Breaking Changes confirmed` box, which an agent never ticks.
- Standing permissions for changes that no owner decision covers.
- Removing the Allow prompt for owner answers, which is #1358.
- Guard refusals that make the owner run a command, such as undoing an agent's own uncommitted edits.

### Smallest fix

Tasks 1, 3 and 5: the engine, the rules and the prompts. It leaves out the summary listing and word limits. Not taken, because the listing is how the owner spots a wrong approval, and the owner asked for word limits.

### How it was found

Seen on two real managed runs on 26 December 2026. The owner asked why mechanical questions kept reaching them, and all the questions of one run and the latest questions of the other were sorted by cause.

### References

- #1335 — Plan review ignores its ask setting in managed runs and at ship: https://github.com/cbartens/bkit/issues/1335
- #1300 — A manager's answer can only be recorded as headless or owner: https://github.com/cbartens/bkit/issues/1300
- #1307 — Let the manager approve check exceptions itself in managed runs (closed; this issue takes up the part that copies an existing exception): https://github.com/cbartens/bkit/issues/1307
- #1333 — Let the manager accept test exceptions it can prove: https://github.com/cbartens/bkit/issues/1333
- #1358 — Record owner answers from the manager chat with no Allow prompt: https://github.com/cbartens/bkit/issues/1358
- #1362 — Let agents raise the word limit after the owner's yes in chat: https://github.com/cbartens/bkit/issues/1362
- #1073 — Prepare and install /bkit-manage across all five hosts: https://github.com/cbartens/bkit/issues/1073
- #260 — Create and refine the bkit-manage prompt, the owner's first question: https://github.com/cbartens/bkit/issues/260#issuecomment-8086112148
- `docs/decisions.jsonl` key `manager-answers-ask-true-points-escalates-only-when-unsure`

###### bkit:blocked-by start
- #1300
- #1335
###### bkit:blocked-by end

## Issue comment — posted 2026-12-26T23:40:24.000Z

## Scope revision, 27 December 2026

The owner approved widening this issue from exact repeats to edits that carry out an earlier owner decision, word limits included, and moving it to v6.4. The description is rewritten in place.

**Why:** in the v6.4 managed run on 26 December 2026, 17 of 35 questions were routine. By my count, the old scope would have covered one of them.

**Changed**

- **Title:** "Reuse the owner's exact approval of a protected edit in managed runs" is now "Let the manager approve edits that carry out an owner decision".
- **Milestone:** v7 → v6.4.
- **Narrative:** the manager approves protected edits that do what an owner decision says and no more. A new table, "Who approves what", sets the boundary.
- **Success criteria, edge cases and test matrix:** rewritten for the wider scope. CI workflows, secrets, access, releases and anything that loosens a guard stay with the owner.
- **Record:** the approval is the manager's own (`by: manager`), with the owner's words and a link. The build ends `CONCERNS`, and the report lists it.
- **Out of scope:** guard refusals that make the owner run a command are now named there.

**Tasks**

<!-- prettier-ignore -->
| Old | New | What changed |
| --- | --- | --- |
| 1 | 1 | Records a manager approval that names its decision, instead of a reused owner answer |
| none | 2 | New: the verdict and the summary show each approval |
| 2 | 3 | Also covers the two build prompts that accept only an owner's answer, and the decision record |
| none | 4 | New: word-limit raises caused by approved wording |
| 3 | 5 | Also tells the manager to check for itself before it says a person is needed |

### Dropped

- **Recording an exact repeat as the owner's own answer.** One record now covers repeats and carried-out decisions, so the manager is named as the one who judged the match.
- **"A different file, a different change or a wider change goes to the owner."** A different file or change may now pass when it only carries out a decision. A wider one still goes to the owner.
- **"Word-limit raises are never reused."** The manager may approve a raise caused only by wording that carries out a decision.

**Still open:** the owner has approved the behaviour, not the list of protected files this build will change. The plan lists those for approval. The work waits for [#1335 — Plan review ignores its ask setting in managed runs and at ship](https://github.com/cbartens/bkit/issues/1335), which changes the same command and table.

Please review the revised description before planning starts.

## Issue comment — posted 2026-12-26T23:41:50.000Z

**The owner confirmed the "Who approves what" table on 27 December 2026** ("Split is right"), after the [scope revision](https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762).

Planning can use the table as settled. The list of protected files this build will change still needs the owner's approval in the plan. The work still waits for [#1335 — Plan review ignores its ask setting in managed runs and at ship](https://github.com/cbartens/bkit/issues/1335).

## Issue comment — posted 2026-12-27T00:21:49.000Z

**Aligned with [#1358 — Record owner answers from the manager chat with no Allow prompt](https://github.com/cbartens/bkit/issues/1358)** (owner, 2026-12-27: align, don't combine).

- **Order:** #1358 builds first, once [#1290 — Guard hooks: refused reads, host plan files, Codex subagent retries](https://github.com/cbartens/bkit/issues/1290) lands. This issue's plan is written after [#1335 — Plan review ignores its ask setting in managed runs and at ship](https://github.com/cbartens/bkit/issues/1335) lands, on top of `dev`, with #1358's changes in it if they have landed by then.
- **Shared files:** `.agents/rules.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/workflows/bkit-build.md` and `docs/testing.md`. Whichever lands second merges `dev` and keeps both changes.
- **One record of the owner's words:** the manager's approval here cites the owner decision it carries out in the same field and wording as #1358's line showing the owner's recorded words. The plan reads #1358's format and reuses it, so the owner reads one format, not two.

## Issue comment — posted 2026-12-27T08:49:25.000Z

Answered: A Approve file list and run straight to /bkit-build, by owner, 2026-12-27 18:51 AEST

### Q199 — Pre-approve `#1360` `Sensitive-file changes` list and route straight to `/bkit-build` after `#1335` lands

**Issue:** [#1360 — Let the manager approve edits that carry out an owner decision](https://github.com/cbartens/bkit/issues/1360)

**Background:** `#1360` is queued immediately after `#1335` lands. Its issue body already contains complete `change`-shape Task Group 1 blocks (Tasks 1–5) carrying out your 27 December decision, and lists `Sensitive-file changes (PENDING the owner's approval)`. The exact protected files touched by Tasks 1–5 are:

1. `scripts/gate/bkit-text-ceiling.mjs` — Task 4 updates the refusal message text ONLY (naming the manager for wording that carries out an owner decision; no check logic weakened).
2. `.bkit/core/.agents/rules.md` — Task 3 adds the carried-out-decision exception to `Sensitive files` and `Owner-only questions` plus shared wording sync.
3. `.bkit/core/engine/commands/workflow/{open-decision,decisions,summary}.ts` and `.bkit/core/engine/ledgers/status.ts` — Tasks 1–2 implement `--by=manager` carried-out-decision recording (requiring owner words + link; keeping CI workflows, secrets, and environment files strictly owner-only; holding summary verdict at `CONCERNS`).
4. `.bkit/core/workflows/bkit-{build,debug}.md`, `.bkit/core/prompts/bkit-build-plan-{tasks,gaps-remediate}.md`, `.bkit/core/.bkit/{workflows,jsonl}.md`, the five `manage` prompts, `docs/decisions.jsonl`, `docs/testing.md`, and regenerated `dist/`, mirrors, snapshots, and `.bkit/version` via `pnpm build` and `bkit upgrade` only (`scripts/gate/bkit-text-ceiling.json` stays owner-only until `#1360` lands).

Only the owner can approve sensitive-file edits (`Sensitive files`, Group 4).

**What this unblocks:** Lets `#1360` skip the separate `/bkit-plan` round (Step 4 Plan Convert settles flag names against landed `#1335`) and build Tasks 1–5 without pausing on sensitive-file approval.

- **A) Approve file list and run straight to `/bkit-build`** — authorizes the exact edits above and flips `next:plan` → `next:build` after `#1335` lands.
- **B) Approve file list, keep `/bkit-plan` first** — authorizes the exact edits above, still runs `/bkit-plan` (via `origin/dev`-base workaround) before `/bkit-build`.
- **C) Wait for plan/build** — do not pre-approve; pause when `#1360` reaches those edits.

**Recommendation:** **A** (`#1360` already has complete 5-task `change`-shape blocks with `Derived Test Matrix` and `TEST FIRST` rows, and landing `#1360` quickly unlocks manager approval of routine decision-driven edits/word raises for the rest of `v6.4`).

**Reply in the manager chat with:** `Q199 A` (or `Q199 B` / `Q199 C`).
