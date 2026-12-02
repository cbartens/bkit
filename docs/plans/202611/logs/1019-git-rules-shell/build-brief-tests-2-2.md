# Brief: group 2 — One ask tier, the message and Codex hold-once (tests)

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
- Group 2: One ask tier, the message and Codex hold-once — this group
  - TASK 2: Ask on every reset, stash and non-denied push on all five hosts, with the force deny unchanged — open
  - TASK 3: Make the guard's message name `.agents/rules.md` § Git, CI & Merges — done
  - TASK 4: Deliver the ask tier on Codex as hold-once — open
  - TASK 5: Regenerate the instruction index and re-render the host mirrors — done
- Group 3: Migration, ledger, docs and final build — next
  - TASK 6: Migrate old installs: replace an unedited Codex driver, warn on an edited one, retire the lease allow row — open
  - TASK 7: Correct the decision row and bring the docs in line — open
  - TASK 8: Final build, mirror re-render and ceiling check — open

## The work

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Ask on every reset, stash and non-denied push on all five hosts, with the force deny unchanged
  - **READ:** `docs/security.md`: § Shell Injection, the guard's trust limits
  - **READ:** `docs/testing.md`: the `index.integration.test.ts` and `guardrails-cursor` rows
  - **UPDATE:** `gitAskRule` in `.bkit/core/hooks/guardrails-tiers.js`: `reset` and `stash` ask in every form, a `push` case asks, labels `git reset`, `git stash`, `git push`; the deny tier still runs first
  - **UPDATE:** `.bkit/shared/.claude/settings.json`: `permissions.ask` gets reset, stash and push globs (also after a git global option, never matching a word inside a commit message); the lease allow row is removed from `permissions.allow`; the `git push --force` deny rows stay
  - **UPDATE:** `.bkit/shared/.opencode/opencode.json`: `permission.bash` gets a `git push*` ask row before the force deny rows, reset and stash ask rows, and the key `git push --force-with-lease*` becomes `ask`, placed last (last match wins)
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: rows for soft reset, stash, plain push, lease push and the workflow forms; the old `allow` rows for them change to `ask`; the force-push deny rows are kept as they are
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: the all-hosts table rows `git push origin dev` and `git push --force-with-lease origin feat/x` become prompted
  - **UPDATE:** `.bkit/core/engine/install/modules/opencode.integration.test.ts`: the assertions on the lease `allow` value and on key order match the new rows (`ask`, still after the force deny)
  - **READ:** `deepMergeJson` in `.bkit/core/engine/install/write.ts`: template keys keep template order and replace consumer values; consumer-only keys land after them
  - **DONE WHEN:** the tests below pass, no test of the force deny is deleted or loosened, and on every host `git push --force origin dev` is deny, `git push origin dev` is ask and `git push --force-with-lease origin dev` is ask
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `ASK on \`git reset HEAD~1 --soft\` (a soft reset moves another agent's work) — all five hosts` fails on the soft reset still being allowed
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `ASK on \`git stash list\` (every stash form asks) — all five hosts` fails on the stash being allowed
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `ASK on \`git push origin dev\` (a plain push needs the human's approval) — all five hosts` fails on the push being allowed
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `ASK on \`git push --force-with-lease origin feat\` (a lease push is still a push) — all five hosts` fails on the lease push being allowed
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `a force push stays denied while a plain push and a lease push ask — all five hosts` fails on the plain and lease pushes being allowed
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `Cursor and Antigravity ask on reset, stash and push in their own payload forms` fails on both hosts allowing the three commands
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `workflow forms of bkit branches push stay allowed on all five hosts while a raw git push asks` fails on the raw push in the same table being allowed
    - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `asks on git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push` fails on the Cursor hook returning allow for the reset
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `the rendered config ends on ask for a plain push, deny for a force push and ask for a lease push` fails on the lease push ending on allow
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `an old consumer config holding the lease allow value gives the same three verdicts after the merge` fails on the lease push still ending on "allow"

