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
| 9 | `.bkit/core/engine/install/write.test.ts` "an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 9 `.bkit/core/engine/install/write.test.ts` "an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command" — taken over from Task 6; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command", () => {
       const dst = seed();
  -    expect(fs.readFileSync(dst, "utf-8")).not.toContain("hold");
  +    expect(fs.readFileSync(dst, "utf-8")).not.toContain('"hold"');
       const { warned, ws } = runWithWarnings(dst);
       const result = fs.readFileSync(dst, "utf-8");
       expect(result).toContain(HOLD_TEST);
       expect(ws.writes).toEqual([{ path: dst, action: "write" }]);
       expect(warned).toBe("");
   
       const again = makeWriteSet();
       writeTier2(SRC, dst, TOKENS, "slash-comment", false, again);
       expect(again.writes).toEqual([]);
     });
  ```

