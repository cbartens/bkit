
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1216-holistic-fix-edits
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/skills/bkit-build/SKILL.md .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/tasks.ts .bkit/core/engine/render/__snapshots__/bkit-build.none.txt .bkit/core/workflows/bkit-build.md .bkit/instructions.md .bkit/version .bkit/workflows.md .claude/commands/bkit-build.md .cursor/commands/bkit-build.md .opencode/commands/bkit-build.md dist/commands/workflow/decisions.js dist/commands/workflow/steps.js dist/commands/workflow/tasks.js docs/capabilities.md scripts/gate/bkit-text-ceiling.json


[bkit:gate:changed] related: vitest related --run --passWithNoTests .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/skills/bkit-build/SKILL.md .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/tasks.ts .bkit/core/engine/render/__snapshots__/bkit-build.none.txt .bkit/core/workflows/bkit-build.md .bkit/instructions.md .bkit/version .bkit/workflows.md .claude/commands/bkit-build.md .cursor/commands/bkit-build.md .opencode/commands/bkit-build.md dist/commands/workflow/decisions.js dist/commands/workflow/steps.js dist/commands/workflow/tasks.js docs/capabilities.md scripts/gate/bkit-text-ceiling.json

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1216-holistic-fix-edits

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 56317ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1314ms
   ✓ preserves the requested event for selected-workflow verification 626ms
   ✓ requires selected other-workflow success at the exact pushed head 1957ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1145ms
     ✓ a CI selection keeps the failed job names, capstone left out 533ms
     ✓ filters branch and PR discovery by configured workflow and exact head 683ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1601ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1382ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1244ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1176ms
     ✓ checks the named repository base and fails closed on missing evidence 457ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 334ms
     ✓ rejects MCP capstone jobs belonging to another run 534ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 452ms
     ✓ --fetch refreshes origin/<branch> before gating 577ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 505ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1111ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 361ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 623ms
     ✓ a failed re-trigger push names the cause in the log 377ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 812ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1366ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 572ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 424ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 553ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 550ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 746ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 749ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 387ms
     ✓ CLI: verdict JSON, body scan, exit codes 542ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1269ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 911ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 755ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 715ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 535ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 317ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1204ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ without --repo no call gains a --repo flag 305ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1425ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 378ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 309ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 474ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 318ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 417ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1587ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 377ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 351ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 313ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 395ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 436ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 450ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 429ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 421ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 491ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 132918ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1491ms
     ✓ isolates two overlapping executed gates sharing requested output paths 2911ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2313ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 3027ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 5884ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2686ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1706ms
     ✓ uses tested on a local formal row with no source discriminator 3741ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 6286ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 4832ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 6365ms
     ✓ diagnostic comparison runs each unchanged failed file once 1945ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1615ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 824ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1342ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1561ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2981ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1670ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 4929ms
     ✓ does not attribute a later report generation to the original suite 2471ms
     ✓ compares distinct classes in one file with one runner invocation 2187ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 5069ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1454ms
     ✓ keeps gate generations separate across resume and reused log retries 3160ms
     ✓ recognizes passing reports and custom logs by captured provenance 1932ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 4576ms
     ✓ rejects source edits and unsafe generated output claims 8373ms
     ✓ invalidates passing observations when source or capture changes during comparison 4731ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 2970ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 826ms
     ✓ a failing file absent at the base commit is the branch's 455ms
     ✓ an undeclared bkit:test:file reads unknown 374ms
     ✓ a failed base install reads unknown and removes the worktree 482ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 624ms
     ✓ copies the worktreeCopy entries into the base checkout 731ms
     ✓ a base file run that writes no report reads unknown 657ms
     ✓ a passing CI run at the exact base sha settles none without a local run 362ms
     ✓ a CI run that cannot settle the base falls back to the local run 3663ms
     ✓ a pull_request-event CI run at the base sha does not settle none 676ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 636ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 656ms
     ✓ the base test run does not inherit the hooks-off git config 668ms
     ✓ adopt follows the run's runtimeWorktrees 1318ms
     ✓ preserves pinned plain base numbers and nested-report case order 3171ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 2931ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 7735ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 3932ms
     ✓ refuses to overwrite a symlink target at --out 2674ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 1556ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 2835ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 228644ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 2596ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 40359ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1056ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 796ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 745ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1009ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1138ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1807ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 838ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 665ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 376ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 611ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 634ms
     ✓ design installs dependencies like build and debug 1065ms
     ✓ plan installs dependencies like build and debug 658ms
     ✓ design stops on a failed install (5) 655ms
     ✓ plan stops on a failed install (5) 686ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 765ms
     ✓ tracks origin/feat/{fid} when only the remote has it 852ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 653ms
     ✓ reports a package manager that could not run (127) apart from a failed install 807ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1692ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 3038ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 3088ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2370ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 2683ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2382ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 3417ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 2536ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1567ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1564ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1573ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1450ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 2407ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 2324ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 2182ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 2409ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2364ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2182ms
     ✓ build: a leftover in a path with a space is set aside 2358ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1934ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1845ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 2526ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 2202ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1876ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2012ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2250ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1571ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1632ms
     ✓ build: restoring a file over a fully saved directory succeeds 1569ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1496ms
     ✓ build: saves an ignored submodule commit alone 2617ms
     ✓ build: saves an ignored submodule commit beside a source edit 2638ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 3326ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 2249ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 2588ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1294ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1304ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1681ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1529ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1925ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1662ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1675ms
     ✓ build: honors a stable excludes file with different case in the config 1770ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1333ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1884ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1976ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1918ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1733ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1743ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2643ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1708ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1791ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1572ms
     ✓ build: a submodule with a changed commit survives resume 3086ms
     ✓ build: a submodule with an inner edit survives resume 3196ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2237ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2421ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2033ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2112ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2211ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 423ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1800ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1736ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1913ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2174ms
     ✓ commits leftovers when a copy entry points outside the checkout 1796ms
     ✓ never commits the entries setup copies in from the main checkout 1725ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1568ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 877ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 869ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 878ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 864ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 905ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 877ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1058ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1389ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1468ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 546ms
     ✓ leaves a clean worktree's history alone 1463ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1716ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2150ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1992ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1982ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2282ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2032ms
     ✓ does not mark a resumed worktree it did not create 885ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 641ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 432ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 355ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 343ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 491ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 914ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1387ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 744ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (266 tests) 260736ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 334ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1383ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 340ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 650ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 307ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 324ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 650ms
       ✓ a new run in the same chat gets its own session row 392ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 546ms
       ✓ workflows start writes a session row with platform unknown when no host is found 646ms
       ✓ a run resumed in another host gets a second session row naming that host 921ms
     ✓ opens the next run after a finished one, and after another workflow's run 320ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 431ms
     ✓ design / plan / build / debug book in the current worktree 548ms
     ✓ --lock-held checks the lock is ours 420ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 327ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 651ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 345ms
     ✓ an OPEN decision of an earlier run never resurfaces 308ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 565ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1306ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 404ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 446ms
     ✓ writes no row when status.jsonl does not exist 377ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 391ms
     ✓ aborts a rebase only when one is in progress 528ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 463ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 475ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1296ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 308ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 360ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 338ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 312ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 855ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 974ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 434ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 454ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 413ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 451ms
     ✓ skips an error file in the log folder that is a directory 421ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 436ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 463ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 460ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 429ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 619ms
       ✓ counts subagents of an earlier chat the run's session rows name 763ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 642ms
       ✓ records no context block, and still closes, outside a Claude Code session 628ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 643ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 545ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 859ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 588ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 601ms
     ✓ records ending held and publish false on the workflow-done row 635ms
     ✓ defaults the close row to ending done 560ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 551ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 494ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 488ms
     ✓ always writes the telemetry, whatever the runtime 462ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 410ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 505ms
     ✓ an unwritable stats path is logged and never fails the close 509ms
     ✓ appends the completeness row before the workflow-done row 583ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 521ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 502ms
     ✓ writes one completeness row per close 919ms
     ✓ leaves out the previous run's rows that share a second with this run's start 485ms
     ✓ still closes when the completeness check throws 535ms
     ✓ still closes when the completeness row write throws 559ms
     ✓ ship: run.pr, size of the squash commit, and coverage 555ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 908ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 529ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 664ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 650ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 603ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 694ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 607ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 628ms
     ✓ --record-step writes the close step's row before workflow-done 476ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 526ms
     ✓ --number without --outbox is a usage error 480ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 776ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 705ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 685ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 661ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 498ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1544ms
     ✓ --flush with nothing to record commits and pushes nothing 825ms
     ✓ --flush carries the named worktree's logs into the dev commit 1539ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1837ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2237ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2236ms
     ✓ closePr titles the PR by the record it carries 2413ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14702ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3247ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3533ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2195ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2058ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2106ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2156ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2191ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3144ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13561ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2000ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2039ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2830ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2065ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2055ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2189ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2280ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2265ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1977ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2301ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2040ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2981ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3201ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3474ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2460ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2183ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3294ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2286ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2156ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 632ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 503ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 690ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 648ms
       ✓ --ref, no push → route stop, no message 367ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 505ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1761ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2179ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1736ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2119ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1611ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1699ms
     ✓ --push on dev never carries a row whose references name another feature 1538ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1517ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2713ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1425ms
     ✓ --push commits in the named worktree, not the checkout it runs from 766ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2180ms
     ✓ preserves unlanded file deletions and ledger additions on close 3901ms
     ✓ preserves dirty work and uncertain branch evidence during close 3317ms
     ✓ preserves a local feature ref changed after its cleanup proof 3324ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1774ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1340ms
     ✓ a close that landed releases the lock 1713ms
     ✓ removes the worktree before it releases the lock 1572ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2343ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13446ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3898ms
       ✓ closePr refuses when the PR base is unknown 1782ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1553ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 519ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 624ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 353ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 951ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 419ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 495ms
     ✓ a second run's record does not let this FID's close commit 519ms
     ✓ record is present after workflows close and before the push 960ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1858ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2307ms
       ✓ a run closed by workflow-failed keeps no parked copy 2132ms
       ✓ a run closed by workflow-done keeps no parked copy 2402ms
       ✓ a FAILED run gets no row 1697ms
       ✓ a DONE run gets no row 1622ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1541ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 412ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 391ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 856ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 710ms
     ✓ puts each --line after the summary, in flag order 568ms
     ✓ --summary prints the file and keeps a copy in --outbox 604ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 685ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 492ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (331 tests) 272957ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 389ms
     ✓ rejects missing explicit and ambiguous existing branch selections 361ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 721ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 777ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 527ms
     ✓ a refused --continue carries git's own reason 614ms
     ✓ --file records nothing for a refused rebase 452ms
     ✓ refuses a code conflict and aborts the rebase on the spot 597ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 807ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 542ms
     ✓ produces byte-identical output to merge=union 1291ms
     ✓ restores a trailing newline so the next append starts on its own line 660ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 875ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 957ms
     ✓ refuses a union that leaves a line which is not JSON 632ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 724ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 900ms
     ✓ refuses a lockfile whose regenerate command fails 551ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 939ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 905ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 833ms
     ✓ refuses and aborts when both sides changed the hand-written region 630ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 569ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 934ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 871ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 522ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 599ms
     ✓ refuses and aborts when a side deleted the install record 515ms
     ✓ refuses a conflicted doc the repo's script does not list 650ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 424ms
     ✓ removes a stale sentinel when the rebase succeeds 649ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 831ms
     ✓ resolves a conflict in each of two replayed commits across rounds 729ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 632ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 870ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 625ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 791ms
     ✓ refuses another feature's plan log and names the rule in the reason 472ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 445ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 462ms
       ✓ runs (0) with the landed path count once dev moved 699ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 414ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 564ms
         ✓ compares with origin/dev when local dev is behind it 782ms
         ✓ names the ref it skipped on when local dev and origin/dev match 445ms
         ✓ errors (2) when --against is given as well 402ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 738ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1117ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1797ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 445ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 647ms
     ✓ --mode=abort pushes when the branch has no open PR 558ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 438ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 397ms
     ✓ --open-pr carries the MCP answer and skips gh 496ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 967ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1050ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2287ms
     ✓ skip-ci HEAD on the replay is refused 679ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1681ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 736ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1125ms
     ✓ a fetch that fails exits 10 492ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 660ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 671ms
     ✓ scan-diff attributes deletion to its old test ins… 524ms
     ✓ scan-diff consumes each moved assertion once and … 549ms
     ✓ scan-diff does not match identical assertions fro… 541ms
     ✓ scan-diff does not match the same leaf test name … 556ms
     ✓ scan-diff does not match a same-named test with d… 600ms
     ✓ scan-diff does not match a same-named test with c… 572ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 592ms
     ✓ --paths with no match exits 1 528ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 441ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 720ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 741ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 619ms
     ✓ scan-diff ignores a removed comment in a test file 614ms
     ✓ scan-diff ignores an assertion moved within the file 550ms
     ✓ scan-diff still reports a removed assertion 607ms
     ✓ scan-diff reports an assertion re-added only outside the test file 543ms
     ✓ scan-diff finds an added pytest mark skip 716ms
     ✓ scan-diff finds an added unittest skip 570ms
     ✓ scan-diff finds an added bare skip call 538ms
     ✓ scan-diff ignores a quoted skip in a documentation file 623ms
     ✓ scan-diff ignores a marker literal in a non-test source file 624ms
     ✓ scan-diff ignores an assertion whose expectation changed 561ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 563ms
     ✓ scan-diff reports a deleted test file 614ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 439ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 2788ms
     ✓ publishes local code with a CI running head before bookkeeping 3115ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4151ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2688ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1812ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2540ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1309ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1493ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2263ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1415ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1501ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 928ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1033ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 573ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1446ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1416ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1145ms
     ✓ --merge-docs skips an empty bkit:generate script 966ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 922ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1235ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1786ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1218ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1546ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1869ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 957ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 457ms
     ✓ exits 10 when the fetch fails 458ms
     ✓ refuses --merge-docs with --head, and an unknown --head 446ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1167ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1011ms
     ✓ sync writes --sentinel under a linked folder inside the repository 994ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1005ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1015ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1066ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 878ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1060ms
     ✓ a failed install stops ship (16) 796ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 809ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 730ms
     ✓ exits 10 when the fetch fails 595ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 415ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2001ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1922ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1629ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 922ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3783ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 563ms
     ✓ reports undeclared and runs nothing with an empty script 605ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 753ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 835ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 632ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 2562ms
     ✓ vitest — with no report path the test file is left as it was 1268ms
     ✓ a run naming files of two kinds is refused as a usage error 695ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1059ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1133ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 594ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 882ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30931ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (277 tests) 64294ms
   ✓ closed workflow runs do not supply a slop base to the full gate 709ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 477ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2560ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1010ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 976ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 368ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 378ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 321ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 305ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1122ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 338ms
     ✓ numbers runs within the workflow's active run and per step 956ms
     ✓ tests run --file records the tested snapshot on its test-run row 354ms
     ✓ a FAIL test-run row records each failing case as file and name 452ms
     ✓ a PASS test-run row records no failed tests 1262ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 348ms
     ✓ preserves the formal result when local evidence capture is unavailable 1024ms
   ✓ bkit tests run --changed-since (20)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 841ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 659ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1167ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 806ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 542ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 719ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 614ms
     ✓ a deleted file that no file mentions passes and the log says so 435ms
     ✓ a failed importer search runs the whole check 563ms
     ✓ --changed-since=feature-base starts at the feature's start commit 627ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 569ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 419ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 419ms
     ✓ a failing required push gate leaves the failed marker 368ms
     ✓ uncommitted code blocks the receipt until it is committed 622ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 405ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 402ms
     ✓ a file that fails to load is a red of kind red-not-loaded 435ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 467ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 569ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 311ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 835ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 485ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 463ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 421ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 579ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 405ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 854ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 433ms
     ✓ green: lists each gap kind, with the runner output 488ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 868ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 329ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 515ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 568ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 392ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 383ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 435ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 388ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 431ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 376ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 38831ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 575ms
     ✓ names each net-new and worsened finding in the log and the JSON 366ms
     ✓ fails on a net score rise with no net count change 401ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 428ms
     ✓ treats a net score at or below 0.001 as float noise 388ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 451ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 432ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 408ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 406ms
     ✓ exits 4 on a dropped net field instead of silently passing 394ms
     ✓ exits 4 on no summary instead of silently passing 407ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3659ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1016ms
     ✓ a genuinely new finding fails the gate 731ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 646ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 636ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 380ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 374ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 391ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 306ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1128ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1150ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 874ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 903ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 929ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 545ms
     ✓ runs the full gate for replayed debug code 664ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1033ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 697ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 821ms
     ✓ a push that fails without a server answer is returned once, never retried 683ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1238ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 956ms
     ✓ lands from a clone whose fetch refspec omits dev 932ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (293 tests) 73511ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ requires the recorded local test artifact when capture is derived 391ms
     ✓ requires local evidence for the Build producer named by its clamp log 652ms
     ✓ finishes a CI round only with its own failed job count 414ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 337ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 421ms
     ✓ carries extra fields, parsed as JSON when they are JSON 329ms
     ✓ reports a failed commit with exit 8 without writing the row 463ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 456ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 410ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 554ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 318ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 592ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 316ms
     ✓ --ref reads the status file as committed on that ref, not from disk 316ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 377ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 375ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 519ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1000ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 642ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 778ms
     ✓ the gaps-remediate and holistic steps build the output too 1142ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 798ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 857ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 826ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 669ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 852ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 826ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 525ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 576ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 450ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 608ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 492ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 495ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 487ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 653ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 377ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 647ms
