Verdict: CONCERNS
Failures: 5
Fixable: true
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 15

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Mode `Group`: tasks 48 and 49 judged against `build-diff-15-1.md` (base `ac8b6173d`, 19 files) and the code in the worktree.
- Test-first audit `build-tests-green-15-1.md`: `Enforced: true`, `Verdict: PASS`, 0 gaps; no `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections.
- Decision record `build-decision-1-7.md` (`bkit decisions answers`): Q1 for task 49 is Fix now, by owner, `assumed: false`. It directs the hard deny; it accepts none of the gaps above. `docs/decisions.jsonl` already carries the superseding row `1143-guard-control-files-hard-denied` and the `SUPERSEDED` update of `1143-guard-control-files-shell-writable-accepted`.
- Tests run in this verify, all passing: `.bkit/core/engine/install/local-asks.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` (holds the `LIVE_FILE_PATTERNS` = `EDIT_LIVE_PATTERNS` check) — 85/85; `.bkit/core/engine/tools/instructions-sources.test.ts`, `.bkit/core/engine/tools/instructions.test.ts` — 154/154.
- Probes were run in scratch repos under the session scratchpad, reading cases from a fixture file, through the hook parts and the rendered `.claude/hooks/bkit-guardrails.cjs`, plus a dry run of `dist/install/local-asks.js` `migrateLocalAsks`.
- Task 48 met in part: `Bash(git push origin production:*)`, `Bash(curl ...)`, `Bash(wget:*)`, `Bash(git push:*)` and `Bash(git rebase -i:*)` move; `git reset:*`, `git stash drop:*`, `git push origin main:*`, `git push --force-with-lease:*` and `git commit --no-verify:*` drop. The subcommand set in `LOST_WORK_GIT_SUBS` matches the `lost-work` rows of `SHELL_TIER_TABLE` exactly (reset, clean, checkout, switch, restore, stash, worktree, branch). The gap is that it matches on the subcommand alone. `gitCovered` reads main/master literally and skips only `-C` and `-c`; a different default branch, a bare tag name or other global options make the ask move, not drop. Moving errs toward safety, so this is not logged.
- Task 49 met on a `.git` common dir for the cases the matrix names: `rm`, `: >`, `tee`, `sed -i`, `mv`, `>`, `cp` onto, plus `ln -sf`, `install`, `dd of=`, `truncate`, `python3 -c`, `node -e`, `bash -c`, `sh -c`, `xargs rm`, `env`, `command`, `/bin/rm`, `perl -i`, `chmod`, `>>`, quoted paths, relative paths, and `cd` into the folder then a write. All are `deny/hard:control-file-write` from both the feature worktree and the main checkout. `cat`, `tail`, `jq` and `cp` out stay allowed. The Edit tool gets a hard deny on every call. All five host mirrors and the OpenCode plugin carry the pattern and `controlFileWrite`, and the `.bkit/version` hashes are updated. `guardrails-context.js` is unchanged, so the #1073 marker contract stands. `docs/security.md` § Shell-Edit Inspection (GateGuard hooks), line 276, names the deny. Hook Text entries `gateguard-edit-control-file` and `guardrails-control-file-write` were added to `.bkit/instructions.md`.
- Minor, not logged: `cp -t <common>/bkit-outbox/guard /dev/null` writes a new file into the guard folder unseen, because only `cp`'s last operand is checked. It cannot erase `retries.jsonl`.
- Out of scope, proposed separately: `.bkit/core/.bkit/providers.md:288` lists the hard-deny shell targets without the new control-file deny. Task 49's DONE WHEN names only `docs/security.md`.

## Identified Gaps Log

Gaps: 5
TASK 48: `.bkit/core/engine/install/local-asks.ts` `gitCovered` drops every ask whose git subcommand is in `LOST_WORK_GIT_SUBS`, whatever the rest of the prefix says; a dry run of `migrateLocalAsks` reports `dropped` for `Bash(git stash push:*)`, `Bash(git worktree add:*)`, `Bash(git branch -m:*)`, `Bash(git checkout -b:*)`, `Bash(git reset --soft:*)` and `Bash(git restore --staged:*)`, yet no hard, lost-work or production row in `SHELL_TIER_TABLE` decides any of them (`git-stash-push`, `git-reset`, `git-restore` are refuse-once rows; worktree add, branch -m and checkout -b have no row), while `Bash(git rebase -i:*)` (also refuse-once) is moved; drop a lost-work-subcommand prefix only when it is the bare subcommand or matches a lost-work row's flags or `arg0`, and move the rest — Fixable: true
TASK 49: the control pattern `/^(?:.*\/)?\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/` in `LIVE_FILE_PATTERNS` (`.bkit/core/hooks/guardrails-tiers.js:1059`) and `EDIT_LIVE_PATTERNS` (`.bkit/core/hooks/gateguard-engine.js:388`) assumes the git common dir is named `.git`; in a `--separate-git-dir` checkout (common dir `sep.git`) and a bare-clone worktree (common dir `bare.git`) every probed shell write (`rm`, `: >`, `tee`, `sed -i`, `mv`, `cp`, `truncate`, `dd of=`, `ln -sf`, redirects) to `<git-common>/bkit-outbox/manage/*/active` and `guard/retries.jsonl` gets no verdict, and an Edit-tool write falls to the outside-the-repo refuse-once tier, so the DONE WHEN's `<git-common>` deny is absent there; match against the resolved common dir (`ctx.guard.commonDir`, which `withGuardContext` already sets, and `guardContext` in the edit hook) instead of the literal `.git` name — Fixable: true
TASK 49: a delete or move of the parent folder evades the deny: `rm -rf <common>/bkit-outbox`, `mv <common>/bkit-outbox <common>/old-outbox` and `find <common>/bkit-outbox -name active -delete` return no verdict (parts and the rendered `.claude/hooks/bkit-guardrails.cjs`) in both the feature worktree and the main checkout, and each removes the manage `active` marker and `retries.jsonl`, because `isControlTarget` only accepts paths at or under `bkit-outbox/manage` or `bkit-outbox/guard`; treat a write-type operand that is an ancestor of either folder (`bkit-outbox`, the common dir) as a control-file write — Fixable: true
TASK 49: the natural shell spelling of `<git-common>` evades the deny: `rm "$(git rev-parse --git-common-dir)/bkit-outbox/manage/1100-parent/active"` and `: > "$(git rev-parse --path-format=absolute --git-common-dir)/bkit-outbox/guard/retries.jsonl"` return no verdict, because `controlPath` returns null for any word containing `$` or a backtick; match the literal `/bkit-outbox/manage` or `/bkit-outbox/guard` tail of such a word as a control target — Fixable: true
TASK 49: reads are hard-denied, against the DONE WHEN's "reads stay allowed": `test -f <marker>`, `[ -f <marker> ]`, `awk '{print}' <retries.jsonl>`, `find <common>/bkit-outbox/manage -name active` and `cd <common>/bkit-outbox/guard` all return `deny/hard:control-file-write`, because `controlFileWrite` treats every operand of a program outside the 22-name `CONTROL_READERS` set as a write; add the read-only checks (`test`, `[`, `find` without `-delete`/`-exec`, `awk` without redirects or `-i inplace`, `cd`) or invert the rule to name write programs — Fixable: true
