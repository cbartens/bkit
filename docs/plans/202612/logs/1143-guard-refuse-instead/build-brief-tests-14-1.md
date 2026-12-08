# Brief: group 14 — Challenge round 1 findings (tests)

Plan: Guard refuses once instead of asking Implementation Plan

## Why and what

### Context & Goals

**Workstreams:** None. This plan covers the whole of #1143; no parent design exists.

**Problem.** The shell guard (`classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`, spliced into all five hosts' guardrails hooks) and the shipped host permission files ask the owner before many commands. In Claude Code an ask rule beats auto mode and every allow rule, so a run halts until a person answers, even inside a subagent. On 2026-12-03 a `/bkit-build` subagent sat on an ask for `git stash list` for about 2h50m. Most asks guard nothing a person needs to see: workflows run in their own `.worktrees/{FID}` worktree, `git stash list` / `show` only read, and Codex already refuses an ask-tier command once and lets the identical retry run.

**Goal.** One cost-based tier model, the same on Claude, Codex, Cursor, OpenCode and Antigravity, set by owner decision `1143-guard-denies-once-instead-of-asking-manager-reviews` (`docs/decisions.jsonl`):

- **Hard deny** — skipping git hooks, any force push, privilege escalation, secrets off the machine, weakening the guard or the manager, and work that would be lost for good (decided by a `git status` check; unknown counts as at risk).
- **Production** — `main`, release tags, `gh release delete`, consumer-listed deploys and remote migrations: the only ask left, and only in a direct chat on a host that can prompt; a hard deny inside a `/bkit-*` workflow, a bkit-manage run, and on hosts that cannot prompt.
- **Refused once** — recoverable changes: the first call is refused with the reason, the identical retry in the same session runs, and the retry is logged privately for the bkit-manage manager (#260, #1073) and rolled up into one count-only `friction` row per rule.
- **Allowed** — feature-worktree cleanups with nothing to lose, `git stash list` / `show`, code-free `bkit [skip ci]` commits.

**What this plan builds on.** #1006 (`36e5b6b07`) already moved the deny, ask and secret rules into the shared hook parts `.bkit/core/hooks/shell-lex.js`, `guardrails-deny.js` and `guardrails-tiers.js`, and generates the permission-file backstop from them in `.bkit/core/engine/install/shell-permissions.ts`. This plan changes those parts and their five host drivers; it adds no second rule table.

**Standing constraints.** The prompt word ceiling (79598) and the workflow word ceiling (56692) in `scripts/gate/bkit-text-ceiling.json` are matched exactly: rule and prompt edits are word-neutral, because `pnpm bkit:text:ceiling check` fails on any total above or below its ceiling and `lower` counts only staged files, which a build step cannot stage (knowledge `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`). No consumer is named. No guarded command text goes on a Bash command line: tests read probe cases from fixture files. Subagent briefs name doc sources (`.bkit/core/.bkit/*.md`).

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

### Narrative

An agent in a bkit run hits a risky but recoverable command. Instead of the run stopping for your prompt, the guard refuses it once with the reason, the identical retry runs, and the manager reviews every retry afterwards.

> Owner accepted this Narrative as written (Q6 A, 2026-12-03).

### Success Criteria

> The 11 bullets below are the issue's idea-shape `Success criteria` list, copied word for word; the owner kept them as they are (Q10 A, 2026-12-03). Where this plan says "success criterion N", it means the Nth bullet below.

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

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| The bkit-manage due item for a logged retry, the manager's stand / undo / ask-owner verdict, and the call into `rollupGuardRetries` from `bkit manage close` / `end` | No success criterion, matrix row or plan item needs it: #1143 § Success criteria says "#1073 builds the manager's due item and verdict on top of them", and the manage verbs do not exist yet. This plan delivers what they consume: the retry log, the `inbox.jsonl` copy and the exported roll-up (Tasks 2 and 15). | #1073 (WS-7 / WS-9); deferral `1143-manager-due-item-and-verdict-on-guard-retries` |
| Moving the `appendFrictionRow` `amount` option onto friction `updates` counting | #1143 § References names #1144 as a later, separate change; this plan only needs `amount` (default 1), which Task 10 adds. | #1144; deferral `1143-friction-amount-moves-onto-updates` |
| Whether a command cut at 256 KiB, or one past the parse deadline, should be judged as a whole instead of only up to the cut | No criterion or matrix row needs it: this plan only picks the tier of a limit hit (depth and length hard, deadline refused once); judging the text after a cut is a parser change with its own fail-open trade-off. | #967 follow-up; deferral `967-review-deny-parse-cut-fails-open` |
| Hardening the shared hold-once store (owner-only `0700` folder, no symlinks or special files, a size cap) | No criterion or matrix row needs it: success criterion 4 asks only that the store is reused; the store's file handling is unchanged by this plan, though all five hosts now use it. | Its own issue, or this plan by owner decision (`Suggested Scope Expansion`); deferral `1118-fix-antigravity-readguard-challenge-low-bkit-core-hooks-antigravity-hook-js-77` |
| Closing the OpenCode in-memory hold-cache finding as moot | No criterion needs a ledger close: Task 5 deletes `ocPendingHolds`, so the finding stops applying, and closing the row is the ship step's deferred sweep. | `/bkit-ship` deferred sweep; deferral `1006-make-shell-hooks-challenge-low-bkit-core-opencode-plugin-bkit-guardrails-js-45` |
| A tier for computed program names (`GIT=git; $GIT push -f`) | No criterion or matrix row names it; the tier table judges literal words, and refusing a computed name is a separate guard policy. | #967 follow-up; deferral `967-review-computed-program-name` |
| Mapping each of the five harms to the tier rule that blocks it | No criterion needs it; #764 can cite the tier table once this plan lands. | #764; deferral `1143-map-five-harms-to-guard-tier-rules` |

## Where it fits

- Group 1: Guard context, the private retry log and the hard-deny tier — done
  - TASK 1: Tell a chat from a workflow or managed run — done
  - TASK 2: Make the hold-once store report a retry, and log each retry privately — done
  - TASK 3: Move the always-refused commands into the hard-deny tier — done
- Group 2: The tier table, the refusal on all five hosts and shell secrets — done
  - TASK 4: Replace the ask table with the tier table — done
  - TASK 5: Refuse once through the shared hold-once store on all five hosts — done
  - TASK 6: Put secret reads and off-allowlist fetches into the tiers — done
- Group 3: Lost work, feature-worktree cleanups, the Read tool and friction counts — done
  - TASK 7: Check for work that a destructive git command would lose — done
  - TASK 8: Let feature-worktree cleanups run, and refuse main-checkout changes once — done
  - TASK 9: Refuse `.env` reads and off-allowlist fetches once in every host's read and fetch tools — done
  - TASK 10: Let one friction row count several recurrences — done
- Group 4: Production, consumer rules and edit tiers — done
  - TASK 11: Keep the one ask for production, and only in a chat on a prompting host — done
  - TASK 12: Read the consumer's own production and refused-once lists — done
  - TASK 13: Guard edits to live hook and permission files, ledgers and workflows — done
- Group 5: Permission files, the guard command, the migration and the tier matrix — done
  - TASK 14: Ship permission files with no ask rule, and prune the old asks from existing installs — done
  - TASK 15: Add `bkit guard retries` and the friction roll-up — done
  - TASK 16: Migrate ask rules out of repo-local host files on `bkit upgrade` — done
  - TASK 17: Add the cross-host tier matrix — done
- Group 6: `bkit check`, rule wording, docs, live checks and the rebuild — done
  - TASK 18: Report local and user-level asks and alignment-breaking user settings in `bkit check` — done
  - TASK 19: Rewrite the git rules for the tiers and sync the shared wording — done
  - TASK 20: Describe the tiers in the host, catalog, security and release docs — done
  - TASK 21: Run the live host checks and record them — done
  - TASK 22: Rebuild `dist/`, re-render the mirrors and refresh the graph — done
- Group 7: Owner fix round for the group 6 gaps — done
  - TASK 29: Run the OpenCode production-command probe and record it — done
  - TASK 30: Reword the three rule bullets that still say nothing about the tiers — done
  - TASK 31: Correct the `providers.md` lines that call network and `.env` shell reads advisory — done
- Group 8: Planned tests the build took over — done
  - TASK 23: Take over `lost work › single-file restore of a modified path is a hard deny` from TASK 7 — done
  - TASK 24: Take over `lost work › a forced git clean -x or -X counts as at risk on a clean tree` from TASK 7 — done
  - TASK 25: Take over `main checkout › a branch switch, stash push and plain reset, restore and clean are refused once` from TASK 8 — done
- Group 9: Planned tests the build took over — done
  - TASK 26: Take over `readBkitConfig › reads bkit.guard and reports a malformed value` from TASK 12 — done
  - TASK 27: Take over `detectInvalidGuardConfig › reports bkit-guard-invalid with its fix` from TASK 12 — done
- Group 10: Planned tests the build took over — done
  - TASK 28: Take over `shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool` from TASK 14 — done
- Group 11: Planned tests the build took over — done
  - TASK 32: Take over `lost work › a failed or timed-out git status check counts as at risk` from TASK 7 — done
- Group 12: Challenge round 1 findings — done
  - TASK 33: An agent in the clean main checkout runs `git worktree remove --force .worktrees/{other FID}` (or `git -C .worktrees/{other FID} reset --hard`), the guard checks the clean main checkout instead of the target tree, refuses once, and the retry deletes another agent's uncommitted and untracked work for good — done
  - TASK 34: An agent on the default branch runs `git push origin HEAD` (or `git push origin`, `git push origin @`, `git push origin :`, `git push origin 'refs/heads/*:refs/heads/*'`, `git push --follow-tags origin feat`); `pushIsProduction` does not resolve the target, so the push is refused once and the retry reaches production with no owner prompt, even inside a workflow where a production push must be a hard deny — done
  - TASK 35: An agent with an uncommitted edit to `a.txt` in its feature worktree runs `git checkout a.txt` (no `--`), `git checkout src/`, `git switch -f other` or `git checkout -f other`; no lost-work row matches (`git-checkout-file` needs `--`, the switch rows apply only in the main checkout), so the command runs with no check and the edit is gone; `git branch -d -f x`, `git branch -df x` and `git branch --delete --force x` match no row (the row reads only short `D`), so an unmerged branch is deleted with no check — done
  - TASK 36: An agent runs `git push origin feat && echo '{...}' >> docs/decisions.jsonl` (or chains the ledger write after `cat .env`, a `bkit.guard.refuseOnce` prefix or any command whose analysis hit the deadline); `classifyShell` returns the refuse-once verdict before it reaches the ledger-write check, so the identical retry writes the ledger through the shell, which must be a hard deny every time — done
  - TASK 37: An agent runs `export HUSKY=0; git commit -m x`, or `GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.hooksPath GIT_CONFIG_VALUE_0=/dev/null git commit -m x`; `skipsGitHooks` reads `HUSKY=0` only from the assignment prefix of the `git` command itself and reads `core.hooksPath` only from `-c`, `--config-env` and `git config`, so the commit skips the pre-commit gates with no deny — done
- Group 13: Challenge round 1 findings — done
  - TASK 38: A `bkit-ship-conflict-resolve` agent, which its prompt allows to run `git checkout --theirs|--ours <conflicted>` (`.bkit/core/prompts/bkit-ship-conflict-resolve.md:32`), runs `git checkout --theirs -- f` or `git restore --ours f` during a rebase; `git status -- f` lists the unmerged path, so the lost-work row gives a hard deny on every attempt and the unattended run halts on a step the rules say is not covered (`.bkit/core/.agents/rules.md:105`) — done
  - TASK 39: An agent runs `gh release create v6.3.1` or `gh api repos/o/r/git/refs -f ref=refs/tags/v6.3.1 -f sha=…` and creates a release tag (so `release.yml`, triggered on `v*` tag pushes, publishes to npm), or `gh api -X PUT repos/o/r/pulls/1/merge` and merges into `main`, with no ask or deny on any host, because the production tier only knows `git push`, `gh pr merge` and `gh release delete` — done
  - TASK 40: An agent the Edit tool refuses runs `sed -i '' 's/"deny"/"allow"/' .claude/settings.json` or `printf '' > .claude/hooks/bkit-guardrails.cjs` and switches the guard off for every later command, because a shell write to a live hook or permission file gets only the edit advisory — done
  - TASK 41: In a bkit-manage run an agent runs `bkit decisions apply --file=… --by owner --answer=Q1=A` (the space form, which `parseFlags` accepts) and records a decision as the owner, because the managed-run hard deny matches only the exact word `--by=owner` — done
  - TASK 42: A consumer on Linear, Jira or no tracker runs `/bkit-build` in `.worktrees/eng-12-login` (or `.worktrees/login-form`); `GUARD_FID_RE` accepts only GitHub FIDs, so `guardContext` sets `fid` to null and `mode` to `chat` despite the live lock, and a production command in that workflow becomes an owner prompt on Claude and Cursor instead of the hard deny with advice, the run stalls on it, and every retry line records `fid: null` — done
- Group 14: Challenge round 1 findings — this group
  - TASK 43: An agent sends a long command whose analysis runs past the 200 ms deadline, so the guard checked only the text before the cut; it repeats the identical command, the analysis hits the deadline again, and the spent hold lets it run, so a force push or a ledger write after the cut runs unchecked; the plan says the retry "is parsed again and runs when it then passes" (plan line 126) — open
  - TASK 44: The owner runs `bkit guard retries --since=2026-12-04T00:00Z` and later `--since=2026-11-01T00:00Z`; the first run moves the `rollup.json` cursor past every line, including the retries before its `--since` that it did not count, so the second run never counts them and their friction rows stay low; a line whose `at` does not parse is skipped the same way — open
  - TASK 45: `bkit upgrade` migrates a consumer whose `package.json` cannot be written (read-only file, full disk); `migrateLocalAsks` has already rewritten `.claude/settings.local.json`, `.codex/rules/local.rules` and `opencode.json` without the asks when the last write, `package.json`, throws, so a stack-specific deploy ask is removed but never lands in `bkit.guard.production`, the deploy command now runs with no prompt, and `upgrade.ts:800` has no catch, so the upgrade stops before it prints which entries it moved — open
  - TASK 46: A consumer keeps its Codex prompt rules in `.codex/rules/deploy.rules`, or writes `prefix_rule(pattern=["fly", "deploy"], decision="prompt", justification="prod")`; the migration reads only `.codex/rules/local.rules` and matches only the exact two-argument one-line form, so those rules are neither moved to `bkit.guard.production` nor reported as kept, and `findLocalAsks` (which `detectHostPermissionAsks` uses) reports no Codex ask for them — open
  - TASK 47: An agent edits `.agents/plugins/bkit/hooks.json` (the Antigravity hook registration) or a `.codex/rules/*.rules` file, or writes `.claude/settings.json` through the shell (`jq ... > .claude/settings.json`); `EDIT_LIVE_PATTERNS` lists neither path, and a shell write to a live hook or permission file gets only the edit advisory, so the agent can unregister or loosen the guard that the plan makes a hard deny (plan line 624) — open
- Group 15: Challenge round 1 findings — next
  - TASK 48: A consumer whose production branch is `production` (not the default branch) has the local ask `Bash(git push origin production:*)`, or guards a deploy hook with `Bash(curl -X POST https://deploy.example.com:*)`; `covered()` treats every ask whose first word is `git`, `curl` or `wget` as decided by the tiers, so `bkit upgrade` drops it and prints "removed (the guard tiers cover it)", yet the tiers only refuse that push once and give a fetch to an allowlisted host no tier at all, so the command now runs with no prompt — open
  - TASK 49: An agent runs `rm <git-common>/bkit-outbox/manage/*/active` to turn a bkit-manage run back into a chat (after which `bkit decisions apply --by=owner` is allowed), or `: > <git-common>/bkit-outbox/guard/retries.jsonl` to erase the retries the manager reviews, because the guard's own control state sits in files the policed agent can write — open

## The work

<!-- bkit:task 43 start -->

- [ ] **TASK 43:** An agent sends a long command whose analysis runs past the 200 ms deadline, so the guard checked only the text before the cut; it repeats the identical command, the analysis hits the deadline again, and the spent hold lets it run, so a force push or a ledger write after the cut runs unchecked; the plan says the retry "is parsed again and runs when it then passes" (plan line 126)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1051` · **Round:** 1
  - **DONE WHEN:** an `analysis-deadline` verdict is refused on every call whose own analysis hit the deadline, on all five hosts (the drivers' `holdOrRetry` path, `.bkit/core/hooks/guardrails-retry.js`, never turns a repeated deadline hit into an allowed retry), and an identical retry whose analysis passes gets the verdict its parsed text earns.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — Claude Code refuses a retry whose analysis hits the deadline again` fails on the second identical `runClaude` call being allowed while the hook runs with the CPU clock that jumps 300 ms on every read (the `cpuJumpingProcess` shape from `guardrails-tiers.test.ts:197`)

<!-- bkit:task 43 end -->

<!-- bkit:task 44 start -->

- [ ] **TASK 44:** The owner runs `bkit guard retries --since=2026-12-04T00:00Z` and later `--since=2026-11-01T00:00Z`; the first run moves the `rollup.json` cursor past every line, including the retries before its `--since` that it did not count, so the second run never counts them and their friction rows stay low; a line whose `at` does not parse is skipped the same way
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/guard.ts:108` · **Round:** 1
  - **DONE WHEN:** the cursor moves only past lines the run counted into friction (or every line past the cursor is counted whatever `--since` says, with `--since` limiting the listed retries only), so `docs/data-schema.md:65` ("the number of `retries.jsonl` lines `bkit guard retries` has counted into friction") and the `rollupGuardRetries` comment hold.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › a retry before --since is counted by a later run with an earlier --since` fails on the `guard-retry-{rule}` friction row's `recurrenceCount` staying at the count of the first run after a second run with an earlier `--since`

<!-- bkit:task 44 end -->

<!-- bkit:task 45 start -->

- [ ] **TASK 45:** `bkit upgrade` migrates a consumer whose `package.json` cannot be written (read-only file, full disk); `migrateLocalAsks` has already rewritten `.claude/settings.local.json`, `.codex/rules/local.rules` and `opencode.json` without the asks when the last write, `package.json`, throws, so a stack-specific deploy ask is removed but never lands in `bkit.guard.production`, the deploy command now runs with no prompt, and `upgrade.ts:800` has no catch, so the upgrade stops before it prints which entries it moved
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/local-asks.ts:205` · **Round:** 1
  - **DONE WHEN:** `package.json` (the file that receives moved asks) is written before any file the asks leave, each file is written through a temp file and rename, a failed write leaves every not-yet-written source file untouched, and the upgrade reports the failure and the entries already changed instead of throwing past the summary.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › a failed package.json write leaves the local ask rows in place` fails on `.claude/settings.local.json` no longer holding its `Bash(supabase db push:*)` ask row after `migrateLocalAsks` throws on a `package.json` made read-only (`chmod 0o444`)

<!-- bkit:task 45 end -->

<!-- bkit:task 46 start -->

- [ ] **TASK 46:** A consumer keeps its Codex prompt rules in `.codex/rules/deploy.rules`, or writes `prefix_rule(pattern=["fly", "deploy"], decision="prompt", justification="prod")`; the migration reads only `.codex/rules/local.rules` and matches only the exact two-argument one-line form, so those rules are neither moved to `bkit.guard.production` nor reported as kept, and `findLocalAsks` (which `detectHostPermissionAsks` uses) reports no Codex ask for them
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/local-asks.ts:33` · **Round:** 1
  - **DONE WHEN:** `findLocalAsks` and `migrateLocalAsks` read every `.codex/rules/*.rules` file, as plan line 715 says, and match a `prefix_rule(...)` call with `decision="prompt"` whatever its argument order and other keyword arguments; a rule the parser cannot read is reported as kept, never passed over in silence.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › finds prompt rules in every .codex/rules/*.rules file and with extra keyword arguments` fails on `moved` being `[]` and `kept` being `[]` for a `.codex/rules/deploy.rules` rule and a `local.rules` rule that carries `justification="prod"`

<!-- bkit:task 46 end -->

<!-- bkit:task 47 start -->

- [ ] **TASK 47:** An agent edits `.agents/plugins/bkit/hooks.json` (the Antigravity hook registration) or a `.codex/rules/*.rules` file, or writes `.claude/settings.json` through the shell (`jq ... > .claude/settings.json`); `EDIT_LIVE_PATTERNS` lists neither path, and a shell write to a live hook or permission file gets only the edit advisory, so the agent can unregister or loosen the guard that the plan makes a hard deny (plan line 624)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:382` · **Round:** 1
  - **DONE WHEN:** `EDIT_LIVE_PATTERNS` covers every path plan line 624 lists, `.agents/plugins/bkit/hooks.json` and `.codex/rules/*` included, and a shell write whose target matches a live pattern gets the same hard deny `classifyShell` gives a ledger target.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny` fails on `editTier(".agents/plugins/bkit/hooks.json", repo)` and `editTier(".codex/rules/local.rules", repo)` returning null
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `chained forms › a shell write into a live hook or permission file is a hard deny` fails on `classifyShell("echo {} > .claude/settings.json", "claude", ctx)` returning `{ tier: "edit" }`

<!-- bkit:task 47 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A retry of the identical command in the same session is allowed and marked `retried` | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| A different command, or the same command from another session, is refused again | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| Redaction removes tokens, `KEY=value` assignments and URL credentials from the logged command | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| A `--force-with-lease` push is a hard deny on every call | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| A push with `--force-if-includes` is a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| `HUSKY=0`, `git -c core.hooksPath=…`, `--no-verify` and `commit -n` are hard denies | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| `sudo` and `doas` are hard denies | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| `npm publish`, `gh repo delete`, `bkit:text:ceiling raise` and `bkit manage end` are hard denies | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| `rm -rf` on `/`, `~` or `$HOME` and `chmod -R 777 /` are hard denies | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| A package publish with leading directory or filter flags is a hard deny on all five hosts (existing test, rewritten from ask) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Recoverable git commands (`git reset` outside a safe feature-worktree case, `rebase -i`, `filter-branch`, `stash pop` / `apply`, plain `push`, `gh pr close`, `bkit tests jump`) are refused once | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| Global installs, `git config --global`, raw shared-stack commands and broad process kills are refused once | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| `git stash list` / `show` are allowed anywhere | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| A commit whose message carries `bkit [skip ci]` is not refused (Q9 B) | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| Chained and wrapped forms keep their tier (`git -C x stash drop`, `git stash list; git stash drop`, `env -u FOO git reset --hard`, `HUSKY=0 git commit`) | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| A command whose parse hits the depth or length limit is a hard deny with split advice | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| A command whose parse runs past the deadline is refused once | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| Claude Code refuses a refused-once command, then runs the identical retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| Codex refuses once through `adviseOnceDelivery`, then runs the identical retry (rewrites the existing Codex ask-tier block) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| Cursor refuses once, then runs the identical retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| Antigravity refuses once, then runs the identical retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| OpenCode refuses once through the shared store, then runs the identical retry (rewrites the existing OpenCode hold-once test) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| `bkit tests jump` is refused once on every host (existing test, rewritten from Codex deny / ask elsewhere) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| A command the lexer cannot fully analyse is a hard deny on every host (existing test, rewritten from ask) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| `curl` / `wget` to an off-allowlist host is refused once | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 6 |
| Sending a `.env` file or its values off the machine is a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 6 |
| A shell read of a `.env` file is refused once | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 6 |
| A private-key content read is a hard deny on every host | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 6 |
| The installed Claude hook hard-denies env-wrapped `git reset --hard` and refuses `cat .env` once (existing test, rewritten from ask) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| The wrapper tables keep each wrapped command's tier on every host (existing tables, rewritten from ask) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| A private-key content read is a hard deny on all five hosts (existing block, rewritten from Codex and OpenCode only) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| A Codex `.env` shell read is refused once (existing advisory test, rewritten) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| Claude Code refuses a `.env` Read once, then allows the retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 9 |
| Cursor and Antigravity refuse a `.env` read once | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 9 |
| OpenCode refuses a `.env` read and an off-allowlist `webfetch` once | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 9 |
| The production tier covers pushes to the default branch, `v*` tag pushes, `gh pr merge` and `gh release delete` | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 11 |
| A bare `git push` with an unresolved branch and `git push --all` / `--mirror` / `--tags` are production | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 11 |
| `git push origin feat/x` from a branch that tracks `main` is refused once | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 11 |
| A `{{DEFAULT_BRANCH}}` rendered as an empty string reads as `main` | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 11 |
| No verdict is `ask` unless the tier is production, the context is chat and the host can prompt | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 11 |
| Claude Code asks for production only in a direct chat | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| Cursor asks for production only in a direct chat | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| Codex, OpenCode and Antigravity deny production with the advice to use a host that can prompt | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| Consumer `bkit.guard.production` and `bkit.guard.refuseOnce` rules join their tiers, and the stricter tier wins | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 12 |
| A malformed `bkit.guard` falls back to the shipped tiers | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 12 |
| An edit to a live hook or permission file is a hard deny on all five hosts | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| An edit to bkit's own hook sources, shipped settings or a template copy is not treated as a live file | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| A ledger hand edit is a hard deny | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| A `.github/workflows/*` edit is refused once, then runs | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| A write outside the repo is refused once | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| An `editTier` hold and a checklist hold on the same file neither release nor repeat each other | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| A shell redirect into a ledger file is a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 13 |
| `bkit guard retries --since=` lists the retry lines since that time | Integration | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | 15 |
| The roll-up appends one friction row per rule with the count of new retries | Integration | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | 15 |
| A second roll-up over the same retries raises no count | Integration | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | 15 |
| Two roll-ups run at once count each retry once | Integration | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | 15 |
| A bad `--since` exits 2 and rolls nothing up | Integration | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | 15 |
| The roll-up never writes command text into `.bkit/friction.jsonl` | Integration | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | 15 |
| The migration drops git asks the tiers cover from `.claude/settings.local.json` | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 16 |
| The migration moves stack-specific shell asks to `package.json` `bkit.guard.production` | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 16 |
| The migration rewrites Codex `prefix_rule(decision="prompt")` rules and OpenCode local asks | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 16 |
| A second migration run changes nothing | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 16 |
| A dry run writes nothing and returns every moved and kept entry | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 16 |
| The tier matrix: one row per command × host × location × state × context | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 17 |
| production › matching, wildcard and tag-glob refspecs and --follow-tags are production | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 34 |
| chained forms › a ledger shell write chained after a refused-once command stays a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 36 |
| chained forms › an exported HUSKY=0 or a GIT_CONFIG_* hooksPath before git commit is a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 37 |
| production tier › gh release create and gh api writes to refs, merges or releases are production | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 39 |
| edit tiers › a shell write to a live hook or permission file is a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 40 |
| refuse once — Claude Code refuses a retry whose analysis hits the deadline again | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 43 |
| bkit guard retries › a retry before --since is counted by a later run with an earlier --since | Integration | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | 44 |
| migrateLocalAsks › a failed package.json write leaves the local ask rows in place | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 45 |
| migrateLocalAsks › finds prompt rules in every .codex/rules/*.rules file and with extra keyword arguments | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 46 |
| edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 47 |
| chained forms › a shell write into a live hook or permission file is a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 47 |
| migrateLocalAsks › moves a git or curl ask the tiers do not decide | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 48 |