<!-- bkit:task 2 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Deliver the ask tier on Codex as hold-once
  - **DEPENDS ON:** 3
  - **READ:** `docs/security.md`: § Shell-Edit Inspection (GateGuard hooks), the fail-open contract
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs`: the block includes the `antigravity-hook.js` part and `crypto`, `decideShell` returns `hold` for the first ask-tier call and nothing for the identical retry, the driver emits `permissionDecision: "deny"` for `hold` and `deny`, secret stays `additionalContext`, the header comment drops "NO ask"
  - **UPDATE:** `.bkit/core/hooks/antigravity-hook.js`: the header comment names Codex as a user of the hold-once functions; no function changes
  - **UPDATE:** `composeAdvice` in `.bkit/core/hooks/gateguard-engine.js`: the Codex "runs without confirmation" line is kept for the secret tier only
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: `codexVerdict` reads a first-call `hold` as `ask`
  - **DONE WHEN:** the tests below pass and the force-push deny on Codex is unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the Codex hook holds an ask-tier command once with the advice and lets the identical retry pass` fails on the first call printing "additionalContext" and the command running
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `after a retry passes, a different ask-tier command is held again on Codex` fails on the second command being let through without a hold
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the Codex hook still denies a force push on every call` fails on the second force push being let through
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the Codex hook keeps an .env read advisory` fails on the read being denied
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `ASK on \`git push origin dev\` (a plain push needs the human's approval) — all five hosts` fails on the Codex adapter reading the held first call as "deny" — TASK 2's test, taken over because this task changes what the Codex adapter returns

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| a soft `git reset` asks on all five hosts | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| `git stash push` and `git stash list` ask on all five hosts | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| a plain `git push origin dev` asks on all five hosts | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| a `git push --force-with-lease` asks on all five hosts | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| each workflow form of `bkit branches push` stays allowed on all five hosts while a raw push asks | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| the Cursor hook asks on reset, stash and push in global-option and wrapped forms, and allows a commit message naming push | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 2 |
| the rendered OpenCode config ends on ask for `git push`, deny for `git push --force` / `-f` and ask for `git push --force-with-lease` | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 2 |
| an old consumer OpenCode config holding the lease `allow` value, merged with the template, gives the same three verdicts | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 2 |
| a plain push and a lease push ask while a force push stays denied, on all five hosts (Claude deny row against the new ask rows, parsed-command hosts through the deny tier) | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| Cursor and Antigravity ask on reset, stash and push fed in their own payload forms (`{ command }` and `run_command`) | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| the ask advice on Codex, Cursor and Antigravity names that section and no PROHIBITED list | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| the Codex hook holds an ask-tier command once with the advice and lets the identical retry pass | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 4 |
| after a retry passes, a different ask-tier command is held again on Codex | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 4 |
| the Codex hook still denies a force push on every call | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 4 |
| the Codex hook keeps an `.env` read advisory | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 4 |
| the all-hosts table reads a Codex hold as an ask | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 4 |

### Planned tests that already exist

