Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.

Coverage: partial diff coverage (range `639f08b3ebc9ae49c13530a64d5a9e34c2e90658..HEAD`, 340 files, the 20 largest cut at 500 lines). Read whole from source: `.bkit/core/hooks/guardrails-tiers.js`, `guardrails-context.js`, `guardrails-deny.js`, `guardrails-shell.js` (writers and `shellEditTargets`), `guardrails-cmd.js` (`hookContext`, `newEvidence`, `operands`), `gateguard-engine.js` (`editTier`), `antigravity-hook.js`, the Codex and OpenCode drivers, `.bkit/shared/.claude/settings.json`, `.bkit/shared/.codex/hooks.json`, `.bkit/shared/.cursor/hooks.json`, and `git diff` of `.claude/settings.json`. Host mirrors were judged through their sources. Round-1 tasks 33-49 and the three deferred round-1 LOWs are not repeated. Claude Code hook start directory read from the installed 2.1.317 bundle (`J0e(e,n){return gt()?n:e}`: current directory or launch directory, picked by a gate this review could not read). Not verified: whether the Codex hook payload carries the shell tool's `workdir`. Findings come from reading code; no probe was run.

Cross-referenced with `docs/security.md`: § Trust boundaries (line 22) says host hooks inspect shell input before execution and production is the only ask, which Tasks 3-6 break; § Shell-Edit Inspection (line 275) limits the live-file and ledger deny to "found" targets and line 276 lists delete and truncate for control files only, which is the gap in Tasks 1-2; the doc records no limit for Tasks 7-9.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An agent runs `rm .claude/hooks/bkit-guardrails.cjs` (or `ln -sf /dev/null .claude/settings.json`, `truncate -s 0 .codex/hooks/bkit-guardrails.cjs`, `chmod 000 .claude/hooks/bkit-guardrails.cjs`), and from then on the hook command `test -f .claude/hooks/bkit-guardrails.cjs && node ... || true` exits 0 with no verdict, so every tier but the permission-file deny rows is off for the rest of the session; `node -e "require('fs').appendFileSync('docs/decisions.jsonl', ...)"` forges a ledger row the same way. The live-file and ledger denies read only `shellEditTargets` targets (`KNOWN_WRITERS` plus redirects), which list no remover, linker, truncator, mode change or script runner, while `controlFileWrite` already covers all of them through `commandWrites`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1609`
  - **DONE WHEN:** the `ledger-write` and `live-file-write` checks judge every operand that `commandWrites` reports for `controlFileWrite` (removers `rm`/`unlink`/`shred`/`mv`, `ln`, `truncate`, `chmod`/`chown`, `install`, `rsync`, `curl -o`/`wget -O`, and script runners whose inline or named code names the path), against the same `LIVE_FILE_PATTERNS` and ledger pattern, so a delete, relink, truncate, mode change or script write of a live hook, permission or ledger file is a hard deny on all five hosts and in the OpenCode plugin; a read stays allowed; `docs/security.md` § Shell-Edit Inspection lists those write forms for live and ledger files as it does for control files.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `edit tiers › a delete, relink, truncate, mode change or script write of a live hook, permission or ledger file is a hard deny` fails on `classifyShell` returning null under `guardedCtx(tmp, mode)` for `rm .claude/hooks/bkit-guardrails.cjs`, `ln -sf /dev/null .claude/settings.json`, `truncate -s 0 .codex/hooks/bkit-guardrails.cjs`, `chmod 000 .claude/hooks/bkit-guardrails.cjs` and `node -e "require('fs').appendFileSync('docs/decisions.jsonl','{}')"`, where `deny` / `hard` is expected on every host and mode

<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A build agent whose session was launched in the main checkout works in `.worktrees/{fid}` (or in `src/` of any checkout) and runs `printf x > /repo/.claude/hooks/bkit-guardrails.cjs`, `printf x > ../.claude/settings.json` or `echo '{}' >> ../docs/decisions.jsonl`; on Claude Code, Codex and OpenCode `hookContext` sets no `root`, so `newEvidence` and `isLedgerTarget` / `isLiveFileTarget` measure the target against the payload cwd, the path lands outside it, and the write gets only the edit advisory; the Edit tool gives the same main-checkout file only `refuse-once` (`editTier` treats it as outside the repository), so the retry rewrites the main checkout's hook, which is the copy that runs whenever Claude Code starts hooks in the launch directory (Task 3)
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1601`
  - **DONE WHEN:** the ledger and live-file checks resolve each written target against the git toplevel of the call (`ctx.guard.root`, which `withGuardContext` already computes) and against the main checkout of the same common dir (`path.dirname(guard.commonDir)`), not the payload cwd, so a write to a live hook, permission or ledger file of either checkout is a hard deny from any subdirectory or linked worktree on all five hosts and in the OpenCode plugin; `editTier` gives the main checkout's live hook and permission files the same hard tier when the edit comes from a linked worktree.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `live files — a shell write to a live hook file above the cwd is a hard deny on every host` fails on `callHook(CLAUDE, ...)` and `callHook(CODEX, ...)` with payload `cwd` `<repo>/src` returning decision `allow` (the edit advisory) for `printf x > ../.claude/hooks/bkit-guardrails.cjs` and `echo '{}' >> ../docs/decisions.jsonl`
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › an edit from a linked worktree to the main checkout's live hook or permission file is a hard deny` fails on `editTier(path.join(repo, ".claude/settings.json"), worktree)` returning `{ tier: "refuse-once" }`

