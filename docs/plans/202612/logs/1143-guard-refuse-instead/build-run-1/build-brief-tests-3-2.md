# Brief: group 3 — Lost work, feature-worktree cleanups, the Read tool and friction counts (tests)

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
- Group 3: Lost work, feature-worktree cleanups, the Read tool and friction counts — this group
  - TASK 7: Check for work that a destructive git command would lose — open
  - TASK 8: Let feature-worktree cleanups run, and refuse main-checkout changes once — done
  - TASK 9: Refuse `.env` reads and off-allowlist fetches once in every host's read and fetch tools — open
  - TASK 10: Let one friction row count several recurrences — open
- Group 4: Production, consumer rules and edit tiers — next
  - TASK 11: Keep the one ask for production, and only in a chat on a prompting host — open
  - TASK 12: Read the consumer's own production and refused-once lists — open
  - TASK 13: Guard edits to live hook and permission files, ledgers and workflows — open
- Group 5: Permission files, the guard command, the migration and the tier matrix — later
  - TASK 14: Ship permission files with no ask rule, and prune the old asks from existing installs — open
  - TASK 15: Add `bkit guard retries` and the friction roll-up — open
  - TASK 16: Migrate ask rules out of repo-local host files on `bkit upgrade` — open
  - TASK 17: Add the cross-host tier matrix — open
- Group 6: `bkit check`, rule wording, docs, live checks and the rebuild — later
  - TASK 18: Report local and user-level asks and alignment-breaking user settings in `bkit check` — open
  - TASK 19: Rewrite the git rules for the tiers and sync the shared wording — open
  - TASK 20: Describe the tiers in the host, catalog, security and release docs — open
  - TASK 21: Run the live host checks and record them — open
  - TASK 22: Rebuild `dist/`, re-render the mirrors and refresh the graph — open

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Check for work that a destructive git command would lose
  - **UPDATE:** `.bkit/core/hooks/guardrails-context.js`: `workAtRisk` (one `git status --porcelain=v1 --untracked-files=normal`, 2 s timeout, `GIT_*` stripped; a timeout, a non-zero exit or no repository counts as at risk; `git clean -x` / `-X` always counts as at risk); `withGuardContext` attaches `ctx.workAtRisk`
  - **UPDATE:** `.bkit/core/hooks/guardrails-tiers.js`: the `SHELL_TIER_TABLE` lost-work rows call `ctx.workAtRisk` (at risk or unknown → `hard`; clean → `refuse-once` in the main checkout, `allow` in a feature worktree); `branch -D` checks merged or pushed; single-file `restore` / `checkout --` of a modified path is `hard`
  - **CREATE:** `tests/fixtures/guard-tiers/lost-work.json`: the lost-work probe commands
  - **READ:** `withGuardContext` in `.bkit/core/hooks/guardrails-context.js`: the `ctx` the drivers build (Tasks 1 and 5)
  - **READ:** `docs/architecture.md`: § File placement
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **DEPENDS ON:** 1, 4, 5
  - **DONE WHEN:** `workAtRisk` exists and every driver's `ctx` carries it through `withGuardContext`; Task 4's lost-work cases in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` still pass unchanged, because an absent `ctx.workAtRisk` counts as at risk; the seven tests below pass; `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` and `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` (without its T6 mirror tests, which Task 9's re-render settles) pass, their plain temp folders counting as at risk; `pnpm bkit:slop:delta` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › reset --hard over uncommitted work is a hard deny` fails on a reset over a modified file not being "hard"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › reset --hard on a clean feature worktree is allowed` fails on the clean worktree reset being refused
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › reset --hard on a clean main checkout is refused once` fails on the clean main-checkout reset not being "refuse-once"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › a failed or timed-out git status check counts as at risk` fails on a broken `git` on `PATH` letting the reset through
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › branch -D is hard unless merged or pushed, then refused once` fails on an unmerged branch delete not being "hard"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › single-file restore of a modified path is a hard deny` fails on the restore being refused once
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › a forced git clean -x or -X counts as at risk on a clean tree` fails on the forced clean being allowed in a clean feature worktree

