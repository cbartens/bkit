
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts dist/commands/workflow/run-facts.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts dist/commands/workflow/run-facts.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 128657ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1464ms
     ✓ isolates two overlapping executed gates sharing requested output paths 2812ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2374ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 3241ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 5363ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2681ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1429ms
     ✓ uses tested on a local formal row with no source discriminator 3509ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 6572ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 4969ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 6505ms
     ✓ diagnostic comparison runs each unchanged failed file once 2087ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1571ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 861ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1240ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1473ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2712ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1504ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 5676ms
     ✓ does not attribute a later report generation to the original suite 2599ms
     ✓ compares distinct classes in one file with one runner invocation 2415ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 5372ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1360ms
     ✓ keeps gate generations separate across resume and reused log retries 3069ms
     ✓ recognizes passing reports and custom logs by captured provenance 1905ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 4146ms
     ✓ rejects source edits and unsafe generated output claims 7133ms
     ✓ invalidates passing observations when source or capture changes during comparison 4785ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 3094ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1019ms
     ✓ a failing file absent at the base commit is the branch's 522ms
     ✓ an undeclared bkit:test:file reads unknown 439ms
     ✓ a failed base install reads unknown and removes the worktree 475ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 605ms
     ✓ copies the worktreeCopy entries into the base checkout 614ms
     ✓ a base file run that writes no report reads unknown 619ms
     ✓ a passing CI run at the exact base sha settles none without a local run 327ms
     ✓ a CI run that cannot settle the base falls back to the local run 3290ms
     ✓ a pull_request-event CI run at the base sha does not settle none 688ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 700ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 570ms
     ✓ the base test run does not inherit the hooks-off git config 609ms
     ✓ adopt follows the run's runtimeWorktrees 1142ms
     ✓ preserves pinned plain base numbers and nested-report case order 2779ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 2445ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 6206ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 3767ms
     ✓ refuses to overwrite a symlink target at --out 2770ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 1555ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 2685ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 85385ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 19631ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2201ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 2499ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1226ms
     ✓ node — with no report path the test file is left as it was 19565ms
     ✓ bats — with no report path the test file is left as it was 2075ms
     ✓ node — with no report path the test file is left as it was 2148ms
     ✓ vitest — with no report path the test file is left as it was 1056ms
     ✓ a run naming files of two kinds is refused as a usage error 530ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 721ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 808ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 469ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 467ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 677ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 577ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30728ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 240141ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 2041ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 68962ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1034ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 789ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 753ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1023ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1101ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1657ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 850ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 600ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 326ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 552ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 543ms
     ✓ design installs dependencies like build and debug 584ms
     ✓ plan installs dependencies like build and debug 547ms
     ✓ design stops on a failed install (5) 553ms
     ✓ plan stops on a failed install (5) 564ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 549ms
     ✓ tracks origin/feat/{fid} when only the remote has it 739ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 577ms
     ✓ reports a package manager that could not run (127) apart from a failed install 718ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1572ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 2959ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 3169ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2469ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 2131ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2086ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 2815ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 2194ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1294ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1482ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1342ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1270ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1916ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1891ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1853ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1982ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2100ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1919ms
     ✓ build: a leftover in a path with a space is set aside 2149ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1752ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1675ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 2157ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 2025ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1953ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2217ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2020ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1625ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1763ms
     ✓ build: restoring a file over a fully saved directory succeeds 1614ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1322ms
     ✓ build: saves an ignored submodule commit alone 2467ms
     ✓ build: saves an ignored submodule commit beside a source edit 2462ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 3235ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 2498ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 2496ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1263ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1472ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1592ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1376ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1793ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1652ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1707ms
     ✓ build: honors a stable excludes file with different case in the config 1569ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1145ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1608ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1590ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1687ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1517ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1450ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2273ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1481ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1568ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1245ms
     ✓ build: a submodule with a changed commit survives resume 2376ms
     ✓ build: a submodule with an inner edit survives resume 2256ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1760ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1813ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1611ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1700ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1817ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 357ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1426ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1468ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1320ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1569ms
     ✓ commits leftovers when a copy entry points outside the checkout 1319ms
     ✓ never commits the entries setup copies in from the main checkout 1293ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1337ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 708ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 779ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 776ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 812ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 836ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1095ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1117ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1433ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1721ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 596ms
     ✓ leaves a clean worktree's history alone 1586ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1726ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2184ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2162ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2213ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2483ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2434ms
     ✓ does not mark a resumed worktree it did not create 907ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 647ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 489ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 401ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 325ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 492ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 933ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1377ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 753ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (268 tests) 246459ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1105ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 523ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 501ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 480ms
       ✓ workflows start writes a session row with platform unknown when no host is found 491ms
       ✓ a run resumed in another host gets a second session row naming that host 747ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 315ms
     ✓ design / plan / build / debug book in the current worktree 329ms
     ✓ --lock-held checks the lock is ours 320ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 492ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 307ms
     ✓ an OPEN decision of an earlier run never resurfaces 300ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 466ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1305ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 417ms
     ✓ aborts a rebase only when one is in progress 588ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 437ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 478ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 337ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1080ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 330ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 301ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 325ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 326ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 307ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 952ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 871ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 483ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 406ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 428ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 421ms
     ✓ skips an error file in the log folder that is a directory 438ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 458ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 417ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 461ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 409ms
   ✓ bkit workflows close (33)
     ✓ context peaks (8)
       ✓ records each agent type's peak from the closing Claude Code session 591ms
       ✓ counts subagents of an earlier chat the run's session rows name 642ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 633ms
       ✓ records no context block, and still closes, outside a Claude Code session 645ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 606ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 612ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 616ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 583ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 912ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 657ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 642ms
     ✓ records ending held and publish false on the workflow-done row 606ms
     ✓ defaults the close row to ending done 595ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 705ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 599ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 579ms
     ✓ always writes the telemetry, whatever the runtime 603ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 481ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 612ms
     ✓ an unwritable stats path is logged and never fails the close 544ms
     ✓ appends the completeness row before the workflow-done row 642ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 618ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 520ms
     ✓ writes one completeness row per close 951ms
     ✓ leaves out the previous run's rows that share a second with this run's start 515ms
     ✓ still closes when the completeness check throws 545ms
     ✓ still closes when the completeness row write throws 546ms
     ✓ ship: run.pr, size of the squash commit, and coverage 619ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 939ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 575ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 541ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 705ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 667ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 713ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 679ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 651ms
     ✓ --record-step writes the close step's row before workflow-done 467ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 583ms
     ✓ --number without --outbox is a usage error 553ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 656ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 684ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 728ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 724ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 550ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1626ms
     ✓ --flush with nothing to record commits and pushes nothing 960ms
     ✓ --flush carries the named worktree's logs into the dev commit 1376ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1729ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2036ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2117ms
     ✓ closePr titles the PR by the record it carries 1904ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13975ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2753ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3280ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2106ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2173ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2036ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1971ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2031ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2973ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13076ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1889ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1920ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2709ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1969ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1976ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2204ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2114ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2150ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2004ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2044ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2199ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2978ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2984ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3058ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2165ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2196ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3091ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2081ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2182ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 559ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 441ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 537ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 588ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 441ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1529ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1789ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1516ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1688ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1411ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1373ms
     ✓ --push on dev never carries a row whose references name another feature 1408ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1489ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2561ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1282ms
     ✓ --push commits in the named worktree, not the checkout it runs from 699ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1815ms
     ✓ preserves unlanded file deletions and ledger additions on close 3318ms
     ✓ preserves dirty work and uncertain branch evidence during close 3097ms
     ✓ preserves a local feature ref changed after its cleanup proof 3138ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1648ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1202ms
     ✓ a close that landed releases the lock 1505ms
     ✓ removes the worktree before it releases the lock 1509ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1987ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13234ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3890ms
       ✓ closePr refuses when the PR base is unknown 2026ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1613ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 511ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 608ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 310ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 934ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 374ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 352ms
     ✓ a second run's record does not let this FID's close commit 414ms
     ✓ record is present after workflows close and before the push 900ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1722ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1701ms
       ✓ a run closed by workflow-failed keeps no parked copy 1639ms
       ✓ a run closed by workflow-done keeps no parked copy 1653ms
       ✓ a FAILED run gets no row 1569ms
       ✓ a DONE run gets no row 1667ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1439ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 341ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 429ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 344ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 673ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 595ms
     ✓ puts each --line after the summary, in flag order 576ms
     ✓ --summary prints the file and keeps a copy in --outbox 544ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 538ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 395ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 315ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (332 tests) 250348ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 394ms
     ✓ rejects missing explicit and ambiguous existing branch selections 329ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 573ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 603ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 446ms
     ✓ a refused --continue carries git's own reason 547ms
     ✓ --file records nothing for a refused rebase 382ms
     ✓ refuses a code conflict and aborts the rebase on the spot 395ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 478ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 416ms
     ✓ produces byte-identical output to merge=union 942ms
     ✓ restores a trailing newline so the next append starts on its own line 593ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 573ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 788ms
     ✓ refuses a union that leaves a line which is not JSON 508ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 699ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 645ms
     ✓ refuses a lockfile whose regenerate command fails 527ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 858ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 857ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 850ms
     ✓ refuses and aborts when both sides changed the hand-written region 492ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 584ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 687ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 907ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 508ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 661ms
     ✓ refuses and aborts when a side deleted the install record 504ms
     ✓ refuses a conflicted doc the repo's script does not list 441ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 458ms
     ✓ removes a stale sentinel when the rebase succeeds 633ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 845ms
     ✓ resolves a conflict in each of two replayed commits across rounds 704ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 729ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 877ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 695ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 796ms
     ✓ refuses another feature's plan log and names the rule in the reason 449ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 481ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 685ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 665ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 466ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 679ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 560ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 728ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 452ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 634ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 670ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 769ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 899ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 412ms
       ✓ skips (12) with no anchor 371ms
       ✓ skips (12) when the base is unreachable in this clone 442ms
       ✓ skips (12) when nothing landed since the base 435ms
       ✓ runs (0) with the landed path count once dev moved 794ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 409ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 559ms
         ✓ compares with origin/dev when local dev is behind it 808ms
         ✓ names the ref it skipped on when local dev and origin/dev match 470ms
         ✓ errors (2) when --against is given as well 368ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 812ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 490ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 662ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 828ms
     ✓ runs exactly one git push 807ms
     ✓ --set-upstream records the upstream 586ms
     ✓ refuses with no branch checked out 478ms
     ✓ --mode=dev refuses a feature checkout 445ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1141ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1631ms
     ✓ --require-ci pushes as-is when dev has not moved 668ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1144ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1697ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 460ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 469ms
     ✓ --mode=abort pushes when the branch has no open PR 574ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 454ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 446ms
     ✓ --open-pr carries the MCP answer and skips gh 550ms
     ✓ --mode=abort on dev pushes plainly without probing 546ms
     ✓ rejects an unknown mode 391ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1674ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1008ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1085ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2259ms
     ✓ skip-ci HEAD on the replay is refused 779ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1789ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 3206ms
     ✓ a level local dev is a plain push, recording nothing extra 910ms
     ✓ a record with no commits pushes nothing 623ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 444ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 832ms
     ✓ a rewritten branch is refused, never forced 738ms
     ✓ refuses dev and main with exit 21 and pushes nothing 449ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 958ms
     ✓ refuses a detached HEAD (exit 5) 387ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 843ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 755ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 820ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 936ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 410ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 947ms
     ✓ an up-to-date branch is a no-op 612ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 925ms
     ✓ a fetch that fails exits 10 351ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 519ms
     ✓ scan-diff still reports a new skip when its test … 467ms
     ✓ scan-diff reports a skip moved onto a different t… 443ms
     ✓ scan-diff does not cancel a skip moved between am… 461ms
     ✓ scan-diff does not spend an unchanged duplicate t… 519ms
     ✓ scan-diff recognizes a renamed test file 500ms
     ✓ scan-diff recognizes a suite moved into a differe… 457ms
     ✓ scan-diff does not let unrelated additions hide a… 451ms
     ✓ scan-diff attributes deletion to its old test ins… 426ms
     ✓ scan-diff consumes each moved assertion once and … 440ms
     ✓ scan-diff does not match identical assertions fro… 439ms
     ✓ scan-diff does not match the same leaf test name … 450ms
     ✓ scan-diff does not match a same-named test with d… 427ms
     ✓ scan-diff does not match a same-named test with c… 437ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 458ms
     ✓ --paths with no match exits 1 383ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 317ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 659ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 577ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 441ms
     ✓ --marker reads a diff over 1 MiB 523ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 594ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 515ms
     ✓ scan-diff finds an added skip 575ms
     ✓ scan-diff ignores a skip predating the base 511ms
     ✓ scan-diff reports a disabled test with its line 587ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 557ms
     ✓ scan-diff ignores a removed comment in a test file 544ms
     ✓ scan-diff ignores an assertion moved within the file 518ms
     ✓ scan-diff still reports a removed assertion 495ms
     ✓ scan-diff reports an assertion re-added only outside the test file 563ms
     ✓ scan-diff finds an added pytest mark skip 644ms
     ✓ scan-diff finds an added unittest skip 582ms
     ✓ scan-diff finds an added bare skip call 530ms
     ✓ scan-diff ignores a quoted skip in a documentation file 610ms
     ✓ scan-diff ignores a marker literal in a non-test source file 588ms
     ✓ scan-diff ignores an assertion whose expectation changed 658ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 642ms
     ✓ scan-diff reports a deleted test file 591ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 434ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 882ms
     ✓ a title that already carries the marker is left alone 748ms
     ✓ with no open PR: pushes the marker commit and edits no title 770ms
     ✓ a re-run is deduped: no second marker commit 905ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 992ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 465ms
     ✓ --title-set skips gh entirely 625ms
     ✓ refuses dev and main (exit 21) 308ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1447ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2264ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1295ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2749ms
     ✓ continues only the explicitly recorded target through the public merge command 1718ms
     ✓ fetches the unseen feature head before classifying the base 1180ms
     ✓ fast forwards the feature before either base path is chosen 2507ms
     ✓ merges divergent feature tips without rebasing either side 1507ms
     ✓ continues the feature merge before starting a dev merge 2494ms
     ✓ publishes local code with a CI running head before bookkeeping 2951ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3994ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2540ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1857ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1322ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2312ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1338ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1499ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2223ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1513ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1425ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 857ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 869ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 486ms
     ✓ Path B once dev moved; --head checks a given commit 731ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 748ms
     ✓ --merge-docs merges dev when docs/ is behind 846ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 825ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1201ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1264ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1057ms
     ✓ --merge-docs skips an empty bkit:generate script 961ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 941ms
     ✓ --merge-docs never merges on dev itself 789ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1028ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1107ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 948ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 982ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 553ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1372ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1193ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1551ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1072ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1228ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1591ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1184ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1309ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 883ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 415ms
     ✓ exits 10 when the fetch fails 422ms
     ✓ refuses --merge-docs with --head, and an unknown --head 434ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1014ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 915ms
     ✓ sync writes --sentinel under a linked folder inside the repository 867ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 892ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 986ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 984ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 518ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 427ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2565ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 826ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 733ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 993ms
     ✓ a failed install stops ship (16) 814ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 825ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 726ms
     ✓ exits 10 when the fetch fails 506ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 382ms
     ✓ preserves unlanded file type changes in the shared landed comparison 396ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 808ms
     ✓ names only the file whose branch version never reached dev 910ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 917ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1059ms
     ✓ a path under a directory named : that dev never touched is not reported landed 431ms
   ✓ branches land (28)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 354ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1792ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1677ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1658ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1625ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3436ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3803ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 550ms
     ✓ local: names unpushed dev as the cause when the branch carries it 677ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 682ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1331ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1493ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1172ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5872ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1923ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1615ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1469ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 831ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2853ms
     ✓ land removes the worktree when only the copied .env is untracked 2259ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1896ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2069ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2973ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2025ms
     ✓ landPr refuses a main-based PR without retrying 601ms
     ✓ landPr refuses when the PR base is unknown 580ms
     ✓ PR not open (closed): stops (17) at once, no retry 810ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 847ms
     ✓ --attempt names the merge round in a fix commit 960ms
     ✓ commits a rewritten and a deleted tracked file 929ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 691ms
     ✓ reports undeclared and runs nothing with no scripts 535ms
     ✓ reports undeclared and runs nothing with an empty script 563ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 604ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 745ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 536ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 701ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 665ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 668ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 707ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1503ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 300ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 398ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (113 tests) 65903ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1108ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 327ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1336ms
     ✓ says so when the adopted worktree has no hooks directory 617ms
     ✓ does not report a ~ hooks directory that exists 473ms
     ✓ names no package install for a missing hooks directory outside the checkout 502ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 491ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 647ms
     ✓ may debug in place on dev 332ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 762ms
     ✓ debug in place on dev from a linked worktree records its own checkout 817ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 696ms
     ✓ a new run of the same FID rewrites startSha 1105ms
     ✓ a resume of the same FID reuses the record 1070ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1290ms
       ✓ drops a commit id that is not on the branch 1308ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1263ms
       ✓ writes an empty commit list when the run has no run-commits row 1268ms
       ✓ ignores a row from before the open run started 1285ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1560ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1614ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1399ms
       ✓ ignores the row on origin/dev when the run there is closed 1890ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1498ms
         ✓ wins over the row on origin/dev, which is then not needed 1737ms
         ✓ wins over the row in the checkout's own log while the run is open 1453ms
         ✓ still drops a commit id that is not on the branch 1488ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1291ms
         ✓ is ignored when it was parked for another workflow 1574ms
         ✓ is removed once the record is rebuilt 1440ms
         ✓ is removed when the live record already stands for the open run 1408ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 772ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 817ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1010ms
     ✓ a stale record without a lock is replaced 1081ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 683ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2481ms
     ✓ names inherited commits and ship recovery in the refusal 543ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 629ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 666ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 656ms
       ✓ preserves staged-only mode during landed cleanup 673ms
       ✓ preserves staged-only type during landed cleanup 625ms
       ✓ preserves staged-only deletion during landed cleanup 646ms
       ✓ removes landed staged content when both index and working contents are on dev 743ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 767ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 1261ms
         ✓ still refuses appended friction rows as uncommitted 728ms
         ✓ still refuses friction rows alone as uncommitted 603ms
         ✓ still refuses another dirty path as uncommitted 584ms
         ✓ still refuses an edited committed row as uncommitted 565ms
         ✓ still refuses a removed committed row as uncommitted 618ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 524ms
       ✓ deletes the proved local and remote branch at their landed tips 625ms
       ✓ retains the remote branch when origin refuses its conditional deletion 813ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 916ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 953ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 745ms
       ✓ still refuses as not-landed when a branch file differs from local dev 705ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 421ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 44176ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1060ms
   ✓ preserves the requested event for selected-workflow verification 458ms
   ✓ requires selected other-workflow success at the exact pushed head 1670ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 796ms
     ✓ a CI selection keeps the failed job names, capstone left out 436ms
     ✓ filters branch and PR discovery by configured workflow and exact head 558ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1189ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1321ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1118ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1088ms
     ✓ checks the named repository base and fails closed on missing evidence 426ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 302ms
     ✓ rejects MCP capstone jobs belonging to another run 382ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 379ms
     ✓ --fetch refreshes origin/<branch> before gating 422ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 400ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1100ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 370ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 529ms
     ✓ a failed re-trigger push names the cause in the log 350ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 749ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1286ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 556ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 363ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 361ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 517ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 506ms
     ✓ CLI: verdict JSON, body scan, exit codes 338ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 697ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 523ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 529ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 529ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 358ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1173ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 306ms
       ✓ without --repo no call gains a --repo flag 359ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1153ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 302ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1073ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (281 tests) 52707ms
   ✓ closed workflow runs do not supply a slop base to the full gate 762ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 586ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2874ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1106ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 835ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 343ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 349ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 361ms
     ✓ a log under the outbox is named main-checkout relative in the record 310ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 989ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 323ms
     ✓ numbers runs within the workflow's active run and per step 1093ms
     ✓ tests run --file records the tested snapshot on its test-run row 360ms
     ✓ a FAIL test-run row records each failing case as file and name 354ms
     ✓ a PASS test-run row records no failed tests 831ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 317ms
     ✓ preserves the formal result when local evidence capture is unavailable 1119ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 514ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1062ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 447ms
     ✓ the nothing-to-run row records the tested snapshot 315ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 843ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 733ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1055ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 750ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 512ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 475ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 489ms
     ✓ a deleted file that no file mentions passes and the log says so 339ms
     ✓ a failed importer search runs the whole check 537ms
     ✓ --changed-since=feature-base starts at the feature's start commit 599ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 459ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 777ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 372ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 363ms
     ✓ a failing required push gate leaves the failed marker 330ms
     ✓ uncommitted code blocks the receipt until it is committed 535ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 309ms
     ✓ only the required push gate records a receipt 341ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 388ms
   ✓ bkit tests red / green (52)
     ✓ a file that fails to load is a red of kind red-not-loaded 312ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 312ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 431ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 525ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 323ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 479ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 435ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 778ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 304ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 319ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 376ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 314ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 306ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 450ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 356ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 349ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 358ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 311ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 382ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 498ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 630ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 27267ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net score rise with no net count change 308ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 304ms
     ✓ treats a net score at or below 0.001 as float noise 336ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 430ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 3339ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2582ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 662ms
     ✓ a genuinely new finding fails the gate 503ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 504ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 495ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 538ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 840ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 308ms
   ✓ bkit ci min-push (44)
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 317ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 510ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 434ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (16 tests) 24412ms
   ✓ the planned-test lock across groups (2)
     ✓ a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11 1683ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 1303ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 1233ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 1111ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 980ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 902ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 847ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 494ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 544ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 546ms
     ✓ the code step's refusal identifies the recorded red to restore 530ms
   ✓ a takeover of an earlier task's planned test (4)
     ✓ a takeover across groups lets the next code step finish 1048ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 2965ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 4399ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 1675ms
   ✓ missing verification evidence recovery over the real CLI (1)
     ✓ real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer 4150ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 23004ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 823ms
     ✓ runs code.ts through its declared gate in the built checkout 922ms
     ✓ runs code.ts through its declared gate in the built checkout 887ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 873ms
     ✓ runs an audit template's project-section change through bkit:gate:min 875ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 663ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 709ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 686ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 402ms
     ✓ runs the full gate for replayed debug code 505ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 767ms
     ✓ installs local dependencies against the built target tree 895ms
     ✓ runs the configured frozen install even without root dependencies 586ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 634ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 642ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 647ms
     ✓ never pushes local dev commits missing from origin/dev 615ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1221ms
     ✓ dev moved before every push: exhausted, nothing landed 1974ms
     ✓ any other refusal is returned, not retried 619ms
     ✓ pushToDev replays a commit range onto origin/dev 722ms
     ✓ a replay retries on the new dev when dev moved 1149ms
     ✓ pushToDev log line names what it lands 615ms
     ✓ runs no git hooks in the throwaway checkout, and says so 622ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 680ms
     ✓ a push that fails without a server answer is returned once, never retried 573ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 904ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 707ms
     ✓ lands from a clone whose fetch refspec omits dev 691ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (303 tests) 70757ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 311ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 2952ms
     ✓ requires nonempty unfenced reviewer sections 393ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 325ms
     ✓ requires local evidence for the Build producer named by its clamp log 883ms
     ✓ finishes validated CI evidence rounds without local clamp records 391ms
     ✓ finishes a CI round only with its own failed job count 470ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 342ms
     ✓ reports a failed commit with exit 8 without writing the row 423ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 344ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 302ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 489ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 492ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 356ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 470ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 392ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 376ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 305ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 302ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 373ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 327ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 546ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 346ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 485ms
     ✓ writeStepRow refuses when a recorded path changed 526ms
     ✓ writeStepRow appends its commit sha to the record 420ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 429ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 487ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 486ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 622ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 702ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 433ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 330ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 462ms
     ✓ the tests step's finish passes its own group's and taken-over tests 384ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 454ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 421ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 432ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 367ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 313ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 410ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 433ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 320ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 303ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 485ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 770ms
     ✓ the gaps-remediate and holistic steps build the output too 994ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 654ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 627ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 622ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 588ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 604ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 769ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 595ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 825ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 521ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 514ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 739ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1352ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 477ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 484ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 407ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 540ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 455ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 473ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 431ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 625ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 415ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 771ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 323ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 793ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 505ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 734ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 453ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 338ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 488ms
     ✓ steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory 308ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (197 tests) 20476ms
   ✓ bkit decisions counts (43)
     ✓ Try again is offered for every base verdict 369ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 411ms
   ✓ bkit decisions route (7)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 2275ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1202ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 1469ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 952ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1121ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 688ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1390ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 401ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 16157ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 2084ms
     ✓ a foreign commit made mid-run never reaches the remote 2072ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 1977ms
     ✓ push from a level local dev is a plain push 965ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 2091ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 1367ms
     ✓ two records on dev: each push selects its own FID's commits 2283ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 792ms
     ✓ close commit tree excludes foreign files 1277ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 1247ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (42 tests) 12207ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 383ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 394ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 393ms
     ✓ runs the --fallback gate even when no file changed, as it did before 410ms
     ✓ exits 4 when the gate could not run 411ms
     ✓ changed-since exits 81 with the holder read from the status file 458ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 463ms
     ✓ exits 1 when the gate exits 75 and writes no status file 433ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 831ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 1123ms
     ✓ lists a file the subagent committed after the last step-done commit 369ms
     ✓ lists the same file when it is left uncommitted 330ms
     ✓ leaves out a file only the previous step's own commit touched 372ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 367ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 462ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 343ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 475ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 439ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 19476ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 419ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ --path records its commit on the run's record, like every other commit mode 356ms
     ✓ a recorded ledger commits only the rows the run appended 360ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 453ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 374ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 1981ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 447ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 12718ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 447ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 408ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2108ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 4344ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 628ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 934ms
   ✓ bounded correction on real ledgers (2)
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 803ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (123 tests) 6975ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section banner and drops every other context's 661ms
   ✓ bkit context diff (10)
     ✓ --reset-log empties the step's clamp log before the record lands 347ms
   ✓ featureBase (#960) (7)
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 353ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 358ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 10129ms
   ✓ bkit prs open (42)
     ✓ creates the PR with the github marker first and the plan in the bkit block 301ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 792ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 322ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (13 tests) 9205ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 4406ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2268ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1839ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 687ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 4769ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 636ms
     ✓ workflow progress command wiring progress specialized completion producers 2148ms
     ✓ workflow progress command wiring progress gate only completions 301ms
     ✓ progress excludes noncompletions 714ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 4583ms
   ✓ bkit tasks takeover (28)
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 404ms
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 4597ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1320ms
     ✓ runGit names ENOBUFS when output passes the limit 531ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 545ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 998ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (114 tests) 6461ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 451ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 595ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 312ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 1480ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 511ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (78 tests) 3504ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 345ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 653ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (128 tests) 3598ms
   ✓ bkit status route (22)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 659ms
   ✓ bkit status resume with an unticked takeover task (3)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 705ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (92 tests) 1499ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (95 tests) 3989ms
   ✓ vitest.setup.ts host session isolation (2)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 1854ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 535ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 1327ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (98 tests) 784ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (56 tests) 1238ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 1041ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 645ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 465ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 416ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 403ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (390 tests) 626ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 311ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (111 tests) 89ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 210ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 58ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 389ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 61ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 51ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 29ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 49ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (16 tests) 37ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests) 12ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 20ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 3ms

 Test Files  51 passed (51)
   Affected  51 of 270 test files (related to 3 files)
      Tests  4396 passed (4396)
   Start at  03:04:30
   Duration  356.59s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797354269607-91541-6783a42d581b-YZ66Yi/reports/vitest-94867.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation

 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 185ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (95 tests) 2643ms
   ✓ vitest.setup.ts host session isolation (2)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 1146ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 348ms

 Test Files  2 passed (2)
      Tests  111 passed (111)
   Start at  03:10:28
   Duration  2.93s (tests 86%, import 9%, transform 4%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797354269607-91541-6783a42d581b-YZ66Yi/reports/vitest-65853.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts dist/commands/workflow/run-facts.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