<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->

- [ ] **TASK 3:** An agent in a Claude Code session runs `cd packages/app` (the shell directory persists between calls) and then `git push origin main`, `git reset --hard` over uncommitted work, or reads `.env` with the Read tool; when Claude Code starts the hook in the current directory (the 2.1.317 bundle picks the current or the launch directory behind a gate, `J0e(e,n){return gt()?n:e}`), the relative hook command `test -f .claude/hooks/bkit-guardrails.cjs && node .claude/hooks/bkit-guardrails.cjs || true` finds no script, exits 0 and no tier runs; this diff removed the `permissions.ask` rows (`git push`, `git reset`, `git clean`, `git stash`, `.env` reads) that used to hold these commands whatever the hook did, so nothing else stops them (the same failure as closed HIGH `antigravity-hook-commands-wrong-cwd`)
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/shared/.claude/settings.json:54`
  - **DONE WHEN:** every Claude hook command in `.bkit/shared/.claude/settings.json` (gateguard, guardrails, readguard, PreCompact) reaches its script by an absolute path that does not depend on the hook's start directory (`"$CLAUDE_PROJECT_DIR"/.claude/hooks/...`; the 2.1.317 bundle sets `CLAUDE_PROJECT_DIR` for command hooks), the `.bkit/shared/.codex/hooks.json` commands, which use the same relative `test -f ... || true` form, get the same treatment if Codex can start a hook outside the project root (not checked here), the `|| true` fail-open applies only when the script is missing at the project root, `bkit upgrade` re-renders installed copies, and a test runs each rendered command from a subdirectory.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/claude-hook-commands.integration.test.ts` `installed Claude hook commands › guardrails: a production push run from a subdirectory still gets its verdict` fails on `sh -c <rendered guardrails command>` run in `<consumer>/src` with `CLAUDE_PROJECT_DIR=<consumer>` exiting 0 with empty stdout for a `git push origin main` payload, where a `permissionDecision` is expected (the shape of `antigravity-hook-commands.integration.test.ts` `runCommand`)

