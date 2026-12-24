
> @cbartens/bkit@6.3.0 bkit:gate:static-unit-integration /Users/christian/Documents/GitHub/bkit
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static-unit && pnpm test:integration'

tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.overrides" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.patchedDependencies" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.3.0 bkit:gate:static-unit /Users/christian/Documents/GitHub/bkit
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static && pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake'

tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.overrides" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.patchedDependencies" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.3.0 bkit:gate:static /Users/christian/Documents/GitHub/bkit
> node scripts/ci/bkit-test-awake.mjs --shell "pnpm typecheck && pnpm lint && pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta"

tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.overrides" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.patchedDependencies" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit
> tsc --noEmit && pnpm bkit:typecheck:tests

tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.overrides" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.patchedDependencies" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit
> tsc -p tsconfig.test.json

tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.overrides" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.patchedDependencies" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.3.0 lint /Users/christian/Documents/GitHub/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine

tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.overrides" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.patchedDependencies" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.3.0 format:check /Users/christian/Documents/GitHub/bkit
> prettier --check .

Checking formatting...
All matched files use Prettier code style!
tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.overrides" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.patchedDependencies" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.3.0 format:tables:check /Users/christian/Documents/GitHub/bkit
> node scripts/prettier/bkit-insert-ignore.mjs --check .agents docs README.md .bkit/instructions.md .bkit/shared .bkit/core/.agents .bkit/core/docs .bkit/core/.bkit


0/168 files need formatting
tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.overrides" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.patchedDependencies" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.3.0 bkit:lint:prose /Users/christian/Documents/GitHub/bkit
> bkit ci prose --glob='.agents/*.md' --glob='.bkit/core/.bkit/*.md' --glob='.bkit/core/workflows/**/*.md' --glob='.bkit/core/prompts/**/*.md' --glob='.bkit/core/.agents/*.md' --glob='.bkit/core/docs/**/*.md' --glob='.bkit/templates/**/*.md' --glob='docs/*.md' --glob='*.md'


 .agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/prompts/bkit-design-generate.md
 42:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 3 warnings and 0 suggestions in 153 files.
passed: true
skipped: null
files: 153
tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.overrides" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.patchedDependencies" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.3.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit
> bkit ci slop

[bkit-ci] base 9f643704d68ca79a8b7e8bef744bb1e67adc4407 (9f643704d68ca79a8b7e8bef744bb1e67adc4407) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: 9f643704d68ca79a8b7e8bef744bb1e67adc4407
base: 9f643704d68ca79a8b7e8bef744bb1e67adc4407
added: 0
resolved: 0
worsened: 0
netFindingCount: 0
netScore: 0
findings: []
tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.overrides" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/manage-1094/q58-sur4i8ln/tree        |  WARN  The field "pnpm.patchedDependencies" was found in /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/q58-sur4i8ln/tree/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.3.0 test:coverage:unit /Users/christian/Documents/GitHub/bkit
> node scripts/ci/bkit-test-awake.mjs vitest run -c vitest.unit.config.ts --coverage --coverage.reportsDirectory=coverage/unit --exclude '**/*.integration.test.ts' --coverage.include='.bkit/core/engine/{cli,commands/analysis,install/cloud-env,commands/comply,commands/install/install,commands/launch,install/manifest,install/managed-block,shared/package-roots,shared/protected-paths,checks/after/index,checks/after/auth,checks/after/ci-yml,checks/after/github,checks/after/managed,checks/after/tools,checks/after/suppression,checks/before/index,checks/before/context-fetch,checks/before/env,checks/before/files,checks/before/mcp,checks/before/repo,checks/before/version,ledgers/status,ledgers/telemetry,install/write,install/placeholders,install/template-copies,render/trackers,render/hosts,render/models,commands/install/uninstall,commands/install/upgrade,install/version-file,tools/instructions,tools/cli-doc}.ts' --coverage.include='.bkit/core/engine/commands/**/*.ts' --coverage.include='.bkit/core/engine/shared/{settings,package-json,package-manager,timeouts}.ts'


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit
      Coverage enabled with v8

 ❯ .bkit/core/engine/checks/after/host-permissions.test.ts (27 tests | 3 failed) 49ms
   ❯ host-permissions (24)
     ✓ detectUserHostSettings › reports OpenCode V2 permissions rules whose effect is "ask" as an advisory and leaves the file unchanged 3ms
     ✓ detectHostPermissionAsks › reports V2 permissions ask rules in the repo-root opencode.json 1ms
     × keeps a V2 permissions rule with line breaks and control characters on one line of the ask advisory 4ms
     × keeps a V1 permission key with line breaks and control characters on one line of the user-level ask advisory 1ms
     × caps a long V2 permissions resource in the ask advisory 3ms
     ✓ detectUserHostSettings › counts V1 and V2 asks in one OpenCode file, lists a V2 rule without a resource by its action, keeps an ask a later allow overrides, and skips allow, deny and malformed V2 entries 1ms
     ✓ detectHostPermissionAsks › reports local ask rules per host 2ms
     ✓ detectHostPermissionAsks › lists a local ask row and leaves it to the repo 1ms
     ✓ detectHostPermissionAsks › lists Codex prompt rules from every rules file, multi-line and single-quoted 1ms
     ✓ detectUserHostSettings › reports user-level ask rules 1ms
     ✓ detectUserHostSettings › reports alignment-breaking user settings with the fix 1ms
     ✓ detectHostPermissionAsks › names the Grok ask rows the Cursor module's project lacks 6ms
     ✓ detectHostPermissionAsks › names a Grok ask row that only a comment or another list holds 1ms
     ✓ detectUserHostSettings › user-level findings are advisories, never blockers 1ms
     ✓ detectUserHostSettings › never writes a user-level file 1ms
     ✓ advises when Codex config sets sandbox_mode = "workspace-write" without a .git-writable permission profile 1ms
     ✓ advises when Codex config sets both sandbox_mode and default_permissions 1ms
     ✓ emits no sandbox advisory when Codex config uses default_permissions with ".git" = "write" and no sandbox_mode 1ms
     ✓ emits no sandbox advisory when Codex config sets sandbox_mode = "danger-full-access" 1ms
     ✓ advisory for Codex workspace-write keeps .git/config writable and notes the .git/config caveat 1ms
     ✓ advisory for Codex sandbox keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in 1ms
     ✓ advisory for Codex sandbox names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in 1ms
     ✓ advisory for Codex sandbox states the guardrail limit on .git/config without claiming bkit guardrails protect it 1ms
     ✓ advisory for Codex sandbox names ~/.codex/bkit.config.toml for --profile bkit opt-in 1ms
   ✓ host-permissions — bkit's own --by=owner rows (3)
     ✓ bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory 2ms
     ✓ another prompt rule beside bkit's own --by=owner rows is still reported, and only it is counted 1ms
     ✓ bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory 10ms
stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 43036ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 629ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 681ms
     ✓ says so when the adopted worktree has no hooks directory 374ms
     ✓ does not report a ~ hooks directory that exists 334ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 419ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 527ms
     ✓ debug in place on dev from a linked worktree records its own checkout 502ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 440ms
     ✓ a new run of the same FID rewrites startSha 668ms
     ✓ a resume of the same FID reuses the record 521ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 670ms
       ✓ drops a commit id that is not on the branch 716ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 740ms
       ✓ writes an empty commit list when the run has no run-commits row 786ms
       ✓ ignores a row from before the open run started 770ms
       ✓ restores the commits from the row on origin/dev when the handover landed 863ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 881ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 808ms
       ✓ ignores the row on origin/dev when the run there is closed 1041ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 895ms
         ✓ wins over the row on origin/dev, which is then not needed 911ms
         ✓ wins over the row in the checkout's own log while the run is open 809ms
         ✓ still drops a commit id that is not on the branch 840ms
         ✓ is ignored and removed when the checkout's log shows the run closed 900ms
         ✓ is ignored when it was parked for another workflow 768ms
         ✓ is removed once the record is rebuilt 720ms
         ✓ is removed when the live record already stands for the open run 616ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 410ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 356ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 438ms
     ✓ a stale record without a lock is replaced 427ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 320ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1089ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 315ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 322ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 392ms
       ✓ preserves staged-only mode during landed cleanup 389ms
       ✓ preserves staged-only type during landed cleanup 412ms
       ✓ preserves staged-only deletion during landed cleanup 390ms
       ✓ removes landed staged content when both index and working contents are on dev 406ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 433ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 758ms
         ✓ still refuses appended friction rows as uncommitted 436ms
         ✓ still refuses friction rows alone as uncommitted 349ms
         ✓ still refuses another dirty path as uncommitted 462ms
         ✓ still refuses an edited committed row as uncommitted 440ms
         ✓ still refuses a removed committed row as uncommitted 474ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 421ms
       ✓ deletes the proved local and remote branch at their landed tips 461ms
       ✓ retains the remote branch when origin refuses its conditional deletion 672ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 622ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 669ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 487ms
       ✓ still refuses as not-landed when a branch file differs from local dev 483ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 340ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 717ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 498ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 783ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 306ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 466ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (316 tests) 50163ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1346ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 442ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 329ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 349ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 359ms
   ✓ bkit steps finish (33)
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 335ms
   ✓ bkit steps finish --post (4)
     ✓ a re-run of the same step and body is deduped: nothing posted again 390ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow refuses when a recorded path changed 349ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 303ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 302ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 430ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 485ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 376ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 385ms
     ✓ the tests step's finish passes its own group's and taken-over tests 310ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 336ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 316ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 310ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 310ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 682ms
     ✓ the gaps-remediate and holistic steps build the output too 827ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 538ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 631ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 568ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 311ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 501ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 659ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 347ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 570ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 450ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 458ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 664ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1217ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 415ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 425ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 359ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 457ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 388ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 442ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 404ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 543ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 307ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 582ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 551ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 453ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 595ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 392ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 322ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 425ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (150 tests) 111242ms
   ✓ the corpus matches the instructions store (9)
     ✓ has no findings 11336ms
     ✓ sync has nothing left to rewrite 7923ms
     ✓ every clause reaches the cut-off of one surface it applies to 876ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 10789ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 11085ms
   ✓ the plan-supersession-inventory clause (1)
     ✓ plan-supersession-inventory covers superseded whole test files via DELETE and in-file cases via UPDATE 11079ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 11305ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 11025ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 13924ms
   ✓ retired strategy clauses stay recorded and synced carriers match instructions.md 21074ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (303 tests) 53570ms
   ✓ closed workflow runs do not supply a slop base to the full gate 612ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 326ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 1588ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 724ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 719ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 523ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 511ms
     ✓ numbers runs within the workflow's active run and per step 1287ms
     ✓ tests run --file records the tested snapshot on its test-run row 513ms
     ✓ a FAIL test-run row records each failing case as file and name 521ms
     ✓ a PASS test-run row records no failed tests 1262ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 480ms
     ✓ preserves the formal result when local evidence capture is unavailable 1485ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 784ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1450ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 516ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 347ms
     ✓ the nothing-to-run row records the tested snapshot 377ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 371ms
     ✓ an empty selection whose raw log cannot be written records no PASS 345ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1211ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1021ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1318ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 770ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 769ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 548ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 400ms
     ✓ a failed importer search runs the whole check 455ms
     ✓ --changed-since=feature-base starts at the feature's start commit 471ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 366ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 634ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ uncommitted code blocks the receipt until it is committed 396ms
     ✓ only the required push gate records a receipt 312ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 353ms
   ✓ bkit tests red / green (61)
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 347ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 506ms
     ✓ per-test proof (5)
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 398ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 302ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 576ms
     ✓ takeover (8)
       ✓ tests red records a passing pre-run takeover as updated against the run start 332ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 341ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 337ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 506ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 335ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 430ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 364ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 301ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 448ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 396ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 517ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 326ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 341ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 825ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 593ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 36239ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1213ms
   ✓ preserves the requested event for selected-workflow verification 487ms
   ✓ requires selected other-workflow success at the exact pushed head 1769ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 946ms
     ✓ a CI selection keeps the failed job names, capstone left out 505ms
     ✓ filters branch and PR discovery by configured workflow and exact head 422ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1371ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 905ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 814ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 693ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1059ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 324ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 468ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 757ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 330ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 393ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 413ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 592ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 460ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 432ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 437ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 339ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1151ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 939ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 969ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (334 tests) 158538ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 393ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 323ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 423ms
     ✓ produces byte-identical output to merge=union 413ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 431ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 524ms
     ✓ refuses a lockfile whose regenerate command fails 311ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 589ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 436ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 475ms
     ✓ refuses and aborts when both sides changed the hand-written region 301ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 329ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 380ms
     ✓ removes a stale sentinel when the rebase succeeds 322ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 404ms
     ✓ resolves a conflict in each of two replayed commits across rounds 367ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 322ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 428ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 387ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 364ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 332ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 326ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 332ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 403ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 373ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 368ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 488ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ runs (0) with the landed path count once dev moved 381ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ compares with origin/dev when local dev is behind it 425ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 444ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 327ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 347ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 622ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 990ms
     ✓ runs exactly one git push 518ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 502ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 773ms
     ✓ --require-ci pushes as-is when dev has not moved 314ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 535ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 847ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 457ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 866ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 472ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 504ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1399ms
     ✓ skip-ci HEAD on the replay is refused 340ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 835ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1207ms
     ✓ a level local dev is a plain push, recording nothing extra 417ms
     ✓ a record with no commits pushes nothing 312ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 535ms
     ✓ a rewritten branch is refused, never forced 311ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 486ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 434ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 431ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 430ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 538ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 487ms
     ✓ an up-to-date branch is a no-op 302ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 494ms
   ✓ branches scan-diff (41)
     ✓ scan-diff reports a skip moved onto a different t… 305ms
     ✓ scan-diff does not cancel a skip moved between am… 316ms
     ✓ scan-diff does not spend an unchanged duplicate t… 303ms
     ✓ scan-diff recognizes a renamed test file 312ms
     ✓ scan-diff recognizes a suite moved into a differe… 324ms
     ✓ scan-diff does not let unrelated additions hide a… 315ms
     ✓ scan-diff attributes deletion to its old test ins… 314ms
     ✓ scan-diff consumes each moved assertion once and … 418ms
     ✓ scan-diff does not match identical assertions fro… 335ms
     ✓ scan-diff does not match the same leaf test name … 327ms
     ✓ scan-diff does not match a same-named test with d… 321ms
     ✓ scan-diff does not match a same-named test with c… 312ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 313ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 401ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 376ms
     ✓ --marker reads a diff over 1 MiB 324ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 342ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 331ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 654ms
     ✓ a title that already carries the marker is left alone 366ms
     ✓ with no open PR: pushes the marker commit and edits no title 404ms
     ✓ a re-run is deduped: no second marker commit 482ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 515ms
     ✓ --title-set skips gh entirely 311ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 626ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1341ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 679ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1315ms
     ✓ continues only the explicitly recorded target through the public merge command 1004ms
     ✓ fetches the unseen feature head before classifying the base 677ms
     ✓ fast forwards the feature before either base path is chosen 1653ms
     ✓ merges divergent feature tips without rebasing either side 894ms
     ✓ continues the feature merge before starting a dev merge 1410ms
     ✓ publishes local code with a CI running head before bookkeeping 1563ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2066ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1351ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 912ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 713ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1210ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 641ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 775ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1130ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 678ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 674ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 424ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 458ms
   ✓ branches sync (37)
     ✓ Path B once dev moved; --head checks a given commit 396ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 601ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 586ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 478ms
     ✓ --merge-docs skips an empty bkit:generate script 438ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 395ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 612ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 845ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 631ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 707ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 839ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 728ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 496ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 626ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 582ms
     ✓ sync writes --sentinel under a linked folder inside the repository 550ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 544ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 541ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 520ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 543ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 734ms
     ✓ a failed install stops ship (16) 592ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 635ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 585ms
     ✓ exits 10 when the fetch fails 439ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 328ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 1291ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1056ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1173ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 729ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1952ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ commits a rewritten and a deleted tracked file 410ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 353ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 336ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 381ms
   ✓ branches scan-diff --since-step (5)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 26146ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 379ms
     ✓ treats a net score at or below 0.001 as float noise 334ms
   ✓ bkit ci slop — large reports (1)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2100ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 566ms
     ✓ a genuinely new finding fails the gate 439ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 490ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 452ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 700ms
     ✓ runs an audit template's project-section change through bkit:gate:min 660ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 443ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 469ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 447ms
     ✓ runs the full gate for replayed debug code 378ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 588ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 530ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 505ms
     ✓ a push that fails without a server answer is returned once, never retried 493ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 782ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 701ms
     ✓ lands from a clone whose fetch refspec omits dev 612ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 689ms