> [bkit] TRUNCATED HERE — 51 lines omitted. Dropped content was NOT read.
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 494ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 314ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
> [bkit] TRUNCATED HERE — 66 lines omitted. Dropped content was NOT read.
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 637ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 408ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 529ms
     ✓ runs the --fallback gate even when no file changed, as it did before 529ms
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (16 tests) 27355ms
   ✓ the planned-test lock across groups (2)
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2506ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1743ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 678ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 426ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 830ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 348ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 4805ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1321ms
     ✓ runGit names ENOBUFS when output passes the limit 543ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 565ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 960ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 1079ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 1544ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 639ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 442ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 412ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (95 tests) 744ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 364ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
[test] core: .bkit/allowlist.json

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
  - .cursor/hooks.json

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 65 lines omitted. Dropped content was NOT read.
   ✓ guardrails round-2 wrapper, expansion, glob, and quoting parity — all five hosts (6)
     ✓ short wrapper forms, env -S with a separate script word and bare env - enforce deny, ask, and private-key tiers across all five hosts 1075ms
     ✓ malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses 873ms
     ✓ ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers 2734ms
     ✓ package publish with leading pnpm, npm, or bun directory or filter flags is a hard deny across all five hosts 1271ms
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 3521ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 2939ms
     ✓ malformed .mcp.json fails install instead of being overwritten 530ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 2622ms
