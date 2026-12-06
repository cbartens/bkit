Enforced: true
Red: 6
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1172-word-agent-instructions-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "markdown sources never say an agent gets around or past a check" | red | failure: expected [ …(33) ] to deeply equal [] |
| 1 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "the Edit tools rule still keeps file edits on the edit and write tools" | red | failure: expected '- **Edit tools:** Change file content…' to contain 'edit and write tools, not shell comma…' |
| 2 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "markdown sources never call inline subagent work fake or not compliance" | red | failure: expected [ Array(1) ] to deeply equal [] |
| 2 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "the instructions register names no rule, clause or tag no-fake-subagents" | red | failure: expected [ …(4) ] to deeply equal [] |
| 3 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "markdown sources never say recovery bypasses a gate" | red | failure: expected [ …(7) ] to deeply equal [] |
| 4 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "bkit docs never call an agent's action faked, fabricated or tampered" | red | failure: expected [ …(3) ] to deeply equal [] |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/repo/agent-wording.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1172-word-agent-instructions
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/agent-wording.test.ts

```

## Runner output — `.bkit/core/engine/audits/repo/agent-wording.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1172-word-agent-instructions
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/agent-wording.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1172-word-agent-instructions

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts (6 tests | 6 failed) 69ms
   ❯ agent wording (6)
     × markdown sources never say an agent gets around or past a check 31ms
     × the Edit tools rule still keeps file edits on the edit and write tools 8ms
     × markdown sources never call inline subagent work fake or not compliance 9ms
     × the instructions register names no rule, clause or tag no-fake-subagents 5ms
     × markdown sources never say recovery bypasses a gate 7ms
     × bkit docs never call an agent's action faked, fabricated or tampered 9ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/agent-wording.test.ts > agent wording > markdown sources never say an agent gets around or past a check
