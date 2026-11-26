## Session Prompt — this run's, newer than everything below

Take #1016 item 2 under the v6.3 manager. Start from local dev a6c4a37bbc3e896dec19509109ff3b105bc891c3. Read /Users/christian/Documents/GitHub/bkit/tmp/v63/briefs/codex-1016-item2.md and build-rules.md version 6, then follow bkit-build #1016 publish=false for only the remaining plain-output and bounded-correction workflow change. The previous items on this issue have landed. The coordinator confirmed no other build is executing and the shared index is clear. Keep the unrelated unstaged docs/decisions.jsonl edit intact. This is the issue chat for all phases. The owner authorizes you to message the sole manager, Manage v6.3 on local 01a21050-16f1-75a3-9852-e1ffa1a6699b, at checkpoints, questions, failures and final handoff. Hold your candidate locally for review and manager landing.

## Issue description — oldest

From [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012), findings U4, U5, U6 and the "lock held" part of U7. First wave of its order of work.

In each case a prompt or workflow tells the agent one thing and the engine (the `bkit` command line tool) expects another. The agent follows its instructions and the run is refused. All four were re-read in the code after the auditor reported them, except where marked.

### Failing test or CI run

none yet

### What happened

1. **The diagnose prompt names a result field the engine refuses.** `bkit-debug-failure-diagnose.md:122` tells the agent to supply `Verdict`, `Mode` and `Strategy`. The report header declares only the first two, and `steps.ts:1888` refuses any other judgment ("is not a header field"): exit 6, then the failure path. `.bkit/friction.jsonl:237` records it happening in both diagnose rounds of one run. In the same paragraph, a diagnosis that lists its root cause as a finding cannot be PASS (`steps.ts:1905`).
2. **The "Bounded correction" rule can never fire.** All six workflows carry an 844-byte paragraph telling the agent to read `correctable` and `scope` from a refused command. `lib.ts:988` prints those two fields only with `--json`, and no workflow or prompt passes `--json` to a `bkit` verb.
3. **A correct `**Ledger rows:**` line is refused as "unfilled".** `ledgers.ts:2197-2204` accepts keys only inside backticks. A line with bare keys is reported "is unfilled". `.bkit/friction.jsonl:211` records `@bkit-plan-update` hitting it.
4. **"Lock held" has three exit codes.** `lib.ts:53` and `.bkit/core/.bkit/cli.md:240` disagree on which exit code means a held lock, and across the verbs it is 1, 8 or 81. **[read by the auditor for the per-verb spread]**

### What should happen

1. The prompt names only fields the engine accepts, and says what `findings` means for a diagnosis.
2. A refused command prints `correctable` and `scope` in its plain output, and the paragraph in the workflows is shortened to match.
3. A bare key is accepted, or the engine prints the `**Ledger rows:**` line itself.
4. One exit code means "lock held", and the code and `cli.md` agree.

### Steps to reproduce

1. Feed a result that names `Strategy` as a judgment for `bkit-debug-failure-diagnose` to `bkit steps stub`.
2. Run any `bkit` verb so that it refuses with a correctable error, without `--json`, and look for `correctable` and `scope` in the output.
3. Finish a step whose log carries a `**Ledger rows:**` line with keys outside backticks.

### How often

1 and 3 each have a friction row from a real run. 2 applies to every refused command.

### Affected area

`.bkit/core/prompts/bkit-debug-failure-diagnose.md`, `.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/engine/commands/lib.ts`, `.bkit/core/engine/commands/ledgers.ts`, the six files in `.bkit/core/workflows/`, `.bkit/core/.bkit/cli.md`.

### References

