# Guard refuses once instead of asking Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

**Workstreams:** None. This plan covers the whole of #1143; no parent design exists.

**Problem.** The shell guard (`classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`, spliced into all five hosts' guardrails hooks) and the shipped host permission files ask the owner before many commands. In Claude Code an ask rule beats auto mode and every allow rule, so a run halts until a person answers, even inside a subagent. On 2026-12-03 a `/bkit-build` subagent sat on an ask for `git stash list` for about 2h50m. Most asks guard nothing a person needs to see: workflows run in their own `.worktrees/{FID}` worktree, `git stash list` / `show` only read, and Codex already refuses an ask-tier command once and lets the identical retry run.

**Goal.** One cost-based tier model, the same on Claude, Codex, Cursor, OpenCode and Antigravity, set by owner decision `1143-guard-denies-once-instead-of-asking-manager-reviews` (`docs/decisions.jsonl`):

- **Hard deny** — skipping git hooks, any force push, privilege escalation, secrets off the machine, weakening the guard or the manager, and work that would be lost for good (decided by a `git status` check; unknown counts as at risk).
- **Production** — `main`, release tags, `gh release delete`, consumer-listed deploys and remote migrations: the only ask left, and only in a direct chat on a host that can prompt; a hard deny inside a `/bkit-*` workflow, a bkit-manage run, and on hosts that cannot prompt.
- **Refused once** — recoverable changes: the first call is refused with the reason, the identical retry in the same session runs, and the retry is logged privately for the bkit-manage manager (#260, #1073) and rolled up into one count-only `friction` row per rule.
- **Allowed** — feature-worktree cleanups with nothing to lose, `git stash list` / `show`, code-free `bkit [skip ci]` commits.

**What this plan builds on.** #1006 (`36e5b6b07`) already moved the deny, ask and secret rules into the shared hook parts `.bkit/core/hooks/shell-lex.js`, `guardrails-deny.js` and `guardrails-tiers.js`, and generates the permission-file backstop from them in `.bkit/core/engine/install/shell-permissions.ts`. This plan changes those parts and their five host drivers; it adds no second rule table.

**Standing constraints.** The prompt word ceiling (79598) and the workflow word ceiling (56692) in `scripts/gate/bkit-text-ceiling.json` are matched or lowered. No consumer is named. No guarded command text goes on a Bash command line: tests read probe cases from fixture files. Subagent briefs name doc sources (`.bkit/core/.bkit/*.md`).

**Related Issues:**

- #1143 — Guard: refuse once instead of asking; manager reviews retries (OPEN) — https://github.com/cbartens/bkit/issues/1143
- #1006 — Make shell hooks own the deny, ask and secret rules (CLOSED) — https://github.com/cbartens/bkit/issues/1006
- #1019 — Git rules and the shell guard disagree: Codex, push, reset, stash (CLOSED) — https://github.com/cbartens/bkit/issues/1019
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage (OPEN) — https://github.com/cbartens/bkit/issues/260
- #1073 — `/bkit-manage` with PR landing (OPEN) — https://github.com/cbartens/bkit/issues/1073
- #764 — Map each of the five harms to the hook or deny rule that blocks it (OPEN) — https://github.com/cbartens/bkit/issues/764
- #1144 — Compact friction.jsonl to one row per friction with its count (OPEN) — https://github.com/cbartens/bkit/issues/1144
- #1079 — Feature: Ship an opt-in tracker guide and align area docs and forms (OPEN) — https://github.com/cbartens/bkit/issues/1079

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

> #1143 is written in the idea shape (`Problem`, `Outcome`, `Success criteria`), not the change shape, so it has no `Narrative` field. See Q6.

### Success Criteria

Copied word for word from the #1143 `Success criteria` list. It holds 11 bullets, over the cap of 5; Q6 asks the owner to confirm or merge them.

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

### Process Sketch

- **WHEN** an agent in a feature worktree runs a refused-once command (`git reset HEAD~1`) **→ THEN** the guard refuses it with the rule's reason; **WHEN** it repeats the identical command in the same session **→ THEN** it runs and one line lands in `<git-common>/bkit-outbox/guard/retries.jsonl` (plus the run's `inbox.jsonl` while a bkit-manage run is active).
- **WHEN** an agent runs a command that would lose work for good (`git reset --hard` over uncommitted changes, `git stash drop`) or skips a check (`HUSKY=0 git commit`) **→ THEN** it is refused every time, retry or not, on every host.
- **WHEN** the owner, in a direct chat on Claude, Cursor or Antigravity, lets `@utility-new-release` run `gh pr merge` into `main` or push a `v*` tag **→ THEN** the host shows the owner a prompt; **IF** the same command runs inside a `/bkit-*` workflow, a bkit-manage run, or on Codex or OpenCode **→ THEN** it is refused with the advice to run it from a direct chat on a host that can prompt.
- **WHEN** the owner runs `bkit guard retries --since=<time>` **→ THEN** it lists the retry lines since then and rolls each rule's new retries into one `friction` row; **IF** it runs again over the same retries **→ THEN** no count rises.
- **WHEN** `bkit upgrade` runs in a repo whose local host files carry ask rules **→ THEN** git asks the tiers cover are dropped, stack-specific shell asks move to `package.json` `bkit.guard.production`, and `bkit check` afterwards reports no local ask; user-level asks and alignment-breaking user settings are reported with the fix, never written.
- **IF** the guard cannot run its `git status` check (timeout, not a repository, git missing) **→ THEN** the work counts as at risk and the destructive command is a hard deny; any other hook failure lets the call through (fail-open).

### Concrete Example

**Setup:** A `/bkit-build` subagent on Claude Code in `acceptEdits` mode works in `.worktrees/1079-tracker-guide` for FID `1079-tracker-guide`. The lock `docs/plans/202612/logs/1079-tracker-guide/.lock` exists in the main checkout. The worktree has one uncommitted edit to `docs/setup.md`. No bkit-manage run is active.

**Steps:**

1. Agent runs `git stash list` → System runs it with no refusal and no prompt (the allowed tier).
2. Agent runs `git reset --hard` → System refuses it every time: the `git status` check finds the uncommitted `docs/setup.md` edit, so the reset would lose work for good (hard deny, rule id in the reason).
3. Agent commits the edit, then runs `git reset --hard HEAD~1` → System allows it: the tree is clean and the checkout is a feature worktree.
4. Agent runs `git push origin feat/1079-tracker-guide` → System refuses it once ("refused once" reason naming the rule and saying an identical retry runs and is logged).
5. Agent repeats the identical push in the same session → System runs it and appends one redacted line (time, host `claude`, session, agent, cwd, FID `1079-tracker-guide`, rule, command) to `<git-common>/bkit-outbox/guard/retries.jsonl`, mode `0600`.
6. Agent runs `gh pr merge 42 --squash` → System refuses it: production tier inside a workflow is a hard deny, with the advice that the owner runs it from a direct chat.
7. The owner later runs `bkit guard retries --since=2026-12-03T00:00:00Z` → System prints the one retry line and appends one `friction` row keyed to the push rule with `recurrenceCount` raised by 1; a second identical call prints the same line and changes no count.

**Outcome:** The subagent never waits on a prompt; the only command that would have needed the owner was refused with advice; the owner sees the single retry in the private log and one friction count, and nothing in the feature worktree's committed files changed because of the guard.

### Edge Cases

The issue has no Key Edge Cases rows; its `Outcome` table, `Success criteria` and `Constraints and non-goals` cases are kept word for word in the first rows, then validation, error and boundary cases follow.

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `git reset --hard`, `git checkout -- .`, `git restore .`, forced `git clean`, `git worktree remove --force`, when the guard's `git status` check finds uncommitted or untracked work they would throw away | Refused, with the reason. When nothing would be lost, the command drops to the refused-once tier. If the guard cannot run the check, it treats the work as at risk. |
| `git stash drop` / `clear` always, because every worktree of a clone shares one stash list | Refused, with the reason. |
| `git branch -D` on a branch that is neither merged nor pushed | Refused, with the reason. |
| A different command, or the same command from another session | Refused once again. |
| Chained and wrapped forms: `git -C x stash drop`, `git stash list; git stash drop`, `env -u FOO git reset --hard` and `HUSKY=0 git commit` | Keep their tier. |
| A hook that cannot read its input | Still lets the call through (fail-open). The hard-deny backstop in the permission files covers that case. |
| A roll-up run twice over the same retries | Raises no count twice. |
| `git reset --hard` with a clean tree in the main checkout | Refused once (shared-clone disturbance), then the identical retry runs. |
| `git reset --hard` with a clean tree in a feature worktree | Allowed. |
| Single-file `git restore src/a.ts` when `src/a.ts` has uncommitted changes | Hard deny (the edit is lost for good), in any checkout. |
| Bare `git push` whose current branch cannot be resolved, or `git push --all` / `--mirror` | Treated as production. |
| `git push origin HEAD:main`, `git push origin main:main`, `git push origin v6.3.0`, `git push --tags` | Production tier. |
| `git push origin feat/x` from a branch that tracks `main` | Refused once (the refspec names the target, not the upstream). |
| A command whose parse hits the analysis limit (nesting depth or length) | Hard deny, with the advice to split it. |
| `git status` check exceeds its timeout | The work counts as at risk; the destructive command is a hard deny. |
| Retry-log write fails (read-only git folder, disk full) | The retry still runs; the hook writes one line to stderr and stays fail-open. |
| Hold-once store unreadable or unwritable | The call runs (fail-open, as `adviseOnceDelivery` does today), and the retry-log line records `hold: "store-error"`. |
| The consumer `bkit.guard` list in `package.json` is malformed JSON or the wrong type | The guard ignores the list and applies the shipped tiers; `bkit check` reports the malformed key. |
| A consumer rule names a command that a shipped hard rule also names | The stricter tier wins. |
| A bkit-manage `active` marker exists but is unreadable | Counts as a managed run (no ask). |
| Codex or OpenCode issues a production-tier command in a direct chat | Hard deny, with the advice to run it from a host that can prompt. |
| The retry line's command holds a token, a `KEY=value` assignment or a URL credential | The stored command has the secret replaced by `[redacted]`. |
| Two worktrees append to `retries.jsonl` at once | Each line is written with one `appendFileSync` call, so lines never interleave. |
| `bkit [skip ci]` on a commit with code | No guard rule; pre-push and CI catch it (Q9). |

### Derived Test Matrix

Tiers are named as `docs/testing.md` § Test Tiers writes them; @live (golden), E2E, fresh-DB replay and Smoke are `Not applicable` in this repo. Every hook-level probe case is read from a fixture file under `tests/fixtures/guard-tiers/`, never written on a Bash command line.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A retry of the identical command in the same session is allowed and marked `retried` | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| A different command, or the same command from another session, is refused again | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| Redaction removes tokens, `KEY=value` assignments and URL credentials from the logged command | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| A retry appends one owner-only (`0600`) line to `<git-common>/bkit-outbox/guard/retries.jsonl` from a linked worktree | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 1 |
| While a manage `active` marker exists, the retry line is also copied to that run's `inbox.jsonl` in the #260 `{at, worker, fid, line}` shape | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 1 |
| A failed retry-log write leaves the retry running | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 1 |
| A `--force-with-lease` push is a hard deny on every call | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| `HUSKY=0`, `git -c core.hooksPath=…`, `--no-verify` and `commit -n` are hard denies | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| `sudo` and `doas` are hard denies | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| `npm publish`, `gh repo delete`, `bkit:text:ceiling raise` and `bkit manage end` are hard denies | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| `rm -rf` on `/`, `~` or `$HOME` and `chmod -R 777 /` are hard denies | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| Recoverable git commands (`reset`, `rebase -i`, `filter-branch`, `stash pop` / `apply`, plain `push`, `gh pr close`, `bkit tests jump`) are refused once | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| Global installs, `git config --global`, raw shared-stack commands and broad process kills are refused once | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| `git stash list` / `show` are allowed anywhere | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| Chained and wrapped forms keep their tier (`git -C x stash drop`, `git stash list; git stash drop`, `env -u FOO git reset --hard`, `HUSKY=0 git commit`) | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| A command whose parse hits the analysis limit is a hard deny with split advice | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| Claude Code refuses a refused-once command, then runs the identical retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Codex refuses once through `adviseOnceDelivery`, then runs the identical retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Cursor refuses once, then runs the identical retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Antigravity refuses once, then runs the identical retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| OpenCode refuses once through the shared store, then runs the identical retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| `curl` / `wget` to an off-allowlist host is refused once | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| Sending a `.env` file or its values off the machine is a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| A shell read of a `.env` file is refused once | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| A private-key content read is a hard deny on every host | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| `git reset --hard` over uncommitted work is a hard deny | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 5 |
| `git reset --hard` on a clean feature worktree is allowed | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 5 |
| `git reset --hard` on a clean main checkout is refused once | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 5 |
| A failed or timed-out `git status` check counts as work at risk | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 5 |
| `git branch -D` is a hard deny unless the branch is merged or pushed, then refused once | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 5 |
| Single-file `git restore` of a modified path is a hard deny | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 5 |
| A linked worktree whose FID holds a workflow `.lock` in the main checkout is workflow context | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 5 |
| Any manage `active` marker in the git common dir makes every checkout a managed run | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 5 |
| `bkit decisions apply --by=owner` is a hard deny in a managed run only | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 5 |
| The production tier covers pushes to the default branch, `v*` tag pushes, `gh pr merge` and `gh release delete` | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 6 |
| No verdict is `ask` unless the tier is production, the context is chat and the host can prompt | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 6 |
| Claude Code asks for production only in a direct chat | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| Cursor asks for production only in a direct chat | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| Codex, OpenCode and Antigravity deny production with the advice to use a host that can prompt | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| Consumer `bkit.guard.production` and `bkit.guard.refuseOnce` rules join their tiers, and the stricter tier wins | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 7 |
| A malformed `bkit.guard` falls back to the shipped tiers | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 7 |
| `readBkitConfig` reads `bkit.guard` and reports a malformed value | Unit | `.bkit/core/engine/shared/settings.test.ts` | 7 |
| Claude Code refuses a `.env` Read once, then allows the retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 8 |
| Cursor and Antigravity refuse a `.env` read once | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 8 |
| OpenCode refuses a `.env` read and an off-allowlist `webfetch` once | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 8 |
| An edit to a live hook or permission file is a hard deny on all five hosts | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 9 |
| A ledger hand edit is a hard deny | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 9 |
| A `.github/workflows/*` edit is refused once, then runs | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 9 |
| A write outside the repo is refused once | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 9 |
| A shell redirect into a ledger file is a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 9 |
| `.bkit/shared/.claude/settings.json` carries no ask rule | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 10 |
| `.bkit/shared/.opencode/opencode.json` carries no ask entry | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 10 |
| The generated Claude deny list holds only hard-tier commands plus the permission-mode tool | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 10 |
| Upgrade prunes the v6.2.0 Claude ask entries | Unit | `.bkit/core/engine/install/write.test.ts` | 10 |
| Reconcile prunes the retired OpenCode ask entries | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 10 |
| `appendFrictionRow` raises `recurrenceCount` by `amount` | Unit | `.bkit/core/engine/ledgers/journal.test.ts` | 11 |
| `appendFrictionRow` `amount` defaults to 1 | Unit | `.bkit/core/engine/ledgers/journal.test.ts` | 11 |
| `appendFrictionRow` with `amount` reopens a `CLOSED` row | Unit | `.bkit/core/engine/ledgers/journal.test.ts` | 11 |
| `bkit guard retries --since=` lists the retry lines since that time | Integration | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | 12 |
| The roll-up appends one friction row per rule with the count of new retries | Integration | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | 12 |
| A second roll-up over the same retries raises no count | Integration | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | 12 |
| The roll-up never writes command text into `.bkit/friction.jsonl` | Integration | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | 12 |
| The migration drops git asks the tiers cover from `.claude/settings.local.json` | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 13 |
| The migration moves stack-specific shell asks to `package.json` `bkit.guard.production` | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 13 |
| The migration rewrites Codex `prefix_rule(decision="prompt")` rules and OpenCode local asks | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 13 |
| A second migration run changes nothing | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 13 |
| `bkit upgrade` migrates a 6.2.0 local-ask shape (fixture `tests/fixtures/local-asks-6.2.0/`) | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 13 |
| `bkit check` reports local ask rules per host | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 14 |
| `bkit check` reports user-level ask rules | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 14 |
| `bkit check` reports alignment-breaking user settings (Claude permission mode, Codex `approval_policy` / `approvals_reviewer`, Antigravity preset) with the fix | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 14 |
| The host-permission detector never writes a user-level file | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 14 |
| The post-install check runs the host-permission detector | Unit | `.bkit/core/engine/checks/after/index.test.ts` | 14 |
| The tier matrix: one row per command × host × location × state × context | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 15 |
| Prompt and workflow word counts stay at or under 79598 and 56692 | Static | `scripts/gate/bkit-text-ceiling.mjs` | 16 |
| Shared rule wording stays in sync across prompts and workflows | Static | `.bkit/core/engine/tools/instructions.test.ts` | 16 |
| `dist/` matches the engine sources and the capability graph is current | Static | `scripts/gate/bkit-check-dist.mjs` | 19 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Breaking changes** (each reaches every consumer on `bkit upgrade`):

<!-- prettier-ignore -->
| Change | Who notices | Mitigation |
| --- | --- | --- |
| Commands that asked before now refuse once, then run on the identical retry (`git reset`, `git stash pop` / `apply`, plain `git push`, `git rebase -i`, `gh pr close`, `bkit tests jump`, `brew install`, `.env` reads, off-allowlist fetches). | Agents and owners on Claude, Cursor and Antigravity, who saw a prompt before. | The refusal names the rule and says the retry runs and is logged; `bkit guard retries` lists every retry. |
| Commands that asked before are now hard denies on every call: `--force-with-lease`, `--no-verify`, `commit -n`, `HUSKY=0`, `git -c core.hooksPath=…`, `sudo`, `doas`, `npm` / `pnpm` / `bun publish`, `gh repo delete`, `git stash drop` / `clear`, and the lost-work forms of `git reset --hard`, `git clean -f`, whole-tree `git checkout` / `git restore`, `git worktree remove --force` and unmerged `git branch -D`. | An owner who used to approve one of these in chat. | The owner runs it in their own terminal (hooks see agent tool calls only). `.agents/rules.md` § Force push no longer allows `--force-with-lease` on a personal branch. |
| `gh pr merge`, pushes to the default branch and `v*` tags are hard denies inside `/bkit-*` workflows, bkit-manage runs and on Codex, OpenCode and (until a live check) Antigravity. | `@utility-new-release` when it runs outside a direct Claude Code or Cursor chat. | Its file says it runs from a direct chat on a host that can prompt. |
| Edits to live hook and permission files and ledger hand edits are hard denies; `.github/workflows/*` edits and writes outside the repo are refused once. | Agents that edited `.claude/settings.json` or a ledger by hand. | Ledgers are written through `bkit ledgers append`; hook files through `bkit install` / `bkit upgrade`, which run outside the hooks. |
| `bkit upgrade` removes shipped ask rows from `.claude/settings.json` and `.opencode/opencode.json`, and migrates ask rules out of repo-local host files (`.claude/settings.local.json`, `.codex/rules/*.rules`, root `opencode.json`). | Consumers with hand-written local asks (two on the owner's machine carry 7 and 4). | Git asks the tiers cover are dropped; stack-specific shell asks move to `package.json` `bkit.guard.production`; the migration prints each moved entry; `docs/migrations.md` gets a row. |
| OpenCode's in-memory hold set is replaced by the shared on-disk hold-once store in the OS temp folder. | OpenCode users after a plugin reload: a pending hold now survives it. | None needed; the store is per user and holds only SHA-256 digests. |

**New names:**

<!-- prettier-ignore -->
| Name | Kind | Why this name |
| --- | --- | --- |
| `bkit guard retries --since=<ISO time>` | CLI noun and verb (`.bkit/core/engine/commands/workflow/guard.ts`) | Q3 A: the retry log belongs to the guard. |
| `package.json` `bkit.guard.production`, `bkit.guard.refuseOnce` | Config keys (arrays of command prefixes) | Q2 A: one home with every other `bkit.*` setting. |
| `<git-common>/bkit-outbox/guard/retries.jsonl` | Private retry log, `0600`, never committed | Sits beside the existing outbox folders (`docs/data-schema.md` § Private outbox records). |
| `<git-common>/bkit-outbox/guard/rollup.json` | Private roll-up cursor | Same folder; one cursor per clone. |
| `guard-retry/{rule id}` | `.bkit/friction.jsonl` key, category `permission-prompt` | Under 60 characters, per `.bkit/core/.bkit/jsonl.md` § Categories. |
| `SHELL_TIER_TABLE` | Hook rule table replacing `SHELL_ASK_TABLE` in `.bkit/core/hooks/guardrails-tiers.js` | Rows carry a `tier` (`hard`, `lost-work`, `production`, `refuse-once`, `allow`) instead of one implied ask tier. |
| `.bkit/core/hooks/guardrails-retry.js` | Shared hook part: retry-log line, inbox copy, redaction | Named for its function, per `docs/architecture.md` § File placement. |
| `.bkit/core/hooks/guardrails-context.js` | Shared hook part: chat / workflow / managed-run context, the `git status` lost-work check, consumer `bkit.guard` rules | Same placement rule. |
| `.bkit/core/engine/install/local-asks.ts` | Engine module: find and migrate local ask rules | `install/` by responsibility. |
| `.bkit/core/engine/checks/after/host-permissions.ts` | Post-install detector: local and user-level asks, alignment-breaking user settings | `checks/after/` by responsibility. |

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — How the guard tells a direct chat from a workflow or a managed run:** The guard sees one tool call and the folder it runs in, nothing else. It has to decide whether a person is watching (a chat, where the production ask is allowed) or not (a workflow or a manager run, where it must refuse). The owner resolves this by picking an option.
  - A) A managed run is on when any manager "active" marker exists for the clone; an unreadable marker counts as on. A workflow is on when the command runs in a feature worktree whose feature id holds a live workflow lock in the main checkout. Everything else is a chat. — Exact per checkout, so the owner's release chat in the main checkout still gets its ask while builds run in worktrees; a workflow that runs in the main checkout itself (a ship step) is treated as a chat.
  - B) Any workflow lock or manager marker anywhere in the clone means "not a chat". — Simplest and strictest, but while any build runs the owner's own release chat can no longer merge to `main` or push a tag.
  - C) Tie the context to the host's session id, recorded by the workflow at start. — Most precise, but the engine has no host session ids today, and Codex and Antigravity payloads differ, so it needs new plumbing on every host.
  - Recommended: A) — it keeps the release chat working and needs only files that already exist (`docs/plans/*/logs/{FID}/.lock`, and `<git-common>/bkit-outbox/manage/{PARENT_FID}/active` from #1073); the main-checkout gap only affects production commands, which no `/bkit-*` workflow step issues.
  - Default if unanswered: the plan assumes A.
- **Q2 — Where a consumer lists its own production and refused-once commands:** A consumer needs a place to add commands such as a hosting deploy or a cloud project delete. The hooks must read it without the engine. The owner resolves this by picking an option.
  - A) A `bkit.guard` object in `package.json`, with `production` and `refuseOnce` lists of command prefixes. — One home with every other `bkit.*` setting; the hooks already find the repo root; `readBkitConfig` reports a malformed value.
  - B) A marked list below `bkit:end` in `.agents/rules.md`, rendered to a JSON file at install like the network allowlist. — Rules and their list sit together, but a hook must not parse markdown, so it needs an install-time render and goes stale between installs.
  - C) A separate `.bkit/guard.json`. — Easy to read, but a new config home next to `package.json`, against "one home per fact".
  - Recommended: A) — it follows the existing `bkit.*` convention and needs no render step.
  - Default if unanswered: the plan assumes A.