- TASK 2 `.bkit/core/engine/install/modules/index.integration.test.ts` `a force push stays denied while a plain push and a lease push ask — all five hosts` — exists at `.bkit/core/engine/install/modules/index.integration.test.ts:962`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/install/modules/index.integration.test.ts` `Cursor and Antigravity ask on reset, stash and push in their own payload forms` — exists at `.bkit/core/engine/install/modules/index.integration.test.ts:979`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/install/modules/index.integration.test.ts` `workflow forms of bkit branches push stay allowed on all five hosts while a raw git push asks` — exists at `.bkit/core/engine/install/modules/index.integration.test.ts:989`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `asks on git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push` — exists at `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts:49`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/install/modules/opencode.integration.test.ts` `the rendered config ends on ask for a plain push, deny for a force push and ask for a lease push` — exists at `.bkit/core/engine/install/modules/opencode.integration.test.ts:563`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/install/modules/opencode.integration.test.ts` `an old consumer config holding the lease allow value gives the same three verdicts after the merge` — exists at `.bkit/core/engine/install/modules/opencode.integration.test.ts:572`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the Codex hook holds an ask-tier command once with the advice and lets the identical retry pass` — exists at `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:586`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `after a retry passes, a different ask-tier command is held again on Codex` — exists at `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:602`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the Codex hook still denies a force push on every call` — exists at `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:612`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the Codex hook keeps an .env read advisory` — exists at `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:626`; update that test in place: add expectations, never remove or loosen one

### Planned tests taken over from earlier tasks

- TASK 4 `.bkit/core/engine/install/modules/index.integration.test.ts` `ASK on \` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists

## Deviations

Run instructions from the orchestrator brief (tmp/v63/briefs/1019.md, issue-specific lines, verbatim):

Issue-specific lines:

- Cut the worktree from local `dev`. Local `dev` is ahead of `origin/dev` by two commits (`724848c61`, `d38f0e06f`). Do not fetch or push.
- The issue's two open questions are answered. The owner's answers are the issue comment of 2026-11-17 and the decision row `1019-shell-guard-asks-on-every-reset-stash-and-plain-push` in `docs/decisions.jsonl`; they win over the issue body where the two differ:
  - The shell guard moves, not the rule: it asks on every `git reset` and every `git stash`.
  - A plain `git push` outside a workflow asks on every host. On Codex an ask blocks the command once.
  - The migration is approved: an unedited old hook driver file is replaced, an edited one is kept and warned about, and the retired permissions go on the retired list that the build of issue 985 added. It needs a test on the old shape and a row in `docs/migrations.md`.
  - The decision row `claude-sessions-stay-in-accept-edits-with-no-shell-network-ask-row` gets a correcting row with the same key, appended with `bkit ledgers append`.
- Every line number in the issue is stale. Find each place by name (`bkit-guardrails.cjs`, `guardrails-tiers.js`, `gateguard-engine.js`, the hint in the pre-push template that tells an agent to run a raw push).
- One home: new cases go into the existing ask tier that every host's driver reads. Add no second list of commands, no per-host copy of the cases and no new sentence in a workflow or prompt. The rule text in `.agents/rules.md` does not change.
- Host parity is a hard rule (`.agents/rules.md` § Repo Authoring, `Provider parity`): Claude Code, Cursor, OpenCode, Codex and Antigravity each get the nearest equivalent. A host is left out only with a sourced "no equivalent", written where the other host notes live.
- Order inside the change: the hook hints that tell an agent to run a raw `git push` are changed before the `push` case is added (the template under `.bkit/templates/.husky/` and this repository's own adopted copy under `.husky/`, kept byte-identical where they are today). This is the one build that may edit `.husky/*`.
- Workflow pushes go through `bkit branches push` and must not start asking. Prove that with a test for each form the engine uses.
- The force-push deny, which already works on all five hosts, is not touched. No test weakens it.
- The guard's message names `.agents/rules.md` § Git, CI & Merges, and no list that does not exist.
- Tests feed command strings to the hook code in each host's delivery form. No test and no step of yours runs a real `git reset`, `git stash` or `git push` in the main checkout or in your worktree's real branch; use temporary repositories.
- While you build, the shell guard that checks your own commands is the main checkout's installed one, not your worktree's. Do not test your change by running commands "for real" in this session.
- Release notes: the owner wants the change in daily habit named in the 6.3.0 release notes. If the repository has a file where notes for the next release are collected, add the entry there; if it has none, put the exact entry text in your final message.
- Word counts: no workflow or prompt text changes, so `pnpm bkit:text:ceiling check` must still pass at prompts 83,837 and workflows 57,977. Never `raise`.
- Files you must not change: `.bkit/core/engine/commands/workflow/steps.ts`, `tests.ts`, `tasks.ts`, `summary.ts`, `workflows.ts`, `branches.ts`, `prs.ts`, `.bkit/core/engine/commands/land.ts` and their tests (the builds of issues 1051 and 1042 and a helper work on them now); every file under `.bkit/core/workflows/` and `.bkit/core/prompts/`; `.bkit/instructions.md`; `.github/workflows/*`. If the fix cannot be done without one of these, stop and message the orchestrator with what you found.
- Out of scope: issue 1006, "Shell guard: the hook code is the only source of the deny, ask and secret rules" (https://github.com/cbartens/bkit/issues/1006). Do not move or merge the deny, ask and secret lists; only add the cases this issue names.
- Removes: say in your final message what this change removes (expected: the note-only delivery of an ask on Codex, the message about a "PROHIBITED list", and the narrower `reset --hard` and `stash drop` / `stash clear` cases).
- Review leftovers: a low-priority leftover that a review finds and you do not fix is reported to the orchestrator, who files it under milestone v6.4 (owner's rule of 2026-11-19).
- Test slots: you hold one of three. A gate that is red only on timeouts, on the `pnpm pack` test in `release-workflow.integration.test.ts` or on "corepack could not fetch pnpm" in `test-file-script.integration.test.ts` is machine load, not your change: change no file, do not let a fix agent re-run the whole gate, answer the pause with Stop (held handover), release the lock, resume so only the gate runs again, and tell the orchestrator.
- If the host's permission check refuses one of the workflow's own commands, do not retry it and do not try another form of it: stop and tell the orchestrator what was refused. GitHub writes need `unset BKIT_GH_TOKEN` first.
- After each code group's verify passes, send the orchestrator one line: `Build 1019: group <n> done, <commit>`.


Orchestrator answer of 2026-11-20 (newer than the brief lines above; verbatim):

Build 1019 answer from the orchestrator: YES, TASK 5 may regenerate `.bkit/instructions.md`; go on to Step 5. The ban on that file was my own line in the brief (to keep clear of another change), so I lift it for the generated copies only. This is a teammate's answer, not the owner's approval of anything else.

Conditions for the regeneration:
- Run the no-flag check first: `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`. It writes nothing. Run `pnpm instructions:sync` only when the report shows exactly the copies you named (`guardrails-ask`, `ask-destructive-git`, the OpenCode rows, the carrier line) and nothing else.
- The sync must change no file under `.bkit/core/workflows/` or `.bkit/core/prompts/`, and no hand-written line of `.bkit/instructions.md` (§ Clauses, the carry lines of rules, the `- drift:` cites). If it would, stop and tell me what it lists.
- Afterwards `pnpm -s bkit:text:ceiling check` must still print prompts 83837, workflows 57977. Run `instructions-sources.test.ts`, `instructions-coverage.test.ts` and `tools/instructions.test.ts` by file name.
- Another reviewed change waiting to land edits four hand-written lines near the top half of the same file (two rule carry lines and two cites). Keep your diff of that file to the generated blocks so the two merge cleanly.

Your plan decisions:
1. `git push --force-with-lease` also asks, and its allow row is retired: ACCEPTED as my assumption (I will tell the owner; his answer named a plain push, the rule says ALWAYS ask before a push, and no decision row says a lease push must run unasked). One hard condition: the force-push deny must not get weaker on any host. On OpenCode the table is last-match-wins. If the lease row is dropped and a `git push*` ask row is appended after the `git push --force*` deny row, a plain `git push --force` now ends on "ask" instead of "deny". The order has to give: `git push` -> ask, `git push --force` / `-f` / `--force origin dev` -> deny, `git push --force-with-lease` -> ask. Prove all three with a test on the rendered OpenCode config, and again on an old-shape consumer file that still holds `"git push --force-with-lease*": "allow"` (the merge keeps the template's key order, `write.ts` near line 170; show what happens to the consumer's old "allow" value). Do the same three-case test for Claude (deny row vs the new ask rows) and for the parsed-command hosts. The existing tests that expect "allow" for a lease push change to "ask"; no test of the force deny is deleted or loosened.
2. `git stash list` / `git stash show` ask too: ACCEPTED. The owner's words are "every `git stash`"; a simple rule beats a subcommand parser. Name it in the release-notes entry, because it is the part people will notice.
3. Codex hold-once through a `hold` verdict that reuses `adviseOnceDelivery`: ACCEPTED, it is the owner's answer. Test that the identical retry passes and a different command is held again. The Codex secret tier stays as it is.
4. Cursor and Antigravity with no per-host code: fine, but each still gets a test that feeds the three commands in that host's delivery form.

If the tier decision row `guardrail-tiers-parsed-on-script-hosts-globs-on-permission-tables` no longer describes what ships (it says the ask tier is parsed on the script hosts only, and what Codex does with an ask), append a correcting row with the same key through `bkit ledgers append`, as for the other row in the brief.

Everything else in the brief stands: no real `git reset`, `git stash` or `git push` in the main checkout or your branch, temp repositories only; on a permission refusal stop and tell me.
