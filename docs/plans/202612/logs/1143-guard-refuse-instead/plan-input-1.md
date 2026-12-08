## Session Prompt — this run's, newer than everything below

#1143 publish=false

## Issue description — oldest

### Problem

The shell guard (the hook that checks every shell command an agent runs) and the hosts' permission files ask the owner before many commands. In Claude an ask rule wins over auto mode and over every allow rule, so the run stops until a person answers, even inside a subagent. On 2026-12-03 a `/bkit-build` subagent for [#1079 — Feature: Ship an opt-in tracker guide and align area docs and forms](https://github.com/cbartens/bkit/issues/1079) ran `git stash list >/dev/null` and sat on the prompt for about 2h50m.

Most of those asks guard nothing a person needs to see:

- Workflows work in their own `.worktrees/{FID}` worktree, where `git reset`, `git restore`, `git clean` and `git stash push` touch only that feature's files.
- `git stash list` and `git stash show` only read.
- Codex already refuses an ask-tier command once and lets the identical retry run (`.bkit/core/.bkit/providers.md:60`). Antigravity runs with its `AGENT_PERMISSION_PRESET_TURBO` preset and `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`, and runs unattended for a day or two.

The owner wants workflows and bkit-manage runs to go on without him, and the bkit-manage manager to decide what an agent may do, not the owner.

### Outcome

The guard sorts every risky command by what it can cost, the same way on all five hosts (Claude, Codex, Cursor, OpenCode, Antigravity). These rules decide the tier:

1. Anything that reaches production or users (`main`, a release, a deploy, a remote migration) waits for the owner.
2. Anything that loses work for good is a hard deny.
3. Anything that loses work that can be got back is refused once, then allowed.
4. Getting around a check bkit relies on is a hard deny. Narrowing a local test run is refused once.
5. Weakening the guard or the manager's controls is a hard deny.
6. Sending a secret off the machine is a hard deny. Reading a `.env` file is refused once.
7. Disturbing the work of other agents that share the clone is refused once, with advice.
8. Changing anything outside the repo is refused once, except `sudo` / `doas`, which are a hard deny (they wait for a password and would hang the run anyway).

<!-- prettier-ignore -->
| Tier | Commands | What happens |
| --- | --- | --- |
| Hard deny, for every agent including the manager | force push in any form, `--force-with-lease` included; `--no-verify`, `commit -n`, `HUSKY=0`, `git -c core.hooksPath=…` and other ways to skip the git hooks; `rm -rf` on `/`, `~` or `$HOME`; `chmod -R 777 /`; `sudo`, `doas`; reading private-key material or sending any secret off the machine; `gh repo delete`; `npm publish` (bkit publishes from CI when a release tag is pushed); editing the live hook or permission files by hand; the permission-mode tool; the #260 D12 manager controls (ledger hand edits, `bkit:text:ceiling raise`, `bkit decisions apply --by=owner`, `bkit manage end`) | Refused every time, with the reason. |
| Hard deny when work would be lost | `git reset --hard`, `git checkout -- .`, `git restore .`, forced `git clean`, `git worktree remove --force`, when the guard's `git status` check finds uncommitted or untracked work they would throw away; `git stash drop` / `clear` always, because every worktree of a clone shares one stash list; `git branch -D` on a branch that is neither merged nor pushed | Refused, with the reason. When nothing would be lost, the command drops to the refused-once tier. If the guard cannot run the check, it treats the work as at risk. |
| Waits for the owner: production | a push or merge into `main`; pushing a release tag (`v*`, which starts the npm publish); `gh release delete`; the deploys and remote migrations a consumer lists | In a direct chat on a host that can show a prompt: asks the owner. This is the only ask left. Inside a `/bkit-*` workflow or a bkit-manage run: hard deny, and the manager's due list shows it to the owner. On Codex, which cannot show a prompt: hard deny, with the advice to run it from another host. |
| Refused once, then allowed | `git reset` (moves a branch; the reflog brings it back); `git rebase -i`; `git filter-branch`; `git branch -D` on a merged or pushed branch; `git stash pop` / `apply`; `git push` not covered above; `gh pr close`; `bkit tests jump`; edits that change what CI runs, such as `.github/workflows/*`; global installs (`brew install`, `npm i -g`), `git config --global` and writes outside the repo; `.env` reads; `curl` / `wget` to a host off the allowlist; in the main checkout, switching branches, `git stash push` and single-file `git restore` / `git checkout --`; raw commands for the shared local stack instead of the repo's locked scripts (`supabase db reset`, `docker compose down`); broad process kills (`pkill node`) | The first call is refused with the reason. The identical retry in the same session runs, and the guard logs it. |
| Allowed, no refusal | in a feature worktree, `git reset`, `git restore`, `git clean` and `git stash push` when nothing would be lost; `git stash list` / `show` anywhere; `bkit [skip ci]` on a commit with no code, which `.agents/rules.md` § Docs commits requires | Runs. |

