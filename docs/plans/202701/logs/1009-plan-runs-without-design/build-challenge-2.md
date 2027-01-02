Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `fids design` and a plan `workflows start` return a draft's file name with shell characters in it as `parentPath`, and Step 2 puts that path inside a double-quoted shell argument, when `origin/dev` holds such a draft and the feature has no finished design
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plan-versions.ts:17` · **Goal:** unnamed-attacker · **Confidence:** likely · **Evidence:** `highestName` (`plan-versions.ts:17`) accepts any characters in the name part of a draft, and `pickDesign` (`fids.ts:544`) now feeds it names listed from `origin/dev`; `.bkit/core/workflows/bkit-plan.md:211` pastes the result into `--design="{PARENT_PATH}"`. Observed in a scratch repository with the built `dist/`: `fids design` exited `0` and printed such a name unchanged, with the file only on `origin/dev`. The shell step is read from the workflow text, not run. `parentDesignLink` (`fids.ts:486`) already holds a linked draft to a lowercase slug, so only the feature's own draft is open. The pattern is older than #1009 for names on disk; this change adds the names on the ref. `LOW` because the file must first be landed on `dev`, which already lets its author run code, and all 77 design and plan drafts on `origin/dev` have slug names. Same kind of fault as the open `LOW` row `902-show-every-choice-challenge-low-bkit-core-workflows-bkit-debug-md-157`, at another place. Rule: `docs/security.md` § CI Auto-Route Trust, **FID slug allowlist**, and § Shell Injection.
  - **DONE WHEN:** `highestName` picks only drafts whose name part is a lowercase slug (`[a-z0-9][a-z0-9-]*`, as `parentDesignLink` requires), for the disk and the ref alike; a draft with any other name is skipped and the next highest one is taken; the existing tests in `plan-versions.test.ts` and `fids.test.ts` still pass; `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plan-versions.test.ts` `highestVersion skips a draft whose name is not a slug` fails on `plan-v2-two words.md` being picked over `plan-v1-draft.md`
    - `.bkit/core/engine/commands/workflow/fids.test.ts` `fids design skips a draft on origin/dev whose name is not a slug` fails on `path` being the `design-v2-two words.md` draft instead of `design-v1-draft.md`

<!-- bkit:task 1 end -->
