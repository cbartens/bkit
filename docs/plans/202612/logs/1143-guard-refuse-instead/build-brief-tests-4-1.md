# Brief: group 4 — Production, consumer rules and edit tiers (tests)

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
- Group 4: Production, consumer rules and edit tiers — this group
  - TASK 11: Keep the one ask for production, and only in a chat on a prompting host — open
  - TASK 12: Read the consumer's own production and refused-once lists — open
  - TASK 13: Guard edits to live hook and permission files, ledgers and workflows — open
- Group 5: Permission files, the guard command, the migration and the tier matrix — next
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
- Group 7: Planned tests the build took over — later
  - TASK 23: Take over `lost work › single-file restore of a modified path is a hard deny` from TASK 7 — open
  - TASK 24: Take over `lost work › a forced git clean -x or -X counts as at risk on a clean tree` from TASK 7 — open
  - TASK 25: Take over `main checkout › a branch switch, stash push and plain reset, restore and clean are refused once` from TASK 8 — open

## The work

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Keep the one ask for production, and only in a chat on a prompting host
  - **UPDATE:** `.bkit/core/hooks/guardrails-tiers.js`: `SHELL_TIER_TABLE` `production` rows for pushes to `{{DEFAULT_BRANCH}}` (refspec target, not upstream), `v*` tags, `--all` / `--mirror` / `--tags`, a bare push with an unresolved branch, `gh pr merge`, `gh release delete`; an unrendered token and an empty render both read as `main`
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: `PROMPTING_HOSTS` (`claude`, `cursor`); production → `ask` only when `ctx.guard.mode` is `chat` and the host prompts, else `hard`
  - **UPDATE:** `composeAdvice` in `.bkit/core/hooks/guardrails-advice.js`: the production refusal says to run it from a direct Claude Code or Cursor chat; the ask text drops the exact-command sentence
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.claude/hooks/bkit-guardrails.cjs`: emits `ask` only for the production verdict
  - **UPDATE:** `decideShell` in `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: emits `ask` only for the production verdict
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`: production commands expect the hard deny with the advice
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: the default-branch push and `gh pr merge` rows match the production tier
  - **UPDATE:** `.bkit/instructions.md`: the production texts under `## Hook Text`
  - **CREATE:** `tests/fixtures/guard-tiers/production.json`: the production probe commands
  - **READ:** `resolveDefaultBranch` in `.bkit/core/engine/install/placeholders.ts`: where the default branch comes from
  - **READ:** `applyTokens` in `.bkit/core/engine/install/placeholders.ts`: how the token reaches a rendered hook
  - **READ:** `runUpgradeCommand` in `.bkit/core/engine/commands/install/upgrade.ts`: the `EMPTY_TOKENS` fallback (`upgrade.ts:99-103`)
  - **READ:** `.bkit/core/.bkit/providers.md`: § Permissions / auto-approve
  - **DEPENDS ON:** 1, 4, 5
  - **DONE WHEN:** no `classifyShell` path returns `ask` except the production-in-chat branch, which the fifth test below proves over every fixture command; the nine tests below pass; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors; `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts` and `.bkit/core/engine/tools/instructions-sources.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › default-branch pushes, v* tags, gh pr merge and gh release delete are production` fails on `git push origin HEAD:main` being refused once instead of "production"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › a bare push with an unresolved branch and --all, --mirror or --tags are production` fails on `git push --mirror` being refused once
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › a push to a feature branch that tracks main is refused once` fails on `git push origin feat/x` being production because of its upstream
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › an empty DEFAULT_BRANCH render reads as main` fails on a push to `main` dropping to "refuse-once" when the token rendered empty
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › no verdict is ask unless production, chat and a prompting host` fails on a workflow-context production command getting an ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `production — Claude Code asks only in a direct chat` fails on the workflow-context call returning ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `production — Cursor asks only in a direct chat` fails on the managed-run call returning ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `production — Codex, OpenCode and Antigravity deny with the advice to use a host that can prompt` fails on the refusal text lacking "direct Claude Code or Cursor chat"
    - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `T6 — guardrails.cjs installed mirror is its rendered template` fails on the test rendering `DEFAULT_BRANCH` as an empty string while install renders the resolved branch (rewrites the render tokens to the value install resolves)

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** Read the consumer's own production and refused-once lists
  - **UPDATE:** `.bkit/core/hooks/guardrails-context.js`: `consumerGuardRules(root)` reads `package.json` `bkit.guard`; malformed → empty lists, through an empty commented catch; `withGuardContext` attaches `ctx.consumerRules`
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: consumer prefixes join the `production` and `refuse-once` tiers; when a shipped and a consumer rule both match, the stricter tier wins
  - **UPDATE:** `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`: `guard: { production, refuseOnce }`, defaults empty; new `invalidGuardConfig`
  - **UPDATE:** `.bkit/core/engine/checks/before/repo.ts`: `detectInvalidGuardConfig` advisory `bkit-guard-invalid`, modelled on `detectInvalidTaskCaps`, with the fix inline
  - **READ:** `invalidTaskCaps` in `.bkit/core/engine/shared/settings.ts`: the validator shape
  - **READ:** `detectInvalidTaskCaps` in `.bkit/core/engine/checks/before/repo.ts`: the advisory shape
  - **READ:** `docs/data-schema.md`: § Checkout records
  - **DEPENDS ON:** 1, 5, 11
  - **DONE WHEN:** the four tests below pass; `bkit check` on a scratch repo with `"bkit": { "guard": { "production": 3 } }` prints `bkit-guard-invalid`; `pnpm bkit:slop:delta` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `consumer rules › bkit.guard production and refuseOnce join their tiers and the stricter tier wins` fails on a consumer `refuseOnce` entry weakening a shipped hard rule
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `consumer rules › a malformed bkit.guard falls back to the shipped tiers` fails on a non-array `production` throwing instead of being ignored
    - `.bkit/core/engine/shared/settings.test.ts` `readBkitConfig › reads bkit.guard and reports a malformed value` fails on `guard` missing from the config
    - `.bkit/core/engine/checks/before/repo.test.ts` `detectInvalidGuardConfig › reports bkit-guard-invalid with its fix` fails on a malformed `bkit.guard` producing no "bkit-guard-invalid" finding

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** Guard edits to live hook and permission files, ledgers and workflows
  - **UPDATE:** `.bkit/core/hooks/gateguard-engine.js`: new `editTier(filePath, ctx)` — `hard` for live hook and permission files and ledgers, `refuse-once` for `.github/workflows/*` and paths outside the repo; every pattern is anchored to the repo-root-relative path, never a basename or substring, so `.bkit/core/**`, `.bkit/shared/**` and `.bkit/templates/**` are never live files; its refusal holds under its own `gateguard-edit` key
  - **UPDATE:** `.bkit/core/.claude/hooks/bkit-gateguard.cjs`: calls `editTier` first in the `bkit:start` block; `refuse-once` goes through `holdOrRetry`
  - **UPDATE:** `.bkit/core/.cursor/hooks/bkit-gateguard.cjs`: the same
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-gateguard.cjs`: the same
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs`: the same
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-gateguard.js`: the same, splicing `antigravity-hook.js`, `guardrails-context.js` and `guardrails-retry.js`
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: a redirect target from `shellEditTargets` that names a ledger is `hard`
  - **UPDATE:** `.bkit/instructions.md`: the edit-tier texts under `## Hook Text`
  - **READ:** `isTemplateCopy` in `.bkit/core/hooks/gateguard-engine.js`: the substring match `editTier` must not reuse
  - **READ:** `shellEditTargets` in `.bkit/core/hooks/guardrails-shell.js`: the redirect targets
  - **READ:** `docs/security.md`: § Trust boundaries
  - **DEPENDS ON:** 2, 5
  - **DONE WHEN:** the seven tests below pass; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors; `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`, `.bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` (its T6 mirror tests included) and `.bkit/core/engine/tools/instructions-sources.test.ts` pass; `pnpm bkit:slop:delta` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a live hook or permission file edit is a hard deny on all five hosts` fails on the `.claude/settings.json` edit getting only the checklist
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file` fails on `.bkit/shared/.claude/settings.json` or a `.bkit/templates/` copy being refused
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a ledger hand edit is a hard deny` fails on the `docs/decisions.jsonl` edit being allowed
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a .github/workflows edit is refused once, then runs` fails on the first edit being allowed
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a write outside the repo is refused once` fails on the outside write being allowed
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other` fails on the checklist retry releasing the edit-tier hold
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `edit tiers › a shell redirect into a ledger file is a hard deny` fails on the redirect getting only the edit advisory

