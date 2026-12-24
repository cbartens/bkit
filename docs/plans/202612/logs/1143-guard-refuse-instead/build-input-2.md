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

1. Anything that reaches production or users (`main`, a release) waits for the owner.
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
| Hard deny, for every agent including the manager | force push in any form, `--force-with-lease` included; `--no-verify`, `commit -n`, `HUSKY=0`, `git -c core.hooksPath=…` and other ways to skip the git hooks; `rm -rf` on `/`, `~` or `$HOME`; `chmod -R 777 /`; `sudo`, `doas`; reading private-key material or sending any secret off the machine; `gh repo delete`; `npm publish` (bkit publishes from CI when a release tag is pushed); editing the live hook or permission files by hand, through the edit tools or through the shell; the permission-mode tool; the #260 D12 manager controls (ledger hand edits, `bkit:text:ceiling raise`, `bkit decisions apply --by=owner`, `bkit manage end`) | Refused every time, with the reason. |
| Hard deny when work would be lost | `git reset --hard`, `git checkout -- .`, `git restore .`, a forced `git checkout` / `git switch`, forced `git clean`, `git worktree remove --force`, when the guard's `git status` check finds uncommitted or untracked work they would throw away; `git stash drop` / `clear` always, because every worktree of a clone shares one stash list; `git branch -D` on a branch that is neither merged nor pushed | Refused, with the reason. When nothing would be lost, the command drops to the refused-once tier. If the guard cannot run the check, it treats the work as at risk. |
| Waits for the owner: production | a push or merge into `main`, in every spelling that resolves to it (`git push origin HEAD` on `main`, `--follow-tags`, a wildcard refspec); pushing a release tag (`v*`, which starts the npm publish); `gh release create`; `gh release delete` | In a direct chat on a host that can show a prompt: asks the owner. This is the only ask left. Inside a `/bkit-*` workflow or a bkit-manage run: hard deny, and the manager's due list shows it to the owner. On Codex, which cannot show a prompt: hard deny, with the advice to run it from another host. |
| Refused once, then allowed | `git reset` (moves a branch; the reflog brings it back); `git rebase -i`; `git filter-branch`; `git branch -D` on a merged or pushed branch; `git stash pop` / `apply`; `git push` not covered above; `gh pr close`; `bkit tests jump`; edits that change what CI runs, such as `.github/workflows/*`; global installs (`brew install`, `npm i -g`), `git config --global` and writes outside the repo; `.env` reads; `curl` / `wget` to a host off the allowlist; in the main checkout, switching branches, `git stash push` and single-file `git restore` / `git checkout --`; raw commands for the shared local stack instead of the repo's locked scripts (`supabase db reset`, `docker compose down`); broad process kills (`pkill node`) | The first call is refused with the reason. The identical retry by the same agent in the same session runs, and the guard logs it. |
| Allowed, no refusal | in a feature worktree, `git reset`, `git restore`, `git clean` and `git stash push` when nothing would be lost; `git stash list` / `show` anywhere; `git checkout --theirs\|--ours {file}` on a file that is in conflict, which resolving a rebase or merge needs; `bkit [skip ci]` on a commit with no code, which `.agents/rules.md` § Docs commits requires | Runs. |