> [bkit] TRUNCATED HERE — 97 lines omitted. Dropped content was NOT read.
     ✓ a refused --continue carries git's own reason 409ms
     ✓ --file records nothing for a refused rebase 304ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 509ms
     ✓ produces byte-identical output to merge=union 636ms
     ✓ restores a trailing newline so the next append starts on its own line 365ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 426ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 627ms
     ✓ refuses a lockfile whose regenerate command fails 350ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 575ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 566ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 342ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 381ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 437ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 546ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 327ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 372ms
       ✓ runs (0) with the landed path count once dev moved 765ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 418ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 452ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 845ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1154ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 318ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 526ms
     ✓ --mode=abort pushes when the branch has no open PR 397ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 314ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 306ms
     ✓ --open-pr carries the MCP answer and skips gh 437ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 628ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 694ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1689ms
     ✓ skip-ci HEAD on the replay is refused 457ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1164ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 324ms
     ✓ scan-diff attributes deletion to its old test ins… 313ms
     ✓ scan-diff consumes each moved assertion once and … 327ms
     ✓ scan-diff does not match identical assertions fro… 332ms
     ✓ scan-diff does not match the same leaf test name … 349ms
     ✓ scan-diff does not match a same-named test with d… 329ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 891ms
     ✓ scan-diff ignores a removed comment in a test file 788ms
     ✓ scan-diff ignores an assertion moved within the file 773ms
     ✓ scan-diff still reports a removed assertion 742ms
     ✓ scan-diff reports an assertion re-added only outside the test file 750ms
     ✓ scan-diff finds an added pytest mark skip 902ms
     ✓ scan-diff finds an added unittest skip 855ms
     ✓ scan-diff finds an added bare skip call 722ms
     ✓ scan-diff ignores a quoted skip in a documentation file 755ms
     ✓ scan-diff ignores a marker literal in a non-test source file 490ms
     ✓ scan-diff ignores an assertion whose expectation changed 435ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 426ms
     ✓ scan-diff reports a deleted test file 431ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 349ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 4009ms
     ✓ publishes local code with a CI running head before bookkeeping 2762ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4514ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3530ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2842ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3693ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2015ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2344ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3390ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1206ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1216ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 758ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 822ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 428ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1107ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1164ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1383ms
     ✓ --merge-docs skips an empty bkit:generate script 1307ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1061ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1732ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2783ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 907ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 911ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1154ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 704ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 379ms
     ✓ exits 10 when the fetch fails 418ms
     ✓ refuses --merge-docs with --head, and an unknown --head 415ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1079ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 935ms
     ✓ sync writes --sentinel under a linked folder inside the repository 882ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 831ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 898ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 878ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 595ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 677ms
     ✓ a failed install stops ship (16) 608ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 656ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 646ms
     ✓ exits 10 when the fetch fails 591ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 340ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1068ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1173ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1017ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 584ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1755ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 312ms
     ✓ reports undeclared and runs nothing with an empty script 313ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 385ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 453ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 329ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 334ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 860ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 341ms
     ✓ aborts a rebase only when one is in progress 391ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 302ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 354ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 926ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 562ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 579ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 301ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 725ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 453ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 454ms
     ✓ records ending held and publish false on the workflow-done row 443ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 333ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 422ms
     ✓ an unwritable stats path is logged and never fails the close 426ms
     ✓ appends the completeness row before the workflow-done row 471ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 472ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 424ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 606ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 381ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 372ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 472ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 509ms
     ✓ --number without --outbox is a usage error 420ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 457ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 451ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 328ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1028ms
     ✓ --flush with nothing to record commits and pushes nothing 542ms
     ✓ --flush carries the named worktree's logs into the dev commit 1164ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1392ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1655ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1389ms
     ✓ closePr titles the PR by the record it carries 1551ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13456ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4462ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4945ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2113ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1596ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1636ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1891ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3327ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4106ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12805ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2988ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1971ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 2701ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1443ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1104ms
     ✓ a close that landed releases the lock 1386ms
     ✓ removes the worktree before it releases the lock 1309ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 1353ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1043ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 359ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 489ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 316ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1447ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1358ms
       ✓ a run closed by workflow-failed keeps no parked copy 1426ms
       ✓ a run closed by workflow-done keeps no parked copy 1068ms
       ✓ a FAILED run gets no row 1055ms
       ✓ a DONE run gets no row 1098ms
     ✓ failed handover from dev removes the record and keeps recorded paths 980ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 430ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ keeps published build completion and PR links in one terminal comment 4147ms
     ✓ continues after the prepared completion source disappears 2053ms
     ✓ records preparation and session association failures despite successful delivery 2162ms
     ✓ associates startup and run across restart or starts fresh safely 3141ms
     ✓ keeps successive phase runs separate in adopted and worktree execution 8514ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 657ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 321ms
     ✓ explicit `bkit help` prints the same usage and exits 0 309ms
     ✓ `bkit check --claude` (stray module flag) errors 317ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 304ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 665ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 653ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 1774ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1574ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 2037ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 3537ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1782ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 940ms
     ✓ uses tested on a local formal row with no source discriminator 2366ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 3563ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 4094ms
     ✓ diagnostic comparison runs each unchanged failed file once 1359ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1093ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 608ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1152ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1315ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2286ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1351ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 4008ms
     ✓ does not attribute a later report generation to the original suite 1592ms
     ✓ compares distinct classes in one file with one runner invocation 1619ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 3937ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1007ms
     ✓ keeps gate generations separate across resume and reused log retries 2268ms
     ✓ recognizes passing reports and custom logs by captured provenance 1573ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 559ms
     ✓ a failed base install reads unknown and removes the worktree 312ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 443ms
     ✓ copies the worktreeCopy entries into the base checkout 439ms
     ✓ a base file run that writes no report reads unknown 396ms
     ✓ a CI run that cannot settle the base falls back to the local run 2383ms
     ✓ a pull_request-event CI run at the base sha does not settle none 462ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 378ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 385ms
     ✓ the base test run does not inherit the hooks-off git config 384ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
