Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1015-completeness-audit-flags-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/commands/lib.test.ts` "selects the checkout-changed run when dev and origin/dev have diverged and both are in the branch" | red | failure: expected undefined to deeply equal { workflow: 'build', …(2) } |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/lib.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/lib.test.ts

```

## Runner output — `.bkit/core/engine/commands/lib.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/lib.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/lib.test.ts (95 tests | 1 failed) 3637ms
   ✓ parseFlags (20)
     ✓ accepts --flag=value and --flag value, camelCases kebab names 2ms
     ✓ collects repeatable flags and sets booleans 0ms
     ✓ ["--fid=1","--nope=x"] is a usage error 1ms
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
     ✓ runs a verb: text on stdout, tagged log on stderr 1ms
     ✓ prints one JSON object with --json 0ms
     ✓ leaves a verb's textOmit keys out of text and keeps them in --json 0ms
     ✓ passes the verb's own exit code through 0ms
     ✓ maps a usage error to exit 2 with a tagged message 0ms
     ✓ maps a CommandError to its code 0ms
     ✓ passes the command's exit code through when the journal write throws 0ms
     ✓ logs one [bkit-telemetry] line when the journal throws, however many writes fail 0ms
     ✓ hands the journal the failure only for an undeclared exit 1ms
     ✓ refuses a second JSON object 0ms
     ✓ prints noun help: exit 0 for --help, exit 2 for no verb 0ms
     ✓ rejects an unknown verb 0ms
     ✓ prints verb help without running the verb 0ms
     ✓ leaves a classic verb alone unless the second word is one of the command's verbs 0ms
     ✓ still answers `--help` for a noun that is also a classic verb 0ms
     ✓ takes the global --json flag on any verb, sets ctx.json and prints JSON 0ms
     ✓ refuses --json with a value 0ms
   ✓ --json on every registered command (3)
     ✓ no verb declares its own --json flag 1ms
     ✓ every verb's flag parsing accepts --json 7ms
     ✓ every verb's text output reads back as its --json output, less its textOmit keys 17ms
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
   ✓ repo facts on a real repository (6)
     ✓ repoRoot resolves the main checkout from inside a linked worktree 27ms
     ✓ repoRoot outside a repository is a usage error 3ms
     ✓ design / plan / build / debug: worktree copy when it exists, else the main checkout 57ms
     ✓ a host-made linked worktree holds the run 67ms
     ✓ ship: the tree it runs in — the worktree being shipped, or the adopted checkout 30ms
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 60ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1296ms
     ✓ runGit keeps output past Node's 1MB default 27ms
     ✓ runGit names ENOBUFS when output passes the limit 505ms
     ✓ runGit names a spawn error instead of failing silently 4ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 501ms
     ✓ runTool still reports a missing binary as not found 4ms
   ❯ resolveActiveRun (12)
     ✓ resolveActiveRun falls back to the cwd scan when --file names a non-status file 50ms
     ✓ still takes a status.jsonl --file as the run itself 7ms
     ✓ never files a --fid call under another feature's in-progress run 32ms
     ✓ finds a --fid run that started in an earlier month through the scan 32ms
     ✓ selects the feat/FID branch run when stale IN_PROGRESS logs exist for other features 34ms
     ✓ returns undefined on feat/FID when its own run is finished even if another feature log is IN_PROGRESS 44ms
     ✓ returns undefined on a malformed feat/ branch suffix without falling back to another feature IN_PROGRESS log 36ms
     ✓ selects the single actively locked IN_PROGRESS run in a linked worktree on a non-feat branch and returns undefined when two active locks match 65ms
     ✓ selects the single checkout-changed IN_PROGRESS run on an unlocked non-feat branch alongside stale committed IN_PROGRESS logs 117ms
     ✓ selects the checkout-changed run when local dev is behind origin/dev and an unfinished log landed in between 96ms
     × selects the checkout-changed run when dev and origin/dev have diverged and both are in the branch 141ms
     ✓ journals a --file-less command into the active feat/FID run when three stale IN_PROGRESS logs exist 39ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 78ms
     ✓ writes the engine-call row for an invocation-bound command 33ms
   ✓ bounded correction eligibility (2)
     ✓ prints declared correction metadata in ordinary output without changing refusal controls 2ms
     ✓ exposes no-write correction eligibility only for declared pre-effect validation 1ms
   ✓ tests-lock status file (5)
     ✓ a lock wait is read from the status file and a reworded script sentence changes nothing 1ms
     ✓ a run stopped at the hold limit reads as could-not-run, never as a gate failure 0ms
     ✓ a status file for another lock or an empty one reads as a gate result 1ms
     ✓ readLockStatus parses wait_ms, held_ms and slots and keeps outcome=acquired as gate 1ms
     ✓ tests-lock status file a load-high give-up is a lock wait only with exit 75 or a collapsed exit 0ms
   ✓ writeInvocation folder mode (2)
     ✓ writeInvocation creates invocation-context owner-only 15ms
     ✓ writeInvocation narrows an existing invocation-context to 0700 15ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 40ms
   ✓ isManagedRun (1)
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs 49ms
   ✓ managedRunFor (2)
     ✓ managedRunFor matches a marker line naming the FID or its issue number 47ms
     ✓ managedRunFor finds the marker from a linked worktree 37ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/lib.test.ts > resolveActiveRun > selects the checkout-changed run when dev and origin/dev have diverged and both are in the branch
AssertionError: expected undefined to deeply equal { workflow: 'build', …(2) }

- Expected:
{
  "bookRoot": "/tmp/bkit-active-run-77juA5",
  "file": "/tmp/bkit-active-run-77juA5/docs/plans/202610/logs/901-x/status.jsonl",
  "workflow": "build",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/lib.test.ts:1038:45
    1036|     sh(root, "add", "-A");
    1037|     sh(root, "commit", "-q", "-m", "own run");
    1038|     expect(resolveActiveRun({ cwd: root })).toEqual({
       |                                             ^
    1039|       workflow: "build",
    1040|       file: own,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 94 passed (95)
   Start at  02:20:09
   Duration  4.09s (tests 91%, import 4%, transform 4%)

JUNIT report written to /tmp/bkit-test-report-f49GwF/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
