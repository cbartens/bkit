Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/793-search-ledger-rows-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan lists the open rows that name the issue as ISSUE-N or by its tracker URL" | red | failure: expected [] to have a length of 1 but got +0 |
| 7 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan lists a row that names a symbol or heading of a changed file after a #" | red | failure: names-heading is listed once: expected [] to have a length of 1 but got +0 |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/context.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/context.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/context.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/context.test.ts


 RUN  v5.1.2 /home/user/bkit

pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ❯ .bkit/core/engine/commands/workflow/context.test.ts (151 tests | 2 failed) 4147ms
   ✓ bkit context clamp (#427 T1) (22)
     ✓ leaves a file exactly at its cap byte-identical, with no footer 9ms
     ✓ clamps a file one line over its cap and footers it, keeping the FIRST lines 5ms
     ✓ counts a final line with no trailing newline 4ms
     ✓ fires the byte cap independently of the line cap 5ms
     ✓ reports counts that match the clamped file, and the artifact as given 5ms
     ✓ keeps both ends of a long failing run under debug-evidence 23ms
     ✓ never drops a signal line buried in the middle 24ms
     ✓ keeps every signal line when they are scattered throughout 26ms
     ✓ matches the multibyte signal glyphs too 18ms
     ✓ shortens an over-long line in place instead of evicting readable ones 15ms
     ✓ keeps a line whose signal text sits past the per-line cap 14ms
     ✓ marks every removal in place, not just in the footer 23ms
     ✓ bounds a file where nearly every line matches, and says the ceiling fired 37ms
     ✓ leaves a debug-evidence file under the threshold byte-identical 5ms
     ✓ an unreadable file exits 4; an unknown profile exits 2; neither rewrites 8ms
     ✓ the byte cap keeps the longest prefix that fits, and footers human sizes 5ms
     ✓ a ledger over its cap with no final newline is cut whole-line, sized as on disk 5ms
     ✓ shortens an over-long line by bytes, not characters 11ms
     ✓ over the threshold but every line kept by signal context: untouched, not clamped 25ms
     ✓ a gap no larger than its own marker is kept instead of marked 25ms
     ✓ debug-evidence with no final newline ends the kept tail with one 13ms
     ✓ keeps carriage returns verbatim and counts them as bytes 13ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ names the ledger, base and per-context profiles 0ms
     ✓ keeps each context's own section header and drops every other context's 298ms
     ✓ keeps each context's own section banner and drops every other context's 701ms
     ✓ a ci artifact keeps a section header that carries none of the base signal words 23ms
     ✓ every evidence profile keeps a buried ===== TRUNCATED: … ===== line 104ms
   ✓ bkit context clamp — per-context saving (#697) (2)
     ✓ totals artifacts, lines, bytes and table / raw per context 1ms
     ✓ counts a record whose render is absent, and skips a record naming no context-fetch context 0ms
   ✓ untouched originals (keepRaw) (4)
     ✓ keepRaw copies the original byte-identical to {name}.raw.{ext} in the folder given 7ms
     ✓ clamp keeps the original in the outbox, never under logs/, and the record names it with its source 23ms
     ✓ a file left whole keeps no copy: raw is null 13ms
     ✓ outside a git repo the original has nowhere to go: clamped, raw null, and it says so 4ms
   ✓ bkit context clamp-log (#427 T1) (4)
     ✓ collects records across calls and survives a repeated read 9ms
     ✓ reports an empty array when a step clamped nothing, or the log is absent 1ms
     ✓ derives tmp/bkit-clamp-{fid}-{step}[-{attempt}].jsonl under the repo top 9ms
     ✓ needs a log 1ms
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
   ❯ bkit context ledger-scan (#427 T3) (21)
     ✓ keeps the top 40 by term overlap and footers the total 7ms
     ✓ ties break newest-line first 4ms
     ✓ emits no footer, and drops no line, below the cap 4ms
     ✓ writes None. when nothing matches and when the ledger is absent 8ms
     ✓ a sole term matches on its own; matching is case-insensitive 4ms
     ✓ counts distinct terms, ignoring repeats and stray spaces 12ms
     ✓ applies the same shape to the failures ledger and records the clamp 5ms
     ✓ blank lines in the ledger never match and still count toward newest-first 5ms
     ✓ --reset-log empties the log; without it records accumulate 8ms
     ✓ ledger-scan help states why whole matching ledger lines are written 1ms
     ✓ writes every matching key once as its current row, words in an older version included 4ms
     ✓ ledger-scan --status=ACTIVE leaves out a key whose current row is replaced 4ms
     ✓ ledger-scan --plan lists the open deferrals that name the plan's issue or a file its tasks change 14ms
     ✓ ledger-scan --plan leaves out closed rows and rows naming only a file a task reads 5ms
     ✓ ledger-scan --plan cuts its list with a notice and keeps the issue's rows first 11ms
     ✓ ledger-scan --plan keeps its whole list when the word matches exceed the 50 KB cut 7ms
     ✓ ledger-scan --plan writes a row that also matches by words once, whole 5ms
     ✓ ledger-scan --plan refuses a missing plan file or a missing --fid and writes nothing 1ms
     ✓ ledger-scan reports a malformed matching line and does not write it, and still writes a row with a bad timestamp 4ms
     × ledger-scan --plan lists the open rows that name the issue as ISSUE-N or by its tracker URL 27ms
     × ledger-scan --plan lists a row that names a symbol or heading of a changed file after a # 6ms
   ✓ context-fetch block parsing (4)
     ✓ parses name and context, last token winning, context defaulting to runtime 1ms
     ✓ lists only blocks after <!-- bkit:end -->, with ordinal, body and artifact stem 1ms
     ✓ joins every fenced range in one block 0ms
     ✓ no bkit:end line means no consumer blocks 0ms
   ✓ bkit context list-blocks (3)
     ✓ emits blocks, coverage and configured contexts, and narrates coverage 1ms
     ✓ says loudly when nothing is configured 0ms
     ✓ emits each provision block's bash body below bkit:end, in file order, and no fetch body 1ms
   ✓ bkit context provision (3)
     ✓ runs every recipe, lists each failed one with its last error line, and keeps going 38ms
     ✓ removes a stale failure file once every recipe succeeds 20ms
     ✓ with no recipes, runs nothing and removes a stale failure file 4ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ a clamped artifact ends at END UNTRUSTED, with the truncation footer inside the fence 55ms
     ✓ a clamped fetch keeps the whole payload in the outbox; the record carries the block body as its source 58ms
     ✓ an unclamped payload is wrapped whole; the block sees its context variables 21ms
     ✓ no stdout but a skip line writes the breadcrumb and says NOT CHECKED 13ms
     ✓ neither data nor a skip line writes nothing and says so 13ms
     ✓ block 4 is not run 6ms
     ✓ block 5 is not run 5ms
     ✓ block 9 is not run 5ms
     ✓ reads the attempt from status.jsonl, and refuses a run without one 20ms
     ✓ clamps a ci block with the ci profile and a runtime block without it 114ms
     ✓ finalise derives verdict, artifacts, configured contexts and clamp records 39ms
     ✓ finalise totals a rendered fetch per context (table vs raw) 29ms
     ✓ finalise totals a rendered fetch's origBytes as the bytes the block printed 28ms
     ✓ finalise with no artifacts is FAIL 10ms
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 100ms
     ✓ finalise --record needs --file 10ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 66ms
     ✓ --base narrows the range to the commits after a group's start sha 69ms
     ✓ diff from a group start covers only the group's commits 81ms
     ✓ a base that is not a commit exits 5 and writes nothing 26ms
     ✓ an empty range writes a one-line note and zero numbers 65ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 117ms
     ✓ --reset-log empties the step's clamp log before the record lands 152ms
     ✓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox 57ms
     ✓ whole: nothing omitted and no copy kept 66ms
     ✓ the budget honours topFiles and totalLines and says when the ceiling cut a file 50ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 68ms
     ✓ featureBase picks the origin/dev meeting point when local dev equals origin/dev 45ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 59ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 122ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 129ms
     ✓ featureBase uses the origin/dev meeting point when there is no local dev 56ms
     ✓ context diff without --base leaves out an unpushed local dev commit 85ms
   ✓ bkit context brief (41)
     ✓ parses Skills by Group from build-install-skills.md into code and tests briefs and emits skills 28ms
     ✓ drops missing files, traversal paths, non-skill paths and bkit-* skills from Skills by Group 6ms
     ✓ accepts mixed bare and quoted dotted group paths while rejecting traversal 11ms
     ✓ keeps skill paths from a titled group line and warns when Skills by Group has no parseable line 14ms
     ✓ warns when a group line maps entries that are not valid skill paths 34ms
     ✓ brief lists the linked skill files each skill path allows 11ms
     ✓ drops planning and orchestration skills from Skills by Group 10ms
     ✓ writes None. under Skills to read when a group maps to None or is unmapped, and omits the section without build-install-skills.md 20ms
     ✓ brief --next picks the first group with an open task 9ms
     ✓ brief carries the plan's Context section 4ms
     ✓ brief --next reads a build-plan-execute-*-log.md written before the step rename 4ms
     ✓ brief --next with every task done writes nothing and reports no group 4ms
     ✓ brief leaves out tasks with a DONE line 4ms
     ✓ brief carries DEPENDS ON summaries from earlier groups 4ms
     ✓ brief includes the note file under deviations 9ms
     ✓ brief prints path and sizes only 4ms
     ✓ brief carries the Reuse Inventory rows and Architecture entries for the group's files 5ms
     ✓ brief leaves out entries past the 8KB work cap and says how many and where 6ms
     ✓ briefText includes matching Documentation Updates rows for the group's open tasks 5ms
     ✓ briefText omits missing or unmatched Documentation Updates 9ms
     ✓ briefText excludes documentation belonging only to closed tasks or other groups 5ms
     ✓ briefText reads task ranges and keeps task-numbered rows off the file match 5ms
     ✓ briefText budgets Documentation Updates within BRIEF_WORK_WARN_BYTES without starving Reuse Inventory 6ms
     ✓ briefText matches trailing tasks in Oxford-comma Documentation Updates lists 4ms
     ✓ --tests-only writes build-brief-tests-{group}-{n}.md with the open task blocks and no Reuse Inventory or Architecture entries 13ms
     ✓ --tests-only adds the Derived Test Matrix rows whose Target file a TEST FIRST line of the group names 5ms
     ✓ --tests-only keeps a matrix row whose description holds one backtick 6ms
     ✓ --tests-only writes an existing test's name holding backticks so a PASSES line copied from it reads back 7ms
     ✓ --tests-only lists each planned test its file already holds, with the line it starts on, and leaves the section out when none exists 10ms
     ✓ the tests brief lists a taken-over test under its own section 37ms
     ✓ the tests brief writes a taken-over name holding backticks escaped, as the plan does 35ms
     ✓ a taken-over test that existed before the run keeps the add-only wording 35ms
     ✓ --tests-only --file leaves out a test a build-tests-red row of the group proved red, and a task with no test left 14ms
     ✓ --tests-only labels an open task with no planned tests as skipped rather than done, including as a dependency 6ms
     ✓ --tests-only --file labels an open task whose tests are already red as skipped rather than done 6ms
     ✓ --tests-only prints tests: 0 for a group with no planned test, and writes nothing 4ms
     ✓ brief carries the plan's Sensitive-file changes list from Breaking Changes 10ms
     ✓ brief carries bulleted Sensitive-file changes from Breaking Changes 20ms
     ✓ brief omits Sensitive-file changes when Breaking Changes confirmed is unticked 15ms
     ✓ briefText withholds unconfirmed non-None Sensitive-file changes when Breaking Changes confirmed is unticked 8ms
     ✓ brief refuses a group the plan does not have 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/context.test.ts > bkit context ledger-scan (#427 T3) > ledger-scan --plan lists the open rows that name the issue as ISSUE-N or by its tracker URL
AssertionError: expected [] to have a length of 1 but got +0

- Expected
+ Received

- 1
+ 0

 ❯ .bkit/core/engine/commands/workflow/context.test.ts:1095:51
    1093|       }),
    1094|     ]);
    1095|     expect(linesWith(github, "named-as-issue-n")).toHaveLength(1);
       |                                                   ^
    1096|     expect(linesWith(github, "named-by-github-url")).toHaveLength(1);
    1097|     for (const key of ["longer-issue-n", "longer-url-number", "other-r…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/context.test.ts > bkit context ledger-scan (#427 T3) > ledger-scan --plan lists a row that names a symbol or heading of a changed file after a #
AssertionError: names-heading is listed once: expected [] to have a length of 1 but got +0

- Expected
+ Received

- 1
+ 0

 ❯ at .bkit/core/engine/commands/workflow/context.test.ts:1128:46
    1126|     const at = (key: string) => {
    1127|       const found = linesWith(out, key);
    1128|       expect(found, `${key} is listed once`).toHaveLength(1);
       |                                              ^
    1129|       return out.indexOf(found[0]!);
    1130|     };
 ❯ .bkit/core/engine/commands/workflow/context.test.ts:1132:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 149 passed (151)
   Start at  05:03:12
   Duration  4.76s (tests 90%, transform 5%, import 5%)

JUNIT report written to /tmp/bkit-test-report-4EgAWg/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
