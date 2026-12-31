Enforced: true
Verdict: null
Gaps: 2
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/849-keep-local-dev-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > equal: local dev matches origin/dev, nothing moves" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > behind with the main checkout on another branch moves only the dev ref" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > behind with the main checkout on dev fast-forwards and runs the frozen install" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > ahead: reports the count and a manual step, keeps local commits" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > divergent: reports both counts and never moves" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > a failed fetch reports unavailable: fetch-failed" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an open close PR reports pending and fetches nothing" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > not-applicable for a runtime that cannot push dev and for a clone without local dev" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > targets the fetched origin/dev tip, not the landed SHA, and says the work landed" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > dev checked out in another worktree reports blocked: occupied" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an edit to a file the update changes reports blocked: edited-files and keeps the edit and index" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an untracked file at a path the update adds reports blocked: edited-files" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an edit to an unrelated file still fast-forwards and keeps the edit" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > a staged change to an unrelated file still fast-forwards and keeps the index" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > a failed frozen install keeps fast-forwarded and names the re-run" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an exception inside the sync reports unavailable: internal and does not throw" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > the routine debug-on-dev wording counts the run's replayed commits" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > the routine failure-handover wording for edited-files" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > two concurrent syncs in one clone end level and never move dev backwards" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches sync-dev > emits localDev and keeps exit 16 when the install fails" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches sync-dev > ahead: reports the counts and no git pull --rebase advice" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches land > fast-forwards local dev to the fetched origin/dev tip and emits localDev" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches land > a runtime that cannot push dev emits localDev not-applicable" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches land > a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches land > the landPr fallback on a runtime that pushes dev emits localDev" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` "bkit-design.md local close squash > the close JSON reports localDev blocked: edited-files and exits 0" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` "bkit-design.md local close squash > a close that moves local dev under the main checkout runs one frozen install" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/branches.test.ts` "branches push > the own-commit replay log names a manual step, not git pull --rebase" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches land > unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "assertShipEligible > advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "bkit worktrees setup --help > EXIT_REFUSED help drops publish dev, then re-run for manual level-up" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "worktrees setup > inheritedDevRefusal advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an ignored file at a path the update adds reports blocked: edited-files and stays byte for byte" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > merge.autoStash=true with an edit in the way reports blocked: edited-files and stashes nothing" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > merge.autoStash=true with an unrelated staged and unstaged file fast-forwards and keeps both texts" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > the occupied line says to put that checkout on another branch first" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > the edited-files lines say to move the file aside, never to commit it" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an edit to a file the update changes reports blocked: edited-files and keeps the edit and index" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an index lock in the main checkout logs git's own error text and reports blocked: git-refused" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an edit in the way logs git's error text with the file name and reports blocked: edited-files" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/branches.test.ts` "branches push > --mode=dev replay emits localDev with the routine debug wording" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/branches.test.ts` "branches push > --mode=dev plain push emits localDev equal" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/branches.test.ts` "branches push > --mode=dev with nothing to push still emits localDev" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/branches.test.ts` "branches force-build > emits localDev null on a feature branch" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/branches.test.ts` "branches push > a feature-branch push emits localDev null and fetches no dev" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "bkit workflows close --flush (ship) > fast-forwards local dev after ship DONE and ends finalReturn with the line" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "bkit workflows close --flush (ship) > close PR (dev refused the push) > an unmerged close PR reports localDev pending and fetches nothing" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "bkit workflows close --flush (ship) > a blocked local dev sync still exits 0" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "bkit workflows close --flush (ship) > a failed frozen install after the fast-forward exits 0 and names the re-run" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "bkit workflows close --flush (ship) > starts the detached min disk clean-up after the close" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows close --final-return > a build close re-observes local dev and adds its line to finalReturn" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows close --final-return > a held local-only build close skips syncLocalDev and emits localDev null" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows close --final-return > a debug close re-observes local dev and adds its line to finalReturn" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > --flush from a feature worktree emits localDev with the plain wording" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > --flush via merged ship-failed PR emits localDev fast-forwarded" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > --flush via unmerged ship-failed PR emits localDev pending and fetches nothing" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > abort-mode --push on a feature branch emits localDev null" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/roadmap.test.ts` "bkit roadmap mirror > emits localDev after landing the row" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/runs.test.ts` "bkit runs dispatch on dev (a debug run in place) > empty re-trigger via landEmptyOwnCommits emits localDev" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/runs.test.ts` "bkit runs dispatch on dev (a debug run in place) > non-empty re-trigger via pushBranch emits localDev" | red | passed |
| 8 | `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` "local dev reachability > every verb reachable from a push to dev declares localDev in its output spec" | red | passed |
| 8 | `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` "local dev reachability > the walk reaches the known dev pushes" | passed-accepted | passed |
| 9 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "design and plan close > shows the landing's localDev line after FINAL_RETURN" | red | passed |
| 9 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "debug on dev > shows the last dev-pushing verb's localDev line after the close's" | red | passed |
| 9 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Failure Path > every handover that pushes the record ends the final message with its localDev line" | red | passed |
| 10 | `.bkit/core/engine/checks/status-holes.test.ts` "detectHoles > an old ship log that recorded ship-switch-to-dev reports no unexpected step" | red | passed |
| 10 | `.bkit/core/engine/checks/status-holes.test.ts` "detectHoles > a new ship run without ship-switch-to-dev reports no missing step" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/step-table.test.ts` "bkit status resume > a ship stopped after ship-switch-to-dev resumes at Close Workflow (Step 11)" | red | passed |
| 10 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "bkit-ship.md — dev writes live in commands > no fence runs branches sync-dev; the close and the flush bring local dev level" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "commitOwnSet > a fast-forward of dev between the read and the commit keeps the landed file" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "commitOwnSet > a fast-forward of dev during a re-trigger commit keeps the landed file" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows close --final-return > a debug run in place on dev leaves the localDev report to its push" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "an unstaged deletion of a file the update changes reports blocked: edited-files and stays deleted" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "a folder replaced by a link keeps the link when the update changes a file of that folder" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "an install that outlives its time limit reports installed false" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "the ship close posts its comment before the local dev install runs" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "commitOwnSet > a slow fast-forward beside a rows commit lets both end well with a clean tree" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "commitOwnSet > a wrong commit is taken back to its own parent when dev moved without a reflog entry" | red | passed |
| 19 | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` "a second run of the land line after its landing reports the landing and exits 0" | red | passed |
| 20 | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` "a ship close stopped during the local dev install is run again and finishes" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "the ship close removes the worktree and releases the lock after the local dev install" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "a ship close whose comment step fails still removes the worktree and the lock after the sync" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "a ship close whose PR stays open holds the lock until its comment is posted and keeps the worktree and branch" | red | passed |

## Gaps

- Task 3 `delete-still-referenced` — DELETE `fastForwardDev` in `.bkit/core/engine/commands/workflow/branches.ts` is still referenced: `CHANGELOG.md:304`, `docs/audits/202611/deferrals-20261116T065554Z.md:240`, `docs/audits/202611/deferrals-20261116T065554Z.md:258`, `docs/decisions.jsonl:477` — Fixable: null — log: TASK 3: delete-still-referenced — Fixable: null
- Task 10 `delete-still-referenced` — DELETE `.bkit/core/workflows/bkit-ship.md`: the file still exists — Fixable: null — log: TASK 10: delete-still-referenced — Fixable: null

## Already landed

- Task 8 `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` "local dev reachability > the walk reaches the known dev pushes" — passed at the group's red, and the tests step accepted it: the four verbs already reach a push to dev in the current source (pushToDev from land and mirror, runPush from branches push, landEmptyOwnCommits from dispatch), and the walk itself lives in this test file; no red is due

## Taken over

- Task 12 `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an edit to a file the update changes reports blocked: edited-files and keeps the edit and index" — taken over from Task 2; recorded `red` after the rewrite

  ```diff
     it("an edit to a file the update changes reports blocked: edited-files and keeps the edit and index", async () => {
       const { origin, clone } = withOrigin("local-edited");
       landOnDev(origin, { "src.txt": "landed\n" });
       write(clone, "src.txt", "staged edit\n");
       git(clone, "add", "src.txt");
       write(clone, "src.txt", "working edit\n");
       const index = git(clone, "ls-files", "-s").out;
       const before = devTip(clone);
   
       const r = await sync(clone);
   
       expect(r.state).toBe("blocked");
       expect(r.reason).toBe("edited-files");
  -    expect(r.line).toContain("an uncommitted edit touches a file the update changes");
  +    expect(r.line).toContain("an uncommitted or ignored file is in the way of the update");
       expect(devTip(clone)).toBe(before);
       expect(read(clone, "src.txt")).toBe("working edit\n");
       expect(git(clone, "ls-files", "-s").out).toBe(index);
     });
  ```

