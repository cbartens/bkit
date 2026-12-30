Verdict: PASS
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 14 commit on a HEAD moved by another commit — took the compare-and-swap way: under the index lock the new commit (SHA from the summary line of git) must have the read commit as parent, else git update-ref puts HEAD back and it is built again, at most 3 builds, then refused; a rows commit is also refused while MERGE_HEAD exists, because it would be a merge commit without the merged files; 5 tests added and seen red first, ledgers.test.ts 176 passed; why not prevent it: git commit reads its parent itself, and checking inside it needs replaced hook directories, while a commit built with commit-tree does not keep hooks and signing as git commit does; what remains: if update-ref is refused (a commit was made on top, or the ref is locked) the wrong commit stays in history, nothing else is changed, and the error names both commits and the restore commands; the wrong commit is HEAD for a moment and its post-commit hook has run; hooks run again on a rebuild; a process killed between the commit and the swap leaves the wrong commit (.bkit/core/engine/commands/workflow/ledgers.ts)
DONE — Gap 2: TASK 15 left-over dev record silences a feature-branch close — closeLocalDev uses activeRecord; test added for a build and a debug close, seen red first; workflows.test.ts 225 passed, the planned tests unchanged (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — checks: typecheck pass; bkit:generate exit 0 (graphify missing, capability register not rebuilt); bkit tests changed exit 0 (bkit:gate:changed, 6866 passed 8 skipped, then 697 passed; tmp/gap7-tests.log); bkit:gate:static exit 0; text ceiling ok, workflows 59156
