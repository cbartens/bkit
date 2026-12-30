Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1272-use-evidence-summaries-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "agent prompts ask for checks and evidence, not a running record of reasoning" | red | failure: expected [ …(3) ] to deeply equal [] |
| 1 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "a short explanation of a verdict is allowed" | red | failure: expected [ …(3) ] to deeply equal [] |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/repo/agent-wording.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1272-use-evidence-summaries
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/agent-wording.test.ts

```

## Runner output — `.bkit/core/engine/audits/repo/agent-wording.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1272-use-evidence-summaries
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/agent-wording.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1272-use-evidence-summaries

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts (17 tests | 2 failed) 226ms
   ✓ agent wording (9)
     ✓ markdown sources never say an agent gets around or past a check 28ms
     ✓ the Edit tools rule still keeps file edits on the edit and write tools 7ms
     ✓ markdown sources never call inline subagent work fake or not compliance 10ms
     ✓ the instructions register names no rule, clause or tag no-fake-subagents 4ms
     ✓ markdown sources never say recovery bypasses a gate 9ms
     ✓ bkit docs never call an agent's action faked, fabricated or tampered 9ms
     ✓ hook and engine sources never say an agent gets around or past a check 42ms
     ✓ engine sources never call a refused input forged or smuggled 20ms
     ✓ installed copies in this checkout carry none of the swept phrases 70ms
   ❯ agent prompts ask for evidence, not reasoning (2)
     × agent prompts ask for checks and evidence, not a running record of reasoning 7ms
     × a short explanation of a verdict is allowed 1ms
   ✓ design and plan sources follow the Decision order (3)
     ✓ design prompts name the Decision order step and goal 1ms
     ✓ plan prompts and template name the Decision order step and goal 1ms
     ✓ no source keeps a competing tie-break 17ms
   ✓ debug readers and the ledger corrector respect owner decisions (3)
     ✓ the decisions corrector leaves owner rows to the owner 0ms
     ✓ the decisions corrector reports a stale owner decision as a finding and writes nothing 0ms
     ✓ debug diagnosis reads decisions and remediation names decision provenance 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/agent-wording.test.ts > agent prompts ask for evidence, not reasoning > agent prompts ask for checks and evidence, not a running record of reasoning
AssertionError: expected [ …(3) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".bkit/core/prompts/bkit-debug-failure-diagnose.md:189: [Append-only ReAct blocks, one `Hypothesis {N}` per hypothesis. Empty in the stub, and filled by appending with Bash `echo >>` as the work g",
+   ".bkit/core/prompts/bkit-debug-failure-diagnose.md:193: #### Reason",
+   ".bkit/core/prompts/bkit-debug-failure-diagnose.md:99: 11. Record every hypothesis in **Create**, dismissed ones included:",
+ ]

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts:313:42
    311|     const prompts = mdIn(PR).map((rel) => ({ rel, lines: readLines(rel…
    312|     expect(prompts.map((s) => s.rel)).toContain(DIAGNOSE);
    313|     expect(reasoningRecordHits(prompts)).toEqual([]);
       |                                          ^
    314|
    315|     const diagnose = readLines(DIAGNOSE);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/repo/agent-wording.test.ts > agent prompts ask for evidence, not reasoning > a short explanation of a verdict is allowed
AssertionError: expected [ …(3) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".bkit/core/prompts/bkit-debug-failure-diagnose.md:189: [Append-only ReAct blocks, one `Hypothesis {N}` per hypothesis. Empty in the stub, and filled by appending with Bash `echo >>` as the work g",
+   ".bkit/core/prompts/bkit-debug-failure-diagnose.md:193: #### Reason",
+   ".bkit/core/prompts/bkit-debug-failure-diagnose.md:99: 11. Record every hypothesis in **Create**, dismissed ones included:",
+ ]

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts:340:71
    338|     const diagnose = readLines(DIAGNOSE);
    339|     expect(diagnose).toContain("## Mode Reasoning");
    340|     expect(reasoningRecordHits([{ rel: DIAGNOSE, lines: diagnose }])).…
       |                                                                       ^
    341|   });
    342| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 15 passed (17)
   Start at  07:23:19
   Duration  399ms (tests 86%, setup 6%, transform 4%, import 4%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-kVXzWZ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