- **Q3 — The name of the command that reads the retry log:** The owner and the manager need one command to list retries since a time; it also runs the friction roll-up. The owner resolves this by picking an option.
  - A) A new noun: `bkit guard retries --since=<ISO time>`. — Reads as what it does, and leaves room for later guard verbs.
  - B) A verb on the ledgers noun: `bkit ledgers retries --since=`. — No new noun, but the retry log is a private outbox file, not a ledger.
  - Recommended: A) — the retry log is the guard's, not a ledger's.
  - Default if unanswered: the plan assumes A.
- **Q4 — Whether "apply an owner decision" is denied everywhere or only during a manager run:** The tier table lists `bkit decisions apply --by=owner` as a hard deny for every agent. But `/bkit-build` (`.bkit/core/workflows/bkit-build.md:290`, `:315`) and `/bkit-ship` (`.bkit/core/workflows/bkit-ship.md:406`) tell agents to run it after the owner answers in the chat. A hard deny everywhere breaks those steps. The owner resolves this by picking an option.
  - A) Hard deny everywhere, and change the build and ship steps so the owner runs the command. — Matches the table's wording, but the owner then types a command at every Decision Pause, which works against "runs finish unattended".
  - B) Hard deny only while a manager run is active (#260 D34's scope); outside one, it runs as today. — Keeps build and ship working; the manager still cannot record owner decisions for itself.
  - Recommended: B) — it keeps the decision's intent (the manager cannot approve itself) without breaking two workflows.
  - Default if unanswered: the plan assumes B.
- **Q5 — Whether every pull-request merge counts as production:** `gh pr merge 42` names a PR number, not a target branch. Knowing whether PR 42 targets `main` needs a network call, which a hook should not make. The owner resolves this by picking an option.
  - A) Every `gh pr merge` is production. — No network call; an agent cannot merge a feature PR into `dev` from a workflow, but `bkit branches land` already lands PRs through the engine, which hooks do not see.
  - B) Look up the PR's base branch with `gh`, and treat an unknown answer as production. — Exact, but slow, and it fails when offline.
  - Recommended: A) — workflows land PRs through the engine, so nothing legitimate is blocked.
  - Default if unanswered: the plan assumes A.
- **Q6 — The missing Narrative and the long success list:** The issue has no Narrative (it is written in the idea shape), and its 11 success criteria exceed the plan template's cap of 5. The plan copies the 11 word for word rather than merging them. The owner resolves this by writing the Narrative and either accepting 11 criteria or saying which to merge.
  - A) The owner writes a 1-2 sentence Narrative and accepts the 11 criteria as they are. — Nothing is lost; the cap is exceeded knowingly.
  - B) The owner writes the Narrative and merges the 11 into 5 (for example: tiers and context; retry and log; permission files and migration; check reports; docs and live checks). — Meets the cap, but the merge must not drop any measurable point.
  - Recommended: A) — every bullet is measurable and the matrix already maps each one to a test.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q7 — What OpenCode does with fetches today:** OpenCode's shipped config asks before every web fetch and every `curl` / `wget`. The success criteria remove all asks. The owner resolves this by picking an option.
  - A) The OpenCode plugin refuses an off-allowlist `webfetch` once (like `curl`), and the config sets `webfetch` to `allow`. — Same tier as the other hosts; the retry is logged.
  - B) Deny `webfetch` by default and allow the allowlisted domains in the config. — No retry possible, stricter than every other host.
  - C) Leave the `webfetch` ask. — Breaks the "no ask rule" criterion.
  - Recommended: A) — it is the only option that keeps host parity and the criterion.
  - Default if unanswered: the plan assumes A.
- **Q8 — Who runs the live host checks, and how Antigravity is treated until then:** The last criterion needs real host sessions. Antigravity in Turbo mode may accept a hook's ask without showing it, which would let a production command through unseen. The owner resolves this by picking an option.
  - A) The build agent runs the checks with the installed host CLIs (`claude` 2.1.317, `codex` 0.166.0, `agy` 1.5.19, `opencode` v2.1.4, `cursor-agent` 2026.10.01) and records them in `.bkit/core/.bkit/providers.md`; until a check proves the ask is shown, Antigravity counts as a host that cannot prompt (production is a hard deny there). — Safe by default; a check can only loosen it.
  - B) The owner runs the checks after merge, and Antigravity starts as a host that can prompt. — Less build work, but a Turbo session could push to `main` unseen until the check runs.
  - Recommended: A) — the risk in B is the exact harm the production tier exists for.
  - Default if unanswered: the plan assumes A.
- **Q9 — Whether the guard checks `[skip ci]` on commits that contain code:** The allowed tier lists `bkit [skip ci]` on a code-free commit. The question is whether the guard should also refuse the token on a commit with code. The owner resolves this by picking an option.
  - A) The guard hard-denies a `[skip ci]` commit message when staged files include code. — Earlier signal, but the hook then has to read the index on every commit.
  - B) No guard rule; the pre-push hook and CI already catch it, and the tier test only asserts that the code-free case runs. — No duplicate check.
  - Recommended: B) — the check exists and fails today (`bkit ci skip-token`); a second copy in the hook adds a parallel rule.
  - Default if unanswered: the plan assumes B.