> [bkit] TRUNCATED HERE — 54 lines omitted. Dropped content was NOT read.
       ✓ workflows start writes a session row with platform unknown when no host is found 350ms
       ✓ a run resumed in another host gets a second session row naming that host 600ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1053ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 313ms
     ✓ aborts a rebase only when one is in progress 332ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 308ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 334ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 420ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 328ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 600ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 743ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 702ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 330ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 395ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 324ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 314ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 320ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 332ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 371ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 409ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 462ms
     ✓ workflows fail derives every closed-list cause and validates --cause 2304ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 301ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 544ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 750ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 311ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 319ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 475ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 305ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 312ms
     ✓ writes one completeness row per close 462ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ handover --push commits the record when a copy entry points outside the checkout 336ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 323ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 772ms
     ✓ --flush with nothing to record commits and pushes nothing 451ms
     ✓ --flush carries the named worktree's logs into the dev commit 855ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1291ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1575ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1247ms
     ✓ closePr titles the PR by the record it carries 1194ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12240ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1654ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1958ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1063ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1091ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1126ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1149ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1102ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1596ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11776ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1013ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1073ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 942ms
     ✓ --push commits in the named worktree, not the checkout it runs from 500ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 2606ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1314ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 2720ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1404ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 885ms
     ✓ a close that landed releases the lock 1214ms
     ✓ removes the worktree before it releases the lock 1198ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 1333ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1130ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 391ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 775ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 687ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1409ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1455ms
       ✓ a run closed by workflow-failed keeps no parked copy 1595ms
       ✓ a run closed by workflow-done keeps no parked copy 1640ms
       ✓ a FAILED run gets no row 1882ms
       ✓ a DONE run gets no row 2282ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1245ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 432ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 595ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 517ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 600ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower settles a revert of a raise at ours' ceiling less the lowering theirs carries
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ update with nothing to raise names the other worktree whose total is above its ceiling, with a cd command 332ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 604ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 462ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 640ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ update leaves out an unstaged edit and names it as not counted 304ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 307ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 837ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
   ✓ tests changed (16)
     ✓ runs bkit:gate:changed with the changed files as its arguments 610ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 440ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 393ms
     ✓ runs the --fallback gate even when no file changed, as it did before 382ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (31 tests) 15943ms
   ✓ verified incremental push gates (31)
     ✓ keeps the later failure when two full gates overlap on the same commit 1340ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1107ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1145ms
     ✓ does not fall back through a malformed later success receipt 704ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 388ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 417ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 456ms
     ✓ a gate that has not finished leaves no failed receipt 349ms
     ✓ the restore step leaves another worktree's .failed file alone 328ms
     ✓ a pending attempt whose process is gone is not treated as running 1082ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1098ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ requires proof even when the pushed increment changes no files 316ms
     ✓ ignores malformed receipts 384ms
     ✓ records no proof for a failed gate or lighter gate 462ms
     ✓ requires integration proof when integration is declared 496ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 897ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2166ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1631ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 585ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 799ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 470ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1881ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 888ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 854ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 415ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 833ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 316ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 10435ms
   ✓ bkit prs open (42)
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ never touches the main checkout and never pushes its local dev commits 874ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 803ms
     ✓ a refused dev push is logged, never fails the close 902ms
     ✓ an unreachable remote is logged, never fails the close 378ms
 ✓ .bkit/core/engine/commands/workflow/repo.test.ts (46 tests) 6109ms
   ✓ bkit repo info (11)
     ✓ takes owner/repo from gh when it answers 336ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 358ms
   ✓ bkit repo info — where the wired tracker's issues live (12)
     ✓ prints nulls under github without a board, and for keys left unset 308ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (85 tests) 4911ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1313ms
     ✓ runGit names ENOBUFS when output passes the limit 547ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 511ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 987ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > ignores unreadable Codex rollouts outside the run window unless the run names them
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (37 tests) 2779ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 481ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 374ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 475ms
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1419ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 304ms
     ✓ limits execSync and execFileSync the same way 607ms
     ✓ stops a child that ignores SIGTERM at the remaining time 303ms
