Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1127-build-agents-read-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 19 | `.bkit/core/engine/render/hosts.test.ts` "renders column-zero skill read examples and scoped read instructions for every build writer" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 19 `.bkit/core/engine/render/hosts.test.ts` "renders column-zero skill read examples and scoped read instructions for every build writer" — taken over from Task 11; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("renders column-zero skill read examples and scoped read instructions for every build writer", () => {
     const writers = [
       "bkit-build-plan-tests",
       "bkit-build-plan-tasks",
       "bkit-build-plan-gaps-remediate",
     ];
     const models = new Map(writers.map((name) => [name, "gpt-6-astra"]));
     for (const name of writers) {
       const source = fs.readFileSync(path.resolve(__dirname, "../../prompts", `${name}.md`), "utf-8");
       const rendered = [
         applyEffortRemap(substituteWorkflow(source, "github").output, effortMap, "claude"),
         applyT3(source, models, effortMap),
         applyCodexAgent(source, models, effortMap),
         applyOpencodeAgent(source, models, effortMap),
         applyAntigravityPrompt(source, models, effortMap),
       ];
       for (const text of rendered) {
         const unescaped = text.replace(/\\"/g, '"');
         // The output example shows the literal line at column zero with a backticked path.
         expect(unescaped, `${name} column-zero example`).toMatch(/^SKILL — read: `[^`\n]+`/m);
         // Read scope: only open tasks' skills, read before edits, never run scripts, one linked file.
         expect(unescaped, `${name} open tasks`).toMatch(/open task/i);
         expect(unescaped, `${name} before edits`).toMatch(/before (?:any )?(?:edit|coding|writing)/i);
         expect(unescaped, `${name} no scripts`).toMatch(
           /(?:never|not) (?:execute|run)[^\n]*script|scripts?[^\n]*(?:never|not) (?:executed|run)/i,
         );
         expect(unescaped, `${name} one linked file`).toMatch(/at most one[^\n]*linked/i);
  +      // A fresh invocation re-reads every briefed skill, even one an earlier invocation logged.
  +      expect(unescaped, `${name} re-read in each invocation`).toMatch(
  +        /before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged/i,
  +      );
  +      expect(unescaped, `${name} one log line per path per invocation`).toMatch(
  +        /one line per path per invocation/i,
  +      );
  +      expect(unescaped, `${name} no skip-if-logged`).not.toMatch(
  +        /skip[^\n]*(?:already|earlier)[^\n]*(?:logged|read)/i,
  +      );
       }
     }
     const remediation = fs.readFileSync(
       path.resolve(__dirname, "../../prompts", "bkit-build-plan-gaps-remediate.md"),
       "utf-8",
     );
     const rendered = [
       applyEffortRemap(substituteWorkflow(remediation, "github").output, effortMap, "claude"),
       applyT3(remediation, models, effortMap),
       applyCodexAgent(remediation, models, effortMap),
       applyOpencodeAgent(remediation, models, effortMap),
       applyAntigravityPrompt(remediation, models, effortMap),
     ];
     for (const text of rendered) {
       expect(text).toMatch(/gap's group|group of the gap|the gap's `?group/i);
       expect(text).toMatch(/earlier remediation rounds?/i);
  +    expect(text).toMatch(/read those paths even when earlier remediation rounds logged them/i);
     }
   });
  ```

