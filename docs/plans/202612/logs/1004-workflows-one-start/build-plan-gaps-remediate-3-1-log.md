Verdict: PASS
Fixed: 3

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: ship drops the prompt issue when a branch is named like the issue key — a word the tracker reads as an issue stays in the prompt text after a branch answer; red then green for Linear and Jira (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — Gap 2: `<reference> continue` no longer picks the issue — a trailing `continue` is dropped before the reference is read, and `not #101 continue` asks again; red then green (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — Gap 3: a reference inside a longer word picks an issue — the whole word has to be the reference; red then green for `#101/#102`, `not:#101`, `!#101`, `!ENG-101` (.bkit/core/engine/commands/workflow/workflows.ts)