> [bkit] TRUNCATED HERE — 971 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 485 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 257 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-kxhLu3/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-kxhLu3/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-kxhLu3/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-kxhLu3/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-kxhLu3/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-kxhLu3/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-kxhLu3/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 306ms
stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > never writes Codex's `.agents/skills/`
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md

 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (77 tests) 263ms
stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > is idempotent — a second render writes nothing
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > shipped Google role defaults render Neon while an explicit Carbon override affects only its role
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > writes plugin.json, hooks.json, both hook scripts, and emits the setup advisory
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > warns when Codex is also installed (skill-overlap advisory)
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > stays silent about the overlap when Codex is absent
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > antigravity-setup advisory describes SessionStart and hybrid swarm delegation
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 301ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 275ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (315 tests) 216ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 222ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 141ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 237ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 205ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 177ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (19 tests) 184ms
 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 174ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 175ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 68ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (71 tests) 133ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 180ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (19 tests) 156ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (106 tests) 112ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 152ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (78 tests) 109ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 51ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 140ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (83 tests) 98ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (24 tests) 125ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (34 tests) 83ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 141ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 100ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 85ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 104ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 65ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 131ms
stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when model lookup missing for name
[bkit-install] Missing model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when model lookup missing for name
[bkit-install] Missing opencode model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyAntigravityPrompt > exits non-zero when the Google model lookup is missing
[bkit-install] Missing antigravity model lookup for nope

 ✓ .bkit/core/engine/render/hosts.test.ts (148 tests) 87ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 81ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (39 tests) 82ms
 ✓ .bkit/core/engine/shared/settings.test.ts (49 tests) 77ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 64ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > upgrades a file with no consumer drift (update action)
