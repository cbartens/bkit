# Show the owner-answer command in one standard form Implementation Plan

## Context

[#1303](https://github.com/cbartens/bkit/issues/1303): `bkit plans unreviewed`, the `manage` prompts, the Codex `Owner command:`, some docs and some engine hints still show another form of `decisions apply --by=owner`. This plan changes only those places. The live Codex check that Task 3 asks for is done and passed ([result](https://github.com/cbartens/bkit/issues/1303#issuecomment-8284950941)).

## Narrative

`bkit decisions apply --by=owner` records an answer that the owner gave. Agents and the owner should see one way to write it, and that way should run wherever it is pasted. A command that starts with plain `bkit` runs only where the terminal can find `bkit`.

**The standard form** is:

```bash
[cd <dir> && ]"<absolute path to bkit>" decisions apply --by=owner <other flags>
```

- The program word is the absolute path that workflows hold as `{BKIT}` and that `resolveBkitBinary` (`.bkit/core/engine/commands/workflow/repo.ts`) returns, normally `<repo>/node_modules/.bin/bkit`. It is always in double quotes.
- `--by=owner` is the first flag, spelled exactly that way.
- An optional `cd <dir> && ` may come first.

No guard holds this form, and no guard refuses another one, so this issue defines it.

**The rule this issue applies:**

- A line that an agent or the owner can run uses the standard form: `"{BKIT}"` in workflows, the absolute path in engine output.
- Text that only mentions the command names the verb, as `decisions apply --by=owner`, with no program word.
- A comment posted on an issue carries no runnable owner-answer command. It points to `bkit plans unreviewed`, which prints the command on the owner's machine (Q1).

## Success Criteria

- `bkit plans unreviewed` prints each ready command as `"<absolute bkit path>" decisions apply --by=owner --file=… --answer=Q1=A`, and the line runs as printed in a terminal that has no `bkit` on its `PATH`. The posted plan summary comment points to `bkit plans unreviewed` and holds no owner-answer command and no local path.
- The places in the table above show the standard form, on Codex too. **If** the live check in Task 3 shows that Codex does not run the quoted path without a prompt, Codex keeps `npx bkit` and this issue says so.
- In a managed run, a pause prints one `Owner command:` with the same form on every host.
- Engine messages that tell an agent to add `--by=owner` say it goes first.
- The installed copies match their sources: `bkit check` reports no drift.

The "table above" that the second line names is the issue's list of places that still differ:

<!-- prettier-ignore -->
| Where | What it shows today |
| --- | --- |
| `bkit plans unreviewed` and the posted plan summary, through `formatReviewCommand` in `.bkit/core/engine/commands/workflow/plans.ts` | a ready command that starts with plain `bkit` |
| The `manage` prompts, **Owner answers** | plain `bkit`; `npx bkit` on Codex |
| The `Owner command:` that bkit prints on Codex | `npx bkit decisions apply --by=owner …` |
| `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/providers.md` and a comment in `.bkit/core/engine/ledgers/telemetry.ts` | text that names the command with plain `bkit` in front |
| The hints in `.bkit/core/engine/commands/workflow/decisions.ts` that ask for `--by=owner` | they do not say that it goes first |

**Already in the standard form:** the workflows, and the `Owner command:` that bkit prints under a pause for Claude, Cursor, OpenCode and Antigravity (`whoMayAnswerParts` in `.bkit/core/engine/commands/workflow/decisions.ts`).

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The bkit path contains a space | The double quotes keep it one word; the printed command still runs |
| `resolveBkitBinary` finds no repo-pinned bkit and falls back to `bkit` on `PATH` | It still returns an absolute path (`<PATH dir>/bkit`), so the form holds |
| The decision file sits in a worktree | `plans unreviewed` keeps today's absolute `--file` for worktrees; only the program word changes |
| Lines with `--by=worker` or `--by=manager` | Out of scope |
| Codex asks for approval before it runs the quoted absolute path, or refuses it | Codex keeps `npx bkit decisions apply --by=owner …`, as today. The result and the Codex version are recorded in a comment here |
| Archived `docs/plans/**` logs and `*.jsonl` ledger rows | Untouched: history, not instructions |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `plans unreviewed` prints the owner-answer command with the quoted absolute bkit path and `--by=owner` first | unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| `plans summary` points an unreviewed plan's "Record your review" line to `bkit plans unreviewed`, with no owner-answer command | unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| The posted plan summary comment points to `bkit plans unreviewed` and holds no owner-answer command and no decision file path | integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| The `--answer needs --by=owner` and `--by=owner needs --answer` messages say `--by=owner` goes first | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| In a managed run, a pause prints one `Owner command:` with the quoted absolute bkit path for `codex`, `claude`, an unknown host and no `host` file | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| plans unreviewed lists a plan whose newer sensitive-file changes the owner has not approved | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 5 |
| plans unreviewed keeps a waiting plan on the list when its plan file is missing or unreadable | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 5 |
| plans unreviewed counts a confirmed box in the plan as plans summary does | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 5 |
| an owner Accept in one checkout does not hide the wider plan that waits in another | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 5 |
| plans unreviewed escapes shell characters in the bkit path | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 6 |
| a pause escapes shell characters in the bkit path and the file path of both commands | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| returns an absolute path for a relative PATH entry | Unit | `.bkit/core/engine/commands/workflow/repo.test.ts` | 6 |
| plans unreviewed leaves out a pause that the owner accepted in another checkout with the same question | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 7 |
| plans unreviewed lists a newer pause that waits in a worktree when the other checkout accepted only an older one | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 8 |
| plans unreviewed leaves out an older pause when another checkout holds a newer one that the owner accepted | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 9 |
| an owner Accept in another checkout takes a waiting pause off the list by the same question, then by age | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 9 |

## Out of Scope

- A test that scans the repo for other forms of the command.
- The guard and its tests. They accept every form of the command, and they stay as they are.
- Archived `docs/plans/**` logs, `*.jsonl` ledger rows and `CHANGELOG.md`: history.

### Dropped

- The test that scans the whole repo for other forms of the command, with its exceptions (owner, 1 January 2027, in the [#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441)). What this gives up: a new line in another form can slip in unnoticed.

## Breaking Changes & Naming Review

None. The same command runs in every form as before; only what bkit shows changes.

**Sensitive-file changes:**

- `.bkit/core/engine/commands/workflow/decisions.ts`: the wording of three messages, and the Codex command that it prints.
- `.bkit/core/engine/commands/workflow/plans.ts`: the command that it prints, and the line in the posted comment.
- `.claude/commands/manage.md`: **Owner answers** takes the standard form, and the bullet that writes the run's `host` file goes.
- `.cursor/commands/manage.md`: **Owner answers** takes the standard form, and the bullet that writes the run's `host` file goes.
- `.opencode/commands/manage.md`: **Owner answers** takes the standard form, and the bullet that writes the run's `host` file goes.
- `.agents/plugins/bkit/skills/manage/SKILL.md`: **Owner answers** takes the standard form, and the bullet that writes the run's `host` file goes.
- `.agents/skills/manage/SKILL.md`: **Owner answers** takes the standard form in place of `npx bkit decisions apply --by=owner`, and the bullet that writes the run's `host` file goes.
- `dist/commands/workflow/decisions.js`: rebuilt from `decisions.ts`.
- `dist/commands/workflow/plans.js`: rebuilt from `plans.ts`.
- `dist/ledgers/telemetry.js`: rebuilt from the comment change in `telemetry.ts`.
- `.bkit/jsonl.md`: re-rendered installed copy.
- `.bkit/providers.md`: re-rendered installed copy.
- `.bkit/workflows.md`: re-rendered installed copy.
- `.bkit/version`: the hashes of the re-rendered copies.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Open Questions & Assumptions

1. **Q1 — the posted plan summary comment. Decided by the owner on 26 December 2026: B.** The posted comment drops the runnable line and says "run `bkit plans unreviewed` for the ready command", which prints it locally. That way one place prints the command, and no local home-folder path lands in tracker text, which may be public.
2. **Q2 — one form on Codex too? Decided by the owner on 1 January 2027: A.** Codex shows the standard form like the other hosts. [#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300) made bkit print `npx bkit` there to match a Codex prompt rule, and [#1358 — Record owner answers from the manager chat with no Allow prompt](https://github.com/cbartens/bkit/issues/1358) removed that rule. The build first checks in Codex that the quoted path runs without a prompt. If it does not, Codex keeps `npx bkit`.
3. **The protected-file list below: approved by the owner on 1 January 2027.**
4. **Open point — other `bkit` verbs.** This issue covers only `decisions apply --by=owner`. Engine output and docs show other verbs with a bare `bkit`. Whether every verb should use one form is a separate, wider decision, and not part of this issue.
5. **Overlap:** #1073 also changes the `manage` prompts. Whichever lands second merges `dev` and keeps both changes.

- **Codex check result:** passed. codex-cli 0.179.0 ran the quoted absolute path under bkit's shipped permissions with no approval request ([result](https://github.com/cbartens/bkit/issues/1303#issuecomment-8284950941)). The `npx bkit` fallback does not apply, and the build does not run the check again.
- **Assumption:** `plans unreviewed` resolves the path from the main checkout, as the pause's `Owner command:` does, so both print the same program word from any worktree [check this first] → a different root prints a worktree path that goes away with the worktree.
- **Assumption:** the comment edit in `.bkit/core/engine/ledgers/telemetry.ts` is not a protected edit, because the issue's approved list leaves it out and no behaviour changes [check this first] → if a reviewer treats every engine file as protected, it needs the owner's yes.

## Alternative Approaches & Recommendations

1. **Smallest approach: change only the program word that `formatReviewCommand` prints.** It leaves out the prompts, the docs, the Codex `Owner command:` and the hints. It gives up the one-form goal and the owner's decisions Q1 and Q2, so the plan does not take it.
   - Suggestion, copied from the issue's `How it was found`: "Found by reading code, after research on #1234 counted how agents call bkit ([comment 7896987000](https://github.com/cbartens/bkit/issues/1234#issuecomment-7896987000)). The list of what is left was checked against `dev` on 29 December 2026."
2. **Keep `npx bkit` on Codex** (Q2 option B). Rejected by the owner, and the live check passed. Decision row: `1303-codex-shows-the-standard-owner-answer-form`.
3. **Follow-up outside this plan** (`Scope discipline`): the `decisions answers` call on the same **Owner answers** line, the `--by=manager` and `--by=worker` lines, and other mentions of `--by=owner` in engine output (`he can change it with --by=owner`, `escalate to --by=owner`) keep today's text. They are other verbs or flags, or do not tell an agent to add the flag to a command.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | no — no topology, package boundary or file placement changes | `docs/architecture.md` § Tracker reporting boundary | none | None. |
| technology | `docs/technology.md` | yes — `dist/` is committed and installed copies are rendered from sources | `docs/technology.md` § Build & Output, § Conventions | covered | None. |
| security | `docs/security.md` | yes — a posted comment must carry no local home-folder path | `docs/security.md` § Public repo content | partial | It names no local paths. Q1 and the Task 1 test cover this. No doc change. |
| testing | `docs/testing.md` | yes — Tasks 1 and 3 change behaviour | `docs/testing.md` § Test first | covered | None. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Print the ready command with the absolute bkit path | `.bkit/core/engine/commands/workflow/plans.ts` | `rg -n 'formatReviewCommand\|resolveBkitBinary\|mainCheckoutRoot' .bkit/core/engine`; `rg -n -i 'review command\|bkit path' docs/capabilities.md` (no hit); current practice: the form workflows hold as `{BKIT}` | `formatReviewCommand` builds the line; `resolveBkitBinary` (`repo.ts`) and `mainCheckoutRoot` (`lib.ts`) resolve the path | EXTEND | `formatReviewCommand` takes the resolved path as the program word. |
| Point the posted comment to `plans unreviewed` | `.bkit/core/engine/commands/workflow/plans.ts` | `rg -n 'Record your review\|plans unreviewed' .bkit/core/engine` | `extractPlanSummary` writes the line | EXTEND | The line becomes a pointer, and the unused `markdownCodeSpan` goes. |
| One owner command on every host | `.bkit/core/engine/commands/workflow/decisions.ts` | `rg -n 'codexForm\|OWNER_FORM_HOSTS\|Owner command' .bkit/core/engine` | `whoMayAnswerParts` already builds the standard form as `otherForm` | EXTEND | Keep that form only, and remove the branch by host. |
| Hints say `--by=owner` goes first | `.bkit/core/engine/commands/workflow/decisions.ts` | `rg -n 'by=owner' .bkit/core/engine` | The three messages in the `decisions apply` verb | EXTEND | Change their wording. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Show only the standard owner-answer form

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Print the ready command for the owner in the standard form, and only on the owner's machine
  - **UPDATE:** `formatReviewCommand` in `.bkit/core/engine/commands/workflow/plans.ts`: build `"<path>" decisions apply --by=owner --file=… --answer=Q1=A`, with `<path>` from `resolveBkitBinary` and the existing quoting of the file path
  - **UPDATE:** `pendingPlanReviews` in `.bkit/core/engine/commands/workflow/plans.ts`: resolve the path once as `resolveBkitBinary(mainCheckoutRoot(primary) ?? primary)` and pass it to `formatReviewCommand`
  - **UPDATE:** `extractPlanSummary` in `.bkit/core/engine/commands/workflow/plans.ts`: for an unreviewed plan with a decision file, write "**Record your review:** run `bkit plans unreviewed` for the ready command" in place of the command (Q1); remove `markdownCodeSpan`, which nothing else uses, and correct the function's doc comment
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.test.ts`: rewrite `bkit plans unreviewed prints count and per-plan owner-runnable review commands` and `extractPlanSummary safely quotes shell metacharacters and markdown backticks in decisionFile` as the two tests below; correct the assertions on the command in `extractPlanSummary renders narrative, criteria, breaking changes, assumptions, up to two check-this-first markers, and review command`, `pendingPlanReviews counts built plans without an owner decision-answer row across worktrees and ignores hand-ticked boxes and legacy logs` and `pendingPlanReviews skips non-slug fid directories and safely quotes shell metacharacters in worktree command paths` (its first word becomes the resolved path)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: rewrite `bkit plans summary on a converted plan with missing sections emits not in this plan and review command` as the test below, keeping its other assertions
  - **READ:** `resolveBkitBinary` in `.bkit/core/engine/commands/workflow/repo.ts`: the same path Step 1 `repo info` prints as `{BKIT}`
  - **READ:** `mainCheckoutRoot` in `.bkit/core/engine/commands/lib.ts`: the root that `whoMayAnswerParts` resolves the path from
  - **READ:** `docs/security.md`: § Public repo content
  - **READ:** `docs/testing.md`: § Test first
  - **DONE WHEN:** `bkit plans unreviewed --json` on a repo with a pending plan review prints a `command` that starts with `"` + the absolute bkit path + `" decisions apply --by=owner `; that line, run by `/bin/sh -c` with no `bkit` on `PATH` on a repo whose path holds a space, reaches the pinned bkit; and the `comment` from `bkit plans summary` for that plan names `bkit plans unreviewed` and holds no `decisions apply` and no decision file path
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed prints the owner-answer command with the quoted absolute bkit path and --by=owner first` fails on the bare `bkit` program word
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary points the review line to plans unreviewed` fails on today's owner-answer command in the comment, with no "for the ready command"
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `the posted plan summary comment holds no owner-answer command and no decision file path` fails on today's command in the comment, with no "for the ready command"

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Correct the other places that show the command
  - **UPDATE:** `.claude/commands/manage.md`: **Owner answers** runs `[cd <dir> && ]"{BKIT}" decisions apply --by=owner {other flags}`, and says `{BKIT}` = the path in the `Owner command:` that bkit prints; the rest of the line stays. If [#1073 — Prepare and install /bkit-manage across all five hosts](https://github.com/cbartens/bkit/issues/1073) has landed, change `.bkit/core/workflows/bkit-manage.md` instead, and none of the five files
  - **UPDATE:** `.claude/commands/manage.md`: remove the one bullet that starts "Write your host" and writes the run's `host` file, because Task 3 removes its only reader; nothing takes its place, no other line changes, and existing `host` files of any run stay on disk
  - **UPDATE:** `.cursor/commands/manage.md`: the same two changes
  - **UPDATE:** `.opencode/commands/manage.md`: the same two changes
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same two changes
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the Codex prompt takes the same two changes, the first in place of `npx bkit decisions apply --by=owner` (Q2)
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: `` `bkit decisions apply --by=owner` `` → `` `decisions apply --by=owner` ``
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the same change at each mention in § Smooth managed runs
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.ts`: the same change in the comment
  - **READ:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: `manage prompts do not reference an undefined BKIT placeholder in Owner answers` accepts `{BKIT}` only when the file defines it as `` `{BKIT}` = ``. No test asserts the "Write your host" bullet, so no test changes with it
  - **DEPENDS ON:** 3
  - **DONE WHEN:** a text search for `bkit decisions apply --by=owner` in these files finds nothing, no `manage` prompt mentions the run's `host` file (a search for "Write your host" and for `` `host` `` in the five files finds nothing), and `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` passes unchanged
  - **TEST FIRST:** n/a — wording in docs, prompts and one code comment

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Print one owner command on every host, and make the engine's own hints put `--by=owner` first
  - **UPDATE:** `whoMayAnswerParts` in `.bkit/core/engine/commands/workflow/decisions.ts`: remove `codexForm` and the branch by host, print one `Owner command:` in the standard form, and remove what nothing uses after that (`OWNER_FORM_HOSTS` and the read of the `host` file); correct the doc comment
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: the two `--answer needs --by=owner` messages and the `--by=owner needs --answer=…` message say that `--by=owner` goes first, right after `decisions apply`; the first two keep the words `--answer needs --by=owner`, and the plain one does not contain `no --by`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: the tests that use `CODEX_FORM`. Replace `counts shows only the owner command form for the host the run's host file names` with the every-host test below; in `counts shows the manager command and both owner command forms with the absolute decision file path`, assert one owner command, rename it to match, and keep its manager, path and handover assertions; remove `CODEX_FORM`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: the existing assertions on these messages
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: remove the whole bullet that starts "At run start the manager writes its host", which describes the run's `host` file and says the `Who may answer` block prints a form per host
  - **READ:** `docs/testing.md`: § Test first
  - **DONE WHEN:** each message names `--by=owner` as the first flag, `.bkit/core/.bkit/workflows.md` no longer describes the run's `host` file, and a pause in a managed run prints the same single `Owner command:` for `codex`, `claude`, an unknown host and no `host` file, with no command line in `handoverShow`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `the --answer needs --by=owner hint says --by=owner goes first` fails on today's messages, which give no position and never say "goes first"
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows one owner command in the standard form on every host` fails on the "npx bkit" form for Codex

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Refresh the built and installed copies
  - **UPDATE:** `dist/commands/workflow/decisions.js`: run `pnpm build && git add dist/`
  - **UPDATE:** `dist/commands/workflow/plans.js`: written by the same build
  - **UPDATE:** `dist/ledgers/telemetry.js`: written by the same build
  - **UPDATE:** `.bkit/version`: run `pnpm tsx .bkit/core/engine/cli.ts upgrade`, which also writes the installed copies
  - **UPDATE:** `.bkit/jsonl.md`: written by the upgrade
  - **UPDATE:** `.bkit/providers.md`: written by the upgrade
  - **UPDATE:** `.bkit/workflows.md`: written by the upgrade
  - **READ:** `docs/technology.md`: § Build & Output
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `bkit check` reports no drift, and `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports nothing to change
  - **TEST FIRST:** n/a — generated files; Tasks 1 and 3 hold the tests

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 5 start -->

- [x] **TASK 5:** A plan gains a second sensitive file after the owner accepted it; the posted comment says "run `bkit plans unreviewed` for the ready command", and that command prints `count: 0`, so the owner concludes nothing waits while the build is held for his approval
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:473` · **Round:** 1
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.ts`: move the reviewed check of `plans summary` into one function that `plans summary` and `pendingPlanReviews` both call; `pendingPlanReviews` reads the plan to compare from the decision file's `Plan:` line, in the checkout that holds the file
  - **DONE WHEN:** `bkit plans unreviewed` lists a plan, with the ready command for its newest counted `PLAN_REVIEW` file, whenever that file has no owner `Accept` and the shared check reports the plan as not reviewed; a plan whose owner `Accept` covers its sensitive files stays off the list; a waiting plan whose plan file is missing or unreadable stays on the list; a confirmed box counts in both verbs alike; an `Accept` in one checkout takes a plan in another checkout off the list only when it covers that checkout's plan (`reviewedKeys` holds one entry per month and FID today); every existing test name and assertion in `plans.test.ts` stays
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed lists a plan whose newer sensitive-file changes the owner has not approved` fails on `count` 0 after an owner `Accept` of `build-decision-1-1.md` and a counted, unanswered `build-decision-2-1.md` that lists one more sensitive file; the same test checks that the covered plan is off the list before, and that the printed command records the answer after
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed keeps a waiting plan on the list when its plan file is missing or unreadable` fails on `count` 0 after an earlier owner `Accept`, with a newer counted, unanswered pause
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed counts a confirmed box in the plan as plans summary does` fails on `count` 0 while the box is unticked and `plans summary` says `reviewed: false`; with the box ticked both treat the plan as reviewed
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `an owner Accept in one checkout does not hide the wider plan that waits in another` fails on `count` 0 for the worktree's wider plan

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** The checkout sits in a folder such as `pay$work`; the owner pastes the ready command, the shell expands `$work` inside the double quotes, and the command ends with "No such file or directory" (a folder name holding `$(…)` runs that text)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:430` · **Round:** 1
  - **UPDATE:** `.bkit/core/engine/commands/workflow/repo.ts`: add one exported helper that escapes a path for use inside double quotes, and make `resolveBkitBinary` return `path.resolve` of a match on `PATH`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.ts`: `formatReviewCommand` passes the bkit path through the helper; its existing quoting of `--file` stays
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: `whoMayAnswerParts` passes the bkit path and the `--file` path through the helper in the `Owner command:` and `Manager command:` lines
  - **DONE WHEN:** every path inside double quotes in these three lines has each `\`, `"`, `$` and backtick escaped; the printed line reaches the pinned bkit from a checkout whose path holds those characters; a normal path and a path with a space print byte for byte as before; `plans unreviewed`, run from a linked worktree, prints the bkit path of the main checkout; the guard, fed one escaped line, gives the same verdict as for a normal line, and no guard changes (a different verdict → BLOCKED); every existing test name and assertion stays
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed escapes shell characters in the bkit path` fails on exit 127 when `/bin/sh -c` runs the printed line in a repo folder named `a$(echo PWN)"q"`; the same test runs the verb from a linked worktree too and expects the main checkout's path
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a pause escapes shell characters in the bkit path and the file path of both commands` fails on the raw paths in a repo folder named `a$(echo PWN)"q"`; the same test checks that a path with a space prints unchanged
    - `.bkit/core/engine/commands/workflow/repo.test.ts` `returns an absolute path for a relative PATH entry` fails on the relative path `bin/bkit`

<!-- bkit:task 6 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 7 start -->

- [x] **TASK 7:** The owner ticks `Breaking Changes confirmed` and accepts a landed plan in the main checkout; `bkit plans unreviewed` then lists the same plan again from the worktree of another feature, with a command that bkit refuses, and every `bkit tips` keeps saying that a plan waits
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:690` · **Round:** 2
  - **DONE WHEN:** an owner `Accept` takes a waiting copy in another checkout off the list when both checkouts hold the same pause (the same decision file name and the same question text), whatever the two plan files list; a pause with another question, such as the wider plan in `an owner Accept in one checkout does not hide the wider plan that waits in another`, stays on the list, and every existing test name and assertion stays
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed leaves out a pause that the owner accepted in another checkout with the same question` fails on `count` 1 when the main checkout holds the ticked two-file plan with an owner `Accept` of a `build-decision-1-1.md` that lists one file, and a worktree holds the same file unanswered beside the unticked plan; second case in the same test: a worktree that holds the same file name with another question text stays on the list

<!-- bkit:task 7 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 3 findings

<!-- bkit:task 8 start -->

- [x] **TASK 8:** A second build of a feature waits in its worktree for the owner's plan review; the posted comment says "run `bkit plans unreviewed` for the ready command", and that command prints `count: 0`, because the main checkout holds the owner's `Accept` of the first build's older question
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:718` · **Round:** 3
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.ts`: one function decides whether another checkout takes a waiting pause off the list, and it replaces `samePauseAccepted` and `covered` in `pendingPlanReviews`. Another checkout that holds an owner `Accept` of a plan review for the same feature and month does so when (1) it holds the same question (same decision file name, same question text) and either accepted it or counts its own plan as reviewed; (2) otherwise by the age (`decisionSortKey` of the file names) of the newest pause accepted there: older → the waiting one stays; same age → it leaves when the `Accept` covers the waiting plan's protected files; newer → it leaves when that checkout counts its own plan as reviewed. One such checkout is enough, and the order of the checkouts does not matter. File name and question text are compared first. The doc comment of `pendingPlanReviews` states this rule once in place of its older sentences about other checkouts and about an unreadable `Plan:` file
  - **DONE WHEN:** a counted, unanswered pause stays on the list with its ready command when every other checkout that holds an owner `Accept` for the plan has only older plan-review pauses; a landed copy whose pause the accepting checkout also holds still leaves the list as it does now; every existing test name and assertion stays
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed lists a newer pause that waits in a worktree when the other checkout accepted only an older one` fails on `count` 0 when the main checkout holds an owner `Accept` of `build-decision-1-1.md`, and a worktree with the same plan holds that file unanswered and a counted, unanswered `build-decision-2-1.md` with the same list

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** The owner accepts the newer plan review of a landed feature; `bkit plans unreviewed` then lists the feature's older review from another feature's worktree, every `bkit tips` says that a plan waits, and the printed command is refused or records the `Accept` in the wrong feature's worktree
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:715` · **Round:** 3
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.ts`: the one function of Task 8, with the rule stated there
  - **DONE WHEN:** a waiting copy leaves the list when another checkout holds a newer plan-review pause of the same plan and counts its own plan as reviewed, whatever the two sensitive-file lists say; the wider plan in `an owner Accept in one checkout does not hide the wider plan that waits in another` and a pause newer than every accepted one stay on the list; every existing test name and assertion stays
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed leaves out an older pause when another checkout holds a newer one that the owner accepted` fails on `count` 1 when the main checkout holds a plan with a reworded list, an unanswered `build-decision-1-1.md` and an owner `Accept` of `build-decision-2-1.md`, and a worktree holds the older plan with only `build-decision-1-1.md` unanswered
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `an owner Accept in another checkout takes a waiting pause off the list by the same question, then by age` fails on the rows with an older or a newer accepted pause; a table with each expected value written out by hand from the rule, over every combination that can exist of: accepted pause older, same age or newer; same or other question text; the accepting checkout holds the waiting question itself (accepted, open) or not; waiting plan covered, not covered or unreadable; accepting checkout's own plan reviewed or not; both orders of the checkouts. It names the combinations that cannot exist, and holds three named rows: case A (1-1 accepted and an open 2-1 with the same list in a checkout that counts its plan as reviewed, a copy of 2-1 waits elsewhere → off the list), case B (1-1 and a later 2-1 accepted, then the plan grew, a copy of 1-1 waits elsewhere → off the list), and two other checkouts of which only one takes the pause off → off the list

<!-- bkit:task 9 end -->
<!-- bkit:group 4 end -->
