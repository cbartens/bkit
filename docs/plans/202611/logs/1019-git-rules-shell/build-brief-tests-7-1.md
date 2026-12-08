# Brief: group 7 — Challenge round 2 findings (tests)

Plan: Shell Guard Asks On Every Git Reset, Git Stash And Plain Git Push Implementation Plan

## Why and what

### Context & Goals

The shell guard must agree with `.agents/rules.md` § Git, CI & Merges (`Destructive git`, `Other parallel agents`, `Pushes`). The owner's answers (issue comment of 2026-11-17, decision row `1019-shell-guard-asks-on-every-reset-stash-and-plain-push`) win over the issue body: the guard moves, not the rule. It asks on every `git reset`, every `git stash` and every `git push` that the deny tier does not refuse, on all five hosts. On Codex an ask blocks the command once, then the identical retry passes. The guard's message names `.agents/rules.md` § Git, CI & Merges instead of a "PROHIBITED list" that does not exist.

**Related Issues:**

- #1019 — Shell guard: git rules and the guard disagree (this plan)
- #1012 — Project Goals audit, findings C3 and C4 (source)
- #1006 — one source for the deny, ask and secret rules (out of scope: the lists are not moved or merged)
- #985 — settings merge cannot take back a permission bkit shipped (the retired list this plan extends)

**Decisions this plan makes (owner can overrule):**

- "Every `git push`" means every push the deny tier does not refuse, `--force-with-lease` included, because `.agents/rules.md` says ALWAYS ask before a push. The shipped Claude allow row `Bash(git push --force-with-lease:*)` is already inert (Claude evaluates deny, then ask, then allow), so it goes on the retired list. OpenCode's lease row cannot be retired (the list takes `permissions.allow` arrays only), and the settings merge appends consumer-only keys after every template key, so an old consumer file whose `"git push --force-with-lease*": "allow"` is no longer a template key would end up last and win. The template therefore keeps the key `"git push --force-with-lease*"` with the value `"ask"`, placed last: the merge lets the template's value replace the consumer's old `"allow"` and keeps the template's key order. OpenCode's order is then `git push*` ask, the `git push --force` / `-f` deny rows, `git push --force-with-lease*` ask, so a plain `git push --force` still ends on deny. The orchestrator accepted the lease decision on 2026-11-20 on one condition: the force-push deny gets no weaker on any host.
- "Every `git stash`" is literal (accepted by the orchestrator on 2026-11-20): `git stash list` and `git stash show` ask too, and the release-notes entry names it.
- Only the ask tier becomes hold-once on Codex. The secret tier (`.env` reads) stays advisory there; the issue names only the ask tier.
- Claude and OpenCode do not read the hook ask tier (their drivers never ask). They ask through the permission globs that already exist in `.bkit/shared/.claude/settings.json` and `.bkit/shared/.opencode/opencode.json`; the new cases extend those two existing lists. Cursor and Antigravity ask natively from the same tier, so they need no per-host change.
- The Codex block returns a new verdict `hold` for the first call of an ask-tier command. The old Codex driver turns every non-deny verdict into advisory context, so it would let a held command run. That is why the owner-approved migration replaces an unedited old driver and warns about an edited one.
- The Codex template includes the existing `antigravity-hook.js` part for `adviseOnceDelivery`; no second copy of the hold-once code is written.

**`.bkit/instructions.md` (settled 2026-11-20):** the orchestrator lifted its ban for the generated copies only: the `## Hook Text` entry `guardrails-ask`, the `## Permissions` groups (`ask-destructive-git`, the OpenCode rows) and the rule carrier line for `ask-destructive-git`. TASK 5 runs the no-flag check first and runs `pnpm instructions:sync` only when the report lists exactly those copies. The sync must change no file under `.bkit/core/workflows/` or `.bkit/core/prompts/` and no hand-written line of `.bkit/instructions.md` (§ Clauses, rule carry lines, `- drift:` cites); another change edits four such lines, so the diff of that file stays inside the generated blocks.

**What the change removes:** the note-only delivery of an ask on Codex (`additionalContext` for the ask tier), the message text "It is on the PROHIBITED list in every bkit workflow", the narrower `reset --hard` and `stash drop` / `stash clear` ask cases, the Claude allow row `Bash(git push --force-with-lease:*)` and the OpenCode `git push --force-with-lease*` allow row, and the two raw-push hints in the pre-push hook.

**Release notes:** no file collects 6.3.0 notes (`CHANGELOG.md` has no `[6.3.0]` section), so the final message carries this exact entry: "The shell guard now asks before every `git reset`, every `git stash` and every plain `git push` outside a workflow, on every host (Claude Code, Cursor, OpenCode, Codex, Antigravity). Codex cannot prompt, so it blocks the command once and runs the identical retry. Workflow pushes go through `bkit branches push` and do not ask. This includes `git stash list` and `git stash show`, not only the destructive stash forms, and a `git push --force-with-lease` also asks; a plain `git push --force` stays denied. Run `bkit upgrade`: an unedited Codex `bkit-guardrails.cjs` driver is replaced, an edited one is kept with a printed fix, and the old Claude `git push --force-with-lease` allow row is removed."

### Narrative