[bkit-upgrade] upgrade: .claude/agents/bkit-foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > reports conflict when consumer drift detected (does NOT overwrite)
[bkit-upgrade] conflict: .claude/agents/bkit-foo.md — consumer drift detected, NOT overwriting

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > creates new files that do not yet exist on disk
[bkit-upgrade] upgrade: .claude/agents/bkit-new.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > dry-run does not write files but reports what would change
[bkit-upgrade] [dry-run] upgrade: .claude/agents/bkit-foo.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > multiple candidates: mixed update/conflict/skip
[bkit-upgrade] upgrade: .claude/agents/bkit-update.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > multiple candidates: mixed update/conflict/skip
[bkit-upgrade] conflict: .claude/agents/bkit-conflict.md — consumer drift detected, NOT overwriting

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > skips missing template files without throwing
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-upgrade-test-XRGra8/nonexistent.md — skipping .claude/agents/bkit-foo.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — skippedSeedable (#459) > block-merge skip is seedable even though disk carries consumer prose outside the block
[bkit-upgrade] upgrade (merge): docs/foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — skippedSeedable (#459) > a consumer edit survives a no-op upgrade and is a conflict on the next template change
[bkit-upgrade] conflict: .bkit/scripts/bkit-foo.sh — consumer drift detected, NOT overwriting

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > template with a slash-prefixed HTML marker (// <!-- bkit:start -->) is classified html-comment, not slash-comment (site-9 mis-classification trap)
[bkit-upgrade] upgrade (merge): weird.js

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > a marker-less consumer file gets the block appended, its own content kept
[bkit-upgrade] upgrade (merge): .claude/hooks/gateguard.cjs

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > the shipped hook template upgrades to its generated form: shared parts spliced into the block
[bkit-upgrade] upgrade (merge): .claude/hooks/gateguard.cjs

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: auto-applies non-conflicting changes
[bkit-upgrade] upgrade: .claude/agents/bkit-foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: does NOT overwrite consumer drift (conflict preserved)
[bkit-upgrade] conflict: .claude/agents/bkit-foo.md — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .claude/agents/bkit-foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: returns conflicts list with relPath and content
[bkit-upgrade] conflict: .claude/agents/bkit-test.md — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .claude/agents/bkit-test.md

(node:15099) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:15099) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 89ms
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (89 tests) 69ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 111ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (49 tests) 77ms
(node:15414) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:15414) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:15414) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:15414) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 83ms
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 40ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 76ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 46ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 82ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (53 tests | 3 skipped) 64ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 61ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 53ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (54 tests) 52ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 51ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 53ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 49ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 47ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 47ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 51ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 19ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 45ms
stdout | .bkit/core/engine/install/modules/claude.test.ts > renderClaudeAgentsCommands & applyClaudeAutoCompactWindow > renderClaudeAgentsCommands inserts configured autoCompactWindow as last frontmatter key on agents only
[bkit] write: .claude/commands/bkit-auto.md
[bkit] write: .claude/commands/bkit-build.md
[bkit] write: .claude/commands/bkit-debug.md
[bkit] write: .claude/commands/bkit-design.md
[bkit] write: .claude/commands/bkit-plan.md
[bkit] write: .claude/commands/bkit-ship.md
[bkit] write: .claude/agents/bkit-audit-generate.md
[bkit] write: .claude/agents/bkit-build-challenge-1.md
[bkit] write: .claude/agents/bkit-build-challenge-2.md
[bkit] write: .claude/agents/bkit-build-install-skills.md
[bkit] write: .claude/agents/bkit-build-plan-convert.md
[bkit] write: .claude/agents/bkit-build-plan-current.md
[bkit] write: .claude/agents/bkit-build-plan-gaps-remediate.md
[bkit] write: .claude/agents/bkit-build-plan-tasks.md
[bkit] write: .claude/agents/bkit-build-plan-tests.md
[bkit] write: .claude/agents/bkit-build-plan-verify.md
[bkit] write: .claude/agents/bkit-debug-abort-handover.md
[bkit] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit] write: .claude/agents/bkit-debug-failure-soak.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-3.md
[bkit] write: .claude/agents/bkit-design-generate.md
[bkit] write: .claude/agents/bkit-design-organise.md
[bkit] write: .claude/agents/bkit-design-review-1.md
[bkit] write: .claude/agents/bkit-design-review-2.md
[bkit] write: .claude/agents/bkit-design-spike.md
[bkit] write: .claude/agents/bkit-design-update.md
[bkit] write: .claude/agents/bkit-plan-generate.md
[bkit] write: .claude/agents/bkit-plan-review-1.md
[bkit] write: .claude/agents/bkit-plan-review-2.md
[bkit] write: .claude/agents/bkit-plan-scope-check.md
[bkit] write: .claude/agents/bkit-plan-update.md
[bkit] write: .claude/agents/bkit-ship-conflict-resolve.md
[bkit] write: .claude/agents/bkit-ship-deferred-sweep.md
[bkit] write: .claude/agents/bkit-ship-update-docs.md
[bkit] write: .claude/agents/bkit-utility-compress-markdown.md
[bkit] write: .claude/agents/bkit-utility-update-decisions.md
[bkit] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit] write: .claude/agents/bkit-utility-update-documentation.md
[bkit] write: .claude/agents/bkit-utility-update-failures.md
[bkit] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit] write: .claude/agents/bkit-utility-update-roadmap.md
[bkit] write: .claude/agents/bkit-utility-update-tracker.md

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 59ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 52ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 65ms
 ✓ .bkit/core/engine/render/models.test.ts (40 tests) 61ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 68ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 58ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 73ms
stdout | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
# bkit stats

> [!CAUTION]
> **Purpose:** This repo's workflow statistics, computed from `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl`. Workflow closes append the rows; rows a direct chat wrote (`utility`) are reported apart.
>
> **Rules:**
>
> - Generated — do not edit. `bkit stats` rewrites this file.

## Rows

<!-- prettier-ignore -->
| Kind | Workflow rows | Direct-chat rows |
| --- | --- | --- |
| outcome | 1 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |

Attempt counters: 0 counted by the shell (trusted), 1 reported by the model (untrusted).

### Agent context peaks

No context data. A close records it from the Claude Code session that ran the workflow.

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.

# bkit stats

> [!CAUTION]
> **Purpose:** This repo's workflow statistics, computed from `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl`. Workflow closes append the rows; rows a direct chat wrote (`utility`) are reported apart.
>
> **Rules:**
>
> - Generated — do not edit. `bkit stats` rewrites this file.

## Rows

<!-- prettier-ignore -->
| Kind | Workflow rows | Direct-chat rows |
| --- | --- | --- |
| outcome | 1 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |

