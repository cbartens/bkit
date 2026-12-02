Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1019-git-rules-shell-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 12 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "the rendered config ends on ask for a plain push, deny for a force push and ask for a lease push" | taken-over | passed |
| 13 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "an old consumer config holding the lease allow value gives the same three verdicts after the merge" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 12 `.bkit/core/engine/install/modules/opencode.integration.test.ts` "the rendered config ends on ask for a plain push, deny for a force push and ask for a lease push" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("the rendered config ends on ask for a plain push, deny for a force push and ask for a lease push", () => {
       const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, "github", "openrouter"));
       expect(pushVerdicts(parsed.permission.bash)).toEqual(PUSH_VERDICTS);
       const keys = Object.keys(parsed.permission.bash);
  -    expect(keys.at(-1)).toBe("git push --force-with-lease*");
  +    expect(keys.indexOf("git push --force-with-lease*")).toBe(keys.indexOf("git push -f*") + 1);
  +    expect(keys.indexOf("git push --force-with-lease*")).toBeLessThan(
  +      keys.indexOf("git push --force *"),
  +    );
       expect(parsed.permission.bash["git push*"]).toBe("ask");
       expect(keys.indexOf("git push*")).toBeLessThan(keys.indexOf("git push --force*"));
     });
  ```

- Task 13 `.bkit/core/engine/install/modules/opencode.integration.test.ts` "an old consumer config holding the lease allow value gives the same three verdicts after the merge" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("an old consumer config holding the lease allow value gives the same three verdicts after the merge", () => {
       // The shape an install of the previous release wrote: the lease key held "allow",
       // right after the force deny rows, with a consumer-only key after the template's keys.
       const DST = path.join(".opencode", "opencode.json");
       fs.mkdirSync(".opencode", { recursive: true });
       fs.writeFileSync(
         DST,
         JSON.stringify({
           permission: {
             bash: {
               "git push --force*": "deny",
               "git push -f*": "deny",
               "git push --force-with-lease*": "allow",
               "git push --force *": "deny",
               "git push * --force": "deny",
               "my-own-tool*": "ask",
             },
           },
         }),
         "utf-8",
       );
       reconcileOpencodeJson(
         renderOpencodeJson(TEMPLATE, "github", "openrouter"),
         DST,
         false,
         makeWriteSet(),
       );
       const bash = JSON.parse(fs.readFileSync(DST, "utf-8")).permission.bash as Record<
         string,
         string
       >;
       expect(bash["git push --force-with-lease*"]).toBe("ask");
       expect(bash["my-own-tool*"]).toBe("ask");
       expect(pushVerdicts(bash)).toEqual(PUSH_VERDICTS);
  -    // The template's key order wins, so the consumer-only key lands after the lease row and
  -    // cannot reorder it: the lease row is still after every force deny row.
  +    // The template's key order wins, keeping the lease row immediately after "git push -f*"
  +    // and ahead of the anywhere-force deny rows so combined force flags stay denied.
       const keys = Object.keys(bash);
  -    expect(keys.indexOf("git push --force-with-lease*")).toBeGreaterThan(
  +    expect(keys.indexOf("git push --force-with-lease*")).toBe(keys.indexOf("git push -f*") + 1);
  +    expect(keys.indexOf("git push --force-with-lease*")).toBeLessThan(
         keys.indexOf("git push * --force"),
       );
     });
  ```

