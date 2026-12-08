Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Polynomial ReDoS (CWE-1333) in `/\s*[\r\n]+\s*/g` lets a whitespace-padded commit subject, stats field, audit title, or dispatch reason stall CLI summary sanitization in quadratic time
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/comply.ts:233`
  - **DONE WHEN:** All five newly introduced `/\s*[\r\n]+\s*/g` single-line sanitizers (`.bkit/core/engine/commands/comply.ts:233`, `.bkit/core/engine/commands/workflow/audit-report.ts:54`, `.bkit/core/engine/commands/workflow/ledgers.ts:2230`, `.bkit/core/engine/commands/workflow/run-facts.ts:596` and `:598`, and `scripts/harvest/bkit-harvest.mjs:904`) replace the backtracking regex with a linear-time sanitizer (such as `value.split(/[\r\n]+/).map((part) => part.trim()).filter(Boolean).join(" ")`) so untrusted commit subjects, stats fields, audit finding titles, and CI dispatch messages collapse newlines in O(n) time (`docs/security.md` § Input validation, § Untrusted Content & Prompt Injection), and the rebuilt `dist/commands/comply.js`, `dist/commands/workflow/audit-report.js`, `dist/commands/workflow/ledgers.js`, and `dist/commands/workflow/run-facts.js` match
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/comply.test.ts` `buildComplianceRows sanitizes large whitespace-padded evidence in linear time without ReDoS` fails on `buildComplianceRows` stalling past 500 ms (~3.4 s measured in V8 on 50,000 spaces) when `evidence` holds a long horizontal-whitespace run due to quadratic backtracking in `/\s*[\r\n]+\s*/g`
    - `.bkit/core/engine/commands/workflow/audit-report.test.ts` `auditLedgerRows sanitizes large whitespace-padded finding titles in linear time without ReDoS` fails on `auditLedgerRows` stalling past 500 ms (~8.5 s measured in V8 on 60,000 spaces) when a finding `title` holds a long horizontal-whitespace run due to quadratic backtracking in `singleLine`
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS` fails on `bkit ledgers query --ledger=stats --brief` stalling past 500 ms when a legacy `stats` row's `rule.id` holds a 60,000-space horizontal-whitespace run due to quadratic backtracking in `cleanScalar`

<!-- bkit:task 1 end -->