Attempt counters: 0 counted by the shell (trusted), 1 reported by the model (untrusted).

### Agent context peaks

No context data. A close records it from the Claude Code session that ran the workflow.

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.


stderr | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
[bkit-stats] wrote .bkit/stats.md
[bkit-stats] wrote .bkit/stats.md

 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 61ms
 ✓ .bkit/core/engine/commands/stats.test.ts (21 tests) 61ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 32ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 28ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 39ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 41ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 15ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (27 tests) 35ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 28ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 93ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 25ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 20ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 26ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 26ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 31ms
stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > writes the file when absent and records the write
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > is idempotent — a second run changes nothing
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > dry-run writes nothing but records the same write set (the `bkit check` drift signal)
[test] [dry-run] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > regenerates a hand-edited file whole
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > picks up consumer allowed-domains from .agents/context.md
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > records the fingerprint of its own domains list
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > moves the fingerprint when allowed-domains changes
[test] core: .bkit/allowlist.json
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > records widenedFingerprint of the Cursor and Codex list
[test] core: .bkit/allowlist.json
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > moves widenedFingerprint when allowed-domains changes
[test] core: .bkit/allowlist.json
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > removes the retired copy bkit recorded and records the removal
[test] core: .bkit/allowlist.json
[test] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > dry-run keeps the retired copy but reports the removal
[test] [dry-run] core: .bkit/allowlist.json
[test] [dry-run] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > leaves a .cursor/allowlist.json bkit never recorded alone
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > is idempotent — a second run finds nothing to migrate
[test] core: .bkit/allowlist.json
[test] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 36ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 31ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (63 tests) 31ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (13 tests) 42ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 37ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 26ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-managed-1798128577867.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-managed-1798128577869.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-managed-1798128577870.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-slash-1798128577880.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 30ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 26ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 28ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 23ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 19ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 20ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 11ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 15ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 22ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 10ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 16ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 18ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 21ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 10ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 28ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 17ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 9ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 19ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 18ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 15ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 19ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 9ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 17ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 6ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 6ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 7ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests) 11ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 7ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 11ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 13ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 7ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 6ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/after/host-permissions.test.ts > host-permissions > keeps a V2 permissions rule with line breaks and control characters on one line of the ask advisory
AssertionError: expected 'opencode.json holds 1 ask rule: shell…' not to match /[\u0000-\u001f\u007f-\u009f\u2028\u20…/

- Expected:
/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/

+ Received:
"opencode.json holds 1 ask rule: shell
## Forged
**Action:** do X.git
push ## Forged two **Action:** do Y	*: ask. The guard refuses a recoverable command once instead of asking, so an ask here halts a run until a person answers."

 ❯ .bkit/core/engine/checks/after/host-permissions.test.ts:120:37
    118|     expect(findings).toHaveLength(1);
    119|     expect(findings[0]?.id).toBe("host-local-ask-opencode-json");
    120|     expect(findings[0]?.detect).not.toMatch(CONTROL);
       |                                     ^
    121|     expect(findings[0]?.action).not.toMatch(CONTROL);
    122|     expect(md.split("\n").filter((line) => line.startsWith("## "))).to…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/checks/after/host-permissions.test.ts > host-permissions > keeps a V1 permission key with line breaks and control characters on one line of the user-level ask advisory
AssertionError: expected '/var/folders/td/lj74ml2d0jz3thjqszy13…' not to match /[\u0000-\u001f\u007f-\u009f\u2028\u20…/

- Expected:
/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/

+ Received:
"/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-host-perms-user-lVjGxr/BKIT_OPENCODE_USER_CONFIG.file holds 2 ask rules: bash.git push
## Forged
**Action:** do X : ask; edit
## Forged edit**Action:** do Y: ask. The guard refuses a recoverable command once instead of asking, so an ask here halts a run until a person answers."

 ❯ .bkit/core/engine/checks/after/host-permissions.test.ts:145:37
    143|     expect(findings[0]?.id).toMatch(/^host-user-ask-/);
    144|     expect(findings[0]?.detect).toContain("holds 2 ask rules");
    145|     expect(findings[0]?.detect).not.toMatch(CONTROL);
       |                                     ^
    146|     expect(findings[0]?.action).not.toMatch(CONTROL);
    147|     expect(md.split("\n").filter((line) => line.startsWith("## "))).to…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/checks/after/host-permissions.test.ts > host-permissions > caps a long V2 permissions resource in the ask advisory
AssertionError: expected 'opencode.json holds 1 ask rule: shell…' not to contain 'git push xxxxxxxxxxxxxxxxxxxxxxxxxxxx…'

Expected: "git push xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx … [bkit] line shortened, 2021 bytes dropped
Received: "opencode.json holds 1 ask rule: shell.git push xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx … [bkit] line shortened, 2180 bytes dropped

 ❯ .bkit/core/engine/checks/after/host-permissions.test.ts:162:37
    160|     expect(findings).toHaveLength(1);
    161|     expect(findings[0]?.detect).toContain("holds 1 ask rule: shell.git…
    162|     expect(findings[0]?.detect).not.toContain(resource);
       |                                     ^
    163|     expect(findings[0]?.detect).toMatch(/shell\.git push x+…/);
    164|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed | 203 passed (204)
      Tests  3 failed | 10557 passed | 3 skipped (10563)
   Start at  02:05:16
   Duration  265.58s (tests 98%, import 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-gate-exec-gen-1798128267657-94561-0d23e74f740e-FRfH6T/reports/vitest-96086.xml
[34m % [39m[2mCoverage report from [22m[33mv8[39m
-------------------|---------|----------|---------|---------|-------------------
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
-------------------|---------|----------|---------|---------|-------------------
All files          |   89.89 |    84.49 |    95.6 |   91.59 |                   
 engine            |   80.43 |       85 |      95 |   80.74 |                   
  cli.ts           |   80.43 |       85 |      95 |   80.74 | ...1090,1095-1097 
 ...e/checks/after |   91.25 |     87.3 |   95.86 |   94.65 |                   
  auth.ts          |   98.95 |    94.56 |     100 |     100 | ...00,210,223,236 
  ci-yml.ts        |   90.74 |    82.83 |     100 |   93.01 | ...09,422-424,435 
  github.ts        |   95.45 |     93.1 |     100 |   97.05 | 288-289,300-301   
  index.ts         |    86.4 |    74.31 |     100 |   97.26 | ...06,326,427-428 
  managed.ts       |    81.7 |    87.87 |   58.33 |   83.87 | 216-237           
  suppression.ts   |     100 |      100 |     100 |     100 |                   
  tools.ts         |   93.75 |    91.77 |     100 |   93.56 | ...71,588,645,668 
 .../checks/before |   95.25 |    89.73 |   96.19 |   98.04 |                   
  context-fetch.ts |    98.8 |    91.95 |     100 |     100 | ...17,539,553,600 
  env.ts           |   90.16 |    79.62 |     100 |   91.83 | 176-181,188-196   
  files.ts         |   96.96 |    95.45 |   95.65 |   98.71 | 196               
  index.ts         |   85.05 |    75.47 |     100 |     100 | ...48,156,167-188 
  mcp.ts           |     100 |    96.96 |     100 |     100 | 81                
  repo.ts          |   94.73 |    94.64 |   90.62 |   95.04 | 251-259           
  version.ts       |   96.87 |    82.35 |     100 |     100 | 18-20,34,61-62    
 engine/commands   |   90.42 |    84.73 |      95 |   92.48 |                   
  analysis.ts      |   95.87 |    85.59 |     100 |   98.27 | 669-678,730       
  comply.ts        |   69.52 |    70.66 |    87.5 |    67.7 | ...31-332,365-410 
  land.ts          |   89.92 |    81.44 |     100 |    92.3 | ...81,194,196,203 
  launch.ts        |     100 |    95.65 |     100 |     100 | 41,47             
  lib.ts           |   91.36 |    87.77 |      97 |   94.97 | ...1325,1374,1437 
  registry.ts      |     100 |      100 |     100 |     100 |                   
  stats.ts         |    87.4 |    77.14 |   76.92 |   86.88 | ...83-396,422-423 
  telemetry.ts     |       0 |        0 |       0 |       0 | 14-30             
  tips.ts          |     100 |    85.71 |     100 |     100 | 40                
 ...ne/commands/ci |   95.51 |    88.87 |   91.86 |   97.56 |                   
  ci.ts            |   96.43 |    88.82 |      96 |   98.04 | ...8,854,941,1125 
  pins.ts          |   92.39 |    89.23 |   70.58 |    92.5 | 141-145,163       
  push-gate.ts     |   94.44 |    88.81 |     100 |    99.2 | 267               
 ...mmands/install |    51.5 |       49 |   61.17 |   52.31 |                   
  check.ts         |   76.92 |    53.33 |   66.66 |   76.92 | 53,65,71          
  doctor.ts        |    75.3 |    70.25 |   86.66 |   77.12 | ...76-319,399-420 
  install.ts       |   17.67 |    20.78 |   42.85 |    15.7 | ...30-134,205-637 
  uninstall.ts     |   68.95 |    66.41 |   68.42 |      70 | ...1194,1217-1384 
  upgrade.ts       |   31.49 |    29.58 |   33.33 |   32.63 | 374-377,557-1106  
 ...commands/setup |     100 |    94.11 |     100 |     100 |                   
  setup.ts         |     100 |    94.11 |     100 |     100 | 77,80             
 ...mands/workflow |   90.83 |    84.94 |    96.2 |   92.63 |                   
  audit-report.ts  |    92.4 |    71.96 |   97.14 |    97.6 | 101-102,240       
  branches.ts      |   89.66 |    83.79 |   98.93 |   91.43 | ...3618,3643,3791 
  challenge.ts     |   98.96 |    90.74 |     100 |    98.8 | 274-276,764       
  ...ion-advice.ts |     100 |    88.75 |     100 |     100 | 112,136,143-150   
  completeness.ts  |   91.66 |       85 |   66.66 |   93.18 | 32,39,94          
  context.ts       |   95.82 |    87.16 |   98.24 |   97.13 | ...2115,2139,2142 
  counters.ts      |   97.04 |    93.79 |     100 |   98.53 | ...5,638,936,1180 
  decisions.ts     |   94.76 |    88.06 |     100 |   96.67 | ...1738,1810,2009 
  disk.ts          |   93.69 |    87.77 |   96.61 |   97.02 | ...46,262,339,712 
  feature-base.ts  |   92.59 |     93.1 |      60 |   90.47 | 15,60             
  fids.ts          |   98.16 |    94.72 |   98.75 |   98.92 | 161,447,952-953   
  guard.ts         |    5.81 |        0 |       0 |    7.14 | ...80-154,180-183 
  issues.ts        |   95.99 |    91.16 |   96.61 |   97.48 | ...1171,1191-1201 
  junit.ts         |   94.17 |    86.97 |   97.72 |   95.98 | ...95-396,413,591 
  ledgers.ts       |   89.97 |    81.89 |   96.05 |   92.43 | ...2955,3140,3149 
  locks.ts         |   94.08 |    82.14 |   96.42 |   95.06 | ...65-366,553-554 
  loops.ts         |     100 |      100 |     100 |     100 |                   
  open-decision.ts |   94.29 |    89.16 |     100 |   99.06 | ...1,564,890,1490 
  plan-blocks.ts   |   91.86 |    84.25 |     100 |   92.01 | ...33-735,738-739 
  plan-versions.ts |     100 |     90.9 |     100 |     100 | 18                
  plans.ts         |   91.62 |    85.94 |   97.61 |   94.55 | ...75,584-586,750 
  prs.ts           |   91.26 |     88.5 |     100 |    93.2 | ...1479,1495-1496 
  repo.ts          |   98.92 |     96.2 |     100 |     100 | 72-73,227         
  ...w-findings.ts |   96.45 |    89.65 |   97.91 |   98.86 | ...1194-1195,1301 
  review.ts        |   89.86 |     77.7 |   97.87 |    92.7 | ...24,830,836,887 
  roadmap.ts       |   96.72 |       92 |     100 |   97.23 | ...02,522-524,528 
  run-facts.ts     |    94.7 |    89.91 |   99.24 |   95.51 | ...1563,1692-1693 
  runs.ts          |   90.95 |    84.16 |   99.28 |   92.46 | ...3042,3086-3090 
  runtime.ts       |   98.11 |    87.65 |   95.23 |     100 | ...78,324,344-349 
  scrub-secrets.ts |     100 |    76.47 |     100 |     100 | 41,56-62          
  skills.ts        |     100 |     92.3 |     100 |     100 | 98,103            
  status.ts        |   96.39 |     93.5 |     100 |   97.26 | ...,994,1011,1244 
  step-base.ts     |   93.75 |    82.35 |     100 |   97.95 | 108               
  step-table.ts    |   97.19 |    95.71 |     100 |     100 | ...84,305,325,465 
  steps.ts         |   91.39 |    84.64 |   96.06 |   92.07 | ...3036,3041,3043 
  ...y-findings.ts |   96.29 |    83.07 |     100 |   96.42 | ...18-225,331-332 
  summary.ts       |   96.39 |    90.23 |   98.41 |   97.68 | ...1190-1191,1244 
  tasks.ts         |   90.72 |    81.52 |   96.73 |   93.84 | ...08,925,956,960 
  test-blocks.ts   |   95.59 |    88.46 |   96.96 |   96.77 | 23-24,248-249     
  tests-base.ts    |   70.59 |    69.34 |   86.56 |      76 | ...1123-1133,1140 
  tests-changed.ts |   95.63 |    84.11 |     100 |   98.82 | 244-245           
  tests-jump.ts    |   93.93 |    78.57 |     100 |   93.33 | 28,40             
  tests.ts         |   95.21 |    89.08 |   97.72 |   96.24 | ...4425,4486-4487 
  time-split.ts    |   95.05 |    82.63 |     100 |   97.46 | 217,262-264       
  tracker.ts       |    91.4 |    84.04 |   97.43 |   93.44 | ...2109,2135-2140 
  workflows.ts     |    93.6 |    86.55 |   97.75 |   95.06 | ...2703,2992,3807 
  worktrees.ts     |   54.56 |    59.63 |   63.15 |   57.09 | ...2465,2468-2469 
 engine/install    |   93.54 |    85.68 |   96.78 |    96.1 |                   
  cloud-env.ts     |   96.69 |    91.01 |     100 |    99.3 | 240,255           
  managed-block.ts |   97.52 |    90.06 |     100 |     100 | ...35,340,346-347 
  manifest.ts      |     100 |    88.23 |     100 |     100 | 611-618           
  placeholders.ts  |     100 |    81.25 |     100 |     100 | 32-33             
  ...ate-copies.ts |   75.72 |    52.94 |   78.57 |    81.7 | ...41-143,204-221 
  version-file.ts  |     100 |    95.91 |     100 |     100 | 71,303            
  write.ts         |   92.12 |    86.09 |   95.04 |   94.53 | ...-498,1023,1354 
 engine/ledgers    |   94.94 |    92.26 |   96.93 |   96.39 |                   
  status.ts        |   94.49 |    92.29 |   94.95 |   97.28 | ...1445-1451,1485 
  telemetry.ts     |    95.2 |    92.24 |   98.28 |   95.91 | ...2436,2604,2970 
 engine/render     |   93.78 |    85.61 |     100 |   95.89 |                   
  hosts.ts         |   94.36 |    84.45 |     100 |   95.41 | ...63-264,695-696 
  models.ts        |   91.75 |    84.16 |     100 |   95.65 | ...82,268,290,324 
  trackers.ts      |     100 |      100 |     100 |     100 |                   
 engine/shared     |    99.6 |       98 |     100 |     100 |                   
  package-json.ts  |     100 |    96.77 |     100 |     100 | 65                
  ...ge-manager.ts |     100 |      100 |     100 |     100 |                   
  package-roots.ts |   97.82 |    88.88 |     100 |     100 | 43,79,142         
  ...cted-paths.ts |     100 |      100 |     100 |     100 |                   
  settings.ts      |     100 |    99.46 |     100 |     100 | 385               
  timeouts.ts      |     100 |      100 |     100 |     100 |                   
 engine/tools      |   89.58 |     84.7 |   95.83 |    90.3 |                   
  cli-doc.ts       |   71.42 |       70 |   93.75 |   69.44 | 94-104,109        
  instructions.ts  |   90.25 |    85.16 |      96 |   91.12 | ...1790-1875,1880 
-------------------|---------|----------|---------|---------|-------------------

=============================== Coverage summary ===============================
Statements   : 89.89% ( 30347/33758 )
Branches     : 84.49% ( 24855/29415 )
Functions    : 95.6% ( 4723/4940 )
Lines        : 91.59% ( 26644/29090 )
================================================================================
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] 2 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 1767 of 3969 lines (135 KB of 339 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