AssertionError: expected [ …(33) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".bkit/core/.agents/rules.md:49: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-audit-generate.md:73: - NEVER retry or reword a blocked call to get past it.",
+   ".bkit/core/prompts/bkit-audit-generate.md:92: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-build-challenge-1.md:46: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-build-challenge-2.md:46: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-build-plan-convert.md:52: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-build-plan-current.md:41: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-build-plan-gaps-remediate.md:53: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-build-plan-tasks.md:58: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-build-plan-tests.md:52: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-build-plan-verify.md:48: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-debug-abort-handover.md:37: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-debug-failure-diagnose.md:50: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-debug-failure-remediate.md:49: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-debug-failure-reproduce.md:45: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-debug-failure-soak.md:56: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-design-generate.md:46: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-design-organise.md:40: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-design-review-1.md:48: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-design-review-2.md:44: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-design-spike.md:51: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-design-update.md:46: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-plan-generate.md:80: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-plan-update.md:64: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-ship-conflict-resolve.md:43: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-ship-deferred-sweep.md:43: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-ship-update-docs.md:42: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-utility-update-decisions.md:44: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-utility-update-deferrals.md:61: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-utility-update-documentation.md:41: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-utility-update-failures.md:61: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-utility-update-knowledge.md:44: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+   ".bkit/core/prompts/bkit-utility-update-roadmap.md:62: - **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-",
+ ]

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts:114:18
    112|   it("markdown sources never say an agent gets around or past a check"…
    113|     const hits = findHits(markdownSources(), /\bget(s|ting)? (around|p…
    114|     expect(hits).toEqual([]);
       |                  ^
    115|   });
    116|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/audits/repo/agent-wording.test.ts > agent wording > the Edit tools rule still keeps file edits on the edit and write tools
AssertionError: expected '- **Edit tools:** Change file content…' to contain 'edit and write tools, not shell comma…'

Expected: "edit and write tools, not shell commands, so pre-edit gates see every change"
Received: "- **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-edit gates. Exceptions: files generated by scripts, bulk mechanical rewrites, and appending a log line to your own step output file with `>>`."

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts:121:20
    119|     const bullet = rules.lines.find((l) => l.startsWith("- **Edit tool…
    120|     expect(bullet).toBeDefined();
    121|     expect(bullet).toContain(
       |                    ^
    122|       "edit and write tools, not shell commands, so pre-edit gates see…
    123|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/audits/repo/agent-wording.test.ts > agent wording > markdown sources never call inline subagent work fake or not compliance
AssertionError: expected [ Array(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".bkit/core/.agents/rules.md:164: - **No fake subagents:** An orchestrator inlining subagent steps or producing their output directly (the same artifact) is not compliance.",
+ ]

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts:131:18
    129|   it("markdown sources never call inline subagent work fake or not com…
    130|     const hits = findHits(markdownSources(), /\bfake subagents?\b|\bno…
    131|     expect(hits).toEqual([]);
       |                  ^
    132|   });
    133|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/audits/repo/agent-wording.test.ts > agent wording > the instructions register names no rule, clause or tag no-fake-subagents
AssertionError: expected [ …(4) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".bkit/instructions.md:2165: ### no-fake-subagents",
+   ".bkit/instructions.md:6724: - tags: no-fake-subagents",
+   ".bkit/instructions.md:10820: [no-fake-subagents] Subagents invoked (`@bkit-build-challenge-1` and `@bkit-build-challenge-2`, no inline work)",
+   ".bkit/instructions.md:11111: [no-fake-subagents] Subagents invoked (`@bkit-design-brainstorm-ideate-1`, `@bkit-design-brainstorm-ideate-2`, `@bkit-design-brainstorm-idea",
+ ]

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts:139:18
    137|       /no-fake-subagents/,
    138|     );
    139|     expect(hits).toEqual([]);
       |                  ^
    140|   });
    141|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/audits/repo/agent-wording.test.ts > agent wording > markdown sources never say recovery bypasses a gate
AssertionError: expected [ …(7) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".bkit/core/.agents/rules.md:69: - **Recovery precedence:** When a `bkit` command fails, use the recovery route the command or step names first, within its limit. **If** the",
+   ".bkit/core/workflows/bkit-auto.md:41: - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required informat",
+   ".bkit/core/workflows/bkit-build.md:42: - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required informat",
+   ".bkit/core/workflows/bkit-debug.md:42: - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required informat",
+   ".bkit/core/workflows/bkit-design.md:41: - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required informat",
+   ".bkit/core/workflows/bkit-plan.md:41: - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required informat",
+   ".bkit/core/workflows/bkit-ship.md:41: - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required informat",
+ ]

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts:144:18
    142|   it("markdown sources never say recovery bypasses a gate", () => {
    143|     const hits = findHits(markdownSources(), /\bbypass(es|ing)? (a |th…
    144|     expect(hits).toEqual([]);
       |                  ^
    145|   });
    146|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/audits/repo/agent-wording.test.ts > agent wording > bkit docs never call an agent's action faked, fabricated or tampered
AssertionError: expected [ …(3) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".bkit/core/.bkit/authoring.md:560: - Agents NEVER tick a human-confirmation box. A box an agent ticks fakes the owner's approval.",
+   ".bkit/core/.bkit/jsonl.md:80: - **`ts` is never a literal.** Do not hand-type it, copy it from an example row or the line above, or take it from `date +%s%3N`, which does",
+   ".bkit/core/.bkit/workflows.md:45: A host with a helper fallback budget initializes `tests progress` before dispatch and consumes its `remainingMs` while waiting. The dispatch",
+ ]

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts:151:18
    149|       findHits(bkitDocSources(), p, TAMPER_EXEMPT),
    150|     );
    151|     expect(hits).toEqual([]);
       |                  ^
    152|   });
    153| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  6 failed (6)
   Start at  19:29:32
   Duration  186ms (tests 65%, setup 17%, transform 16%, worker 2%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-dEtHZC/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
