# Brief: group 7 — Owner fix round for the group 6 gaps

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
- Group 7: Owner fix round for the group 6 gaps — this group
  - TASK 29: Run the OpenCode production-command probe and record it — open
  - TASK 30: Reword the three rule bullets that still say nothing about the tiers — open
  - TASK 31: Correct the `providers.md` lines that call network and `.env` shell reads advisory — open
- Group 8: Planned tests the build took over — next
  - TASK 23: Take over `lost work › single-file restore of a modified path is a hard deny` from TASK 7 — open
  - TASK 24: Take over `lost work › a forced git clean -x or -X counts as at risk on a clean tree` from TASK 7 — open
  - TASK 25: Take over `main checkout › a branch switch, stash push and plain reset, restore and clean are refused once` from TASK 8 — open
- Group 9: Planned tests the build took over — later
  - TASK 26: Take over `readBkitConfig › reads bkit.guard and reports a malformed value` from TASK 12 — open
  - TASK 27: Take over `detectInvalidGuardConfig › reports bkit-guard-invalid with its fix` from TASK 12 — open
- Group 10: Planned tests the build took over — later
  - TASK 28: Take over `shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool` from TASK 14 — open

## The work

<!-- bkit:task 29 start -->

- [ ] **TASK 29:** Run the OpenCode production-command probe and record it
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Guardrails live checks, the OpenCode row records what OpenCode shows for a production-tier command, replacing "Not proven"
  - **READ:** `.bkit/core/.bkit/providers.md`: § Guardrails live checks and the OpenCode finding about the main-checkout plugin shadowing the worktree copy
  - **DEPENDS ON:** 21
  - **DONE WHEN:** the production-command probe ran in the scratch project `tmp/v63/1143-live` only, started with its folder and `$PWD` both set to that project (never in the real worktree), with the probe prompt passed from a file; the OpenCode row records the exact result or, if the probe still cannot run, the exact error; no other file changes; no code changes.
  - **TEST FIRST:** n/a — no behaviour change: a live host probe recorded in a doc.

<!-- bkit:task 29 end -->

<!-- bkit:task 30 start -->

- [ ] **TASK 30:** Reword the three rule bullets that still say nothing about the tiers
  - **UPDATE:** `.bkit/core/.agents/rules.md`: § Pushes, § Other parallel agents and § Production merge describe the tiers in word-neutral edits (each bullet keeps its total word count)
  - **UPDATE:** `.bkit/instructions.md`: the three rules entries, each old bullet kept byte for byte as a retired line
  - **READ:** `.bkit/instructions.md`
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: the prompt and workflow totals the rewrite must keep unchanged
  - **DEPENDS ON:** 19
  - **DONE WHEN:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports only the three expected changes before any sync; the sync (run by the owner if the host refuses it for agents) writes them; `.bkit/core/engine/tools/instructions.test.ts` and `.bkit/core/engine/tools/instructions-sources.test.ts` pass; `pnpm bkit:text:ceiling check` passes with `scripts/gate/bkit-text-ceiling.json` unchanged; the three bullets no longer expect an ask outside the production tier.
  - **TEST FIRST:** n/a — no behaviour change: rule wording and its synced copies, checked by the static instructions and text-ceiling gates.

<!-- bkit:task 30 end -->

<!-- bkit:task 31 start -->

- [ ] **TASK 31:** Correct the `providers.md` lines that call network and `.env` shell reads advisory
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the lines about an off-allowlist `curl` / `wget` and shell reads of `.env` files on Claude and Codex (lines 289, 290, 541, 543, 561 and 562 at the time of writing) say the first call is refused once on every host, as `.bkit/core/hooks/guardrails-tiers.js:1041-1078` does
  - **READ:** `.bkit/core/hooks/guardrails-tiers.js`
  - **DEPENDS ON:** 20, 29
  - **DONE WHEN:** each of those lines states the refuse-once behaviour the code has; the rendered `.bkit/providers.md` matches its source; no line in `.bkit/core/.bkit/providers.md` calls an off-allowlist `curl` / `wget` or a shell `.env` read advisory on any host; `pnpm bkit:text:ceiling check` still passes.
  - **TEST FIRST:** n/a — no behaviour change: documentation only.

<!-- bkit:task 31 end -->

### Earlier tasks this group depends on

- TASK 19 (group 6, done): Rewrite the git rules for the tiers and sync the shared wording — `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`
- TASK 20 (group 6, done): Describe the tiers in the host, catalog, security and release docs — `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/prompts.md`, `docs/security.md`, `.claude/agents/utility-new-release.md`, `.opencode/agents/utility-new-release.md`, `.codex/agents/utility-new-release.toml`
- TASK 21 (group 6, done): Run the live host checks and record them — `.bkit/core/.bkit/providers.md`

### Architecture entries

#### [MODIFY] `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`

- **Existence Check:** both exist; rules lines 93-112 read.
- § Pushes, § Destructive git, § Other parallel agents, § Pre-push, § Force push, § Production merge describe the tiers; no sentence tells an agent to expect an ask outside production. The rewrite is word-neutral against the ceilings (Task 19). `pnpm instructions:sync` rewrites only the rule and catalog copies in prompts and workflows; the `## Hook Text` and `## Permissions` copies in `.bkit/instructions.md` are kept by hand, so each task that changes a hook message or a permission file edits them, and `.bkit/core/engine/tools/instructions-sources.test.ts` checks them.

#### [MODIFY] `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/cli.md`, `.claude/agents/utility-new-release.md` (+ `.opencode/agents/utility-new-release.md`, `.codex/agents/utility-new-release.toml`), `docs/security.md`, `docs/data-schema.md`, `docs/observability.md`, `docs/migrations.md`

- **Existence Check:** all exist (listed this session).
- Rows per `Documentation Updates`.