<!-- bkit:task 7 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Refuse `.env` reads and off-allowlist fetches once in every host's read and fetch tools
  - **UPDATE:** `classifyRead` in `.bkit/core/hooks/guardrails-read.js`: `{ tier: "hard" }` for a key file, `{ tier: "refuse-once" }` for an env file
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.claude/hooks/bkit-guardrails.cjs`: splices `guardrails-read.js` and handles `Read` (`file_path`); `refuse-once` → `holdOrRetry`
  - **UPDATE:** `.bkit/shared/.claude/settings.json`: the guardrails `PreToolUse` matcher becomes `Bash|Read`
  - **UPDATE:** `.bkit/core/engine/install/write.ts`: the `PreToolUse` group merge (`write.ts:255-291`) keeps consumer hooks of the old guardrails `Bash` group in a `Bash` group when the template matcher widens to `Bash|Read`
  - **UPDATE:** `decideRead` in `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: uses the new read tiers
  - **UPDATE:** `decideRead` in `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: uses the new read tiers
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-guardrails.js`: handles the `read` tool through `classifyRead` and the `webfetch` tool through the curl / wget allowlist check
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: the `READ_GATES` `.env` rows (:785-787) expect the refusal
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`: the `asks on .env` read cases (:528, :588, :596) expect the refusal
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`: the env read case (:96-99) expects the refusal
  - **UPDATE:** `.bkit/instructions.md`: the read texts under `## Hook Text` and the `Bash|Read` matcher under `## Permissions`
  - **READ:** `.bkit/core/.bkit/providers.md`: § Guardrails
  - **DEPENDS ON:** 5, 6
  - **DONE WHEN:** the four tests below pass; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors; `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` (its T6 mirror tests included), `.bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/install/write.test.ts` and `.bkit/core/engine/tools/instructions-sources.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `read tier — Claude Code refuses a .env Read once, then allows the retry` fails on the Claude hook ignoring the `Read` tool
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `read tier — Cursor and Antigravity refuse a .env read once` fails on the read returning ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `read tier — OpenCode refuses a .env read and an off-allowlist webfetch once` fails on the `webfetch` call passing
    - `.bkit/core/engine/install/modules/claude.integration.test.ts` `guardrails matcher › install ships one Bash|Read guardrails group and upgrade keeps a consumer hook on Bash` fails on the shipped matcher still reading `Bash`, or on the consumer hook landing in the `Bash|Read` group

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Let one friction row count several recurrences
  - **UPDATE:** `appendFrictionRow` in `.bkit/core/engine/ledgers/journal.ts`: `options.amount` (integer >= 1, default 1) sets the first row's `recurrenceCount` and the raise in `recurrence`
  - **READ:** `recurrence` in `.bkit/core/engine/ledgers/journal.ts`: how a recurrence raises the count
  - **READ:** `.bkit/core/.bkit/jsonl.md`: § Per-Kind Fields
  - **DEPENDS ON:** none
  - **DONE WHEN:** the three tests below pass and the rest of `.bkit/core/engine/ledgers/journal.test.ts` still passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/journal.test.ts` `appendFrictionRow › raises recurrenceCount by amount` fails on an `amount` of 3 raising the count by 1
    - `.bkit/core/engine/ledgers/journal.test.ts` `appendFrictionRow › amount defaults to 1` fails on a missing `amount` leaving the count unchanged
    - `.bkit/core/engine/ledgers/journal.test.ts` `appendFrictionRow › amount reopens a CLOSED row` fails on the row staying `CLOSED`

