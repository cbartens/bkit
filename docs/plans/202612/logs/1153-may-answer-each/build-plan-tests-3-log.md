Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 10: validateAuthorityTable from .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:213
SOURCE — TASK 10: required Group 4 rows (workflow:build.sensitive-file, workflow:build.check-harm, workflow:build.unsettled, prompt:plan-confirmation-boxes, prompt:owner-decision-immutability, prompt:sensitive-file-blocked, prompt:sensitive-file-fix-now) from .bkit/core/.bkit/workflows.md:1129-1137
WROTE — TASK 10: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now`
SOURCE — TASK 11: ISSUE_REF_RE, INTERNAL_LEDGER_KEY_RE, BARE_RECOMMENDED_NONE_RE from .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:43-47
SOURCE — TASK 11: validateAuthorityTable from .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:213
WROTE — TASK 11: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `validateAuthorityTable rejects prose-header leaks, backticked issue refs, non-1153 ledger keys, and mid-cell bare Recommended: none`
SOURCE — TASK 12: splitEscapedPipeRow and parseAuthorityTable from .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:120-210
WROTE — TASK 12: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes`
SOURCE — TASK 13: Active-run boundary and resolution and rule:sensitive-files row from .bkit/core/.bkit/workflows.md:1079-1119
SOURCE — TASK 13: Sensitive files rule wording from .agents/rules.md:54
WROTE — TASK 13: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope`
SOURCE — TASK 14: EXPECTED_GROUP4_COUNT from .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:43
SOURCE — TASK 14: workflow:build.check-harm and workflow:build.unsettled Group 4 rows from .bkit/core/.bkit/workflows.md:1132-1133
PASSES — TASK 14: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose`: canonical table in .bkit/core/.bkit/workflows.md already holds all 23 Group 4 rows matching EXPECTED_GROUP4_COUNT
PASSES — TASK 14: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `every ASK_POINTS entry and workflow wait maps to a classified row`: canonical table in .bkit/core/.bkit/workflows.md already defines workflow:build.check-harm and workflow:build.unsettled as Group 4 rows
