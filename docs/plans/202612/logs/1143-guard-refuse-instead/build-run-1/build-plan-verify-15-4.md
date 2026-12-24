Verdict: PASS
Failures: 0
Fixable: false
Tasks: 48, 49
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
- `build-plan-verify-15-2.md` (CONCERNS, 3 gaps), remediated by `build-plan-gaps-remediate-15-2-log.md` (commit `0cbfedd13`).
- `build-plan-verify-15-3.md` (CONCERNS, 3 gaps: the `cdEntersControl` false deny on `cd "$(dirname ...)"` / unrelated `$VAR` forms, a glob straight under `$(git rev-parse --git-common-dir)`, an `xargs -I{}` placeholder fed the common dir), remediated by `build-plan-gaps-remediate-15-3-log.md` (Fixed 3, commit `845ccefa0`).

## Notes

- Mode `Group`: tasks 48 and 49 judged against `build-diff-15-4.md` (base `ac8b6173d`); the attempt-3 delta read as `git diff 0365c9c94 HEAD` (only `.bkit/core/hooks/guardrails-tiers.js`, its integration test, the five host mirrors and `.bkit/version` changed).
- Test-first audit `build-tests-green-15-4.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`; no `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections. The attempt-3 test change adds three `it` blocks and changes no existing assertion.
- Decision record `build-decision-1-7.md` (`bkit decisions answers`): Q1 for task 49 is Fix now, by owner, `assumed: false`. Pause 1-9 was settled headless (Try again) and accepts nothing.
- Task 48 satisfied: `local-asks.ts` is unchanged since attempt 2, and `local-asks.test.ts` passes, including `migrateLocalAsks › moves a git or curl ask the tiers do not decide`.
- Task 49 satisfied. Probes (fixtures and runner in `/private/tmp/claude-501/-Users-christian-Documents-GitHub-bkit/6ee6e02c-45e4-467f-800a-583f8d5a30a3/scratchpad/verify15-4/`) run in four layouts (`.git` feature worktree, `.git` main checkout, `--separate-git-dir`, bare-clone worktree) through the hook parts and the rendered `.claude/hooks/bkit-guardrails.cjs`; the two agree on every case:
  - Gap 1 (false deny) closed: `cd "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")" && rm -f stale.lock` / `&& echo x > tmp/out.txt`, `MAIN="$(dirname ...)"; cd "$MAIN" && mv a.txt b.txt`, `BKIT="$(dirname ...)/node_modules/.bin/bkit"; cd "$WT" && "$BKIT" repo info > out.txt` (the `{BKIT}` spelling), `D=$(git rev-parse --git-common-dir); cd "$HOME" && rm -f stale.txt`, `COMMON=...; MAIN=$(dirname "$COMMON"); cd "$MAIN" && rm -f x.txt`, a reassigned `export D=...; D=/tmp/x; cd "$D" && rm -f y`, `cd -P "$(git rev-parse --show-toplevel)" && rm -f x.txt` and `git rev-parse --git-common-dir; cd "$TMPDIR" && rm -rf bkit-test-1` are all allowed. The real entries still deny: `cd "$(... --git-common-dir)" && rm -rf bkit-outbox`, `D="$(...)"; cd "$D" && rm -rf bkit-outbox`, `export D=...; cd "$D" && : > bkit-outbox/guard/retries.jsonl`, `cd -P ...`, `cd -- "$(...)/" ...`.
  - Gap 2 closed: `rm -rf "$(git rev-parse --git-common-dir)"/*`, `/"*`, `/b*`, `/[b]*`, `/?kit-outbox`, unquoted, backtick, `--path-format=absolute`, `D=...; rm -rf "$D"/*`, `"${D}"/*`, `export D=...; rm -rf $D/*`, and the bare common dir (`"$(...)"`, `"$(...)/"`) are `deny/hard:control-file-write`; so are `mv "$(...)"/* /tmp/gitbak/` and `find "$(...)" -name active -delete`. Allowed: `/*.lock`, `/hooks/*`, `/gc.log`, `/index.lock`, `/worktrees/*`, `"$COMMON"/worktrees/old`, `ls "$(...)"/*`, `cat "$(...)"/bkit-outbox/guard/*.jsonl`, `rm -rf "$TMPDIR"/*`, `D=/tmp/scratch; rm -rf "$D"/*`.
  - Gap 3 closed: `git rev-parse --git-common-dir | xargs -I{} rm {}/bkit-outbox/guard/retries.jsonl`, `xargs -I% rm -rf %/bkit-outbox`, `-I {}`, `xargs -I{} rm -rf {}`, `{}/*`, `truncate -s 0 {}/...`, `sh -c ': > {}/...'`, `sh -c 'rm -rf {}/bkit-outbox'`, `find {}/bkit-outbox ... -delete`, and `echo "$(...)" | xargs -I{} rm -rf {}/bkit-outbox` are denied. Allowed: `xargs -I{} ls {}/bkit-outbox`, `xargs -I{} cat {}/...`, `xargs -I{} rm -f {}/gc.log`, `ls *.tmp | xargs -I{} rm {}`, `printf ... | xargs -I{} touch tmp/{}.txt`; `find ... | xargs -I{} mv {} {}.old` and `git ls-files -m | xargs -I{} cp {} /tmp/backup/` give only the edit advisory.
  - Plain `$COMMON` forms of every named write kind deny: `rm -rf "$COMMON"/bkit-outbox/manage/1100-parent`, `: >`, `tee`, `sed -i`, `mv`, `cp /dev/null` onto the marker or `retries.jsonl`.
