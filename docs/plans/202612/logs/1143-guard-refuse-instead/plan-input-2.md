## Session Prompt — this run's, newer than everything below

/bkit-plan #1143 publish=false

Plan #1143, "Guard: refuse once instead of asking; manager reviews retries". It's on the v6.4 priority list from #1283.

Before you start:
- Follow tmp/manage-1094/worker-rules.md v15.
- Merge dev into the new worktree before your first step.
- Tracker calls use `env -u GH_TOKEN -u BKIT_GH_TOKEN`, because the GitHub MCP is still 401.

Context to read:
- The owner's guidance for re-opened issues: https://github.com/cbartens/bkit/issues/1283#issuecomment-7856515522. A re-opened issue needs only its identified host gaps closed, not a full re-plan.
- Build #1234, "Let the owner answer from any chat through the host's Allow prompt", is in flight and not yet on dev. It adds ask rows for `bkit decisions apply --by=owner` on prompting hosts and replaces decision `1006-settings-rows-generated-from-hook-tables` for that command. Read its plan at .worktrees/1234-owner-answer-chat/docs/plans/202612/1234-owner-answer-chat-plan.md, and keep #1143's plan from conflicting with it. Name any overlap as an open question rather than guessing.

Send me `Build 1143:` at every question, stop or phase end. Plan acceptance is the owner's.

---

Orchestrator notes for the planner (facts gathered before generation; not owner words):

- Scope source: the newest #1143 comment, "Scope revision (owner, 2026-12-19)", is the scope. The issue was built and landed on 2026-12-05 (`09736d04d`); this run plans only the re-opened five-host gap in `.bkit/core/engine/checks/after/host-permissions.ts`: a Cursor `approvalMode` check in `alignmentFindings`, OpenCode V2 `permissions` array (`effect: "ask"`) read in `jsonAsks` beside V1 `permission.*`, and the OpenCode "no separate global mode preset" boundary documented in `.bkit/core/.bkit/providers.md` and code comments. The superseded plan `docs/plans/202612/1143-guard-refuse-instead-plan.md` is the landed build's plan, context only.
- The owner's #1283 guidance comment (7856515522) says the verified host limitations were committed to `.bkit/core/.bkit/providers.md` as `1c93c9723`, including "OpenCode has no separate global permission-mode preset". Check what is already on dev before planning a docs task.
- #1234 overlap to raise as an open question, not to settle: `detectHostPermissionAsks` (repo-local `host-local-ask` findings) reports every ask row in `.claude/settings.json`, `.opencode/opencode.json` and Codex `prompt` rules. #1234 (plan at the absolute path `/Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat/docs/plans/202612/1234-owner-answer-chat-plan.md`) makes install write a `--by=owner` ask/prompt row into exactly those files, so `bkit check` would report bkit's own row. #1143's `jsonAsks` change edits the same function. Which change exempts bkit's own row, and in which order the two land, is the owner's call.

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
