Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `git --attr-source <tree-ish>` bypasses `parseGit`, letting force-pushes and every newly guarded `git reset`, `git stash` and `git push` run unblocked (`allow`) across all parsed guardrails hooks
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-deny.js:11`
  - **DONE WHEN:** `GIT_GLOBAL_VALUE_OPTS` in `.bkit/core/hooks/guardrails-deny.js` includes `"--attr-source"` (the documented Git global option that consumes the following `<tree-ish>` word, verified on Git 2.56.0) and all five rendered guardrails mirrors (`.cursor/hooks/bkit-guardrails.cjs`, `.codex/hooks/bkit-guardrails.cjs`, `.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.claude/hooks/bkit-guardrails.cjs`, `.opencode/plugin/bkit-guardrails.js`) are regenerated via `bkit upgrade`, so `git --attr-source HEAD push --force origin dev` (including behind `env -u FOO`) returns `deny` on all five hooks and `git --attr-source HEAD push origin dev`, `git --attr-source HEAD reset --soft HEAD~1`, and `git --attr-source HEAD stash list` return `ask` (Codex: hold) on Cursor, Codex and Antigravity (matching `docs/security.md` § Input validation and `.bkit/core/.bkit/providers.md` § Permissions / auto-approve)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `blocks force-push and asks on git reset, git stash and git push after space-separated --attr-source` fails on `git --attr-source HEAD push --force origin dev` returning `"allow"` instead of `"deny"`, and `git --attr-source HEAD push origin dev`, `git --attr-source HEAD reset --soft HEAD~1`, and `git --attr-source HEAD stash list` returning `"allow"` instead of `"ask"`
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `env-wrapped git --attr-source force-push stays denied on all five hooks` fails on `env -u FOO git --attr-source HEAD push --force origin dev` returning `"allow"` instead of `"deny"` across Claude, OpenCode, Codex, Cursor, and Antigravity

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Codex hold-once signature falls back to empty `cwd` when `payload.cwd` is omitted or relative and ignores `payload.agent_id`, letting an abandoned hold in one repo or subagent allow the first call in another
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs:86`
  - **DONE WHEN:** `decideShell` in `.bkit/core/.codex/hooks/bkit-guardrails.cjs` (and its `.codex/hooks/bkit-guardrails.cjs` mirror) normalizes the working directory with `path.resolve((ctx && ctx.cwd) || process.cwd())` in the `adviseOnceDelivery` signature (matching `newEvidence` and `normalizeIdentity`), and `bkitGuardrails` (`.bkit/core/.codex/hooks/bkit-guardrails.cjs:111`) passes `dedupKey(payload.session_id, payload.agent_id)` as the session key (matching `.bkit/core/.codex/hooks/bkit-gateguard.cjs:81`), so holding an ask-tier command in one directory or subagent still holds the first call in another directory (even when `payload.cwd` is omitted or relative like `"."`) and in a sibling subagent sharing `session_id` (matching `docs/security.md` § Input validation and `.bkit/core/.bkit/providers.md` § Permissions / auto-approve)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `Codex hold-once isolates process cwd when payload.cwd is omitted or relative, and isolates distinct agent_id values` fails on the first `git reset --hard` call in `dirB` returning empty stdout (`allow`) after an abandoned hold in `dirA` when `payload.cwd` is omitted or `"."`, and on `agent-2`'s first `git stash clear` call returning empty stdout (`allow`) after `agent-1`'s hold under the same `session_id`

<!-- bkit:task 2 end -->
