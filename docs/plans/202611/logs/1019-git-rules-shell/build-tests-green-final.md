Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 5

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1019-git-rules-shell-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` "the open-PR block names bkit branches push, not a raw git push" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` "the full-page PR lookup block names bkit branches push, not a raw git push" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` "the dev-push block names bkit branches push, not a raw git push" | red | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git reset HEAD~1 --soft` (a soft reset moves another agent's work) — all five hosts" | no row | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git stash list` (every stash form asks) — all five hosts" | no row | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git push origin dev` (a plain push needs the human's approval) — all five hosts" | no row | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git push --force-with-lease origin feat` (a lease push is still a push) — all five hosts" | no row | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "a force push stays denied while a plain push and a lease push ask — all five hosts" | red | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "Cursor and Antigravity ask on reset, stash and push in their own payload forms" | red | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "workflow forms of bkit branches push stay allowed on all five hosts while a raw git push asks" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "asks on git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push" | red | passed |
| 2 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "the rendered config ends on ask for a plain push, deny for a force push and ask for a lease push" | red | passed |
| 2 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "an old consumer config holding the lease allow value gives the same three verdicts after the merge" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "hands the ask tier to Antigravity's own approval prompt" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the ask advice names the rules section and no PROHIBITED list on Codex, Cursor and Antigravity" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the Codex hook holds an ask-tier command once with the advice and lets the identical retry pass" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "after a retry passes, a different ask-tier command is held again on Codex" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the Codex hook still denies a force push on every call" | passed-accepted | passed |
| 4 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the Codex hook keeps an .env read advisory" | passed-accepted | passed |
| 4 | `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git push origin dev` (a plain push needs the human's approval) — all five hosts" | no row | passed |
| 6 | `.bkit/core/engine/install/write.test.ts` "an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command" | red | passed |
| 6 | `.bkit/core/engine/install/write.test.ts` "an edited Codex driver is kept and gets a printed fix" | red | passed |
| 6 | `.bkit/core/engine/install/write.test.ts` "an edited Codex driver that already handles hold is kept with no warning" | red | passed |
| 6 | `.bkit/core/engine/install/write.test.ts` "removes the retired force-with-lease allow row and keeps the person's entries" | red | passed |
| 6 | `.bkit/core/engine/install/write.test.ts` "shipped list holds mcp__claude_ai_Linear__* for .claude/settings.json permissions.allow" | red | passed |
| 9 | `.bkit/core/engine/install/write.test.ts` "an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command" | taken-over | passed |
| 10 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "force-push flags combined with --force-with-lease stay denied in permission.bash" | red | passed |
| 11 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex" | red | passed |
| 12 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "the rendered config ends on ask for a plain push, deny for a force push and ask for a lease push" | taken-over | passed |
| 13 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "an old consumer config holding the lease allow value gives the same three verdicts after the merge" | taken-over | passed |
| 14 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "blocks force-push and asks on git reset, git stash and git push after space-separated --attr-source" | red | passed |
| 14 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "env-wrapped git --attr-source force-push stays denied on all five hooks" | red | passed |

## Gaps

None.

## Already landed

- Task 4 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the Codex hook still denies a force push on every call" — passed at the group's red, and the tests step accepted it: the deny tier already denies on every call; this test pins it so the hold-once change cannot weaken it; no red is due
- Task 4 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the Codex hook keeps an .env read advisory" — passed at the group's red, and the tests step accepted it: the secret tier already emits additionalContext; this test pins it so the hold-once change cannot deny it; no red is due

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


## Unproven

- Task 2 `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git reset HEAD~1 --soft` (a soft reset moves another agent's work) — all five hosts" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 2 `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git stash list` (every stash form asks) — all five hosts" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 2 `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git push origin dev` (a plain push needs the human's approval) — all five hosts" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 2 `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git push --force-with-lease origin feat` (a lease push is still a push) — all five hosts" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
- Task 4 `.bkit/core/engine/install/modules/index.integration.test.ts` "ASK on `git push origin dev` (a plain push needs the human's approval) — all five hosts" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