The bkit-manage manager ([#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260)) reads every logged retry on its next check-in and decides: let it stand, undo it, or ask the owner. Retries the manager makes itself have no reviewer during the run, so they go into the owner's end-of-run review. The hard-deny list applies to the manager too: it holds nothing a run should ever need, and the manager is still a model that text in an issue or a log can mislead.

### Where things live

- **The tier table.** It stays one piece of code, `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), which the build already splices into all five hosts' guard hooks (`.bkit/core/.bkit/providers.md:329`). No second copy in a doc. `.bkit/core/.bkit/providers.md` lists, per host, how a refusal and the one ask are delivered. `.agents/rules.md` tells agents the rules above in prose, and `.bkit/core/.bkit/prompts.md:450` (the Guardrails row) gets the same summary.
- **The retry log.** Three places, each for one reader:
  - Each retry the guard lets through is one line in a private file in the clone's shared git folder, `<git-common>/bkit-outbox/guard/retries.jsonl`, next to the outbox the CLI already uses (`.bkit/core/.bkit/cli.md:45`), readable by the owner only. Every worktree of the clone writes to the same file. It is never committed, so it makes no merge noise and the command text never leaves the machine (as #260 D49 does with `private.jsonl`). A line holds time, host, session, agent, working directory, `{FID}` when known, the rule and the command with secrets redacted (`.agents/rules.md` § Secrets in output). A `bkit` command lists the lines since a given time.
  - While a bkit-manage run is active, the line also goes to that run's `inbox.jsonl` (#260 D49), so the manager's due list shows it.
  - For tuning the tiers, each rule keeps one `friction` row in `.bkit/friction.jsonl`, keyed by the rule, with no command text. The guard never writes that file: it is committed, and a write per retry would leave unrelated changes in whichever feature worktree the agent is in. Instead a roll-up step counts each rule's retries in `retries.jsonl` since the last roll-up and appends one same-key row per rule with the count raised by that number. It reuses `appendFrictionRow` (`.bkit/core/engine/ledgers/journal.ts:229`), which already raises `recurrenceCount` on a same-key append and reopens a `CLOSED` row. This issue adds an `amount` option to `appendFrictionRow` (default 1), so one roll-up row raises `recurrenceCount` by the number of retries. The roll-up runs in the retry-log read command and at the end of a manage run. The existing friction harvest collects and drains the rows, so a rule that is retried often and always fine can be loosened, and one that is often wrong can be hardened.
  - Not `status.jsonl` and not `docs/plans/{YYYYMM}/logs/{FID}/`: both exist only for one workflow run, and ad-hoc sessions and the manager retry too.
- **Consumer rules.** bkit ships only rules that name no app stack. A consumer adds its own production and refused-once commands (for example `vercel rm`, `supabase projects delete`) to a list the guard reads. The plan decides where that list lives.

### Success criteria

- `.bkit/shared/.claude/settings.json` and `.bkit/shared/.opencode/opencode.json` carry no ask rule, the five `.env` read asks #1006 kept included. Their deny rules are a backstop for the hard-deny tier only.
- The shell guard returns `ask` only for the production tier, only in a direct chat, and only on a host that can show a prompt. Inside a `/bkit-*` workflow or a bkit-manage run it never returns `ask`. The plan decides how the guard tells these apart (the workflow lock or the manager's `active` marker).
- The cross-host parity test (`.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`) has one row per command in the table above, per host, per location (feature worktree, main checkout), per state (work would be lost or not) and per context (chat, workflow, managed run).
- A refused-once command run a second time, identically, in the same session runs. A different command, or the same command from another session, is refused once again. Codex's existing hold-once code (`adviseOnceDelivery`) is reused, not copied.
- Chained and wrapped forms keep their tier, for example `git -C x stash drop`, `git stash list; git stash drop`, `env -u FOO git reset --hard` and `HUSKY=0 git commit`.
- The retry log, the `inbox.jsonl` copy and the per-rule friction roll-up work as described above. No guard hook writes a committed file. A roll-up run twice over the same retries raises no count twice. #1073 builds the manager's due item and verdict on top of them.
- `bkit check` reports ask rules in local and user-level host files: `.claude/settings.local.json`, `~/.claude/settings.json`, and the matching local and user files of Cursor, OpenCode, Codex and Antigravity. A `bkit upgrade` migration removes them: git commands the tiers now cover are dropped, and stack-specific ones move to the consumer's rule list. The migration has a row in `docs/migrations.md` and a test on the old shape (two consumer repos on the owner's machine carry 7 and 4 such asks today).
- `bkit check` reports user-level host settings that undo the alignment, with the fix to make: Claude's permission mode, Codex's `approval_policy` and `approvals_reviewer`, and Antigravity's permission preset. bkit does not write those files.
- `.agents/rules.md` § Destructive git, § Other parallel agents, § Pushes, § Pre-push, § Force push and § Production merge, the subagent prompts that copy them, `.bkit/core/.bkit/providers.md` and `.bkit/core/.bkit/prompts.md:450` describe the tiers. No text says an agent should expect an ask outside the production tier.
- `@utility-new-release` keeps merging `dev` → `main` and pushing the release tag. Both hit the owner's ask in the chat where the owner started the release. Its file says so.
- Live checks on a real host, results written into `.bkit/core/.bkit/providers.md`: a Claude subagent reaches the retry without a prompt in `acceptEdits` and in desktop `auto` mode; Antigravity in Turbo mode gets the refusal and runs the retry; and each host's handling of the production ask is recorded. If a host's own settings accept every ask without showing it (Antigravity Turbo may), that host is treated like Codex.

### Constraints and non-goals

- No hook waits for the manager. Every decision is instant: deny, deny once and allow the retry, or (production tier, direct chat only) the owner's prompt.
- A hook that cannot read its input still lets the call through (fail-open). The hard-deny backstop in the permission files covers that case. The lost-work check is the exception: when it cannot run, it assumes work is at risk.
- The owner's own terminal is not touched. Hooks see agent tool calls only, so bkit engine commands that run git internally are not affected.
- bkit does not write the hosts' user-level settings; it reports them.

### Decisions already made

- `docs/decisions.jsonl` key `1143-guard-denies-once-instead-of-asking-manager-reviews` (owner, 2026-12-03, second row) sets the rules and tiers above. It replaces `1019-shell-guard-asks-on-every-reset-stash-and-plain-push`, now `SUPERSEDED`.
- It replaces the #260 security line "Independent human approval for high-privilege actions — regardless of the green gate" for everything except the production tier.
- It replaces #260 D12's managed-run list: `--force-with-lease`, `--no-verify` / `commit -n` and `git worktree remove --force` (when work would be lost) are now hard everywhere, and `git branch -D` depends on whether the branch is merged or pushed.

### Left to the plan

- How the guard tells a direct chat from a workflow or managed run.
- Where the consumer's rule list lives.
- The name of the `bkit` command that reads the retry log.

### References

- [#1006 — Make shell hooks own the deny, ask and secret rules](https://github.com/cbartens/bkit/issues/1006): merged into `dev` in `36e5b6b07` and closed. It moved the rules into the hook and cut `settings.json` to 3 deny and 5 `.env` ask rules. This issue builds on it.
- [#1019 — Git rules and the shell guard disagree: Codex, push, reset, stash](https://github.com/cbartens/bkit/issues/1019): closed, its decision replaced.
- [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260): design `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` D12, D49, D51.
- [#1073 — `/bkit-manage` with PR landing](https://github.com/cbartens/bkit/issues/1073): WS-7 (managed-run guard tier) and WS-9 (due items) consume the retry log.
- [#764 — Map each of the five harms to the hook or deny rule that blocks it](https://github.com/cbartens/bkit/issues/764)
- `.claude/agents/utility-new-release.md` steps 9 (`gh pr merge` into `main`) and the release tag push.
- `.agents/rules.md` § Destructive git, § Other parallel agents, § Pushes, § Force push, § Production merge
- [#1144 — Compact friction.jsonl to one row per friction with its count](https://github.com/cbartens/bkit/issues/1144): a later, separate change that counts friction with `updates` like the other ledgers and moves this issue's `amount` option onto it. Not a blocker.

## Issue comment — posted 2026-12-03T02:47:18.000Z

Rewrote this issue on 2026-12-03 after the owner widened it from "let `git stash list` / `show` run" to "no guard asks a person".

- New title and body: three tiers (hard deny everywhere, hard deny in the main checkout only, refused once then allowed), a retry log, and the bkit-manage manager reviewing each retry.
- Owner decision recorded in `docs/decisions.jsonl` as `1143-guard-denies-once-instead-of-asking-manager-reviews`; `1019-shell-guard-asks-on-every-reset-stash-and-plain-push` is marked `SUPERSEDED` (commit 8a140eaec on `dev`, not pushed).
- Still blocked by [#1006 — Make shell hooks own the deny, ask and secret rules](https://github.com/cbartens/bkit/issues/1006): that build is held on `feat/1006-make-shell-hooks` and is not on `dev` yet.
- Linked into [#1073 — `/bkit-manage` with PR landing](https://github.com/cbartens/bkit/issues/1073): it is now blocked by this issue, and its owner decisions say how WS-7 and WS-9 consume the retry log.
- Two open questions remain in the body (the #260 D12 run-time hard denies, and what "with the owner" means for `main` and npm).

## Issue comment — posted 2026-12-03T05:26:30.000Z

Rewrote the body with the owner's agreed rules (2026-12-03):

- **Tiers by cost.** Production (`main`, release tag) waits for the owner. Losing work for good and skipping git hooks are hard denies. Recoverable changes are refused once, then the retry runs. A `git status` check decides whether a reset or clean would really lose work.
- **Production ask.** `@utility-new-release` keeps merging into `main`: it hits an ask in the chat where the owner started the release. Inside workflows, managed runs and on Codex the same command is a hard deny.
- **Hard denies bind the manager too.** Its own retries go to the owner's end-of-run review.
- **Where things live.** The tier table stays one piece of code, `.bkit/core/hooks/guardrails-tiers.js`. Retries go to a private uncommitted log in the clone's git folder, plus `inbox.jsonl` during a managed run, plus a count-only friction row per rule.
- **New scope.** `bkit check` reports ask rules in local and user-level host files, and a `bkit upgrade` migration removes them. `bkit check` also reports user-level host settings that undo the alignment.
- **Dependency cleared.** #1006 is merged (`36e5b6b07`), so the blocked-by entry is removed.

Decision row `1143-guard-denies-once-instead-of-asking-manager-reviews` updated in `94c5f8e2b` on `dev` (not pushed).

Next: `/bkit-plan`. The work is well over 10 tasks and includes a migration, and both are `/bkit-plan` triggers in `.bkit/workflows.md`.

## Issue comment — posted 2026-12-03T05:46:47.000Z

Corrected the friction part of the body (owner agreed, 2026-12-03):

- **The guard never writes `.bkit/friction.jsonl`.** That file is committed, so a write on every retry would leave unrelated changes in whichever feature worktree the agent was in.
- **A roll-up step does it instead.** It counts each rule's retries in the private `retries.jsonl` and appends one same-key row per rule with the count raised by that number. It runs in the retry-log read command and at the end of a manage run.
- **It reuses `appendFrictionRow`** (`.bkit/core/engine/ledgers/journal.ts:229`). That function already raises `recurrenceCount` on a same-key append and reopens a `CLOSED` row. It only gains an amount to raise by, since today it always adds one.
- **New success criteria.** No guard hook writes a committed file, and running the roll-up twice over the same retries never counts them twice.
- **Compaction is not used.** `bkit ledgers compact` is not extended to friction. The friction harvest already drains those rows, so the file stays short.

## Issue comment — posted 2026-12-03T05:59:24.000Z

Updates on 2026-12-03:

- **Body:** the friction roll-up now writes its single count-only row per rule through `appendFrictionRow`. It passes the number of retries as an amount, which #1144 "Compact friction.jsonl to one row per friction with its count" (https://github.com/cbartens/bkit/issues/1144) adds. The guard itself never writes `friction.jsonl`.
- **Blockers:** added #1144 as a native blocked-by link and to the body's Blocked-by block. Removed the stale native link to #1006 "Make shell hooks own the deny, ask and secret rules" (https://github.com/cbartens/bkit/issues/1006), which is closed and whose code is on `dev` as `36e5b6b07`. The blocked-by list now holds #1144 only.
- **Decision:** the refined tiers are recorded in `docs/decisions.jsonl`, key `1143-guard-denies-once-instead-of-asking-manager-reviews`. They are committed on `dev` as `94c5f8e2b` and not pushed.

## Issue comment — posted 2026-12-03T06:09:12.000Z

This issue is no longer blocked by #1144 "Compact friction.jsonl to one row per friction with its count" (https://github.com/cbartens/bkit/issues/1144). The owner asked for that work to be its own task, and it is now in the Future Releases milestone.

- **Native link:** the blocked-by link is removed. The blocked-by list is now empty.
- **Body:** the friction roll-up no longer depends on #1144. This issue adds an `amount` option to `appendFrictionRow` (default 1) itself, so one roll-up row raises `recurrenceCount` by the number of retries. When #1144 lands, it moves that option onto `updates`. The Blocked-by block is removed, and the #1144 reference is reworded to match.
