Enforced: true
Red: 6
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1153-may-answer-each-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose" | red | failure: [ { "file": ".bkit/core/.bkit/workflows.md", "point": "<section>", "invariant": "missing heading \"#### Managed-run ask-point authority\"", "recovery": "Add \"#### Managed-run ask-point authority\" with the canonical six-column table to .bkit/core/.bkit/workflows.md." } ]: expected [ { …(4) } ] to deeply equal [] |
| 1 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "every ASK_POINTS entry and workflow wait maps to a classified row" | red | failure: [ { "file": ".bkit/core/.bkit/workflows.md", "point": "<section>", "invariant": "missing heading \"#### Managed-run ask-point authority\"", "recovery": "Add \"#### Managed-run ask-point authority\" with the canonical six-column table to .bkit/core/.bkit/workflows.md." } ]: expected [ { …(4) } ] to deeply equal [] |
| 1 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist" | red | failure: [ { "file": ".bkit/core/.bkit/workflows.md", "point": "<section>", "invariant": "missing heading \"#### Managed-run ask-point authority\"", "recovery": "Add \"#### Managed-run ask-point authority\" with the canonical six-column table to .bkit/core/.bkit/workflows.md." } ]: expected [ { …(4) } ] to deeply equal [] |
| 2 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table" | red | failure: [ { "file": ".bkit/core/.bkit/workflows.md", "point": "<section>", "invariant": "missing heading \"#### Managed-run ask-point authority\"", "recovery": "Add \"#### Managed-run ask-point authority\" with the canonical six-column table to .bkit/core/.bkit/workflows.md." } ]: expected [ { …(4) } ] to deeply equal [] |
| 2 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager" | red | failure: decide-or-ask must reference active managed-run marker: expected '**Decide or ask:** At a workflow\'s d…' to contain 'bkit-outbox/manage/*/active' |
| 2 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 rules and prompts never delegate authority to the manager" | red | failure: [ { "file": ".bkit/workflows.md", "point": "<section>", "invariant": "missing heading \"#### Managed-run ask-point authority\"", "recovery": "Add \"#### Managed-run ask-point authority\" with the canonical six-column table to .bkit/workflows.md." } ]: expected [ Array(1) ] to deeply equal [] |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ask-point-authority.test.ts

Found 0 warnings and 0 errors.
Finished in 141ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ask-point-authority.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (6 tests | 6 failed) 18ms
   ❯ managed-run ask-point authority (6)
     × canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose 5ms
     × every ASK_POINTS entry and workflow wait maps to a classified row 2ms
     × every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist 1ms
     × rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table 2ms
     × Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager 5ms
     × Group 4 rules and prompts never delegate authority to the manager 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose
AssertionError: [
  {
    "file": ".bkit/core/.bkit/workflows.md",
    "point": "<section>",
    "invariant": "missing heading \"#### Managed-run ask-point authority\"",
    "recovery": "Add \"#### Managed-run ask-point authority\" with the canonical six-column table to .bkit/core/.bkit/workflows.md."
  }
]: expected [ { …(4) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "file": ".bkit/core/.bkit/workflows.md",
+     "invariant": "missing heading \"#### Managed-run ask-point authority\"",
+     "point": "<section>",
+     "recovery": "Add \"#### Managed-run ask-point authority\" with the canonical six-column table to .bkit/core/.bkit/workflows.md.",
+   },
+ ]

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:402:63
    400|     const coreMd = readRepo(CORE_WORKFLOWS_DOC);
    401|     const diagnostics = validateAuthorityTable(coreMd, CORE_WORKFLOWS_…
    402|     expect(diagnostics, JSON.stringify(diagnostics, null, 2)).toEqual(…
       |                                                               ^
    403|
    404|     const { rows } = parseAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > every ASK_POINTS entry and workflow wait maps to a classified row
AssertionError: [
  {
    "file": ".bkit/core/.bkit/workflows.md",
    "point": "<section>",
    "invariant": "missing heading \"#### Managed-run ask-point authority\"",
    "recovery": "Add \"#### Managed-run ask-point authority\" with the canonical six-column table to .bkit/core/.bkit/workflows.md."
  }
]: expected [ { …(4) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "file": ".bkit/core/.bkit/workflows.md",
+     "invariant": "missing heading \"#### Managed-run ask-point authority\"",
+     "point": "<section>",
+     "recovery": "Add \"#### Managed-run ask-point authority\" with the canonical six-column table to .bkit/core/.bkit/workflows.md.",
+   },
+ ]

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:457:63
    455|     const coreMd = readRepo(CORE_WORKFLOWS_DOC);
    456|     const { rows, diagnostics } = parseAuthorityTable(coreMd, CORE_WOR…
    457|     expect(diagnostics, JSON.stringify(diagnostics, null, 2)).toEqual(…
       |                                                               ^
    458|
    459|     const byPoint = new Map(rows.map((r) => [r.point, r]));

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist
AssertionError: [
  {
    "file": ".bkit/core/.bkit/workflows.md",
    "point": "<section>",
    "invariant": "missing heading \"#### Managed-run ask-point authority\"",
    "recovery": "Add \"#### Managed-run ask-point authority\" with the canonical six-column table to .bkit/core/.bkit/workflows.md."
  }
]: expected [ { …(4) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "file": ".bkit/core/.bkit/workflows.md",
+     "invariant": "missing heading \"#### Managed-run ask-point authority\"",
+     "point": "<section>",
+     "recovery": "Add \"#### Managed-run ask-point authority\" with the canonical six-column table to .bkit/core/.bkit/workflows.md.",
+   },
+ ]

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:548:63
    546|     const coreMd = readRepo(CORE_WORKFLOWS_DOC);
    547|     const { rows, diagnostics } = parseAuthorityTable(coreMd, CORE_WOR…
    548|     expect(diagnostics, JSON.stringify(diagnostics, null, 2)).toEqual(…
       |                                                               ^
    549|
    550|     const ruleEntries = parseRuleEntries(readRepo(INSTRUCTIONS_DOC));

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table
AssertionError: [
  {
    "file": ".bkit/core/.bkit/workflows.md",
    "point": "<section>",
    "invariant": "missing heading \"#### Managed-run ask-point authority\"",
    "recovery": "Add \"#### Managed-run ask-point authority\" with the canonical six-column table to .bkit/core/.bkit/workflows.md."
  }
]: expected [ { …(4) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "file": ".bkit/core/.bkit/workflows.md",
+     "invariant": "missing heading \"#### Managed-run ask-point authority\"",
+     "point": "<section>",
+     "recovery": "Add \"#### Managed-run ask-point authority\" with the canonical six-column table to .bkit/core/.bkit/workflows.md.",
+   },
+ ]

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:584:85
    582|     );
    583|
    584|     expect(coreParsed.diagnostics, JSON.stringify(coreParsed.diagnosti…
       |                                                                                     ^
    585|     expect(renderedParsed.diagnostics, JSON.stringify(renderedParsed.d…
    586|       [],

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager
AssertionError: decide-or-ask must reference active managed-run marker: expected '**Decide or ask:** At a workflow\'s d…' to contain 'bkit-outbox/manage/*/active'

Expected: "bkit-outbox/manage/*/active"
Received: "**Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Otherwise** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row; an `Accept` taken this way stays assumed until the human confirms it. A manager that runs workflows is an orchestrator."

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:604:76
    602|       const bullet = renderedRules.get(ruleId);
    603|       expect(bullet, `missing rule "${ruleId}" in ${RENDERED_RULES_DOC…
    604|       expect(bullet, `${ruleId} must reference active managed-run mark…
       |                                                                            ^
    605|         "bkit-outbox/manage/*/active",
    606|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > Group 4 rules and prompts never delegate authority to the manager
AssertionError: [
  {
    "file": ".bkit/workflows.md",
    "point": "<section>",
    "invariant": "missing heading \"#### Managed-run ask-point authority\"",
    "recovery": "Add \"#### Managed-run ask-point authority\" with the canonical six-column table to .bkit/workflows.md."
  }
]: expected [ Array(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "file": ".bkit/workflows.md",
+     "invariant": "missing heading \"#### Managed-run ask-point authority\"",
+     "point": "<section>",
+     "recovery": "Add \"#### Managed-run ask-point authority\" with the canonical six-column table to .bkit/workflows.md.",
+   },
+ ]

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:647:93
    645|       RENDERED_WORKFLOWS_DOC,
    646|     );
    647|     expect(renderedParsed.diagnostics, JSON.stringify(renderedParsed.d…
       |                                                                                             ^
    648|       [],
    649|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  6 failed (6)
   Start at  20:06:19
   Duration  243ms (transform 66%, tests 12%, import 11%, setup 10%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-8S6skW/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