- **Assumption:** A command whose analysis hits the parser limit (too deep or too long) becomes a hard deny with the advice to split it; today it is an ask. → If wrong, a long legitimate command must be split before it runs, which costs one retry turn.
- **Assumption:** Single-file `git restore` / `git checkout -- {file}` of a modified path loses that edit for good, so it is a hard deny in any checkout; with nothing modified it is refused once in the main checkout and allowed in a feature worktree. → If wrong, agents lose the single-file undo when they have edits, and must commit or copy first.
- **Assumption:** The production branch is the token `{{DEFAULT_BRANCH}}` (`.bkit/core/engine/install/placeholders.ts`, resolved from `origin/HEAD`, else `main`) rendered into the hooks at install; a bare `git push` resolves the current branch, and an unknown branch counts as production. → If wrong, a repo whose production branch is not its default branch (for example `production`) gets no ask on its real production pushes; such a consumer adds the branch to `bkit.guard.production`.
- **Assumption:** Each host's local and user-level ask locations are: Claude `.claude/settings.local.json` and `~/.claude/settings.json` (`permissions.ask`, `permissions.defaultMode`); Codex `.codex/rules/*.rules` (`prefix_rule(decision="prompt")`) and `~/.codex/config.toml` (`approval_policy`, `approvals_reviewer`); OpenCode root `opencode.json` and `~/.config/opencode/opencode.json`; Cursor `~/.cursor/cli-config.json`; Antigravity's user permission preset. → If a path or key is wrong, the check misses that host's asks; Task 18's live checks confirm each location and `.bkit/core/.bkit/providers.md` records it.
- **Assumption:** Migrated stack-specific local shell asks move to `bkit.guard.production` (the only tier that still asks), and non-shell asks (MCP tool asks) stay and keep being reported. → If wrong, a consumer whose ask was only a nudge gets a hard deny inside workflows for that command; the migration's printed summary lists each moved entry so the consumer can move it to `refuseOnce`.
- **Assumption:** The roll-up's cursor lives in `<git-common>/bkit-outbox/guard/rollup.json` and the friction row goes to the main checkout's `.bkit/friction.jsonl` (`sessionCheckout`), so two worktrees never count the same retry. → If wrong, a roll-up run in a worktree writes a committed file there, which the owner rejected.
- **Assumption:** The call from `bkit manage close` / `end` into the roll-up is built by #1073; this plan exposes the roll-up function and runs it from `bkit guard retries`. → If wrong, retries in a managed run reach friction only when someone runs `bkit guard retries`.
- **Assumption:** The `git status` check runs `git status --porcelain=v1 --untracked-files=normal` with a 2-second timeout; ignored files do not count as work. → If wrong, a forced `git clean -x` could delete ignored files (such as a local `.env`); `-x` / `-X` therefore always count as at risk.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| **Chosen:** one tier table (`SHELL_TIER_TABLE`) in `guardrails-tiers.js`, a context part that reads the lock, marker and `git status`, and one hold-once store (`adviseOnceDelivery`) spliced into all five drivers. | Recommended | One source of truth per rule, already rendered into every host; the hold-once code is reused, not copied (success criterion 4). |
| Keep `SHELL_ASK_TABLE` and map `ask` to refused-once in each driver. | Rejected | The tiers differ by cost, not by host: lost-work, production and context checks would be re-implemented five times in five drivers, and drivers below `bkit:end` never reach existing installs (`hook-driver-below-bkit-end-is-consumer-owned-so-install-never-updates-it`). |
| A static main-checkout-only hard-deny list. | Rejected | Owner decision's `alternatives`: blocks harmless resets in a clean checkout and misses lost work in a worktree. |
| Hold-once state in `status.jsonl` or the run log. | Rejected | Exists only for one workflow run; ad-hoc sessions and the manager also retry. |
| The hook writes `.bkit/friction.jsonl` on every retry. | Rejected | Committed file: leaves unrelated changes in whichever feature worktree the agent is in (issue comment 2026-12-03T05:46:47Z). |
| Permission-file deny rows as the primary refusal. | Rejected | A command-prefix glob cannot read wrappers, chains or `git status`; the files stay a crash backstop for the hard-deny tier only. |
| `bkit ledgers compact` for friction. | Rejected | Issue comment 2026-12-03T05:46:47Z: the friction harvest already drains the rows. |

**Future phase:** #1144 moves the `amount` option onto friction `updates` counting; #1073 builds the manager's due item, verdict and the roll-up call from `manage close` / `end` (`Out of Scope`).

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| The bkit-manage due item for a logged retry, the manager's stand / undo / ask-owner verdict, and the call into `rollupGuardRetries` from `bkit manage close` / `end` | No success criterion, matrix row or plan item needs it: #1143 § Success criteria says "#1073 builds the manager's due item and verdict on top of them", and the manage verbs do not exist yet. This plan delivers what they consume: the retry log, the `inbox.jsonl` copy and the exported roll-up (Tasks 1 and 12). | #1073 (WS-7 / WS-9); deferral `1143-manager-due-item-and-verdict-on-guard-retries` |
| Moving the `appendFrictionRow` `amount` option onto friction `updates` counting | #1143 § References names #1144 as a later, separate change; this plan only needs `amount` (default 1), which Task 11 adds. | #1144; deferral `1143-friction-amount-moves-onto-updates` |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| The Codex guard lets nine dangerous commands run that every other host asks about | `docs/failures.jsonl` `codex-guard-allows-commands-other-hosts-ask-on` | Tasks 2, 3 and 6: every former ask becomes hard, production or refused-once on Codex too | Fold in: the plan resolves it as written; the build closes the row when Task 15's matrix passes. |
| Cursor guardrails linear-time test exceeds its 1 s budget under load | `docs/failures.jsonl` `guardrails-cursor-linear-time-test-1s-budget-under-load` | Task 3 and Task 15 change the Cursor driver and add matrix rows to the same suite | Keep separate; the build re-checks it when the parity suite grows. |
| No ask-rate signal in the Cursor guardrails hook | `docs/deferrals.jsonl` `381-cursor-hook-ask-rate-signal` | Task 1's retry log is a per-rule refusal signal on every host | Needs a decision: the retry log may satisfy it once Cursor asks only for production; the owner can close it or keep it for production asks. |
| New shell blocking or confirmation policy was out of scope for #787 | `docs/deferrals.jsonl` `787-no-new-shell-blocking` | This plan is that policy | Fold in at ship: close the row as delivered by #1143. |
| Shared `/tmp` symlink plant against the gateguard state folder | `docs/deferrals.jsonl` `787-show-authoring-rules-challenge-low-bkit-core-hooks-gateguard-engine-js-211` | Task 3 moves three more hosts onto the hold-once store in `os.tmpdir()/bkit-antigravity-retry-{uid}` | Keep deferred, but the owner may want the same hardening (owner-only folder, refuse symlinks) on the hold-once store; that needs a decision. |
| Redacted URL credentials leak part of a password containing `/` | `docs/deferrals.jsonl` `803-close-codex-opencode-challenge-low-bkit-core-engine-checks-before-files-ts-119` | Task 1's `redactCommand` handles URL user-info in the hook | Keep deferred; Task 1's test covers a `/` in the password so the hook does not repeat the bug. |
| Friction key truncation collides two long same-prefix keys | `docs/deferrals.jsonl` `699-friction-key-truncation-class-fix` | Task 12 writes `guard-retry/{rule id}` friction keys | Keep deferred; the keys stay under 60 characters. |
| Two parallel processes recording one friction recurrence each count it once | `docs/deferrals.jsonl` `699-engine-run-completeness-friction-recurrence-parallel-race` | Task 12's roll-up from two worktrees at once | Keep deferred; the roll-up cursor lock in Task 12 stops a double count of the same retries. |
| OpenCode git glob word boundaries | `docs/deferrals.jsonl` `1019-git-rules-shell-challenge-low-bkit-shared-opencode-opencode-json-31` | Task 10 removes the OpenCode ask globs it is about | Fold in at ship: close the row as moot once Task 10 lands. |
| `EDITED_DRIVER_FIXES` single-quote `hold` | `docs/deferrals.jsonl` `1019-git-rules-shell-challenge-low-bkit-core-engine-install-write-ts-895` | Task 10 edits `write.ts` | Keep deferred. |
| `retiredStem` and `)` | `docs/deferrals.jsonl` `1019-git-rules-shell-challenge-low-bkit-core-engine-install-write-ts-528` | Task 10 registers retired entries through the same helpers | Keep deferred, unless Task 10 hits it with a v6.2.0 ask row; then it joins Task 10 by owner decision. |
| Codex hold-once working-directory normalisation | `docs/deferrals.jsonl` `1019-git-rules-shell-challenge-low-bkit-core-codex-hooks-bkit-guardrails-cjs-86` | Task 1's shared signature resolves `cwd` with `path.resolve` | Fold in at ship: close the row as delivered once Task 1 lands. |
| `codexVerdict` TMPDIR leak in the install integration test | `docs/deferrals.jsonl` `1019-git-rules-shell-challenge-low-bkit-core-engine-install-modules-index-integration-test-ts-843` | Task 3 changes the Codex verdict path that test probes | Keep deferred. |
| Map each of the five harms to the hook or deny rule that blocks it | #764 | The hard tier rows (Tasks 2, 4, 9) are the rules #764 maps | Keep separate; #764 can cite the tier table once this lands. |

## Security & Privacy

Per `docs/security.md` § Trust boundaries (CLI and project hooks) and § Secrets.

- [ ] **New API Route** — not applicable: no HTTP route. The new CLI verb `bkit guard retries` reads local files only.
- [ ] **New DB Table/Column** — not applicable: no database. The new private files are owner-only (`0700` folder, `0600` file) in the git common dir, never committed and never posted.
- [x] **Role-Gated Mutation** — applies: the hard tier binds every agent including the bkit-manage manager; `bkit decisions apply --by=owner` is a hard deny during a managed run (Q4). Tasks 2 and 5 test both.
- [x] **User Input** — applies: hook payloads and command text are untrusted (`docs/security.md` § Untrusted Content & Prompt Injection). Parsing stays in the quote-aware lexer with its analysis limits; a limit hit is now a hard deny. `package.json` `bkit.guard` and `--since` are validated; malformed values fall back or exit 2.
- [x] **PII** — applies: the retry log stores a command line. `redactCommand` strips tokens, `KEY=value` values and URL credentials before the write, and caps the line at 300 characters; the friction roll-up writes rule ids and counts only, never command text. Task 1 tests the redaction.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [x] **New Secret/Env Var** — applies to secret exposure, not new secrets: sending any secret off the machine and reading private-key content become hard denies on every host (Task 4); `.env` reads are refused once and logged. No new env var except test-only `BKIT_*_USER_CONFIG` path overrides, which hold paths, not secrets.

