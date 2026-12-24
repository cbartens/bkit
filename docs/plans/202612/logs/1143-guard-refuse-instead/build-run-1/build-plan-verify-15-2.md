Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 48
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

- `docs/plans/202612/logs/1143-guard-refuse-instead/build-plan-verify-15-1.md` (CONCERNS, 5 gaps), remediated by `build-plan-gaps-remediate-15-1-log.md` (claims Fixed 5, commit `da9fdd083`).

## Notes

- Mode `Group`: tasks 48 and 49 judged against `build-diff-15-2.md` (base `ac8b6173d`) and the code in the worktree.
- Test-first audit `build-tests-green-15-2.md`: `Enforced: true`, `Verdict: PASS`, 0 gaps, `Unproven: 0`; no `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections.
- Decision record `build-decision-1-7.md` (`bkit decisions answers`): Q1 for task 49 is Fix now, by owner, `assumed: false`. It directs the hard deny and accepts none of the gaps below. `docs/decisions.jsonl` carries `1143-guard-control-files-hard-denied` and the superseded `1143-guard-control-files-shell-writable-accepted` row.
- Tests run in this verify, all passing: `local-asks.test.ts`, `guardrails-tiers.integration.test.ts`, `guardrails-tiers.test.ts` (holds the `LIVE_FILE_PATTERNS` = `EDIT_LIVE_PATTERNS` check) 90/90; `gateguard-parity.integration.test.ts`, `guardrails-parity.integration.test.ts` 481/481.
- Mirrors: `node dist/cli.js check` reports `0 write(s) would occur`, so all five host hooks, the OpenCode plugin and `.bkit/version` match the sources; `scripts/gate/bkit-check-dist.mjs` exits 0. Every gateguard mirror carries `guardContext` and `editControlPath`; every guardrails mirror carries `underControl`, `controlFileWrite` and the `control-file-write` id.
- Round-1 gaps re-checked by probe (fixture-driven, four layouts: `.git` feature worktree, `.git` main checkout, `--separate-git-dir`, bare-clone worktree; parts and rendered Claude hook agree on every case):
  - Gap 1 (Task 48) closed: `git stash push`, `worktree add`, `branch -m`, `checkout -b`, `reset --soft`, `restore --staged`, `rebase -i`, `push`, `push origin production`, `curl`, `wget` asks move; `git reset`, `stash`, `stash drop`, `push origin main`, `push --force-with-lease`, `commit --no-verify` drop. The bare-subcommand drop (`git reset:*`) is what the planned test asserts.
  - Gap 2 closed: every shell write and the Edit, Write and MultiEdit tools are hard-denied in the separate-git-dir and bare-worktree layouts (Edit-tool denies hold on the identical retry; `a.txt` edits are untouched).
  - Gap 3 closed: `rm -rf`/`mv` of `bkit-outbox`, `rm -rf <common>`, `rm -rf <common>/bkit-outbox/*`, `find ... -delete` and `find ... -exec rm` are denied.
  - Gap 4 closed for the named spellings (`"$(git rev-parse --git-common-dir)/..."`, `--path-format=absolute`, backticks, `$D/...`); the `cd` and glob shapes remain (gap 2 below).
  - Gap 5 closed: `test -f`, `[ -f ]`, `awk`, `find` without an action, `cd`, `ls`, `stat`, `sed -n p`, `cat`, `tail`, `head`, `grep`, `wc`, `jq`, `diff`, `cp` out return no deny.
- No regression in the listed write forms: `rm` (plain, quoted, `--`), `: >`, `>`, `>>`, `>|`, `1>`, `&>`, `tee`/`tee -a`, `sed -i`/`-i.bak`/`--in-place`, `mv`, `cp` onto, `cp -t`, `rsync`, `ln -sf`, `install`, `dd of=`, `truncate`, `chmod`, `perl -i`, `python3 -c`, `node -e`, `bash -c`, `sh -c`, `xargs rm <path>`, `env`/`env -u`/`command`/`nohup`/`time`/`/bin/rm`, relative paths, `cd` or `pushd` then a write, subshell `cd`, chained `;`/`&&`/`||` are all `deny/hard:control-file-write`. The one regression is the stdin-fed `xargs` form (gap 1 below).
- Unknown programs: `myprog <retries.jsonl>` was denied at `5e0fd56dd` and is not now, because the rule now names writer programs instead of reader programs (the round-1 gap 5 remedy). The DONE WHEN names a delete, a truncate, a redirect, `sed -i`, `tee`, `mv`, `cp` onto and the Write and Edit tools; every one is covered, so this does not break it. Not logged.
- DONE WHEN wording "through the shared live-file list": the remediation removed the `.git` control pattern from `LIVE_FILE_PATTERNS` and `EDIT_LIVE_PATTERNS` (the two lists stay equal) and matches the resolved common dir in `underControl` (`guardrails-tiers.js:1112`) and `editControlPath` (`gateguard-engine.js:418`), as the round-1 gap 2 remedy required. No second pattern list exists, which is the clause's stated purpose, so this is judged met; the two matchers have no equality test, only shared integration cases.
- In-process writers: `refuseAndRetry` (the hook's own retry append) and `writeActiveMarker` still write; the real manage marker writer belongs to #1073 and does not exist yet. `guardrails-context.js` is unchanged since `ac8b6173d`; `docs/security.md:276` names the deny.
- Out of scope, proposed separately: the descriptor-redirect miss in gap 3 also lets `echo x 2> docs/decisions.jsonl` past the ledger deny and, by the same code, the live-file deny; recorded in `docs/failures.jsonl` as `shell-guard-ignores-numbered-descriptor-redirect-targets`.

## Identified Gaps Log

Gaps: 3
TASK 49: regression in `commandWrites` (`.bkit/core/hooks/guardrails-tiers.js:1168`): an `xargs` writer fed its paths on stdin is no longer denied; `echo <common>/bkit-outbox/manage/1100-parent/active | xargs rm` and `echo <common>/bkit-outbox/guard/retries.jsonl | xargs truncate -s 0` were `deny/hard:control-file-write` at `5e0fd56dd` and now return no verdict (parts and rendered `.claude/hooks/bkit-guardrails.cjs`, all four probed layouts), as do `find <common>/bkit-outbox -name active | xargs rm` and `ls <common>/bkit-outbox/manage/*/active | xargs rm -f`; `xargs` only checks its own operands and the inner command's, so the control path in the earlier pipeline stage is never seen; treat an `xargs` running a writer (or `find -print*` piped into one) as a control write when any stage of the same pipeline names a control path, and add the piped form to the integration test — Fixable: true
TASK 49: the `<git-common>` substitution spelling still evades the deny in two shapes: a `cd` into it (`cd "$(git rev-parse --git-common-dir)/bkit-outbox/guard" && rm retries.jsonl`, `cd $(git rev-parse --git-common-dir) && rm -rf bkit-outbox`, `D=$(git rev-parse --git-common-dir); cd $D/bkit-outbox/guard && rm retries.jsonl`), because `controlFileWrite` keeps the old cwd when `controlPath` returns null for a `$` word; and a glob or prefix in place of the folder name (`rm "$(git rev-parse --git-common-dir)"/bkit-outbox/*/active`, `rm -rf "$(git rev-parse --git-common-dir)"/bkit-*`), because the unresolved-word test `CONTROL_TAIL` / `CONTROL_PARENT_TAIL` has no glob case while the literal-path `underControl` has one; all return no verdict in all four layouts, while the literal-path forms are denied; treat a `cd` to an unresolved word that names `bkit-outbox` (or the bare substitution of the common dir) as entering the control area for later relative writes, and give the unresolved test the same glob cases as `underControl` — Fixable: true
TASK 49: a redirect on a numbered descriptor other than 1 truncates a control file with no verdict: `echo x 2> <common>/bkit-outbox/guard/retries.jsonl`, `ls nope 2><retries.jsonl>`, `echo x 2>> <retries.jsonl>`, `exec 3><retries.jsonl>` and `echo x 3><retries.jsonl>` all return none, against the DONE WHEN's "a redirect"; `.bkit/core/hooks/shell-lex.js:496` marks every non-stdout descriptor redirect `ignore`, so its target never reaches `cmd.redirects` (the same miss lets `2> docs/decisions.jsonl` past the ledger deny); record the targets of numbered `>` / `>>` redirects (not `&N` duplications) for the control-file check — Fixable: true
