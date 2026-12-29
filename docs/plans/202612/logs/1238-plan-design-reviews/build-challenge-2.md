Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A build-challenge finding title with backticks or `$(...)` runs as a shell command when `bkit-build.md` Step 11 records its check, because that command still double-quotes `{FINDING_KEY}`, `{CHECK_WHY}`, `{CHECK_RUN}` and `{EVIDENCE_FILE}`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:1176` · **Goal:** out · **Confidence:** likely · **Evidence:** `.bkit/core/workflows/bkit-build.md:1176` passes `--key`, `--why`, `--run` and `--evidence-file` in double quotes; `findingKey` (`.bkit/core/engine/commands/workflow/review-findings.ts:134`) embeds the raw title and challenge titles routinely carry backticks; this diff moved `bkit-build` out of the `workflow-review-check-record` carriers in `.bkit/instructions.md` and kept the old wording there, and the Task 11 test (`.bkit/core/engine/audits/workflows/workflow-shape.test.ts:5161`) checks only `bkit-plan.md` and `bkit-design.md`; same class as C1-8 (`docs/security.md` § Input validation, § Shell Injection, § Untrusted Content & Prompt Injection)
  - **DONE WHEN:** `bkit-build.md` Step 11 and its host mirrors pass `--key='{FINDING_KEY}'`, `--why='{CHECK_WHY}'`, `--run='{CHECK_RUN}'` and `--evidence-file='{EVIDENCE_FILE}'` with the `'`→`'\''` escape hint, so no challenge title, check reason, command or file name is shell-expanded.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build review check command single-quotes FINDING_KEY, CHECK_WHY, CHECK_RUN and EVIDENCE_FILE to prevent shell expansion` fails on `bkit-build.md` Step 11 placing those placeholders inside double quotes

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A plan or design review check that cites a file with `$` in its name (a `$param` route file) records a mangled `--evidence-file`, so the rejection never goes stale and keeps clearing a `possible` CRITICAL finding after the real file changes
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-plan.md:457` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/workflows/bkit-plan.md:457` and `.bkit/core/workflows/bkit-design.md:520` still pass `--evidence-file="{EVIDENCE_FILE}"` in double quotes while Task 11 single-quoted the other free-text placeholders on the same lines; `review check` (`.bkit/core/engine/commands/workflow/review.ts:812`) and `normalizeEvidenceFile` (`.bkit/core/engine/commands/workflow/review-findings.ts:169`) never check that the named file exists, and `checkStaleEvidence` (`.bkit/core/engine/commands/workflow/review-findings.ts:1064`) marks a check stale only when a recorded file appears in `git diff --name-only`, which the expanded name never does (`docs/security.md` § Input validation, § Shell Injection)
  - **DONE WHEN:** `bkit-plan.md` Step 6, `bkit-design.md` Step 8, their host mirrors and render snapshots pass `--evidence-file='{EVIDENCE_FILE}'`, so `$`, backticks and `"` in a file name reach `review check` unexpanded.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan and design review check commands single-quote EVIDENCE_FILE so a dollar sign in a file name is not expanded` fails on `--evidence-file="{EVIDENCE_FILE}"` in `bkit-plan.md` Step 6 and `bkit-design.md` Step 8

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Shipped `providers.md` steers consumers to run managed Codex workers in `Full access` and Antigravity with `Non-Workspace File Access` and `Internet Access`, so an instruction injected through tracker, web or diff text runs with no OS sandbox and no recorded owner decision
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/.bkit/providers.md:677` · **Goal:** out · **Confidence:** likely · **Evidence:** `.bkit/core/.bkit/providers.md:677` offers Codex `Full access` (unrestricted filesystem and network, relying on hooks and rules) and `.bkit/core/.bkit/providers.md:678` asks for the Antigravity Turbo preset plus `Non-Workspace File Access` and `Internet Access`, rendered into `.bkit/providers.md`; decision `1280-claude-desktop-managed-runs-use-bypass-permissions` (`docs/decisions.jsonl:1120`) covers Claude Desktop only and `719-codex-job-full-access-sandbox-allow-bots` (`docs/decisions.jsonl:352`) covers the ephemeral CI runner, not a developer machine; `docs/security.md` § Shell-Edit Inspection says the guards catch accidents, not respelled commands, so the sandbox is the remaining containment for injected commands (§ Untrusted Content & Prompt Injection); arrived through the dev merges, outside this plan
  - **DONE WHEN:** No agent can settle this, because recommending a host mode that removes the OS sandbox is an owner-only security relaxation; it closes when the owner records an ACTIVE decision in `docs/decisions.jsonl` that either keeps the Codex `Full access` and Antigravity `Non-Workspace File Access` / `Internet Access` advice, with `providers.md` citing that decision key, or drops it in favour of the workspace-scoped `Custom (config.toml)` profile.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/providers-smooth-runs.test.ts` `smooth managed-run rows cite an ACTIVE decision for every sandbox-relaxing host mode` fails on the Codex and Antigravity rows naming `Full access` and `Non-Workspace File Access` with no matching decision key in `docs/decisions.jsonl`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A plan or design review that cites an absolute path outside both the checkout and the home folder (another volume or user folder) persists it verbatim into committed `status.jsonl` `reviewFindings`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review-findings.ts:520` · **Goal:** in · **Confidence:** likely · **Evidence:** `normalizeSinglePath` returns `normAbs` unchanged at `.bkit/core/engine/commands/workflow/review-findings.ts:520` when the path matches no root or home; `scrubSecrets` (`.bkit/core/engine/commands/workflow/scrub-secrets.ts:47`) rewrites only the repo root, cwd and home, so `steps finish` (`.bkit/core/engine/commands/workflow/steps.ts:1779`) writes the raw path into `reviewFindings` `location` and `key`; residual of C1-9 beyond the Task 15 done-when (`docs/security.md` § PII, § Public repo content); LOW because such paths rarely carry a person's or consumer's name
  - **DONE WHEN:** `normalizeSectionLocation` reduces an absolute path outside every checkout root and home to a form with no local directory names (for example a fixed `<outside>/` prefix plus the base name) before `steps finish` builds the key.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `parseSectionFindings does not keep absolute paths outside the checkout and home verbatim` fails on `parseSectionFindings` returning a `/Volumes/...` location unchanged

<!-- bkit:task 4 end -->
