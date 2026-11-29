Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202611/1118-fix-antigravity-readguard-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "persists and consumes all digests when parallel hook processes run concurrently" | red | failure: expected 7 to be 8 // Object.is equality |
| 5 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "read_file clamps explicit EndLine to 800 lines so lines 801-1600 are not flagged as repeat" | red | failure: expected { decision: 'deny', …(1) } to deeply equal { decision: 'allow' } |
| 6 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "recovers adviseOnce delivery after failing open on a corrupt or schema-invalid retry file" | red | failure: expected 'allow' to be 'deny' // Object.is equality |
| 7 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "recovers adviseOnce advisories after a corrupt retry file fails open once" | red | failure: expected 'allow' to be 'deny' // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 542ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard

stdout | .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
[test] core: .bkit/allowlist.json

 ❯ .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts (25 tests | 3 failed) 11104ms
   ✓ antigravity hooks.json — guardrails registration (1)
     ✓ registers bkit-guardrails.cjs on view_file, read_file and run_command 3ms
   ✓ antigravity guardrails.cjs — secret-file reads (view_file + read_file) (6)
     ✓ view_file (3)
       ✓ denies private-key material every time 355ms
       ✓ hands env / secrets files to Antigravity's own approval prompt 251ms
       ✓ allows ordinary files and the documented .env.example 161ms
     ✓ read_file (3)
       ✓ denies private-key material every time 348ms
       ✓ hands env / secrets files to Antigravity's own approval prompt 191ms
       ✓ allows ordinary files and the documented .env.example 134ms
   ✓ antigravity guardrails.cjs — Antigravity contract (8)
     ✓ denies the deny tier every time 219ms
     ✓ hands the ask tier to Antigravity's own approval prompt 70ms
     ✓ hands a shell read of a secret file to Antigravity's own approval prompt 73ms
     ✓ delivers an advisory tier by denying once; the identical retry passes 272ms
     ✓ preserves stronger shell decisions and compound advice 946ms
     ✓ Antigravity does not hold node dist/cli.js --version 178ms
     ✓ allows ordinary commands and other tools 180ms
     ✓ fails open on malformed stdin 131ms
   ✓ antigravity guardrails.cjs — network allowlist from the plugin dir (3)
     ✓ allows an allowlisted host when the hook runs in the plugin dir 193ms
     ✓ allows an allowlisted host from the payload's workspace when cwd is outside the repo 82ms
     ✓ still blocks an undeclared host once with the fetch advisory 150ms
   ❯ antigravity gateguard — multi-replace, shell targets and retry transport (7)
     ✓ routes Antigravity multi-replace and shell targets 559ms
     ✓ leaves Antigravity targets eligible when retry transport cannot deliver 378ms
     ✓ allows parallel adviseOnce retries without ping-ponging 4605ms
     ✓ uses top-level payload.cwd when args.Cwd is absent 845ms
     × persists and consumes all digests when parallel hook processes run concurrently 342ms
     × recovers adviseOnce delivery after failing open on a corrupt or schema-invalid retry file 228ms
     × recovers adviseOnce advisories after a corrupt retry file fails open once 191ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts > antigravity gateguard — multi-replace, shell targets and retry transport > persists and consumes all digests when parallel hook processes run concurrently
AssertionError: expected 7 to be 8 // Object.is equality

- Expected
+ Received

