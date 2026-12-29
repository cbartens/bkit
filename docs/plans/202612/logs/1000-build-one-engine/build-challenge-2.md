Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** When `gh` is missing or unauthenticated during `/bkit-auto`, `bkit runs context` exits 80 and `bkit-auto.md`'s new `Commands` bullet routes exit 80 to `gh MCP fallback` instead of failing closed, letting an agent read raw PR bodies via GitHub MCP and dispatch `/bkit-ship` or `/bkit-debug` without `runs context`'s engine-enforced FID slug allowlist and OPEN-PR gate
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-auto.md:36` · **Goal:** in · **Confidence:** proven · **Evidence:** Commit `536c06261` (and `182944621`) overwrote `.bkit/core/workflows/bkit-auto.md:36` (and all five host mirrors: `.agents/plugins/bkit/skills/bkit-auto/SKILL.md:38`, `.agents/skills/bkit-auto/SKILL.md:40`, `.claude/commands/bkit-auto.md:37`, `.cursor/commands/bkit-auto.md:36`, `.opencode/commands/bkit-auto.md:40`) with the phase-workflow variant of `workflow-commands` (`.bkit/instructions.md:2735`), adding `exit 80 → mapped MCP tool (**gh MCP fallback**);` above `**External tools:**` (`bkit-auto.md:48`, which requires exit 80 → `**Failure Path**`). `bkit-auto.md` defines no `**gh MCP fallback:**` section, and `.bkit/instructions.md:2736` and `:10765` still specify the auto-only variant without exit 80 fallback. In `.bkit/core/engine/commands/workflow/runs.ts:3025`, `bkit runs context` returns `EXIT.USE_MCP` (80, `lib.ts:44`) when `gh` is missing or unauthenticated before checking `PR.state !== "OPEN"` (`runs.ts:3043`), matching the CI run (`runs.ts:3065`), or enforcing the engine-owned FID slug allowlist on PR-body markers and branch names (`runs.ts:3078-3086`; `docs/security.md` § Input validation and § CI Auto-Route Trust — Engine-owned FID parse and FID slug allowlist). The existing audit in `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts:126-130` missed this regression because line 128 asserts `not.toContain("**gh MCP fallback:**")` with a trailing colon. Task 24's owner approval (`Q172 A` in the plan) covered only the exit-81 precedence sentence, not adding an exit-80 MCP fallback to `bkit-auto.md`.
  - **DONE WHEN:** `.bkit/core/workflows/bkit-auto.md:36` uses `.bkit/instructions.md:2736`'s auto-only `workflow-commands` variant (keeping the exit-81 precedence sentence and omitting `exit 80 → mapped MCP tool (**gh MCP fallback**);`), all five rendered `bkit-auto` mirrors and `.bkit/version` hashes are refreshed via `node dist/cli.js upgrade` (with `pnpm bkit:text:ceiling lower` matching the removed words and `pnpm instructions:sync` clean), and `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts` fails if `bkit-auto.md` mentions `gh MCP fallback` or routes exit 80 in its `Commands` bullet.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts` `bkit-auto Commands bullet routes no exit 80 to gh MCP fallback` fails on `.bkit/core/workflows/bkit-auto.md:36` containing `exit 80 → mapped MCP tool (**gh MCP fallback**)`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A fix row whose `parentSha` starts with `--` makes `bkit loops next` pass it to `git diff` as an option, so `--output=<path>` truncates any file the user can write
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/loops.ts:230` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/loops.ts:223-231` remains unchanged from round 1: it pushes `stepBase()` (which returns a row's raw `parentSha`) and the fix row's raw `last.parentSha` into `bases`, then calls `runGit(root, ["diff", "--name-only", base, "--", ...])` with no revision check or `--end-of-options` delimiter. By contrast, `branches scan-diff` validates `<base>^{commit}` via `rev-parse -q --verify` (`.bkit/core/engine/commands/workflow/branches.ts:1828`), `.bkit/core/engine/commands/workflow/review-findings.ts:1034` guards `git diff --name-only` with `isHexSha` and `--end-of-options`, and `docs/security.md` § Shell Injection requires runtime guards on subprocess arguments. Because `steps finish` records real SHAs, only a hand-forged `status.jsonl` row reaches this path, so severity stays `LOW` under `.agents/rules.md` Threat model. · **Prior:** C1-4
  - **DONE WHEN:** Each post-fix base in `.bkit/core/engine/commands/workflow/loops.ts` passes `rev-parse -q --verify <base>^{commit}` (or is placed after `--end-of-options` alongside a commit-SHA check) before any `git diff` runs, and a base that fails the check exits 2 with `[bkit-loops] post-fix git diff failed`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next refuses a repair parent that git would read as an option` fails on a fix row whose `parentSha` begins with a git option prefix returning exit 0 and applying the option instead of exiting 2 with `[bkit-loops] post-fix git diff failed`

<!-- bkit:task 2 end -->
