Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1143-guard-refuse-instead-plan.md
Group: 15
Verify attempt: 2

**Q2 — Task 49 (piped xargs):** the fix round made a delete that used to be refused slip through. `echo <common>/bkit-outbox/manage/1100-parent/active | xargs rm` and `echo <common>/bkit-outbox/guard/retries.jsonl | xargs truncate -s 0` were a hard deny before the fix and now run, because the new write check looks only at the words of the `xargs` command and never at the earlier part of the pipe that supplies the path (`.bkit/core/hooks/guardrails-tiers.js:1168`). The same hole lets `find ... | xargs rm` and `ls .../*/active | xargs rm -f` delete the manager's control files.
A) Accept — the gap is recorded as accepted and the build moves on; an agent can still delete the manage marker or the retry log through a piped `xargs`.
B) Fix now — one more fix round runs: the write check also looks at the earlier stages of the pipe when the command is `xargs`, with tests for the four forms above.
Recommended: B) Fix now — it is a regression this group introduced, and it defeats the control-file deny the owner asked for.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 49 (git-common-dir spelling):** two shapes of the usual `$(git rev-parse --git-common-dir)` spelling still get past the deny. First, a `cd` into it followed by a relative write (`cd "$(git rev-parse --git-common-dir)/bkit-outbox/guard" && rm retries.jsonl`): the guard cannot resolve the `$` word, keeps the old folder and judges `rm retries.jsonl` against the wrong place. Second, a glob or prefix instead of the folder name (`rm "$(git rev-parse --git-common-dir)"/bkit-outbox/*/active`, `rm -rf "$(git rev-parse --git-common-dir)"/bkit-*`): the check for unresolved words has no glob case.
A) Accept — the gap is recorded as accepted and the build moves on; those spellings stay open.
B) Fix now — one more fix round runs: a `cd` into an unresolved `$` path makes later relative writes count as control writes, and the unresolved-word check also matches globs and `bkit-*` prefixes, with tests for the shapes above.
Recommended: B) Fix now — these are exactly the spellings an agent reaches for to find the common folder, and round 1 already asked for them.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q4 — Task 49 (numbered redirects):** a redirect on a numbered output other than 1 empties or appends to a control file with no verdict: `echo x 2> <common>/bkit-outbox/guard/retries.jsonl`, `2>>`, `exec 3>` and `echo x 3>` all run. The cause is `.bkit/core/hooks/shell-lex.js:496`, which drops the target of every non-stdout redirect, so it never reaches the control-file check. The same drop lets `echo x 2> docs/decisions.jsonl` past the ledger deny (recorded in `docs/failures.jsonl` as `shell-guard-ignores-numbered-descriptor-redirect-targets`).
A) Accept — the gap is recorded as accepted and the build moves on; a numbered redirect can still erase the retry log.
B) Fix now — one more fix round runs: the shell parser keeps the targets of numbered `>` and `>>` redirects (not `&N` duplications) and the control-file check reads them, with tests for the forms above; this also closes the ledger-deny miss for those redirects.
Recommended: B) Fix now — the done-when says "a redirect", and the change is small and local to the parser's redirect list.
Default if unanswered: the run waits for you; taken as B when nobody can be asked
