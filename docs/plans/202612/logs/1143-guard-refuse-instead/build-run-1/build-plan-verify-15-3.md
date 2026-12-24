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

- `build-plan-verify-15-1.md` (CONCERNS, 5 gaps), remediated by `build-plan-gaps-remediate-15-1-log.md` (commit `da9fdd083`).
- `build-plan-verify-15-2.md` (CONCERNS, 3 gaps: piped `xargs`, `$(git rev-parse --git-common-dir)` cd and glob shapes, numbered-descriptor redirects), remediated by `build-plan-gaps-remediate-15-2-log.md` (Fixed 3, commit `0cbfedd13`; its CONCERNS verdict was only the stale host mirrors, which are now regenerated).

## Notes

- Mode `Group`: tasks 48 and 49 judged against `build-diff-15-3.md` (base `ac8b6173d`), with the attempt-3 delta read as `git diff bc676225f HEAD`.
- Test-first audit `build-tests-green-15-3.md`: `Enforced: true`, `Verdict: PASS`, 0 gaps, `Unproven: 0`; no `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections. The round-2 test changes are additive (new `it` blocks; the `guardrails-cursor.integration.test.ts` `toEqual` gains `fdRedirects: []` and `piped: false`).
- Decision record `build-decision-1-7.md` (`bkit decisions answers`): Q1 for task 49 is Fix now, by owner, `assumed: false`; it accepts none of the gaps below. `build-decision-1-9.md` (Q2-Q4, recommended B) was settled headless as Try again, so it accepts nothing either.
- Task 48 satisfied: `local-asks.ts` is unchanged since attempt 2; the planned test passes, and a `dist/install/local-asks.js` probe drops only `git reset`, `stash`, `stash drop`, `push origin main`, `push --force-with-lease` and `commit --no-verify`, and moves `push origin production`, `curl`, `wget` and the other recoverable git asks.
- Task 49 not ticked: the three round-2 gaps are closed, but the `cd` fix brings a new false-deny regression (gap 1) and two spellings are still open (gaps 2, 3).
- Round-2 gaps re-probed (fixtures and runner in `/private/tmp/claude-501/-Users-christian-Documents-GitHub-bkit/6ee6e02c-45e4-467f-800a-583f8d5a30a3/scratchpad/verify15-3/`; four layouts: `.git` feature worktree, `.git` main checkout, `--separate-git-dir`, bare-clone worktree; the parts and rendered `.claude/hooks/bkit-guardrails.cjs` agree on every case):
  - Piped `xargs`: closed. `echo <M> | xargs rm`, `echo <R> | xargs truncate -s 0`, `find ... | xargs rm`, `-print0 | xargs -0 rm`, `ls .../*/active | xargs rm -f`, `xargs -I{} rm {}`, `xargs -n1`, `env xargs`, `xargs sh -c`, a three-stage pipe and a `sed`-built path piped to `xargs rm` are all `deny/hard:control-file-write`.
  - `cd` and glob shapes: closed for every named form (`cd "$(...)/bkit-outbox/guard" && rm`, `cd $(...) && rm -rf bkit-outbox`, `D=...; cd $D/...`, `pushd`, backticks, `--path-format=absolute`, `/bkit-outbox/*/active`, `/bkit-*`, `/bkit-out*`, `?uard`, `[gm]*`). Gaps 1 and 2 below are what remains.
  - Numbered redirects: closed. `2>`, `2>>`, `2>|`, `3>`, `9>`, `exec 2>`, `exec 3>`, `exec 4>>`, `{ ...; } 2>` and `(...) 2>` onto a control file are a hard control-file deny; `2>`, `3>` and `2>>` onto a ledger give `ledger-write`, and onto `.claude/settings.json` or a hook give `live-file-write`.
- No regression in the earlier denies: the attempt-2 regression set (87 cases x 4 layouts) gives the same verdict as at attempt 2, apart from three spellings that are now denied. Reads (`cat`, `tail`, `head`, `grep`, `wc`, `jq`, `stat`, `ls`, `test -f`, `[ -f ]`, `awk`, `sed -n p`, `diff`, `find` without an action, a bare `cd`) stay allowed, and so do `xargs` readers of control files (`| xargs cat`, `| xargs echo`, `xargs -I{} cat {}`).
- Edit tool: Edit, Write and MultiEdit on the marker, `retries.jsonl` and `rollup.json` give `deny` on the first call and on the identical retry in all four layouts. `a.txt` stays untouched.
- `fdRedirects` and `piped` consumers: cursor edit-advice (`shellEditTargets`) still reads only `redirects`, so `echo x 2> src/err.ts` stays silent. The ledger and live-file denies read `fdRedirects`. Spot checks that stay allowed: `pnpm test 2>&1 | tail -n 40`, `git log --oneline -5 2>/dev/null`, `node script.js 2> tmp/err.log`, `2>> tmp/err.log`, `make 2>build.err >build.out`, `cmd >out.txt 2>&1`, `exec 3>&1`, `git ls-files '*.ts' | xargs wc -l`, `find . -name '*.orig' | xargs rm -f`, `ls *.tmp | xargs rm`, `echo a.txt | xargs rm`, `rm -rf "$TMPDIR"/bkit-test-*`, `cd "$(git rev-parse --show-toplevel)" && rm -rf node_modules`. `git diff --name-only | xargs prettier --write` and `xargs sed -i` give only the edit advisory, as before.
- In-process writers: `refuseAndRetry` (the hook's own retry append) and `writeActiveMarker` still write. Both are asserted in `guardrails-tiers.integration.test.ts` (`context › a shell delete of a manage active marker is a hard deny`, `retry log › a shell truncate of retries.jsonl is a hard deny`).
- `LIVE_FILE_PATTERNS` = `EDIT_LIVE_PATTERNS`: the equality test in `guardrails-tiers.test.ts` passes.
- Tests run in this verify, all passing: `local-asks.test.ts`, `guardrails-tiers.integration.test.ts`, `guardrails-tiers.test.ts` and `guardrails-cursor.integration.test.ts` 222/222; `guardrails-parity.integration.test.ts`, `gateguard-parity.integration.test.ts` and `readguard-parity.integration.test.ts` 620/620.
- Mirrors and `dist/`: `node dist/cli.js check` reports `0 write(s) would occur`, and `node scripts/gate/bkit-check-dist.mjs` exits 0.
- The evasion surface is open-ended (any spelling that names the common dir only at run time). Each gap below is one concrete shape an agent reaches for. If more rounds stop paying off, the owner can accept the remaining unresolved-word spellings through a decision.

## Identified Gaps Log

Gaps: 3
TASK 49: regression from the round-2 `cd` fix: `cdEntersControl` (`.bkit/core/hooks/guardrails-tiers.js`, called from `controlFileWrite`) marks any `cd` to a word that is only a substitution or variable as entering the control area whenever an earlier command in the same line runs `git ... --git-common-dir`, so ordinary relative writes become a hard `control-file-write` deny with no retry; `cd "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")" && rm -f stale.lock` (cd to the main checkout), `... && echo x > tmp/out.txt`, `MAIN="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")"; cd "$MAIN" && mv a.txt b.txt`, `BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"; cd "$WT" && "$BKIT" repo info > out.txt` (the `{BKIT}` spelling every workflow uses), `D=$(git rev-parse --git-common-dir); cd "$HOME" && rm -f stale.txt` and `cd "$(git rev-parse --path-format=absolute --git-common-dir)" && rm -f gc.log` are all `deny/hard:control-file-write` in parts and rendered `.claude/hooks/bkit-guardrails.cjs`, all four layouts, and none at `bc676225f`; set `inControl` only when the `cd` word is itself the common-dir substitution (`$(git rev-parse [--path-format=absolute] --git-common-dir)`, optionally with a trailing `/`) or a variable assigned exactly that substitution earlier in the line, never through `dirname` or an unrelated `$VAR`, and add these look-alikes to the allowed list of the integration test — Fixable: true
TASK 49: the unresolved-word glob check still misses a glob directly under the common dir: `rm -rf "$(git rev-parse --git-common-dir)"/*`, `rm -rf "$(git rev-parse --git-common-dir)/"*`, `rm -rf "$(git rev-parse --git-common-dir)"/b*` and `D=$(git rev-parse --git-common-dir); rm -rf "$D"/*` return no verdict (all four layouts, parts and rendered hook) and delete `bkit-outbox` with the rest of the git dir, while the literal `rm -rf <common>/*` is denied by `underControl`; the round-2 remedy asked for the same glob cases as `underControl`, but `unresolvedNamesControl` matches only `bkit-outbox/<glob>` and `bkit`-prefix globs; treat a removal whose word is the common-dir substitution (or a variable holding it) followed by a glob segment that can match `bkit-outbox` (`*`, `b*`, `?*`, `[b]*`) as a control write, and add these forms to the integration test — Fixable: true
TASK 49: an `xargs` replace-string fed the common dir on stdin evades the deny: `git rev-parse --git-common-dir | xargs -I{} rm {}/bkit-outbox/guard/retries.jsonl` and `git rev-parse --git-common-dir | xargs -I% rm -rf %/bkit-outbox` return no verdict (all four layouts, parts and rendered hook; the first was also none at `bc676225f`), because the operand `{}/bkit-outbox/...` holds no `$` so it is judged as a literal path relative to the cwd, and the earlier pipe stage names no control path; treat an operand containing the `xargs -I` replace string as unresolved (so `unresolvedNamesControl` judges it), and add the piped form to the integration test — Fixable: true
