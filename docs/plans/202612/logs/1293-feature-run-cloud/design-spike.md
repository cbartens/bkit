Verdict: FAIL

<!-- verdict:end -->

# Design Spike

## Claims

The claims are ordered by blast radius, largest first. C2 to C6 and C14 were probed on this machine by this agent. C1 and C7 to C17 are the live parts of the review's `PoC Approach` and `Unknowns & Blockers`. The orchestrator ran those live tests itself, in the owner's chat and with the owner's approval. This agent did not start any cloud session and did not push to GitHub. C14 to C17 were added after the live results: C14 re-tests C5 in the clone shape the live Claude session had, and C15 to C17 split parts out of C7, C9 and C10 that the live tests answered differently.

<!-- prettier-ignore -->
| # | Claim a probe could disprove | Design elements that rest on it | Result |
| --- | --- | --- | --- |
| C1 | `claude --cloud "<task>"` starts a new cloud session with no terminal attached, and prints a session id that a program can read. | Host matrix Claude row, F2 steps 3 and 4, D17, Risks **Claude start probe** | `DISPROVEN` |
| C16 | A cloud session in the host's environment, as cloned and with no repo-specific setup, can pass the push checks that each step's push runs. | F3 step 2, F7, D9, D10, success criterion 3 (progress on the branch after every step) | `DISPROVEN` |
| C14 | C5's fix also works in the clone shape the live Claude session had: shallow, one branch, no `origin/dev`. | The review's fix for C4, F3 base rule, Data Model `manage-bound.baseSha` | `DISPROVEN` |
| C2 | After the fence (`manage-handover`) is pushed, the old cloud session can no longer push to `feat/{FID}`, even when it fetches and fast-forwards first. | Success criterion 5, edge case **A takeover while the cloud session is still alive**, D13, D-AS3, F5 step 3, F4 step 8 | `DISPROVEN` |
| C3 | A plain push from a clone that made a commit before fetching the fence is refused as non-fast-forward, and the engine's plain push reports the refusal. | D9, F3 step 3, component row **Engine pushes in the branch route** | `SETTLED` |
| C4 | In a full clone of `feat/{FID}` with no local `dev`, where the branch was cut from a local `dev` two commits ahead of `origin/dev`, `featureBase` measures from the commit the branch was cut from. | Every diff reader that runs in the cloud (`tests.ts`, `challenge.ts`, `review.ts`, `branches.ts`, `context.ts`), F3, Data Model `manage-bound.baseSha` | `DISPROVEN` |
| C5 | In a full clone that has `origin/dev`, pointing `refs/heads/dev` at the `baseSha` recorded in the `manage-bound` row makes `featureBase` return `baseSha`, so the range holds only the build's own work. | The review's fix for C4, Data Model `manage-bound.baseSha` | `SETTLED` |
| C6 | With today's `.husky/pre-push`, a code-carrying work-in-progress push of a `feat/*` branch with no open PR, whose last commit carries ` bkit [skip ci]`, passes every guard above the gate line without a block, keeps `MIN_PUSH=0`, and selects the full gate. So swapping only the final gate line (D10) is the one change needed for `bkit:gate:min`, and the checks above the gate line keep running. | F7, D10, component row `bkit ci wip-push` | `SETTLED` |
| C11 | Cursor Cloud Agents API v1 `POST /v1/agents` with `repos[0].startingRef=feat/{FID}`, `workOnCurrentBranch: true` and `autoCreatePR: false` pushes plain commits to that branch with bkit's hooks running, and the follow-up endpoint wakes it. | Host matrix Cursor row, D17, F7 | `DISPROVEN` |
| C7 | A Claude session started from a linked worktree on a pushed `feat/{FID}` works against GitHub: its `origin` is github.com, and its pushes reach `origin/feat/{FID}`. | Host matrix Claude row, F3, the review's OPTIONAL clone-source finding | `SETTLED` |
| C8 | The live Claude cloud clone has no `refs/heads/dev`, so C4 happens there as well. | F3 base rule, C4 and C5 | `SETTLED` |
| C9 | `.husky/` is installed in the Claude cloud, and the checks above the gate line plus `bkit:gate:min` finish inside the 10-minute command limit. | F7, D9, Risks **Command time limits** | `SETTLED` |
| C10 | `claude -p "<message>" --cloud <session-id> --output-format json` wakes an idle session and returns JSON that a program can read. | F4 step 8, D4, D5 | `SETTLED` |
| C17 | A woken Claude session reads an answer commit that was pushed from this machine. | F4 steps 7 and 8, D4 | `BLOCKED` |
| C15 | `claude --cloud` clones from GitHub without also uploading a bundle of the local repository. | Host matrix Claude row, the review's OPTIONAL clone-source finding | `BLOCKED` |
| C12 | `codex exec --cloud --json` prints a session id, can be pointed at `feat/{FID}` and push to it, and `codex exec resume --cloud <id>` continues it. | Host matrix Codex row (Not supported), D17 | `BLOCKED` |
| C13 | A woken Claude session that was reclaimed clones the branch tip again. | Risks **Session resume after a reclaim**, F4 step 10 | `BLOCKED` |

## Method