<!-- bkit:task 13 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Tell a chat from a workflow or managed run — `.bkit/core/hooks/guardrails-context.js`, `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`, `.bkit/core/engine/tools/instructions-sources.ts`, `.bkit/instructions.md`, `slop-scan.config.json`
- TASK 2 (group 1, done): Make the hold-once store report a retry, and log each retry privately — `.bkit/core/hooks/guardrails-retry.js`, `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`, `tests/fixtures/guard-tiers/refuse-once.json`, `.bkit/core/hooks/antigravity-hook.js`, `.bkit/core/engine/tools/instructions-sources.ts`, `.bkit/instructions.md`, `slop-scan.config.json`
- TASK 4 (group 2, done): Replace the ask table with the tier table — `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/hooks/guardrails-advice.js`, `.bkit/core/.claude/hooks/bkit-guardrails.cjs`, `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.bkit/core/.opencode/plugin/bkit-guardrails.js`, `.bkit/core/engine/install/shell-permissions.ts`, `.bkit/core/engine/install/shell-permissions.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `.bkit/instructions.md`, `tests/fixtures/guard-tiers/refuse-once.json`
- TASK 5 (group 2, done): Refuse once through the shared hold-once store on all five hosts — `.bkit/core/.claude/hooks/bkit-guardrails.cjs`, `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.bkit/core/.opencode/plugin/bkit-guardrails.js`, `.bkit/core/hooks/antigravity-hook.js`, `.bkit/core/engine/tools/instructions-sources.ts`, `.bkit/instructions.md`, `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`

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
| Each guardrails mirror equals its template rendered with the default branch install resolves (existing T6 test, render tokens updated) | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 11 |
| Consumer `bkit.guard.production` and `bkit.guard.refuseOnce` rules join their tiers, and the stricter tier wins | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 12 |
| A malformed `bkit.guard` falls back to the shipped tiers | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 12 |
| `readBkitConfig` reads `bkit.guard` and reports a malformed value | Unit | `.bkit/core/engine/shared/settings.test.ts` | 12 |
| `bkit check` prints the `bkit-guard-invalid` advisory with its fix for a malformed `bkit.guard` | Unit | `.bkit/core/engine/checks/before/repo.test.ts` | 12 |
| An edit to a live hook or permission file is a hard deny on all five hosts | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| An edit to bkit's own hook sources, shipped settings or a template copy is not treated as a live file | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| A ledger hand edit is a hard deny | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| A `.github/workflows/*` edit is refused once, then runs | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| A write outside the repo is refused once | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| An `editTier` hold and a checklist hold on the same file neither release nor repeat each other | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| A shell redirect into a ledger file is a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 13 |
| The tier matrix: one row per command × host × location × state × context | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 17 |

### Planned tests that already exist

- TASK 11 `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `T6 — guardrails.cjs installed mirror is its rendered template` — exists at `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts:1152`; update that test in place: add expectations, never remove or loosen one