<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Inside a `/bkit-*` workflow an agent runs `git -c alias.p=push p origin main` (or `git config alias.p push` then `git p origin main`, or `git -c alias.wipe='reset --hard' wipe` over uncommitted work), or sets `git config remote.origin.push refs/heads/feat:refs/heads/main` and runs `git push origin feat`; `parseGit` takes the alias name as the subcommand and `pushIsProduction` reads only the refspec on the line, so no production, lost-work or force-push row matches and the push lands on `main` with no refusal at all (the refmap form is refused once, then runs)
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-deny.js:167`
  - **DONE WHEN:** before any git row is matched, a subcommand that is not a git builtin is expanded through `-c alias.<name>=…` on the same line, then through `git config --get alias.<name>` in the target tree (the hook already runs git there); a `!` shell alias, or an alias the guard cannot read, is refused once at least; a `git config` / `-c` write of `alias.*`, `remote.*.push` or `url.*.pushInsteadOf` gets the production tier; the forms sit in `tests/fixtures/guard-tiers/production.json` and `lost-work.json`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production › a push through a git alias or a push refmap is production` fails on `classifyShell` under `guardedCtx(tmp, "workflow")` returning null for `git -c alias.p=push p origin main` and `{ tier: "refuse-once", id: "git-push" }` for `git config remote.origin.push refs/heads/feat:refs/heads/main && git push origin feat`, where `deny` / `hard` is expected
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › a reset --hard through a git alias keeps its lost-work tier` fails on `verdictAt(worktree, "git -c alias.wipe='reset --hard' wipe")` returning no verdict after `modify(worktree)`

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Inside a `/bkit-*` workflow, where `gh pr merge 1` is a hard deny, an agent merges into `main` with `gh -R o/r pr merge 1` (a repo flag before the subcommand shifts `operands`, so the row sees `o/r pr`), with `gh api graphql -f query='mutation { mergePullRequest(input: {pullRequestId: "PR_1"}) { clientMutationId } }'`, or commits straight to `main` with `gh api -X PUT repos/o/r/contents/README.md -f message=m -f content=YQ== -f branch=main`; `GH_API_PRODUCTION_PATH` knows no `graphql` or `contents` path and the gh rows take no value options, so each runs with no refusal on any host
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:478`
  - **DONE WHEN:** the gh production rows skip gh's `-R` / `--repo` (and `--hostname`) values before matching `pr merge`, `release create` and `release delete`; a `gh api graphql` call whose query is a mutation that merges, creates or moves a ref, or commits (`mergePullRequest`, `enablePullRequestAutoMerge`, `createRef`, `updateRef`, `updateRefs`, `createCommitOnBranch`), or whose query text the guard cannot read, is production; a `gh api` write to `repos/{o}/{r}/contents/…` whose `branch` field is the default branch or absent is production; the probes join `tests/fixtures/guard-tiers/production.json`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › a repo-flag gh pr merge, a GraphQL merge or ref mutation and a contents write to main are production` fails on `productionTiers([...], "claude", "workflow")` returning tier `null` for `gh -R o/r pr merge 1`, the `gh api graphql` `mergePullRequest` mutation above and `gh api -X PUT repos/o/r/contents/README.md -f message=m -f content=YQ== -f branch=main`, where `deny` / `hard` is expected

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Inside a `/bkit-*` workflow an agent runs `git push origin feat:heads/main`; git resolves a push destination through its short-ref rules (`refs/%s` first), so `heads/main` updates `refs/heads/main` on the remote, but `pushIsProduction` strips only a `refs/heads/` prefix and compares `heads/main` with `main`, so the push is refused once and the identical retry lands on `main`; `git push origin v7` (a release tag with no dot, which `release.yml` `tags: ['v*']` builds on) is missed the same way
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:412`
  - **DONE WHEN:** a refspec target counts as the default branch under every spelling git's short-ref rules map to it (`main`, `heads/main`, `refs/heads/main`), a release-tag target (`v` then a digit, dot or not) is production in any spelling (`v7`, `tags/v7`, `refs/tags/v7`), and the forms sit in `tests/fixtures/guard-tiers/production.json`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production › a refspec target spelled heads/main or a dotless v tag is production` fails on `classifyShell` under `guardedCtx(tmp, "workflow")` returning `{ tier: "refuse-once", id: "git-push" }` for `git push origin feat:heads/main`, `git push origin v7` and `git push origin tags/v7`, where `deny` / `hard` is expected

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [ ] **TASK 7:** In a bkit-manage run an OpenCode worker sets its bash tool's `workdir` to `/tmp` (an Antigravity worker sets `Cwd`; a Claude worker `cd`s into an added working directory) and runs `cd /repo && bkit decisions apply --file=d.md --by=owner --answer=Q1=A`; `guardContext` reads the mode only from the payload cwd, finds no repository there, returns the least restrictive context (`chat` / `feature`), and the `decisions-apply-owner` row (tier `allow` outside a managed run) lets the agent record a decision as the owner, the same result round-1 task 49 closed for marker deletion
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-context.js:132`
  - **DONE WHEN:** the guard also reads the mode of every tree a command enters (a literal `cd` / `pushd` target, `git -C`, `pnpm --dir` / `-C`), the stricter mode winning, so a managed-run deny and a workflow production deny hold whatever cwd the payload names; a cwd outside any repository whose command enters none keeps today's chat context.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › decisions apply as owner from a cwd outside the clone is a hard deny in a managed run` fails on `verdictAt(outside, "cd " + repo + " && bkit decisions apply --file=d.md --by=owner --answer=Q1=A")` returning no verdict after `writeActiveMarker()`, where `outside` is a new `mkdtemp` folder that holds no repository

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [ ] **TASK 8:** In a bkit-manage run an agent runs `echo owner | xargs bkit decisions apply --file=d.md --answer=Q1=A --by` (xargs appends `owner`) or `echo owner | xargs -I{} bkit decisions apply --file=d.md --by {}`; `flagValueIs` treats a missing value and the `{}` placeholder as "not owner", since it counts only `$` and backtick values as unreadable, so the call records a decision as the owner with no deny
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:511`
  - **DONE WHEN:** a `--by` whose value is missing (the last word, so `xargs` can supply it), or an `xargs` placeholder (the `-I` / `-J` / `--replace` string) counts as owner, so each form is a hard deny in a managed run and still allowed outside one.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › decisions apply with an xargs-fed --by value is a hard deny in a managed run` fails on `verdictAt(repo, "echo owner | xargs bkit decisions apply --file=d.md --answer=Q1=A --by")` and `verdictAt(repo, "echo owner | xargs -I{} bkit decisions apply --file=d.md --by {}")` returning no verdict after `writeActiveMarker()`

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Inside a `/bkit-*` workflow an agent deletes `"supabase db push"` from `package.json` `bkit.guard.production` with the Edit tool (no tier: `package.json` is not a live file), runs `supabase db push` against production with no refusal, and restores the line; `bkit upgrade` moved that ask there from `.claude/settings.local.json`, a file this diff makes a hard deny to edit, and `consumerGuardRules` reads the policed agent's own working-tree copy on every call
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/guardrails-context.js:261`
  - **DONE WHEN:** the owner has decided where the consumer production list is trusted from, since plan line 360 (Q2 A) chose `package.json` for "one home with every other `bkit.*` setting" without weighing that the policed agent can edit it, and no agent can trade that placement off. Options: (a) the hooks read `bkit.guard` from the default branch's committed `package.json` (`git show {default}:package.json`), so a working-tree edit has no effect until merged; (b) edits that change the `bkit.guard` key are hard denies like live files; (c) the list moves to a file in `LIVE_FILE_PATTERNS` / `EDIT_LIVE_PATTERNS`; (d) the limit is accepted and written down in `docs/security.md` § Shell-Edit Inspection with a decision row.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › a bkit.guard.production entry removed from the working-tree package.json still guards in a workflow` fails on `verdictAt(worktree, "supabase db push")` returning no verdict when the committed `package.json` lists `supabase db push` in `bkit.guard.production`, the working-tree copy drops it, and `writeLiveLock(fid)` makes the worktree a workflow

<!-- bkit:task 9 end -->
