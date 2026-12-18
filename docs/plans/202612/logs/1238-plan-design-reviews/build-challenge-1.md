Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A build-challenge finding whose title quotes code in backticks reaches `bkit-build.md` Step 11's double-quoted `review check`, so the shell runs the quoted text as a command, `--key` no longer matches and the validate arm stops; a `--why` or `--run` quoting a command runs it too
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:1176` · **Goal:** out · **Confidence:** proven · **Evidence:** `.bkit/core/workflows/bkit-build.md:1176` (and its mirror `.claude/commands/bkit-build.md:1132`) still pass `--key="{FINDING_KEY}"`, `--why="{CHECK_WHY}"` and `--run="{CHECK_RUN}"`; this diff dropped `bkit-build` from the `workflow-review-check-record` carriers in `.bkit/instructions.md` and kept the old wording there as a local line; this run's `status.jsonl` holds challenge keys with backticks (the `.bkit/core/engine/commands/workflow/status.ts:383` key quotes `status route`); `sh` run of the double-quoted form printed `--key=x|HIGH|EXPANDED feeds all` for the input `x|HIGH|` + backticked `echo EXPANDED` + ` feeds all`, while the single-quoted form kept the text; `docs/security.md` § Shell Injection
  - **DONE WHEN:** `bkit-build.md` Step 11's `review check` passes `--key='{FINDING_KEY}'`, `--why='{CHECK_WHY}'` and `--run='{CHECK_RUN}'` in single quotes with the existing `'`→`'\''` escape note, the shared `workflow-review-check-record` clause wording matches across `bkit-build`, `bkit-plan` and `bkit-design`, and the rendered host mirrors match the source
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Step 11 review check single-quotes FINDING_KEY, CHECK_WHY and CHECK_RUN to prevent shell expansion` fails on every rendered `bkit-build` Step 11 `review check` line containing `--key="{FINDING_KEY}"`, `--why="{CHECK_WHY}"` and `--run="{CHECK_RUN}"`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** On a Linux login where `XDG_SESSION_CLASS=user`, `steps finish` rewrites every `user` in plan and design finding titles and locations to `<XDG_SESSION_CLASS>`, so `review open` hands the validator a path that does not exist and the same report gets different finding keys on different machines
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1782` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/steps.ts:1781-1784` runs `scrubSecrets` on each section finding's `location` and `title` before `mergeSectionFindings` and `assignFindingIds` build the key; `.bkit/core/engine/commands/workflow/scrub-secrets.ts:7` marks any env name containing `SESSION` or ending in `KEY`, `PASS`, `AUTH` or `PAT`, and `scrub-secrets.ts:36-44` replaces every value of 4 or more characters wherever it appears in the text; `node` against `dist/commands/workflow/scrub-secrets.js` with `XDG_SESSION_CLASS=user DESKTOP_SESSION=ubuntu` turned the key `docs/user-guide.md:12|HIGH|Untrusted user input reaches the ubuntu runner unescaped` into `docs/<XDG_SESSION_CLASS>-guide.md:12|HIGH|Untrusted <XDG_SESSION_CLASS> input reaches the <DESKTOP_SESSION> runner unescaped`; `review.ts:544-550` emits that `location` in `needsValidation`; `docs/data-schema.md:56` (`reviewFindings` snapshot)
  - **DONE WHEN:** `plan-review` and `design-review` snapshots keep title and location text that only matches a non-secret environment value (such as `XDG_SESSION_CLASS=user` or `DESKTOP_SESSION=ubuntu`) unchanged, real credential values and token shapes are still scrubbed, and the same report yields the same `location`, `title` and `key` whatever session variables the machine sets
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish plan-review keeps finding title and location words that only match a non-secret session env value` fails on `XDG_SESSION_CLASS=user` turning `docs/user-guide.md:12` and `user input` into `<XDG_SESSION_CLASS>` in the `reviewFindings` location, title and key

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A code span that ends in a backslash in a finding's Evidence or title makes `maskInlineCode` blank everything up to the next backtick, so a backticked `**Prior:**` on a build-challenge meta line or an inline `**Location:**` on a review item is dropped without a warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review-findings.ts:201` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/review-findings.ts:200-202` (added in this diff) masks with `ANY_SPAN`, whose `CODE_SPAN` at `.bkit/core/engine/commands/workflow/plan-blocks.ts:333` treats a backslash before a backtick as an escape, unlike a Markdown code span; `node` against `dist/commands/workflow/review-findings.js`: `metaFields` on a meta line whose Evidence held a drive-letter span ending in a backslash and whose Prior was a backticked `C1-2` returned no `Prior` and an Evidence value ending in the Prior marker text, while the same line with a forward slash returned `Prior`; `parseSectionFindings` on a CRITICAL item whose first line held a backslash-only span before an inline Location of `src/a.ts:10` returned `location: ""`; before this diff (`763e5f94`) no masking ran and both fields parsed
  - **DONE WHEN:** `maskInlineCode` pairs backtick runs the way Markdown code spans do (a backslash inside a span never escapes its closing backtick), so a span ending in a backslash closes at its own backtick and every `**Location:**`, `**Confidence:**`, `**Evidence:**` and `**Prior:**` marker outside code spans is still read, while markers quoted inside code spans stay ignored
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `metaFields keeps a backticked Prior after an Evidence code span that ends in a backslash` fails on `metaFields` returning no `Prior` and folding the Prior marker into `Evidence`
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `parseSectionFindings keeps an inline Location after a title code span that ends in a backslash` fails on `parseSectionFindings` returning `location: ""`

<!-- bkit:task 3 end -->