[bkit-install] core: scripts/slop/bkit-slop-type-suppression.mjs left unchanged (the copy differs from the shipped version); merge the corrected .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs by hand to avoid false skip/focus findings in inert text
[bkit-install] core: scripts/ci/bkit-machine-lock.sh left unchanged (the copy differs from the shipped version); merge .bkit/templates/scripts/ci/bkit-machine-lock.sh by hand, until then waiting runs take the lock out of arrival order
[bkit-install] core: scripts/ci/bkit-machine-lock.sh left unchanged (the copy never writes LOCAL_STACK_LOCK_STATUS_FILE); merge .bkit/templates/scripts/ci/bkit-machine-lock.sh by hand, until then a lock wait that gives up reads as a gate failure (exit 1) instead of exit 81
[bkit-install] core: scripts/ci/bkit-machine-lock.sh left unchanged (the copy has no LOCAL_STACK_LOCK_HOLD_S hold limit); merge .bkit/templates/scripts/ci/bkit-machine-lock.sh by hand, until then a hung run holds the tests lock until someone stops it by hand

> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 173 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 169 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 169 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 351ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 303ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 339ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 391ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 340ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 379ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 324ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 300ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 301ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 338ms
     ✓ .husky/pre-push: a gate fails → no disk prune 343ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 332ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 308ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 436ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 393ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 434ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 385ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 493ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 431ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 501ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 455ms
   ✓ graphify register pre-push gate (18)
     ✓ branch with no open PR → no check, push goes on 350ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 325ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 388ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 434ms
