# Step 1 and Step 2 conditions: where each one lives now

Old text: Step 1 and Step 2 of the five phase workflows at commit `484b6f27`.

New places:

- `wf:N` is `.bkit/core/engine/commands/workflow/workflows.ts` line N. Other engine files are named the same way.
- `design:N`, `plan:N`, `build:N`, `debug:N` and `ship:N` are lines of `.bkit/core/workflows/bkit-{name}.md`.
- "All" means design, plan, build, debug and ship.

## Conditions, questions and stops

<!-- prettier-ignore -->
| Old condition, question or stop | Workflows | Place now |
| --- | --- | --- |
| Resolve the binary, repo facts and session folder | All | `design:134` (bare `repo info`), `wf:643` (owner and repo), `wf:649` (branch) |
| Fetch `origin/dev` first | All | `wf:637` (`--no-fetch` turns it off) |
| `BKIT_ADVISORY` non-null → emit it | All | `wf:659`, emitted by `design:154` |
| Write the session prompt verbatim to `prompt.md` | All | `design:139` |
| Hold the tracker team, project and site | All | `wf:663`, `design` held lines |
| Prompt names several issues → `Q1 — Issue` question, no status row, wait, re-read the answer file | All | `wf:745` (question), `wf:710` (answer), `design:157` |
| `Stop` answer → stop, never the Failure Path | All | `wf:720`, `design:158` |
| Nobody can be asked → the run stops | All | `wf:678` |
| Tracker not wired → log it and build the input from the prompt alone | All | `wf:738` |
| `ISSUE_ID` empty → recover it from the named FID or the branch suffix | All | `wf:763` |
| Branch and issue both absent → run issue-less, never create an issue | All | `wf:867`-`wf:872` |
| Branch suffix is not a slug → `Action needed — Branch name` | All | `wf:772` |
| Any other recovery exit → Failure Path | All | `wf` error handler (exit 3), `design:159` |
| No-issue warning once the FID is held | All | `wf:871`, `design:80` |
| Fetch the issue; skip when `ISSUE_ID` is empty | All | `wf:805`-`wf:807` |
| Issue read exits 80 → tracker MCP read into the session files | All | `wf:809` (`mcpStep` = `issue-fetch`), `design:146` |
| Blocker check; open blocker → Failure Path; skip when issue-less | build | `wf:821`-`wf:835` (exit 14), `build:469` |
| Blocker read exits 80 → tracker MCP read | build | `wf:826` (`mcpStep` = `blocked-by`), `build:454` |
| Resolve the FID, never from a leftover lock or the newest bucket | All | `wf:839` |
| Several logged FIDs → Failure Path naming `fids` | All | `wf:847`-`wf:850` (exit 4), `design:159` |
| Bare number → `Action needed — Issue reference`, re-read the answer file | All | `wf:852`-`wf:856` |
| No free FID or invalid FID → Failure Path | All | `wf:859`-`wf:864` |
| Take the workflow lock; live holder → tell the owner and stop with no label, comment or row | All | `wf:877`-`wf:881`, `design:158` |
| Lock error with no route → Failure Path | All | error handler (exit 3), `design:159` |
| Long-branch advisory | build | `wf:666`, `build:464` |
| Plan task caps | plan, build | `wf:665`, held lines |
| Parent design, workstreams and audit paths; no parent → `PARENT_FID` empty | plan | `wf:891` onwards, held line at `plan` Step 1 |
| Named branch: ambiguous or missing → `Q1 — Branch` with candidates, `Name another branch` and `Stop` | debug | `wf:779`-`wf:792` (`askBranch`), `debug:269` |
| A letter reply means that option | All asks | `wf:715`-`wf:722` |
| Named branch that does not exist stops a ship | ship | `wf:792` |
| `BRANCH` on `dev` or `main` → push mode LOCAL; else find the open PR | debug | `wf:909`-`wf:924` |
| PR probe exits 80 → `list_pull_requests` | debug | `wf:913`-`wf:917` (`mcpStep` = `prs-probe`), `debug:258` |
| Attempt, mode, budget, repro and gates; a resume keeps its attempt | debug | `wf:925` (`resolveDebugStartRoute`) |
| Detect the runtime worktrees mode | ship | `wf:938` |
| Repo preflight (advisory) | ship | `wf:939`-`wf:943` |
| Commit dirty core ledgers before the worktree, never push | design, plan, build | `wf:945` |
| Dirty or unpushed primary checkout is not a blocker; never stash or clean; branch off `origin/dev` | All | `worktrees.ts:2796` (`setupWorktreeForWorkflow`), which stashes and cleans nothing; `.agents/rules.md` § Destructive git |
| Create, resume or adopt the worktree | All | `wf:953` |
| Rebase conflict (exit 3) → rebase, then set up again; else Failure Path. Changed on purpose (plan, `Edge cases`; manager's answer Q3 A, 2027-01-01): a refused rebase now releases the lock inside `workflows start` and exits 3, so the Failure Path posts the failure comment and sets `bkit:failed`, but writes no `workflow-failed` row and no handover. Before, it wrote the row and, for build, the handover | All but ship | `wf:954`-`wf:973` |
| Ship of `dev` or `main` → print the refusal, release the lock, stop; line 1 is the no-issue warning | ship | `wf:975`-`wf:981`, `ship:176`, `ship:181` |
| `branchWarning` non-null → emit it | ship | `ship:175` |
| Any other setup exit → Failure Path | All | `wf:983`, `wf:986` |
| Open the run in the worktree | All | `wf:1007` (`openRun`) |
| Create the outbox | All | `wf:1029` |
| Record and assert the runtime row | All | `wf:1031`-`wf:1040` |
| Publish decision; coerced → warn; runs again on every resume | build | `wf:1051`, `build:463` |
| Write the phase label and board; skip when issue-less; failed write → tracker MCP | All | `wf:1053`-`wf:1068`, `design:161` |
| Post the Step 1 comment; failed post → tracker MCP | All | `wf:1105`, `design:161` |
| Comment fields (parent and audit links, draft mark; mode, push, budget and attempt) | plan, debug | `wf:1073`-`wf:1096` |
| A resumed ship posts no second comment | ship | `wf:1104` |
| Enter the worktree and check `pwd` | All | `design:165` |
| Language-server switch only with verified isolation; else text search | All | `wf:1119`, `design:168` |
| Resume point and build open decision | All | `wf:1120`, Resume bullet of each workflow |
| Record the start step | All | `design:175` |
| Keep `BRANCH` = `SHIP_BRANCH` for later steps | ship | `ship` Step 1 held lines |
| Step 2: drop the issue files when issue-less | All | `design:201` |
| Step 2: drop `--design` or `--audit` when empty | plan | `plan:204`-`plan:205` |
| Step 2: hold `newerThanPlan`; `converted` = true holds `CONVERTED` | build | `build:519` and the line above it |
| Debug CI-run resolution, its `Q1 — CI run` question, the headless route and the MCP fallback | debug | `debug:321`-`debug:361` (Step 2, unchanged) |
| Ship PR reconcile, probe, open, merged-on-entry route, CI check routes | ship | `ship:227`-`ship:314` (Step 2, unchanged) |
| Step 2 finish | All | `design:208`, `plan:214`, `build:522`, `debug:362`, `ship:316` |

## Gate boxes

<!-- prettier-ignore -->
| Old box | Workflows | Box now |
| --- | --- | --- |
| Mechanical checks passed (`steps gate`) | All | Gate 1, unchanged |
| Issue comment attempted; Issue resolved; Issue update attempted | All | Gate 1, unchanged |
| Parent FID extraction attempted; Audit report paths extracted | plan | Gate 1, unchanged |
| Long-branch advisory emitted; Blocker check attempted | build | Gate 1, unchanged |
| Push mode, attempt, debug mode and repro decided | debug | Gate 1, unchanged |
| Outbox created | ship | Gate 1, unchanged |
| Worktree ready (Gate 2) | design, plan, build, debug | Gate 1 "Worktree ready and run opened" |
| Runtime row written and asserted (Gate 2) | debug | Gate 1 |
| Mechanical checks passed (`steps finish`) | All | Gate 2, unchanged |
| Input file written | build | Gate 2; design, plan and debug gained it |
| Parent design and audit reports appended | plan | Gate 2, unchanged |
| Step 3 verdict, source and round restored | debug | Gate 2, unchanged |
| PR found or opened; Entry head read, PR CI checked | ship | Gate 2, unchanged |

## Gaps

None found. Every condition, question, approval and stop above has a place. Step 1 and Step 2 held no approval at `484b6f27`.

Two differences in behaviour, neither a lost condition:

- A start with a live lock now stops only when the holder's run has a status step, because `workflows start` opens the run itself and `locks.ts` reclaims a run with no step row. The old text took the lock before any run existed, which `locks.ts` also reclaims.
- When the label read fails, `workflows start` prints the fetched labels with the phase change applied, instead of asking the agent to read the labels again.
