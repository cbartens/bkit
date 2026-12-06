Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An agent whose working directory is a scratch consumer it made with `git init` under the repo-root `tmp/` runs `sed -i s/a/b/ ../../src/a.ts`, or edits `<repo>/src/a.ts` with the edit tools, and gets no shell advisory and no checklist, because the nearest `.git` makes the real project count as outside the repository
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/guardrails-shell.js:46`
  - **DONE WHEN:** The owner decides what "outside the repository" means when the repository found above the working directory sits inside another repository's `tmp/`. No agent can settle this: the plan (§ Open Questions, "Linked worktrees") defines the repository root as the nearest folder holding `.git`, and the owner's task-7 answer covers only the main checkout of the same repository. The layout is a documented practice: `docs/testing.md:758` installs release dogfood into a scratch consumer under `tmp/`, and the **Tmp files** rule (`.agents/rules.md:51`) sends every scratch folder there. Today `scratchTarget` (`guardrails-shell.js:46`: the guard's `main` is the consumer itself) and `isScratchPath` (`gateguard-engine.js:462`: `editMainCheckout` returns null for a `.git` folder) both treat the enclosing project's files as scratch. `editTier` still refuses the first edit-tool write once, but the retry carries no checklist, and the shell write prints nothing. Before this change, the shell advisory named the absolute target and the retry carried the checklist (probe of the hook sources at `d437ec4c5` and at HEAD). The decision to make: either keep the nearest-`.git` rule, or keep walking up past a repository whose top lies under an enclosing repository's `tmp/`, so the enclosing repository's files outside its own `tmp/` stay non-scratch on both channels.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict` fails on `classifyShell("sed -i s/a/b/ ../../src/a.ts", "claude", ctx)` returning null. The test builds `<tmp>/outer/.git/`, `<tmp>/outer/src/` and `<tmp>/outer/tmp/consumer/.git/`, with a `ctx` whose `cwd`/`root` = the consumer and `guard: { mode: "chat", location: "main", commonDir: "<consumer>/.git", root: "<consumer>" }`. Use a relative target, because an absolute literal under `/tmp/` is dropped by `isQuietLiteral` whatever the fix does.
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository` fails on `isScratchPath("<tmp>/outer/src/a.ts", "<tmp>/outer/tmp/consumer")` returning true.

<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->

- [ ] **TASK 2:** An agent at the repository root runs `prettier --write ..` or `eslint --fix ../`, which rewrites every file of the checkout, and gets no shell advisory, because `scratchTarget` counts a folder that contains the checkout as outside the repository
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-shell.js:48`
  - **DONE WHEN:** `scratchTarget` returns false when the checkout top, or from a linked worktree the main checkout, lies inside the target, so a formatter or fixer run on an ancestor folder keeps the `unresolved-target` uncertainty it had at `d437ec4c5`. `classifyShell("prettier --write ..", "claude", checkoutCtx(repo))` returns `tier: "edit"` with `unresolved-target` in `edits.uncertain`; a folder target that holds no checkout, such as `/opt/other`, stays scratch; and every existing `scratch ›` test in `guardrails-tiers.test.ts` still passes. The command is honest and rare, hence LOW (`docs/security.md` § Shell-Edit Inspection: the shell guard catches accidental commands).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a formatter run on a folder that holds the checkout keeps the edit verdict` fails on `classifyShell("prettier --write ..", "claude", checkoutCtx(repo))` returning null, with `repo = scratchRepo("scratch-repo")`, so `..` is the existing per-test temp folder.

<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->

- [ ] **TASK 3:** An agent in a linked worktree placed beside the main checkout (`git worktree add ../repo-a`), or in any worktree of a bare repository, runs `sed -i s/a/b/ ../repo-b/src/a.ts` into a sibling worktree of the same repository and gets no output, because only the main checkout is exempt from "outside the repository"
      **Severity:** LOW · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/guardrails-cmd.js:294`
  - **DONE WHEN:** The owner decides whether "the same repository" in the task-7 answer covers every checkout of it or only the main checkout. No agent can settle this: the answer (`build-decision-1-2.md`, Q1) and `.bkit/core/.bkit/providers.md` § GateGuard name the main checkout only. With worktrees under `<main>/.worktrees/`, a sibling worktree lies inside the main checkout and keeps its advisory. With worktrees beside the main checkout, a sibling worktree's files count as scratch on both channels, and with a bare common directory (`mainCheckout` and `editMainCheckout` return null when its name is not `.git`) every other checkout does. A probe at `d437ec4c5` printed the advisory naming `<base>/repo-b/src/a.ts`; at HEAD `classifyShell` returns null and `isScratchPath` returns true. The decision to make: either keep the main-checkout-only rule, or have `scratchTarget` and `isScratchPath` treat every worktree the common directory lists (`worktrees/*/gitdir`) as part of the repository, each with its own `tmp/` scratch. LOW because writing into another worktree is rare.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write from a linked worktree into a sibling worktree beside the main checkout keeps the edit verdict` fails on `classifyShell("sed -i s/a/b/ ../repo-b/src/a.ts", "claude", ctx)` returning null. The test builds `<tmp>/repo/.git/worktrees/repo-a/commondir` and `<tmp>/repo/.git/worktrees/repo-b/commondir` (each `../..`), and `<tmp>/repo-a/.git` and `<tmp>/repo-b/.git` files naming those admin folders, with a `ctx` whose `cwd`/`root` = `<tmp>/repo-a` and `guard: { mode: "chat", location: "feature", commonDir: "<tmp>/repo/.git", root: "<tmp>/repo-a" }`.
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › isScratchPath from a linked worktree is false for a sibling worktree's file` fails on `isScratchPath("<tmp>/repo-b/src/a.ts", "<tmp>/repo-a")` returning true.

<!-- bkit:task 3 end -->