- Guard against the next one: a test that feeds each prompt's own named result fields to `bkit steps stub`.
- Not part of this issue: the wider proposal in U7 (a `recover:` line on every refusal naming the command to run) stays in the audit issue.
- [#974 — Review prompts ask for the report twice, with rules the engine refuses](https://github.com/cbartens/bkit/issues/974)

**Audit provenance:** [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012).

## Issue comment — posted 2026-11-19T06:32:22.000Z

Lane change in the v6.3 run (2026-11-19, agreed with the owner): this issue is built with `/bkit-build`, not `/bkit-debug`. The label moves from `next:debug` to `next:build`.

Why: the debug workflow is not used in this run until "Ship and debug in local mode" (https://github.com/cbartens/bkit/issues/938) lands, and none of the four items needs a diagnosis. Each one names the prompt line and the engine line that disagree.

Order: after the build of "Agents and the orchestrator write their own .md files; the engine checks and counts" (https://github.com/cbartens/bkit/issues/958) has landed. That build changes `steps.ts`, `lib.ts`, the six workflow files and the diagnose prompt, and is expected to settle item 1; what it leaves of item 1 is checked then. Item 4 (which exit code means "lock held") still waits for the owner's answer.

## Issue comment — posted 2026-11-19T18:42:48.000Z

**Item 1 is fixed on local `dev` in `724848c61`; items 2, 3 and 4 are still open. Not pushed yet.**

Item 1 was: the diagnose prompt names a result field the engine refuses, and a diagnosis that lists its root cause as a finding cannot be `PASS`.

It went away with [Agents and the orchestrator write their own .md files; the engine checks and counts](https://github.com/cbartens/bkit/issues/958):

- The paragraph in `.bkit/core/prompts/bkit-debug-failure-diagnose.md` that told the agent to write a JSON result with `judgments` is deleted. The agent writes its report by hand, and the engine only checks the header.
- The engine code that refused an unknown judgment ("is not a header field") and refused `PASS` with a listed finding is removed with the JSON path.

Not done from this item's "guard against the next one" note: a test that feeds each prompt's own named result fields to `bkit steps stub`. With the JSON path gone there are no named result fields left to feed.

## Issue comment — posted 2026-11-19T19:42:07.000Z

**Item 3 is fixed on local `dev` in `42b7584c2`. Items 2 and 4 are still open. Not pushed yet; it goes out with the next batch.**

Item 3 was: a correct `**Ledger rows:**` line is refused as "unfilled" when its keys have no backticks.

**The rule now**

The line is read as a comma-separated list of keys.

- A key counts with or without backticks. Each one is checked against `docs/decisions.jsonl` and `docs/deferrals.jsonl`, and a key on no ledger is named as missing.
- A line that mixes both styles reads every entry. Before, the key without backticks was dropped without a word, so a key that was never written could pass.
- An entry that is prose (no backticks, and it holds a space), or that holds a stray backtick and no complete key, makes the whole line "unfilled".
- `None`, `PENDING`, an empty value and the plan template's own bracketed text read as before.
- Exit codes and the messages of the cases that worked before are unchanged.

Of the issue's two options, this takes the first (accept a bare key). The second, the engine writing the line itself, belongs to "Engine fills in what agents copy, count, hand-write or tick" (https://github.com/cbartens/bkit/issues/1014).

**What changed**

- `.bkit/core/engine/commands/workflow/ledgers.ts`: `readPlanRows` and the new helper `planRowKeys`.
- `.bkit/core/engine/commands/workflow/ledgers.test.ts`: eight new tests in `bkit ledgers check`.

**How it was done**

Light lane: one helper wrote the failing tests and then the fix, a second helper reviewed the diff three times without the first one's conclusions and with its own lines against the built command. The first review found that a prose entry next to backticked keys was still dropped silently; the second found that an entry with a stray backtick was dropped. Both are fixed in this commit.

**Checked**

- `ledgers.test.ts`, 140 tests (unit), run by name. The new tests failed before the fix, except two that pin behaviour that must stay.
- All 182 `**Ledger rows:**` lines under `docs/plans/` were read with the old and the new code, by the writer and again by the reviewer: 181 read the same. The one that differs is the bare-key line that a real run was refused on (friction row `ledgers-check/plan-summary-unbackticked`); it now reads its 13 keys.

**Left as is, on purpose**

- Words around a complete backticked key in the same entry are ignored, as before. So `` `real-a` plus never-written `` and `` never-written (supersedes `real-a`) `` still pass on `real-a` alone. Eight existing plans write notes that way, for example "(supersedes ...)", so refusing it would refuse them. It goes away only when the engine writes the line.
- A one-word placeholder such as `TBD` is refused as a missing key named `TBD`, not as "unfilled". Both refuse.
- Only the first `**Ledger rows:**` line of a plan is read, as before.
- The plan template still asks for backticked keys (`.bkit/core/docs/templates/bkit-plan.md:233`). That stays the documented form.

**Still open in this issue**

- Item 2 (a refused command prints `correctable` and `scope` in its plain output, and the paragraph in the six workflows gets shorter): waits until no build is running, because it changes what the engine prints to running builds.
- Item 4 (one exit code for "lock held"): waits for the owner's answer.

Removes: the rule that only a backticked entry counts as a key.

## Issue comment — posted 2026-11-19T21:26:50.000Z

**A new item found during a build is fixed on local `dev`: a planned test name that holds backticks is now read whole.** This issue stays open; items 2 and 4 remain.

- **What went wrong:** a plan's `TEST FIRST` line named a test whose name holds backticks, written with a backslash before each inner backtick. The engine cut the name at the first inner backtick. `bkit tests red` then recorded the test with a cut name and no block, so the planned-test lock compared the whole test file, and a code step that touched any other test in that file was refused with exit 11. It stopped the build of [Git rules and the shell guard disagree: Codex, push, reset, stash](https://github.com/cbartens/bkit/issues/1019).
- **What is true now:** one rule in `.bkit/core/engine/commands/workflow/plan-blocks.ts` (`CODE_SPAN`, with `rawSpans`, `spansOf`, `spanValue` and `codeSpan`) reads and writes every code span of a plan line. A backslash before a backtick keeps the span open, and the pair reads back as one backtick. Every engine reader of plan lines uses it (`plan-blocks.ts`, `tests.ts`, `challenge.ts`, `context.ts`, `ledgers.ts`), and so do the engine's writers (the takeover task, the `BLOCKED` hint, the two test-name lines of the tests brief).
- **Also fixed:** the tests brief reads Derived Test Matrix rows cell by cell, so a backtick in a description cell no longer hides the row.
- **Known limit, documented in `.bkit/core/.bkit/workflows.md` § Test-first:** a test name cannot end in a backslash. No check refuses such a name; no plan holds one.
- **Checked:** two outside review passes with their own fixtures compared the old and new reading over 549 plans. Only the five intended lines of the 1019 plan are read differently by a build. An edit inside a planned test with backticks in its name is still refused with exit 11, and two names that share the text before their first backtick are told apart.
- **Tests run:** `plan-blocks.test.ts` 37, `tasks.test.ts` 52, `challenge.test.ts` 43, `tests.test.ts` 216, `steps.test.ts` 175, `context.test.ts` 119, `ledgers.test.ts` 140 (unit); `planned-test-lock.integration.test.ts` 6 (integration).
- **Ledger:** one knowledge row, `a-plan-line-reads-an-escaped-backtick-inside-a-code-span-not-a-double-backtick-span`.
- **Removes:** the private copies of the code-span pattern in those five files, and the raw backtick writing of a test name in `tasks.ts`, `steps.ts` and `context.ts`.

Commit `b16586fb8` on local `dev`, not pushed yet.

## Issue comment — posted 2026-11-19T22:03:13.000Z

**Item 4 is fixed on local `dev`: the exit-code table no longer says exit 1 means a held lock.** This issue stays open; item 2 remains.

- **What went wrong:** `.bkit/core/engine/commands/lib.ts` and the contract table in `.bkit/core/.bkit/cli.md` gave "lock held" as a meaning of exit 1. No verb returns exit 1 for a held lock by design.
- **What is true now:** the words match the engine. No exit code and no handler changed.
  - The exit 0 / 1 / 2 row names a failed gate and used-up attempts only, and says where a held lock is reported: the workflow lock (another live run of the same feature) as exit 8 of `locks acquire` and `workflows start`, the tests lock (another process is running tests) as the exit 81 wait.
  - The exit 4 help of `tests run` and `tests changed` also covers the tests lock refusing the run or hitting its hold limit.
  - The summary of `ci push-gate` says the verb exits with the gate script's own code, and that 75, 73 and 124 can also come from the tests-lock wrapper.
- **Assumption, made by the orchestrator while the owner was away:** the issue asks for one exit code for "lock held". The two locks keep two codes instead, because they have two routes: a held workflow lock stops the run with no Failure Path, and a held tests lock hands the wait back to the agent. One code for both would send one of them down the wrong route. The owner can overturn this.
- **Checked:** an outside review confirmed that only words changed and that every new sentence matches the code. It left three low-priority notes, none fixed: `steps gate --fid --token` returns exit 1 when its workflow-lock check fails (a failed gate, which the row still says); `worktrees setup` exit 13 and `workflows start --lock-held` exit 6 also report a held workflow lock in their own help; `ci push-gate` also exits 2, 127 or 128 plus a signal number in cases its summary does not list.
- **Not fixed here:** decision row `467-bkit-noun-verb-commands-json-stdout-exit-codes` in `docs/decisions.jsonl` still repeats the old phrase. It goes to the decisions clean-up at the end of the wave.
- **Tests run (unit):** `conventions.test.ts` 16, `cli-doc.test.ts` 7, `lib.test.ts` 79, `tests-changed.test.ts` 33, `ci.test.ts` 103, `push-gate.test.ts` 30, `tests.test.ts` 216.
- **Removes:** "lock held" from the exit-1 meaning in `lib.ts` (comment and `SHARED_EXIT_CODES`) and from the `cli.md` contract row.

Commit `3168209a1` on local `dev`, not pushed yet.

## Issue comment — posted 2026-11-19T23:06:47.000Z

**A fourth mismatch that ended a run, and the owner's answer on it, 2026-11-20 (v6.3 run).**

- **What happened:** the build of "A build resume commits the failed run's record, not its refused edits" (https://github.com/cbartens/bkit/issues/1036) was refused twice with exit 11 by the planned-test lock, although the locked test's own lines had not changed.
- **Why:** the plan names the test by the name the runner reports, `build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases`. The file writes it as `it.each(["build"])("%s: commits a failed ship's leftovers, …")`. `testSpan` in `.bkit/core/engine/commands/workflow/tests.ts` finds no line that carries the full name, so the lock has no block for the test and compares the whole file. The code step had changed other tests in that file, which the lock allows.
- **The rule it ran into:** `.bkit/core/.bkit/workflows.md`, "Literal names", says no `it.each` builds a planned name. Nothing enforced it: the plan named an existing `it.each` test, no step refused it, and the tests brief did not list the test as existing.
- **The question:** may the test lock also find tests written with `it.each`?
- **The answer, in the owner's words:** "Yes, find them".
- **What that means:**
  - `testSpan` matches a planned name against a title template whose placeholders stand for any text, only when no line carries the name itself. It locks that test's own lines, table rows included.
  - "Literal names" is reworded: a new planned test still gets a literal name; an existing test with a template title is found; a name built any other way falls back to the whole-file lock.
- **Recorded as:** decision row `1016-planned-test-lock-finds-it-each-titles` in `docs/decisions.jsonl`, on local `dev`, not pushed yet.

The fix is being written with its tests first and gets an outside review before it lands. A second comment follows with the commit.

## Issue comment — posted 2026-11-20T01:29:36.000Z

The fix for the planned-test lock and `it.each` titles is on local `dev` as commit `8634c1cf4` (not pushed yet; it goes out with the next batched push of `dev`).

**What is now true**

- The lock finds a test that is titled by an `it.each` / `test.each` / `describe.each` template, by the name the runner reports. It locks that one test, table included, where it used to lock the whole file.
- It does so only where it can prove it found the right test: the title is the first argument of the curried call, the test's lines start at the line that opens the table, the table is written inline with no spread, and each placeholder's text is found in the table's lines as a whole word. In every other case the whole file is locked, as before.
- A change record written while no line carried the name takes the test's lines from its recorded after blob, so it no longer refuses every later code step.
- `.bkit/core/.bkit/workflows.md` (bullets "Each planned test case is locked, not its file" and "Literal names") says the same.

**How it was checked**

- An outside reviewer attacked it over three rounds with its own fixtures; the last round's verdict is PASS with low-severity leftovers only.
- Sweep over 758 plans, 19,296 file-and-name pairs: every name that resolved before resolves to the same lines; exactly one pair is newly found, the test that stopped the build of "A build resume commits the failed run's record, not its refused edits" (https://github.com/cbartens/bkit/issues/1036).
- My own runs, by file name: `tests.test.ts` 248 of 248 (unit), `planned-test-lock.integration.test.ts` 6 of 6 (integration), `tsc` exit 0.

**Leftovers (all low severity, not fixed in this commit)**

- The table check reads the lines from the table's opening line up to the title, so a placeholder's text can match a word that is not a table value: the call name, a comment, a commented-out row, another column. The test found then still holds its own table inside its lines, so a code step cannot loosen it unseen; the cost is that a planned name no line produces can lock an unrelated each-test where it should lock the whole file.
- A `describe.each` table outside the test's lines can feed the test body. A literally named test inside a `describe.each` has the same gap before this change.
- One new unit test passes without the fix, and the step that tries a template against a whole suite path has no test of its own.
- Older than this change: the whole-word search treats `%` and `$` as word edges, so the name `s works` matches a test titled `"%s works"`.

Item 2 of this issue is still open.

## Issue comment — posted 2026-11-24T07:46:22.000Z

2026-11-24 · Tracker organisation

Filed [#1016 — Three prompt and engine mismatches that end a run](https://github.com/cbartens/bkit/issues/1016) as a **Bug** under [#750 — Area: Design, Plan, Build, Debug and Ship](https://github.com/cbartens/bkit/issues/750) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

The original finding retains its audit provenance in both directions. [#1012](https://github.com/cbartens/bkit/issues/1012).

Former parent: [#1012](https://github.com/cbartens/bkit/issues/1012).

Status: Backlog · Priority: High · Size: S.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->
