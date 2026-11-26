Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202611/1016-three-prompt-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/lib.test.ts` "prints declared correction metadata in ordinary output without changing refusal controls" | red | failure: expected {} to deeply equal { error: { code: 8, …(5) } } |
| 1 | `.bkit/core/engine/ledgers/journal.integration.test.ts` "exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals" | red | failure: expected {} to deeply equal { error: { code: 8, …(5) } } |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/lib.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1016-three-prompt-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/lib.test.ts

```

## Runner output — `.bkit/core/engine/commands/lib.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1016-three-prompt-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/lib.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1016-three-prompt-engine

 ❯ .bkit/core/engine/commands/lib.test.ts (80 tests | 1 failed) 2341ms
   ✓ parseFlags (20)
     ✓ accepts --flag=value and --flag value, camelCases kebab names 1ms
     ✓ collects repeatable flags and sets booleans 0ms
     ✓ ["--fid=1","--nope=x"] is a usage error 0ms
     ✓ ["--verify-attempt=1"] is a usage error 0ms
     ✓ ["--fid=1","--fid=2"] is a usage error 0ms
     ✓ ["--fid"] is a usage error 0ms
     ✓ ["--fid","--dry-run"] is a usage error 0ms
     ✓ ["--fid=1","--dry-run=yes"] is a usage error 0ms
     ✓ ["467"] is a usage error 0ms
     ✓ ["--fid="] is a usage error 0ms
     ✓ ["--fid",""] is a usage error 0ms
     ✓ rejects an empty entry of a required repeatable flag 0ms
     ✓ keeps an empty value for an optional string flag 0ms
     ✓ fills a positional flag from one bare argument, and only once 0ms
     ✓ fills keys in argv order 0ms
     ✓ refuses a literal workflow placeholder in ["--fid={FID}"] (exit 2) 0ms
     ✓ refuses a literal workflow placeholder in ["--fid=1","--artifact=docs/plans/{YYYYMM}/x.md"] (exit 2) 0ms
     ✓ refuses a literal workflow placeholder in ["--fid","{LOCK_TOKEN}"] (exit 2) 0ms
     ✓ refuses a placeholder in a positional argument 0ms
     ✓ lets through braces that are not an upper-case placeholder 0ms
   ✓ runCommand (18)
     ✓ returns null for anything that is not a registered noun 0ms
     ✓ runs a verb: text on stdout, tagged log on stderr 0ms
     ✓ prints one JSON object with --json 0ms
     ✓ leaves a verb's textOmit keys out of text and keeps them in --json 0ms
     ✓ passes the verb's own exit code through 0ms
     ✓ maps a usage error to exit 2 with a tagged message 0ms
     ✓ maps a CommandError to its code 0ms
     ✓ passes the command's exit code through when the journal write throws 0ms
     ✓ logs one [bkit-telemetry] line when the journal throws, however many writes fail 0ms
     ✓ hands the journal the failure only for an undeclared exit 0ms
     ✓ refuses a second JSON object 0ms
     ✓ prints noun help: exit 0 for --help, exit 2 for no verb 0ms
     ✓ rejects an unknown verb 0ms
     ✓ prints verb help without running the verb 0ms
     ✓ leaves a classic verb alone unless the second word is one of the command's verbs 0ms
     ✓ still answers `--help` for a noun that is also a classic verb 0ms
     ✓ takes the global --json flag on any verb, sets ctx.json and prints JSON 0ms
     ✓ refuses --json with a value 0ms
   ✓ --json on every registered command (3)
     ✓ no verb declares its own --json flag 0ms
     ✓ every verb's flag parsing accepts --json 1ms
     ✓ every verb's text output reads back as its --json output, less its textOmit keys 9ms
   ✓ help (3)
     ✓ noun help lists every verb and the shared exit codes 0ms
     ✓ verb help lists flags with required / repeatable, output keys, and own exit codes 0ms
     ✓ verb help marks the keys text output leaves out 0ms
   ✓ ghUnavailable (2)
     ✓ hands off when gh is missing, not logged in, or answered HTTP 403 0ms
     ✓ keeps every other failure, and any success, with gh 0ms
   ✓ utcMonth (1)
     ✓ uses UTC, not local time, at a month boundary 0ms
   ✓ SKIP_CI_TOKEN (9)
     ✓ matches [skip ci] 0ms
     ✓ matches [ci skip] 0ms
     ✓ matches [no ci] 0ms
     ✓ matches [skip actions] 0ms
     ✓ matches [actions skip] 0ms
     ✓ matches [SKIP CI] 0ms
     ✓ does not match skip ci 0ms
     ✓ does not match [skip-ci] 0ms
     ✓ does not match [force full] 0ms
   ✓ repo facts on a real repository (5)
     ✓ repoRoot resolves the main checkout from inside a linked worktree 53ms
     ✓ repoRoot outside a repository is a usage error 4ms
     ✓ design / plan / build / debug: worktree copy when it exists, else the main checkout 48ms
     ✓ a host-made linked worktree holds the run 76ms
     ✓ ship: the tree it runs in — the worktree being shipped, or the adopted checkout 51ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1321ms
     ✓ runGit keeps output past Node's 1MB default 32ms
     ✓ runGit names ENOBUFS when output passes the limit 278ms
     ✓ runGit names a spawn error instead of failing silently 2ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 251ms
     ✓ runTool still reports a missing binary as not found 2ms
   ✓ resolveActiveRun (4)
     ✓ resolveActiveRun falls back to the cwd scan when --file names a non-status file 15ms
     ✓ still takes a status.jsonl --file as the run itself 9ms
     ✓ never files a --fid call under another feature's in-progress run 23ms
     ✓ finds a --fid run that started in an earlier month through the scan 22ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 68ms
     ✓ writes the engine-call row for an invocation-bound command 34ms
   ❯ bounded correction eligibility (2)
     × prints declared correction metadata in ordinary output without changing refusal controls 3ms
     ✓ exposes no-write correction eligibility only for declared pre-effect validation 0ms
   ✓ tests-lock status file (3)
     ✓ a lock wait is read from the status file and a reworded script sentence changes nothing 1ms
     ✓ a run stopped at the hold limit reads as could-not-run, never as a gate failure 0ms
     ✓ a status file for another lock or an empty one reads as a gate result 1ms
   ✓ writeInvocation folder mode (2)
     ✓ writeInvocation creates invocation-context owner-only 16ms
     ✓ writeInvocation narrows an existing invocation-context to 0700 15ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/lib.test.ts > bounded correction eligibility > prints declared correction metadata in ordinary output without changing refusal controls
