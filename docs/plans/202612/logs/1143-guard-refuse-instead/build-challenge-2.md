Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A repo-root `opencode.json` from a PR or third-party repo plants a V2 `permissions` ask rule whose `action` or `resource` holds line breaks, and `bkit check` copies it raw into `.bkit/advisories.md`, forging a separate blocker-severity advisory with its own `**Action:**` under the file's "INSTRUCTIONS FOR AN AI AGENT" banner (and raw control characters in the console checklist)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/host-permissions.ts:114` · **Goal:** unnamed-attacker · **Confidence:** proven · **Evidence:** `host-permissions.ts:112-114` pushes `rule["action"]` and `rule["resource"]` unchanged; `askFinding` joins the entries into `detect` with no folding or length cap (`host-permissions.ts:245`, `:253`); `renderAdvisoriesMarkdown` writes `**Detect:** ${f.detect}` raw (`.bkit/core/engine/checks/after/index.ts:216`) under `ADVISORIES_AGENT_INSTRUCTIONS` ("copy this file … into a coding assistant to apply each item", `index.ts:76-77`), and `formatChecklist` prints it to the console (`index.ts:143`). Probe on the built `dist/` (2026-12-24, private TMPDIR): a repo-root `opencode.json` holding one V2 ask rule with line breaks in `resource` made `renderAdvisoriesMarkdown` emit a second `## ` heading at blocker severity after `## 1/1 [advisory] host-local-ask-opencode-json`; the user-level path also produced a forged second `**Action:**` line. The shared helper `oneLine` (`.bkit/core/engine/shared/text.ts:37`) folds line breaks, C0/C1 controls and U+2028/U+2029 and caps length, and no file under `.bkit/core/engine/checks/` uses it. V1 `permission` keys reach the same sink (`host-permissions.ts:121`, `:125`). Plan § Security & Privacy marks User Input "not applicable"; `docs/security.md` § Untrusted Content & Prompt Injection lists diffs as attacker-controlled text; `.agents/rules.md` § Threat model keeps the severity because an outside party triggers it. Same class, another advisory, still open: deferral `864-move-project-docs-challenge-low-bkit-core-engine-checks-after-tools-ts-506`.
  - **DONE WHEN:** each entry `askFinding` prints passes through `oneLine` with a length cap, so the `detect` text of every `host-local-ask-*` and `host-user-ask-*` finding (V2 `action` / `resource` and, on the same path, V1 `permission` keys) holds no line break, C0/C1 control character or U+2028/U+2029; `renderAdvisoriesMarkdown` over one such finding yields exactly one `## ` heading and one `**Action:**` line; every existing test in both `host-permissions` test files still passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectHostPermissionAsks › keeps a V2 permissions rule with line breaks and control characters on one line of the ask advisory` fails on the `host-local-ask-opencode-json` detect text holding a line break and an escape character, so `renderAdvisoriesMarkdown` emits a second `## ` heading
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › caps a long V2 permissions resource in the ask advisory` fails on the detect text carrying the whole 10,000-character `resource`

<!-- bkit:task 1 end -->