- 8
+ 7

 ❯ .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts:652:41
    650|       expect(Array.isArray(heldDigests)).toBe(true);
    651|       for (const d of heldDigests) expect(d).toMatch(/^[0-9a-f]{64}$/);
    652|       expect(new Set(heldDigests).size).toBe(commands.length);
       |                                         ^
    653|
    654|       const retries = await Promise.all(commands.map((cmd) => spawnShe…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts > antigravity gateguard — multi-replace, shell targets and retry transport > recovers adviseOnce delivery after failing open on a corrupt or schema-invalid retry file
AssertionError: expected 'allow' to be 'deny' // Object.is equality

Expected: "deny"
Received: "allow"

 ❯ .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts:677:34
    675|       // Subsequent call in the same conversation recovers and deliver…
    676|       const recovered = runShell(cmd, conv, env);
    677|       expect(recovered.decision).toBe("deny");
       |                                  ^
    678|       expect(recovered.reason).toContain("edits files through the shel…
    679|       expect(recovered.reason).toContain("Repeat the same call to proc…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts > antigravity gateguard — multi-replace, shell targets and retry transport > recovers adviseOnce advisories after a corrupt retry file fails open once
AssertionError: expected 'allow' to be 'deny' // Object.is equality

Expected: "deny"
Received: "allow"

 ❯ .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts:714:34
    712|     });
    713|     const secondFetch = runShell("curl https://evil.example/second-fet…
    714|     expect(secondFetch.decision).toBe("deny");
       |                                  ^
    715|     expect(secondFetch.reason).toContain("outbound fetch");
    716|     expect(fs.statSync(fetchRetryFile).mode & 0o777).toBe(0o600);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 22 passed (25)
   Start at  17:00:15
   Duration  11.46s (tests 99%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-vIcy9R/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 344ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard

 ❯ .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts (136 tests | 1 failed) 16234ms
   ✓ readguard behaviour parity — repeat reads (35)
     ✓ claude (7)
       ✓ a first read is silent 81ms
       ✓ the same range again, file unchanged, gets the note naming file and lines 134ms
       ✓ a range inside earlier reads gets the note 226ms
       ✓ a range reaching past earlier reads is silent 144ms
       ✓ a changed file is silent and starts a fresh log 267ms
       ✓ another session is silent 182ms
       ✓ BKIT_READGUARD=off is a total no-op 146ms
     ✓ cursor (7)
       ✓ a first read is silent 111ms
       ✓ the same range again, file unchanged, gets the note naming file and lines 209ms
       ✓ a range inside earlier reads gets the note 300ms
       ✓ a range reaching past earlier reads is silent 198ms
       ✓ a changed file is silent and starts a fresh log 256ms
       ✓ another session is silent 156ms
       ✓ BKIT_READGUARD=off is a total no-op 160ms
     ✓ opencode (7)
       ✓ a first read is silent 62ms
       ✓ the same range again, file unchanged, gets the note naming file and lines 5ms
       ✓ a range inside earlier reads gets the note 10ms
       ✓ a range reaching past earlier reads is silent 6ms
       ✓ a changed file is silent and starts a fresh log 8ms
       ✓ another session is silent 4ms
       ✓ BKIT_READGUARD=off is a total no-op 3ms
     ✓ codex (7)
       ✓ a first read is silent 73ms
       ✓ the same range again, file unchanged, gets the note naming file and lines 147ms
       ✓ a range inside earlier reads gets the note 238ms
       ✓ a range reaching past earlier reads is silent 135ms
       ✓ a changed file is silent and starts a fresh log 191ms
       ✓ another session is silent 130ms
       ✓ BKIT_READGUARD=off is a total no-op 142ms
     ✓ antigravity (7)
       ✓ a first read is silent 101ms
       ✓ the same range again, file unchanged, gets the note naming file and lines 204ms
       ✓ a range inside earlier reads gets the note 254ms
       ✓ a range reaching past earlier reads is silent 158ms
       ✓ a changed file is silent and starts a fresh log 260ms
       ✓ another session is silent 188ms
       ✓ BKIT_READGUARD=off is a total no-op 132ms
   ✓ readguard behaviour parity — shell reads (55)
     ✓ claude: cat then sed is a repeat read 146ms
     ✓ claude: sed then head is a repeat read 136ms
     ✓ claude: head -N twice is a repeat read 123ms
     ✓ claude: tail twice is a repeat read 124ms
     ✓ claude: sed to end then cat is a repeat read 201ms
     ✓ claude: a relative path resolves against the working directory 132ms
     ✓ claude: a command with a pipe is not tracked 116ms
     ✓ claude: a command with a list is not tracked 140ms
     ✓ claude: a command with a glob is not tracked 139ms
     ✓ claude: a command with a substitution is not tracked 163ms
     ✓ claude: a command with another program is not tracked 175ms
     ✓ cursor: cat then sed is a repeat read 155ms
     ✓ cursor: sed then head is a repeat read 182ms
     ✓ cursor: head -N twice is a repeat read 131ms
     ✓ cursor: tail twice is a repeat read 174ms
     ✓ cursor: sed to end then cat is a repeat read 153ms
     ✓ cursor: a relative path resolves against the working directory 145ms
     ✓ cursor: a command with a pipe is not tracked 134ms
     ✓ cursor: a command with a list is not tracked 123ms
     ✓ cursor: a command with a glob is not tracked 217ms
     ✓ cursor: a command with a substitution is not tracked 168ms
     ✓ cursor: a command with another program is not tracked 171ms
     ✓ opencode: cat then sed is a repeat read 15ms
     ✓ opencode: sed then head is a repeat read 6ms
     ✓ opencode: head -N twice is a repeat read 9ms
     ✓ opencode: tail twice is a repeat read 5ms
     ✓ opencode: sed to end then cat is a repeat read 6ms
     ✓ opencode: a relative path resolves against the working directory 5ms
     ✓ opencode: a command with a pipe is not tracked 2ms
     ✓ opencode: a command with a list is not tracked 2ms
     ✓ opencode: a command with a glob is not tracked 3ms
     ✓ opencode: a command with a substitution is not tracked 2ms
     ✓ opencode: a command with another program is not tracked 4ms
     ✓ codex: cat then sed is a repeat read 143ms
     ✓ codex: sed then head is a repeat read 159ms
     ✓ codex: head -N twice is a repeat read 164ms
     ✓ codex: tail twice is a repeat read 140ms
     ✓ codex: sed to end then cat is a repeat read 169ms
     ✓ codex: a relative path resolves against the working directory 127ms
     ✓ codex: a command with a pipe is not tracked 116ms
     ✓ codex: a command with a list is not tracked 123ms
     ✓ codex: a command with a glob is not tracked 145ms
     ✓ codex: a command with a substitution is not tracked 114ms
     ✓ codex: a command with another program is not tracked 108ms
     ✓ antigravity: cat then sed is a repeat read 141ms
     ✓ antigravity: sed then head is a repeat read 159ms
     ✓ antigravity: head -N twice is a repeat read 154ms
     ✓ antigravity: tail twice is a repeat read 154ms
     ✓ antigravity: sed to end then cat is a repeat read 143ms
     ✓ antigravity: a relative path resolves against the working directory 151ms
     ✓ antigravity: a command with a pipe is not tracked 164ms
     ✓ antigravity: a command with a list is not tracked 148ms
     ✓ antigravity: a command with a glob is not tracked 157ms
     ✓ antigravity: a command with a substitution is not tracked 161ms
     ✓ antigravity: a command with another program is not tracked 174ms
   ✓ readguard behaviour parity — compaction (4)
     ✓ claude: a summary forgets the session's reads 346ms
     ✓ cursor: a summary forgets the session's reads 258ms
     ✓ codex: a summary forgets the session's reads 232ms
     ✓ opencode: a summary forgets the session's reads 15ms
   ✓ readguard behaviour parity — state folders (12)
     ✓ claude: read logs live in a per-user folder 82ms
     ✓ claude: another user's shared folder does not cost the repeat-read note 165ms
     ✓ cursor: read logs live in a per-user folder 79ms
     ✓ cursor: another user's shared folder does not cost the repeat-read note 157ms
     ✓ opencode: read logs live in a per-user folder 5ms
     ✓ opencode: another user's shared folder does not cost the repeat-read note 8ms
     ✓ codex: read logs live in a per-user folder 86ms
     ✓ codex: another user's shared folder does not cost the repeat-read note 167ms
     ✓ antigravity: read logs live in a per-user folder 90ms
     ✓ antigravity: another user's shared folder does not cost the repeat-read note 189ms
     ✓ opencode: an unwritable state folder keeps the read log in-process 5ms
     ✓ opencode: a summary forgets the in-process read log too 7ms
   ❯ readguard parity — documented deviations (8)
     ✓ only Claude separates a subagent sharing its parent's session id 275ms
     ✓ every host except Antigravity registers ReadGuard on its compaction signal 6ms
     ✓ Antigravity denies a repeat read once with the note (view_file and read_file); the identical retry passes 528ms
     ✓ OpenCode reads the whole file when neither offset nor limit is given 9ms
     ✓ CJS hooks fail open on malformed stdin 276ms
     ✓ read_file uses 800-line default cap so lines 801-1600 are not flagged as repeat 878ms
     ✓ read_file with ByteOffset > 0 is not flagged as a repeat read 429ms
     × read_file clamps explicit EndLine to 800 lines so lines 801-1600 are not flagged as repeat 239ms
   ✓ readguard structural parity (22)
     ✓ claude: carries slash-comment markers with start before end 0ms
     ✓ claude: the managed block never emits or reads stdin 0ms
     ✓ claude: read logs live in the OS temp dir, never in the consumer repo 0ms
     ✓ claude: the generated block carries the shared engine verbatim 1ms
     ✓ cursor: carries slash-comment markers with start before end 0ms
     ✓ cursor: the managed block never emits or reads stdin 0ms
     ✓ cursor: read logs live in the OS temp dir, never in the consumer repo 0ms
     ✓ cursor: the generated block carries the shared engine verbatim 0ms
     ✓ opencode: carries slash-comment markers with start before end 2ms
     ✓ opencode: the managed block never emits or reads stdin 1ms
     ✓ opencode: read logs live in the OS temp dir, never in the consumer repo 0ms
     ✓ opencode: the generated block carries the shared engine verbatim 0ms
     ✓ codex: carries slash-comment markers with start before end 1ms
     ✓ codex: the managed block never emits or reads stdin 0ms
     ✓ codex: read logs live in the OS temp dir, never in the consumer repo 0ms
     ✓ codex: the generated block carries the shared engine verbatim 1ms
     ✓ antigravity: carries slash-comment markers with start before end 0ms
     ✓ antigravity: the managed block never emits or reads stdin 0ms
     ✓ antigravity: read logs live in the OS temp dir, never in the consumer repo 0ms
     ✓ antigravity: the generated block carries the shared engine verbatim 0ms
     ✓ the claude, cursor and codex blocks are byte-identical 0ms
     ✓ the antigravity block adds only the Antigravity contract to the shared parts 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts > readguard parity — documented deviations > read_file clamps explicit EndLine to 800 lines so lines 801-1600 are not flagged as repeat
AssertionError: expected { decision: 'deny', …(1) } to deeply equal { decision: 'allow' }

- Expected
+ Received

  {
-   "decision": "allow",
+   "decision": "deny",
+   "reason": "[bkit ReadGuard] Repeat read in this conversation. These lines are unchanged since your last read:
+ - `file-238.ts` lines 801-1600
+ Use the earlier output instead of reading these lines again.
+ If that output is no longer in your context (summarised, or read by another agent), re-read the lines.
+ Advisory: proceed once satisfied.
+ This call was held once so you see this advisory. Repeat the same call to proceed.",
  }

 ❯ .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts:744:7
    742|         workspacePaths: [WORK],
    743|       }),
    744|     ).toEqual({ decision: "allow" });
       |       ^
    745|
    746|     const repeatClampedFirstPage = spawnHook(ANTIGRAVITY_HOOK, {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 135 passed (136)
   Start at  17:00:30
   Duration  16.77s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-LUVG31/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
