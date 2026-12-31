Verdict: FAIL
Fixed: 0

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

BLOCKED — Gap 1: TASK 18 quoted plan heading is escaped into plain text — the fix needs the planned test `a plan that quotes its own input heading keeps its whole section` rewritten by a takeover task, so no source changed. Source change, `.bkit/core/engine/commands/workflow/workflows.ts` in `inputVerb`: line 3908 old `  // A quoted plan heading is escaped, so bkit's own heading is the only one.` new `  // A quoted plan heading gets a second space: it stays a heading, and only bkit's own has one.`; line 3910 old ``    .map(([h, text]) => `## ${h}\n\n${text.replace(/^## Plan — /gm, "\\$&")}\n`)`` new ``    .map(([h, text]) => `## ${h}\n\n${text.replace(/^## (?=Plan — )/gm, "##  ")}\n`)``; then `pnpm build`, because `dist/` lands with it. Assertion rewrite, `.bkit/core/engine/commands/workflow/workflows.test.ts` line 5459: old ``    expect(r.text).toContain(`${above}\n\n\\${quoted}\n\n- Below the quote.`);`` new ``    expect(r.text).toContain(`${above}\n\n${quoted.replace(" ", "  ")}\n\n- Below the quote.`);``. Tried in a scratch copy under `tmp/`: `accepted` problems for (a), (b), (c) are 1, 3, 1 with the current code and 0, 0, 0 with the change; a really lost criterion is still reported (1); three rebuilds give identical text with the quoted line marked once; the 16 `bkit workflows input` tests pass there with the rewritten assertion. No fix keeps the planned test unchanged: it requires the `\` on the exact input of case (a).
