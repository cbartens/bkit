
 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/793-search-ledger-rows

 ❯ .bkit/core/engine/commands/workflow/context.test.ts (156 tests | 1 failed | 152 skipped) 31ms
   ❯ bkit context clamp (#427 T1) (24)
     ↓ leaves a file exactly at its cap byte-identical, with no footer
     ↓ clamps a file one line over its cap and footers it, keeping the FIRST lines
     ↓ counts a final line with no trailing newline
     ✓ fires the byte cap independently of the line cap 7ms
     ↓ reports counts that match the clamped file, and the artifact as given
     ↓ keeps both ends of a long failing run under debug-evidence
     ↓ never drops a signal line buried in the middle
     ↓ keeps every signal line when they are scattered throughout
     ↓ matches the multibyte signal glyphs too
     ↓ shortens an over-long line in place instead of evicting readable ones
     ↓ keeps a line whose signal text sits past the per-line cap
     ↓ marks every removal in place, not just in the footer
     ↓ bounds a file where nearly every line matches, and says the ceiling fired
     ↓ leaves a debug-evidence file under the threshold byte-identical
     ↓ an unreadable file exits 4; an unknown profile exits 2; neither rewrites
     ✓ the byte cap keeps the longest prefix that fits, and footers human sizes 6ms
     × the byte cap keeps every leading row that fits when a large row follows 10ms
     ✓ a first row over the byte cap on its own is still kept 6ms
     ↓ a ledger over its cap with no final newline is cut whole-line, sized as on disk
     ↓ shortens an over-long line by bytes, not characters
     ↓ over the threshold but every line kept by signal context: untouched, not clamped
     ↓ a gap no larger than its own marker is kept instead of marked
     ↓ debug-evidence with no final newline ends the kept tail with one
     ↓ keeps carriage returns verbatim and counts them as bytes
   ↓ bkit context clamp — per-context profiles (#697) (5)
     ↓ names the ledger, base and per-context profiles
     ↓ keeps each context's own section header and drops every other context's
     ↓ keeps each context's own section banner and drops every other context's
     ↓ a ci artifact keeps a section header that carries none of the base signal words
     ↓ every evidence profile keeps a buried ===== TRUNCATED: … ===== line
   ↓ bkit context clamp — per-context saving (#697) (2)
     ↓ totals artifacts, lines, bytes and table / raw per context
     ↓ counts a record whose render is absent, and skips a record naming no context-fetch context
   ↓ untouched originals (keepRaw) (4)
     ↓ keepRaw copies the original byte-identical to {name}.raw.{ext} in the folder given
     ↓ clamp keeps the original in the outbox, never under logs/, and the record names it with its source
     ↓ a file left whole keeps no copy: raw is null
     ↓ outside a git repo the original has nowhere to go: clamped, raw null, and it says so
   ↓ bkit context clamp-log (#427 T1) (4)
     ↓ collects records across calls and survives a repeated read
     ↓ reports an empty array when a step clamped nothing, or the log is absent
     ↓ derives tmp/bkit-clamp-{fid}-{step}[-{attempt}].jsonl under the repo top
     ↓ needs a log
   ↓ humanBytes (9)
     ↓ 1023 -> 1023 B
     ↓ 1024 -> 1 KB
     ↓ 1535 -> 1 KB
     ↓ 1536 -> 2 KB
     ↓ 1048576 -> 1.0 MB
     ↓ 1310720 -> 1.2 MB
     ↓ 1835008 -> 1.8 MB
     ↓ 1415577 -> 1.3 MB
     ↓ 1415578 -> 1.4 MB
   ↓ bkit context ledger-scan (#427 T3) (24)
     ↓ keeps the top 40 by term overlap and footers the total
     ↓ ties break newest-line first
     ↓ emits no footer, and drops no line, below the cap
     ↓ writes None. when nothing matches and when the ledger is absent
     ↓ a sole term matches on its own; matching is case-insensitive
     ↓ counts distinct terms, ignoring repeats and stray spaces
     ↓ applies the same shape to the failures ledger and records the clamp
     ↓ blank lines in the ledger never match and still count toward newest-first
     ↓ --reset-log empties the log; without it records accumulate
     ↓ ledger-scan help states why whole matching ledger lines are written
     ↓ writes every matching key once as its current row, words in an older version included
     ↓ ledger-scan --status=ACTIVE leaves out a key whose current row is replaced
     ↓ ledger-scan --plan lists the open deferrals that name the plan's issue or a file its tasks change
     ↓ ledger-scan --plan leaves out closed rows and rows naming only a file a task reads
     ↓ ledger-scan --plan cuts its list with a notice and keeps the issue's rows first
     ↓ ledger-scan --plan keeps its whole list when the word matches exceed the 50 KB cut
     ↓ ledger-scan --plan writes a row that also matches by words once, whole
     ↓ ledger-scan --plan refuses a missing plan file or a missing --fid and writes nothing
     ↓ ledger-scan reports a malformed matching line and does not write it, and still writes a row with a bad timestamp
     ↓ ledger-scan --plan lists the open rows that name the issue as ISSUE-N or by its tracker URL
     ↓ ledger-scan --plan lists a row that names a symbol or heading of a changed file after a #
     ↓ ledger-scan --plan lists a row that names a changed file only in its source field
     ↓ ledger-scan --plan reads an issue link with text after the number
     ↓ ledger-scan --plan lists a word match that names the issue when the 50 KB cut drops it
   ↓ context-fetch block parsing (4)
     ↓ parses name and context, last token winning, context defaulting to runtime
     ↓ lists only blocks after <!-- bkit:end -->, with ordinal, body and artifact stem
     ↓ joins every fenced range in one block
     ↓ no bkit:end line means no consumer blocks
   ↓ bkit context list-blocks (3)
     ↓ emits blocks, coverage and configured contexts, and narrates coverage
     ↓ says loudly when nothing is configured
     ↓ emits each provision block's bash body below bkit:end, in file order, and no fetch body
   ↓ bkit context provision (3)
     ↓ runs every recipe, lists each failed one with its last error line, and keeps going
     ↓ removes a stale failure file once every recipe succeeds
     ↓ with no recipes, runs nothing and removes a stale failure file
   ↓ bkit context run-block / finalise (#427 T4) (16)
     ↓ a clamped artifact ends at END UNTRUSTED, with the truncation footer inside the fence
     ↓ a clamped fetch keeps the whole payload in the outbox; the record carries the block body as its source
     ↓ an unclamped payload is wrapped whole; the block sees its context variables
     ↓ no stdout but a skip line writes the breadcrumb and says NOT CHECKED
     ↓ neither data nor a skip line writes nothing and says so
     ↓ block 4 is not run
     ↓ block 5 is not run
     ↓ block 9 is not run
     ↓ reads the attempt from status.jsonl, and refuses a run without one
     ↓ clamps a ci block with the ci profile and a runtime block without it
     ↓ finalise derives verdict, artifacts, configured contexts and clamp records
     ↓ finalise totals a rendered fetch per context (table vs raw)
     ↓ finalise totals a rendered fetch's origBytes as the bytes the block printed
     ↓ finalise with no artifacts is FAIL
     ↓ finalise --record writes and commits the context-fetch row, and prints the step comment
     ↓ finalise --record needs --file
   ↓ bkit context diff (10)
     ↓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers
     ↓ --base narrows the range to the commits after a group's start sha
     ↓ diff from a group start covers only the group's commits
     ↓ a base that is not a commit exits 5 and writes nothing
     ↓ an empty range writes a one-line note and zero numbers
     ↓ over the guard: the first line says so, then --stat, then the largest files first, each cut
     ↓ --reset-log empties the step's clamp log before the record lands
     ↓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox
     ↓ whole: nothing omitted and no copy kept
     ↓ the budget honours topFiles and totalLines and says when the ceiling cut a file
   ↓ featureBase (#960) (7)
     ↓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev
     ↓ featureBase picks the origin/dev meeting point when local dev equals origin/dev
     ↓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged
     ↓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev
     ↓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts
     ↓ featureBase uses the origin/dev meeting point when there is no local dev
     ↓ context diff without --base leaves out an unpushed local dev commit
   ↓ bkit context brief (41)
     ↓ parses Skills by Group from build-install-skills.md into code and tests briefs and emits skills
     ↓ drops missing files, traversal paths, non-skill paths and bkit-* skills from Skills by Group
     ↓ accepts mixed bare and quoted dotted group paths while rejecting traversal
     ↓ keeps skill paths from a titled group line and warns when Skills by Group has no parseable line
     ↓ warns when a group line maps entries that are not valid skill paths
     ↓ brief lists the linked skill files each skill path allows
     ↓ drops planning and orchestration skills from Skills by Group
     ↓ writes None. under Skills to read when a group maps to None or is unmapped, and omits the section without build-install-skills.md
     ↓ brief --next picks the first group with an open task
     ↓ brief carries the plan's Context section
     ↓ brief --next reads a build-plan-execute-*-log.md written before the step rename
     ↓ brief --next with every task done writes nothing and reports no group
     ↓ brief leaves out tasks with a DONE line
     ↓ brief carries DEPENDS ON summaries from earlier groups
     ↓ brief includes the note file under deviations
     ↓ brief prints path and sizes only
     ↓ brief carries the Reuse Inventory rows and Architecture entries for the group's files
     ↓ brief leaves out entries past the 8KB work cap and says how many and where
     ↓ briefText includes matching Documentation Updates rows for the group's open tasks
     ↓ briefText omits missing or unmatched Documentation Updates
     ↓ briefText excludes documentation belonging only to closed tasks or other groups
     ↓ briefText reads task ranges and keeps task-numbered rows off the file match
     ↓ briefText budgets Documentation Updates within BRIEF_WORK_WARN_BYTES without starving Reuse Inventory
     ↓ briefText matches trailing tasks in Oxford-comma Documentation Updates lists
     ↓ --tests-only writes build-brief-tests-{group}-{n}.md with the open task blocks and no Reuse Inventory or Architecture entries
     ↓ --tests-only adds the Derived Test Matrix rows whose Target file a TEST FIRST line of the group names
     ↓ --tests-only keeps a matrix row whose description holds one backtick
     ↓ --tests-only writes an existing test's name holding backticks so a PASSES line copied from it reads back
     ↓ --tests-only lists each planned test its file already holds, with the line it starts on, and leaves the section out when none exists
     ↓ the tests brief lists a taken-over test under its own section
     ↓ the tests brief writes a taken-over name holding backticks escaped, as the plan does
     ↓ a taken-over test that existed before the run keeps the add-only wording
     ↓ --tests-only --file leaves out a test a build-tests-red row of the group proved red, and a task with no test left
     ↓ --tests-only labels an open task with no planned tests as skipped rather than done, including as a dependency
     ↓ --tests-only --file labels an open task whose tests are already red as skipped rather than done
     ↓ --tests-only prints tests: 0 for a group with no planned test, and writes nothing
     ↓ brief carries the plan's Sensitive-file changes list from Breaking Changes
     ↓ brief carries bulleted Sensitive-file changes from Breaking Changes
     ↓ brief omits Sensitive-file changes when Breaking Changes confirmed is unticked
     ↓ briefText withholds unconfirmed non-None Sensitive-file changes when Breaking Changes confirmed is unticked
     ↓ brief refuses a group the plan does not have

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/context.test.ts > bkit context clamp (#427 T1) > the byte cap keeps every leading row that fits when a large row follows
AssertionError: expected { …(11) } to match object { clamped: true, origLines: 41, …(2) }
(7 matching properties omitted from actual)

- Expected
+ Received

  {
    "clamped": true,
-   "keptBytes": 30000,
-   "keptLines": 30,
+   "keptBytes": 26000,
+   "keptLines": 26,
    "origLines": 41,
  }

 ❯ .bkit/core/engine/commands/workflow/context.test.ts:257:20
    255|     const f = write("large-row-after.md", small + lines(1, 40_000, "la…
    256|     const r = await clamp(f, "ledger");
    257|     expect(r.json).toMatchObject({
       |                    ^
    258|       clamped: true,
    259|       origLines: 41,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 3 passed | 152 skipped (156)
   Start at  02:47:56
   Duration  393ms (transform 48%, import 33%, tests 12%, setup 6%, worker 1%)

