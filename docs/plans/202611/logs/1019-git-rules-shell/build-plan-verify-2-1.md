Verdict: FAIL
Failures: 1
Fixable: false
Tasks: 3, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Judged against `build-diff-2-1.md` (changes since `06891a1c4`) and the brief's `Deviations` (orchestrator answer of 2026-11-20). No decision records, earlier verify reports or remediation logs were supplied.
- TASK 2 left off `Tasks`: its `DONE WHEN` holds (the tests pass per `build-tests-green-2-1.md`; no force-deny test deleted or loosened; force push deny, plain push ask, lease push ask on every host), but its `.claude/settings.json` UPDATE field and the plan's first Edge Cases row are unmet for the global-option form (see the gap). Checked with a script that reuses the test's Claude and OpenCode matchers on the template files: `git commit -m "docs: push it"` is allow on both, `git -C ../x commit -m "docs: push the button"` and `git -C ../x log --grep stash` are ask on both. No workflow or prompt runs `git -C`, so this hits ad-hoc agent commands only. The existing `git -* push* --force *` deny row already has the same limit for a narrower phrase.
- TASK 3: `composeAdvice` ask text names `.agents/rules.md` § Git, CI & Merges; no hook source or mirror under `.bkit/core/hooks`, `.claude/hooks`, `.codex/hooks`, `.cursor/hooks`, `.opencode/plugin` or `.agents/plugins` contains "PROHIBITED list".
- TASK 4: the Codex template includes `antigravity-hook.js` and `crypto`, `decideShell` returns `hold` via `adviseOnceDelivery("codex-ask", …)`, the driver emits `permissionDecision: "deny"` for `hold`, the secret tier stays `additionalContext`, `noPrompt` is used only by the secret text, and `codexVerdict` reads a hold as `ask`.
- TASK 5: run by this step: `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exit 0 with no report; `pnpm -s bkit:text:ceiling check` prints prompts 83837, workflows 57977; the three instructions test files pass (160 tests); `bkit check` reports no mirror drift; no file under `.bkit/core/workflows/` or `.bkit/core/prompts/` changed; `dist/` has no diff, because no engine `.ts` outside tests changed. The code step hand-wrote the generated blocks instead of running `pnpm instructions:sync` (friction row `1019-generated-instructions-blocks-hand-written-not-synced`). It also removed the `force-push` rule's `- permission:` carrier `applies: allow-force-with-lease` together with the deleted group. That is a carrier line of the kind TASK 5 lets change, not a `- carry:`, § Clauses or `- drift:` line. The hand-written drift cite `permission ask-destructive-git` near line 1302 now undersells the ask tier; it is left for TASK 7.
- The `.claude/settings.json` installed in this repository still holds `Bash(git push --force-with-lease:*)` in `allow`, because the merge keeps it. Claude checks ask before allow, so a lease push still asks. Removing that row is TASK 6 (group 3).
- Test-first audit (`build-tests-green-2-1.md`): Enforced true, 0 gaps. Unproven (no red recorded; the owner answers these at the end of the build): Task 2 index.integration "ASK on `git reset HEAD~1 --soft` …", "ASK on `git stash list` …", "ASK on `git push origin dev` …", "ASK on `git push --force-with-lease origin feat` …"; Task 4 index.integration "ASK on `git push origin dev` …". The friction row `1019-plan-test-names-with-escaped-backticks-read-as-missing` explains why: the plan parser cuts these names at the escaped backtick. Already landed: Task 4 "the Codex hook still denies a force push on every call" and "the Codex hook keeps an .env read advisory". Both pin current behaviour, so no red is due. No Taken over, Changed by a code step or Updated tests sections.
- The BLOCKED line in `build-plan-tasks-2-log.md` concerns existing permissions-parity rows that the code step changed from allow to ask, a task fixing the tests it broke. It does not satisfy or block any `DONE WHEN`.

## Identified Gaps Log

TASK 2: `.bkit/shared/.claude/settings.json` + `.bkit/shared/.opencode/opencode.json` — edge case unmet: the new global-option ask globs (Claude `Bash(git -* push *)`, `Bash(git -* reset *)`, `Bash(git -* stash *)`; OpenCode `git -* push*`, `git -* reset*`, `git -* stash*`) ask on a word inside a commit message or `git log --grep` text after a git global option (`git -C ../x commit -m "docs: push the button"`, `git -C ../x commit -m "fix: reset the counter"`, `git -C ../x log --grep stash` all end on ask on both hosts), against the plan Edge Cases row "A commit message or `git log --grep` text containing the word `push` -> No ask" and the TASK 2 UPDATE "also after a git global option, never matching a word inside a commit message"; a glob cannot tell the subcommand slot from message text, so closing it needs an owner choice (accept the over-ask after a global option and amend the edge case, drop the global-option rows, or ask from a hook on Claude/OpenCode) — Fixable: false