<!-- bkit:task 10 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Tell a chat from a workflow or managed run — `.bkit/core/hooks/guardrails-context.js`, `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`, `.bkit/core/engine/tools/instructions-sources.ts`, `.bkit/instructions.md`, `slop-scan.config.json`
- TASK 4 (group 2, done): Replace the ask table with the tier table — `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/hooks/guardrails-advice.js`, `.bkit/core/.claude/hooks/bkit-guardrails.cjs`, `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.bkit/core/.opencode/plugin/bkit-guardrails.js`, `.bkit/core/engine/install/shell-permissions.ts`, `.bkit/core/engine/install/shell-permissions.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `.bkit/instructions.md`, `tests/fixtures/guard-tiers/refuse-once.json`
- TASK 5 (group 2, done): Refuse once through the shared hold-once store on all five hosts — `.bkit/core/.claude/hooks/bkit-guardrails.cjs`, `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.bkit/core/.opencode/plugin/bkit-guardrails.js`, `.bkit/core/hooks/antigravity-hook.js`, `.bkit/core/engine/tools/instructions-sources.ts`, `.bkit/instructions.md`, `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`
- TASK 6 (group 2, done): Put secret reads and off-allowlist fetches into the tiers — `tests/fixtures/guard-tiers/secret.json`, `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/install/shell-permissions.test.ts`, `.bkit/instructions.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A linked worktree whose FID holds a live workflow `.lock` in the main checkout is workflow context | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 1 |
| A live workflow lock whose FID has no `.worktrees/{FID}` folder makes the main checkout workflow context | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 1 |
| Any manage `active` marker in the git common dir makes every checkout a managed run | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 1 |
| An unreadable manage `active` marker counts as a managed run | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 1 |
| A `.worktrees/` path segment that is not a canonical FID slug yields no FID and no lock path | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 1 |
| Inherited `GIT_DIR`, `GIT_WORK_TREE` and `GIT_INDEX_FILE` are stripped before the guard runs git | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 1 |
| A failed context lookup falls back to chat in a feature worktree | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 1 |
| A retry appends one owner-only (`0600`) line to `<git-common>/bkit-outbox/guard/retries.jsonl` from a linked worktree | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 2 |
| While a manage `active` marker exists, the retry line is also copied to that run's `inbox.jsonl` in the #260 `{at, worker, fid, line}` shape | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 2 |
| A failed retry-log write leaves the retry running and returns the `retry not logged` note | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 2 |
| An unreadable or unwritable hold-once store lets the call run and the retry line records `hold: "store-error"` | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 2 |
| Two processes appending to `retries.jsonl` at once never interleave lines | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 2 |
| A refusal and its retry leave no change in the checkout's tracked files (no guard hook writes a committed file) | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 2 |
| A package publish with leading directory or filter flags is a hard deny on all five hosts (existing test, rewritten from ask) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Claude Code refuses a refused-once command, then runs the identical retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| Codex refuses once through `adviseOnceDelivery`, then runs the identical retry (rewrites the existing Codex ask-tier block) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| Cursor refuses once, then runs the identical retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| Antigravity refuses once, then runs the identical retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| OpenCode refuses once through the shared store, then runs the identical retry (rewrites the existing OpenCode hold-once test) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| `bkit tests jump` is refused once on every host (existing test, rewritten from Codex deny / ask elsewhere) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| A command the lexer cannot fully analyse is a hard deny on every host (existing test, rewritten from ask) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| The installed Claude hook hard-denies env-wrapped `git reset --hard` and refuses `cat .env` once (existing test, rewritten from ask) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| The wrapper tables keep each wrapped command's tier on every host (existing tables, rewritten from ask) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| A private-key content read is a hard deny on all five hosts (existing block, rewritten from Codex and OpenCode only) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| A Codex `.env` shell read is refused once (existing advisory test, rewritten) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| `git reset --hard` over uncommitted work is a hard deny | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 7 |
| `git reset --hard` on a clean feature worktree is allowed | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 7 |
| `git reset --hard` on a clean main checkout is refused once | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 7 |
| A failed or timed-out `git status` check counts as work at risk | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 7 |
| `git branch -D` is a hard deny unless the branch is merged or pushed, then refused once | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 7 |
| Single-file `git restore` of a modified path is a hard deny | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 7 |
| A forced `git clean -x` / `-X` counts as at risk even on a clean tree | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 7 |
| Plain `git reset` in a feature worktree with nothing to lose runs | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 8 |
| `git restore` in a feature worktree with nothing to lose runs | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 8 |
| `git clean` in a feature worktree with nothing to lose runs | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 8 |
| `git stash push` in a feature worktree with nothing to lose runs | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 8 |
| In the main checkout, a branch switch, `git stash push` and plain `git reset` / `restore` / `clean` are refused once | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 8 |
| `bkit decisions apply --by=owner` is a hard deny in a managed run only | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 8 |
| Claude Code refuses a `.env` Read once, then allows the retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 9 |
| Cursor and Antigravity refuse a `.env` read once | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 9 |
| OpenCode refuses a `.env` read and an off-allowlist `webfetch` once | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 9 |
| Install ships one guardrails group whose matcher covers both `Bash` and `Read`, and upgrade of a v6.2.0 settings file keeps a consumer hook on `Bash` | Integration | `.bkit/core/engine/install/modules/claude.integration.test.ts` | 9 |
| `appendFrictionRow` raises `recurrenceCount` by `amount` | Unit | `.bkit/core/engine/ledgers/journal.test.ts` | 10 |
| `appendFrictionRow` `amount` defaults to 1 | Unit | `.bkit/core/engine/ledgers/journal.test.ts` | 10 |
| `appendFrictionRow` with `amount` reopens a `CLOSED` row | Unit | `.bkit/core/engine/ledgers/journal.test.ts` | 10 |
| Claude Code asks for production only in a direct chat | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| Cursor asks for production only in a direct chat | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| Codex, OpenCode and Antigravity deny production with the advice to use a host that can prompt | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| The tier matrix: one row per command × host × location × state × context | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 17 |

### Planned tests that already exist

- TASK 7 `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › reset --hard over uncommitted work is a hard deny` — exists at `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:385`; update that test in place: add expectations, never remove or loosen one
- TASK 7 `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › reset --hard on a clean feature worktree is allowed` — exists at `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:395`; update that test in place: add expectations, never remove or loosen one
- TASK 7 `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › reset --hard on a clean main checkout is refused once` — exists at `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:400`; update that test in place: add expectations, never remove or loosen one
- TASK 7 `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › a failed or timed-out git status check counts as at risk` — exists at `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:405`; update that test in place: add expectations, never remove or loosen one
- TASK 7 `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › branch -D is hard unless merged or pushed, then refused once` — exists at `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:420`; update that test in place: add expectations, never remove or loosen one
- TASK 7 `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › single-file restore of a modified path is a hard deny` — exists at `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:431`; update that test in place: add expectations, never remove or loosen one
- TASK 7 `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › a forced git clean -x or -X counts as at risk on a clean tree` — exists at `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:440`; update that test in place: add expectations, never remove or loosen one
- TASK 9 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `read tier — Claude Code refuses a .env Read once, then allows the retry` — exists at `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:1183`; update that test in place: add expectations, never remove or loosen one
- TASK 9 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `read tier — Cursor and Antigravity refuse a .env read once` — exists at `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:1209`; update that test in place: add expectations, never remove or loosen one
- TASK 9 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `read tier — OpenCode refuses a .env read and an off-allowlist webfetch once` — exists at `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:1230`; update that test in place: add expectations, never remove or loosen one
