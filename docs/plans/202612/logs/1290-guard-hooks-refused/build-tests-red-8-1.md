Enforced: true
Red: 9
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 8, attempt 1

Plan: `docs/plans/202612/1290-guard-hooks-refused-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 22 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "secretFileKind stays linear on large brace alternations with unclosed brackets or braces" | red | failure: unclosed bracket: expected 1360.597208000001 to be less than 200 |
| 22 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "ReadGuard returns promptly on a large brace-bracket non-secret filename" | red | failure: expected 1157.9249170000003 to be less than 200 |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "mayNameKeyFile classifies uppercase and mixed-case .ssh globs while keeping .ssh/*.pub non-secret" | red | failure: expected null to be 'key' // Object.is equality |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "read_file on uppercase .SSH glob is hard-denied" | red | failure: expected 'allow' to be 'deny' // Object.is equality |
| 24 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny" | red | failure: 50 KiB unclosed brackets: expected 306.6637090000004 to be less than 100 |
| 24 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "ReadGuard returns promptly on a brace-separated unclosed-bracket filename" | red | failure: expected 233.22862499999974 to be less than 100 |
| 25 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "mayNameKeyFile matches uppercase and mixed-case .ssh directories case-insensitively" | red | failure: ~/.SSH/*: expected null to be 'key' // Object.is equality |
| 25 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "guardrails hard-denies shell reads of uppercase .ssh wildcards" | red | failure: expected 'allow' to be 'deny' // Object.is equality |
| 26 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "GateGuard keeps in-repo checklists and outside-repo holds when os.homedir throws" | red | failure: ENOENT: no home directory |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts

Found 0 warnings and 0 errors.
Finished in 361ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (83 tests | 4 failed) 12991ms
   ✓ hold-once › an identical retry in the same session is allowed and marked retried 10ms
   ✓ hold-once › a different command or another session is refused again 6ms
   ✓ redactCommand › replaces tokens, KEY=value values and URL credentials 5ms
   ✓ hard tier › a --force-with-lease push is refused on every call 11ms
   ✓ hard tier › a --force-if-includes push is refused on every call 3ms
   ✓ hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused 4ms
   ✓ hard tier › sudo and doas are refused 3ms
   ✓ hard tier › publish, gh repo delete, text ceiling update and manage end are refused 3ms
   ✓ hard tier › root deletes and root chmod are refused 4ms
   ✓ refuse-once tier › recoverable git commands are refused once 10ms
   ✓ refuse-once tier › global installs, global git config, shared-stack commands and broad kills are refused once 7ms
   ✓ allow tier › git stash list and show are allowed anywhere 19ms
   ✓ allow tier › a bkit [skip ci] commit is not refused 7ms
   ✓ chained and wrapped forms keep their tier 6ms
   ✓ a command past the analysis limit is a hard deny with split advice 59ms
   ✓ a command past the parse deadline is refused once 3ms
   ✓ fetch tier › curl to an off-allowlist host is refused once 14ms
   ✓ secret tier › sending a .env file off the machine is a hard deny 5ms
   ✓ secret tier › a shell read of a .env file is refused once 22ms
   ✓ secret tier › a command substitution inside a ${VAR:-...} default is still a secret read 6ms
   ✓ secret tier › a private-key content read is a hard deny on every host 7ms
   ✓ secret tier › an inline script or a grep pattern is not a file read; real reads still are 7ms
   ✓ secret tier › fixture commands that send .env values off the machine are hard denies 5ms
   ✓ secret tier › a secret-named variable sent to a host off the allowlist is a hard deny on every call and host 46ms
   ✓ secret tier › a secret-named variable sent to an allowlisted host keeps today's tier 15ms
   ✓ secret tier › a secret-named variable sent only to this machine is not a hard deny 6ms
   ✓ secret tier › a non-secret variable or an unexpanded secret name is only the fetch tier 7ms
   ✓ lost-work tier › plain git restore and git clean are refused once, a forced clean is denied 5ms
   ✓ lost-work tier › one call checks each checkout once, however many places a cd leaves 5ms
   ✓ production tier › default-branch pushes, v* tags, gh pr merge and gh release delete are production 6ms
   ✓ production tier › a bare push with an unresolved branch and --all, --mirror or --tags are production 5ms
   ✓ production tier › a push to a feature branch that tracks main is refused once 140ms
   ✓ production tier › an empty DEFAULT_BRANCH render reads as main 12ms
   ✓ production tier › no verdict is ask unless production, chat and a prompting host 144ms
   ✓ edit tiers › a shell redirect into a ledger file is a hard deny 9ms
   ✓ edit tiers › a numbered-descriptor redirect into a ledger file is a hard deny 5ms
   ✓ chained forms › a ledger or live-file write after a refused-once or production command is a hard deny 30ms
   ✓ production › matching, wildcard and tag-glob refspecs and --follow-tags are production 19ms
   ✓ production tier › gh release create is production 12ms
   ✓ edit tiers › a shell write to a live hook or permission file is a hard deny 26ms
   ✓ chained forms › a shell write into a live hook or permission file is a hard deny 11ms
   ✓ edit tiers › a ledger or live-file write from a subfolder resolves against the checkout's top folder 10ms
   ✓ edit tiers › rm, unlink, truncate, mv, cp, tee and dd of a ledger or live file are hard denies 48ms
   ✓ edit tiers › an in-place edit under an unreadable folder keeps the push and refuse-once verdicts 7ms
   ✓ edit tiers › the live-file pattern lists of gateguard-engine.js and guardrails-tiers.js are identical 2ms
   ✓ production tier › the fixture lists of gh writes and reads keep their tiers 2ms
   ✓ scratch › isScratchPath is true for a path under the repo-root tmp/, from the root and from a subfolder 6ms
   ✓ scratch › isScratchPath is true for a path outside the repository 4ms
   ✓ scratch › isScratchPath is false for src/tmp/, a root file named tmp-notes.md, and any path with no repository above the working directory 4ms
   ✓ scratch › isScratchPath compares real paths, so a symlinked spelling of the repository is not outside it 4ms
   ✓ scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout 9ms
   ✓ scratch › a shell write naming a repo file and a tmp/ file lists only the repo file 5ms
   ✓ scratch › a computed target beside a tmp/ target keeps the edit verdict with the unresolved-target reason and no tmp/ target 8ms
   ✓ scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict 12ms
   ✓ scratch › isScratchPath from a linked worktree is false for a main-checkout file and for the main checkout's tmp/ 7ms
   ✓ scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict 7ms
   ✓ scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository 6ms
   ✓ scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder 5ms
   ✓ scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict 12ms
   ✓ scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file 8ms
   ✓ shell-lex reads $'...' as one quoted word and does not decode its escapes 4ms
   ✓ decisions apply --by=owner asks on Claude, Cursor and Antigravity in every mode, and a managed run refuses it on Codex and OpenCode without proof of a prompt 1733ms
   ✓ "$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner 1036ms
   ✓ an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own 579ms
   ✓ an owner answer chained with a production command in a direct chat is refused, not asked as production alone 24ms
   ✓ on Codex the npx bkit owner answer is the standard form and every other spelling is refused with the npx retry command 377ms
   ✓ a managed run on Codex leaves the owner answer to the host prompt when the reviewer is user 312ms
   ✓ a managed run on Codex names the unreadable session log instead of the reviewer setting 160ms
   ✓ a managed run on Codex refuses the owner answer when the checkout lacks bkit's prompt rule 233ms
   ✓ a managed run on OpenCode leaves the owner answer to the host prompt only when the bkit policy is present 479ms
   ✓ a managed run on OpenCode refuses the owner answer when a higher-ranked config allows auto-approval 758ms
   ✓ Antigravity asks for the owner answer in every mode and still denies production commands 224ms
   ✓ decisions apply --by=manager and --by=headless get no ask and no refusal on any host in any mode 140ms
   ✓ managed sensitive-file owner answers ask on Claude and keep the Codex managed-run refusal 161ms
   ✓ on Claude, Cursor, OpenCode and Antigravity the plain and npx bkit owner answers are still refused with the full-path retry command 476ms
   ✓ every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path 3264ms
   ✓ the guard's bkit path lookup matches resolveBkitBinary for a pinned bkit, a PATH bkit and a worktree 425ms
   ✓ secretFileKind evaluates repeated wildcards and brace alternations within the hook latency budget 3ms
   ✓ secretFileKind classifies uppercase and mixed-case .env names while keeping .env.example non-secret 9ms
   × secretFileKind stays linear on large brace alternations with unclosed brackets or braces 1371ms
   × mayNameKeyFile classifies uppercase and mixed-case .ssh globs while keeping .ssh/*.pub non-secret 11ms
   × advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny 311ms
   × mayNameKeyFile matches uppercase and mixed-case .ssh directories case-insensitively 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > secretFileKind stays linear on large brace alternations with unclosed brackets or braces
AssertionError: unclosed bracket: expected 1360.597208000001 to be less than 200
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:2293:46
    2291|     const start = performance.now();
    2292|     expect(secretFileKind(crafted), label).toBeNull();
    2293|     expect(performance.now() - start, label).toBeLessThan(200);
       |                                              ^
    2294|   }
    2295| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > mayNameKeyFile classifies uppercase and mixed-case .ssh globs while keeping .ssh/*.pub non-secret
AssertionError: expected null to be 'key' // Object.is equality

- Expected:
"key"

+ Received:
null

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:2306:38
    2304|     classifyRead: (filePath: string) => { tier: string; path: string }…
    2305|   };
    2306|   expect(secretFileKind("~/.SSH/*")).toBe("key");
       |                                      ^
    2307|   expect(secretFileKind("~/.Ssh/*")).toBe("key");
    2308|   expect(secretFileKind("~/.SSH/*.pub")).toBeNull();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny
AssertionError: 50 KiB unclosed brackets: expected 306.6637090000004 to be less than 100
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:2341:46
    2339|     const start = performance.now();
    2340|     expect(secretFileKind(crafted), label).toBeNull();
    2341|     expect(performance.now() - start, label).toBeLessThan(100);
       |                                              ^
    2342|   }
    2343|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > mayNameKeyFile matches uppercase and mixed-case .ssh directories case-insensitively
AssertionError: ~/.SSH/*: expected null to be 'key' // Object.is equality

- Expected:
"key"

+ Received:
null

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:2365:46
    2363|     "C:\\Users\\alice\\.Ssh\\*",
    2364|   ]) {
    2365|     expect(secretFileKind(keyGlob), keyGlob).toBe("key");
       |                                              ^
    2366|   }
    2367|   expect(secretFileKind("~/.SSH/*.pub")).toBeNull();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 79 passed (83)
   Start at  21:49:11
   Duration  13.64s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ZYXaS2/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 198ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused

 ❯ .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts (147 tests | 2 failed) 23873ms
   ✓ readguard behaviour parity — repeat reads (35)
     ✓ claude (7)
       ✓ a first read is silent 67ms
       ✓ the same range again, file unchanged, gets the note naming file and lines 139ms
       ✓ a range inside earlier reads gets the note 215ms
       ✓ a range reaching past earlier reads is silent 124ms
       ✓ a changed file is silent and starts a fresh log 228ms
       ✓ another session is silent 133ms
       ✓ BKIT_READGUARD=off is a total no-op 124ms
     ✓ cursor (7)
       ✓ a first read is silent 66ms
       ✓ the same range again, file unchanged, gets the note naming file and lines 171ms
       ✓ a range inside earlier reads gets the note 207ms
       ✓ a range reaching past earlier reads is silent 124ms
       ✓ a changed file is silent and starts a fresh log 209ms
       ✓ another session is silent 140ms
       ✓ BKIT_READGUARD=off is a total no-op 131ms
     ✓ opencode (7)
       ✓ a first read is silent 66ms
       ✓ the same range again, file unchanged, gets the note naming file and lines 7ms
       ✓ a range inside earlier reads gets the note 16ms
       ✓ a range reaching past earlier reads is silent 7ms
       ✓ a changed file is silent and starts a fresh log 15ms
       ✓ another session is silent 11ms
       ✓ BKIT_READGUARD=off is a total no-op 4ms
     ✓ codex (7)
       ✓ a first read is silent 82ms
       ✓ the same range again, file unchanged, gets the note naming file and lines 168ms
       ✓ a range inside earlier reads gets the note 220ms
       ✓ a range reaching past earlier reads is silent 200ms
       ✓ a changed file is silent and starts a fresh log 238ms
       ✓ another session is silent 217ms
       ✓ BKIT_READGUARD=off is a total no-op 133ms
     ✓ antigravity (7)
       ✓ a first read is silent 78ms
       ✓ the same range again, file unchanged, gets the note naming file and lines 158ms
       ✓ a range inside earlier reads gets the note 237ms
       ✓ a range reaching past earlier reads is silent 148ms
       ✓ a changed file is silent and starts a fresh log 223ms
       ✓ another session is silent 191ms
       ✓ BKIT_READGUARD=off is a total no-op 150ms
   ✓ readguard behaviour parity — shell reads (57)
     ✓ claude: cat then sed is a repeat read 131ms
     ✓ claude: sed then head is a repeat read 138ms
     ✓ claude: head -N twice is a repeat read 135ms
     ✓ claude: tail twice is a repeat read 139ms
     ✓ claude: sed to end then cat is a repeat read 127ms
     ✓ claude: a relative path resolves against the working directory 141ms
     ✓ claude: a command with a pipe is not tracked 123ms
     ✓ claude: a command with a list is not tracked 124ms
     ✓ claude: a command with a glob is not tracked 122ms
     ✓ claude: a command with a substitution is not tracked 131ms
     ✓ claude: a command with another program is not tracked 123ms
     ✓ cursor: cat then sed is a repeat read 132ms
     ✓ cursor: sed then head is a repeat read 133ms
     ✓ cursor: head -N twice is a repeat read 147ms
     ✓ cursor: tail twice is a repeat read 136ms
     ✓ cursor: sed to end then cat is a repeat read 133ms
     ✓ cursor: a relative path resolves against the working directory 137ms
     ✓ cursor: a command with a pipe is not tracked 151ms
     ✓ cursor: a command with a list is not tracked 133ms
     ✓ cursor: a command with a glob is not tracked 119ms
     ✓ cursor: a command with a substitution is not tracked 129ms
     ✓ cursor: a command with another program is not tracked 146ms
     ✓ opencode: cat then sed is a repeat read 12ms
     ✓ opencode: sed then head is a repeat read 6ms
     ✓ opencode: head -N twice is a repeat read 5ms
     ✓ opencode: tail twice is a repeat read 5ms
     ✓ opencode: sed to end then cat is a repeat read 5ms
     ✓ opencode: a relative path resolves against the working directory 5ms
     ✓ opencode: a command with a pipe is not tracked 3ms
     ✓ opencode: a command with a list is not tracked 2ms
     ✓ opencode: a command with a glob is not tracked 2ms
     ✓ opencode: a command with a substitution is not tracked 3ms
     ✓ opencode: a command with another program is not tracked 3ms
     ✓ codex: cat then sed is a repeat read 133ms
     ✓ codex: sed then head is a repeat read 128ms
     ✓ codex: head -N twice is a repeat read 129ms
     ✓ codex: tail twice is a repeat read 139ms
     ✓ codex: sed to end then cat is a repeat read 134ms
     ✓ codex: a relative path resolves against the working directory 137ms
     ✓ codex: a command with a pipe is not tracked 117ms
     ✓ codex: a command with a list is not tracked 130ms
     ✓ codex: a command with a glob is not tracked 120ms
     ✓ codex: a command with a substitution is not tracked 125ms
     ✓ codex: a command with another program is not tracked 117ms
     ✓ antigravity: cat then sed is a repeat read 154ms
     ✓ antigravity: sed then head is a repeat read 146ms
     ✓ antigravity: head -N twice is a repeat read 156ms
     ✓ antigravity: tail twice is a repeat read 166ms
     ✓ antigravity: sed to end then cat is a repeat read 178ms
     ✓ antigravity: a relative path resolves against the working directory 159ms
     ✓ antigravity: a command with a pipe is not tracked 144ms
     ✓ antigravity: a command with a list is not tracked 137ms
     ✓ antigravity: a command with a glob is not tracked 140ms
     ✓ antigravity: a command with a substitution is not tracked 147ms
     ✓ antigravity: a command with another program is not tracked 186ms
     ✓ tracks a plain shell read whose path escapes spaces with backslashes 1128ms
     ✓ ignores unbalanced quotes, closed-stdout redirects, and backgrounded or trailing-pipe shell reads 2229ms
   ✓ readguard behaviour parity — compaction (4)
     ✓ claude: a summary forgets the session's reads 186ms
     ✓ cursor: a summary forgets the session's reads 239ms
     ✓ codex: a summary forgets the session's reads 185ms
     ✓ opencode: a summary forgets the session's reads 7ms
   ✓ readguard behaviour parity — state folders (12)
     ✓ claude: read logs live in a per-user folder 59ms
     ✓ claude: another user's shared folder does not cost the repeat-read note 129ms
     ✓ cursor: read logs live in a per-user folder 71ms
     ✓ cursor: another user's shared folder does not cost the repeat-read note 136ms
     ✓ opencode: read logs live in a per-user folder 3ms
     ✓ opencode: another user's shared folder does not cost the repeat-read note 5ms
     ✓ codex: read logs live in a per-user folder 65ms
     ✓ codex: another user's shared folder does not cost the repeat-read note 128ms
     ✓ antigravity: read logs live in a per-user folder 70ms
     ✓ antigravity: another user's shared folder does not cost the repeat-read note 147ms
     ✓ opencode: an unwritable state folder keeps the read log in-process 4ms
     ✓ opencode: a summary forgets the in-process read log too 5ms
   ❯ readguard parity — secret files and Codex subagents (8)
     ✓ a secret-file read is never logged as read 1066ms
     ✓ a repeated .env.example read is still flagged on each host 581ms
     ✓ a Codex subagent's read log is separate from its parent's 274ms
     ✓ a multi-file shell read containing a secret file logs none of its operands 1585ms
     ✓ ReadGuard returns promptly on a wildcard-heavy non-secret filename 3ms
     × ReadGuard returns promptly on a large brace-bracket non-secret filename 1163ms
     × ReadGuard returns promptly on a brace-separated unclosed-bracket filename 234ms
     ✓ ReadGuard skips uppercase .env reads as secret files 511ms
   ✓ readguard parity — documented deviations (8)
     ✓ Claude separates a subagent sharing its parent's session id 218ms
     ✓ every host except Antigravity registers ReadGuard on its compaction signal 3ms
     ✓ Antigravity denies a repeat read once with the note (view_file and read_file); the identical retry passes 454ms
     ✓ OpenCode reads the whole file when neither offset nor limit is given 8ms
     ✓ CJS hooks fail open on malformed stdin 302ms
     ✓ read_file uses 800-line default cap so lines 801-1600 are not flagged as repeat 713ms
     ✓ read_file with ByteOffset > 0 is not flagged as a repeat read 391ms
     ✓ read_file clamps explicit EndLine to 800 lines so lines 801-1600 are not flagged as repeat 718ms
   ✓ readguard structural parity (23)
     ✓ claude: carries slash-comment markers with start before end 1ms
     ✓ claude: the managed block never emits or reads stdin 1ms
     ✓ claude: read logs live in the OS temp dir, never in the consumer repo 0ms
     ✓ claude: the generated block carries the shared engine verbatim 0ms
     ✓ cursor: carries slash-comment markers with start before end 0ms
     ✓ cursor: the managed block never emits or reads stdin 0ms
     ✓ cursor: read logs live in the OS temp dir, never in the consumer repo 0ms
     ✓ cursor: the generated block carries the shared engine verbatim 0ms
     ✓ opencode: carries slash-comment markers with start before end 0ms
     ✓ opencode: the managed block never emits or reads stdin 0ms
     ✓ opencode: read logs live in the OS temp dir, never in the consumer repo 0ms
     ✓ opencode: the generated block carries the shared engine verbatim 0ms
     ✓ codex: carries slash-comment markers with start before end 0ms
     ✓ codex: the managed block never emits or reads stdin 0ms
     ✓ codex: read logs live in the OS temp dir, never in the consumer repo 0ms
     ✓ codex: the generated block carries the shared engine verbatim 0ms
     ✓ antigravity: carries slash-comment markers with start before end 0ms
     ✓ antigravity: the managed block never emits or reads stdin 0ms
     ✓ antigravity: read logs live in the OS temp dir, never in the consumer repo 0ms
     ✓ antigravity: the generated block carries the shared engine verbatim 0ms
     ✓ the claude, cursor and codex blocks are byte-identical 1ms
     ✓ the antigravity block adds only the Antigravity contract to the shared parts 1ms
     ✓ readguard-engine uses lexShell and defines no separate shellWords tokenizer 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts > readguard parity — secret files and Codex subagents > ReadGuard returns promptly on a large brace-bracket non-secret filename
AssertionError: expected 1157.9249170000003 to be less than 200
 ❯ .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts:637:39
    635|     });
    636|     expect(out).toBe("");
    637|     expect(performance.now() - start).toBeLessThan(200);
       |                                       ^
    638|   });
    639|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts > readguard parity — secret files and Codex subagents > ReadGuard returns promptly on a brace-separated unclosed-bracket filename
AssertionError: expected 233.22862499999974 to be less than 100
 ❯ .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts:647:39
    645|     });
    646|     expect(out).toBe("");
    647|     expect(performance.now() - start).toBeLessThan(100);
       |                                       ^
    648|   });
    649|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 145 passed (147)
   Start at  21:49:27
   Duration  24.49s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-nRFGU2/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 260ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused

stdout | .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
[test] core: .bkit/allowlist.json

 ❯ .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts (34 tests | 2 failed) 22061ms
   ✓ antigravity hooks.json — guardrails registration (1)
     ✓ registers bkit-guardrails.cjs on view_file, read_file and run_command 3ms
   ✓ antigravity guardrails.cjs — secret-file reads (view_file + read_file) (8)
     ✓ view_file (4)
       ✓ denies private-key material every time 388ms
       ✓ refuses env / secrets files once, then lets the identical retry run 599ms
       ✓ the identical .env retry passes guardrails and ReadGuard 347ms
       ✓ allows ordinary files and the documented .env.example 158ms
     ✓ read_file (4)
       ✓ denies private-key material every time 392ms
       ✓ refuses env / secrets files once, then lets the identical retry run 637ms
       ✓ the identical .env retry passes guardrails and ReadGuard 337ms
       ✓ allows ordinary files and the documented .env.example 155ms
   ✓ antigravity guardrails.cjs — Antigravity contract (11)
     ✓ denies the deny tier every time 324ms
     ✓ denies the production tier every time, with the advice to use a host that can prompt 414ms
     ✓ the owner answer prints force_ask on every call 1158ms
     ✓ refuses a recoverable git command once; the identical retry passes 246ms
     ✓ refuses a shell read of a secret file once 127ms
     ✓ the identical multi-file cat .env.example .env retry passes guardrails and ReadGuard 382ms
     ✓ delivers an advisory tier by denying once; the identical retry passes 219ms
     ✓ preserves stronger shell decisions and compound advice 895ms
     ✓ Antigravity does not hold node dist/cli.js --version 222ms
     ✓ allows ordinary commands and other tools 184ms
     ✓ fails open on malformed stdin 75ms
   ✓ antigravity guardrails.cjs — network allowlist from the plugin dir (3)
     ✓ allows an allowlisted host when the hook runs in the plugin dir 219ms
     ✓ allows an allowlisted host from the payload's workspace when cwd is outside the repo 116ms
     ✓ still blocks an undeclared host once with the fetch advisory 112ms
   ❯ antigravity gateguard — multi-replace, shell targets and retry transport (11)
     ✓ routes Antigravity multi-replace and shell targets 628ms
     ✓ leaves Antigravity targets eligible when retry transport cannot deliver 329ms
     ✓ allows parallel adviseOnce retries without ping-ponging 5216ms
     ✓ uses top-level payload.cwd when args.Cwd is absent 778ms
     ✓ persists and consumes all digests when parallel hook processes run concurrently 1475ms
     ✓ recovers adviseOnce delivery after failing open on a corrupt or schema-invalid retry file 1729ms
     ✓ recovers adviseOnce advisories after a corrupt retry file fails open once 538ms
     ✓ fails open within timeout when a retry lock cannot be broken 3045ms
     ✓ preserves the gateguard retry digest when a driver normalizes the payload before bkitGateguard 396ms
     × read_file on uppercase .SSH glob is hard-denied 80ms
     × guardrails hard-denies shell reads of uppercase .ssh wildcards 106ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts > antigravity gateguard — multi-replace, shell targets and retry transport > read_file on uppercase .SSH glob is hard-denied
AssertionError: expected 'allow' to be 'deny' // Object.is equality

Expected: "deny"
Received: "allow"

 ❯ .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts:1137:28
    1135|     const conv = newConversation();
    1136|     const first = view("/Users/alice/.SSH/*", conv, "read_file");
    1137|     expect(first.decision).toBe("deny");
       |                            ^
    1138|     expect(first.reason).toContain("private-key material");
    1139|     const second = view("/Users/alice/.SSH/*", conv, "read_file");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts > antigravity gateguard — multi-replace, shell targets and retry transport > guardrails hard-denies shell reads of uppercase .ssh wildcards
AssertionError: expected 'allow' to be 'deny' // Object.is equality

Expected: "deny"
Received: "allow"

 ❯ .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts:1149:28
    1147|     const conv = newConversation();
    1148|     const first = run("cat ~/.SSH/*", conv);
    1149|     expect(first.decision).toBe("deny");
       |                            ^
    1150|     expect(first.reason).toContain("private-key");
    1151|     const second = run("cat ~/.SSH/*", conv);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
   Start at  21:49:54
   Duration  22.63s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-V1HJWo/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 187ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts (393 tests | 1 failed) 48619ms
   ✓ gateguard behaviour parity — advisory content (210)
     ✓ claude (42)
       ✓ first edit to an existing file gets the investigation checklist 74ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 78ms
       ✓ a gate-config path gets the weaken-the-gate advisory 78ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 74ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 72ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 72ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 80ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 79ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 72ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 75ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 74ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 79ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 77ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 74ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 75ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 81ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 85ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 77ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 73ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 76ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 70ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 78ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 72ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 73ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 73ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 78ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 69ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 72ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 78ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 75ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 88ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 81ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 74ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 74ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 94ms
       ✓ ordinary file README.md is not treated as a gate config 78ms
       ✓ ordinary file src/index.ts is not treated as a gate config 79ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 78ms
       ✓ mixed-purpose package.json is not treated as a gate config 76ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 74ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 73ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 78ms
     ✓ cursor (42)
       ✓ first edit to an existing file gets the investigation checklist 76ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 76ms
       ✓ a gate-config path gets the weaken-the-gate advisory 77ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 75ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 74ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 74ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 72ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 82ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 75ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 80ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 78ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 73ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 83ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 80ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 74ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 75ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 75ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 81ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 74ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 78ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 71ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 78ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 71ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 83ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 76ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 72ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 77ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 78ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 80ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 90ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 75ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 74ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 73ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 75ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 72ms
       ✓ ordinary file README.md is not treated as a gate config 72ms
       ✓ ordinary file src/index.ts is not treated as a gate config 78ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 79ms
       ✓ mixed-purpose package.json is not treated as a gate config 79ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 72ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 74ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 75ms
     ✓ opencode (42)
       ✓ first edit to an existing file gets the investigation checklist 73ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 5ms
       ✓ a gate-config path gets the weaken-the-gate advisory 4ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 4ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 4ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 4ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 3ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 4ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 4ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 3ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 4ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 3ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 4ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 4ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 4ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 3ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 3ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 3ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 4ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 4ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 4ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 4ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 3ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 3ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 4ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 3ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 4ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 4ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 3ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 3ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 4ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 4ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 4ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 4ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 6ms
       ✓ ordinary file README.md is not treated as a gate config 4ms
       ✓ ordinary file src/index.ts is not treated as a gate config 4ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 4ms
       ✓ mixed-purpose package.json is not treated as a gate config 4ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 4ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 5ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 4ms
     ✓ codex (42)
       ✓ first edit to an existing file gets the investigation checklist 76ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 74ms
       ✓ a gate-config path gets the weaken-the-gate advisory 75ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 77ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 74ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 75ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 71ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 76ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 74ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 76ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 73ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 73ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 69ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 70ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 68ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 69ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 72ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 70ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 66ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 66ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 67ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 68ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 66ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 75ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 66ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 70ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 69ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 81ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 69ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 68ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 68ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 67ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 70ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 66ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 67ms
       ✓ ordinary file README.md is not treated as a gate config 71ms
       ✓ ordinary file src/index.ts is not treated as a gate config 72ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 73ms
       ✓ mixed-purpose package.json is not treated as a gate config 68ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 73ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 71ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 76ms
     ✓ antigravity (42)
       ✓ first edit to an existing file gets the investigation checklist 77ms
       ✓ a create of a nonexistent path gets the reuse checklist instead 76ms
       ✓ a gate-config path gets the weaken-the-gate advisory 76ms
       ✓ a ruff.toml gate config gets the weaken-the-gate advisory 72ms
       ✓ a .ruff.toml gate config gets the weaken-the-gate advisory 77ms
       ✓ a .flake8 gate config gets the weaken-the-gate advisory 71ms
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 72ms
       ✓ a .mypy.ini gate config gets the weaken-the-gate advisory 76ms
       ✓ a pylintrc gate config gets the weaken-the-gate advisory 70ms
       ✓ a .pylintrc gate config gets the weaken-the-gate advisory 76ms
       ✓ a pytest.ini gate config gets the weaken-the-gate advisory 74ms
       ✓ a jest.config.json gate config gets the weaken-the-gate advisory 75ms
       ✓ a .golangci.yml gate config gets the weaken-the-gate advisory 73ms
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 73ms
       ✓ a clippy.toml gate config gets the weaken-the-gate advisory 73ms
       ✓ a rustfmt.toml gate config gets the weaken-the-gate advisory 76ms
       ✓ a .clippy.toml gate config gets the weaken-the-gate advisory 76ms
       ✓ a .rustfmt.toml gate config gets the weaken-the-gate advisory 74ms
       ✓ a tsconfig.build.json gate config gets the weaken-the-gate advisory 71ms
       ✓ a path/to/tsconfig.build.json gate config gets the weaken-the-gate advisory 69ms
       ✓ a vitest.config.ts gate config gets the weaken-the-gate advisory 74ms
       ✓ a vite.config.mts gate config gets the weaken-the-gate advisory 72ms
       ✓ a eslint.config.js gate config gets the weaken-the-gate advisory 71ms
       ✓ a .eslintrc gate config gets the weaken-the-gate advisory 67ms
       ✓ a .eslintrc.json gate config gets the weaken-the-gate advisory 76ms
       ✓ a .prettierrc gate config gets the weaken-the-gate advisory 77ms
       ✓ a .prettierrc.json gate config gets the weaken-the-gate advisory 97ms
       ✓ a prettier.config.js gate config gets the weaken-the-gate advisory 89ms
       ✓ a .prettierignore gate config gets the weaken-the-gate advisory 82ms
       ✓ a biome.json gate config gets the weaken-the-gate advisory 75ms
       ✓ a biome.jsonc gate config gets the weaken-the-gate advisory 79ms
       ✓ a .vale.ini gate config gets the weaken-the-gate advisory 80ms
       ✓ a slop-scan.config.json gate config gets the weaken-the-gate advisory 77ms
       ✓ a .lintstagedrc.json gate config gets the weaken-the-gate advisory 78ms
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 78ms
       ✓ ordinary file README.md is not treated as a gate config 72ms
       ✓ ordinary file src/index.ts is not treated as a gate config 79ms
       ✓ BKIT_ALLOW_CONFIG_EDIT=1 downgrades a gate config to the normal checklist 78ms
       ✓ mixed-purpose package.json is not treated as a gate config 81ms
       ✓ mixed-purpose pyproject.toml is not treated as a gate config 75ms
       ✓ mixed-purpose setup.cfg is not treated as a gate config 80ms
       ✓ mixed-purpose tox.ini is not treated as a gate config 73ms
   ✓ gateguard behaviour parity — template copies (45)
     ✓ claude: a consumer's .bkit/templates/.vale.ini is not a gate config 77ms
     ✓ claude: a consumer's root .vale.ini is a gate config 67ms
     ✓ claude: bkit's own .bkit/templates/.vale.ini is a gate config 71ms
     ✓ claude: bkit's own .bkit/templates/prettierignore.example sample is a gate config 70ms
     ✓ claude: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 68ms
     ✓ claude: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 86ms
     ✓ claude: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 87ms
     ✓ claude: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 77ms
     ✓ claude: a folder that merely ends in .bkit/templates is not a template copy 84ms
     ✓ cursor: a consumer's .bkit/templates/.vale.ini is not a gate config 85ms
     ✓ cursor: a consumer's root .vale.ini is a gate config 68ms
     ✓ cursor: bkit's own .bkit/templates/.vale.ini is a gate config 72ms
     ✓ cursor: bkit's own .bkit/templates/prettierignore.example sample is a gate config 73ms
     ✓ cursor: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 71ms
     ✓ cursor: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 82ms
     ✓ cursor: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 93ms
     ✓ cursor: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 84ms
     ✓ cursor: a folder that merely ends in .bkit/templates is not a template copy 89ms
     ✓ opencode: a consumer's .bkit/templates/.vale.ini is not a gate config 24ms
     ✓ opencode: a consumer's root .vale.ini is a gate config 9ms
     ✓ opencode: bkit's own .bkit/templates/.vale.ini is a gate config 6ms
     ✓ opencode: bkit's own .bkit/templates/prettierignore.example sample is a gate config 5ms
     ✓ opencode: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 5ms
     ✓ opencode: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 19ms
     ✓ opencode: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 16ms
     ✓ opencode: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 5ms
     ✓ opencode: a folder that merely ends in .bkit/templates is not a template copy 6ms
     ✓ codex: a consumer's .bkit/templates/.vale.ini is not a gate config 91ms
     ✓ codex: a consumer's root .vale.ini is a gate config 79ms
     ✓ codex: bkit's own .bkit/templates/.vale.ini is a gate config 76ms
     ✓ codex: bkit's own .bkit/templates/prettierignore.example sample is a gate config 90ms
     ✓ codex: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 76ms
     ✓ codex: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 95ms
     ✓ codex: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 98ms
     ✓ codex: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 80ms
     ✓ codex: a folder that merely ends in .bkit/templates is not a template copy 78ms
     ✓ antigravity: a consumer's .bkit/templates/.vale.ini is not a gate config 92ms
     ✓ antigravity: a consumer's root .vale.ini is a gate config 79ms
     ✓ antigravity: bkit's own .bkit/templates/.vale.ini is a gate config 79ms
     ✓ antigravity: bkit's own .bkit/templates/prettierignore.example sample is a gate config 81ms
     ✓ antigravity: bkit's own .bkit/templates/lintstagedrc.example.json sample is a gate config 76ms
     ✓ antigravity: a consumer's .bkit/templates/prettierignore.example sample is not a gate config 93ms
     ✓ antigravity: a consumer's .bkit/templates/lintstagedrc.example.json sample is not a gate config 92ms
     ✓ antigravity: a relative .bkit/templates/.vale.ini resolves against the cwd's package (this is bkit's repo) 82ms
     ✓ antigravity: a folder that merely ends in .bkit/templates is not a template copy 74ms
   ✓ gateguard behaviour parity — docs density advisory (25)
     ✓ claude: fires on docs/architecture.md (a docs markdown file) 69ms
     ✓ claude: fires on .bkit/shared/docs/architecture.md (nested docs tree) 78ms
     ✓ claude: does not fire on Documents/architecture.md (segment match, not substring) 68ms
     ✓ claude: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 73ms
     ✓ claude: does not fire on docs/knowledge.jsonl (gated on .md) 69ms
     ✓ cursor: fires on docs/architecture.md (a docs markdown file) 77ms
     ✓ cursor: fires on .bkit/shared/docs/architecture.md (nested docs tree) 81ms
     ✓ cursor: does not fire on Documents/architecture.md (segment match, not substring) 84ms
     ✓ cursor: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 79ms
     ✓ cursor: does not fire on docs/knowledge.jsonl (gated on .md) 73ms
     ✓ opencode: fires on docs/architecture.md (a docs markdown file) 13ms
     ✓ opencode: fires on .bkit/shared/docs/architecture.md (nested docs tree) 6ms
     ✓ opencode: does not fire on Documents/architecture.md (segment match, not substring) 7ms
     ✓ opencode: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 6ms
     ✓ opencode: does not fire on docs/knowledge.jsonl (gated on .md) 2ms
     ✓ codex: fires on docs/architecture.md (a docs markdown file) 78ms
     ✓ codex: fires on .bkit/shared/docs/architecture.md (nested docs tree) 80ms
     ✓ codex: does not fire on Documents/architecture.md (segment match, not substring) 74ms
     ✓ codex: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 85ms
     ✓ codex: does not fire on docs/knowledge.jsonl (gated on .md) 68ms
     ✓ antigravity: fires on docs/architecture.md (a docs markdown file) 78ms
     ✓ antigravity: fires on .bkit/shared/docs/architecture.md (nested docs tree) 94ms
     ✓ antigravity: does not fire on Documents/architecture.md (segment match, not substring) 87ms
     ✓ antigravity: does not fire on docs/plans/202608/x/design.md (plans follow the plan template) 84ms
     ✓ antigravity: does not fire on docs/knowledge.jsonl (gated on .md) 80ms
   ✓ gateguard behaviour parity — dedup (10)
     ✓ claude: second touch of the same file in the same session is silent 144ms
     ✓ claude: a different file in the same session warns again 157ms
     ✓ cursor: second touch of the same file in the same session is silent 147ms
     ✓ cursor: a different file in the same session warns again 164ms
     ✓ opencode: second touch of the same file in the same session is silent 9ms
     ✓ opencode: a different file in the same session warns again 13ms
     ✓ codex: second touch of the same file in the same session is silent 150ms
     ✓ codex: a different file in the same session warns again 161ms
     ✓ antigravity: second touch of the same file in the same session is silent 149ms
     ✓ antigravity: a different file in the same session warns again 158ms
   ✓ gateguard behaviour parity — modes (15)
     ✓ claude: BKIT_GATEGUARD=off is a total no-op 62ms
     ✓ claude: BKIT_GATEGUARD=deny blocks the first touch with the checklist 78ms
     ✓ claude: deny mode allows the retry (dedup lets the second call through) 141ms
     ✓ cursor: BKIT_GATEGUARD=off is a total no-op 71ms
     ✓ cursor: BKIT_GATEGUARD=deny blocks the first touch with the checklist 73ms
     ✓ cursor: deny mode allows the retry (dedup lets the second call through) 144ms
     ✓ opencode: BKIT_GATEGUARD=off is a total no-op 2ms
     ✓ opencode: BKIT_GATEGUARD=deny blocks the first touch with the checklist 6ms
     ✓ opencode: deny mode allows the retry (dedup lets the second call through) 8ms
     ✓ codex: BKIT_GATEGUARD=off is a total no-op 62ms
     ✓ codex: BKIT_GATEGUARD=deny blocks the first touch with the checklist 72ms
     ✓ codex: deny mode allows the retry (dedup lets the second call through) 141ms
     ✓ antigravity: BKIT_GATEGUARD=off is a total no-op 67ms
     ✓ antigravity: BKIT_GATEGUARD=deny blocks the first touch with the checklist 85ms
     ✓ antigravity: deny mode allows the retry (dedup lets the second call through) 165ms
   ✓ gateguard behaviour parity — no-op and fail-open (5)
     ✓ claude: an edit payload with no file path is ignored 78ms
     ✓ cursor: an edit payload with no file path is ignored 80ms
     ✓ opencode: an edit payload with no file path is ignored 2ms
     ✓ codex: an edit payload with no file path is ignored 76ms
     ✓ antigravity: an edit payload with no file path is ignored 76ms
   ✓ gateguard behaviour parity — corrupt state (4)
     ✓ claude: unparseable session state still advises, and deny does not loop 160ms
     ✓ cursor: unparseable session state still advises, and deny does not loop 170ms
     ✓ opencode: unparseable session state still advises, and deny does not loop 6ms
     ✓ codex: unparseable session state still advises, and deny does not loop 160ms
   ✓ gateguard behaviour parity — state folders (21)
     ✓ claude: dedup state lives in a per-user folder 83ms
     ✓ claude: another user's shared folder does not cost the session its dedup 140ms
     ✓ claude: an unwritable state folder still delivers the checklist 86ms
     ✓ claude: deny mode with an unwritable state folder never blocks the retry 165ms
     ✓ cursor: dedup state lives in a per-user folder 93ms
     ✓ cursor: another user's shared folder does not cost the session its dedup 157ms
     ✓ cursor: an unwritable state folder still delivers the checklist 77ms
     ✓ cursor: deny mode with an unwritable state folder never blocks the retry 151ms
     ✓ opencode: dedup state lives in a per-user folder 4ms
     ✓ opencode: another user's shared folder does not cost the session its dedup 5ms
     ✓ opencode: an unwritable state folder still delivers the checklist 2ms
     ✓ opencode: deny mode with an unwritable state folder never blocks the retry 5ms
     ✓ codex: dedup state lives in a per-user folder 73ms
     ✓ codex: another user's shared folder does not cost the session its dedup 144ms
     ✓ codex: an unwritable state folder still delivers the checklist 73ms
     ✓ codex: deny mode with an unwritable state folder never blocks the retry 152ms
     ✓ antigravity: dedup state lives in a per-user folder 87ms
     ✓ antigravity: another user's shared folder does not cost the session its dedup 162ms
     ✓ antigravity: an unwritable state folder still delivers the checklist 82ms
     ✓ antigravity: deny mode with an unwritable state folder never blocks the retry 156ms
     ✓ opencode: an unwritable state folder warns once per session, not on every edit 5ms
   ✓ antigravity deny-once delivery — retry folder (3)
     ✓ another user's shared retry folder does not cost the checklist 152ms
     ✓ an unwritable retry folder allows the call instead of denying it with no way through 144ms
     ✓ adviseOnce returns allow, never throws, when the retry folder cannot be written 3ms
   ✓ gateguard structural parity (21)
     ✓ claude: carries slash-comment markers with start before end 1ms
     ✓ claude: the managed block never emits or reads stdin 1ms
     ✓ claude: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ cursor: carries slash-comment markers with start before end 0ms
     ✓ cursor: the managed block never emits or reads stdin 0ms
     ✓ cursor: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ opencode: carries slash-comment markers with start before end 0ms
     ✓ opencode: the managed block never emits or reads stdin 0ms
     ✓ opencode: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ codex: carries slash-comment markers with start before end 0ms
     ✓ codex: the managed block never emits or reads stdin 0ms
     ✓ codex: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ antigravity: carries slash-comment markers with start before end 0ms
     ✓ antigravity: the managed block never emits or reads stdin 0ms
     ✓ antigravity: dedup state lives in the OS temp dir, never in the consumer repo 0ms
     ✓ claude and cursor blocks are byte-identical 1ms
     ✓ every host's generated block carries the shared engine verbatim 1ms
     ✓ the codex block carries the same advisory texts as the claude twin 0ms
     ✓ the codex block matches apply_patch and parses the V4A envelope 0ms
     ✓ codex advises on the *** Move to: target of a renaming patch 162ms
     ✓ the opencode block carries the same advisory texts as the CJS twins 1ms
   ✓ gateguard parity — documented deviations (4)
     ✓ only Claude distinguishes Edit from Write for the new-file nudge 81ms
     ✓ blocking is expressed differently per host but means the same thing 158ms
     ✓ Antigravity delivers the checklist by denying the first edit once; the retry passes 146ms
     ✓ malformed stdin is a CJS-hook concern only 131ms
   ✓ codex gateguard — complete-block batching (2)
     ✓ reserves notices inside conservative host budgets 144ms
     ✓ acknowledges only complete selected blocks on verified routes 212ms
   ✓ codex gateguard — complete patches and shell (1)
     ✓ routes Codex complete patches and initial shell commands 768ms
   ✓ opencode gateguard — edit coverage and boundary (1)
     ✓ preserves OpenCode edit coverage and after-execute boundary 87ms
   ✓ gateguard parity — rendered shell advice (3)
     ✓ keeps rendered classification advice and acknowledgement equivalent 2883ms
     ✓ keeps a fetch-plus-edit command advised within each host budget 537ms
     ✓ bounds rendered cold-start time and complete response size 2130ms
   ✓ edit tiers › a live hook or permission file edit is a hard deny on all five hosts 1201ms
   ✓ edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny 1131ms
   ✓ edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file 2190ms
   ✓ edit tiers › a ledger hand edit is a hard deny 1260ms
   ✓ edit tiers › a .github/workflows edit is refused once, then runs 1569ms
   ✓ edit tiers › a write in a system temp folder is refused once, then runs with no checklist 1332ms
   ✓ edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist 1395ms
   ✓ scratch › an edit or create under the repo-root tmp/ gets no checklist on all five hosts, while src/tmp/ still does 998ms
   ✓ scratch › a docs, agent-read or gate-config path under tmp/ gets no advisory on all five hosts 839ms
   ✓ scratch › BKIT_GATEGUARD=deny does not deny a tmp/ write on any host 269ms
   ✓ scratch › a Codex patch with a tmp/ target and a repo target advises only the repo target 70ms
   ✓ edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other 1025ms
   ✓ edit tiers › an absolute path to a ledger or live file is a hard deny from a subfolder 1043ms
   ✓ shell advice › a shell edit from a subfolder acknowledges the file the edit tools name 1061ms
   ✓ scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts 914ms
   ✓ shell advice › every gateguard bundle holds what shellTargetBlocks calls 15ms
   ✓ each host exempts only its own plan file 713ms
   ✓ Antigravity's swarm plan.json write is not held 475ms
   ✓ Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold 67ms
   ✓ Antigravity swarm plan.json is exempt when brain is a symlink 69ms
   ✓ Antigravity holds another conversation's swarm plan.json and Windows cross-drive plan.json paths 160ms
   ✓ a Codex subagent gets its own first-edit checklist 362ms
   × GateGuard keeps in-repo checklists and outside-repo holds when os.homedir throws 10ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts > GateGuard keeps in-repo checklists and outside-repo holds when os.homedir throws
Error: ENOENT: no home directory
 ❯ Object.homedir .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:2113:13
    2111|     ...os,
    2112|     homedir: () => {
    2113|       throw new Error("ENOENT: no home directory");
       |             ^
    2114|     },
    2115|   };
 ❯ isHostPlanFile evalmachine.<anonymous>:534:55
 ❯ prepareAdvice evalmachine.<anonymous>:292:18
 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:2150:26
 ❯ inEditTierRepo .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1535:18
 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:2146:9

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 392 passed (393)
   Start at  21:50:19
   Duration  49.17s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-AUXB5T/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
