Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1127-build-agents-read-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/context.test.ts` "accepts mixed bare and quoted dotted group paths while rejecting traversal" | red | failure: expected [] to deeply equal [ …(3) ] |
| 7 | `.bkit/core/engine/commands/workflow/skills.test.ts` "retains dotted skill rows and recognizes historical folders and linked Markdown reads" | red | failure: expected '\| folder.name \| installed \| don\'t pr…' to contain 'recommend permanent' |
| 8 | `.bkit/core/engine/commands/workflow/skills.test.ts` "returns structured recommendations without an artifact and skips a missing registry" | red | failure: expected 2 to be +0 // Object.is equality |
| 9 | `.bkit/core/engine/commands/workflow/skills.test.ts` "reports both prior build identifiers and current log filenames on resume" | red | failure: expected { …(2) } to match object { skipped: null, …(1) } (2 matching properties omitted from actual) |
| 10 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md" | taken-over | taken over from TASK 4 and passing after its rewrite: changed hands, not proven failing |
| 10 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "reports current recommendations and reasons only on successful evaluation" | red | failure: expected '1. Recommend:\n ```bash\n "{BKIT}…' to match /\*\*If\*\*[^\n]*(?:exit[ =`]*0\b\|suc…/i |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/context.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/context.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/context.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/context.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read

pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ❯ .bkit/core/engine/commands/workflow/context.test.ts (129 tests | 1 failed) 7767ms
   ✓ bkit context clamp (#427 T1) (22)
     ✓ leaves a file exactly at its cap byte-identical, with no footer 11ms
     ✓ clamps a file one line over its cap and footers it, keeping the FIRST lines 8ms
     ✓ counts a final line with no trailing newline 7ms
     ✓ fires the byte cap independently of the line cap 8ms
     ✓ reports counts that match the clamped file, and the artifact as given 8ms
     ✓ keeps both ends of a long failing run under debug-evidence 17ms
     ✓ never drops a signal line buried in the middle 20ms
     ✓ keeps every signal line when they are scattered throughout 22ms
     ✓ matches the multibyte signal glyphs too 15ms
     ✓ shortens an over-long line in place instead of evicting readable ones 14ms
     ✓ keeps a line whose signal text sits past the per-line cap 15ms
     ✓ marks every removal in place, not just in the footer 22ms
     ✓ bounds a file where nearly every line matches, and says the ceiling fired 31ms
     ✓ leaves a debug-evidence file under the threshold byte-identical 9ms
     ✓ an unreadable file exits 4; an unknown profile exits 2; neither rewrites 15ms
     ✓ the byte cap keeps the longest prefix that fits, and footers human sizes 10ms
     ✓ a ledger over its cap with no final newline is cut whole-line, sized as on disk 9ms
     ✓ shortens an over-long line by bytes, not characters 13ms
     ✓ over the threshold but every line kept by signal context: untouched, not clamped 27ms
     ✓ a gap no larger than its own marker is kept instead of marked 20ms
     ✓ debug-evidence with no final newline ends the kept tail with one 14ms
     ✓ keeps carriage returns verbatim and counts them as bytes 13ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ names the ledger, base and per-context profiles 0ms
     ✓ keeps each context's own section header and drops every other context's 305ms
     ✓ keeps each context's own section banner and drops every other context's 599ms
     ✓ a ci artifact keeps a section header that carries none of the base signal words 20ms
     ✓ every evidence profile keeps a buried ===== TRUNCATED: … ===== line 86ms
   ✓ bkit context clamp — per-context saving (#697) (2)
     ✓ totals artifacts, lines, bytes and table / raw per context 0ms
     ✓ counts a record whose render is absent, and skips a record naming no context-fetch context 0ms
   ✓ untouched originals (keepRaw) (4)
     ✓ keepRaw copies the original byte-identical to {name}.raw.{ext} in the folder given 14ms
     ✓ clamp keeps the original in the outbox, never under logs/, and the record names it with its source 46ms
     ✓ a file left whole keeps no copy: raw is null 27ms
     ✓ outside a git repo the original has nowhere to go: clamped, raw null, and it says so 8ms
   ✓ bkit context clamp-log (#427 T1) (4)
     ✓ collects records across calls and survives a repeated read 16ms
     ✓ reports an empty array when a step clamped nothing, or the log is absent 0ms
     ✓ derives tmp/bkit-clamp-{fid}-{step}[-{attempt}].jsonl under the repo top 26ms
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
   ✓ bkit context ledger-scan (#427 T3) (11)
     ✓ keeps the top 40 by term overlap and footers the total 10ms
     ✓ ties break newest-line first 8ms
     ✓ emits no footer, and drops no line, below the cap 8ms
     ✓ keeps a literal tab inside a matching JSONL line intact 8ms
     ✓ writes None. when nothing matches and when the ledger is absent 16ms
     ✓ a sole term matches on its own; matching is case-insensitive 8ms
     ✓ counts distinct terms, ignoring repeats and stray spaces 23ms
     ✓ applies the same shape to the failures ledger and records the clamp 8ms
     ✓ blank lines in the ledger never match and still count toward newest-first 8ms
     ✓ --reset-log empties the log; without it records accumulate 15ms
     ✓ ledger-scan help states why whole matching ledger lines are written 1ms
   ✓ context-fetch block parsing (4)
     ✓ parses name and context, last token winning, context defaulting to runtime 0ms
     ✓ lists only blocks after <!-- bkit:end -->, with ordinal, body and artifact stem 0ms
     ✓ joins every fenced range in one block 0ms
     ✓ no bkit:end line means no consumer blocks 0ms
   ✓ bkit context list-blocks (3)
     ✓ emits blocks, coverage and configured contexts, and narrates coverage 1ms
     ✓ says loudly when nothing is configured 0ms
     ✓ emits each provision block's bash body below bkit:end, in file order, and no fetch body 1ms
   ✓ bkit context provision (3)
     ✓ runs every recipe, lists each failed one with its last error line, and keeps going 66ms
     ✓ removes a stale failure file once every recipe succeeds 33ms
     ✓ with no recipes, runs nothing and removes a stale failure file 8ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ a clamped artifact ends at END UNTRUSTED, with the truncation footer inside the fence 89ms
     ✓ a clamped fetch keeps the whole payload in the outbox; the record carries the block body as its source 82ms
     ✓ an unclamped payload is wrapped whole; the block sees its context variables 45ms
     ✓ no stdout but a skip line writes the breadcrumb and says NOT CHECKED 31ms
     ✓ neither data nor a skip line writes nothing and says so 31ms
     ✓ block 4 is not run 13ms
     ✓ block 5 is not run 14ms
     ✓ block 9 is not run 15ms
     ✓ reads the attempt from status.jsonl, and refuses a run without one 54ms
     ✓ clamps a ci block with the ci profile and a runtime block without it 162ms
     ✓ finalise derives verdict, artifacts, configured contexts and clamp records 82ms
     ✓ finalise totals a rendered fetch per context (table vs raw) 56ms
     ✓ finalise totals a rendered fetch's origBytes as the bytes the block printed 57ms
     ✓ finalise with no artifacts is FAIL 20ms
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 243ms
     ✓ finalise --record needs --file 22ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 177ms
     ✓ --base narrows the range to the commits after a group's start sha 172ms
     ✓ diff from a group start covers only the group's commits 215ms
     ✓ a base that is not a commit exits 5 and writes nothing 68ms
     ✓ an empty range writes a one-line note and zero numbers 187ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 279ms
     ✓ --reset-log empties the step's clamp log before the record lands 396ms
     ✓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox 168ms
     ✓ whole: nothing omitted and no copy kept 189ms
     ✓ the budget honours topFiles and totalLines and says when the ceiling cut a file 148ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 184ms
     ✓ featureBase picks the origin/dev meeting point when local dev equals origin/dev 140ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 178ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 358ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 405ms
     ✓ featureBase uses the origin/dev meeting point when there is no local dev 204ms
     ✓ context diff without --base leaves out an unpushed local dev commit 353ms
   ❯ bkit context brief (29)
     ✓ parses Skills by Group from build-install-skills.md into code and tests briefs and emits skills 60ms
     ✓ drops missing files, traversal paths, non-skill paths and bkit-* skills from Skills by Group 14ms
     × accepts mixed bare and quoted dotted group paths while rejecting traversal 26ms
     ✓ writes None. under Skills to read when a group maps to None or is unmapped, and omits the section without build-install-skills.md 45ms
     ✓ brief --next picks the first group with an open task 19ms
     ✓ brief carries the plan's Context section 11ms
     ✓ brief --next reads a build-plan-execute-*-log.md written before the step rename 11ms
     ✓ brief --next with every task done writes nothing and reports no group 11ms
     ✓ brief leaves out tasks with a DONE line 10ms
     ✓ brief carries DEPENDS ON summaries from earlier groups 10ms
     ✓ brief includes the note file under deviations 20ms
     ✓ brief prints path and sizes only 11ms
     ✓ brief carries the Reuse Inventory rows and Architecture entries for the group's files 10ms
     ✓ brief leaves out entries past the 8KB work cap and says how many and where 12ms
     ✓ --tests-only writes build-brief-tests-{group}-{n}.md with the open task blocks and no Reuse Inventory or Architecture entries 32ms
     ✓ --tests-only adds the Derived Test Matrix rows whose Target file a TEST FIRST line of the group names 13ms
     ✓ --tests-only keeps a matrix row whose description holds one backtick 14ms
     ✓ --tests-only writes an existing test's name holding backticks so a PASSES line copied from it reads back 13ms
     ✓ --tests-only lists each planned test its file already holds, with the line it starts on, and leaves the section out when none exists 20ms
     ✓ the tests brief lists a taken-over test under its own section 112ms
     ✓ the tests brief writes a taken-over name holding backticks escaped, as the plan does 112ms
     ✓ a taken-over test that existed before the run keeps the add-only wording 115ms
     ✓ --tests-only --file leaves out a test a build-tests-red row of the group proved red, and a task with no test left 32ms
     ✓ --tests-only labels an open task with no planned tests as skipped rather than done, including as a dependency 14ms
     ✓ --tests-only --file labels an open task whose tests are already red as skipped rather than done 12ms
     ✓ --tests-only prints tests: 0 for a group with no planned test, and writes nothing 12ms
     ✓ brief carries the plan's Sensitive-file changes list from Breaking Changes 24ms
     ✓ brief carries bulleted Sensitive-file changes from Breaking Changes 53ms
     ✓ brief refuses a group the plan does not have 10ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/context.test.ts > bkit context brief > accepts mixed bare and quoted dotted group paths while rejecting traversal
AssertionError: expected [] to deeply equal [ …(3) ]

- Expected
+ Received

- [
-   ".agents/skills/bare.name/SKILL.md",
-   ".agents/skills/quoted.name/SKILL.md",
-   ".agents/skills/plain-skill/SKILL.md",
- ]
+ []

 ❯ .bkit/core/engine/commands/workflow/context.test.ts:1911:34
    1909|       );
    1910|       expect(result.code).toBe(0);
    1911|       expect(result.json.skills).toEqual(expected);
       |                                  ^
    1912|       const section = read(result.json.artifact)
    1913|         .split("### Skills to read")[1]!

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 128 passed (129)
   Start at  18:23:53
   Duration  8.33s (tests 95%, transform 2%, import 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-sYp3ga/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/skills.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/skills.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/skills.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/skills.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read

 ❯ .bkit/core/engine/commands/workflow/skills.test.ts (21 tests | 3 failed) 704ms
   ✓ ignores indented skill paths in historical install references 4ms
   × retains dotted skill rows and recognizes historical folders and linked Markdown reads 25ms
   × returns structured recommendations without an artifact and skips a missing registry 4ms
   × reports both prior build identifiers and current log filenames on resume 21ms
   ✓ recommends permanent when an earlier feature build-install-skills.md installed the skill 65ms
   ✓ recommends permanent when a build-plan log in this feature read the skill and don't promote otherwise 14ms
   ✓ preserves existing pruned rows in ship-prune-skills.md when recommend and prune --artifact re-run on resume 63ms
   ✓ handles missing .agents/skills.md and failed removals across recommend and prune --artifact without editing .agents/skills.md 65ms
   ✓ rewrites the --artifact report with pruned and failed statuses while keeping prune JSON output unchanged 64ms
   ✓ bkit skills prune (10)
     ✓ uninstalls unlisted skills from the union of folders and lock keys, never bkit-* 58ms
     ✓ matches whole names only: a listed name inside a longer one does not keep it 36ms
     ✓ treats regex characters in a skill name literally 34ms
     ✓ skips the prune with a warning without .agents/skills.md, uninstalling nothing (exit 0) 13ms
     ✓ prunes by folders alone when skills-lock.json is unreadable, and says so 36ms
     ✓ reports a skill the CLI failed to uninstall, carries on with the rest, and exits 0 57ms
     ✓ stops calling a CLI that could not run (127) and lists what is left installed 33ms
     ✓ runs from the checkout top even when called from a subfolder 57ms
     ✓ does nothing when no skills are installed 13ms
     ✓ keeps bkit-* skills, from folders or the lock, even when .agents/skills.md does not list them 35ms
   ✓ helpers (2)
     ✓ listedIn treats - as part of a name 1ms
     ✓ installedSkills ignores files beside the folders 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/skills.test.ts > retains dotted skill rows and recognizes historical folders and linked Markdown reads
AssertionError: expected '| folder.name | installed | don\'t pr…' to contain 'recommend permanent'

Expected: "recommend permanent"
Received: "| folder.name | installed | don't promote | No prior installation or current build read |"

 ❯ .bkit/core/engine/commands/workflow/skills.test.ts:168:84
    166|   expect(result.code).toBe(0);
    167|   for (const name of ["folder.name", "slash.name", "linked.name"])
    168|     expect(result.text.split("\n").find((line) => line.startsWith(`| $…
       |                                                                                    ^
    169|       "recommend permanent",
    170|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/skills.test.ts > returns structured recommendations without an artifact and skips a missing registry
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/skills.test.ts:203:16
    201|     },
    202|   );
    203|   expect(code).toBe(0);
       |                ^
    204|   expect(JSON.parse(out.join(""))).toEqual({
    205|     recommendations: [

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/skills.test.ts > reports both prior build identifiers and current log filenames on resume
AssertionError: expected { …(2) } to match object { skipped: null, …(1) }
(2 matching properties omitted from actual)

- Expected
+ Received

  {
-   "recommendations": [
-     ObjectContaining {
-       "priorBuilds": [
-         "1111-first",
-         "1113-second",
-       ],
-       "readLogs": [
-         "build-plan-tasks-2-log.md",
-         "build-plan-tests-1-log.md",
-       ],
-       "reason": "installed in earlier build(s) 1111-first, 1113-second and read in this build (build-plan-tasks-2-log.md, build-plan-tests-1-log.md)",
-       "recommendation": "recommend permanent",
-       "skill": "both-evidence",
-     },
-     ObjectContaining {
-       "priorBuilds": [],
-       "readLogs": [],
-       "recommendation": "don't promote",
-       "skill": "unrelated",
-     },
+   "artifact": "docs/plans/202612/logs/1127-example/ship-prune-skills.md",
+   "skills": [
+     "both-evidence",
+     "unrelated",
    ],
-   "skipped": null,
  }

 ❯ .bkit/core/engine/commands/workflow/skills.test.ts:283:22
    281|   const reason =
    282|     "installed in earlier build(s) 1111-first, 1113-second and read in…
    283|   expect(first.json).toMatchObject({
       |                      ^
    284|     skipped: null,
    285|     recommendations: [

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 18 passed (21)
   Start at  18:24:04
   Duration  1.07s (tests 84%, transform 9%, setup 4%, import 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-rnzkzw/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ship-invariants.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`

````

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ship-invariants.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read

 ❯ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (81 tests | 1 failed) 66ms
   ✓ Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md 4ms
   × reports current recommendations and reasons only on successful evaluation 6ms
   ✓ deferred sweep — disabled-test evidence (4)
     ✓ adjudicates every scanner hit against the diff and current coverage 1ms
     ✓ requires scoped owner approval and current-contract evidence for retirement 0ms
     ✓ blocks scan errors, real disabling markers and unproven deletions 0ms
     ✓ records each disposition and requires complete adjudication before PASS 0ms
   ✓ ship reconciliation and retry contracts (7)
     ✓ reconciles and publishes feature code before bookkeeping on every ship path 3ms
     ✓ routes stale bases and refused merges through the bounded integration or validation loop 1ms
     ✓ routes late revalidation code and gate seventeen through reconciliation before merge 2ms
     ✓ ship reconciliation and retry contracts passes the actual merge target and defers branch deletion to guarded close 1ms
     ✓ routes MCP safety facts through engine decisions with transport accounting 2ms
     ✓ refreshes merge-aware feature coverage immediately before both reuse decisions 1ms
     ✓ ties deferred sweep and docs reuse to the recorded feature code state 1ms
   ✓ bkit-ship.md — staging hygiene (banned patterns) (2)
     ✓ has no `git add -A` anywhere (full content) 1ms
     ✓ has no literal `git add` anywhere — every stage goes through bkit ledgers 1ms
   ✓ bkit-ship.md — push-timing invariant (feature-branch pushes before merge) (7)
     ✓ pushes feature code during entry and base reconciliation, integration, bookkeeping and fixes 1ms
     ✓ regenerates only in the Merge Gate, after a red CI run, never up front in Base Check 1ms
     ✓ never force-pushes, with or without lease 1ms
     ✓ the Integrate push is a plain push of the locally merged branch 0ms
     ✓ the pre-merge bookkeeping push is a plain push — never forced 0ms
     ✓ the pre-merge bookkeeping commit stages through bkit ledgers --scope=pr, after the step-done row 1ms
     ✓ pushes the branch to open a missing PR only when ahead of dev, non-force, before bkit prs open 1ms
   ✓ bkit-ship.md — bookkeeping and status writes (4)
     ✓ Step 1 resolves the status log through bkit status path, inside the worktree 1ms
     ✓ Step 1 opens the run in the worktree straight after the lock, before any tracker write 0ms
     ✓ no fence reassigns STATUS — every status write takes the resolved {STATUS} 1ms
     ✓ every ship audit row is written through a command, into {STATUS} 1ms
   ✓ every workflow writes its own workflow-started row (#492) (5)
     ✓ bkit-design.md opens its run with bkit workflows start --workflow=design 1ms
     ✓ bkit-plan.md opens its run with bkit workflows start --workflow=plan 1ms
     ✓ bkit-build.md opens its run with bkit workflows start --workflow=build 1ms
     ✓ bkit-debug.md opens its run with bkit workflows start --workflow=debug 1ms
     ✓ bkit-ship.md opens its run with bkit workflows start --workflow=ship 0ms
   ✓ no workflow bash block appends to status.jsonl or .bkit/issues.jsonl with >> (#467) (6)
     ✓ bkit-design.md 1ms
     ✓ bkit-plan.md 0ms
     ✓ bkit-build.md 1ms
     ✓ bkit-debug.md 0ms
     ✓ bkit-ship.md 0ms
     ✓ RED-PROOF: the hand-append shapes are caught 0ms
   ✓ bkit-ship.md — Step 6 SHIPPED row comes from bkit roadmap feature --strict (#380) (2)
     ✓ appends the SHIPPED row mechanically into the worktree ledger, not through the update-docs prompt 1ms
     ✓ a row that did not land stops the step — no re-grep of the ledger 1ms
   ✓ bkit-ship.md — canonical 12 ship-* step-key set (1)
     ✓ bkit-ship.md — canonical 12 ship-* step-key set publishes the canonical 12 ship-* step-key set (no invented names) 1ms
   ✓ bkit-ship.md — the merge is pinned to the head the gate passed (3)
     ✓ never merges through raw gh pr merge 0ms
     ✓ the merge gate runs before bkit prs merge, which is pinned to the gate's head 1ms
     ✓ F4a: the merge gate is handed the run's status log, and snapshots before deciding 2ms
   ✓ bkit-ship.md — dev writes live in commands (1)
     ✓ no fence checks out, commits to or pushes dev by hand; sync-dev, close and flush do 1ms
   ✓ bkit-ship.md — build-challenge remediation regressions (4)
     ✓ F1: Integrate merges origin/dev through bkit branches sync --merge and commits nothing by hand 1ms
     ✓ F2: no single-quoted jq program carries a shell ${...} expansion 0ms
     ✓ F3: ship never requests a server-side update-branch, through bkit or raw gh 1ms
     ✓ F5: gate code 11 (poll) routes to Step 9 alongside codes 10 and 14 1ms
   ✓ bkit-ship.md — #363: the auto-route marker comes from labels re-read at the merge (2)
     ✓ no cross-Bash-tool-call handoff survives anywhere in the workflow 0ms
     ✓ Step 10 re-reads the labels through the tracker and passes them to the merge 0ms
   ✓ bkit-ship.md — Failure Path single-write contract (9)
     ✓ records the failure through bkit workflows fail, booked where the runtime books 0ms
     ✓ flushes through bkit workflows handover --flush, once 0ms
     ✓ runs no git push, commit or second write of its own 1ms
     ✓ the Failure Path re-runs workflows fail without --next-step only on the --next-step refusal 0ms
     ✓ does not route any step back into the Failure Path 0ms
     ✓ writes .deferred-blocked with touch under BOOK_ROOT 1ms
     ✓ gitignores routing sentinels in the rendered file and the template source 0ms
     ✓ wires bkit ledgers into exactly 1 bash region 1ms
     ✓ every bkit ledgers stage / commit stops the step on a non-zero exit 1ms
   ✓ bkit-ship.md — issue-less runs and the main guard (5)
     ✓ Step 10 label re-read skips when ISSUE_ID is empty 1ms
     ✓ naming warning comes from worktrees setup, which reads the issue only when there is one 0ms
     ✓ Step 10 MCP merge asserts base dev 0ms
     ✓ Step 12.3 labels skip when ISSUE_ID is empty 1ms
     ✓ a ship on dev or main prints the engine refusal and stops 0ms
   ✓ bkit-ship.md — red CI names /bkit-debug (10)
     ✓ Step 10 holds /bkit-debug {FID} as NEXT_STEP on every red-run route to the Failure Path or the Merge Question, and on no other 1ms
     ✓ Step 2 holds NEXT_STEP on a failed check in the CI wait of a PR ship opened 1ms
     ✓ Step 2 passes every CI wait exit above 1 through and ends the turn on exit 81 0ms
     ✓ Step 2's exit-80 arm stops on a cancelled, action-required or stale check without naming /bkit-debug 1ms
     ✓ Step 2's exit-80 arm continues only when every check passed and sends a timed-out, startup-failure or error check to /bkit-debug 0ms
     ✓ Step 2's exit-80 arm reads check-run conclusions, not the combined commit status 0ms
     ✓ the Merge Question's Stop arm names NEXT_STEP when held and Try again clears it 1ms
     ✓ Close Workflow routes a red squash capstone to the Failure Path holding NEXT_STEP 0ms
     ✓ the Failure Path passes --next-step only when NEXT_STEP is held and ends the final message with it 0ms
     ✓ the Failure Path re-runs workflows fail without --next-step on the --next-step refusal exit 0ms
   ✓ ship PR conflict check switch (1)
     ✓ ship switches the PR conflict check off for every push 0ms
   ✓ ship conflict sentinel coverage (4)
     ✓ bkit-ship-conflict-resolve passes --sentinel on branches sync --merge 0ms
     ✓ bkit-ship passes --sentinel on every branches sync --reconcile-feature call 1ms
     ✓ bkit-ship-conflict-resolve restores .rebase-failed on FAIL after verify-gate failure 0ms
     ✓ bkit-ship-conflict-resolve Step 11 writes the marker with one mkdir -p and touch line 0ms
   ✓ ship merge limit follows the Decision order when ask is false (2)
     ✓ a used-up merge limit with ask false stops with a handover 1ms
     ✓ recommended merge Stop records its deciding step without confirming assumed items 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ship-invariants.test.ts > reports current recommendations and reasons only on successful evaluation
AssertionError: expected '1. Recommend:\n   ```bash\n   "{BKIT}…' to match /\*\*If\*\*[^\n]*(?:exit[ =`]*0\b|suc…/i

- Expected:
/\*\*If\*\*[^\n]*(?:exit[ =`]*0\b|success|succeed)/i

+ Received:
"1. Recommend:
   ```bash
   \"{BKIT}\" skills recommend --fid=\"{FID}\" --month=\"{YYYYMM}\" --artifact=\"docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md\" || echo \"WARNING: skill recommendation failed\"
   ```
   Narrate recommendations and reasons.
2. Prune:
   ```bash
   \"{BKIT}\" "

 ❯ .bkit/core/engine/audits/workflows/ship-invariants.test.ts:65:23
     63|   expect(narration.length).toBeGreaterThan(0);
     64|   for (const paragraph of narration) {
     65|     expect(paragraph).toMatch(/\*\*If\*\*[^\n]*(?:exit[ =`]*0\b|succes…
       |                       ^
     66|     expect(paragraph).toMatch(/skipped[^\n]*\bnull\b/i);
     67|     expect(paragraph).toMatch(/recommendations?/i);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 80 passed (81)
   Start at  18:24:07
   Duration  337ms (tests 42%, transform 34%, setup 16%, import 5%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Rytpmd/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````