> [bkit] TRUNCATED HERE — 59 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1047ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1053ms
     ✓ base fetch fails → warns, gates run 1387ms
     ✓ dev push → no PR lookup 1021ms
     ✓ min push of a conflicting PR → blocked 1380ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts (71 tests) 49623ms
   ✓ bkit-cloud.yml ctx step — extracted bash (#363) (47)
     ✓ dev path — FID recovery + success/failure routing (T3, T4) (3)
       ✓ dev CI failure dispatches debug with FID recovered from the squash-merge commit scope 1894ms
       ✓ a non-conventional squash subject (no scope) fails safe — no-op, no dispatch, no crash 917ms
     ✓ T16: a Linear-shaped commit scope (bar-123-slug) under the linear tracker dispatches 1137ms
     ✓ T16: a Jira-shaped commit scope under the github tracker has no issue — no dispatch 821ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
       ✓ refuses to dispatch uncounted when package.json cannot be read 526ms
       ✓ 4 dev-dispatch rows with the SAME headSha count as ONE cycle — cap not tripped 1160ms
       ✓ 4 DISTINCT failed headShas exhaust the default cap (2 + 2) — 5th dispatch no-ops with an operator-review notice 992ms
       ✓ the set debug limits size the cap; an invalid limit takes its default of 2 1947ms
     ✓ fix/** is not a routed surface (3)
       ✓ a fix/ branch reaching the ctx step (CI success) no-ops — no dispatch, no counter row 656ms
       ✓ a fix/ branch reaching the ctx step (CI failure) no-ops — no dispatch, no counter row 601ms
     ✓ feat/** path — FID recovery + cap exemption (T13, H1 regression) (6)
       ✓ T13/H1: a marker-less feat/** PR recovers the FULL FID slug from the branch (not truncated to '363') 1056ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
       ✓ F3: a non-FID-shaped branch (feat/renovate-bump) no-ops cleanly instead of aborting the step 554ms
       ✓ an issue-less marker resolves no issue — the step no-ops (/bkit-auto stays issue-only) 552ms
       ✓ feat/** failure dispatches debug and is NOT subject to the dispatch cap 911ms
     ✓ feat/** path — build-still-running guard (5)
       ✓ a build started minutes ago with no workflow-done no-ops the failure dispatch 1236ms
       ✓ a build started minutes ago with no workflow-done no-ops the success dispatch 1261ms
       ✓ a build whose newest row is over 30 min old is abandoned — dispatch proceeds 1351ms
       ✓ a finished build (workflow-done after workflow-started) does not block dispatch 1252ms
       ✓ a branch with no status.jsonl dispatches as before 1042ms
     ✓ M1 regression: an unparseable status.jsonl fails CLOSED (refuses to dispatch), not open 1375ms
     ✓ T17: a counter write that cannot land on origin/dev fails closed — skip=true, no phase/arg emitted 1711ms
     ✓ kill switch: bkit:auto revoked on the issue halts the dev dispatch even with cap budget remaining 1322ms
     ✓ stale-run guard: a dev CI run whose head_sha is not the latest completed CI head no-ops 1327ms
> [bkit] TRUNCATED HERE — 76 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 148 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] write: .claude/agents/bkit-build-plan-verify.md
[bkit-check] [dry-run] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-check] [dry-run] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-check] [dry-run] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-check] [dry-run] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-check] [dry-run] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-check] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-check] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-check] [dry-run] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-check] [dry-run] write: .claude/agents/bkit-utility-update-failures.md
[bkit-check] [dry-run] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-check] [dry-run] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 150 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 161 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 148 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ consumer-added extra key in opencode.json → check exits 0 (deep-contain, not drift) 1420ms
     ✓ opencode installed but no provider recorded → check exits 1 and names the fix 1041ms
     ✓ a consumer with no opencode host at all is not failed for a missing provider 1359ms
   ✓ #1053 — bkit check fails on a wrong entry for a rendered output (1)
     ✓ a wrong entry for a rendered mirror fails check and names the file, a wrong package.json entry does not 2486ms
   ✓ bkit check — antigravity detected from any plugin file (1)
     ✓ deleted plugin.json + neutered guardrails command + deleted guardrails hook → check exits 1 naming each 2771ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ bkit check with stale consumer prompts.md does not emit Missing model lookup 913ms
   ✓ Scenario: bkit check stale-marker gate is branch-scoped (#256) (2)
     ✓ on main: hard-fails (exit 1) and names the bkit-managed-stale BLOCKER 795ms
     ✓ on a feature branch: surfaces a non-blocking ADVISORY, no marker-drift hard-fail line 772ms
   ✓ cloud bootstrap fingerprint compare — adoption signal (1)
     ✓ bkit check reports a stale adopted cloud bootstrap with the template block to copy 1047ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 493ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 370ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 414ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 413ms
   ✓ bkit steps finish (33)
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 332ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
     ✓ the gaps-remediate and holistic steps build the output too 997ms
     ✓ an empty bkit:generate script counts as undeclared 313ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 645ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 698ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 633ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 625ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 616ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 765ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 454ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1314ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 766ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 878ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 708ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 904ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 810ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 958ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 441ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 739ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 412ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 1967ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 820ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 706ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 569ms
     ✓ numbers runs within the workflow's active run and per step 568ms
     ✓ a PASS test-run row records no failed tests 582ms
     ✓ preserves the formal result when local evidence capture is unavailable 693ms
   ✓ bkit tests run --changed-since (20)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 614ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 500ms
     ✓ --since-pass-of skips failing runs and steps it does not name 746ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 566ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 375ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 397ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 376ms
     ✓ a failed importer search runs the whole check 376ms
     ✓ --changed-since=feature-base starts at the feature's start commit 437ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 348ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 355ms
   ✓ bkit tests red / green (49)
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 419ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 513ms
     ✓ per-test proof (4)
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 315ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 454ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 303ms
     ✓ green: lists each gap kind, with the runner output 312ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 583ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 350ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 303ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 21018ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 1449ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1621ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1483ms
     ✓ does not fall back through a malformed later success receipt 942ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 508ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 627ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 734ms
     ✓ a gate that has not finished leaves no failed receipt 430ms
     ✓ the restore step leaves another worktree's .failed file alone 407ms
     ✓ a pending attempt whose process is gone is not treated as running 1455ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1440ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 362ms
     ✓ does not record a committed tree 358ms
     ✓ records no proof for a failed gate or lighter gate 631ms
     ✓ requires integration proof when integration is declared 743ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1295ms
> [bkit] TRUNCATED HERE — 392 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 166 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 165 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 166 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 161 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 164 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 164 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 167 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 161 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 161 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 166 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 167 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 177 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 219 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 179 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 183 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 461 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 34657ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 459ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 479ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3447ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 812ms
     ✓ a genuinely new finding fails the gate 608ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 615ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 650ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 390ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 378ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 437ms
     ✓ refuses docs/templates/bkit-plan.md changed only below its bkit:end, beside an audit template changed only below 319ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 49 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 168 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 167 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 167 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 55 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 71 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 71 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 870ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1075ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 834ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 855ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 875ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 497ms
     ✓ runs the full gate for replayed debug code 700ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1009ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 999ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 918ms
     ✓ a push that fails without a server answer is returned once, never retried 734ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1181ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 828ms
     ✓ lands from a clone whose fetch refspec omits dev 999ms
 ✓ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (11 tests) 19522ms
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 513ms
     ✓ stops the step when the ledger could not be written (fail-open append, appended=false) 351ms
     ✓ stops the step when the command crashed or was misused 498ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
> [bkit] TRUNCATED HERE — 187 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 731ms
     ✓ counts files committed since --base 348ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 497ms
     ✓ runs nothing and exits 0 when no file changed 405ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 489ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3579ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2338ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 901ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
   ✓ cloud install script pieces, run by bash (7)
     ✓ Claude session hook: context-fetch provisioning (3)
       ✓ runs every recipe through bkit context provision and tells the agent on stdout what failed 959ms
       ✓ prints nothing to stdout when every recipe succeeds 935ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 8791ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 373ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1137ms
     ✓ a refused dev push is logged, never fails the close 1605ms
     ✓ an unreachable remote is logged, never fails the close 415ms
stdout | .bkit/core/engine/commands/install/uninstall.integration.test.ts > surgical uninstall — heavy-customised consumer fixture > AGENTS.md: bkit block stripped, consumer rules preserved byte-identical
[bkit-uninstall-surgical-test] strip-block: AGENTS.md
> [bkit] TRUNCATED HERE — 141 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 422ms
     ✓ writes zero files (purely read-only — write-set assertion) 407ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 428ms
     ✓ reports opencode as absent when .opencode/ does not exist 414ms
> [bkit] TRUNCATED HERE — 252 lines omitted. Dropped content was NOT read.
[bkit-uninstall] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-uninstall] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-uninstall] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 405ms
     ✓ counts commits behind origin/dev and the divergence age 474ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 627ms
   ✓ bkit repo info — where the wired tracker's issues live (12)
     ✓ prints null progress and review states under none 301ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 5448ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1337ms
     ✓ runGit names ENOBUFS when output passes the limit 781ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 786ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1014ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 5844ms
   ✓ workflow progress command wiring (12)
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 166 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 182 lines omitted. Dropped content was NOT read.
[bkit-test] delete: docs/templates/bkit-audit-documentation.md
[bkit-test] delete: docs/templates/bkit-audit-duplication.md
[bkit-test] delete: docs/templates/bkit-audit-failures.md
[bkit-test] delete: docs/templates/bkit-audit-flakes.md
[bkit-test] delete: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 169 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 168 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-test] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-test] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-test] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-test] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-test] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 164 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 418 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 433 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 182 lines omitted. Dropped content was NOT read.
[bkit-test] delete: docs/templates/bkit-audit-documentation.md
[bkit-test] delete: docs/templates/bkit-audit-duplication.md
[bkit-test] delete: docs/templates/bkit-audit-failures.md
[bkit-test] delete: docs/templates/bkit-audit-flakes.md
[bkit-test] delete: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 318 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 185 lines omitted. Dropped content was NOT read.
docs/templates/bkit-audit-documentation.md       | delete                 | bkit-owned docs template — removed on full/core uninstall
docs/templates/bkit-audit-duplication.md         | delete                 | bkit-owned docs template — removed on full/core uninstall
docs/templates/bkit-audit-failures.md            | delete                 | bkit-owned docs template — removed on full/core uninstall
docs/templates/bkit-audit-flakes.md              | delete                 | bkit-owned docs template — removed on full/core uninstall
docs/templates/bkit-audit-gates.md               | delete                 | bkit-owned docs template — removed on full/core uninstall
> [bkit] TRUNCATED HERE — 206 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 283 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 182 lines omitted. Dropped content was NOT read.
[bkit-test] delete: docs/templates/bkit-audit-documentation.md
[bkit-test] delete: docs/templates/bkit-audit-duplication.md
[bkit-test] delete: docs/templates/bkit-audit-failures.md
[bkit-test] delete: docs/templates/bkit-audit-flakes.md
[bkit-test] delete: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 137 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
[bkit-test] write: .claude/agents/bkit-build-plan-verify.md
[bkit-test] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-test] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-test] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-test] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-test] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-test] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-test] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-test] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-test] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-test] write: .claude/agents/bkit-utility-update-failures.md
[bkit-test] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-test] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 528ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary 303ms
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (10 tests) 477ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-eZrYIq/architecture.md — skipping (expected exactly one start/end)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers documents in the adoption table's order, including within each wave
[bkit-install] register: docs/technology.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/design.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/architecture.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/setup.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/testing.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/observability.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/data-schema.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/deployments.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > inserts later adoptions around existing topics, equivalents and project-specific rows
[bkit-install] register: docs/technology.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/design.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > migrates the wrapper and registers a row, then repeats as a no-op
[bkit-install] migrate: docs/noise.md — removed the bkit ownership wrapper, now a project document (text inside and outside the wrapper kept)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > writes nothing on a dry run
[bkit-install] [dry-run] migrate: docs/noise.md — removed the bkit ownership wrapper, now a project document (text inside and outside the wrapper kept)
[bkit-install] [dry-run] register: docs/noise.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > keeps an ambiguous wrapper and reports it
[bkit-install] docs/noise.md: left as it is — one of `bkit:start` / `bkit:end` is missing, so bkit cannot tell its wrapper from your text. Delete any `bkit:start` / `bkit:end` / `bkit:managed` lines by hand; the file is yours.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > adds no row when an indexed equivalent covers the topic
[bkit-install] skip: docs/noise.md — .agents/docs.md already lists docs/other/noise.md for this topic, so no row was added. Add a row by hand if both documents matter.

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > reports instead of throwing when docs is a regular file
[bkit-install] docs/technology.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/design.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/architecture.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/setup.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/security.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/testing.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/observability.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/data-schema.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/deployments.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/noise.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers a present default doc when its only equivalent row points at a missing file
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > syncProjectDocs registers a present docs/{topic}.md beside a Not equivalent row
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > adds no row and reports a problem when the index has a row it cannot read
[bkit-install] .agents/docs.md: not edited — .agents/docs.md has a Project Documents row bkit cannot read (| **docs/noise.md** | Noise |), so it may already list the document. Add a row for the project documents you copied under a `## Project Documents` table below `<!-- bkit:end -->` by hand.

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > migrates an old-only map preserving authored text and meaningful anchors
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/write.test.ts > retired settings entries — find and prune › upgrade prunes the over-broad Claude root rows and keeps the bare root rows
[bkit] .claude/settings.json: removed "Bash(rm -rf /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > drops a retired entry even when the template is otherwise contained
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > dry run records the same write and leaves the file untouched
[bkit] .claude/settings.json: would remove "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a grant bkit would remove for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a second run after pruning writes nothing
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a contained template with a retired entry writes the pruned document in the file's own order
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > preserves a new-only map and creates the canonical starter when neither exists
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > deduplicates identical maps and reconciles compatible unique sections
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/install/write.test.ts (132 tests) 469ms
stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps conflicting boundaries and anchor collisions for owner resolution
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Billing" (#billing). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > updates in-tree map links and registers one canonical index row
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 642ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > area migration dry run and completed rerun write nothing
[bkit-install] [dry-run] migrate: docs/components.md -> docs/areas.md
[bkit-install] [dry-run] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] area migration refused — docs/components.md: it is a symbolic link.
[bkit-install] area migration refused — docs/components.md: it is not a regular file.
[bkit-install] docs/components.md changed concurrently during migration; rerun to reconcile.
[bkit-install] area migration skipped 1 Markdown file(s) it could not scan (symlink, non-regular or unreadable); check them for links to docs/components.md: docs/linked.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps old-map intro prose that the canonical map lacks
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > does not delete the old map while its intro prose is missing from the canonical map
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rerun after interrupted migration with #components anchor and intro prose converges
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps blob links pinned to non-semver tags
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (61 tests) 1012ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps non-semver tag citations when run from a linked worktree
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > never leaves the index listing a deleted docs/components.md when another row is unreadable
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > leaves a docs/components.md that is not a responsibility map in place
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > an indexed docs/components.md that is not a legacy map > keeps its index row and the file when docs/areas.md does not exist
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > an indexed docs/components.md that is not a legacy map > keeps its index row untouched when docs/areas.md is already indexed
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > migrates a bkit map whose purpose line the project rewrote when docs/areas.md is absent
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > leaves a UI catalogue titled # Components alone
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > leaves a doc with only some of bkit's headings titled # Components alone
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > treats an edited docs/areas.md beside the legacy map as before
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Repository purpose" (#repository-purpose). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Constraints" (#constraints). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Primary workflows" (#primary-workflows). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Delivery and ownership" (#delivery-and-ownership). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Main journeys" (#main-journeys). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Shared foundations" (#shared-foundations). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Scope" (#scope). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Related views" (#related-views). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > rerun after migrating a rewritten-purpose map is a no-op
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1716ms
stdout | .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower applies the merge rule to a rebase that carries a raise above ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower carries an owner raise on one side through a merge with a lowered other side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts (28 tests) 17347ms
   ✓ antigravity guardrails.cjs — secret-file reads (view_file + read_file) (6)
     ✓ view_file (3)
       ✓ denies private-key material every time 428ms
       ✓ refuses env / secrets files once, then lets the identical retry run 602ms
     ✓ read_file (3)
       ✓ denies private-key material every time 372ms
       ✓ refuses env / secrets files once, then lets the identical retry run 536ms
   ✓ antigravity guardrails.cjs — Antigravity contract (9)
     ✓ denies the production tier every time, with the advice to use a host that can prompt 407ms
     ✓ preserves stronger shell decisions and compound advice 701ms
   ✓ antigravity gateguard — multi-replace, shell targets and retry transport (9)
     ✓ routes Antigravity multi-replace and shell targets 529ms
     ✓ allows parallel adviseOnce retries without ping-ponging 4504ms
     ✓ uses top-level payload.cwd when args.Cwd is absent 515ms
     ✓ persists and consumes all digests when parallel hook processes run concurrently 1230ms
     ✓ recovers adviseOnce delivery after failing open on a corrupt or schema-invalid retry file 1555ms
     ✓ recovers adviseOnce advisories after a corrupt retry file fails open once 512ms
     ✓ fails open within timeout when a retry lock cannot be broken 3102ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower settles a revert of a raise at ours' ceiling less the lowering theirs carries
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick of a raise that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick -n run while a rebase is paused
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses git am -3 of a raise patch that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (54 tests) 27967ms
   ✓ bkit-text-ceiling lower and update (16)
     ✓ update with nothing to raise names the other worktree whose total is above its ceiling, with a cd command 462ms
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 400ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 522ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 403ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 390ms
     ✓ lower refuses a folder whose every prompt file is unstaged and names the folder 308ms
     ✓ lower names every counted file whose staged change is not yet committed 362ms
     ✓ lower prints no not-yet-committed note when the index equals HEAD for the counted files 321ms
     ✓ lower counts this root's index when the caller's GIT_DIR names another repo 456ms
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 350ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 577ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1322ms
     ✓ lower settles a rebase conflict between two lowering branches to a record check passes 1206ms
     ✓ lower applies the merge rule to a rebase that carries a raise above ours' ceiling 1043ms
     ✓ lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total 1354ms
     ✓ lower keeps the reason of ours when both sides hold the same ceiling 1535ms
     ✓ a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages 1260ms
     ✓ lower carries an owner raise on one side through a merge with a lowered other side 1749ms
     ✓ lower refuses a merged total above what both sides allow and leaves the conflicted record unchanged 1083ms
     ✓ lower refuses when both sides raised and the merged total is above the higher side 807ms
     ✓ lower refuses while a text file is still unmerged 699ms
     ✓ check and update on a record in a merge conflict name the lower command 842ms
   ✓ bkit-text-ceiling on a record conflict that is not a merge or a rebase (8)
     ✓ lower refuses a revert conflict whose merge-rule allowance is above ours' ceiling 914ms
     ✓ lower refuses a replay that leaves no state file above the ours-only allowance 993ms
     ✓ lower settles a revert of a raise at ours' ceiling less the lowering theirs carries 933ms
     ✓ lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling 933ms
     ✓ lower refuses a cherry-pick of a raise that already landed 1038ms
     ✓ lower refuses a revert run while a rebase is paused 1017ms
     ✓ lower refuses a cherry-pick -n run while a rebase is paused 1062ms
     ✓ lower refuses git am -3 of a raise patch that already landed 1100ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts (127 tests) 29236ms
   ✓ cursor guardrails.cjs — shell (60)
     ✓ denies git push --force and --force-with-lease 304ms
     ✓ refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push 2194ms
     ✓ blocks force-push and refuses once git reset, git stash and git push after space-separated --attr-source 427ms
   ✓ cursor guardrails.cjs — tiers judge the commands that run, not quoted text (10)
     ✓ a force push behind timeout, env and nice is refused 494ms
     ✓ a heredoc body of data is allowed and a heredoc fed to bash is judged 433ms
   ✓ cursor guardrails.cjs — deny, ask and secret rules read parsed words (6)
     ✓ rm -rf of root or home is refused and of a project path is allowed 1757ms
     ✓ chmod -R 777 / is refused 1446ms
     ✓ sudo as a program or wrapper is denied and sudo in a quote is not 705ms
     ✓ bkit tests jump is refused once on every host 1339ms
     ✓ cat of an env file asks and a grep for the word env in docs does not 656ms
     ✓ a stdin redirect from an env file asks 506ms
   ✓ cursor guardrails.cjs — shell reads of secret files (23)
     ✓ reads hosts from the words of the parsed curl or wget only 345ms
   ✓ cursor guardrails.cjs — shell edit advice for known writers (16)
     ✓ each known writer warns and names its target 2919ms
     ✓ a known writer with a variable target warns without a file name 685ms
     ✓ node and python script runs are silent 869ms
     ✓ prettier --check and git checkout -b are silent 1179ms
     ✓ judges the commands that run, not quoted text or heredoc data 1065ms
     ✓ treats stdout-carrying fd redirects as edits 304ms
     ✓ resolves targets against literal working directories without guessing 680ms
     ✓ stops analysis at each internal bound 440ms
     ✓ redirects under /private/tmp outside the workspace root are silent 374ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/checks/after/index.test.ts (56 tests) 325ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 251ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 289ms
 ✓ .bkit/core/engine/audits/hooks/antigravity-hook-commands.integration.test.ts (10 tests) 3348ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (54 tests) 34913ms
   ✓ context › inherited GIT_DIR, GIT_WORK_TREE and GIT_INDEX_FILE are stripped before git runs 334ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 411ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8281ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 684ms
   ✓ lost work › single-file restore of a modified path is a hard deny 324ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8272ms
   ✓ main checkout › a branch switch, stash push and plain reset, restore and clean are refused once 315ms
   ✓ lost work › git -C into a dirty worktree keeps reset --hard a hard deny 369ms
   ✓ lost work › a cd, pushd or GIT_DIR into a dirty main checkout keeps reset --hard and restore . a hard deny 303ms
   ✓ lost work › a cd into a clean worktree checks that worktree, not the call's own 342ms
   ✓ lost work › a cd that may not take effect checks the folder before it as well as its target 1942ms
   ✓ lost work › a command chained by && after a cd runs only in the cd's folder 533ms
   ✓ lost work › cd - and popd go back to a folder the command moved from 417ms
   ✓ edit tiers › a ledger or live-file write through a symlinked folder is a hard deny 302ms
   ✓ lost work › a cd to the checkout's own top folder resolves; an unresolved target says how to name it 435ms
   ✓ edit tiers › deleting a folder is a hard deny only when it holds a ledger or live file 366ms
   ✓ production › a push of HEAD or a remote-only push from the default branch is production 310ms
   ✓ lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier 931ms
   ✓ lost work › checkout or restore --theirs/--ours of a conflicted path is not denied 820ms
   ✓ lost work › fixture rows for --theirs/--ours split on the unmerged state of every path under them 944ms
   ✓ context › decisions apply --by owner in the space form is a hard deny in a managed run 352ms
   ✓ context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context 399ms
   ✓ lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in 613ms
 ✓ .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts (139 tests) 16222ms
   ✓ readguard behaviour parity — shell reads (57)
     ✓ tracks a plain shell read whose path escapes spaces with backslashes 980ms
     ✓ ignores unbalanced quotes, closed-stdout redirects, and backgrounded or trailing-pipe shell reads 2053ms
   ✓ readguard parity — documented deviations (8)
     ✓ Antigravity denies a repeat read once with the note (view_file and read_file); the identical retry passes 495ms
     ✓ read_file uses 800-line default cap so lines 801-1600 are not flagged as repeat 742ms
     ✓ read_file with ByteOffset > 0 is not flagged as a repeat read 412ms
     ✓ read_file clamps explicit EndLine to 800 lines so lines 801-1600 are not flagged as repeat 735ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts (39 tests) 7842ms
   ✓ dogfood authoring advisories — each file gets the sections whose scope names it (27)
     ✓ claude: doc gets § All Agent-Read Files, § Docs 568ms
     ✓ claude: agent-read file gets § All Agent-Read Files 375ms
     ✓ claude: files no agent reads get no authoring advisory 461ms
     ✓ cursor: doc gets § All Agent-Read Files, § Docs 669ms
     ✓ cursor: agent-read file gets § All Agent-Read Files 422ms
     ✓ cursor: files no agent reads get no authoring advisory 494ms
     ✓ codex: doc gets § All Agent-Read Files, § Docs 666ms
     ✓ codex: agent-read file gets § All Agent-Read Files 471ms
     ✓ codex: files no agent reads get no authoring advisory 514ms
     ✓ opencode: doc gets § All Agent-Read Files, § Docs 699ms
     ✓ opencode: agent-read file gets § All Agent-Read Files 449ms
     ✓ opencode: files no agent reads get no authoring advisory 538ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.integration.test.ts (14 tests) 3069ms
 ✓ .bkit/core/engine/audits/hooks/claude-hook-commands.integration.test.ts (6 tests) 2495ms
 ✓ .bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts (4 tests) 2605ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-cursor.integration.test.ts (15 tests) 1189ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 361ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 322ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (71 tests) 348ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (307 tests) 254ms
 ✓ .bkit/core/engine/render/trackers.test.ts (109 tests) 240ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 224ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 241ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (17 tests) 236ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 112ms
(node:2722) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:2722) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 118ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (61 tests) 210ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (103 tests) 212ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 427ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 340ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 107ms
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

 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 160ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (23 tests) 125ms
 ✓ .bkit/core/engine/render/hosts.test.ts (147 tests) 162ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-ZXKnZm/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 146ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 150ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (77 tests) 149ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 137ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 78ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (24 tests) 85ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 88ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 82ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (10 tests) 90ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (119 tests) 158ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (40 tests) 86ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 77ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 58ms
 ✓ .bkit/core/engine/checks/before/files.integration.test.ts (13 tests) 53ms
 ✓ .bkit/core/engine/install/modules/claude.test.ts (14 tests) 46ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 113ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 79ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 36ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 46ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 49ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797253612569.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797253612574.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797253612576.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1797253612585.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 33ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 33ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 34ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 36ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (11 tests) 38ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 28ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 31ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 31ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 35ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (14 tests) 47ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 33ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 27ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 29ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 23ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 252ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (21 tests) 28ms
 ✓ .bkit/core/engine/install/version-file.integration.test.ts (6 tests) 25ms
 ✓ .bkit/core/engine/install/write.integration.test.ts (4 tests) 13ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 19ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 11ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 11ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 11ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 9ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 28ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 7ms

 Test Files  140 passed (140)
      Tests  9075 passed | 3 skipped (9078)
   Start at  22:57:37
   Duration  557.30s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797252675422-35831-18323a6aef5f-59clnN/reports/vitest-21414.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797252675422-35831-18323a6aef5f-59clnN/reports/node-37401.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
  ok   keeps high and critical, drops moderate
  ok   a custom blocking table changes what blocks
  ok   an advisory with no acceptance is missing
  ok   accepted, in-date advisories pass
  ok   an acceptance is valid through its expiry day, expired the day after
  ok   an acceptance past its severity's limit is too long
  ok   an acceptance for an advisory no longer reported is stale
  ok   a row with no reason, a bad date, or a repeat is invalid
  ok   a report with no advisories has nothing to block
  ok   classifies a report as ok
  ok   classifies an unreachable registry by its network code
  ok   a registry that answered badly is a failure, not unreachable
  ok   empty or non-JSON output is a failure

13 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (106.044083ms)
  ok   keeps high and critical, drops moderate
  ok   a custom blocking table changes what blocks
  ok   an advisory with no acceptance is missing
  ok   accepted, in-date advisories pass
  ok   an acceptance is valid through its expiry day, expired the day after
  ok   an acceptance past its severity's limit is too long
  ok   an acceptance for an advisory no longer reported is stale
  ok   a row with no reason, a bad date, or a repeat is invalid
  ok   a report with no advisories has nothing to block
  ok   classifies a report as ok
  ok   classifies an unreachable registry by its network code
  ok   a registry that answered badly is a failure, not unreachable
  ok   empty or non-JSON output is a failure

13 passed, 0 failed
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (105.024875ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (849.028625ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (102.654083ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (478.434ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (226.697958ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (209.869ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (173.747625ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (258.283416ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (221.436917ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (206.367666ms)
ℹ tests 11
ℹ suites 0
ℹ pass 11
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 2870.707083

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797252675422-35831-18323a6aef5f-59clnN/reports/bats-BptRLG tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..22
ok 1 stub: a response script keeps argv and exit status through the stable executable # in 23 ms
ok 2 stub: a missing response script fails instead of using the normal fixtures # in 25 ms
ok 3 stub: the response selector is cleared before running its body # in 23 ms
ok 4 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 30 ms
ok 5 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 33 ms
ok 6 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 27 ms
ok 7 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 22 ms
ok 8 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 30 ms
ok 9 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 20 ms
ok 10 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 49 ms
ok 11 stub: --paginate emits one document per page; --slurp collapses them into an array # in 80 ms
ok 12 refresh builds the register from the staged files, not HEAD or unstaged edits # in 541 ms
ok 13 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 346 ms
ok 14 refresh drops a file deleted in the index from the build # in 280 ms
ok 15 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 382 ms
ok 16 a run replaces the text between the markers and leaves the text outside them unchanged # in 187 ms
ok 17 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 130 ms
ok 18 an absent doc is built from the starter # in 98 ms
ok 19 a doc with one marker stops the run and is not written # in 98 ms
ok 20 a doc with the markers out of order stops the run and is not written # in 111 ms
ok 21 a hand-written doc without markers stops the run and is not written # in 118 ms
ok 22 a marker named inside a sentence is not taken for a marker line # in 115 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/tasks.ts
Found 0 warnings and 0 errors.
Finished in 354ms on 6 files with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/skills/bkit-build/SKILL.md .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/tasks.ts .bkit/core/engine/render/__snapshots__/bkit-build.none.txt .bkit/core/workflows/bkit-build.md .bkit/instructions.md .bkit/version .bkit/workflows.md .claude/commands/bkit-build.md .cursor/commands/bkit-build.md .opencode/commands/bkit-build.md dist/commands/workflow/decisions.js dist/commands/workflow/steps.js dist/commands/workflow/tasks.js docs/capabilities.md scripts/gate/bkit-text-ceiling.json
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1216-holistic-fix-edits
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1216-holistic-fix-edits
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 1 over-long line was shortened; it says so inline.
> [bkit] TRUNCATED — kept 3870 of 29674 lines (289 KB of 2.0 MB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