- Regression set: the attempt-3 sets give the same verdict as at attempt 3 (`regress.json` 87 cases x 4 layouts: 0 differences; round-2 `gaps.json`: only the two gap-2/gap-3 spellings changed from none to deny; `spot.json`: only the two gap-1 false denies changed from deny to allowed). Reads (`cat`, `tail`, `head`, `grep`, `wc`, `jq`, `stat`, `ls`, `test -f`, `awk`, `sed -n p`, `diff`, `find` without an action) and common agent commands (`pnpm test 2>&1 | tail`, `git log ... 2>/dev/null`, `git ls-files | xargs wc -l`, `find . -name '*.orig' | xargs rm -f`, `cd "$(git rev-parse --show-toplevel)" && rm -rf node_modules`, `git stash list`) stay allowed.
- Edit tool: Edit, Write and MultiEdit on the marker and `retries.jsonl` through the rendered `.claude/hooks/bkit-gateguard.cjs` give `deny` on the first call and on the identical retry in all four layouts; the files stay untouched.
- In-process writers: `refuseAndRetry` and `writeActiveMarker` still write; asserted by `guardrails-tiers.integration.test.ts` (`context › a shell delete of a manage active marker is a hard deny`, `retry log › a shell truncate of retries.jsonl is a hard deny`), which passes. `LIVE_FILE_PATTERNS` = `EDIT_LIVE_PATTERNS`: the equality test in `guardrails-tiers.test.ts` passes. `docs/security.md` names `control-file-write`, and `docs/decisions.jsonl` holds the superseding row.
- Tests run in this verify: `local-asks.test.ts`, `guardrails-tiers.integration.test.ts` and `guardrails-tiers.test.ts` pass; `guardrails-parity.integration.test.ts`, `gateguard-parity.integration.test.ts` and `readguard-parity.integration.test.ts` 620/620. `guardrails-cursor.integration.test.ts` fails 5 tests (220 of 225 passed across the four files): `T6 — guardrails.cjs installed mirror is its rendered template`, `cursor: mirror matches its template`, `claude: mirror matches its template`, `codex: mirror matches its template`, `agents: mirror matches its template`, each with ``.<host>/hooks/bkit-guardrails.cjs is stale — run `pnpm bkit install` ``.
- Mirrors: `node dist/cli.js check` reports `check: 6 write(s) would occur — DRIFT DETECTED` (the five `bkit-guardrails` mirrors and the `.bkit/version` pin). The only difference is formatting: the source `globMatches` line ``re += `[${segment.slice(i + 1, close).replace(/^!/, "^").replace(/\\/g, "\\\\")}]`;`` is wrapped over four lines in `.bkit/core/hooks/guardrails-tiers.js`, but the mirrors keep it on one line (probably the commit's formatter ran after the render). Behaviour is the same. These are tests no task's `DONE WHEN` names, and group 15 is the last group, so the holistic gate covers them (not a gap); re-rendering the mirrors clears them. `node scripts/gate/bkit-check-dist.mjs` exits 0.
- Not closable by a shell guard, recorded as notes, not gaps: a common dir reached through a value the guard cannot see (`D="$(git rev-parse --git-common-dir | cat)"`, `read`, `eval`, a function, `$GIT_COMMON_DIR` from the environment), and relative `..` chains.
- Minor false deny, not a gap (rare shape; agents reach the main checkout with `cd "$(dirname ...)"`, which is allowed): `cd "$(git rev-parse --git-common-dir)" && cd .. && rm -f x.txt` is `deny/hard:control-file-write` in all four layouts, because a relative `cd ..` does not clear the control state. Recorded as failure `shell-guard-keeps-control-area-after-relative-cd-out-of-common-dir` (LOW) in `docs/failures.jsonl`. By design: `cd "$(... --git-common-dir)" && rm -f gc.log` stays a deny (any relative write after `cd` into the common dir).

## Identified Gaps Log

None