**Local probes by this agent (C2 to C6, C14, and the bundle part of C1).** Every probe ran on this machine (macOS, git, Node through the worktree's `node_modules/.bin/tsx`, Claude Code 2.1.358). The probe code is in `docs/plans/202612/logs/1293-feature-run-cloud/spike/`. Each script unsets `GIT_DIR`, `GIT_WORK_TREE`, `GIT_INDEX_FILE` and `GIT_COMMON_DIR`, sets `GIT_CONFIG_GLOBAL=/dev/null` and `GIT_CONFIG_NOSYSTEM=1`, and builds its repositories in a new `mktemp -d` folder under the session scratchpad, outside tracked source. A bare repository on disk stands in for GitHub, and a full `git clone --branch feat/{FID}` of it stands in for the cloud machine. All throwaway repositories and the strings dump were deleted afterwards (`rm -rf` of the scratch `spike1293` folder). After the probes, `git -C /Users/christian/Documents/GitHub/bkit config --get core.bare` printed `false`.

- **C4, C5:** `spike/p1-feature-base.sh` with `spike/fb.ts`. `fb.ts` imports the real `featureBase` and `defaultRange` from `.bkit/core/engine/commands/workflow/feature-base.ts` and calls them in the given checkout. The script pushes `A` to `origin/dev`, adds the unpushed `L1` and `L2` to local `dev`, cuts `feat/1234-probe` from `L2`, commits a `manage-bound` row with `baseSha` = `L2`, pushes, clones the branch as the cloud stand-in, and adds the build's own commit `W1`. It then runs `featureBase` in three cases: with no local `dev`, with `git branch dev origin/dev`, and after `git update-ref refs/heads/dev <baseSha read from the row>`. Command: `env -u GIT_DIR -u GIT_WORK_TREE sh .../spike/p1-feature-base.sh`.
- **C2, C3:** `spike/p2-fence.sh`. It builds a manager checkout (`here`) and two cloud clones: `stale` holds an unpushed commit when the fence lands, and `clean` pushed everything and is woken later. Pushes and fast-forwards use the real engine verbs `bkit branches push --mode=plain` and `bkit branches fast-forward --onto=origin/feat/1234-probe` (`tsx .bkit/core/engine/cli.ts`). Run 1 had no `.gitattributes`. Run 2 added bkit's own line `docs/plans/**/status.jsonl merge=union` (`.gitattributes:35`), because a hand merge in bkit uses it. Command: `env -u GIT_DIR -u GIT_WORK_TREE sh .../spike/p2-fence.sh`, once before that edit and once after it. Run 2's output was filtered with `grep -v` to drop the engine's per-field lines and git's `hint:` lines.
- **C6:** `spike/p3-pre-push.sh`. It makes a bare single-branch clone of bkit's local `dev` (hook blob `04436eaf9f7922acf1495577f71e616e4ef36d54`, the same in this worktree), cuts `feat/9999-probe`, pushes a bookkeeping commit, then makes the work-in-progress commit: one engine source line plus a `status.jsonl` row, with subject `chore(9999-probe): build-task-1 bkit [skip ci]`. It runs `bkit ci skip-token`, `bkit ci min-push --update=<remote>:<local>` and `bkit ci bookkeeping-push --from=<remote>` one by one. Then it runs the hook's own lines 81-528 verbatim, with git's real ref line on stdin and `$1 $2` = remote name and URL. Inside that run, the three `pnpm -s bkit ci` shape checks call the real engine. Every other `pnpm`, `node` and `bash` command (`bkit check`, the dependency audit, `bkit:check:dist`, `bkit:lint:workflows`, the graphify check, the tmp prune and the final `ci push-gate`) only prints `[probe] WOULD RUN:`, because this run's scope forbids a full gate and the `tests` lock. `gh` is real. V1: origin is a local path, so `gh pr list` fails, as the Claude cloud's GraphQL 403 does. V2: `GH_REPO=cbartens/bkit`, a read-only lookup that finds no open PR for the branch. Command: `env -u GIT_DIR -u GIT_WORK_TREE sh .../spike/p3-pre-push.sh`.
- **C14:** `spike/p1b-feature-base-shallow.sh`, using the same `fb.ts`. It builds the same history as `p1-feature-base.sh` (`A` on `origin/dev`, then the unpushed `L1` and `L2`, then `feat/1234-probe` with a `manage-bound` row). The cloud stand-in is `git clone --depth 2 --single-branch --branch feat/1234-probe file://.../remote.git`, so the clone is shallow, holds one branch and has no `origin/dev`, like the live Claude clone in C8. Cases: 4, `refs/heads/dev` = `baseSha`. 5, the same after `git fetch origin dev:refs/remotes/origin/dev`, the repair the orchestrator used before push 3 in C9. 6, the same with `refs/heads/dev` deleted. 7, after `git fetch --unshallow origin`, with `refs/heads/dev` = `baseSha` again. Command: `env -u GIT_DIR -u GIT_WORK_TREE sh .../spike/p1b-feature-base-shallow.sh`, run after deleting the scratch folder. The guard held its first write once, because this agent's working directory had moved, and the repeated call went through.
- **C1 (bundle part):** `claude --help`, and the installed bundle's printable strings: `LC_ALL=C grep -a -o -E '[[:print:]]{6,400}'` over the Mach-O at `~/.local/share/claude/versions/bundles/2.1.358@2e91923ba1d1.36056a15/claude.app/Contents/MacOS/claude` (339743312 bytes, 402551 lines), then `grep -n -- '--cloud'` (59 lines) and `grep -n -o -F` for each quoted string. `strings` refused the binary (`malformed object`). No cloud session was started.
**Live tests captured by the orchestrator (C1 live part, C7 to C13, C15 to C17).** The orchestrator ran these in the owner's chat after the owner approved one throwaway branch and one small session per host on `cbartens/bkit`. Each branch was cut from `origin/dev`: `feat/1293-spike-probe` (Claude), `feat/1293-spike-cursor` (Cursor) and `feat/1293-spike-codex` (Codex). Commit subjects ended in ` bkit [skip ci]`. There was no force-push and no `--no-verify`. The brief told each session to append a line to one file under this spike folder, commit, push to the same branch, and open no PR. The orchestrator then pushed one answer commit and sent one follow-up message. This agent read the orchestrator's raw captures as data: `claude-start.err`, `codex-start.out`, `codex-resume.out`, `cursor-create*.out`, `cursor-follow.out` and `cursor-repos*.out`, plus the vendor pages `cc-routines.md`, `cc-claude-code-on-the-web.md` and `cursor-api.md`. Results the orchestrator reported without a raw file are marked "orchestrator report" in § Evidence. Session, agent and thread ids, account names and URLs that name an account are left out of this file. The orchestrator holds them for archiving.

- **Claude:** `claude --cloud "<task>"` with stdin from `/dev/null`, output to a file. No pseudo-terminal was tried, by choice. The owner then started the session in their own terminal, from a linked worktree on `feat/1293-spike-probe`, in the `Default` cloud environment. The orchestrator pushed answer commits from this machine and sent `claude -p "<message>" --cloud <session-id> --output-format json` three times.
- **Cursor:** `POST /v1/agents` with `repos[0].startingRef=feat/1293-spike-cursor`, `workOnCurrentBranch: true` and `autoCreatePR: false`, run before and after the owner connected GitHub to Cursor, with `GET /v1/repositories` each time. Then one answer commit pushed from here, and `POST /v1/agents/{id}/runs`. The key was passed from the direnv environment without appearing in any output.
- **Codex:** `codex exec --cloud --json "<brief>"` with no terminal attached, then `codex exec resume --cloud --json <id> "<message>"`.
- **All three branches:** Actions runs and PRs were looked up by `owner:branch`, and each test branch was deleted afterwards (orchestrator report).
- **C13** was not tested. Neither was C15 (whether an upload happened alongside the GitHub clone), nor C17 on Claude.

## Evidence

No secret appeared in any output, so nothing is redacted.

**C4, C5** (`p1-feature-base.sh`, script `exit=0`):

```text
== here: local dev two ahead of origin/dev ==
rev-list --count origin/dev..dev: 2
baseSha (local dev tip at the cut): c61c073
== cloud clone refs ==
refs/heads/feat/1234-probe aa812ad
refs/remotes/origin/HEAD 8a5c9ee
refs/remotes/origin/dev 8a5c9ee
refs/remotes/origin/feat/1234-probe aa812ad
== case 1: no local dev ==
{"featureBase":"8a5c9eefc76cea218d8b4e5f843eae15ca1573f6","defaultRange":{"base":"origin/dev","range":"origin/dev...HEAD"},"logs":[]}
files in origin/dev...HEAD:
docs/plans/202612/logs/1234-probe/status.jsonl
landed1.txt
landed2.txt
own.txt
== case 2: local dev created from origin/dev (git branch dev origin/dev) ==
{"featureBase":"8a5c9eefc76cea218d8b4e5f843eae15ca1573f6","defaultRange":{"base":"origin/dev","range":"origin/dev...HEAD"},"logs":[]}
== case 3: refs/heads/dev pointed at the recorded baseSha ==
baseSha read from docs/plans/202612/logs/1234-probe/status.jsonl: c61c073
{"featureBase":"c61c073bc4782aeff78de3b90d187dab640b9f6f","defaultRange":{"base":"c61c073bc4782aeff78de3b90d187dab640b9f6f","range":"c61c073bc4782aeff78de3b90d187dab640b9f6f..HEAD"},"logs":[]}
featureBase == baseSha: yes
files in c61c073..HEAD:
docs/plans/202612/logs/1234-probe/status.jsonl
own.txt
origin/dev meeting point was: 8a5c9ee
```

**C2, C3, run 1** (`p2-fence.sh`, no `.gitattributes`, script `exit=0`; the stale clone's first push and the fence push both returned `pushed: true` and `exit=0`):

```text
== case A: stale clone, unpushed commit made before it fetched ==
-- git push origin feat/1234-probe
To /private/tmp/claude-501/s/733900925714/scratchpad/spike1293/p2.ER1R/remote.git
 ! [rejected]        feat/1234-probe -> feat/1234-probe (fetch first)
error: failed to push some refs to '/private/tmp/claude-501/s/733900925714/scratchpad/spike1293/p2.ER1R/remote.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally. This is usually caused by another repository pushing to
hint: the same ref. If you want to integrate the remote changes, use
hint: 'git pull' before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
exit=1
-- bkit branches push --mode=plain
[bkit-branches] git push origin feat/1234-probe failed: To /private/tmp/claude-501/s/733900925714/scratchpad/spike1293/p2.ER1R/remote.git
 ! [rejected]        feat/1234-probe -> feat/1234-probe (fetch first)
[...git's same error and hint lines...]
pushed: false
[...]
exit=8
-- bkit branches fast-forward --onto=origin/feat/1234-probe
[bkit-branches] local feat/1234-probe diverged from origin/feat/1234-probe — reconcile, then re-run
exit=22
-- git pull --no-rebase --no-edit, then plain push (an agent that merges by hand)
Auto-merging docs/plans/202612/logs/1234-probe/status.jsonl
CONFLICT (content): Merge conflict in docs/plans/202612/logs/1234-probe/status.jsonl
Automatic merge failed; fix conflicts and then commit the result.
pull exit=1
[bkit-branches] git push origin feat/1234-probe failed: [...] ! [rejected]        feat/1234-probe -> feat/1234-probe (non-fast-forward)
[...]
exit=8
remote tip after case A: 35ee558 chore(1234-probe): handover silent bkit [skip ci]
== case B: clean clone woken after the fence ==
[bkit-branches] fast-forwarded onto origin/feat/1234-probe (35ee5587f315)
moved: true
head: 35ee5587f3159e0be2ba29d505bccce28fe5302e
exit=0
fence row in the clean clone's file: 1
[bkit-branches] pushed feat/1234-probe
lockHolder: null
pushed: true
ref: feat/1234-probe
sha: 63e75089e86d625ee990454f2d1e6249dfe7b69c
forced: false
[...]
exit=0
== remote branch log ==
63e7508 chore(1234-probe): build-task-3 bkit [skip ci]
35ee558 chore(1234-probe): handover silent bkit [skip ci]
cc66a74 chore(1234-probe): build-task-1 bkit [skip ci]
e0c9740 chore(1234-probe): bind bkit [skip ci]
92a1d31 A
```

`[...]` marks lines cut from this copy. They repeat git's error and hint text, or they are the engine's per-field output (`lockHolder: null`, `ref: null`, `sha: null`, `forced: false`, `skipped: null`, `prNumber: null`, `replayed: false`, `mergedDev: false`).

**C2, run 2** (with bkit's `docs/plans/**/status.jsonl merge=union` line, filtered as stated in § Method):

```text
== case A: stale clone, unpushed commit made before it fetched ==
-- git push origin feat/1234-probe
To /private/tmp/claude-501/s/733900925714/scratchpad/spike1293/p2.QEz6/remote.git
 ! [rejected]        feat/1234-probe -> feat/1234-probe (fetch first)
error: failed to push some refs to '/private/tmp/claude-501/s/733900925714/scratchpad/spike1293/p2.QEz6/remote.git'
exit=1
-- bkit branches push --mode=plain
[bkit-branches] git push origin feat/1234-probe failed: To /private/tmp/claude-501/s/733900925714/scratchpad/spike1293/p2.QEz6/remote.git
 ! [rejected]        feat/1234-probe -> feat/1234-probe (fetch first)
error: failed to push some refs to '/private/tmp/claude-501/s/733900925714/scratchpad/spike1293/p2.QEz6/remote.git'
pushed: false
exit=8
-- bkit branches fast-forward --onto=origin/feat/1234-probe
[bkit-branches] local feat/1234-probe diverged from origin/feat/1234-probe — reconcile, then re-run
exit=22
-- git pull --no-rebase --no-edit, then plain push (an agent that merges by hand)
Auto-merging docs/plans/202612/logs/1234-probe/status.jsonl
pull exit=0
[bkit-branches] pushed feat/1234-probe
pushed: true
exit=0
remote tip after case A: 36b1618 Merge branch 'feat/1234-probe' of /private/tmp/claude-501/s/733900925714/scratchpad/spike1293/p2.QEz6/remote into feat/1234-probe
== case B: clean clone woken after the fence ==
[bkit-branches] fast-forwarded onto origin/feat/1234-probe (36b161825791)
exit=0
fence row in the clean clone's file: 1
[bkit-branches] pushed feat/1234-probe
pushed: true
exit=0
== remote branch log ==
d8a8872 chore(1234-probe): build-task-3 bkit [skip ci]
36b1618 Merge branch 'feat/1234-probe' of /private/tmp/claude-501/s/733900925714/scratchpad/spike1293/p2.QEz6/remote into feat/1234-probe
12be639 chore(1234-probe): build-task-2 bkit [skip ci]
ed8efe8 chore(1234-probe): handover silent bkit [skip ci]
3231107 chore(1234-probe): build-task-1 bkit [skip ci]
e524525 chore(1234-probe): bind bkit [skip ci]
54fdb5e A
```

**C6** (`p3-pre-push.sh`, script `exit=0`):

```text
hook blob in clone: 04436eaf9f7922acf1495577f71e616e4ef36d54
pushed files: .bkit/core/engine/commands/workflow/feature-base.ts docs/plans/202612/logs/9999-probe/status.jsonl 
== engine shape checks, one by one ==
bkit ci skip-token: exit 0
minPush: false
reason: outside
changed: 2
outside:
  - .bkit/core/engine/commands/workflow/feature-base.ts
[...22 pathspec lines...]
[bkit-ci] push is not covered by minimum paths or verified full-gate proof
bkit ci min-push --update=...: exit 1
[bkit-ci] 1 changed file(s) outside the bookkeeping allow-list (first: .bkit/core/engine/commands/workflow/feature-base.ts)
bookkeepingPush: false
reason: outside
branch: feat/9999-probe
from: 87985ae0afa4b71cffe93774a93fe818c9256d4b
to: HEAD
outside:
  - .bkit/core/engine/commands/workflow/feature-base.ts
bkit ci bookkeeping-push --from=...: exit 1
== hook run V1: gh cannot answer (origin is a local path; the cloud proxy's GraphQL 403 behaves the same) ==
[bkit-ci] push is not covered by minimum paths or verified full-gate proof
[pre-push] WARN: PR conflict check skipped — gh pr list failed (offline, or gh not signed in), so whether 'feat/9999-probe' has an open PR that conflicts is unknown.
[probe] WOULD RUN: pnpm bkit check
[probe] WOULD RUN: node scripts/ci/bkit-check-dependency-audit.mjs
[probe] WOULD RUN: pnpm bkit:check:dist --ref=7226d6dcb7cbce4f4e2a9ca84702344d29b6c173
[probe] WOULD RUN: pnpm bkit:lint:workflows
[pre-push] WARNING: docs/capabilities.md was NOT checked — gh pr list failed (offline, or gh not signed in), so whether 'feat/9999-probe' has an open PR is unknown.
[pre-push]    If a PR is open, CI's Check Capability Register fails it on a stale register; run
[pre-push]    pnpm bkit:graph:refresh, commit, and push again.
[pre-push] NOTE: docs/capabilities.md last changed in 66d8b1548; 4 source files changed since.
[pre-push]       Refresh when convenient:  pnpm bkit:graph:refresh
[pre-push]       Not a gate on this branch until it has an open PR into dev; a push to dev is blocked until it is current.
[probe] WOULD RUN: node scripts/cleanup/bkit-tmp-prune.mjs --days=7
[probe] BRANCH=feat/9999-probe IS_REVERT=0 PR_LOOKUP=gh pr list failed (offline, or gh not signed in) OPEN_PR= MIN_PUSH=0 PUSH_DEV_SHA=
[probe] WOULD RUN: pnpm -s bkit ci push-gate --gate=bkit:gate:static-unit-integration
[probe] reached the end of the gate line block
segment exit=0
== hook run V2: gh answers for cbartens/bkit (GH_REPO), no open PR for feat/9999-probe ==
[bkit-ci] push is not covered by minimum paths or verified full-gate proof
[probe] WOULD RUN: pnpm bkit check
[probe] WOULD RUN: node scripts/ci/bkit-check-dependency-audit.mjs
[probe] WOULD RUN: pnpm bkit:check:dist --ref=7226d6dcb7cbce4f4e2a9ca84702344d29b6c173
[probe] WOULD RUN: pnpm bkit:lint:workflows
[pre-push] NOTE: docs/capabilities.md last changed in 66d8b1548; 4 source files changed since.
[pre-push]       Refresh when convenient:  pnpm bkit:graph:refresh
[pre-push]       Not a gate on this branch until it has an open PR into dev; a push to dev is blocked until it is current.
[probe] WOULD RUN: node scripts/cleanup/bkit-tmp-prune.mjs --days=7
[probe] BRANCH=feat/9999-probe IS_REVERT=0 PR_LOOKUP=ok OPEN_PR= MIN_PUSH=0 PUSH_DEV_SHA=
[probe] WOULD RUN: pnpm -s bkit ci push-gate --gate=bkit:gate:static-unit-integration
[probe] reached the end of the gate line block
segment exit=0
```

Neither run printed the hook's `BLOCKED: HEAD on '...' carries a CI-suppressing token` line. `skip-token` exited 0, but `OPEN_PR` was empty, so the guard let the push through without a message in both runs. `MIN_PUSH=0` kept the `bkit:check:dist` and `bkit:lint:workflows` lines. In V1 the capability-register check did not run and printed a warning instead. The commands marked `WOULD RUN` were not executed, so whether they pass, and how long they take, was not measured.

**C1** (`claude --version`: `2.1.358 (Claude Code)`). `claude --help`, word for word:

```text
  --bg, --background                    Start the session in the background and
                                        return immediately. Prints the id that
                                        `claude attach`, `logs`, `stop` and `rm`
                                        take; `claude agents` lists them. With
                                        --resume <session-id>, continues that
--
  --cloud [description|session_id|url]  Create a cloud session with the given
                                        description, or attach to an existing
                                        one by session ID or claude.ai/code URL
--
  --output-format <format>              Output format (only works with --print):
                                        "text" (default), "json" (single
                                        result), or "stream-json" (realtime
                                        streaming) (choices: "text", "json",
                                        "stream-json")
```

Bundle strings, word for word, with their line numbers in the dump. Adjacent strings are run together where the bundle stores them that way:

```text
223619: Without an interactive terminal, --cloud can only send the prompt to an existing cloud session: pass its ID (session_... or cse_...) or its claude.ai/code URL. To start a new cloud session, run in an interactive terminal.
193413: With --print, --cloud sends the prompt to an existing cloud session: pass its ID (session_... or cse_...) or its claude.ai/code URL. To start a new cloud session from a description instead, drop --print.
193419: Usage: claude --cloud "your task description" is interactive only: drop --print, or drop  cannot be combined with --print.
193406-193409: Error: a program can't drive a cloud session if another Claude Code session started it or opened its terminal. [...] Start it from a terminal that you opened yourself.
207585: --bg and --cloud can't be combined. Use `claude --cloud '<task>'` directly to start a cloud session.
207585: Use `claude -p '<task>' --environment <id>` directly to start a session on the environment.
192279: Branch, tag, or SHA to check out in the session; defaults to your current branch. Requires --cloud or --environment.
217848: Error: headless --cloud reads the SDK host messages from stdin as stream-json; stdin is a terminal here.
217876: this cloud session runs unattended (claude -p --cloud): there is no one to askcloud-print-initialize
217879: s, before the cloud session was createdfrom_lookupthe session's events could not be readError: claude -p --cloud needs a task: pass it as the prompt, as --cloud's value, or on stdin.
```

`claude --help` lists `--environment <environment_id>` as `Create a new cloud session that runs on the given self-hosted environment (ccpool_...).` It does not list the flag behind string 192279 (`--ref` in the bundle's errors `Error: --ref requires a non-empty branch, tag, or SHA`).

**C14** (`p1b-feature-base-shallow.sh`, script `exit=0`):

```text
is-shallow: true
refs/heads/feat/1234-probe 93195a0
refs/remotes/origin/feat/1234-probe 179a033
baseSha present: yes
== case 4: shallow, no origin/dev, refs/heads/dev = baseSha ==
{"featureBase":"origin/dev","defaultRange":{"base":"origin/dev","range":"origin/dev...HEAD"},"logs":[]}
git diff --name-only origin/dev...HEAD:
fatal: ambiguous argument 'origin/dev...HEAD': unknown revision or path not in the working tree.
Use '--' to separate paths from revisions, like this:
'git <command> [<revision>...] -- [<file>...]'
exit=128
== case 5: same clone after git fetch origin dev:refs/remotes/origin/dev ==
fetch exit=0
{"featureBase":"origin/dev","defaultRange":{"base":"origin/dev","range":"origin/dev...HEAD"},"logs":[]}
git diff --name-only origin/dev...HEAD:
fatal: origin/dev...HEAD: no merge base
exit=128
== case 6: the same with refs/heads/dev deleted ==
{"featureBase":"origin/dev","defaultRange":{"base":"origin/dev","range":"origin/dev...HEAD"},"logs":[]}
== case 7: git fetch --unshallow, then refs/heads/dev = baseSha ==
unshallow exit=0
{"featureBase":"90bf96bf54abce82deef47b70b70ea1cb750868c","defaultRange":{"base":"90bf96bf54abce82deef47b70b70ea1cb750868c","range":"90bf96bf54abce82deef47b70b70ea1cb750868c..HEAD"},"logs":[]}
git diff --name-only 90bf96b..HEAD:
docs/plans/202612/logs/1234-probe/status.jsonl
own.txt
baseSha=90bf96b
```

An earlier run of the same script, without the case 5 diff line and without case 7, printed the same `featureBase` lines for cases 4 to 6.

**C1, live** (captured by the orchestrator; `claude-start.err` word for word; `claude-start.out` is empty, 0 bytes):

```text
Error: --cloud requires an interactive terminal.
Non-interactive runs (piped stdout, --init-only, --sdk-url) run locally and would silently ignore --cloud. Drop --cloud, or run in an interactive terminal.
To start a session in a self-hosted environment from a script, run: `claude -p "task" --environment <ccpool_...>`
```

Orchestrator report: exit 1 after 1 s, and no session was created. When the owner started the session in their own terminal, it printed "Created cloud session", a claude.ai/code URL that holds the session id, and "Resume with: claude --teleport <id>". The desktop app's own session starter refused, because the owner was using Remote Control.

**Claude unattended route from the docs only, not tested** (`cc-routines.md`, word for word):

- "Cloud scheduled tasks in Claude Code, which this page covers, are in research preview, including on Enterprise plans. Their behavior, limits, and API surface may change."
- The `/fire` example sends `-H "anthropic-beta: experimental-cc-routine-2026-04-01"` to `https://api.anthropic.com/v1/claude_code/routines/trig_01ABCDEFGHJKLMNOPQRSTUVW/fire`. Its response holds `"claude_code_session_id"` and `"claude_code_session_url"`.
- "It arrives wrapped in a `<routine-fire-payload>` block that labels it as untrusted data and tells Claude not to follow instructions inside it unless the routine's own prompt says to."
- "Claude starts from the repository's default branch unless your prompt specifies otherwise."
- "Claude pushes its work to a branch prefixed with `claude/` unless your prompt directs it to push to another branch."
- Rate-limit table: "| **Run now**, API fires, and setting a one-off task to run again | 30 per hour | Each scheduled task, one count shared by all three |" and "| API fires | 100 per hour | Your account, counted separately from **Run now** |".
- "The `/fire` endpoint is available to claude.ai users only and is not part of the Claude Platform API surface."

**C7, C8** (orchestrator report). The session's commits reached `origin/feat/1293-spike-probe` directly, and its `origin` was github.com. `git rev-parse --is-shallow-repository` printed `true`. The session started on a branch the host made, `claude/connectivity-test-probe-1nkcag`. Its refs were only that branch and `feat/1293-spike-probe`, local and remote: no local `dev`, no `origin/dev` and no `origin/main`. The host's branch never appeared on GitHub. Whether a bundle was uploaded as well was not checked (C15). `cc-claude-code-on-the-web.md` says: "The cloud VM clones your current directory's GitHub remote at your current branch, so push first if you have local commits."

**C9, C16** (orchestrator report). husky hooks, bkit and bkit's guards were active in the session.

- Push 1 failed: `vale` is not installed in the `Default` environment (`bkit ci prose` exit 6).
- Push 2 had vale 3.26.0 installed from the repo's pinned recipe. On a docs-only push it ran `bkit:gate:static-unit-integration`, and failed after 88 s on prose.
- Push 3 came after `git fetch origin dev:refs/remotes/origin/dev`. It ran `bkit:gate:min`, and failed after 75 s on the same prose errors.
- Push 4 used write-good v0.4.1. It passed `bkit:gate:min` in 100 s, and the remote moved `dfccf55..97801fc`.
- **Why push 2 ran the full gate.** `minPushUpdates` (`.bkit/core/engine/commands/ci/ci.ts:818-860`) needs a base from `pushBase`. With neither `origin/dev` nor `origin/main` in the clone, the push is not a min push. In that function, `const base = pushBase(cwd, newSha);` is followed by `} else unknown = true;` when the whole-branch check has no result.
- **Why prose failed.** In the cloud, `vale sync` got a 403 when reading the write-good release list, so it installed the newest rules. On this machine it picks v0.4.1. The cloud run gave 3 errors and 4494 warnings, all in files the push did not touch. With v0.4.1 it passed. `.vale.ini` line 5 reads `Packages = write-good`, with no version.
- **gh in the cloud.** `gh pr list` failed, so the hook's PR lookup and the capability-register check printed warnings only, as in C6's V1 run.
- **Stop hook.** When the session ended a turn with unpushed commits, a host stop hook told it: "There are 2 unpushed commit(s) on branch ... Please push these changes to the remote repository". The guard's hold-once also fired for the branch switch and for each push.

**C10, C17** (orchestrator report). `claude -p "<message>" --cloud <id> --output-format json` returned `{"ok":true,"session_id":...,"url":...}` in 2 s, with exit 0, three times, and woke the idle session each time. Whether the woken Claude session read a pushed answer commit was not tested. From the desktop app, the orchestrator could read the session's messages, including why a push failed. Whether the CLI can read them is not established.

**C11, Cursor** (captured by the orchestrator; responses word for word, agent and run ids replaced by `<agent-id>` / `<run-id>`):

```text
cursor-repos.out:   {"items":[]}            HTTP 200
cursor-create.out:  {"error":{"code":"validation_error","message":"Failed to verify existence of branch 'feat/1293-spike-cursor' in repository cbartens/bkit. Please ensure the branch name is correct."}}  HTTP 400
cursor-create2.out: (same body)  HTTP 400
cursor-repos2.out:  {"items":[{"url":"https://github.com/cbartens/bkit"}]}  HTTP 200
cursor-create3.out: {"agent":{"id":"<agent-id>","status":"ACTIVE","env":{"type":"cloud"},"repos":[{"url":"https://github.com/cbartens/bkit","startingRef":"feat/1293-spike-cursor"}],"workOnCurrentBranch":true,"autoCreatePR":false,"openAsCursorGithubApp":false,"url":"https://cursor.com/agents/<agent-id>","createdAt":"2026-12-26T11:33:30.041Z","updatedAt":"2026-12-26T11:33:30.315Z","latestRunId":"<run-id>"},"run":{"id":"<run-id>","agentId":"<agent-id>","status":"CREATING","createdAt":"2026-12-26T11:33:30.041Z","updatedAt":"2026-12-26T11:33:30.041Z"}}  HTTP 201
cursor-follow.out:  {"run":{"id":"<run-id-2>","agentId":"<agent-id>","status":"CREATING","createdAt":"2026-12-26T11:38:26.031Z","updatedAt":"2026-12-26T11:38:26.031Z"}}  HTTP 201
```

Orchestrator report:

- The 201 create came after the owner connected GitHub to Cursor.
- The agent committed and pushed to `feat/1293-spike-cursor` in 72 s, and no other branch appeared.
- The follow-up fast-forwarded onto an answer commit pushed from here, quoted the commit, and pushed, in 36 s.
- Its clone had `origin/dev` and `origin/main`, and a local `main` but no local `dev`.
- It had no husky hook, no `node_modules/.bin/bkit` and no `vale`, and ran Node v22.24.0. The repo's `.cursor/environment.json` and Dockerfile were not applied, and `GET /v1/environments` returned an empty list. So no pre-push check ran. bkit's agent guard did hold each push once.

**C12, Codex** (captured by the orchestrator; `codex-start.out` and `codex-resume.out`, the JSON lines that hold the facts, word for word, with the thread id replaced by `<thread-id>` and the GitHub login in the refusal replaced by `<login>`):

```text
{"type":"thread.started","thread_id":"<thread-id>"}
{"type":"item.completed","item":{"id":"item_1","type":"agent_message","text":"The repository is already present on `work`. The requested branch has no local ref, so I’ll fetch just that branch from `origin` for checkout.","phase":"commentary"}}
{"type":"item.completed","item":{"id":"item_3","type":"agent_message","text":"Appended both lines and committed only the requested file. The push was refused. Stopped without retrying.\n\n```text\nremote: Permission to cbartens/bkit.git denied to <login>.\nfatal: unable to access 'https://github.com/cbartens/bkit.git/': The requested URL returned error: 403\n```\n\n- Commit ID: `814bf0945260607072c27af673265c9ea29dfece`\n- Starting folder: `/workspace/cbartens/bkit`\n- Starting branch: `work`","phase":"final_answer"}}
--- resume ---
{"type":"thread.started","thread_id":"<thread-id>"}
{"type":"item.completed","item":{"id":"item_1","type":"agent_message","text":"1. Earlier commit: `814bf0945260607072c27af673265c9ea29dfece`\n2. Still in workspace: Yes (`814bf0945`)\n3. Remote tip after fetch: `06f5d9a423ba2512ca7331b6a2aee2c506f11e38`","phase":"final_answer"}}
```

Both `codex-start.err` and `codex-resume.err` printed: "warning: Untrusted project-local configuration is disabled. Run `codex exec --trust` to allow project configuration and MCP servers for this and future chats in the project, including MCP commands outside the sandbox." and "Reading additional input from stdin. Close stdin to start the turn." Orchestrator report: no `--env` was needed, the start finished in 156 s, and the resume answered in 22 s. Whether hooks ran is not known.

**CI and PRs** (orchestrator report): all three branches had 0 Actions runs and 0 PRs, checked by `owner:branch`.

**Antigravity and OpenCode rows (no probe; the coordinator's note, checked for Antigravity only).** The WebFetch of https://antigravity.google/docs/remote-agents returned this fragment as the page's wording: "Print mode (`--print`) and `--conversation-path`". The tool's summary places it under the page's "Current limitations", among features "that aren't available in `--remote-agent` sessions yet". That surrounding sentence is the tool's summary, not a verbatim quote. The OpenCode row was not checked in this run. It stays as the design cites it (https://opencode.ai/docs/cli).

## Design Impact

- **C1 invalidates the host matrix's Claude start (`claude --cloud "<task>"` from `.worktrees/{FID}`), F2 step 3 on Claude, and D17's "Claude ... supported, pending its probe".** With stdin from `/dev/null`, the start exits 1 with "Error: --cloud requires an interactive terminal." and creates no session.
  - The design's own fallback applies: the Claude row becomes "not startable unattended", and Claude managers get the Q9 warning.
  - The evidence supports no tested replacement. The candidates are:
    - A saved cloud scheduled task fired through `POST .../v1/claude_code/routines/<trigger>/fire`. Docs only. It is a research preview behind `experimental-cc-routine-2026-04-01`. The owner sets up the task and its token on the web. Fire text arrives marked untrusted, so the saved prompt must opt in to it. The session starts from the default branch, and pushes to a `claude/` branch unless the prompt names another. API fires are limited to 30 per hour per task and 100 per hour per account.
    - A start under a pseudo-terminal. Not tried.
    - `claude -p "task" --environment <ccpool_...>`, which needs a self-hosted environment and is a different design.
  - Wake and stop are unaffected: C10 shows that `-p --cloud <id> --output-format json` works on a session that already exists.
- **C16 invalidates the assumption under F3 step 2, F7, D9 and D10 that a step push from the host's environment passes as cloned.** In the Claude `Default` environment, push 1 failed because `vale` is missing (`bkit ci prose` exit 6). Push 2 ran the full gate, because the clone has no `origin/dev` or `origin/main`, so `pushBase` finds no base. Pushes 2 and 3 failed prose, because `.vale.ini`'s unversioned `Packages = write-good` installed the newest rules after a 403 on the release list. Only push 4, after three hand repairs, passed (`bkit:gate:min` in 100 s). The evidence supports these changes:
  - Each host's environment must be set up before a cloud build starts: vale and the pinned tools installed, and the vale packages pinned to a version (for example `write-good` v0.4.1, the version that passed).
  - The branch route fetches `origin/dev` (and unshallows, per C14) before the first step push.
  - F1 gets a run-start check that the host environment is set up, with the fix inline.
  - Otherwise every step push is a red push, and D9 turns each one into "the next push carries it" until a pause or close push fails the step.
- **C14 limits C5's fix to clones that have `origin/dev` and enough history.** In the live Claude clone shape (shallow, one branch, no `origin/dev`), `featureBase` returned the bare name `origin/dev` whatever local `dev` pointed at (cases 4 and 6). `git diff origin/dev...HEAD` then failed with `fatal: ambiguous argument 'origin/dev...HEAD'`. After `git fetch origin dev:refs/remotes/origin/dev`, it failed with `fatal: origin/dev...HEAD: no merge base`. Only after `git fetch --unshallow origin` did `refs/heads/dev` = `baseSha` give `featureBase` = `baseSha` (case 7). The evidence supports this base rule for F3: the branch route fetches `origin/dev`, unshallows the clone, and then points `refs/heads/dev` at the binding's `baseSha`. Having `featureBase` read `baseSha` directly was not probed.
- **C11 invalidates the Cursor row's "Hooks run there: Yes" for git hooks, and with it F7 on Cursor.** The Cursor agent pushed to the named branch, and its follow-up worked. But its clone had no husky hook, no bkit binary and no `vale`. The repo's `.cursor/environment.json` and Dockerfile were not applied, and `GET /v1/environments` was empty. So step pushes from Cursor reach GitHub with no pre-push check at all. Only bkit's agent guard ran. The evidence supports:
  - A Cursor environment that installs dependencies and husky before a Cursor build counts as supported.
  - The owner connecting GitHub to Cursor first, as a run-start prerequisite. Before that, `GET /v1/repositories` returned `{"items":[]}` and the create returned 400 "Failed to verify existence of branch".
  - The design already moved Cursor to the API (the review's OPTIONAL finding). C11 confirms `POST /v1/agents/{id}/runs` as the wake.
- **C8 changes F3 step 1 on Claude.** The live session started on a branch the host made, `claude/connectivity-test-probe-1nkcag`, not on `feat/{FID}`, so "adopts the cloned `feat/{FID}` in place" does not hold as written. The branch route must check out `feat/{FID}` (the clone held it, locally and as a remote branch) before its first step.
- **C2 (fence) invalidates success criterion 5's "the old cloud session can no longer push to that branch", the takeover edge case's "only one writer remains", D13 and D-AS3, as far as git alone enforces them.**
  - A clone that pushed everything and is woken after the fence fast-forwards onto it with the design's own resume step (`bkit branches fast-forward`, exit 0, `moved: true`), and its next `bkit branches push --mode=plain` succeeds on top of the fence (`63e7508` on `35ee558`).
  - A clone that holds an unpushed commit is refused at first. But one `git pull --no-rebase` merges cleanly under bkit's `merge=union` line for `status.jsonl`, and the following plain push succeeds (`36b1618`).
  - The evidence supports this instead: the fence row must stop the session through the engine, not through git. On a non-`LOCAL` runtime, a `manage-handover` row in the fetched branch is a terminal stop for the branch route. The resolver checks for it, and so does every branch-route push and resume fast-forward, which exit with their own code and never fall back to `pr`.
  - The non-fast-forward refusal still blocks a session that never fetches (C3), so the fence push stays useful. It no longer carries the "one writer" guarantee by itself.
  - The live Claude host makes this worse. Its stop hook told a session that ended a turn with unpushed commits to "Please push these changes to the remote repository". A fenced session that holds unpushed work is therefore pushed toward the `git pull` and push path of C2 case A.
- **C3 shows that F3 step 3's "distinct code" for a fenced push does not exist yet.** Both refusals (`fetch first` and `non-fast-forward`) left `bkit branches push --mode=plain` with `exit=8`, the same code as every other push failure. F3 step 3 needs the new code the review named. The engine can tell a refusal apart by git's `[rejected]` line with `(fetch first)` or `(non-fast-forward)`.
- **C4 invalidates the unstated assumption that `featureBase` works unchanged in the cloud clone (F3, the readers named in the review).** With no local `dev`, and also with a `dev` made from `origin/dev`, `featureBase` returned the `origin/dev` meeting point `8a5c9ee`, and the range held `landed1.txt` and `landed2.txt`, two other builds' unpushed landings. In a full clone with `origin/dev`, C5's fix works. The Cursor clone had `origin/dev`, but whether it was shallow was not reported. In the full clone, pointing `refs/heads/dev` at the binding's `baseSha` gave `featureBase` = `c61c073` (= `baseSha`), and the range held only `own.txt` and the status row. The live Claude clone needs the fuller rule from C14. Either way, `baseSha` gets a reader.

## Unsettled

This agent did not run the live tests. Its contract forbids `git push`, and an approval relayed through another agent does not count as the owner's consent to this agent. The orchestrator ran them itself, with the owner's approval, and § Evidence labels each result as captured by the orchestrator.

- **C17, a woken Claude session reads a pushed answer (`BLOCKED`).** Needs one Claude session that is woken after an answer commit is pushed, and that quotes the commit. The Cursor follow-up did exactly this (C11). C2 case B shows the git side, a fast-forward onto a pushed commit, working with bkit's own verb. Risk: low. If it fails, D4's "the branch holds the answer" still holds for a replacement session.
- **C15, upload alongside the GitHub clone (`BLOCKED`).** Needs a check of whether `claude --cloud` uploaded a bundle as well as cloning, for example the start output or `CCR_FORCE_BUNDLE` behaviour, on a repository with the Claude GitHub App installed. Risk: an upload would send what the local repository holds across all branches, plus uncommitted tracked changes (`cc-claude-code-on-the-web.md`: "the bundle includes your repository history across all branches, plus uncommitted changes to tracked files"). That includes unpushed `dev` landings.
- **C12, Codex (`BLOCKED`).** The JSON start printed `thread.started` with a `thread_id`, needed no `--env`, and the resume worked with the earlier commit still in the workspace. But the push was refused with a 403 ("Permission to cbartens/bkit.git denied to `<login>`"). Whether that is a platform limit or the access Codex's GitHub connection was given was not established, and whether hooks ran is not known. Settling it needs Codex's GitHub access with push rights, which was not approved. Risk: none to the design as written, which keeps Codex unsupported (D17). The row can now name a sourced reason: the session starts on `work`, needs to be told which branch to fetch, and could not push in this test.
- **C13, resume after a reclaim (`BLOCKED`).** Needs a live session left idle until the host reclaims it. Risk: time only, because F3 and F4 fast-forward onto the branch first. That holds only once C2's engine stop exists.
- **Claude start routes other than `--cloud`.** The scheduled-task `/fire` route, a pseudo-terminal start and the self-hosted `--environment` route were not tested. Each would need its own probe before the Claude row can say "supported" again.
- **Antigravity and OpenCode.** No probe. They are recorded from the coordinator's note and the Antigravity page fragment in § Evidence, as sourced "no equivalent" rows.

Not probed, and not part of the named unknowns: the review's blockers (#924, #936, #937, #938, #1073, #1300) and the missing `inbox.jsonl` owner.

## Verdict Reasoning

`FAIL`, because six claims are `DISPROVEN` by captured output: C1, C16, C14, C11, C2 and C4.

- **C1:** Claude cannot start a cloud session without a terminal. The start exits 1 with "Error: --cloud requires an interactive terminal." and creates no session.
- **C16:** in the Claude `Default` environment, the step push failed three times (vale missing; no `origin/dev`, so the full gate; drifted write-good rules). It passed `bkit:gate:min` in 100 s only after three hand repairs.
- **C14:** in the live Claude clone shape (shallow, no `origin/dev`), pointing local `dev` at `baseSha` changes nothing. `featureBase` stays `origin/dev` until the clone fetches `origin/dev` and unshallows.
- **C11:** Cursor pushes to the named branch and takes follow-ups, but no pre-push check runs in its clone, because the repo's environment was not applied.
- **C2:** the fence alone does not stop a session that fetches. A woken session fast-forwarded onto the fence and pushed on top of it. A stale one did the same after one `git pull`. Claude's stop hook prompts exactly that push.
- **C4:** in a clone with no local `dev`, the build's diff takes in other builds' unpushed landings.

**What this means for the design.** The core idea, the branch as the record, survives. C3, C5 (in a full clone), C6, C7, C8, C9 and C10 held: plain pushes reach the named branch, the wake works, hooks run on Claude, and `bkit:gate:min` fits the time limit once the environment is right. But both hosts the design calls "supported" fail a load-bearing part today:

- Claude cannot be started from a script through `--cloud`.
- Cursor pushes with no gate.

Neither has a tested replacement. So the design needs these edits before planning:

- A Claude start route that has been probed, or the Claude row downgraded to "not startable unattended".
- A per-host environment setup step with a run-start check: pinned vale packages, vale, husky and bkit installed, and `origin/dev` fetched with the clone unshallowed.
- The fuller base rule from C14.
- An engine stop on the `manage-handover` row, plus a distinct exit code for a refused push.
- Checking out `feat/{FID}` on Claude, where the session starts on a host-made branch.

C12, C13, C15 and C17 stay `BLOCKED` (§ Unsettled).
