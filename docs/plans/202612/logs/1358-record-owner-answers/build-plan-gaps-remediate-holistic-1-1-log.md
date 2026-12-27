Verdict: PASS
Fixed: 4

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
DONE — Gap 1: question-option-format.test.ts (every answer branch after a lettered question accepts the option letter) — restored canonical letter-reply sentence in bkit-ship.md while keeping workflows word ceiling at 58512 (.bkit/core/workflows/bkit-ship.md)
DONE — Gap 2: question-option-format.test.ts (every answer-routing step maps a lettered reply to its option name) — restored canonical letter-reply sentence in bkit-ship.md Confirm Assumed Items step 3 (.bkit/core/workflows/bkit-ship.md)
DONE — Gap 3: settings-ask-rules.test.ts (.claude/settings.json has no curl/wget ask row) — updated assertion for removed owner-answer ask rows while keeping empty generated ask and deny checks (.bkit/core/engine/audits/templates/settings-ask-rules.test.ts)
DONE — Gap 4: files.integration.test.ts (detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json) — replaced obsolete --by=owner ask-row drift test with no-owner-ask, consumer-ask preservation, and missing-deny drift checks (.bkit/core/engine/checks/before/files.integration.test.ts)
