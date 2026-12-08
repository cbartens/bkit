# Brief: group 5 — Challenge round 1 findings (tests)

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
- Group 5: Challenge round 1 findings — this group
  - TASK 10: Placing `"git push --force-with-lease*": "ask"` last in OpenCode `permission.bash` downgrades force-push combinations (`--force`, `-f`, `+refspec`) from `deny` to `ask` — open
  - TASK 11: Codex hold-once retry key omits `cwd`, so an abandoned hold in one repo or worktree lets the first call of the same command run unheld in a different directory — open

## The work

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** Placing `"git push --force-with-lease*": "ask"` last in OpenCode `permission.bash` downgrades force-push combinations (`--force`, `-f`, `+refspec`) from `deny` to `ask`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/shared/.opencode/opencode.json:108` · **Round:** 1
  - **DONE WHEN:** `"git push --force-with-lease*": "ask"` sits immediately after `"git push --force*"` / `"git push -f*"` and before the anywhere-force deny rows (`"git push --force *"`, `"git push * --force"`, `"git push * -f*"`, `"git push * +*"`, short-cluster `-*f*`) in `.bkit/shared/.opencode/opencode.json` (and mirrors / `.bkit/instructions.md`), so plain and lease pushes end on `"ask"` while `git push --force-with-lease --force origin main`, `git push --force-with-lease -f origin main`, `git push --force-with-lease origin +main`, `git push --force-with-lease -vf origin main`, and `git push --force-with-lease origin dev --force` all end on `"deny"` both before and after merging an old consumer config; the two key-order assertions in `opencode.integration.test.ts` match that placement
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `force-push flags combined with --force-with-lease stay denied in permission.bash` fails on `git push --force-with-lease --force origin main`, `git push --force-with-lease -f origin main`, and `git push --force-with-lease origin +main` ending on `"ask"` instead of `"deny"` because `"git push --force-with-lease*"` sits after the anywhere-force deny rows
<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->
- [ ] **TASK 11:** Codex hold-once retry key omits `cwd`, so an abandoned hold in one repo or worktree lets the first call of the same command run unheld in a different directory
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs:85` · **Round:** 1
  - **DONE WHEN:** `decideShell` in `.bkit/core/.codex/hooks/bkit-guardrails.cjs` (and its `.codex/hooks/bkit-guardrails.cjs` mirror) includes `ctx?.cwd || ""` in the `adviseOnceDelivery` signature (e.g. `JSON.stringify([v.tier, ctx && ctx.cwd ? ctx.cwd : "", c])`), so holding an ask-tier command in one `cwd` only authorizes an identical retry in that same `cwd` and holds the first call in any other `cwd`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex` fails on the first `git reset --hard` call in a second `cwd` returning empty stdout (allow) after an abandoned hold of `git reset --hard` in the first `cwd` in the same session
<!-- bkit:task 11 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| the rendered OpenCode config ends on ask for `git push`, deny for `git push --force` / `-f` and ask for `git push --force-with-lease` | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 2 |
| an old consumer OpenCode config holding the lease `allow` value, merged with the template, gives the same three verdicts | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 2 |
| the ask advice on Codex, Cursor and Antigravity names that section and no PROHIBITED list | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| the Codex hook holds an ask-tier command once with the advice and lets the identical retry pass | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 4 |
| after a retry passes, a different ask-tier command is held again on Codex | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 4 |
| the Codex hook still denies a force push on every call | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 4 |
| the Codex hook keeps an `.env` read advisory | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 4 |
| force-push flags combined with --force-with-lease stay denied in permission.bash | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 10 |
| holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