**Fail-open vs fail-closed:** the hooks stay fail-open on unreadable input (owner constraint); the lost-work check is the one fail-closed path (unknown = at risk). The permission-file deny rows remain the crash backstop for the hard tier.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no new dependency. The hook parts use only Node built-ins (`node:fs`, `node:os`, `node:path`, `node:crypto`, `node:child_process` for the `git status` check); the engine modules use existing imports. `pnpm-lock.yaml` stays unchanged.
- [ ] **Dependency Versions:** `pnpm run bkit:deps:outdated` (2026-12-03) lists 8 outdated dev packages: `@vitest/coverage-v8` 5.1.0→5.1.2, `vitest` 5.1.0→5.1.2, `lint-staged` 17.6.0→17.6.2, `oxlint-tsgolint` 7.0.2006→7.0.2008, `oxlint` 1.92.0→1.95.0, `prettier` 3.9.10→3.10.1, `@types/node` 24.19.2→26.6.11, `vite` 6.4.5→8.3.8. None blocks this build: all are dev tools and patch or minor bumps except `@types/node` and `vite`, which this plan does not touch. Toolchain: Node v24.16.0, pnpm 10.34.9, git 2.56.0, gh 2.102.0. Host CLIs for Task 18: `claude` 2.1.317, `codex` 0.166.0, `agy` 1.5.19, `opencode` v2.1.4, `cursor-agent` 2026.10.01-e373342.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded per capability in `Reuse Inventory`.
- [ ] **User Context:** every file the runbook names was opened or listed this session; the missing Narrative is Q6 (default: stops at Gate 1).
- [ ] **Project Context:** read `docs/decisions.jsonl` `1143-guard-denies-once-instead-of-asking-manager-reviews` (row 2) and `1019-shell-guard-asks-on-every-reset-stash-and-plain-push` (`SUPERSEDED`); `docs/knowledge.jsonl` `hook-driver-below-bkit-end-is-consumer-owned-so-install-never-updates-it`, `changed-generated-shell-permission-rows-linger-as-consumer-rows`, `auto-mode-drops-blanket-bash-allow-so-a-wildcard-permission-strategy-is-a-no-op-there`, `kn-hooks-sessionstart-stdout-is-one-json-document`, `journal-write-root-is-runs-own-book-root`, `matrix-row-count-prose-drifts-on-append`; `docs/failures.jsonl` `codex-guard-allows-commands-other-hosts-ask-on`.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` assessed through `.agents/docs.md`; the test strategy follows `docs/testing.md` § Which tier does a behaviour need? (recorded in `Documentation Consultation`).
- [ ] **Prerequisite Plans:** None. #1006 (`36e5b6b07`) is already on this branch; #1144 is not a blocker (issue comment 2026-12-03T06:09:12Z).

### Conditional

- [ ] **Secrets & Env Vars:** not applicable — no new credential or env var. The retry log stores redacted command text only (`Security & Privacy`).
- [ ] **Schema State:** applies — no database; the new private outbox records and the `bkit.guard` config keys are checked against `docs/data-schema.md` § Private outbox records and § Checkout records (`Data Schema Integration`).
- [ ] **Architecture & UI:** applies to topology — two new shared hook parts and two new engine modules sit where `docs/architecture.md` § File placement puts their kinds; no UI.
- [ ] **Observability:** applies — the retry log is a new private signal and the roll-up writes friction rows; recorded in `docs/observability.md` § Signals by Task 12. Hook failures stay fail-open with one stderr line, matching the hooks' existing contract.
- [ ] **Deployments & Setup:** applies — `@utility-new-release` merges into the default branch and pushes the release tag; `docs/deployments.md` § Release path is unchanged, and the agent file states it runs from a direct chat (Task 17).
- [ ] **Notifications:** not applicable — no alert or toast.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

Index read: `.agents/docs.md` (both tables).

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — new hook parts, engine modules and a CLI noun | `docs/architecture.md` § File placement, § Tracker reporting boundary, § Knowledge / Decisions JSONL Ledgers | covered | Hook parts go in `.bkit/core/hooks/`, engine modules in `install/`, `checks/after/` and `commands/workflow/`; every kind is already placed. No update. |
| technology | `docs/technology.md` | yes — no new library, conventions apply | `docs/technology.md` § Stack, § Conventions | covered | Canonical sources, test placement and consumer-facing names apply; no new dependency. No update. |
| security | `docs/security.md` | yes — the guard is a trust boundary and the retry log stores command text | `docs/security.md` § Trust boundaries, § Secrets, § Untrusted Content & Prompt Injection | partial | The CLI-and-hooks row does not describe the tier model or the private retry log. Action: Task 17 updates § Trust boundaries (CLI and project hooks row) to name the tiers and the owner-only retry log. |
| testing | `docs/testing.md` | yes — tier choice for every matrix row | `docs/testing.md` § Tiers this project has, § Where tests live, § Which tier does a behaviour need? | covered | Static, Unit and Integration only; @live, E2E, fresh-DB replay and Smoke are not applicable. Hook probes need a real git checkout, so lost-work and context rows are Integration. No update. |
| data schema | `docs/data-schema.md` | yes — new private outbox records and config keys | `docs/data-schema.md` § Checkout records, § Private outbox records | partial | No row for the retry log or the roll-up cursor. Action: Task 12 adds both outbox rows. `bkit.guard` is configuration, documented with the guard in `.bkit/core/.bkit/providers.md` § Guardrails (Task 17). |
| observability | `docs/observability.md` | yes — new signal | `docs/observability.md` § Signals | partial | No row for guard retries. Action: Task 12 adds a `Guard retries` signal row (producer: guardrails hooks; read with `bkit guard retries`). |
| deployments | `docs/deployments.md` | yes — release merge and tag push | `docs/deployments.md` § Release path, § Branch protection | covered | The release path is unchanged; only where `@utility-new-release` may run changes, which its own file states (Task 17). No update. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| setup | `docs/setup.md` | no — no local-setup change | none | none | None. |
| noise | `docs/noise.md` | no — no log level or alert change | none | none | None. |
| capabilities | `docs/capabilities.md` | yes — check for an existing owner | `docs/capabilities.md` § Register | covered | Three registered capabilities, none overlapping guard tiers, hold-once or friction. No update. |
| components | `docs/components.md` | no — no new major responsibility; the guard already exists | none | none | None. |
| migrations | `docs/migrations.md` | yes — local-ask migration and retired shipped asks | `docs/migrations.md` § Migrations | covered | Action: Task 10 adds the retired shipped-ask row, Task 13 the local-ask migration row. |
| host differences | `.bkit/providers.md` (source `.bkit/core/.bkit/providers.md`) | yes — per-host delivery of refusals and the one ask | `.bkit/core/.bkit/providers.md` § Codex CLI — three deviations, § Guardrails, § Hooks, § Permissions / auto-approve | partial | Every row describes the old ask tier. Action: Task 17 rewrites them; Task 18 records the live checks. |
| subagent catalog | `.bkit/prompts.md` (source `.bkit/core/.bkit/prompts.md`) | yes — Guardrails row | `.bkit/core/.bkit/prompts.md` line 450 (Guardrails row) | partial | Action: Task 17 rewrites the row. |
| CLI contract | `.bkit/cli.md` (source `.bkit/core/.bkit/cli.md`) | yes — new `bkit guard` noun | `.bkit/core/.bkit/cli.md` (outbox note at line 45) | partial | Action: Task 12 adds the `guard retries` verb. |
| shared instructions | `.bkit/instructions.md` | yes — rule wording copied into prompts | `.bkit/instructions.md` (rules entries) | partial | Action: Task 16 edits the rules entries first, checks with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then syncs. |
| ledger format | `.bkit/jsonl.md` (source `.bkit/core/.bkit/jsonl.md`) | yes — friction rows from the roll-up | `.bkit/core/.bkit/jsonl.md` § Write Idiom, § Per-Kind Fields, § Categories | covered | The roll-up writes `permission-prompt` rows keyed under 60 characters. No update. |
| decisions | `docs/decisions.jsonl` | yes | rows listed in `Pre-Flight` § Project Context | covered | Nine plan decision rows appended (`**Ledger rows:**`). |
| knowledge | `docs/knowledge.jsonl` | yes | rows listed in `Pre-Flight` § Project Context | covered | The retired-entry and driver-ownership gotchas shape Tasks 3 and 10. |

## Data Schema Integration

No database. The feature reads and writes git-common outbox files, `package.json` and `.bkit/friction.jsonl`, all described in `docs/data-schema.md`.

### Data Schema Usage

- **Input (Read):** `docs/plans/{YYYYMM}/logs/{FID}/.lock` in the main checkout (exists = workflow context; `locks.ts` path shape); `<git-common>/bkit-outbox/manage/{PARENT_FID}/active` (exists or unreadable = managed run; #260 design § Private files); `package.json` `bkit.guard`; `git status --porcelain=v1 --untracked-files=normal` output; the hold-once digest files under `os.tmpdir()/bkit-antigravity-retry-{uid}/`.
- **Output (Write):** `<git-common>/bkit-outbox/manage/{PARENT_FID}/inbox.jsonl` (append `{at, worker, fid, line}` while a managed run is active, the #260 D49 shape); `.bkit/friction.jsonl` in the main checkout (`friction` rows through `appendFrictionRow`).

### Data Schema Changes

- **ADD:** `<git-common>/bkit-outbox/guard/retries.jsonl` — one JSON line per retry the guard let through: `at` (ISO string), `host` (`claude` / `codex` / `cursor` / `antigravity` / `opencode`), `session` (string or `null`), `agent` (string or `null`), `cwd` (absolute path), `fid` (string or `null`), `rule` (rule id), `tier` (`refuse-once`), `command` (redacted, at most 300 characters), `hold` (`"store-error"` when the hold-once store failed, else absent). Mode `0600`, folder `0700`, one `appendFileSync` per line. Recorded in `docs/data-schema.md` § Private outbox records (Task 12).
- **ADD:** `<git-common>/bkit-outbox/guard/rollup.json` — `{ "offset": <bytes of retries.jsonl already counted>, "at": <ISO time of the last roll-up> }`, written atomically (temp file + rename). Recorded in the same section (Task 12).
- **ADD:** `.bkit/friction.jsonl` rows with `key` `guard-retry/{rule id}`, `category` `permission-prompt`, `scope` `universal` (the rule is bkit's, so its tuning applies to every repo), `severity` `LOW`, no command text; `recurrenceCount` raised by the roll-up's `amount`. No schema change: `friction` already carries every field (`.bkit/core/.bkit/jsonl.md` § Per-Kind Fields).
- **ADD:** `package.json` `bkit.guard` — `{ "production"?: string[], "refuseOnce"?: string[] }`, each entry a command prefix (`"vercel rm"`). Documented in `.bkit/core/.bkit/providers.md` § Guardrails (Task 17).

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Refuse once, let the identical retry run, and know it was a retry | `.bkit/core/hooks/antigravity-hook.js` | `git grep -n -E "adviseOnceDelivery\|holdOnce\|HOLD_"` over `.bkit/core/hooks` and the five host drivers | `adviseOnceDelivery` (`antigravity-hook.js:285`) — locked multi-digest store, used by Codex and Antigravity; missing a `retried` flag. OpenCode's `ocPendingHolds` set (`bkit-guardrails.js:44-77`) — a second, in-memory copy | EXTEND | Return `retried: true` when the digest was pending; splice the part into the Claude, Cursor and OpenCode drivers. OpenCode's set is a `Supersession Inventory` `DELETE`. |
| Tier table and classifier | `.bkit/core/hooks/guardrails-tiers.js` | read in full; `git grep -l -E "guardrails-tiers\|classifyShell"` | `SHELL_ASK_TABLE`, `gitAskRule`, `shellAskRule`, `askRule`, `classifyShell` — one implied ask tier | EXTEND | Rename the table `SHELL_TIER_TABLE`, give every row a `tier`, add the production, lost-work and allow rows, and make `classifyShell` take the context and return `hard` / `lost-work` / `production` / `refuse-once` / `secret` / `fetch` / `edit` verdicts. |
| Hard-deny rules | `.bkit/core/hooks/guardrails-deny.js` | read in full | `SHELL_DENY_TABLE` (`force-push`, `root-delete`, `root-chmod`), `gitDenyRule`, `denyRule` | EXTEND | `force-push` drops the `--force-with-lease` exemption; `--no-verify` / `commit -n` / `HUSKY=0` / `core.hooksPath`, `sudo` / `doas`, publish, `gh repo delete`, `bkit:text:ceiling raise`, `bkit manage end` move here from the ask table. |
| Chat / workflow / managed-run context, `git status` lost-work check, consumer rules | `.bkit/core/hooks/guardrails-context.js` | `git grep -l -F -- "--porcelain" -- .bkit/core/hooks` (none); `git grep -n -F ".worktrees" -- .bkit/core/hooks` (none); `hookContext` in `guardrails-cmd.js:213` read; `workflowLockLive` in `locks.ts:300` read (engine-only, cannot be imported by a rendered hook) | `hookContext` gives `cwd` / `root` / `dirs` only | NEW | (a): no hook-side candidate; the engine's lock reader cannot run inside a rendered hook, which has no `node_modules` (`.bkit/core/.bkit/providers.md` § Hooks). `hookContext` stays the input. |
| Retry-log line, inbox copy, redaction | `.bkit/core/hooks/guardrails-retry.js` | `git grep -l -i -e "function redact" -e "redactSecrets" -e "[redacted]" -- .bkit/core`; `git grep -l -F "inbox.jsonl" -- .bkit/core` (none outside docs) | `redact` (`tracker.ts:95`) replaces three env tokens only; `redactUrlParts` (`checks/before/files.ts:119`) strips URL user-info — both engine-only | NEW | (a): no hook-side candidate; both engine helpers are unreachable from a rendered hook and cover a narrower secret set. |
| Production ask only in a chat on a prompting host | `.bkit/core/hooks/guardrails-tiers.js` | as the tier-table row | `classifyShell`'s `host` argument (already used for Codex and OpenCode key reads) | EXTEND | `classifyShell` maps `production` to `ask` only when the context is chat and the host is in `PROMPTING_HOSTS` (`claude`, `cursor`). |
| Consumer `bkit.guard` lists in the engine | `.bkit/core/engine/shared/settings.ts` | read `readBkitConfig`, `invalidTaskCaps`, `invalidBuildPublish`; `git grep -n -E "invalidTaskCaps\(\|invalidBuildPublish\("` | `readBkitConfig` and the `invalid*` validators reported by `checks/before/repo.ts` | EXTEND | Add `guard: { production, refuseOnce }` and `invalidGuardConfig`; `checks/before/repo.ts` reports it like `bkit-tasks-invalid`. |
| Read-tool `.env` refusal on every host | `.bkit/core/hooks/guardrails-read.js` | read in full; `git grep -n "guardrails-read.js"` | `classifyRead` — Cursor and Antigravity only; Claude relies on `Read(...)` ask rows, OpenCode on `permission.read` | EXTEND | `classifyRead` returns `refuse-once` for env files; the Claude driver splices it and its `.claude/settings.json` registration gains `Read`; the OpenCode plugin checks its `read` tool. |
| OpenCode fetch tool off the allowlist | `.bkit/core/.opencode/plugin/bkit-guardrails.js` | read in full; `curlWgetHostAllowed` in `classifyShell` | the curl / wget allowlist check | EXTEND | The plugin applies the same allowlist check to the `webfetch` tool's URL and refuses it once. |
| Edit-path tiers (live hook / permission files, ledgers, `.github/workflows/*`, outside the repo) | `.bkit/core/hooks/gateguard-engine.js` | `grep -n -E "^function\|deny\|ledger\|\.github\|settings\.json\|outside"` over the engine | `prepareAdvice` / advisory gates; no edit-path deny exists | EXTEND | Add `editTier(filePath, ctx)` and call it first in each host's gateguard driver block. |
| Shell redirect into a ledger | `.bkit/core/hooks/guardrails-tiers.js` | `shellEditTargets` evidence read in `classifyShell` | `shellEditTargets` (`guardrails-shell.js`) already lists redirect targets | EXTEND | `classifyShell` checks the targets against the ledger list before the edit advisory. |
| Permission-file backstop without asks | `.bkit/core/engine/install/shell-permissions.ts` | `grep -n -E "^export\|SHELL_ASK_TABLE\|ask"` | `buildClaudeShellPermissions`, `buildOpencodeShellPermissions`, `renderClaudeSettingsJson` | EXTEND | Generate deny rows from the hard tier only and no ask rows; drop `appendOpencodeAskEntries` and the lease ask overrides. |
| Prune shipped asks from existing installs | `.bkit/core/engine/install/write.ts`, `.bkit/core/engine/install/modules/opencode.ts` | `grep -n -E "RETIRED_"`; knowledge `changed-generated-shell-permission-rows-linger-as-consumer-rows` | `RETIRED_SETTINGS_ENTRIES`, `RETIRED_OPENCODE_BASH_ENTRIES` (empty, `"deny"` only), `reconcileOpencodeJson` | EXTEND | Register every ask row v6.2.0 shipped; widen the OpenCode table to `"deny" \| "ask"` and to the `read` and `webfetch` maps. |
| Count N retries in one friction row | `.bkit/core/engine/ledgers/journal.ts` | read `appendFrictionRow` and `recurrence` | `appendFrictionRow` raises `recurrenceCount` by one, reopens `CLOSED` | EXTEND | Add `options.amount` (default 1) used by `recurrence` and by the first row. |
| `bkit guard retries` command and roll-up | `.bkit/core/engine/commands/workflow/guard.ts` | `ls .bkit/core/engine/commands/workflow/`; `grep -n import .bkit/core/engine/commands/registry.ts`; `outboxRoot` / `sessionCheckout` in `commands/lib.ts:1188-1195` | no `guard` noun; `ledgers.ts` handles ledgers, not outbox files | NEW | (a): no command reads guard outbox files; it reuses `outboxRoot`, `sessionCheckout` and `appendFrictionRow`, and registers in `registry.ts`. |
| Find and migrate local ask rules | `.bkit/core/engine/install/local-asks.ts` | `git grep -l -F "prefix_rule" -- .bkit/core/engine` (none); `git grep -l -F "settings.local.json"` → `checks/tips/detect.ts`, `install/cloud-env.ts`, `install/write.ts`; read `claudeSettingsHas` / `codexTopLevelHas` (`detect.ts:673-685`) | `claudeSettingsHas` tests key presence only; `pruneRetiredSettingsEntries` (`write.ts:672`) prunes exact shipped values, not consumer-written ones | NEW | (b): `pruneRetiredSettingsEntries` asserts that only registered bkit-shipped entries leave `deny` / `ask` (`assertRetirableEntry`, `write.ts:514`); widening it to consumer-written rules breaks that contract. The new module reuses `readJsonFile` / `readTextFile` (`shared/json.ts`). |
| Report local and user-level asks and alignment-breaking user settings | `.bkit/core/engine/checks/after/host-permissions.ts` | `git grep -l -F "approval_policy" -- .bkit/core/engine` (none); `grep -n -E "detect[A-Z]"` over `checks/after/index.ts`; `antigravityGlobalMcpPath` env-override pattern (`detect.ts:519`) | `runPostInstallCheck` detector list; the `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` override pattern for user-level paths | NEW | (a): no detector reads permission modes or approval settings; it reads through `local-asks.ts` and joins `runPostInstallCheck` like the other `checks/after/*` detectors. |
| Tier matrix fixtures | `tests/fixtures/guard-tiers/refuse-once.json`, `tests/fixtures/guard-tiers/hard.json`, `tests/fixtures/guard-tiers/secret.json`, `tests/fixtures/guard-tiers/lost-work.json`, `tests/fixtures/guard-tiers/production.json` | `ls tests/fixtures/guard-tiers` (missing); `tests/fixtures/` holds reusable fixtures (`docs/testing.md` § Where tests live) | inline case tables in `guardrails-parity.integration.test.ts` | NEW | (a): probe cases must live in files, never on a Bash command line (standing constraint); no fixture set exists. |
| Unit suite for the tier parts | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | `ls .bkit/core/engine/audits/hooks/` (12 files, no tier unit suite); `grep -n -E "it\(\""` over `guardrails-parity.integration.test.ts` | `guardrails-parity.integration.test.ts` spawns rendered hooks per host (Integration tier) | NEW | (a): no in-process suite for `classifyShell`; pure rule logic belongs at the Unit tier (`docs/testing.md` § Which tier does a behaviour need?). It loads the parts the way `loadHookRuntime` (`shell-permissions.ts:145`) does. |
| Integration suite for git-backed tier checks | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | same listing | none spawn a real git checkout for the guard | NEW | (a): the lost-work, context and retry-log checks cross the local git and filesystem boundary, which no existing suite sets up. |
| `bkit guard retries` suite | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | `ls .bkit/core/engine/commands/workflow/` | none for a `guard` noun | NEW | (a): tests the `NEW` command. |
| `local-asks.ts` suite | `.bkit/core/engine/install/local-asks.test.ts` | `ls .bkit/core/engine/install/` pattern `*.test.ts` | none | NEW | (a): tests the `NEW` module. |
| `host-permissions.ts` suite | `.bkit/core/engine/checks/after/host-permissions.test.ts` | `ls .bkit/core/engine/checks/after/` | none | NEW | (a): tests the `NEW` detector. |
| Old local-ask shape fixture | `tests/fixtures/local-asks-6.2.0/` | `ls tests/fixtures/` pattern `codex-6.2.0`, `antigravity-5.1.0` | version-named fixture folders for other migrations | NEW | (a): no fixture holds local ask rules; it follows the version-named folder convention. |

## Architecture & Component Changes

Verdict flow for one shell call, the same on all five hosts: `classifyShell(c, host, ctx)` → hard deny (`denyRule`, hard tier rows, ledger redirect) → lost-work rows (`git status` via `guardrails-context.js`; at risk or unknown = hard deny, else refuse-once or allow by location) → production rows (ask only in a chat on a prompting host, else hard deny with advice) → refuse-once rows (shipped, then consumer `bkit.guard.refuseOnce`) → secret / fetch / edit advisories. The driver turns `refuse-once` into `adviseOnceDelivery`; a `retried` result calls `logRetry` (`guardrails-retry.js`) and allows the call. Every other failure stays fail-open.

**Ledger rows:** `1143-guard-context-from-workflow-lock-and-manage-marker`, `1143-consumer-guard-rules-in-package-json-bkit-guard`, `1143-bkit-guard-retries-command-and-friction-rollup`, `1143-one-hold-once-store-for-all-five-hosts`, `1143-production-tier-default-branch-and-every-pr-merge`, `1143-decisions-apply-by-owner-hard-deny-only-in-managed-run`, `1143-prompting-hosts-and-opencode-webfetch-refused-once`, `1143-local-ask-migration-moves-stack-asks-to-guard-production`, `1143-no-guard-rule-for-skip-ci-on-code-commits`, `1143-manager-due-item-and-verdict-on-guard-retries`, `1143-friction-amount-moves-onto-updates`

### Database Migrations

None — no database. The install-side migration (local asks) is in § Install below and in `docs/migrations.md`.

### Shared hook parts

#### [MODIFY] `.bkit/core/hooks/antigravity-hook.js`

- **Existence Check:** exists (323 lines, read in full).
- `adviseOnceDelivery(hook, sessionId, signature, advisory)` returns `{ decision, delivered, retried }`; `retried` is true only on the pending-digest branch (line 304), false on every store-error branch. `adviseOnce` and existing callers keep working: they read `decision` / `delivered` only.
- Header comment names all five drivers as users.

#### [MODIFY] `.bkit/core/hooks/guardrails-tiers.js`

- **Existence Check:** exists (517 lines, read in full).
- `SHELL_ASK_TABLE` → `SHELL_TIER_TABLE`: each row gains `tier` (`refuse-once`, `lost-work`, `production`, `allow`) and `id`. New rows: `git stash` split (`list` / `show` → `allow`; `push` → `refuse-once` in the main checkout, `allow` in a feature worktree; `pop` / `apply` → `refuse-once`; `drop` / `clear` → `lost-work` always at risk), `git worktree remove --force`, `git branch -D`, single-file `git restore` / `git checkout --`, main-checkout branch switch, `git push` refspec parsing for the production branch and `v*` tags, `gh pr merge`, `gh release delete`, `git config --global`, `npm i -g` / `pnpm add -g`, `supabase db reset` / `docker compose down` style shared-stack commands as configured prefixes, broad kills (`pkill node`, `killall`), `bkit decisions apply --by=owner` (managed run only).
- `classifyShell(c, host, ctx)` returns `{ tier: "hard" | "production" | "refuse-once" | "ask", rule, what, fix }` or the existing `secret` / `fetch` / `edit` verdicts; `ask` only when the tier is production, `ctx.mode === "chat"` and `PROMPTING_HOSTS.has(host)` (`claude`, `cursor`; `antigravity` only once Task 18 records a shown ask). The Codex `tests jump` special case and the Codex / OpenCode key-read special case fold into the tier rows.
- The analysis-limit branch (line 505) returns `hard` with split advice instead of `ask`.
- `{{DEFAULT_BRANCH}}` names the production branch; a literal unrendered token (engine-side `loadHookRuntime`, tests) reads as `main`.
- A redirect target from `shellEditTargets` that names a ledger file is `hard`.

#### [MODIFY] `.bkit/core/hooks/guardrails-deny.js`

- **Existence Check:** exists (217 lines, read in full).
- `force-push` drops `leaseFlag` and denies `--force-with-lease`; its `fix` text loses the lease exception. New hard rows: `no-verify` (`--no-verify`, `commit -n`, `HUSKY=0` assignment prefix, `git -c core.hooksPath=…`), `privileged` (`sudo`, `doas`), `package-publish`, `gh repo delete`, `bkit:text:ceiling raise`, `bkit manage end`. Each row carries `id` for the retry log and friction key.

#### [MODIFY] `.bkit/core/hooks/guardrails-read.js`

- **Existence Check:** exists (18 lines, read in full).
- `classifyRead` returns `{ tier: "hard", path }` for a key file and `{ tier: "refuse-once", path }` for an env file.

#### [MODIFY] `.bkit/core/hooks/gateguard-engine.js`

- **Existence Check:** exists (377 lines; functions listed).
- New `editTier(filePath, ctx)`: `hard` for live hook and permission files (`.claude/settings.json`, `.claude/settings.local.json`, `.claude/hooks/*`, `.cursor/hooks/*`, `.cursor/hooks.json`, `.codex/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.opencode/plugin/*`, `.opencode/opencode.json`, `.agents/plugins/bkit/hooks/*`, `.agents/plugins/bkit/hooks.json`) and ledger files (`docs/{decisions,knowledge,failures,deferrals}.jsonl`, `.bkit/{friction,stats,issues}.jsonl`); `refuse-once` for `.github/workflows/*` and any path outside the repo root; else null.

#### [new] `.bkit/core/hooks/guardrails-context.js`

- **Reuse Check:** `Reuse Inventory` row "Chat / workflow / managed-run context…", reason (a).
- `guardContext(ctx)` → `{ mode: "chat" | "workflow" | "managed", location: "main" | "feature", fid, commonDir, root }` from `git rev-parse --git-common-dir --show-toplevel` (2 s timeout), `.worktrees/{FID}` in the path, `docs/plans/*/logs/{FID}/.lock` in the main checkout, and any `<git-common>/bkit-outbox/manage/*/active` (unreadable = managed).
- `workAtRisk(ctx, paths)` → `true` / `false` from `git status --porcelain=v1 --untracked-files=normal` (2 s timeout); a timeout, a non-zero exit or no repository returns `true`; `git clean -x` / `-X` always returns `true`.
- `consumerGuardRules(root)` reads `package.json` `bkit.guard`; malformed → empty lists.
- Fail-open: any throw outside `workAtRisk` returns `{ mode: "chat", location: "feature" }`.

#### [new] `.bkit/core/hooks/guardrails-retry.js`

- **Reuse Check:** `Reuse Inventory` row "Retry-log line, inbox copy, redaction", reason (a).
- `redactCommand(text)` replaces `KEY=value` assignment values, `Authorization:` / `Bearer` / `token` values, URL user-info and long token-shaped words (`gh[pousr]_…`, `sk-…`, 32+ hex or base64 characters) with `[redacted]`, then cuts to 300 characters.
- `logRetry(entry, guard)` appends one line to `<commonDir>/bkit-outbox/guard/retries.jsonl` (folder `0700`, file `0600`, one `appendFileSync`) and, for each manage folder whose `active` exists, one `{at, worker, fid, line}` line to its `inbox.jsonl`. A write failure prints one `[bkit-guard]` line to stderr and returns.

#### [MODIFY] `.bkit/core/hooks/guardrails-advice.js`

- **Existence Check:** exists (83 lines, read in full).
- `composeAdvice` gains `hard`, `production` and `refuse-once` texts: the rule id, the reason, and for refuse-once "an identical retry in this session runs and is logged for review"; for production outside a prompting chat, "run it from a direct Claude Code or Cursor chat". The ask text no longer says the user must have asked for the exact command.

### Host drivers

#### [MODIFY] `.bkit/core/.claude/hooks/bkit-guardrails.cjs`

- **Existence Check:** exists (123 lines, read in full).
- Requires `node:crypto` and splices `guardrails-read.js`, `guardrails-context.js`, `guardrails-retry.js` and `antigravity-hook.js`. `bkitGuardrails` handles `Read` (`file_path`) as well as `Bash`; `refuse-once` → `adviseOnceDelivery("guardrails", dedupKey(session_id, agent_id), signature, text)`; `ask` only from `classifyShell`'s production verdict. Driver below `bkit:end` unchanged.

#### [MODIFY] `.bkit/core/.codex/hooks/bkit-guardrails.cjs`

- **Existence Check:** exists (158 lines, read in full).
- `decideShell` uses the shared verdicts; the `hold` path logs a retry when `retried`; the signature resolves `cwd` with `path.resolve`. Driver unchanged.

#### [MODIFY] `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`

- **Existence Check:** exists (193 lines, read in full).
- Requires `node:crypto`, splices the three parts; `refuse-once` → hold-once `deny`; production `ask` only in a chat; `decideRead` uses the new `classifyRead` tiers. Driver unchanged.

#### [MODIFY] `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`

- **Existence Check:** exists (154 lines, read from line 30).
- Splices `guardrails-context.js` and `guardrails-retry.js`; the ask tier becomes hold-once; production is a hard deny until Task 18 records a shown ask. `decideRead` uses the new tiers. Driver unchanged.

#### [MODIFY] `.bkit/core/.opencode/plugin/bkit-guardrails.js`

- **Existence Check:** exists (138 lines, read in full).
- Imports `node:fs`, `node:os`, `node:crypto`; splices `guardrails-read.js`, `guardrails-context.js`, `guardrails-retry.js` and `antigravity-hook.js`; handles the `read` and `webfetch` tools; `refuse-once` → `adviseOnceDelivery`. `ocPendingHolds`, `OC_HOLD_MAX`, `OC_RETRY_SUFFIX` and `holdOnceKey` are deleted (`Supersession Inventory`). The driver below `bkit:end` is unchanged (`hook-driver-below-bkit-end-is-consumer-owned-so-install-never-updates-it`).

#### [MODIFY] gateguard drivers: `.bkit/core/.claude/hooks/bkit-gateguard.cjs`, `.bkit/core/.cursor/hooks/bkit-gateguard.cjs`, `.bkit/core/.codex/hooks/bkit-gateguard.cjs`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs`, `.bkit/core/.opencode/plugin/bkit-gateguard.js`

- **Existence Check:** all five exist (listed).
- Each calls `editTier` first inside its `bkit:start` block; `hard` → deny every call, `refuse-once` → hold-once with retry log. The OpenCode and Claude gateguard drivers splice `antigravity-hook.js`, `guardrails-context.js` and `guardrails-retry.js` where they do not already.

### Install

#### [MODIFY] `.bkit/shared/.claude/settings.json`

- **Existence Check:** exists (read in full).
- `permissions.ask` removed (the five `Read(./.env…)` rows included); the `bkit-guardrails.cjs` `PreToolUse` matcher becomes `Bash|Read`. `permissions.deny` keeps the three key-file `Read` rows.

#### [MODIFY] `.bkit/shared/.opencode/opencode.json`

- **Existence Check:** exists (lines 1-30 read).
- `permission.read` loses `*.env` / `*.env.*` asks; `permission.webfetch` becomes `"allow"`; `permission.bash` loses `curl *` / `wget *` asks.

#### [MODIFY] `.bkit/core/engine/install/shell-permissions.ts`

- **Existence Check:** exists (659 lines; exports listed).
- `buildClaudeShellPermissions` returns `{ deny }` from the hard tier only, plus the permission-mode tool deny the owner decision names (the tool name is confirmed against `claude` 2.1.317 in Task 10); `renderClaudeSettingsJson` writes no `permissions.ask`; `buildOpencodeShellPermissions` writes deny globs only; `appendOpencodeAskEntries` and the lease ask overrides are deleted.

#### [MODIFY] `.bkit/core/engine/install/write.ts`

- **Existence Check:** exists (1160 lines; lines 455-515 read).
- `RETIRED_SETTINGS_ENTRIES` gains every `permissions.ask` value v6.2.0 shipped in `.claude/settings.json` (the 41 rows of `git show v6.2.0:.bkit/shared/.claude/settings.json` lines 65-107, the five `Read(./.env…)` rows included). `RETIRED_OPENCODE_BASH_ENTRIES` widens to `Record<string, "deny" | "ask">` and gains the v6.2.0 `ask` keys; a sibling `RETIRED_OPENCODE_PERMISSION_ENTRIES` covers `permission.read` `*.env` / `*.env.*` and `permission.webfetch` `"*": "ask"`.

#### [MODIFY] `.bkit/core/engine/install/modules/opencode.ts`

- **Existence Check:** exists (631 lines; `reconcileOpencodeJson` lines 470-490 read).
- `reconcileOpencodeJson` prunes retired `ask` entries from `bash`, `read` and `webfetch`, unless the template still ships the key.

#### [new] `.bkit/core/engine/install/local-asks.ts`

- **Reuse Check:** `Reuse Inventory` row "Find and migrate local ask rules", reason (b).
- `findLocalAsks(cwd)` → per host the ask entries in `.claude/settings.local.json` `permissions.ask`, `.codex/rules/*.rules` `prefix_rule(… decision="prompt")` and root `opencode.json` `permission.*` asks. `migrateLocalAsks(cwd, { dryRun })` drops entries the tiers cover, moves `Bash(…)` / shell entries naming other programs to `package.json` `bkit.guard.production` (deduplicated), keeps non-shell asks, writes each file once, and returns the moved and kept entries for the upgrade summary. Idempotent.

#### [MODIFY] `.bkit/core/engine/commands/install/upgrade.ts`

- **Existence Check:** exists (`runUpgradeCommand` at line 637).
- `runUpgradeCommand` calls `migrateLocalAsks` after the payload walk and prints its summary; `--dry-run` reports without writing.

### Engine

#### [MODIFY] `.bkit/core/engine/shared/settings.ts`

- **Existence Check:** exists (458 lines; lines 250-434 read).
- `BkitConfig.guard: { production: string[]; refuseOnce: string[] }`, defaults empty; `invalidGuardConfig(raw)` lists malformed keys.

#### [MODIFY] `.bkit/core/engine/checks/before/repo.ts`

- **Existence Check:** exists (lines 60-80 read).
- `detectInvalidGuardConfig` advisory `bkit-guard-invalid`, modelled on `detectInvalidTaskCaps`, with the fix inline.

#### [MODIFY] `.bkit/core/engine/ledgers/journal.ts`

- **Existence Check:** exists (305 lines; lines 200-305 read).
- `appendFrictionRow(bookRoot, row, { checkpoint?, amount? })`: `amount` (integer >= 1, default 1) sets the first row's `recurrenceCount` and the raise in `recurrence`.

#### [new] `.bkit/core/engine/commands/workflow/guard.ts`

- **Reuse Check:** `Reuse Inventory` row "`bkit guard retries` command and roll-up", reason (a).
- `guardCommand` with verb `retries --since=<ISO time> [--json]`: reads `retries.jsonl` under `outboxRoot(cwd)`, prints lines at or after `--since`, then `rollupGuardRetries(cwd)` counts per rule the lines past `rollup.json`'s `offset`, appends one friction row per rule with `amount` to `sessionCheckout(cwd)`'s `.bkit/friction.jsonl`, and advances the cursor atomically, all while holding an exclusive `rollup.lock` (created with flag `wx`, removed in `finally`, a stale lock older than 60 s reclaimed) so two worktrees never count the same retries. Exported `rollupGuardRetries` is the function #1073 calls. Exit 2 on a bad `--since`.

#### [MODIFY] `.bkit/core/engine/commands/registry.ts`

- **Existence Check:** exists (63 lines; imports read).
- Registers `guardCommand`.

#### [new] `.bkit/core/engine/checks/after/host-permissions.ts`

- **Reuse Check:** `Reuse Inventory` row "Report local and user-level asks…", reason (a).
- `detectHostPermissionAsks(cwd)` (repo-local, via `findLocalAsks`) and `detectUserHostSettings()` (user-level `~/.claude/settings.json` asks and `permissions.defaultMode`, `~/.codex/config.toml` `approval_policy` / `approvals_reviewer`, `~/.config/opencode/opencode.json` asks, `~/.cursor/cli-config.json` asks, Antigravity's permission preset). Each user path honours a `BKIT_*_USER_CONFIG` override, like `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG`. Findings carry the exact fix; the module never writes.

#### [MODIFY] `.bkit/core/engine/checks/after/index.ts`

- **Existence Check:** exists (539 lines; detector calls listed).
- `runPostInstallCheck` pushes both detectors' findings into `phase3`.

### Docs, rules and prompts

#### [MODIFY] `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`

- **Existence Check:** both exist; rules lines 93-112 read.
- § Pushes, § Destructive git, § Other parallel agents, § Pre-push, § Force push, § Production merge describe the tiers; no sentence tells an agent to expect an ask outside production. Synced into prompt copies by `pnpm instructions:sync`, which also refreshes the `## Hook Text` and `## Permissions` copies of the changed hook and permission files.

#### [MODIFY] `.bkit/core/engine/tools/instructions-sources.ts`

- **Existence Check:** exists (`HOOK_SOURCES` at line 309 read).
- `HOOK_SOURCES` gains `.bkit/core/hooks/guardrails-context.js` and `.bkit/core/hooks/guardrails-retry.js`, so `## Hook Text` copies their messages.

#### [MODIFY] `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/cli.md`, `.claude/agents/utility-new-release.md` (+ `.opencode/agents/utility-new-release.md`, `.codex/agents/utility-new-release.toml`), `docs/security.md`, `docs/data-schema.md`, `docs/observability.md`, `docs/migrations.md`

- **Existence Check:** all exist (listed this session).
- Rows per `Documentation Updates`.

### Tests and fixtures

#### [new] `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`, `.bkit/core/engine/commands/workflow/guard.integration.test.ts`, `.bkit/core/engine/install/local-asks.test.ts`, `.bkit/core/engine/checks/after/host-permissions.test.ts`

- **Reuse Check:** each tests a `NEW` module or a part with no unit suite today; existing suites (`guardrails-parity.integration.test.ts`, `gateguard-parity.integration.test.ts`, `shell-permissions.test.ts`, `journal.test.ts`, `settings.test.ts`, `write.test.ts`, `opencode.integration.test.ts`, `upgrade.integration.test.ts`, `checks/after/index.test.ts`) are extended, not copied.

#### [new] `tests/fixtures/guard-tiers/`, `tests/fixtures/local-asks-6.2.0/`

- **Reuse Check:** `Reuse Inventory` rows "Tier matrix fixtures" and "Old local-ask shape fixture", reason (a).

### Deletions

#### [DELETE] `ocPendingHolds`, `OC_HOLD_MAX`, `OC_RETRY_SUFFIX`, `holdOnceKey` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`

- A second, in-memory hold-once copy; replaced by `adviseOnceDelivery` (Task 3).

#### [DELETE] `SHELL_ASK_TABLE`, `gitAskRule`, `shellAskRule`, `askRule` in `.bkit/core/hooks/guardrails-tiers.js`

- Replaced by `SHELL_TIER_TABLE` and the tier classifier (Tasks 2 and 3).

#### [DELETE] the Codex-only `tests jump` branch and the Codex / OpenCode-only key-read branch in `classifyShell` (`.bkit/core/hooks/guardrails-tiers.js`)

- Folded into tier rows that apply on all five hosts (Tasks 3 and 4).

#### [DELETE] `leaseFlag` in the `force-push` row (`.bkit/core/hooks/guardrails-deny.js`)

- `--force-with-lease` is a hard deny (Task 2).

#### [DELETE] `appendOpencodeAskEntries`, `claudePatternsForAskRule` and the lease ask overrides in `.bkit/core/engine/install/shell-permissions.ts`

- No ask rows are generated (Task 10).

#### [DELETE] `permissions.ask` in `.bkit/shared/.claude/settings.json`; `*.env`, `webfetch`, `curl *` and `wget *` asks in `.bkit/shared/.opencode/opencode.json`

- No shipped ask rule (success criterion 1); pruned from existing installs through the retired-entry tables (Task 10).

### Cron Jobs & Scheduled Tasks

None — the roll-up runs inside `bkit guard retries` and, once #1073 lands, inside `manage close` / `end`; nothing is scheduled.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `ocPendingHolds`, `OC_HOLD_MAX`, `OC_RETRY_SUFFIX`, `holdOnceKey` in `.bkit/core/.opencode/plugin/bkit-guardrails.js` | `adviseOnceDelivery` / `AG_RETRY_SUFFIX` in `.bkit/core/hooks/antigravity-hook.js` | DELETE | A second hold-once implementation; success criterion 4 requires the Codex code reused, not copied. Removed in Task 3. |
| `SHELL_ASK_TABLE`, `gitAskRule`, `shellAskRule`, `askRule` in `.bkit/core/hooks/guardrails-tiers.js` | `SHELL_TIER_TABLE` and the tier classifier in the same file | DELETE | One implied ask tier replaced by explicit tiers; no caller outside the hooks and `shell-permissions.ts`, both updated (Tasks 2, 3, 10). |
| The Codex-only `tests jump` deny and Codex / OpenCode-only key-read deny branches in `classifyShell` | the tier rows (`tests jump` refuse-once on every host; key-content reads hard on every host) | DELETE | Host-specific branches become one rule for all five hosts (Task 3, Task 4). |
| `leaseFlag` exemption in `force-push` (`.bkit/core/hooks/guardrails-deny.js`) and the lease ask overrides in `appendOpencodeDenyEntries` (`shell-permissions.ts:379-380`) | the hard `force-push` row | DELETE | `--force-with-lease` is a hard deny (owner decision). Tasks 2 and 10. |
| `appendOpencodeAskEntries` and `claudePatternsForAskRule` in `.bkit/core/engine/install/shell-permissions.ts` | none — no ask rows are generated | DELETE | Success criterion 1: no ask rule in the shipped files. Task 10. |
| `permissions.ask` in `.bkit/shared/.claude/settings.json`; `*.env` asks, `webfetch` ask and `curl *` / `wget *` asks in `.bkit/shared/.opencode/opencode.json` | hook tiers (refuse-once) | DELETE | Same criterion; existing installs are pruned through the retired-entry tables (Task 10). |
| Ask rules in repo-local host files of existing consumers | `package.json` `bkit.guard.production` or nothing | DELETE (migrated) | Task 13's migration, recorded in `docs/migrations.md`. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/knowledge.jsonl` | None planned; the build appends a row only for a gotcha it discovers. |
| `docs/decisions.jsonl` | Nine plan decision rows already appended (`**Ledger rows:**`). |
| `docs/architecture.md` | None — every new file kind is already placed. |
| `docs/technology.md` | None — no new library. |
| `docs/data-schema.md` | § Private outbox records: rows for `guard/retries.jsonl` and `guard/rollup.json` (Task 12). |
| `docs/design.md` | Not applicable. |
| `docs/testing.md` | None — tiers and file placement unchanged. |
| `docs/observability.md` | § Signals: a `Guard retries` row (Task 12). |
| `docs/security.md` | § Trust boundaries, CLI and project hooks row: the tier model and the owner-only retry log (Task 17). |
| `docs/migrations.md` | § Migrations: a row for the retired v6.2.0 shipped asks (Task 10) and one for the local-ask migration (Task 13). |
| `.bkit/core/.agents/rules.md`, `.bkit/instructions.md` | § Git, CI & Merges bullets rewritten for the tiers, then synced into prompts (Task 16). |
| `.bkit/core/.bkit/providers.md` | § Codex CLI — three deviations, § Guardrails, § Hooks part table, § Permissions / auto-approve, `bkit.guard` config, and the live-check results (Tasks 17, 18). |
| `.bkit/core/.bkit/prompts.md` | The Guardrails row (line 450) (Task 17). |
| `.bkit/core/.bkit/cli.md` | The `bkit guard retries` verb (Task 12). |
| `.claude/agents/utility-new-release.md` and its `.opencode` / `.codex` copies | It runs from a direct chat on a prompting host; the merge and tag push hit the owner's ask (Task 17). |
| Cron / scheduled-jobs doc | Not applicable — no scheduled task. |

## Rollback Strategy

Code-only — `git revert` sufficient.

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None — no database. | The private outbox files (`guard/retries.jsonl`, `guard/rollup.json`) are ignored by the reverted code and can be deleted by hand. |
| **Code** | `git revert {COMMIT}` of the build's commits, then `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` to re-render hooks and permission files. | A consumer who already upgraded keeps the migrated `bkit.guard.production` entries and loses the local ask rows; the upgrade summary listed each one, so they can be restored by hand. The retired shipped asks come back only if the revert restores the template rows. |
| **Risk window** | Between a consumer's `bkit upgrade` and a fix release. | The hard-deny backstop rows stay in the permission files throughout, so a reverted or broken hook never leaves force push or root deletes unguarded. |

## Agent Execution Runbook

Build order: shared hook parts and drivers (Groups 1-2), then install, engine and CLI (Group 3), then the matrix, wording, docs, live checks and the rebuild (Group 4). Every probe command a test runs is read from a file under `tests/fixtures/guard-tiers/`; no task puts a guarded command on a Bash command line, and live-check prompts (Task 18) are passed to the host CLI from a file. One PR for all tasks is fine.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Hold-once retries, hard denies and the tier table on all five hosts

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Make the hold-once store report a retry, and log each retry privately
  - **UPDATE:** `adviseOnceDelivery` in `.bkit/core/hooks/antigravity-hook.js`: return `{ decision, delivered, retried }`; `retried` is true only on the pending-digest branch, false on every store-error branch
  - **CREATE:** `.bkit/core/hooks/guardrails-retry.js`: `redactCommand` and `logRetry` (`Reuse Inventory` reason (a))
  - **CREATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: in-process Unit suite that loads the hook parts the way `loadHookRuntime` does
  - **CREATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`: Integration suite with a real temp git repo, one linked worktree and an isolated `TMPDIR`
  - **CREATE:** `tests/fixtures/guard-tiers/refuse-once.json`: the probe commands this task's tests run
  - **READ:** `hookContext` in `.bkit/core/hooks/guardrails-cmd.js`: the `cwd` / `root` input the retry line records
  - **READ:** `outboxRoot` in `.bkit/core/engine/commands/lib.ts`: the `<git-common>/bkit-outbox` path the hook must match
  - **READ:** `loadHookRuntime` in `.bkit/core/engine/install/shell-permissions.ts`: how the parts are loaded outside a host
  - **READ:** `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md`: the `active` marker path and the `inbox.jsonl` `{at, worker, fid, line}` shape
  - **READ:** `docs/data-schema.md`: § Private outbox records
  - **READ:** `docs/security.md`: § Secrets
  - **READ:** `docs/architecture.md`: § File placement
  - **READ:** `docs/testing.md`: § Where tests live, § Which tier does a behaviour need?
  - **DEPENDS ON:** none
  - **DONE WHEN:** `adviseOnceDelivery` returns the three fields; `guardrails-retry.js` exists with both functions; the six tests below pass; the existing `antigravity deny-once delivery — retry folder` tests in `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` still pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hold-once › an identical retry in the same session is allowed and marked retried` fails on the result carrying no `retried` flag
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hold-once › a different command or another session is refused again` fails on a second session's first call being allowed
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `redactCommand › replaces tokens, KEY=value values and URL credentials` fails on a secret surviving where "[redacted]" is expected, a URL password holding `/` included
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › a retry from a linked worktree appends one 0600 line under the git common dir` fails on no `retries.jsonl` existing under the common dir
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › an active manage run gets the line in its inbox.jsonl` fails on the inbox file staying empty
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › a failed write leaves the retry running` fails on the retry being refused when the outbox folder is read-only

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Move the always-refused commands into the hard-deny tier
  - **UPDATE:** `SHELL_DENY_TABLE` in `.bkit/core/hooks/guardrails-deny.js`: `force-push` drops `leaseFlag`; new rows `no-verify`, `privileged`, `package-publish`, `gh-repo-delete`, `text-ceiling-raise`, `manage-end`, each with an `id`
  - **UPDATE:** `SHELL_ASK_TABLE` in `.bkit/core/hooks/guardrails-tiers.js`: the rows that moved to the deny table are removed
  - **UPDATE:** `composeAdvice` in `.bkit/core/hooks/guardrails-advice.js`: the hard-deny text names the rule id and says no retry runs it
  - **UPDATE:** `appendOpencodeDenyEntries` in `.bkit/core/engine/install/shell-permissions.ts`: the two `--force-with-lease` ask overrides are deleted
  - **UPDATE:** `CANONICAL_REPRESENTATIVES` in `.bkit/core/engine/install/shell-permissions.ts`: lease, publish, `sudo` and `--no-verify` representatives expect `deny`
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: `package publish with leading pnpm, npm, or bun directory or filter flags returns ask across all five hosts` now expects a deny
  - **CREATE:** `tests/fixtures/guard-tiers/hard.json`: the hard-tier probe commands
  - **READ:** `docs/security.md`: § Trust boundaries
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the five tests below pass; `.bkit/core/engine/install/shell-permissions.test.ts` passes with the generated deny rows now covering the moved commands.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › a --force-with-lease push is refused on every call` fails on the lease push getting an ask instead of "hard"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused` fails on any of the four getting an ask
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › sudo and doas are refused` fails on `sudo` getting an ask
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › publish, gh repo delete, text ceiling raise and manage end are refused` fails on `bkit manage end` being allowed
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › root deletes and root chmod are refused` fails on the verdict carrying no rule `id` for the retry log and friction key

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Replace the ask table with the tier table and refuse once on all five hosts
  - **UPDATE:** `SHELL_ASK_TABLE` in `.bkit/core/hooks/guardrails-tiers.js`: renamed `SHELL_TIER_TABLE`; each row gains `id` and `tier`; `git stash list` / `show` rows are `allow`; lost-work rows (`reset --hard`, `checkout -- .`, `restore .`, forced `clean`, `worktree remove --force`, `branch -D`, `stash drop` / `clear`) are `hard` until Task 5 adds the `git status` check
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: takes `ctx`, returns `hard` / `refuse-once` verdicts; the analysis-limit branch returns `hard` with split advice; the Codex-only `tests jump` branch is deleted
  - **DELETE:** `gitAskRule` in `.bkit/core/hooks/guardrails-tiers.js`: replaced by the tier lookup
  - **DELETE:** `shellAskRule` in `.bkit/core/hooks/guardrails-tiers.js`: replaced by the tier lookup
  - **DELETE:** `askRule` in `.bkit/core/hooks/guardrails-tiers.js`: replaced by the tier lookup
  - **UPDATE:** `composeAdvice` in `.bkit/core/hooks/guardrails-advice.js`: the refuse-once text says an identical retry in this session runs and is logged for review
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.claude/hooks/bkit-guardrails.cjs`: splices `antigravity-hook.js` and `guardrails-retry.js`; `refuse-once` → `adviseOnceDelivery`, `retried` → `logRetry` and allow
  - **UPDATE:** `decideShell` in `.bkit/core/.codex/hooks/bkit-guardrails.cjs`: the hold path uses the `refuse-once` verdict, logs a retry, and resolves `cwd` with `path.resolve` in the signature
  - **UPDATE:** `decideShell` in `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: splices the two parts; `refuse-once` → hold-once deny
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: the ask tier becomes hold-once with the retry log
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-guardrails.js`: splices `antigravity-hook.js` and `guardrails-retry.js`; `refuse-once` → `adviseOnceDelivery`
  - **DELETE:** `ocPendingHolds` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: the in-memory copy of the hold-once store
  - **DELETE:** `OC_HOLD_MAX` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: its size cap
  - **DELETE:** `OC_RETRY_SUFFIX` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: its retry line, replaced by `AG_RETRY_SUFFIX`
  - **DELETE:** `holdOnceKey` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: its key builder
  - **UPDATE:** `loadHookRuntime` in `.bkit/core/engine/install/shell-permissions.ts`: reads `SHELL_TIER_TABLE`; the generated rows are unchanged until Task 10
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: the existing ask-tier tests (`the installed Claude hook returns ask permissionDecision for env-wrapped git reset --hard and cat .env`, `the installed OpenCode plugin holds env-wrapped git reset --hard and cat .env once and allows the identical retry`, the `guardrails ask tier on Codex — held once, then the identical retry passes` block, `` `bkit tests jump` is deny for codex and ask elsewhere ``, `a command the lexer cannot fully analyse returns ask on every host instead of passing`, and the wrapper tables that expect `ask`) move to the tier verdicts
  - **UPDATE:** `tests/fixtures/guard-tiers/refuse-once.json`: the recoverable git and shell commands
  - **READ:** `.bkit/core/.bkit/providers.md`: § Hooks, § Codex CLI — three deviations
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `SHELL_ASK_TABLE`, `askRule`, `gitAskRule`, `shellAskRule` and `ocPendingHolds` no longer appear under `.bkit/core/` (`git grep` finds none); the ten tests below pass; `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` and `.bkit/core/engine/install/shell-permissions.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `refuse-once tier › recoverable git commands are refused once` fails on `git reset HEAD~1` getting an ask instead of "refuse-once"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `refuse-once tier › global installs, global git config, shared-stack commands and broad kills are refused once` fails on `git config --global` being allowed
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `allow tier › git stash list and show are allowed anywhere` fails on `git stash list` getting an ask
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `chained and wrapped forms keep their tier` fails on `git stash list; git stash drop` taking the first command's tier
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a command past the analysis limit is a hard deny with split advice` fails on the verdict being an ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — Claude Code refuses, then runs the identical retry` fails on the first call returning `permissionDecision` ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — Codex refuses through adviseOnceDelivery, then runs the identical retry` fails on the retry writing no retry-log line
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — Cursor refuses, then runs the identical retry` fails on the first call returning ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — Antigravity refuses, then runs the identical retry` fails on the first call returning ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — OpenCode refuses through the shared store, then runs the identical retry` fails on the hold living in process memory, so a reloaded plugin refuses the retry

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Put secret reads and off-allowlist fetches into the tiers
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: unlisted `curl` / `wget` → `refuse-once`; a shell read of a `.env` file → `refuse-once`; a command that sends a `.env` file or its values off the machine → `hard`; a private-key content read → `hard` on every host (the Codex / OpenCode-only branch is deleted)
  - **UPDATE:** `secretFileKind` in `.bkit/core/hooks/guardrails-tiers.js`: env versus key file, for the tier choice
  - **UPDATE:** `shellSecretRead` in `.bkit/core/hooks/guardrails-tiers.js`: returns the tier the verdict uses
  - **UPDATE:** `privateKeyContentRead` in `.bkit/core/hooks/guardrails-tiers.js`: applies on every host
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: the `private-key shell reads — Codex and OpenCode deny a content read, other hosts ask` block and `the Codex hook keeps an .env read advisory` move to the tier verdicts
  - **CREATE:** `tests/fixtures/guard-tiers/secret.json`: the secret and fetch probe commands
  - **READ:** `docs/security.md`: § Secrets, § Untrusted Content & Prompt Injection
  - **DEPENDS ON:** 3
  - **DONE WHEN:** the four tests below pass and `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `fetch tier › curl to an off-allowlist host is refused once` fails on the verdict being an advisory instead of "refuse-once"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secret tier › sending a .env file off the machine is a hard deny` fails on the upload being allowed
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secret tier › a shell read of a .env file is refused once` fails on the read getting an ask
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secret tier › a private-key content read is a hard deny on every host` fails on the Claude host getting an ask

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Context, lost work, production, consumer rules, reads and edits

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Tell a chat from a workflow or managed run, and check for lost work
  - **CREATE:** `.bkit/core/hooks/guardrails-context.js`: `guardContext`, `workAtRisk` (`Reuse Inventory` reason (a))
  - **UPDATE:** `.bkit/core/hooks/guardrails-tiers.js`: the `SHELL_TIER_TABLE` lost-work rows call `workAtRisk` (at risk or unknown → `hard`; clean → `refuse-once` in the main checkout, `allow` in a feature worktree); `branch -D` checks merged or pushed; single-file `restore` / `checkout --` of a modified path is `hard`; `bkit decisions apply --by=owner` is `hard` only when `ctx.mode` is `managed`
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.claude/hooks/bkit-guardrails.cjs`: splices `guardrails-context.js` and passes its context to `classifyShell`
  - **UPDATE:** `decideShell` in `.bkit/core/.codex/hooks/bkit-guardrails.cjs`: the same
  - **UPDATE:** `decideShell` in `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: the same
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: the same
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-guardrails.js`: the same
  - **CREATE:** `tests/fixtures/guard-tiers/lost-work.json`: the lost-work probe commands
  - **READ:** `workflowLockLive` in `.bkit/core/engine/commands/workflow/locks.ts`: the `docs/plans/{month}/logs/{fid}/.lock` shape
  - **READ:** `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md`: the `manage/{PARENT_FID}/active` marker
  - **READ:** `docs/architecture.md`: § File placement
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `guardrails-context.js` exists and every driver splices it; Task 3's lost-work cases in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` pass a context with `workAtRisk` stubbed to unknown; the nine tests below pass; `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` and `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › reset --hard over uncommitted work is a hard deny` fails on a reset over a modified file not being "hard"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › reset --hard on a clean feature worktree is allowed` fails on the clean worktree reset being refused
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › reset --hard on a clean main checkout is refused once` fails on the clean main-checkout reset not being "refuse-once"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › a failed or timed-out git status check counts as at risk` fails on a broken `git` on `PATH` letting the reset through
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › branch -D is hard unless merged or pushed, then refused once` fails on an unmerged branch delete not being "hard"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › single-file restore of a modified path is a hard deny` fails on the restore being refused once
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › a linked worktree whose FID holds a workflow lock is workflow context` fails on the mode being "chat" instead of "workflow"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › any manage active marker makes every checkout a managed run` fails on the main checkout reporting "chat" instead of "managed"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › decisions apply --by=owner is a hard deny in a managed run only` fails on the command running while a manage `active` marker exists

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Keep the one ask for production, and only in a chat on a prompting host
  - **UPDATE:** `.bkit/core/hooks/guardrails-tiers.js`: `SHELL_TIER_TABLE` `production` rows for pushes to `{{DEFAULT_BRANCH}}` (refspec target, not upstream), `v*` tags, `--all` / `--mirror` / `--tags`, a bare push with an unresolved branch, `gh pr merge`, `gh release delete`; an unrendered token reads as `main`
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: `PROMPTING_HOSTS` (`claude`, `cursor`); production → `ask` only when `ctx.mode` is `chat` and the host prompts, else `hard`
  - **UPDATE:** `composeAdvice` in `.bkit/core/hooks/guardrails-advice.js`: the production refusal says to run it from a direct Claude Code or Cursor chat; the ask text drops the exact-command sentence
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.claude/hooks/bkit-guardrails.cjs`: emits `ask` only for the production verdict
  - **UPDATE:** `decideShell` in `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: emits `ask` only for the production verdict
  - **CREATE:** `tests/fixtures/guard-tiers/production.json`: the production probe commands
  - **READ:** `resolveDefaultBranch` in `.bkit/core/engine/install/placeholders.ts`: where the default branch comes from
  - **READ:** `applyTokens` in `.bkit/core/engine/install/placeholders.ts`: how the token reaches a rendered hook
  - **READ:** `.bkit/core/.bkit/providers.md`: § Permissions / auto-approve
  - **DEPENDS ON:** 5
  - **DONE WHEN:** no `classifyShell` path returns `ask` except the production-in-chat branch, which the second test below proves over every fixture command; the five tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › default-branch pushes, v* tags, gh pr merge and gh release delete are production` fails on `git push origin HEAD:main` being refused once instead of "production"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › no verdict is ask unless production, chat and a prompting host` fails on a workflow-context production command getting an ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `production — Claude Code asks only in a direct chat` fails on the workflow-context call returning ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `production — Cursor asks only in a direct chat` fails on the managed-run call returning ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `production — Codex, OpenCode and Antigravity deny with the advice to use a host that can prompt` fails on the refusal text lacking "direct Claude Code or Cursor chat"

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Read the consumer's own production and refused-once lists
  - **UPDATE:** `.bkit/core/hooks/guardrails-context.js`: `consumerGuardRules(root)` reads `package.json` `bkit.guard`; malformed → empty lists
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: consumer prefixes join the `production` and `refuse-once` tiers; when a shipped and a consumer rule both match, the stricter tier wins
  - **UPDATE:** `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`: `guard: { production, refuseOnce }`, defaults empty; new `invalidGuardConfig`
  - **UPDATE:** `.bkit/core/engine/checks/before/repo.ts`: `detectInvalidGuardConfig` advisory `bkit-guard-invalid`, modelled on `detectInvalidTaskCaps`, with the fix inline
  - **READ:** `invalidTaskCaps` in `.bkit/core/engine/shared/settings.ts`: the validator shape
  - **READ:** `docs/data-schema.md`: § Checkout records
  - **DEPENDS ON:** 5, 6
  - **DONE WHEN:** the three tests below pass; `bkit check` on a scratch repo with `"bkit": { "guard": { "production": 3 } }` prints `bkit-guard-invalid`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `consumer rules › bkit.guard production and refuseOnce join their tiers and the stricter tier wins` fails on a consumer `refuseOnce` entry weakening a shipped hard rule
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `consumer rules › a malformed bkit.guard falls back to the shipped tiers` fails on a non-array `production` throwing instead of being ignored
    - `.bkit/core/engine/shared/settings.test.ts` `readBkitConfig › reads bkit.guard and reports a malformed value` fails on `guard` missing from the config

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Refuse `.env` reads and off-allowlist fetches once in every host's read and fetch tools
  - **UPDATE:** `classifyRead` in `.bkit/core/hooks/guardrails-read.js`: `{ tier: "hard" }` for a key file, `{ tier: "refuse-once" }` for an env file
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.claude/hooks/bkit-guardrails.cjs`: splices `guardrails-read.js` and handles `Read` (`file_path`)
  - **UPDATE:** `.bkit/shared/.claude/settings.json`: the guardrails `PreToolUse` matcher becomes `Bash|Read`
  - **UPDATE:** `decideRead` in `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: uses the new read tiers
  - **UPDATE:** `decideRead` in `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: uses the new read tiers
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-guardrails.js`: handles the `read` tool through `classifyRead` and the `webfetch` tool through the curl / wget allowlist check
  - **READ:** `.bkit/core/.bkit/providers.md`: § Guardrails
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** the three tests below pass; `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `read tier — Claude Code refuses a .env Read once, then allows the retry` fails on the Claude hook ignoring the `Read` tool
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `read tier — Cursor and Antigravity refuse a .env read once` fails on the read returning ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `read tier — OpenCode refuses a .env read and an off-allowlist webfetch once` fails on the `webfetch` call passing

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Guard edits to live hook and permission files, ledgers and workflows
  - **UPDATE:** `.bkit/core/hooks/gateguard-engine.js`: new `editTier(filePath, ctx)` — `hard` for live hook and permission files and ledgers, `refuse-once` for `.github/workflows/*` and paths outside the repo
  - **UPDATE:** `.bkit/core/.claude/hooks/bkit-gateguard.cjs`: calls `editTier` first in the `bkit:start` block; `refuse-once` goes through `adviseOnceDelivery` and `logRetry`
  - **UPDATE:** `.bkit/core/.cursor/hooks/bkit-gateguard.cjs`: the same
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-gateguard.cjs`: the same
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs`: the same
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-gateguard.js`: the same
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: a redirect target from `shellEditTargets` that names a ledger is `hard`
  - **READ:** `shellEditTargets` in `.bkit/core/hooks/guardrails-shell.js`: the redirect targets
  - **READ:** `docs/security.md`: § Trust boundaries
  - **DEPENDS ON:** 1, 3, 5
  - **DONE WHEN:** the five tests below pass; `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a live hook or permission file edit is a hard deny on all five hosts` fails on the `.claude/settings.json` edit getting only the checklist
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a ledger hand edit is a hard deny` fails on the `docs/decisions.jsonl` edit being allowed
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a .github/workflows edit is refused once, then runs` fails on the first edit being allowed
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a write outside the repo is refused once` fails on the outside write being allowed
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `edit tiers › a shell redirect into a ledger file is a hard deny` fails on the redirect getting only the edit advisory

<!-- bkit:task 9 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Permission files, friction roll-up, the guard command and the migration

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Ship permission files with no ask rule, and prune the old asks from existing installs
  - **UPDATE:** `.bkit/shared/.claude/settings.json`: `permissions.ask` removed, the five `Read(./.env…)` rows included
  - **UPDATE:** `.bkit/shared/.opencode/opencode.json`: `permission.read` loses the `*.env` / `*.env.*` asks; `permission.webfetch` becomes `"allow"`; `permission.bash` loses the `curl *` / `wget *` asks
  - **UPDATE:** `buildClaudeShellPermissions` in `.bkit/core/engine/install/shell-permissions.ts`: deny rows from the hard tier only, plus the permission-mode tool deny; no ask rows
  - **UPDATE:** `renderClaudeSettingsJson` in `.bkit/core/engine/install/shell-permissions.ts`: writes no `permissions.ask`
  - **UPDATE:** `buildOpencodeShellPermissions` in `.bkit/core/engine/install/shell-permissions.ts`: deny globs only
  - **UPDATE:** `loadHookRuntime` in `.bkit/core/engine/install/shell-permissions.ts`: exposes no ask table
  - **DELETE:** `appendOpencodeAskEntries` in `.bkit/core/engine/install/shell-permissions.ts`: no ask rows are generated
  - **DELETE:** `claudePatternsForAskRule` in `.bkit/core/engine/install/shell-permissions.ts`: no ask rows are generated
  - **UPDATE:** `RETIRED_SETTINGS_ENTRIES` in `.bkit/core/engine/install/write.ts`: every v6.2.0 shipped Claude ask value
  - **UPDATE:** `RETIRED_OPENCODE_BASH_ENTRIES` in `.bkit/core/engine/install/write.ts`: widens to `"deny" | "ask"` and gains the v6.2.0 ask keys; a new sibling `RETIRED_OPENCODE_PERMISSION_ENTRIES` covers `read` and `webfetch`
  - **UPDATE:** `reconcileOpencodeJson` in `.bkit/core/engine/install/modules/opencode.ts`: prunes retired `ask` entries from `bash`, `read` and `webfetch` unless the template still ships the key
  - **UPDATE:** `docs/migrations.md`: § Migrations gains a row for the retired v6.2.0 shipped asks
  - **READ:** `assertRetirableEntry` in `.bkit/core/engine/install/write.ts`: the retirement contract
  - **READ:** `.bkit/core/.bkit/providers.md`: § Permissions / auto-approve
  - **DEPENDS ON:** 2, 3, 4, 8
  - **DONE WHEN:** the five tests below pass; the permission-mode deny row names the tool the installed `claude` 2.1.317 exposes, checked against its documented tool list, or the row is left out and the build surfaces that to the owner; `.bkit/core/engine/install/write.test.ts` `retired settings list — docs/migrations.md` passes with the new row.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the shipped Claude settings carry no ask rule` fails on the five `Read(./.env…)` asks still being present
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the shipped OpenCode config carries no ask entry` fails on `webfetch` still being "ask"
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool` fails on refused-once commands appearing as deny or ask rows
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune › upgrade prunes the v6.2.0 Claude ask entries` fails on a v6.2.0 ask row surviving the prune
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired permission.bash keys › prunes the retired OpenCode ask entries` fails on the `curl *` ask surviving reconcile

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Let one friction row count several recurrences
  - **UPDATE:** `appendFrictionRow` in `.bkit/core/engine/ledgers/journal.ts`: `options.amount` (integer >= 1, default 1) sets the first row's `recurrenceCount` and the raise in `recurrence`
  - **READ:** `recurrence` in `.bkit/core/engine/ledgers/journal.ts`: how a recurrence raises the count
  - **READ:** `.bkit/core/.bkit/jsonl.md`: § Per-Kind Fields
  - **DEPENDS ON:** none
  - **DONE WHEN:** the three tests below pass and the rest of `.bkit/core/engine/ledgers/journal.test.ts` still passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/journal.test.ts` `appendFrictionRow › raises recurrenceCount by amount` fails on an `amount` of 3 raising the count by 1
    - `.bkit/core/engine/ledgers/journal.test.ts` `appendFrictionRow › amount defaults to 1` fails on a missing `amount` leaving the count unchanged
    - `.bkit/core/engine/ledgers/journal.test.ts` `appendFrictionRow › amount reopens a CLOSED row` fails on the row staying `CLOSED`

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** Add `bkit guard retries` and the friction roll-up
  - **CREATE:** `.bkit/core/engine/commands/workflow/guard.ts`: `guardCommand` with verb `retries`, and the exported `rollupGuardRetries` (`Reuse Inventory` reason (a))
  - **CREATE:** `.bkit/core/engine/commands/workflow/guard.integration.test.ts`: real temp git repo with a linked worktree; no ledger or filesystem mocks
  - **UPDATE:** `.bkit/core/engine/commands/registry.ts`: registers `guardCommand`
  - **UPDATE:** `docs/data-schema.md`: § Private outbox records gains rows for `guard/retries.jsonl` and `guard/rollup.json`
  - **UPDATE:** `docs/observability.md`: § Signals gains a `Guard retries` row
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: a `### guard` section with the `retries` verb and its flags
  - **READ:** `outboxRoot` in `.bkit/core/engine/commands/lib.ts`: the outbox folder
  - **READ:** `sessionCheckout` in `.bkit/core/engine/commands/lib.ts`: the main checkout the friction row goes to
  - **READ:** `appendFrictionRow` in `.bkit/core/engine/ledgers/journal.ts`: the `amount` option from Task 11
  - **DEPENDS ON:** 1, 11
  - **DONE WHEN:** `pnpm tsx .bkit/core/engine/cli.ts guard retries --since=<ISO time>` runs; a bad `--since` exits 2; the roll-up holds `rollup.lock` while it counts; the four tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › lists the retry lines since the given time` fails on the command being unknown to the registry
    - `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › appends one friction row per rule with the count of new retries` fails on two retries of one rule writing two rows instead of one with `recurrenceCount` 2
    - `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › a second roll-up over the same retries raises no count` fails on the second run raising the count
    - `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › never writes command text into .bkit/friction.jsonl` fails on the friction row carrying the command

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** Migrate ask rules out of repo-local host files on `bkit upgrade`
  - **CREATE:** `.bkit/core/engine/install/local-asks.ts`: `findLocalAsks`, `migrateLocalAsks` (`Reuse Inventory` reason (b))
  - **CREATE:** `.bkit/core/engine/install/local-asks.test.ts`: Unit suite over temp folders
  - **CREATE:** `tests/fixtures/local-asks-6.2.0/`: a 6.2.0 consumer shape with local Claude, Codex and OpenCode asks; it names no consumer
  - **UPDATE:** `runUpgradeCommand` in `.bkit/core/engine/commands/install/upgrade.ts`: calls `migrateLocalAsks` after the payload walk and prints its summary; `--dry-run` writes nothing
  - **UPDATE:** `docs/migrations.md`: § Migrations gains the local-ask migration row
  - **READ:** `readJsonFile` in `.bkit/core/engine/shared/json.ts`: JSON host files
  - **READ:** `readTextFile` in `.bkit/core/engine/shared/json.ts`: Codex `.rules` files
  - **READ:** `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`: the `bkit.guard` shape Task 7 added
  - **DEPENDS ON:** 7, 10
  - **DONE WHEN:** the five tests below pass; the migration is idempotent and listed in `docs/migrations.md`.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › drops git asks the tiers cover from .claude/settings.local.json` fails on a `Bash(git reset:*)` ask staying in the file
    - `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › moves stack-specific shell asks to bkit.guard.production` fails on `package.json` gaining no `bkit.guard.production` entry
    - `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › rewrites Codex prompt rules and OpenCode local asks` fails on a `prefix_rule(decision="prompt")` line surviving
    - `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › a second run changes nothing` fails on the second run rewriting a file
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#1143 — upgrade migrates a 6.2.0 local-ask shape` fails on `.claude/settings.local.json` still holding asks after upgrade

<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** Report local and user-level asks and alignment-breaking user settings in `bkit check`
  - **CREATE:** `.bkit/core/engine/checks/after/host-permissions.ts`: `detectHostPermissionAsks`, `detectUserHostSettings` (`Reuse Inventory` reason (a))
  - **CREATE:** `.bkit/core/engine/checks/after/host-permissions.test.ts`: Unit suite with `BKIT_*_USER_CONFIG` overrides pointing at temp files
  - **UPDATE:** `runPostInstallCheck` in `.bkit/core/engine/checks/after/index.ts`: pushes both detectors' findings into `phase3`
  - **READ:** `antigravityGlobalMcpPath` in `.bkit/core/engine/checks/tips/detect.ts`: the user-path override pattern
  - **READ:** `codexTopLevelHas` in `.bkit/core/engine/checks/tips/detect.ts`: reading a top-level Codex TOML key
  - **READ:** `findLocalAsks` in `.bkit/core/engine/install/local-asks.ts`: the repo-local findings from Task 13
  - **READ:** `.bkit/core/.bkit/providers.md`: § Permissions / auto-approve
  - **DEPENDS ON:** 13
  - **DONE WHEN:** the five tests below pass; `bkit check` prints each finding with the exact fix; no user-level file changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectHostPermissionAsks › reports local ask rules per host` fails on a local Claude ask producing no finding
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › reports user-level ask rules` fails on a user-level OpenCode ask producing no finding
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › reports alignment-breaking user settings with the fix` fails on Codex `approval_policy` producing no finding
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › never writes a user-level file` fails on a user file's modification time changing
    - `.bkit/core/engine/checks/after/index.test.ts` `runPostInstallCheck › runs the host-permission detector` fails on `phase3` holding no host-permission finding

<!-- bkit:task 14 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Tier matrix, rules, docs, live checks and the rebuild

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** Add the cross-host tier matrix
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: a `guardrails tier matrix — all five hosts` block that reads every `tests/fixtures/guard-tiers/*.json` case and runs it per host, per location (feature worktree, main checkout), per state (work would be lost or not) and per context (chat, workflow, managed run)
  - **UPDATE:** `tests/fixtures/guard-tiers/refuse-once.json`: each case gains the expected verdict per location, state and context
  - **UPDATE:** `tests/fixtures/guard-tiers/hard.json`: the same
  - **UPDATE:** `tests/fixtures/guard-tiers/secret.json`: the same
  - **UPDATE:** `tests/fixtures/guard-tiers/lost-work.json`: the same
  - **UPDATE:** `tests/fixtures/guard-tiers/production.json`: the same
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7, 8, 9
  - **DONE WHEN:** the matrix test passes with one row per fixture command × host × location × state × context, and it fails when any one expected verdict in a fixture is changed.
  - **TEST FIRST:** n/a — test-only task: the matrix re-checks verdicts Tasks 3-9 already landed red-first, so it cannot fail before its own code.

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** Rewrite the git rules for the tiers and sync the shared wording
  - **UPDATE:** `.bkit/core/.agents/rules.md`: § Pushes, § Destructive git, § Other parallel agents, § Pre-push, § Force push and § Production merge describe the tiers; § Force push no longer allows `--force-with-lease`
  - **UPDATE:** `.bkit/instructions.md`: the matching rules entries; the sync refreshes `## Hook Text` and `## Permissions`
  - **UPDATE:** `HOOK_SOURCES` in `.bkit/core/engine/tools/instructions-sources.ts`: adds `.bkit/core/hooks/guardrails-context.js` and `.bkit/core/hooks/guardrails-retry.js`
  - **READ:** `.bkit/instructions.md`
  - **DEPENDS ON:** 15
  - **DONE WHEN:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports only the expected changes, then `pnpm instructions:sync` writes them; `.bkit/core/engine/tools/instructions.test.ts` passes; `pnpm bkit:text:ceiling` passes with prompt words at or under 79598 and workflow words at or under 56692, and `scripts/gate/bkit-text-ceiling.json` is unchanged or lowered; no rule sentence tells an agent to expect an ask outside the production tier.
  - **TEST FIRST:** n/a — rule wording and its synced copies, checked by the static instructions and text-ceiling gates.

<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** Describe the tiers in the host, catalog, security and release docs
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Codex CLI — three deviations, § Guardrails (with `bkit.guard`), § Hooks part table (the two new parts), § Permissions / auto-approve
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the Guardrails row (line 450)
  - **UPDATE:** `docs/security.md`: § Trust boundaries, the CLI and project hooks row names the tiers and the owner-only retry log
  - **UPDATE:** `.claude/agents/utility-new-release.md`: the release runs from a direct chat on Claude Code or Cursor; the `gh pr merge` into `main` and the tag push hit the owner's ask there
  - **UPDATE:** `.opencode/agents/utility-new-release.md`: the same sentence
  - **UPDATE:** `.codex/agents/utility-new-release.toml`: the same sentence
  - **READ:** `docs/security.md`
  - **READ:** `.bkit/core/.bkit/providers.md`
  - **DEPENDS ON:** 12, 15, 16
  - **DONE WHEN:** `grep -n -i "ask tier"` over `.bkit/core/.bkit/providers.md` and `.bkit/core/.bkit/prompts.md` finds no text that expects an ask outside the production tier; the three release-agent copies carry the same sentence.
  - **TEST FIRST:** n/a — documentation only.

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** Run the live host checks and record them
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Guardrails records, per host, the refusal and retry result, the production-ask handling, and the confirmed local and user-level permission locations
  - **READ:** `.bkit/core/.bkit/providers.md`
  - **DEPENDS ON:** 10, 14, 15, 17
  - **DONE WHEN:** on a scratch consumer installed with `pnpm tsx .bkit/core/engine/cli.ts install`, with each probe prompt passed to the host CLI from a file: a Claude subagent reaches the retry with no prompt in `acceptEdits` and in desktop `auto` mode; Antigravity in Turbo mode gets the refusal and runs the retry; each host's production-ask handling is recorded. Antigravity stays out of `PROMPTING_HOSTS`; if Turbo shows the ask, the build surfaces that to the owner instead of changing it. A permission location that differs from Task 14's is fixed in `host-permissions.ts` with its tests before this task is done.
  - **TEST FIRST:** n/a — live host checks run by hand on real hosts.

<!-- bkit:task 18 end -->

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** Rebuild `dist/`, re-render the mirrors and refresh the graph
  - **READ:** `docs/architecture.md`: § File placement
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18
  - **DONE WHEN:** `pnpm build` succeeds; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders `.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `.agents/` and `.bkit/`; `pnpm bkit:graph:refresh` runs after the engine edits are staged; `pnpm bkit:check:dist` passes; `node dist/cli.js upgrade` on a scratch copy of `tests/fixtures/local-asks-6.2.0/` leaves no local ask and `node dist/cli.js check` reports none.
  - **TEST FIRST:** n/a — rebuild and mirror refresh; `scripts/gate/bkit-check-dist.mjs` checks the result.

<!-- bkit:task 19 end -->

<!-- bkit:group 4 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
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
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` (the deepest declared gate) and `bkit check` pass.
- [ ] **Test Synchronization:** the existing ask-tier tests in `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`, the lease representatives in `CANONICAL_REPRESENTATIVES` and the retired-entry suites in `.bkit/core/engine/install/write.test.ts` assert the new tiers (Tasks 2, 3, 4, 10). No E2E suite exists.
- [ ] **Build Configuration:** test files and `tests/fixtures/` stay out of `dist/` and the published tarball; `pnpm bkit:check:dist` passes (Task 19).
- [ ] **Unit (`.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`):** hold-once, redaction, hard, refuse-once, allow, secret, fetch, production, consumer-rule and ledger-redirect rows; probe commands come from `tests/fixtures/guard-tiers/`.
- [ ] **Integration (`.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`):** retry log, inbox copy, lost-work and context checks against a real temp git repo and linked worktree, with an isolated `TMPDIR`; nothing is written outside the temp folder.
- [ ] **Integration (`.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`, `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`):** refuse-once, production, read and edit tiers on all five rendered hooks, and the tier matrix (Task 15).
- [ ] **Integration (`.bkit/core/engine/commands/workflow/guard.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `.bkit/core/engine/install/modules/opencode.integration.test.ts`):** the roll-up, the local-ask migration on the 6.2.0 fixture, and the OpenCode prune, with no ledger or filesystem mocks.
- [ ] **Static:** `pnpm bkit:text:ceiling` (prompt <= 79598, workflow <= 56692) and `.bkit/core/engine/tools/instructions.test.ts` pass (Task 16).
- [ ] **Apply local migrations:** not applicable — no database. The install-side migration runs in `node dist/cli.js upgrade` on a scratch copy of `tests/fixtures/local-asks-6.2.0/` (Task 19).
- [ ] **Run all tests:** `pnpm test:coverage:unit` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch consumer on Claude Code in `acceptEdits`, start a `/bkit-build` and let its subagent hit a refused-once command; confirm no prompt appears and the retry runs.
- [ ] **Step 2:** Run `bkit guard retries --since=<start of the session>`; confirm the retry line shows with its secrets redacted, and `.bkit/friction.jsonl` gains one `guard-retry/{rule id}` row; run it again and confirm no count rises.
- [ ] **Step 3:** In a direct Claude Code chat in the main checkout, let `@utility-new-release` reach its `gh pr merge` step on a test repo; confirm the host shows the ask.
- [ ] **Step 4:** Run `bkit check` on the owner's machine; confirm it lists any remaining user-level asks and alignment-breaking user settings with the fix, and changes no user-level file.