The bkit-manage manager ([#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260)) reads every logged retry on its next check-in and decides: let it stand, undo it, or ask the owner. Retries the manager makes itself have no reviewer during the run, so they go into the owner's end-of-run review. The hard-deny list applies to the manager too: it holds nothing a run should ever need, and the manager is still a model that text in an issue or a log can mislead.

### Where things live

- **The tier table.** It stays one piece of code, `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), which the build already splices into all five hosts' guard hooks (`.bkit/core/.bkit/providers.md:329`). No second copy in a doc. `.bkit/core/.bkit/providers.md` lists, per host, how a refusal and the one ask are delivered. `.agents/rules.md` tells agents the rules above in prose, and `.bkit/core/.bkit/prompts.md:450` (the Guardrails row) gets the same summary.
- **The retry log.** Three places, each for one reader:
  - Each retry the guard lets through is one line in a private file in the clone's shared git folder, `<git-common>/bkit-outbox/guard/retries.jsonl`, next to the outbox the CLI already uses (`.bkit/core/.bkit/cli.md:45`), readable by the owner only. Every worktree of the clone writes to the same file. It is never committed, so it makes no merge noise and the command text never leaves the machine (as #260 D49 does with `private.jsonl`). A line holds time, host, session, agent, working directory, `{FID}` when known, the rule and the command with secrets redacted (`.agents/rules.md` § Secrets in output). `bkit guard retries --since={ISO time}` lists the lines since a given time.
  - While a bkit-manage run is active, the line also goes to that run's `inbox.jsonl` (#260 D49), so the manager's due list shows it.
  - For tuning the tiers, each rule keeps one `friction` row in `.bkit/friction.jsonl`, keyed by the rule, with no command text. The guard never writes that file: it is committed, and a write per retry would leave unrelated changes in whichever feature worktree the agent is in. Instead a roll-up step counts each rule's retries in `retries.jsonl` since the last roll-up and appends one same-key row per rule with the count raised by that number. It reuses `appendFrictionRow` (`.bkit/core/engine/ledgers/journal.ts:229`), which already raises `recurrenceCount` on a same-key append and reopens a `CLOSED` row. This issue adds an `amount` option to `appendFrictionRow` (default 1), so one roll-up row raises `recurrenceCount` by the number of retries. The roll-up runs in the retry-log read command and at the end of a manage run. The existing friction harvest collects and drains the rows, so a rule that is retried often and always fine can be loosened, and one that is often wrong can be hardened.
  - Not `status.jsonl` and not `docs/plans/{YYYYMM}/logs/{FID}/`: both exist only for one workflow run, and ad-hoc sessions and the manager retry too.
- **Consumer rules.** bkit ships only rules that name no app stack, and the guard reads no consumer list. A consumer's own ask and deny rules (for example an ask before `vercel rm` or `supabase projects delete`) stay where the host keeps them: `.claude/settings.local.json`, `.codex/rules/*.rules`, the repo-root `opencode.json` and `.cursor/cli.json`. The host applies them, not the guard. `bkit upgrade` does not change those files. `package.json` `bkit.*` holds only settings that are bkit's own.

### Success criteria

- `.bkit/shared/.claude/settings.json` and `.bkit/shared/.opencode/opencode.json` carry no ask rule, the five `.env` read asks #1006 kept included. Their deny rules are a backstop for the hard-deny tier only. `bkit upgrade` removes the ask rows bkit itself shipped in earlier versions from those two bkit-managed files.
- The shell guard returns `ask` only for the production tier, only in a direct chat, and only on a host that can show a prompt. Inside a `/bkit-*` workflow or a bkit-manage run it never returns `ask`. The guard tells these apart by the workflow lock and the manager's `active` marker.
- The cross-host parity test (`.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`) has one row per command in the table above, per host, per location (feature worktree, main checkout), per state (work would be lost or not) and per context (chat, workflow, managed run).
- A refused-once command run a second time, identically, in the same session runs. A different command, or the same command from another session, is refused once again. On Claude Code, whose hook input names the agent, the same command from another agent of the same session is refused once again too. Codex's existing hold-once code (`adviseOnceDelivery`) is reused, not copied.
- Chained and wrapped forms keep their tier, for example `git -C x stash drop`, `git stash list; git stash drop`, `env -u FOO git reset --hard` and `HUSKY=0 git commit`. A hard-denied write chained after a refused-once command stays a hard deny, for example `git push origin feat && echo x >> docs/decisions.jsonl`.
- The guard runs when the agent's working directory is a subfolder of the project. The Claude Code and Codex hook commands resolve the hook script from the project root (`$CLAUDE_PROJECT_DIR`, `git rev-parse --show-toplevel`).
- The retry log, the `inbox.jsonl` copy and the per-rule friction roll-up work as described above. No guard hook writes a committed file. A roll-up run twice over the same retries raises no count twice. #1073 builds the manager's due item and verdict on top of them.
- `bkit check` reports ask rules in local and user-level host files: `.claude/settings.local.json`, `.codex/rules/*.rules`, the repo-root `opencode.json`, `.cursor/cli.json` and the hosts' user-level files. The advisory says that an ask rule makes the host stop and wait for a person, so an unattended run halts at that command. bkit leaves the rows in place. A test proves that a local ask row survives `bkit upgrade` byte for byte.
- `bkit check` reports user-level host settings that undo the alignment, with the fix to make: Claude's permission mode, Codex's `approval_policy` and `approvals_reviewer`, and Antigravity's permission preset. bkit does not write those files.
- `.agents/rules.md` § Destructive git, § Other parallel agents, § Pushes, § Pre-push, § Force push and § Production merge, the subagent prompts that copy them, `.bkit/core/.bkit/providers.md` and `.bkit/core/.bkit/prompts.md:450` describe the tiers. No text says an agent should expect an ask outside the production tier.
- `@utility-new-release` keeps merging `dev` → `main` and pushing the release tag. Both hit the owner's ask in the chat where the owner started the release. Its file says so.
- Live checks on a real host, results written into `.bkit/core/.bkit/providers.md`: a Claude subagent reaches the retry without a prompt in `acceptEdits` and in desktop `auto` mode; Antigravity in Turbo mode gets the refusal and runs the retry; and each host's handling of the production ask is recorded. If a host's own settings accept every ask without showing it (Antigravity Turbo may), that host is treated like Codex.

### Constraints and non-goals

- **The guard stops accidents.** It does not try to defeat an agent that deliberately works around it. A review finding that only shows a deliberate bypass (a respelled command, hook-skipping through exported variables, a `gh api` call that writes a ref, tampering with the guard's own state files) is out of scope and adds no guard rule.
- **bkit does not replace the host.** Where a host has its own file for ask and deny rules, those rules stay there. bkit neither moves nor rewrites a consumer's own rules.
- No hook waits for the manager. Every decision is instant: deny, deny once and allow the retry, or (production tier, direct chat only) the owner's prompt.
- A hook that cannot read its input still lets the call through (fail-open). The hard-deny backstop in the permission files covers that case. The lost-work check is the exception: when it cannot run, it assumes work is at risk.
- The owner's own terminal is not touched. Hooks see agent tool calls only, so bkit engine commands that run git internally are not affected.
- bkit does not write the hosts' user-level settings; it reports them.

### Decisions already made

- `docs/decisions.jsonl` key `1143-guard-denies-once-instead-of-asking-manager-reviews` (owner, 2026-12-03, rewritten 2026-12-05) sets the rules and tiers above. It replaces `1019-shell-guard-asks-on-every-reset-stash-and-plain-push`, now `SUPERSEDED`.
- `docs/decisions.jsonl` key `1143-guard-stops-accidents-not-deliberate-bypass` (owner, 2026-12-05) sets the first non-goal above.
- The owner decided on 2026-12-05 that a consumer's rules stay in the host permission files. The keys `1143-consumer-guard-rules-in-package-json-bkit-guard` and `1143-local-ask-migration-moves-stack-asks-to-guard-production` are `SUPERSEDED`: the `package.json` `bkit.guard` setting and the upgrade step that moved local ask rules are not part of this change.
- It replaces the #260 security line "Independent human approval for high-privilege actions — regardless of the green gate" for everything except the production tier.
- It replaces #260 D12's managed-run list: `--force-with-lease`, `--no-verify` / `commit -n` and `git worktree remove --force` (when work would be lost) are now hard everywhere, and `git branch -D` depends on whether the branch is merged or pushed.

### References

- [#1006 — Make shell hooks own the deny, ask and secret rules](https://github.com/cbartens/bkit/issues/1006): merged into `dev` in `36e5b6b07` and closed. It moved the rules into the hook and cut `settings.json` to 3 deny and 5 `.env` ask rules. This issue builds on it.
- [#1019 — Git rules and the shell guard disagree: Codex, push, reset, stash](https://github.com/cbartens/bkit/issues/1019): closed, its decision replaced.
- [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260): design `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` D12, D49, D51.
- [#1073 — `/bkit-manage` with PR landing](https://github.com/cbartens/bkit/issues/1073): WS-7 (managed-run guard tier) and WS-9 (due items) consume the retry log.
- [#764 — Map each of the five harms to the hook or deny rule that blocks it](https://github.com/cbartens/bkit/issues/764)
- [#883 — Validate findings and make review converge](https://github.com/cbartens/bkit/issues/883): records how the build challenge grew this issue past its goal, and the fix.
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

## Issue comment — posted 2026-12-04T00:11:18.000Z

#1151 now overlaps with this issue's rule rewrites in one place.

#1151 moves every "inside a `/bkit-*` workflow" sentence out of the Universal rules in `.agents/rules.md` and into the Orchestrator rule `Auto-apply`. A new test in `.bkit/core/engine/tools/instructions.test.ts` will then fail on any Universal bullet that says "inside a `/bkit-*` workflow". This issue rewrites `Pushes`, `Pre-push` and `Production merge` to describe the guard tiers, and the tier table says what happens "inside a `/bkit-*` workflow or a bkit-manage run". So if that wording goes into those bullets, the test will fail on them.

Suggested split: the bullets keep the base rule and what a direct chat does, and the workflow behaviour of the guard goes in `.bkit/core/.bkit/providers.md`, or in `Auto-apply` if it gives an agent a route. Whichever of the two issues lands second adapts.

## Issue comment — posted 2026-12-04T03:49:05.000Z

Scope note, 2026-12-04, from the v6.3 manager: the owner asked for a new issue that adds one-time owner passes for confirm-only actions everywhere they fit, including a retrofit of this issue's "manager reviews retries" work: [#1164 — Feature: one-time owner passes for confirm-only actions in workflows](https://github.com/cbartens/bkit/issues/1164). #1143 finishes as planned, with no pass mechanism.

## Issue comment — posted 2026-12-04T08:26:43.000Z

Size changed from S to L on the board, on the owner's request to review it.

Measured on the build branch against `dev`, leaving out generated files (plan logs, `dist/`, host mirrors): 88 files, about 7,700 lines added and 1,500 removed. The change spans the guard engine and hooks, 28 prompts, docs and tests. It also has to work on five hosts (Claude, Codex, Cursor, OpenCode, Antigravity). The size scale in `docs/templates/bkit-audit-issues.md` § Size Scale puts "several packages, more than one client" at L, and S is "one surface, a day or less".

The owner's direction is to keep all hosts in one issue, so the behaviour stays aligned across them.

## Issue comment — posted 2026-12-05T03:50:20.000Z

ABORTED due to drift ...

---

Checking how the challenge step turns findings into tasks, and whether an issue for this already exists; then I'll come back with the cut list.

Agreed on both points. I have not dispatched yet: the build chat for #1143 is still paused mid-run and owns uncommitted files in that worktree, and you should see the cut list first.

## What I would undo

The last clean point is commit `8736a2d86`. There the original plan (tasks 1 to 32) was built, with verify and the gate both passing. Round 1 of the challenge step then added 2,261 lines across 33 files. Round 2 (tasks 50 to 64) is planned but not built.

<!-- prettier-ignore -->
| Tasks | What they are | Proposal |
| --- | --- | --- |
| 33, 34, 35, 38, 41, 42, 44 | Plain commands a well-behaved agent runs, such as `git push origin HEAD` on the default branch or `git checkout a.txt` over an uncommitted edit | Keep |
| 39 | Release tags made outside `git push` | Keep `gh release create` only, drop the `gh api` forms |
| 40 | Edit tool refused, agent falls back to `sed` on `.claude/settings.json` | Keep the basic form |
| 36, 37, 43, 47, 49 | Respellings and chained tricks; you already answered "accept" on 49 | Cut |
| 12, 16, 26, 27, 45, 46, 48, 64 | The `package.json` list `bkit.guard` and the migration that fills it | Cut |
| 55, 61 | After `cd` into a subfolder nothing is guarded; two subagents share one refusal | Build |
| 50 to 54, 56 to 60, 62, 63 | Round 2 respellings | Drop, with one paragraph in `docs/security.md` |

## Host files

- **A consumer's own rows stay where they are.** `bkit upgrade` no longer touches `.claude/settings.local.json`, Codex `.rules` files or `opencode.json`, and nothing goes into `package.json`.
- **`bkit check` still reports them.** A consumer's own "ask first" row will still stop an unattended run until someone answers, so the warning stays.
- **Shipped ask rows stay out.** I read you as "do not move lists into `package.json`", not "put bkit's shipped ask rows back". Those rows caused the 2h50m hang, and your 2026-12-03 decision removes them. Say so if you meant otherwise.
- **The issue and decision row need updating.** This changes success criterion 7 and decision `1143-guard-denies-once-instead-of-asking-manager-reviews`, so I would have both rewritten as your 2026-12-05 decision.

## How it would run

- **Three subagents, one after another**, in the existing worktree. I check each before starting the next. Nothing is pushed.
  1. Opus restores the guard to `8736a2d86` and re-applies the keepers with their tests.
  2. Opus removes `bkit.guard` and the migration.
  3. Sonnet fixes the docs, rebuilds `dist/` and re-renders the host copies.
- **The paused build has to end first.** Answer `C) Stop` on the open pause in that chat, or tell me to send it for you.

## Where the lesson goes

Not #885. A new small issue, plus an evidence comment on [#883 — Validate findings and make review converge](https://github.com/cbartens/bkit/issues/883).

- **[#885 — Necessity and simplicity across design and review](https://github.com/cbartens/bkit/issues/885) is the wrong fit.** It asks whether a feature should exist at all, at design time.
- **#883 is the right home but too big to wait for.** It is a size L umbrella in Future Releases.
- **The challenge step has no brake.** In `bkit-build-challenge-2.md` and Step 11 of `bkit-build.md`:
  - The reviewers never see the issue's goal or non-goals.
  - The security reviewer is told to explore "as an attacker would".
  - Every finding becomes a task, low severity included.
  - Fixable findings are built with no pause.
- **A max of 1 round would not have been enough.** The limit is already 2, and round 1 alone added 17 tasks.
- **The new issue would ask for two things**, filed under [#1082 — Area: Workflow reviews, gates and checks](https://github.com/cbartens/bkit/issues/1082):
  - Reviewers get the issue's goal and non-goals, and a finding outside them is recorded as a proposal, not a task.
  - A round that adds more than a set number of tasks pauses for you instead of building.
- **Earlier cases are not traced.** I have not looked for the runs where this happened before; the issue should count them.

Go ahead on this cut list, and file the new issue?

## Issue comment — posted 2026-12-05T05:13:37.000Z

## Landed on `dev`, finished by hand outside `/bkit-build`

**Commit:** `09736d04d` on local `dev` — one squash of `feat/1143-guard-refuse-instead`. It is not pushed. The description above is rewritten to match what landed.

### How it got here

- `/bkit-build` built tasks 1-32 and ran two challenge rounds, then paused on a question about the `package.json` `bkit.guard` setting.
- The owner decided on 2026-12-05 that the guard stops accidents and does not try to defeat an agent that deliberately works around it, and that a consumer's own ask and deny rules stay in the host's permission files.
- The branch was cut back to that scope and finished in a direct chat. The build workflow and the manager run were not resumed; the build's lock is released and the worktree is removed.
- The local branch `feat/1143-guard-refuse-instead` still exists. Its content is identical to `dev`, but the guard refuses an agent's `git branch -D` on a branch that is neither merged nor pushed, so deleting it is left to the owner.

### What landed

- The shell guard refuses a recoverable command once and runs the identical retry by the same agent in the same session. The only ask left is for production, and only in a direct chat. The tiers are the same on Claude Code, Codex, Cursor, OpenCode and Antigravity.
- `bkit guard retries --since=<ISO time>` lists the retries the guard let through and rolls them up into one `friction` row per rule.
- The shipped `.claude/settings.json` and `.opencode/opencode.json` carry no ask rules. `bkit upgrade` leaves a consumer's own rows unchanged, and `bkit check` reports them.
- The Claude Code and Codex hook commands resolve the hook script from the project root, so the guard also runs from a subfolder. Before, the script was not found there and the command ran unchecked.

### What was built and then removed

- The `package.json` `bkit.guard` setting and the upgrade step that moved local ask rules out of the host files.
- Challenge additions that only defend against deliberate bypass: the `gh api` write rule, the denies on the guard's own state files (Task 49), the exported-variable hook-skip tracking and the analysis deadline.
- The plan's `Scope Change — 2026-12-05` section lists what each challenge task became. Challenge round 2 (tasks 50-64) was not built, except tasks 55 and 61.

### Two accident bugs fixed on the way

- A shell write to a ledger or to a live hook or permission file, chained after a command that is only refused once (`git push origin feat && echo x >> docs/decisions.jsonl`), was refused once and then written on the retry. It is now a hard deny on every call.
- The secret-read rule took `r.key` inside an inline `node -e` / `python -c` script, or inside a `git grep` pattern, for a `.key` file. Those are no longer treated as file reads.

### Verified

- Unit and integration test files, run by name: all 16 files in `.bkit/core/engine/audits/hooks/` plus the two `host-permissions` test files (1076 tests), and 15 install, upgrade, uninstall, check and repo-audit test files (1365 tests).
- `tsc`, lint and format on the changed files; `bkit:graph:check` in a clean checkout of `09736d04d`.
- Dogfood: a tarball packed from the tree, installed into a fresh scratch consumer, and the installed guard called with both bug cases, a plain push, a real key read and a `.env` read.
- Not run: the full gate suite. It runs in the pre-push hook, and nothing is pushed.

### Left open

- Live checks on real hosts are proven for Claude Code and OpenCode only. Codex, Cursor and Antigravity are recorded as not proven in `.bkit/core/.bkit/providers.md` § Live checks, with the reason for each.
- Seven deferral rows keyed `1143-*` stay `OPEN` in `docs/deferrals.jsonl`: four `LOW` challenge findings, and three that belong to other issues — the manager's due item and verdict ([#1073 — `/bkit-manage` with PR landing](https://github.com/cbartens/bkit/issues/1073)), the `amount` option ([#1144 — Compact friction.jsonl to one row per friction with its count](https://github.com/cbartens/bkit/issues/1144)) and the harm map ([#764 — Map each of the five harms to the hook or deny rule that blocks it](https://github.com/cbartens/bkit/issues/764)).
- Two failure rows opened in `docs/failures.jsonl`: `build-gate-fix-commits-add-junit-report-folders-to-plan-logs` (the build committed 16 raw JUnit files, 16.7 MB, into the plan's log folder; they are left out of the landing) and `slop-delta-fails-on-dev-pass-through-wrapper-in-no-node-modules-symlink-test` (`pnpm bkit:slop:delta` fails on `dev` for a file this change does not touch, so the next push of `dev` stops there until it is fixed).
- The roadmap ledger `.bkit/issues.jsonl` has no row for this feature: neither the build's close step nor `/bkit-ship` ran, and no other writer is allowed.

How the build challenge grew this issue past its goal, and the fix for that, is tracked in [#883 — Validate findings and make review converge](https://github.com/cbartens/bkit/issues/883).

## Issue comment — posted 2026-12-05T07:09:17.000Z

**Pushed to `dev`, and CI is green.**

`origin/dev` is now [`26183973b`](https://github.com/cbartens/bkit/commit/26183973b794d1de6ced49bb4925a00d0c764631). The push carried 66 commits (`c177c65f7..26183973b`), this issue's commit `09736d04d` among them.

**One follow-up fix for this issue**

- The lint step (`pnpm lint`, rule `vitest/no-conditional-in-test`) failed on `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: the test for two agents sharing one session read the hook's decision with a fallback value inside the test body. That reading now lives in the helper `claudeAgentCall`. The test asserts the same values as before. Commit `26183973b`.
- This was missed when the issue landed: the linter was run then without the gate's type-aware settings.

**Two fixes in the same push that are not about this issue**

- `4a1e95694`: the sloppy-code delta check (`pnpm bkit:slop:delta`) failed on a one-line helper in `.bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts`; the helper is now a constant.
- `8cf71fc8c`: the dependency audit failed on three new advisories against `cross-spawn` 7.0.6. The owner chose a dated acceptance: three rows in `scripts/ci/bkit-accepted-advisories.json`, expiry 2026-12-08. The upgrade to `cross-spawn` 7.1.2 is still open (failure row `dependency-audit-blocks-dev-on-cross-spawn-7-0-6-advisories`).

**Checks**

- Pre-push hook on this machine: static checks, 194 unit test files, 70 integration test files and the capability register check all passed.
- CI: [`bkit-ci`](https://github.com/cbartens/bkit/actions/runs/47491454714) passed (`bkit-tests-scope`, `bkit-tests-static`, `bkit-tests-unit`, `bkit-tests-integration`, `bkit-tests-check`), and [`bkit-trivy`](https://github.com/cbartens/bkit/actions/runs/47491454778) passed.

## Issue comment — posted 2026-12-18T06:41:50.000Z

Reopening and moving to `v6.4` under [#1283 — Feature: Close five-host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283).

### Remaining five-host parity gaps on `dev`

- `detectUserHostSettings` in `.bkit/core/engine/checks/after/host-permissions.ts` checks stray `ask` rules on all five hosts, **but** `alignmentFindings` (`:244-314`) checks user-level execution/permission mode alignment for Codex, Claude, and Antigravity only.
- Audit Cursor (`~/.cursor/cli-config.json` / IDE user settings) and OpenCode (`~/.config/opencode/opencode.json[c]`) for user-level mode or approval settings that undo bkit's tier alignment, and either add matching `alignmentFindings` checks + tests or record the verified "no equivalent user-level mode setting" finding in `.bkit/core/.bkit/providers.md` and code comments.

Routed to `next:plan` to close the Cursor and OpenCode user-settings alignment gap.

## Issue comment — posted 2026-12-18T23:37:21.000Z

## Scope revision (owner, 2026-12-19)

Per the owner's re-check on [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283#issuecomment-7856284579) and live inspection of local host configs on 2026-12-19:

### Verified findings & narrowed scope
- **All five hosts already check stray `ask` rules:** `detectUserHostSettings` in `.bkit/core/engine/checks/after/host-permissions.ts` already reads user-level config files for Claude, Codex, OpenCode, Cursor, and Antigravity (`USER_FILES`).
- **Cursor (`~/.cursor/cli-config.json`) — real mode setting found:** live inspection confirmed a top-level `"approvalMode"` key (e.g. `"approvalMode": "allowlist"`, which prompts for every command outside `permissions.allow` and undoes bkit's tier alignment). Add a Cursor `approvalMode` check to `alignmentFindings` + unit tests.
- **OpenCode (`~/.config/opencode/opencode.json[c]`) — no separate global mode preset:** OpenCode has no separate top-level execution/permission mode preset outside its permission rules. Document this verified boundary in `.bkit/core/.bkit/providers.md` and code comments in `host-permissions.ts`, and check OpenCode V2's `permissions` array (`{ action, resource, effect: "ask" }`) in `jsonAsks` alongside legacy V1 `permission.*: "ask"`.

Please review this revision.

## Issue comment — posted 2026-12-19T23:01:28.000Z

**On hold (owner, 2026-12-20).** The build waits until the Cursor `approvalMode` `"unrestricted"` check (the plan's Manual Verification Step 2) has been tested in the field tests for #1282 — Ship aligned smooth-run host settings across all five hosts (https://github.com/cbartens/bkit/issues/1282). The owner's words, relayed by the #1094 manager: "hold this until we tested this in 1282".

## Issue comment — posted 2026-12-19T23:05:50.000Z

**Linked to [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) (owner, 2026-12-20).** When #1282's field tests finish, their results MUST be checked against the work already done on this issue, and a fix filed for each mismatch. The checklist is on #1282. The owner's words, relayed by the #1094 manager: "make a note in 1282 as well as all of these issues linking to 1282 and once 1282 is done you MUST check the results agains work already done".

## Issue comment — posted 2026-12-20T04:09:10.000Z

## Plan revision: Cursor `approvalMode` check removed after the #1282 field tests

The #1282 field tests ran this plan's Manual Verification Step 2 ([Cursor CLI results](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096), [Cursor IDE results](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879876183)). They found that the Cursor advisory would point at a setting nothing reads:

- **Cursor CLI** (grok 2.0.25) reads its user settings from `~/.grok/config.toml`. It does not read `~/.cursor/cli-config.json`. Setting `"approvalMode": "allowlist"` there had no effect in any mode (`default`, `auto`, `acceptEdits`, `bypassPermissions`, `--always-approve`).
- **Cursor IDE** 3.35.11 keeps its Run Mode in the app's own state and ignores that file too.

The plan file `docs/plans/202612/1143-guard-refuse-instead-plan.md` is edited in place. Only what the field test made moot is removed or replaced. The OpenCode V2 work is unchanged.

### What changed

- **Title, Problem, Goal, Narrative:** the plan now covers OpenCode only. The Problem section records why Cursor needs no branch.
- **Goal and Success Criteria:** the Cursor criterion is removed, which leaves three criteria. The Goal now also names the docs fix: the Cursor row of the `providers.md` § Guardrails live-check table records the measured result.
- **Task 2 (was Task 3), `providers.md` edit:** it no longer adds `approvalMode` advice to the § Smooth managed runs Cursor row. It now corrects the Cursor row of the § Guardrails live-check table instead. That row records:
  - which file the CLI reads, and its version;
  - that the refused-once and production-ask checks are still not proven on Cursor. Cursor refuses bkit's `.cursor/hooks.json`, and the Claude hooks it loads instead do not match its `Shell` tool;
  - that the IDE keeps Run Mode in app state.

  This is what the old Step 2 said to record.
- **Task 2 (was Task 3), other edits:**
  - **Ledger rows:** writes the revision rows listed below.
  - **Dist check:** looks only for the OpenCode advisory in the dogfood run, no longer for `approval-mode` in `dist/`.
  - **Dogfood run:** installs OpenCode only and sets no Cursor file.
- **Breaking Changes & Naming:** no new finding id. `host-user-approval-mode-*` is gone.
- **Sensitive-file changes:**
  - `host-permissions.ts`: now only the OpenCode V2 read and the comment. That is a subset of what you approved.
  - `dist/`: renumbered to Task 2.
  - `.bkit/version`: the re-pin now follows a different `providers.md` row, so I ask you to re-confirm it.
- **Open Questions:**
  - The two `[check this first]` Cursor assumptions are removed; one "Resolved by the #1282 field tests" line records why.
  - Q1 and Q2 are marked moot.
  - Q6 now refers to Task 1 only.
- **Alternative Approaches:** the smallest approach is now the V2 read plus the live-check row. The docs-only close for Cursor, rejected before, is now taken; the measured result overturns the earlier answer (Decision order step 3 over step 2). The future-phase Cursor live check is removed.
- **Out of Scope:**
  - `~/.grok/config.toml` stays deferred, now with the field result and a link to #1283.
  - The Modes-cell and `sandbox.mode` rows are marked moot.
  - The Claude `"manual"` row now points to #1282 Task 3.
- **Suggested Scope Expansion, Reuse Inventory, Architecture, Documentation Updates, Runbook, Verification Plan:** Cursor parts removed, and task numbers updated.
- **Related Issues (#1282 line):** names #1282's new task numbers (Task 2 Codex, Task 3 Claude and Antigravity, Task 5 docs). #1282 no longer edits the same `providers.md` section as this plan.
- **Ledgers, written when you accept:**
  - new decision `1143-cursor-cli-ignores-user-cli-config-json`;
  - `1143-cursor-approval-mode-allowlist-user-advisory` set to `SUPERSEDED`;
  - deferrals `1143-providers-md-cursor-modes-cell-names-cli-approval-mode` and `1143-cursor-cli-sandbox-mode-unattended-check` set to `CLOSED` as moot;
  - `1143-cursor-grok-config-permission-mode-check` stays `OPEN` with the field result added.

### Renumbered tasks

<!-- prettier-ignore -->
| Old | New | Task |
| --- | --- | --- |
| 1 | — | Cursor `approvalMode` advisory (dropped) |
| 2 | 1 | OpenCode V2 `permissions` ask rules and the OpenCode boundary comment; no longer depends on another task |
| 3 | 2 | `providers.md` live-check row, ledger rows, `dist/` rebuild, mirror re-render, dogfood; depends on Task 1 |

Manual Verification Step 3 becomes Step 1.

### Dropped

- The two Cursor assumptions (the CLI reads `approvalMode` from `~/.cursor/cli-config.json`; `"unrestricted"` keeps the guard in force): the field test showed neither Cursor surface reads that file.
- **Task 1, the Cursor `approvalMode: "allowlist"` advisory in `alignmentFindings`:** Cursor CLI grok 2.0.25 and Cursor IDE 3.35.11 do not read `~/.cursor/cli-config.json`, so the advisory would name a key that changes nothing.
- **Success Criterion (1), the two Cursor Process Sketch lines, the Cursor steps of the Concrete Example, and the six Cursor Edge Case rows:** they described the dropped advisory.
- **The three Cursor tests in `host-permissions.test.ts`:** they tested the dropped advisory.
- **The `approvalMode` advice in the `providers.md` § Smooth managed runs Cursor row:** the advice would be wrong. #1282 Task 5 rewrites that row from the field results.
- **Manual Verification Step 1 (Cursor advisory on the owner's machine):** nothing to check once the advisory is gone.
- **Manual Verification Step 2 (Cursor CLI with `"unrestricted"`):** the #1282 field test ran it. Task 2 records its result.
- **The future-phase automated Cursor live check:** it tested a key the CLI does not read.

@cbartens, please review this revision. It needs your re-confirmation of the `.bkit/version` sensitive item. The `host-permissions.ts` item only shrinks.

## Issue comment — posted 2026-12-20T04:10:42.000Z

## Owner accepted the revision

On 2026-12-20, relayed by the #1094 manager, the owner answered the [revision comment](https://github.com/cbartens/bkit/issues/1143#issuecomment-7880243707) with "yes accept 1143 and approve .bkit/version".

The plan file records this in commit `82b7620c2`: the three checklist confirmations and the `.bkit/version` sensitive-file entry now quote the answer. No task changed. The build hold for #1282 is lifted, and this issue joins the build queue.

## Issue comment — posted 2026-12-22T02:34:46.000Z

**Answered: Q21 A · Approve the specified scope and limits, by owner, 22 December 2026 at 02:41 UTC.**

## Q21 · Reply in the manager chat

**Recommend A · Step 2.** The [revised scope](https://github.com/cbartens/bkit/issues/1143#issuecomment-7880243707) limits the work to a missed OpenCode V2 format. A user with a valid top-level ask should see the existing advisory. A per-agent override stays outside this check. Reuse the existing reader. No settings edits or new policy. The earlier prerequisite for the skills plan has already landed.

### Scope and options

[#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143)

**Q21 — Finish the narrowed OpenCode check**

The advisory will report top-level OpenCode V2 `ask` rules. The build worker changes `jsonAsks` in `.bkit/core/engine/checks/after/host-permissions.ts`, tests the boundaries and refreshes the compiled file and `.bkit/version` hash for `.bkit/providers.md`. I will verify that per-agent permissions, Cursor’s obsolete setting and the separate owner-answer exceptions remain untouched.

- A) Proceed with the revised large plan.
- B) Hold this change. Independent work continues.

I recommend A under decision step 2. The [revised plan](https://github.com/cbartens/bkit/issues/1143#issuecomment-7880243707) records the field-test result. Without a reply this change stays on hold.

```text
Q21 A
```

```text
Q21 B
```

Normal review, test and retry limits apply. Stop before any additional protected change. Reply in the manager chat.

<!-- manage-1094:question-21 -->

## Issue comment — posted 2026-12-22T10:58:57.000Z

### Reopened build — handover correction

The [automated handover](https://github.com/cbartens/bkit/issues/1143#issuecomment-7948079488) repeated a question from the earlier build. No answer to that question is requested here. The [current setup failure](https://github.com/cbartens/bkit/issues/1143#issuecomment-7948071452) occurred because the workflow resumed that old run. Its input, decision and handover are preserved. The next run uses the [accepted two-task plan](https://github.com/cbartens/bkit/issues/1143#issuecomment-7880262130) for the OpenCode V2 advisory. No earlier finding was accepted or waived.

## Issue comment — posted 2026-12-22T11:04:53.000Z

**Answered: A — Accept the two-task plan, by owner, 22 December 2026 at 22:54 UTC.**

[#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143)

### Q65 — Accept the two-task plan for this build?

[Q21 A](https://github.com/cbartens/bkit/issues/1143#issuecomment-7934548650) approved the narrowed advisory. The [new run](https://github.com/cbartens/bkit/issues/1143#issuecomment-7948239806) reports `reviewed: false`. Its plan is unchanged and passed validation with four planned tests. All 248 earlier files are preserved. The old Task 64 question does not apply.

**A) Accept — continue with the OpenCode V2 advisory and the measured Cursor documentation update.**

**B) Stop — stop the build before implementation.**

**Recommended A under Decision order step 2.** Report top-level OpenCode V2 `ask` rules beside existing V1 findings. Leave per-agent rules, host settings and owner-answer exceptions alone. Document the Cursor result. Keep sensitive edits within Q21 A, with the compiled file and generated providers hash only. Stop on any additional protected change.

The installed `ask:build.plan` rule reserves each run's acceptance for you. Until your reply the worker waits. Reusing a prior approval for an unchanged plan would require a change to that rule.

Paste one reply in [build 1143 · Guard: refuse once instead of asking; manager reviews retries](codex://threads/01a29d60-015b-7593-868a-cf11ee9f5594).

```text
A
```

```text
B
```

## Issue comment — posted 2026-12-23T02:35:02.000Z

The automated workflow and its acceptance criteria are now tracked in [#1347 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/1347). [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260) now covers only the manual prompt, revisions and feedback from real runs. The original design link and decision identifiers still apply.

## Issue comment — posted 2026-12-23T03:40:23.000Z

[#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143)

### Q80 — File a separate bug to keep cleanup tests inside disposable fixtures?

During the Step 10 gate at `ea819db3c`, the test runner used a short temporary path inside the main checkout. The fixture in `.bkit/core/engine/audits/templates/tmp-prune.test.ts` creates a directory under the system temporary root. The template resolves its working directory to the enclosing Git root. This directed cleanup at the main checkout’s ignored `tmp/` directory.

The first assertion reported 8,059 files and 2,258 folders removed instead of two files and one folder. The second reported one file and two folders. The gate log contains counts only. Older scratch evidence is missing. The journal remains, and all four pre-existing tracked diffs still match their earlier digests. No local Time Machine snapshot was available. An inventory of everything removed cannot be established.

The original gate remains unverified. All workers have been instructed to check that temporary roots are outside Git before further tests. This does not fix the fixture for other users. No corresponding open issue was found.

**A — File a separate bug only. Recommended under Decision order step 1.** Scope it to isolating the cleanup test and verifying an enclosing checkout’s temporary files remain untouched with a disposable outer fixture. Keep normal cleanup behavior. No fix, retry, release change, scope addition to this build or automatic start. The tracker rule needs owner confirmation because I found no recorded standing grant for this filing.

**B — Keep the incident here only.** This is the default without a reply. The same test isolation precautions stay in place.

Reply in the manager chat.

```text
Q80 A
```

```text
Q80 B
```

## Issue comment — posted 2026-12-23T04:30:41.000Z

**Answered: A — Run the three isolated checks, then the unchanged gate once if they pass, by owner, 23 December 2026 at 05:37 UTC.**

[#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143)

### Q82 — Resume verification once in an isolated test directory?

The [cleanup incident](https://github.com/cbartens/bkit/issues/1143#issuecomment-7978189869) occurred because the temporary directory was inside the main checkout. The worker’s diagnosis confirms that both cleanup tests reached its ignored `tmp/`. The journal, tracked changes and active evidence survived. I reconstructed the earlier 45-commit backup and accounted for 12 former branch tips. Some old scratch files and logs remain missing. Q80 covers filing a separate bug only.

At `ea819db3c`, the two changed host-permission source and test files have 87 additions and one deletion. All 24 relevant cases passed. The engine selected 870 files from a prior passing snapshot. The wider run reported 194 unit failures, missing process supervision and cancellation failures. It ended at 3,600 seconds with no overall verdict. Fixing where the tests run cannot by itself explain all failures.

**A — Check isolation and host support first, then return to the same gate once. Recommended under Decision order step 1.** The blocked diagnosis stops automatic retries. Both manager repair episodes remain and no grant has been used. Require a fresh private temporary directory outside every Git checkout for test data, reports and logs. Confirm that no Git directory or worktree override is inherited, and Git finds no checkout there. Stop if the effective root is uncertain. Use normal host approval for supported process and descriptor access. No retry of the refused process inspection.

Run only the existing `tmp-prune.test.ts`, `commands/lib.test.ts` and template `bkit-test-awake.test.mjs` checks serially. If all pass, run the unchanged Step 10 gate once through the normal queue. Preserve the log, configured snapshot, existing 1,200-second admission and 3,600-second hold limits. Stop on any failure, unexpected change, refusal, or further interruption. No source edits, settings changes, cleanup of the checkout, new allowance, bypass, waiver or push.

**B — Hold.** Keep the branch and evidence at Step 10. This is the default without a reply.

Reply in the manager chat.

```text
Q82 A
```

```text
Q82 B
```

## Issue comment — posted 2026-12-23T05:48:04.000Z

**Answered: A — Allow only the cancellation fixtures as scoped, by owner, 23 December 2026 at 05:49 UTC.**

[#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143)

### Q87 — Allow the cancellation test to use its own disposable folders during the gate?

[Q82 A](https://github.com/cbartens/bkit/issues/1143#issuecomment-7979395278) required all test data outside Git and a stop on any mismatch. At `ea819db3c`, the new private root and a nested fixture passed the checks. No test or gate started. Both repair episodes remain available.

The cleanup test that caused [the incident](https://github.com/cbartens/bkit/issues/1143#issuecomment-7978189869) and `commands/lib.test.ts` use the system temporary directory. Keep that directory outside Git. The cancellation test in `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:1062–1090` creates its own unique folder under the working directory’s `tmp/` and gives that folder to a child. The installed script has the same behavior. These children exercise process cancellation. They do not call the cleanup test. The normal gate runs from the feature worktree.

**A — Allow only that fixture behavior. Recommended under Decision order step 3.** Run the standalone cancellation check from the verified external root using the original test by absolute path and existing runner limits. Keep the cleanup and library tests on the external temporary root. If the three serial checks pass, allow the existing cancellation suites during the unchanged gate to create and remove their own temporary fixtures in the feature worktree. Verify that its `tmp/` is a real directory within that worktree. Keep the gate’s own temporary root, cleanup tests, reports and logs outside Git. Stop on uncertain isolation, unexpected scope, refusal or failure.

All other Q82 conditions remain. One unchanged Step 10 gate, normal host approval, 1,200-second admission and 3,600-second hold, no source changes, cleanup of existing files, extra allowance or push. This changes only the isolation boundary for those cancellation fixtures. Q80 remains a separate filing decision.

**B — Hold.** Keep Step 10 paused with all checks unused. This is the default without a reply.

Reply in the manager chat.

```text
Q87 A
```

```text
Q87 B
```

## Plan — docs/plans/202612/1143-guard-refuse-instead-plan.md — last committed 2026-12-23T03:05:32.000Z

<!-- bkit:anchor
baseSha: 5a94edb1ce54a24e69a4a7e0660f779a5863a2c5
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Close the OpenCode user-settings alignment gap Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

**Workstreams:** None. No parent design exists; this plan covers the re-opened gap of #1143 only, with no workstream dependencies.

**Scope source.** The newest #1143 comment, "Scope revision (owner, 2026-12-19)", sets the scope. #1143 landed on `dev` as `09736d04d` on 2026-12-05 and was re-opened under #1283 on 2026-12-18 for one five-host parity gap. The landed plan `docs/plans/202612/1143-guard-refuse-instead-plan.md` is context only. Per the owner's #1283 guidance ([comment 7856515522](https://github.com/cbartens/bkit/issues/1283#issuecomment-7856515522)), a re-opened issue closes only its identified host gaps; it is not re-planned.

**Problem.** `bkit check` reports user-level host settings that make a host stop and ask a person, which halts an unattended run. `detectUserHostSettings` in `.bkit/core/engine/checks/after/host-permissions.ts` reads the user-level file of all five hosts (`USER_FILES`), but:

- `alignmentFindings` checks a permission or approval mode for Codex (`approval_policy`, `approvals_reviewer`, sandbox keys), Claude (`permissions.defaultMode`) and Antigravity (`permissionPreset`) only. Cursor needs no branch: the #1282 field tests ([Cursor CLI](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096), [Cursor IDE](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879876183)) found that Cursor CLI grok 2.0.25 reads `~/.grok/config.toml` and ignores `~/.cursor/cli-config.json` (`"approvalMode": "allowlist"` there had no effect in any mode), and Cursor IDE 3.35.11 keeps its Run Mode in app state. No Cursor file `bkit check` reads holds a prompting mode.
- `jsonAsks` reads OpenCode's V1 `permission` map (`permission.<tool>: "ask"` or `permission.<tool>.<pattern>: "ask"`) only. OpenCode 2.1.4 also accepts a top-level V2 `permissions` array of rules `{ action, resource, effect }`, where `effect` is `allow`, `deny` or `ask` (the `Permission.Rule` schema in the installed `opencode` binary). An `ask` rule there halts a run the same way and is not reported today.

**Already on `dev`.** Commit `1c93c9723` added the OpenCode boundary ("no separate global permission-mode preset outside its permission rules") to `.bkit/core/.bkit/providers.md` § Verified host limitations and § Guardrails (live-check table). This plan adds no second copy there; it adds the matching code comment in `host-permissions.ts`, as the scope revision asks.

**Goal.** `bkit check` lists OpenCode V2 `ask` rules beside V1 ones, in both the user-level file and the repo-root `opencode.json`, and the `providers.md` § Guardrails live-check table records the measured Cursor result. Every finding stays an advisory, and no file is written.

**Related Issues:**

- #1143 — Guard: refuse once instead of asking; manager reviews retries (open) — https://github.com/cbartens/bkit/issues/1143
- #1283 — Feature: Close host parity gaps and gate them pre-release (open) — https://github.com/cbartens/bkit/issues/1283
- #1234 — Let the owner answer from any chat through the host's Allow prompt (open) — https://github.com/cbartens/bkit/issues/1234
- #1279 — Check ideal host settings at manage start via bkit tips (open) — https://github.com/cbartens/bkit/issues/1279. Its Task 1 updates `host-permissions.ts` to "refine Claude/Codex/Antigravity/Cursor/OpenCode smooth-run checks", whose OpenCode part Task 1 closes, and to exempt #1234's `--by=owner` ask rows. Same functions and test file as Task 1; landing order is Q6 (owner answer A: this plan lands first, and #1279 reuses the findings from Task 1).
- #1282 — Ship aligned smooth-run host settings across all five hosts (open, revision awaiting owner review) — https://github.com/cbartens/bkit/issues/1282. Its Task 2 changes the Codex branch of `alignmentFindings`, passes `cwd` to `detectUserHostSettings` and replaces the `approval_policy = "untrusted"` test in `host-permissions.test.ts`; its Task 3 changes the Claude and Antigravity branches; its Task 5 edits other sections of `.bkit/core/.bkit/providers.md`, not the § Guardrails live-check table that Task 2 edits. Landing order is Q6 (owner answer A: #1282 merges onto this plan's change).
- #1171 — Use each host's own hard deny, with bkit's guard filling the gaps (closed) — https://github.com/cbartens/bkit/issues/1171
- #1280 — Document what makes bkit-manage runs smooth across every host (closed) — https://github.com/cbartens/bkit/issues/1280
- #985 — Install: settings merge cannot take back a permission bkit shipped (open) — https://github.com/cbartens/bkit/issues/985
- #1041 — Host-neutral install and checks sit in the Claude and Cursor parts (open) — https://github.com/cbartens/bkit/issues/1041
- #1069 — Live desktop-app checks (open) — https://github.com/cbartens/bkit/issues/1069
- #249 — Claude/Cursor/OpenCode YOLO mode (open) — https://github.com/cbartens/bkit/issues/249

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

The owner runs `bkit check` on a machine where OpenCode would stop an unattended run to ask a person. `bkit check` names the setting, the file and the fix, and changes no file.

### Success Criteria

(1) `bkit check` lists OpenCode V2 `permissions` rules with `effect: "ask"` in the user-level file and the repo-root `opencode.json`, beside V1 `permission` asks. (2) Every new finding is an advisory, and no host file is written. (3) `host-permissions.ts` states in a code comment that OpenCode has no separate global permission-mode preset, so its only user-level check is its ask rules.

### Process Sketch

- **WHEN** the user-level OpenCode file or the repo-root `opencode.json` holds a V2 `permissions` rule whose `effect` is `"ask"` **→ THEN** the ask advisory lists it as `{action}.{resource}: ask`, counted together with any V1 `permission` asks in the same file.
- **IF** a V2 rule's `effect` is `"allow"` or `"deny"`, or the rule is not an object with a string `action` **→ THEN** it is not listed.
- **IF** the host file cannot be parsed **→ THEN** no finding is reported for it.

### Concrete Example

**Setup:** The owner works on a machine with OpenCode installed. `~/.config/opencode/opencode.jsonc` holds `"permissions": [{ "action": "shell", "resource": "git push *", "effect": "ask" }]`.

**Steps:**

1. The owner runs `bkit check` → the advisories include `host-user-ask-…` for `~/.config/opencode/opencode.jsonc`: the file holds 1 ask rule, `shell.git push *: ask`, with the existing advice that an ask rule halts an unattended run.
2. The owner removes the OpenCode rule and runs `bkit check` again → the advisory does not appear.

**Outcome:** `bkit check` names the OpenCode rule that would halt an unattended run, and after the owner's fix it reports none. bkit wrote no file.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| An OpenCode file holds a V1 `permission.bash` ask and a V2 `permissions` ask | One ask advisory that says the file holds 2 ask rules and lists both. |
| A V2 rule has `effect` `"allow"` or `"deny"` | Not listed. |
| A V2 entry is a string, `null`, or an object without a string `action` | Skipped; no crash. |
| A V2 rule with `effect` `"ask"` has no string `resource` | Listed as `{action}: ask`. |
| A V2 `ask` rule is followed by an `allow` rule for the same `action` and `resource`, which wins in OpenCode's ordered rules | The `ask` rule is still listed, as an advisory; `jsonAsks` does not evaluate rule order, as for V1 today. |
| A Claude or Cursor file whose `permissions` is an object | Read as today (`permissions.ask`); the V2 array path does not apply. |
| The OpenCode file is `.jsonc` with comments and trailing commas | Parsed through the existing comment stripping; V2 asks are listed. |
| Every finding | `severity: "advisory"`, never `blocker`; no host file is written. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md` § Tiers this project has. The checks read real temporary files and spawn no process, so they sit in the Unit tier next to the existing `host-permissions` tests.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A user-level OpenCode file with a V2 `permissions` rule of `effect: "ask"` yields an ask advisory, of `severity: "advisory"`, listing `{action}.{resource}: ask`, and the file stays byte-identical | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 1 |
| A repo-root `opencode.json` with a V2 `ask` rule yields a `host-local-ask` advisory | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 1 |
| V1 and V2 asks in one file are counted together, a V2 `ask` rule without a string `resource` is listed as `{action}: ask`, a V2 `ask` rule that a later `allow` overrides is still listed, and `allow` / `deny` rules and malformed V2 entries are skipped | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 1 |
| A V2 `ask` rule in `opencode.jsonc` with comments and a trailing comma is listed | Unit | `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts` | 1 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. Confirmed by the owner ("Yes" to "Accept the #1143 plan, including the host-permissions.ts and .bkit/version edits and the Cursor check before the build?", relayed by the #1094 manager on 2026-12-20). The revision of 2026-12-20 removes the Cursor criterion, sketch lines, example steps, edge cases and tests after the #1282 field tests; the owner accepted it ("yes accept 1143 and approve .bkit/version", relayed by the #1094 manager on 2026-12-20).

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

No breaking change: no signature, export, file name or CLI flag changes, and every new finding is an advisory that never blocks `bkit check`. No new finding id. Names:

- V2 ask entries appear in the existing `host-user-ask-*` and `host-local-ask-*` advisories as `{action}.{resource}: ask`.
- Consumer-visible effect: a consumer whose OpenCode file holds a V2 `ask` rule sees one new advisory on the next `bkit check`.

**Sensitive-file changes:**

- `.bkit/core/engine/checks/after/host-permissions.ts` (`bkit check` code), Task 1: reads the OpenCode V2 `permissions` array in `jsonAsks`, and adds the OpenCode boundary comment. The revision of 2026-12-20 removes the Cursor `approvalMode` advisory from the approved change and adds nothing to it. Approved by the owner ("Yes" to "Accept the #1143 plan, including the host-permissions.ts and .bkit/version edits and the Cursor check before the build?", relayed by the #1094 manager on 2026-12-20).
- `dist/checks/after/host-permissions.js` (compiled `bkit check` code), Task 2: regenerated by `pnpm build` from the source above, with no hand edit.
- `.bkit/version` (canonical hashes that `bkit check` drift detection compares), Task 2: the `.bkit/providers.md` hash is re-pinned by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, with no hand edit. The revision of 2026-12-20 changes which `providers.md` row the re-pin follows (the § Guardrails live-check table Cursor row, not the § Smooth managed runs Cursor row), and the owner re-confirmed this item ("yes accept 1143 and approve .bkit/version", 2026-12-20). Approved by the owner ("Yes" to "Accept the #1143 plan, including the host-permissions.ts and .bkit/version edits and the Cursor check before the build?", relayed by the #1094 manager on 2026-12-20).

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above. Confirmed by the owner ("Yes" to "Accept the #1143 plan, including the host-permissions.ts and .bkit/version edits and the Cursor check before the build?", relayed by the #1094 manager on 2026-12-20). The revision of 2026-12-20 removes the Cursor finding id and narrows the `host-permissions.ts` item; the owner accepted it and re-confirmed the `.bkit/version` item ("yes accept 1143 and approve .bkit/version", relayed by the #1094 manager on 2026-12-20).

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Resolved by the #1282 field tests (2026-12-20):** both Cursor assumptions below were wrong or moot. Cursor CLI grok 2.0.25 does not read `~/.cursor/cli-config.json` (`Config Sources: User: ~/.grok/config.toml`), and `"approvalMode": "allowlist"` there had no effect in `default`, `auto`, `acceptEdits`, `bypassPermissions` or `--always-approve`; Cursor IDE 3.35.11 ignores the file too ([Cursor CLI](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096), [Cursor IDE](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879876183)). The Cursor advisory is removed.
- **Assumption:** V2 ask rules are shown as `{action}.{resource}: ask` (for example `shell.git push *: ask`), the same shape as the V1 `{tool}.{pattern}: ask` lines. → If the owner wants V2 rows marked apart, only the advisory text and three test strings change.
- **Assumption (settled by the owner's Q5 answer A, 2026-12-20):** only the top-level V2 `permissions` array is read, as the scope revision says; per-agent rules (`agent.<name>.permission`, `agent.<name>.permissions`) stay unread, as V1 per-agent rules are today. → A per-agent ask still halts a run with no advisory; deferral `1143-opencode-per-agent-permission-asks` records the gap.
- **Q1 — Cursor's newer settings file (resolved, owner answer 2026-12-20):** The Cursor command-line tool on this machine is a newer build that keeps its "ask before running" choice in a different file, `~/.grok/config.toml`, not in `~/.cursor/cli-config.json`. Should `bkit check` read that file too?
  - Answer: A) Check only the older file's setting, `approvalMode` in `~/.cursor/cli-config.json`, as the scope revision says. Decision: none; deferral `1143-cursor-grok-config-permission-mode-check` keeps the newer file. **Moot after the #1282 field tests:** the CLI does not read the older file, so this plan checks neither file.
- **Q2 — Which Cursor mode values to report (resolved, owner answer 2026-12-20):** Which values should `bkit check` report?
  - Answer: A) Only the ask-before-everything value, `"allowlist"`. Decision: `1143-cursor-approval-mode-allowlist-user-advisory`. **Moot after the #1282 field tests:** no Cursor value is reported; decision `1143-cursor-cli-ignores-user-cli-config-json` supersedes that row.
- **Q3 — Overlap with #1234 (resolved, owner answer 2026-12-20):** #1234 makes install write an owner-answer ask row into bkit's own host files, and `bkit check` could then report bkit's own row as if the repo had added it. Which change exempts bkit's own owner-answer ask rows, and in which order do the two land? The repo check reads the local Claude settings file, every Codex rules file, the repo-root OpenCode file and the project Cursor file (`readLocalAsks` reads `.claude/settings.local.json`, every `.codex/rules/*.rules`, the repo-root `opencode.json` and `.cursor/cli.json`), not `.claude/settings.json` or `.opencode/opencode.json` as the orchestrator note says. So two of #1234's rows would be reported: the Codex `prompt` rule in `.codex/rules/bkit.rules`, as `host-local-ask-codex-rules-bkit-rules` with the text "they are this repo's own rules", and the Cursor `permissions.ask` row #1234 writes into `.cursor/cli.json` "if Cursor CLI supports a project-level ask rule", as `host-local-ask-cursor-cli-json`; today's object read in `jsonAsks` already reports that row, with or without this plan. #1234 writes the OpenCode row as V1 `permission.bash` into `.opencode/opencode.json`, which no check reads, and this plan's `jsonAsks` change reads only the V2 array. #1234's plan does not edit `host-permissions.ts`, so the two plans touch different code and either can land first. #1279 Task 1 also plans "exempting `#1234` `--by=owner` ask rows from stray-ask friction" in `host-permissions.ts`.
  - Answer: A) #1234 exempts its own rows, the Codex one in `.codex/rules/bkit.rules` and the conditional Cursor one in `.cursor/cli.json`, in `readLocalAsks`, with the test, in its own change. No task in this plan touches `codexPromptCalls` or `readLocalAsks`. Decision: `1143-1234-exempts-its-own-owner-answer-ask-rows`.
- **Q4 — Narrative and Success Criteria (resolved, owner answer 2026-12-20):** No design or change-shape issue supplied them.
  - Answer: A) Adopt the draft as written. The Narrative and Success Criteria in § Acceptance Scenario carry the draft word for word. Decision: none.
- **Q5 — Per-agent OpenCode rules (resolved, owner answer 2026-12-20):** Should this change read each OpenCode agent's own permission rules?
  - Answer: A) Leave them out. Decision: none; deferral `1143-opencode-per-agent-permission-asks` records the gap.
- **Q6 — Landing order with #1279 and #1282 (resolved, owner answer 2026-12-20):** In which order do they land, and does this plan close #1279's Cursor and OpenCode item? Task 1 supplies the OpenCode detection that #1279's item asks for (`jsonAsks` in `host-permissions.ts`); #1279 still wires it into `bkit tips --workflow=manage`.
  - Answer: A) Land this plan first; #1279 reuses the OpenCode findings from Task 1 instead of planning a second copy, and #1282 merges onto them. Decision: none.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. Confirmed by the owner ("Yes" to "Accept the #1143 plan, including the host-permissions.ts and .bkit/version edits and the Cursor check before the build?", relayed by the #1094 manager on 2026-12-20), after his "Yes" to Q1-Q6 answered A. The #1282 field tests settled the two Cursor assumptions, and the revision of 2026-12-20 removes the Cursor check; the owner accepted it ("yes accept 1143 and approve .bkit/version", relayed by the #1094 manager on 2026-12-20).

---

## Alternative Approaches & Recommendations

- **Smallest approach (the plan takes it):** the owner's 2026-12-19 scope revision on #1143 settles it, with no source design. Extend `jsonAsks` in `host-permissions.ts` with a V2 array read, add the OpenCode boundary comment, and record the measured Cursor result in the Cursor row of `.bkit/core/.bkit/providers.md` § Guardrails live-check table. It leaves out the Cursor CLI's `~/.grok/config.toml` mode (deferral `1143-cursor-grok-config-permission-mode-check`) and per-agent OpenCode rules (Q5), and gives up an advisory for those settings. Decision order step 1: anything larger widens the owner's scope.
- **Rejected — a separate V2 reader function** for OpenCode: a second parse path for the same files, and a second place to keep in step with `jsonAsks`. Decision order step 5 (maintainability: fewest moving parts).
- **Taken after the #1282 field tests — a docs-only close for Cursor:** the owner's live inspection found `approvalMode` in `~/.cursor/cli-config.json`, but the field tests showed neither Cursor CLI grok 2.0.25 nor Cursor IDE 3.35.11 reads it, so an advisory on it would name a key that changes nothing. Decision order step 3 (measured evidence) overturns the earlier owner answer (step 2); the owner reviews the revision.
- **Rejected — a second copy of the OpenCode boundary in `providers.md`:** `1c93c9723` already records it in § Verified host limitations and the live-check table. Decision order step 5, goal `One home per fact`.
- **Not taken — also reading `[ui] permission_mode` in `~/.grok/config.toml`:** the #1282 field tests confirmed Cursor CLI grok 2.0.25 reads that file, but adding a sixth user-level file widens this plan's scope, so it stays deferred under `1143-cursor-grok-config-permission-mode-check`, next to #1283's Grok Build compatibility work.

## Out of Scope

The issue has no `Out of Scope` section; its `Constraints and non-goals` describe the landed 2026-12-05 build. The plan leaves out:

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Reading `[ui] permission_mode` in `~/.grok/config.toml`, the user-level mode of the newer unified Cursor CLI | `Exempt`: the #1282 field tests confirmed grok 2.0.25 reads this file and not `~/.cursor/cli-config.json`, but adding a sixth user-level file widens scope | `docs/deferrals.jsonl` key `1143-cursor-grok-config-permission-mode-check` (`needs-decision`); #1283 |
| Per-agent OpenCode rules (`agent.<name>.permission`, `agent.<name>.permissions`) | `Exempt`: the scope revision names the top-level V1 map and V2 array only (Q5, owner answer A) | `docs/deferrals.jsonl` key `1143-opencode-per-agent-permission-asks` (`needs-decision`) |
| The Cursor cell of the `providers.md` § Permissions / auto-approve Modes row reads "Implicit per-mode (Composer / Agent / Background)" | `Moot`: the deferral assumed the CLI's `approvalMode` is a real mode setting, and the #1282 field tests showed the CLI does not read it | Deferral `1143-providers-md-cursor-modes-cell-names-cli-approval-mode` closed with this revision; #1282 Task 5 rewrites the Modes row from the field results |
| Cursor `sandbox.mode` / `--sandbox` in `~/.cursor/cli-config.json` | `Moot`: the #1282 field tests showed neither Cursor CLI grok 2.0.25 nor Cursor IDE 3.35.11 reads that file | Deferral `1143-cursor-cli-sandbox-mode-unattended-check` closed with this revision; #1282 Task 5 documents the IDE Run Mode that does matter |
| Claude `permissions.defaultMode = "manual"`, the prompting mode name in Claude 2.1.353 per #1282's field test, which the Claude branch of `alignmentFindings` does not flag (it flags `"default"` and `"plan"`) | `Exempt`: a separate host gap in the same function, outside the scope revision | `docs/deferrals.jsonl` key `1143-claude-default-mode-manual-not-flagged` (`scope-declared`); #1282 Task 3, which closes the deferral when it lands |
| The re-opened feature reuses its log folder, which still holds the landed build's artifacts (`build-tests-red-1-1.md`, `build-plan-verify-1-1.md`, `build-group-gate-1-1.md`) and build rows in `status.jsonl` whose names and group numbers the new Group 1 reuses; confirming that `/bkit-build` scopes resume and red records to the new invocation | `Exempt`: workflow-engine work outside this plan's touched surfaces | `docs/deferrals.jsonl` key `1143-reopened-feature-log-folder-build-resume-scoping` (`scope-declared`); a workflow-engine change |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Exempt bkit's own `--by=owner` rows from the `host-local-ask` advisory: the Codex `prompt` row in `.codex/rules/bkit.rules` and the conditional Cursor `permissions.ask` row in `.cursor/cli.json` | #1234 — Let the owner answer from any chat through the host's Allow prompt (`plan-related-issues.md:1692`) | `readLocalAsks` / `codexPromptCalls` in `host-permissions.ts`, and `jsonAsks` (Task 2) for the Cursor row | Keep with #1234, which creates the rows (Q3, owner answer A). |
| Cursor and OpenCode readable-settings checks for `bkit tips --workflow=manage`, plus the `--by=owner` exemption | #1279 — Check ideal host settings at manage start via bkit tips (Task 1) | `jsonAsks` in `host-permissions.ts` and `host-permissions.test.ts`: Task 1 | Keep in #1279; #1279 reuses the findings from Task 1 instead of planning them again (Q6, owner answer A). |
| Codex home advisories, `detectUserHostSettings(cwd)`, the Claude and Antigravity branches, the user-level byte-identical integration test and the other `providers.md` edits | #1282 — Ship aligned smooth-run host settings across all five hosts (Tasks 2, 3 and 5; revision awaiting owner review) | `alignmentFindings` / `detectUserHostSettings` and `host-permissions.test.ts`: Task 1 adds a comment and tests there; `.bkit/core/.bkit/providers.md`: Task 2 edits only the § Guardrails live-check table | Keep in #1282; record the landing order in both plans (Q6, owner answer A). |
| Flag Claude `permissions.defaultMode = "manual"` beside `default` and `plan` | #1282 field results (`plan-related-issues.md:1428`); `Out of Scope` row above | `alignmentFindings` Claude branch: the function Task 1 adds a comment beside | Now #1282 Task 3. |
| The commit-time formatter rewraps a source after `bkit upgrade` rendered its mirror, which leaves drift | `docs/failures.jsonl` key `commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift` | Task 2 renders `.bkit/providers.md` and is then committed | No action: the edited Cursor row sits in a `prettier-ignore` table, and Task 2's `DONE WHEN` runs `prettier --check` on both copies. |
| `codexValue` reads only double-quoted TOML strings, so `sandbox_mode = 'workspace-write'` is missed | `docs/deferrals.jsonl` key `1257-feature-unblock-bkit-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-240-d18dfde9` (`LOW`, `OPEN`) | `codexValue` in `alignmentFindings`' Codex branch, the function Task 1 adds a comment beside | Keep deferred; fold in only on an owner decision (a bounded edit with one test in `host-permissions.test.ts`). |

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. The change reads one more key (the OpenCode V2 `permissions` array) from host files `bkit check` already reads, writes no file (the existing "never writes a user-level file" test keeps covering it), and prints only permission patterns, which the current ask advisories already print. No credential or `.env` content is read (`docs/security.md` § Trust boundaries).

- [ ] **New API Route** — not applicable.
- [ ] **New DB Table/Column** — not applicable.
- [ ] **Role-Gated Mutation** — not applicable.
- [ ] **User Input** — not applicable: the host files are parsed through the existing `parseObject` (plain JSON, then comment-stripped JSON); an unparsable file yields no finding.
- [ ] **PII** — not applicable: no log is written; the advisory names the user's own file path, as the existing advisories do.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package is added or removed; `package.json` and `pnpm-lock.yaml` stay in sync.
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` (2026-12-19) lists patch and minor drift only on dev tools (`vitest` 5.1.0 → 5.1.2, `oxlint` 1.92.0 → 1.97.0, `prettier` 3.9.10 → 3.10.2, `@types/node` 24 → 26, `vite` 6 → 8) and `cross-spawn` 7.1.2 → 8.0.0; none blocks this build. Node `v24.22.0`, pnpm `10.34.9`. Host CLIs read for evidence: `opencode v2.1.4`, `cursor-agent` printing `grok 2.0.21 … [unified]`.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** every file the runbook names is in this worktree and readable; the owner answered Q1-Q6 on 2026-12-20.
- [ ] **Project Context:** `docs/decisions.jsonl` rows `1143-guard-denies-once-instead-of-asking-manager-reviews`, `1143-guard-stops-accidents-not-deliberate-bypass`, `1143-cursor-live-check-no-login` and `1143-prompting-hosts-and-opencode-webfetch-refused-once` read; `docs/knowledge.jsonl` holds no row on Cursor or OpenCode permission files (`kn-34-opencode-spec-churn-pin-the-probed-version-not-a-naive-ne` is the nearest, on version pins); `docs/deferrals.jsonl` row `1257-feature-unblock-bkit-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-240-d18dfde9` touches the same file (see `Suggested Scope Expansion`).
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` assessed through `.agents/docs.md`; see `Documentation Consultation`. The test strategy follows `docs/testing.md` § Which tier does a behaviour need? (Unit, real temporary files, no mocks).
- [ ] **Prerequisite Plans:** None. #1234 is independent of this plan, and exempts its own owner-answer ask rows in its own change (Q3, owner answer A). #1279 and #1282 (on hold) plan edits to the same functions (`alignmentFindings`, `detectUserHostSettings`, `jsonAsks`) and the same test file, `host-permissions.test.ts`, and #1282 edits other sections of the same `providers.md`; neither is a prerequisite; this plan lands first, and the later one merges onto it (Q6, owner answer A). #1279 reuses the OpenCode findings from Task 1 instead of planning them again.

### Conditional

- [ ] **Secrets & Env Vars:** not applicable — no credential, and no new environment variable (`BKIT_OPENCODE_USER_CONFIG` exists already).
- [ ] **Schema State:** not applicable — no database.
- [ ] **Architecture & UI:** the change stays in post-install checks (`docs/architecture.md` § Install Lifecycle (Three Phases), phase 3, `.bkit/core/engine/checks/after/`); no UI.
- [ ] **Observability:** not applicable — the findings are `bkit check` advisories, the existing output channel for this file; no log, audit table or trace is added.
- [ ] **Deployments & Setup:** not applicable — no release, CI or local-setup change.
- [ ] **Notifications:** not applicable — no alert or toast.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — the change is in post-install checks | `docs/architecture.md` § Install Lifecycle (Three Phases), § File placement | covered | None. No new file; `checks/` already holds the module. |
| technology | `docs/technology.md` | yes — TypeScript engine code and Vitest tests | `docs/technology.md` § stack table (TypeScript, Vitest), § conventions (test placement) | covered | None. |
| security | `docs/security.md` | yes — `bkit check` reads user-level host files | `docs/security.md` § Trust boundaries (CLI and project hooks row) | covered | None. Reads only; no file is written and no secret is read (see `Security & Privacy`). |
| testing | `docs/testing.md` | yes — new unit tests | `docs/testing.md` § Tiers this project has, § Where tests live, § Which tier does a behaviour need?, § Test first | covered | None. Tests go in the two existing colocated `host-permissions` test files. |
| data schema | `docs/data-schema.md` | no — no database or ledger shape changes | none | none | None. |
| observability | `docs/observability.md` | no — no log, trace or audit row is added; findings are `bkit check` advisories | none | none | None. |
| deployments | `docs/deployments.md` | no — no release, CI or branch change | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| noise | `docs/noise.md` | no — no signal is downgraded | none | none | None. |
| setup | `docs/setup.md` | no — no local-setup change | none | none | None. |
| capabilities | `docs/capabilities.md` | yes — reuse search | `grep -n -i "host-permissions\|host permission\|bkit check" docs/capabilities.md` | none | No row covers host permission checks; the capability is extended in place (`Reuse Inventory`), so no row is added. |
| host differences | `.bkit/providers.md` (source `.bkit/core/.bkit/providers.md`) | yes — canonical home for per-host permission settings | `.bkit/core/.bkit/providers.md` § Guardrails (live-check table), § Verified host limitations (OpenCode row) | partial | The OpenCode boundary is already documented (`1c93c9723`). The Cursor row of the § Guardrails live-check table still says the check needs a login and names `~/.cursor/cli-config.json` (with `approvalMode`) as the user-level file; Task 2 records the #1282 field result. |
| decisions and knowledge | `docs/decisions.jsonl`, `docs/knowledge.jsonl` | yes | folded rows listed in `Pre-Flight` § Project Context | covered | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

No database. The change reads host configuration files only and writes nothing.

### Data Schema Usage

None. Inputs are host files, not a schema: `~/.config/opencode/opencode.json[c]` and the repo-root `opencode.json` (V1 `permission`, V2 `permissions`).

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| List OpenCode V2 `permissions` ask rules | `.bkit/core/engine/checks/after/host-permissions.ts` | `rg -n "jsonAsks\|permission\[" .bkit/core/engine/checks/after/host-permissions.ts`; read `jsonAsks`, `localJsonAsks`, `detectUserHostSettings`; OpenCode 2.1.4 binary schema (`Permission.Rule`, top-level `permissions` "Ordered tool permission rules applied to agent tool use") | `jsonAsks` — covers Claude / Cursor `permissions.ask` and OpenCode V1 `permission`, missing the V2 array | EXTEND | Read a top-level `permissions` array beside the existing object read; both callers (`localJsonAsks`, `detectUserHostSettings`) pick it up with no change. |
| State the OpenCode "no global mode preset" boundary in code | `.bkit/core/engine/checks/after/host-permissions.ts` | `rg -n "no separate global permission-mode preset" .bkit/core/.bkit/providers.md` (2 hits, from `1c93c9723`); `rg -n "opencode" host-permissions.ts` (no boundary comment) | `.bkit/core/.bkit/providers.md` § Verified host limitations — covers the docs, missing the code comment | EXTEND | A comment beside `alignmentFindings`; the docs stay the one home for the fact. |
| Record which file the Cursor CLI reads and the measured Cursor result | `.bkit/core/.bkit/providers.md` | `rg -n "approvalMode" .bkit/core/.bkit/providers.md` (live-check table only); read the § Guardrails live-check table Cursor row; #1282 field results (comments 7879524096, 7879876183) | § Guardrails live-check table, Cursor row — names `~/.cursor/cli-config.json` and `approvalMode`, which the CLI does not read | EXTEND | Correct that row in place; `.bkit/providers.md` is re-rendered by `bkit upgrade`. |

## Architecture & Component Changes

All changes extend existing files. No file is created or deleted.
**Ledger rows:** `1143-cursor-approval-mode-allowlist-user-advisory`, `1143-opencode-v2-permissions-array-read-beside-v1-permission`, `1143-opencode-no-user-level-mode-alignment-check`, `1143-cursor-grok-config-permission-mode-check`, `1143-opencode-per-agent-permission-asks`, `1143-providers-md-cursor-modes-cell-names-cli-approval-mode`, `1143-cursor-cli-sandbox-mode-unattended-check`, `1143-claude-default-mode-manual-not-flagged`, `1143-reopened-feature-log-folder-build-resume-scoping`, `1143-1234-exempts-its-own-owner-answer-ask-rows`; revision of 2026-12-20: `1143-cursor-cli-ignores-user-cli-config-json` (supersedes `1143-cursor-approval-mode-allowlist-user-advisory`)

### Database Migrations

None.

### Backend — `bkit check` post-install checks

`detectUserHostSettings` and `detectHostPermissionAsks` keep their signatures and callers (`.bkit/core/engine/checks/after/index.ts:420-421`). Each new finding is a `PreflightFinding` with `severity: "advisory"`.

#### [MODIFY] `.bkit/core/engine/checks/after/host-permissions.ts`

- **Existence Check:** the file exists (335 lines); `jsonAsks` at line 102, `alignmentFindings` at line 244.
- `jsonAsks`: when `doc["permissions"]` is an array, each entry that is an object with a string `action` and `effect === "ask"` adds `{action}.{resource}: ask`, or `{action}: ask` when `resource` is not a string. Rule order is not evaluated, so an `ask` that a later `allow` overrides is still listed, as for V1. The existing `asObject(doc["permissions"])?.["ask"]` read is unchanged, because `asObject` returns `null` for an array. The doc comment names V1 `permission` and V2 `permissions` and the OpenCode version the V2 shape was probed on (2.1.4) (decision `1143-opencode-v2-permissions-array-read-beside-v1-permission`).
- Comment beside `alignmentFindings`: OpenCode has no separate global permission-mode preset outside its permission rules, so its user-level check is the ask rules `jsonAsks` reads (decision `1143-opencode-no-user-level-mode-alignment-check`). The file header comment stays as it is, so no second host list needs keeping in step.

#### [MODIFY] `.bkit/core/engine/checks/after/host-permissions.test.ts`

- **Existence Check:** the file exists (373 lines).
- Adds the OpenCode V2 cases of the `Derived Test Matrix`, using the existing `writeUser` and `detectHostPermissionAsks` patterns.

#### [MODIFY] `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts`

- **Existence Check:** the file exists (79 lines).
- Adds the V2 `opencode.jsonc` case.

#### [MODIFY] `dist/checks/after/host-permissions.js`

- **Existence Check:** the compiled file exists.
- Regenerated by `pnpm build` (`.agents/rules.md` § Engine builds).

### Docs

#### [MODIFY] `.bkit/core/.bkit/providers.md`

- **Existence Check:** the file exists; § Guardrails live-check table Cursor row at line 334.
- The Cursor row records the #1282 field result. Host: Cursor CLI grok 2.0.25 (`agent` / `cursor-agent`). Refused once: not proven, because grok 2.0.25 refuses bkit 6.3.0's `.cursor/hooks.json` (it names the unknown event `"sessionStop"`), and the Claude hooks it loads instead match `Bash`, not its `Shell` tool, so `git switch -c` ran on the first call. Production ask: not proven, for the same reason. User-level file: `~/.grok/config.toml`; `~/.cursor/cli-config.json` is not read (`"approvalMode": "allowlist"` there had no effect in any mode), and Cursor IDE 3.35.11 keeps Run Mode in app state. `.bkit/providers.md` is re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`.

#### [MODIFY] `.bkit/version`

- **Existence Check:** the file exists; the `.bkit/providers.md` canonical hash is at line 211.
- Re-pinned by the same `upgrade` run, with no hand edit, so `bkit check` reports no drift for the re-rendered `.bkit/providers.md`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None. No artifact is replaced: `jsonAsks` is extended in place, and no existing test asserts the absence of V2 asks (`rg -n "cursor\|permissions\"" .bkit/core/engine/checks/after/host-permissions*.test.ts`; the jsonc tests' `toHaveLength(1)` cases hold V1 rows only and keep passing).

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/providers.md` | § Guardrails live-check table, Cursor row: record the #1282 field result (Cursor CLI grok 2.0.25 reads `~/.grok/config.toml`, not `~/.cursor/cli-config.json`; refused-once not proven because the shipped `.cursor/hooks.json` is refused; Cursor IDE 3.35.11 keeps Run Mode in app state). Re-render `.bkit/providers.md` with `pnpm tsx .bkit/core/engine/cli.ts upgrade`. |
| `docs/decisions.jsonl` | Rows `1143-cursor-approval-mode-allowlist-user-advisory`, `1143-opencode-v2-permissions-array-read-beside-v1-permission`, `1143-opencode-no-user-level-mode-alignment-check` (written with this plan). With the revision of 2026-12-20: new row `1143-cursor-cli-ignores-user-cli-config-json`, and `1143-cursor-approval-mode-allowlist-user-advisory` set to `SUPERSEDED`. |
| `docs/deferrals.jsonl` | Rows `1143-cursor-grok-config-permission-mode-check`, `1143-opencode-per-agent-permission-asks`, `1143-providers-md-cursor-modes-cell-names-cli-approval-mode`, `1143-cursor-cli-sandbox-mode-unattended-check`, `1143-claude-default-mode-manual-not-flagged`, `1143-reopened-feature-log-folder-build-resume-scoping` (written with this plan). With the revision of 2026-12-20: `1143-providers-md-cursor-modes-cell-names-cli-approval-mode` and `1143-cursor-cli-sandbox-mode-unattended-check` set to `CLOSED` as moot. |
| `docs/knowledge.jsonl` | None. |
| `docs/architecture.md` | None — no topology change. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | None. |
| `docs/design.md` | None. |
| `docs/testing.md` | None — the tests join existing files and patterns. |
| `docs/observability.md` | None — no log or trace. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None — no database. | Not applicable. |
| **Code** | Revert the landing commit. | `git revert {COMMIT}`; the advisories disappear and no file on any machine needs repair, because nothing was written. |
| **Risk window** | None — no migration, and the change ships with the next npm release. | Not applicable. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

One group of two tasks: the OpenCode V2 read with the boundary comment, then the live-check table row, the `dist/` rebuild, the mirror re-render and the dogfood run. Advice only: one commit or one PR for both is fine.

<!-- bkit:group 1 start -->

### TASK GROUP 1: OpenCode user-settings alignment in `bkit check`

<!-- bkit:task 1 start -->

- [x] **TASK 1:** List OpenCode V2 `permissions` ask rules in `jsonAsks`, and state the OpenCode boundary in a code comment
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need? and § Test first
  - **READ:** `.bkit/core/.bkit/providers.md`: § Verified host limitations, OpenCode row ("No separate global permission-mode preset outside its permission rules (`permission` map / `permissions` array)"), the wording the code comment matches
  - **UPDATE:** `jsonAsks` in `.bkit/core/engine/checks/after/host-permissions.ts`: when `doc["permissions"]` is an array, each entry that is an object with a string `action` and `effect === "ask"` adds `{action}.{resource}: ask`, or `{action}: ask` when `resource` is not a string; other entries are skipped; rule order is not evaluated, so an `ask` that a later `allow` overrides is still listed; the existing `permissions.ask` object read and the V1 `permission` read are unchanged; the doc comment names V1 `permission`, V2 `permissions` and the OpenCode version the V2 shape was probed on (2.1.4)
  - **UPDATE:** `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts`: a comment states that OpenCode has no separate global permission-mode preset outside its permission rules, so its user-level check is the ask rules `jsonAsks` reads, and it gets no branch here
  - **UPDATE:** `.bkit/core/engine/checks/after/host-permissions.test.ts`: adds the three OpenCode V2 tests below
  - **UPDATE:** `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts`: adds the V2 `opencode.jsonc` test below
  - **DONE WHEN:** the four tests below pass; every existing test in both `host-permissions` test files still passes; `pnpm typecheck` exits 0; `rg -n "no separate global permission-mode preset" .bkit/core/engine/checks/after/host-permissions.ts` prints one line
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › reports OpenCode V2 permissions rules whose effect is "ask" as an advisory and leaves the file unchanged` fails on the V2 rule `shell.git push *: ask` not being listed in the user-level ask advisory
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectHostPermissionAsks › reports V2 permissions ask rules in the repo-root opencode.json` fails on no `opencode.json` advisory being returned
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › counts V1 and V2 asks in one OpenCode file, lists a V2 rule without a resource by its action, keeps an ask a later allow overrides, and skips allow, deny and malformed V2 entries` fails on the detect text "holds 3 ask rules" reading "holds 1 ask rule"
    - `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts` `reads a V2 permissions ask rule from opencode.jsonc with comments and a trailing comma` fails on no finding being returned for the V2 rule

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Record the measured Cursor result in `providers.md`, rebuild `dist/`, re-render the mirrors and dogfood `bkit check`
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs (`providers.md` is an agent-read doc)
  - **READ:** `docs/architecture.md`: § Install Lifecycle (Three Phases) (post-install checks run in `bkit check`)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Guardrails live-check table, Cursor row (line 334): record the #1282 field result as `Architecture & Component Changes` › `[MODIFY]` `.bkit/core/.bkit/providers.md` states it (Cursor CLI grok 2.0.25 reads `~/.grok/config.toml`, not `~/.cursor/cli-config.json`; refused-once and production ask not proven because the shipped `.cursor/hooks.json` is refused; Cursor IDE 3.35.11 keeps Run Mode in app state)
  - **UPDATE:** `docs/decisions.jsonl`: append decision `1143-cursor-cli-ignores-user-cli-config-json` and set `1143-cursor-approval-mode-allowlist-user-advisory` to `SUPERSEDED` with `bkit ledgers append`, unless written when the owner accepted the revision
  - **UPDATE:** `docs/deferrals.jsonl`: set the two moot deferrals that `Documentation Updates` lists to `CLOSED` with `bkit ledgers append`, unless written when the owner accepted the revision
  - **UPDATE:** `dist/checks/after/host-permissions.js`: regenerated by `pnpm build`, with no hand edit
  - **UPDATE:** `.bkit/providers.md`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, with no hand edit
  - **UPDATE:** `.bkit/version`: the canonical hash of `.bkit/providers.md` re-pinned by the upgrade, with no hand edit
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `.bkit/core/.bkit/providers.md` and `.bkit/providers.md` both carry the corrected Cursor row of the § Guardrails live-check table (naming `~/.grok/config.toml` and grok 2.0.25); `.bkit/version` carries the re-pinned `.bkit/providers.md` hash and `node dist/cli.js check` in this worktree reports no drift for `.bkit/providers.md`; `pnpm build` exits 0 (the V2 read reaching `dist/` is proven by the dogfood OpenCode advisory below, because `permissions` and `effect` already occur in today's `dist/` file); `pnpm exec prettier --check .bkit/core/.bkit/providers.md .bkit/providers.md` passes; in a fresh scratch git repo with a `package.json`, with `node <worktree>/dist/cli.js install --opencode=openrouter`, `BKIT_OPENCODE_USER_CONFIG` pointing at a file holding `{"permissions":[{"action":"shell","resource":"git push *","effect":"ask"}]}`, and `BKIT_CLAUDE_USER_CONFIG`, `BKIT_CODEX_USER_CONFIG`, `BKIT_CURSOR_USER_CONFIG` and `BKIT_ANTIGRAVITY_USER_CONFIG` set to `""`, `node <worktree>/dist/cli.js check` writes the `host-user-ask-…` advisory listing `shell.git push *: ask` to `.bkit/advisories.md`, writes no other `host-user-*` advisory, and the user file keeps its bytes
  - **TEST FIRST:** n/a — a docs row, ledger rows, a generated `dist/` rebuild and a mirror re-render; the behaviour is tested in Task 1, and the dogfood run is a manual check

<!-- bkit:task 2 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row (this plan has none).
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** not applicable — no log or trace is added; findings are `bkit check` advisories.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate (no doc is added or removed).
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit` and `node dist/cli.js check` pass.
- [ ] **Test Synchronization:** no E2E tier exists (`docs/testing.md` § Tiers this project has); no existing test needs an update.
- [ ] **Build Configuration:** the new cases live in colocated `*.test.ts` files, which `tsconfig` and `pnpm build` already keep out of `dist/`.
- [ ] **Unit (`.bkit/core/engine/checks/after/host-permissions.test.ts`):** the three OpenCode V2 cases; each writes its host file into a `mkdtemp` folder and points the `BKIT_*_USER_CONFIG` override at it, so no real user file is read.
- [ ] **Unit (`.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts`):** the V2 `opencode.jsonc` case under a temporary `HOME`.
- [ ] **Apply local migrations:** not applicable — no database.
- [ ] **Run all tests:** `pnpm bkit:test:file .bkit/core/engine/checks/after/host-permissions.test.ts` and `pnpm bkit:test:file .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts` pass, and `pnpm test:coverage:unit` passes inside the static-unit gate.
- [ ] **Graph register:** `pnpm bkit:graph:check` passes (no new export is added).

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** First confirm that `opencode` 2.1.4 loads a config holding the V2 rule `{"action":"shell","resource":"git push *","effect":"ask"}` without a config error and stops on a matching `git push` to ask. Then add that rule to `~/.config/opencode/opencode.jsonc`, run `bkit check`, confirm the ask advisory lists `shell.git push *: ask`, then remove the rule.