AssertionError: expected {} to deeply equal { error: { code: 8, …(5) } }

- Expected
+ Received

- {
-   "error": {
-     "code": 8,
-     "correctable": true,
-     "effects": "none",
-     "message": "row 2 has no summary",
-     "scope": "ledgers-append:failures",
-     "substep": "append",
-   },
- }
+ {}

 ❯ .bkit/core/engine/commands/lib.test.ts:1104:39
    1102|       expect(ordinary.code).toBe(error.code);
    1103|       expect(ordinary.err).toBe(`[bkit-probe] ${error.message}\n`);
    1104|       expect(parseText(ordinary.out)).toEqual({ error });
       |                                       ^
    1105|       expect(structured.code).toBe(error.code);
    1106|       expect(structured.err).toBe(ordinary.err);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 79 passed (80)
   Start at  22:45:20
   Duration  2.57s (tests 93%, transform 3%, import 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Lw4H9C/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/ledgers/journal.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1016-three-prompt-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/ledgers/journal.integration.test.ts

```

## Runner output — `.bkit/core/engine/ledgers/journal.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1016-three-prompt-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/ledgers/journal.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1016-three-prompt-engine

 ❯ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests | 1 failed) 7303ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ writes friction to the run's own book root 67ms
     ✓ writes no friction row for a declared routing exit 44ms
     ✓ skips a call made outside the run's worktree 58ms
     ✓ writes nothing when no run is active in the cwd 65ms
     ✓ a call launched from a git hook writes no engine-call row 594ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 196ms
     ✓ branches anchor-read with a plan --file journals into the active run 46ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 115ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 96ms
     ✓ completes missing subagent attribution before a real append 105ms
   ✓ canonical ledger reads on real files (1)
     ✓ distinguishes unreadable missing malformed and clean ledger coverage without writing 63ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 128ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 1992ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 133ms
     ✓ resolves a pending ledger intent after its invocation is stale 138ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 96ms
     ✓ refuses to re-append a partly landed block after a foreign writer appended 77ms
     ✓ prepares afresh when nothing landed and a foreign row followed 85ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 83ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 1997ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 312ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 407ms
   ❯ bounded correction on real ledgers (2)
     × exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 86ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 324ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/ledgers/journal.integration.test.ts > bounded correction on real ledgers > exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals
AssertionError: expected {} to deeply equal { error: { code: 8, …(5) } }

- Expected
+ Received

- {
-   "error": {
-     "code": 8,
-     "correctable": true,
-     "effects": "none",
-     "message": "row 1: knowledge status must be one of ACTIVE|SUPERSEDED (got: BOGUS)",
-     "scope": "ledgers-append:knowledge:append:build:run1:build-plan-tests",
-     "substep": "append",
-   },
- }
+ {}

 ❯ .bkit/core/engine/ledgers/journal.integration.test.ts:1472:37
    1470|     expect(code).toBe(8);
    1471|     expect(structured.code).toBe(8);
    1472|     expect(parseText(out.join(""))).toEqual(structured.json);
       |                                     ^
    1473|     expect(structured.json!["error"]).toMatchObject({
    1474|       code: 8,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
   Start at  22:45:24
   Duration  7.48s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-lnJeQA/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