An agent that runs `git reset`, `git stash` or a plain `git push` on any host is stopped for the human's approval (on Codex, stopped once), while `bkit branches push` runs untouched and a force push stays denied.

### Success Criteria

- Each of the five hosts asks (Codex: holds once) on every `git reset`, `git stash` and non-denied `git push`.
- Every command form the workflows use for `bkit branches push` stays allowed on all five hosts.
- The force-push deny is unchanged on all five hosts.
- The guard's message names `.agents/rules.md` § Git, CI & Merges.
- The pre-push hook never tells an agent to run a raw `git push`; an unedited old Codex driver is replaced and an edited one is warned about.

## Where it fits

- Group 1: Pre-push hints stop telling agents to push raw — done
  - TASK 1: Change the raw `git push` hints in the pre-push template and this repository's adopted copy — done
- Group 2: One ask tier, the message and Codex hold-once — done
  - TASK 2: Ask on every reset, stash and non-denied push on all five hosts, with the force deny unchanged — done
  - TASK 3: Make the guard's message name `.agents/rules.md` § Git, CI & Merges — done
  - TASK 4: Deliver the ask tier on Codex as hold-once — done
  - TASK 5: Regenerate the instruction index and re-render the host mirrors — done
- Group 3: Migration, ledger, docs and final build — done
  - TASK 6: Migrate old installs: replace an unedited Codex driver, warn on an edited one, retire the lease allow row — done
  - TASK 7: Correct the decision row and bring the docs in line — done
  - TASK 8: Final build, mirror re-render and ceiling check — done
- Group 4: Planned tests the build took over — done
  - TASK 9: Take over `an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command` from TASK 6 — done
- Group 5: Challenge round 1 findings — done
  - TASK 10: Placing `"git push --force-with-lease*": "ask"` last in OpenCode `permission.bash` downgrades force-push combinations (`--force`, `-f`, `+refspec`) from `deny` to `ask` — done
  - TASK 11: Codex hold-once retry key omits `cwd`, so an abandoned hold in one repo or worktree lets the first call of the same command run unheld in a different directory — done
- Group 6: Planned tests the build took over — done
  - TASK 12: Take over `the rendered config ends on ask for a plain push, deny for a force push and ask for a lease push` from TASK 2 — done
  - TASK 13: Take over `an old consumer config holding the lease allow value gives the same three verdicts after the merge` from TASK 2 — done
- Group 7: Challenge round 2 findings — this group
  - TASK 14: `git --attr-source <tree-ish>` bypasses `parseGit`, letting force-pushes and every newly guarded `git reset`, `git stash` and `git push` run unblocked (`allow`) across all parsed guardrails hooks — open

## The work

<!-- bkit:task 14 start -->
- [ ] **TASK 14:** `git --attr-source <tree-ish>` bypasses `parseGit`, letting force-pushes and every newly guarded `git reset`, `git stash` and `git push` run unblocked (`allow`) across all parsed guardrails hooks
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-deny.js:11` · **Round:** 2
  - **DONE WHEN:** `GIT_GLOBAL_VALUE_OPTS` in `.bkit/core/hooks/guardrails-deny.js` includes `"--attr-source"` (the documented Git global option that consumes the following `<tree-ish>` word, verified on Git 2.56.0) and all five rendered guardrails mirrors (`.cursor/hooks/bkit-guardrails.cjs`, `.codex/hooks/bkit-guardrails.cjs`, `.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.claude/hooks/bkit-guardrails.cjs`, `.opencode/plugin/bkit-guardrails.js`) are regenerated via `bkit upgrade`, so `git --attr-source HEAD push --force origin dev` (including behind `env -u FOO`) returns `deny` on all five hooks and `git --attr-source HEAD push origin dev`, `git --attr-source HEAD reset --soft HEAD~1`, and `git --attr-source HEAD stash list` return `ask` (Codex: hold) on Cursor, Codex and Antigravity (matching `docs/security.md` § Input validation and `.bkit/core/.bkit/providers.md` § Permissions / auto-approve)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `blocks force-push and asks on git reset, git stash and git push after space-separated --attr-source` fails on `git --attr-source HEAD push --force origin dev` returning `"allow"` instead of `"deny"`, and `git --attr-source HEAD push origin dev`, `git --attr-source HEAD reset --soft HEAD~1`, and `git --attr-source HEAD stash list` returning `"allow"` instead of `"ask"`
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `env-wrapped git --attr-source force-push stays denied on all five hooks` fails on `env -u FOO git --attr-source HEAD push --force origin dev` returning `"allow"` instead of `"deny"` across Claude, OpenCode, Codex, Cursor, and Antigravity
<!-- bkit:task 14 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| the Cursor hook asks on reset, stash and push in global-option and wrapped forms, and allows a commit message naming push | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 2 |
| the ask advice on Codex, Cursor and Antigravity names that section and no PROHIBITED list | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| the Codex hook holds an ask-tier command once with the advice and lets the identical retry pass | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 4 |
| after a retry passes, a different ask-tier command is held again on Codex | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 4 |
| the Codex hook still denies a force push on every call | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 4 |
| the Codex hook keeps an `.env` read advisory | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 4 |
| holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| blocks force-push and asks on git reset, git stash and git push after space-separated --attr-source | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 14 |
| env-wrapped git --attr-source force-push stays denied on all five hooks | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 14 |
