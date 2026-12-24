Verdict: PASS
Strategy: STANDARD
Fixed: 5

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: Task 48 `gitCovered` drops asks the tiers do not decide — new `lostWorkCovered` drops a git ask only when it is the bare subcommand or names a lost-work row's flags or first word (`reset --hard`, `clean -f`, `checkout -f`/`--`/`.`, `switch -f`, `restore <path>` not staged-only, `stash drop|clear`, `worktree remove --force`, `branch -D`); `stash push`, `reset --soft`, `restore --staged`, `worktree add`, `branch -m`, `checkout -b`, `rebase -i` now move (.bkit/core/engine/install/local-asks.ts, test in local-asks.test.ts)
DONE — Gap 2: Task 49 control pattern assumed `.git` — removed the `.git` pattern from `LIVE_FILE_PATTERNS` and `EDIT_LIVE_PATTERNS` (lists stay equal); shell writes match against `ctx.guard.commonDir` (`underControl`), the Edit tool via `editControlPath` using `guardContext`; separate-git-dir and bare-clone worktree covered by an integration test (.bkit/core/hooks/guardrails-tiers.js, .bkit/core/hooks/gateguard-engine.js)
DONE — Gap 3: Task 49 parent folder — a write to `<common>/bkit-outbox` (and a glob under it) is a control write; `rm`/`mv`/`find -delete`/`find -exec rm` also catch the common dir itself (.bkit/core/hooks/guardrails-tiers.js)
DONE — Gap 4: Task 49 `$(git rev-parse --git-common-dir)` / `$GIT_COMMON_DIR` spelling — an unresolved word (`$`, backtick, substitution placeholder) that names `bkit-outbox/manage`, `bkit-outbox/guard` or ends in `bkit-outbox` is a control write (.bkit/core/hooks/guardrails-tiers.js)
DONE — Gap 5: Task 49 reads denied — replaced `CONTROL_READERS` with `commandWrites` (known writers, `cp`/`rsync` last operand and `-t`, `dd of=`, `sort -o`, `curl -o`, `wget -O`, `sed`/`perl`/`ruby -i`, `awk -i inplace`, `find` with `-delete`/`-exec` of a writer/`-fprint*`, `xargs` inner command, interpreters and inline code naming a control path, redirects); `cd` into the folder is tracked so a later relative write is still denied; `test -f`, `[ -f ]`, `awk`, `find` without an action, `cd`, `ls`, `sed -n p` are allowed (.bkit/core/hooks/guardrails-tiers.js)
DONE — Tests: `pnpm bkit:test:file` passes on local-asks.test.ts (9), guardrails-tiers.integration.test.ts (43), guardrails-tiers.test.ts (38), gateguard-parity.integration.test.ts (377); `pnpm bkit:lint:file` clean on the five changed files; `pnpm bkit:text:ceiling check` ok (prompts 79615, workflows 56709); no hook message or doc line changed, so no Hook Text edit was needed
NOTE — The requested file `gateguard-parity.integration.test.ts` was run under the path `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`. The new integration tests were appended with a shell heredoc (not the edit tool), and prettier was run with `--write` on the five changed files. Mirrors, `dist/`, `.bkit/version` were not touched and `bkit:generate` was not run, so the rendered hooks need the caller's regeneration.
NOTE — Not done: `bkit:generate` (forbidden by the brief); the generated mirrors under `.claude/`, `.cursor/`, `.opencode/`, `.codex/` still carry the old pattern until regenerated.
