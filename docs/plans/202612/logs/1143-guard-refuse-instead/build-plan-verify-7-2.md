Verdict: PASS
Failures: 0
Fixable: false
Tasks: 29, 30, 31
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 7

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

`build-plan-verify-7-1.md` (Verdict CONCERNS, 4 Fixable gaps: 2 on TASK 30, 2 on TASK 31; TASK 29 satisfied and ticked). `build-plan-gaps-remediate-7-1-log.md` reports all four fixed; the fix, the prompt-copy sync and the mirror re-render are in commit `01dd82e49`.

## Notes

- Inputs read: `build-brief-7-1.md` (the only Group 7 brief; no `Deviations` section), `build-diff-7-2.md` (3174 lines: the synced prompt copies), `build-plan-tasks-7-log.md`, `build-plan-verify-7-1.md`, `build-plan-gaps-remediate-7-1-log.md`, `build-tests-green-7-2.md`, `.agents/rules.md` from `bkit:end` on, `.agents/docs.md`, decision rows `rules-are-the-base-guard-hooks-add-to-them-never-replace-them` (`docs/decisions.jsonl:929`) and `1143-guard-denies-once-instead-of-asking-manager-reviews` (`:911`, `:916`). `git status` shows no source change in the working tree: the sync the caller expected there is already committed in `01dd82e49`, together with the re-rendered `.bkit/providers.md` and `.bkit/version`. The remediation log says "Not run by design: `instructions:sync`, mirror render", and nothing records who ran them.
- Decision records via `bkit decisions answers`: `build-decision-1-1.md` to `1-5.md` hold only `Verify` "Try again" answers. `build-decision-1-6.md` (owner, 2026-12-04, `assumed: false` on every item) answered Q6-Q8 "Fix now", which became tasks 29-31. No record accepts a gap in this group, and none was needed.
- Test-first audit `build-tests-green-7-2.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. It has no `Taken over`, `Updated tests` or `Already landed` sections, so there is nothing to decide and nothing loosened. All three tasks are `TEST FIRST: n/a`, and no `Derived Test Matrix` row belongs to them.
- TASK 29 still satisfied. `01dd82e49` changes only lines 289, 350 and 541 of `.bkit/core/.bkit/providers.md`, not the OpenCode live-check row. The plan's `[x]` on TASK 29 is the only plan change in that commit.
- Round-1 gap 1 (§ Other parallel agents) is fixed. `.bkit/core/.agents/rules.md:106` and `.agents/rules.md:106` now end "files you did not touch (guards may refuse)." That is 38 words, the same as before. The parenthesis is true for every case the bullet names:
  - A file checkout or restore of another agent's change is a hard deny (`git-checkout-file` and `git-restore-file`, `lost-work`, `guardrails-tiers.js:67-85`, `hitTier` at `:483-491`).
  - A branch switch is refused once only in the main checkout (`onlyIn: "main"`, `:169-186`).
  - Revert and reformat are edits that no shell tier covers.
  - "may" names no single tier, so it states nothing false.
  - It is vague, but the bullet's meaning sits in its NEVER list, which binds whatever a guard does. That fits the decision row: the guard detail is only a note.
- One wording change in the same bullet is worth the owner knowing, though I do not log it as a gap. It dates from round 1 (`40653411d`). The standalone "NEVER `git stash`" clause is gone, and the bullet now forbids only stashing another agent's changes ("NEVER revert, reformat, stash or "clean up" them").
  - This matches owner decision `:916`. That decision lets `stash push` run freely in a feature worktree when nothing would be lost, and lets `git stash list` / `show` run anywhere. The tier table agrees: `git-stash-push` has `cleanup: true` (`guardrails-tiers.js:159-168`), and `git-stash-read` is `allow` (`:116-123`). The old absolute ban contradicts both.
  - The cost: no rule now tells an agent not to `git stash pop` / `apply` an entry that another session pushed onto the stash list, which all worktrees share. The guard's catch-all `git-stash` row (`:199-205`) only refuses that once, and the retry then runs.
  - Whether the rules should ban that is a policy choice that neither the plan nor the decision makes. So it is a proposal for the owner, not a Group 7 gap.
- Round-1 gap 2 (§ Production merge) is fixed. `rules.md:112` now reads "A merge into the production branch (`main`) MUST go through a PR and the owner's explicit confirmation." That is 19 words, the same as the original, and it uses no undefined term. The agent itself keeps the duty to get confirmation, as the decision row requires.
  - § Pushes `:104` ("A `main` push asks the owner.") is unchanged since round 1, which judged it acceptable. It can be read as the guard asking. § Production merge still gives the agent its own duty for anything that lands on `main`, so I log no gap.
- Round-1 gap 3 (`providers.md:350`) is fixed. The line now says the Claude off-allowlist `curl` / `wget` check is "a refused-once deny like the rest", and that only the edit check stays `additionalContext` advice. That matches `classifyShell` (`fetch`, `refuse-once`, `guardrails-tiers.js:1070-1077`) and the Claude driver (`.bkit/core/.claude/hooks/bkit-guardrails.cjs:114-133` denies the first call; `:138` is the advice path).
  - I grepped the whole file case-insensitively for `advis` / `additionalContext` and for `curl` / `wget` / `.env` reads. No line calls an off-allowlist fetch or a shell `.env` read advisory.
  - The remaining "advisory" hits are about GateGuard, ReadGuard, shell-as-edit, the rules-read nudge and install advisories. Antigravity's "denied once with the advisory" (`:543`, `:563`) describes a refusal.
- Round-1 gap 4 (`providers.md:289`, `:541`) is fixed. `ls` is out of the refused-once list. Both lines now say that `ls` / `stat` / `rm` / `mv` naming a key file pass. That matches `NON_READING_HEADS` (`guardrails-tiers.js:507-525`), which `shellSecretRead` skips at `:549`, and the Cursor column.
  - `git rm` / `git add` / `git commit -m` are still refused once: their program is `git`, which is not in `NON_READING_HEADS`, so the key file reaches `secret-read` (`:1041-1050`).
  - Small wording tension at `:289`, not a gap: "a program that does not read it" also describes `ls` / `rm`, and the clause that follows makes them the exception.
- Checks I ran this attempt:
  - `pnpm -s exec tsx .bkit/core/engine/tools/instructions.ts` printed nothing and exited 0.
  - `pnpm -s bkit:text:ceiling check` printed `[bkit:text:ceiling] ok — prompts 79590, workflows 56689`. `scripts/gate/bkit-text-ceiling.json` was last changed in `c57eabda0`, before this build, and has no working-tree change.
  - `pnpm -s test .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-sources.test.ts` reported `Test Files 2 passed (2)`, `Tests 142 passed (142)`.
  - The new parallel-agents text is in all 33 prompt sources, each of their five host copies (`.claude/agents`, `.codex/agents`, `.cursor/agents`, `.opencode/agents`, `.agents/plugins/bkit/agents`) and both `rules.md` files. The new Production merge text is in both `rules.md` files only, because no prompt carries that bullet.
  - `git grep -l` for the original and round-1 texts of both bullets finds only `.bkit/instructions.md` (outside `docs/plans`). That file is the known hit, so the search worked.
  - The `.bkit/instructions.md` entries keep, as retired lines, the round-1 text and the original text of both bullets, byte for byte. Other parallel agents: `:1393` is round 1 and `:1394` is the original. Production merge: `:1517` is round 1 and `:1518` is the original. I compared them against `git grep` output at `40653411d^` and `40653411d`. The § Pushes original stays retired at `:1330`.
  - `diff` of `.bkit/core/.bkit/providers.md` against the rendered `.bkit/providers.md` differs only in the managed marker on line 3.
- Out-of-scope observations carried over from round 1, not logged as gaps (they are not Group 7 tasks):
  - `rules.md:105` § Destructive git (TASK 19) calls `git checkout -- .` / `git restore .` / `git clean` "refused once", but they are a hard deny while work is at risk.
  - `providers.md:289` says private-key content reads are denied "on Codex and OpenCode", but `privateKeyContentRead` runs in the shared `classifyShell` (`guardrails-tiers.js:967`), so every host denies them.
  - `providers.md:338` / `:355` say the OpenCode guardrails plugin omits `guardrails-shell.js`.
  - I wrote no `docs/failures.jsonl` rows, because the caller said to write only this report.
- Process notes:
  - My command `git show 40653411d^:.bkit/instructions.md --output=…` printed the file to stdout and also left an empty file, `tmp/instr-before-g7.md`, which was not created with the Write tool as the caller's rules require. I left it in place.
  - I wrote the scratch pattern file `tmp/verify-7-2-old-parallel.txt` with the Write tool, to keep guarded command text off the Bash command line.
  - No host refused any call.

## Identified Gaps Log

None
