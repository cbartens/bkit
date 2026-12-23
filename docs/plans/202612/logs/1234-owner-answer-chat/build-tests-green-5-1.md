Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1234-owner-answer-chat-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 15 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" | taken-over | passed |
| 16 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the owner-answer ask reason names an owner answer, not a production command" | red | passed |

## Gaps

None.

## Taken over

- Task 15 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" — taken over from Task 9; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity", () => {
     const hostRule = ownerAskHostRuleHosts();
     // Antigravity cannot prompt, so no verification lifts its refusal.
     expect(hostRule.has("antigravity")).toBe(false);
     // Cursor has no passing verification run, so its managed-run refusal stays
     expect(hostRule.has("cursor")).toBe(false);
     for (const host of ALL_HOSTS) {
       for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
         const expected = expectedOwnerApply(host, mode, hostRule);
         expect(productionTiers(OWNER_APPLY_FORMS, host, mode), `${host} in ${mode}`).toEqual(
           OWNER_APPLY_FORMS.map((command) => ({ command, ...expected })),
         );
       }
     }
  +  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
  +    classifyShell: Classify;
  +  };
     // Cursor's managed-run verdict is the hard refusal; its chat verdict stays an ask
     expect(classifyShell(OWNER_APPLY_LITERAL, "cursor", guardedCtx(tmp, "managed"))).toMatchObject({
       tier: "deny",
       table: "hard",
     });
     expect(classifyShell(OWNER_APPLY_LITERAL, "cursor", guardedCtx(tmp, "chat"))).toMatchObject({
       tier: "ask",
       id: "decisions-apply-owner",
     });
     // the managed-run ask on Claude names the owner-apply row
  -  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
  -    classifyShell: Classify;
  -  };
     expect(classifyShell(OWNER_APPLY_LITERAL, "claude", guardedCtx(tmp, "managed"))).toMatchObject({
       tier: "ask",
       id: "decisions-apply-owner",
     });
     // another --by value is not the owner and stays allowed everywhere
     const worker = "bkit decisions apply --file=d.md --by=worker --answer=Q1=A";
     for (const host of ALL_HOSTS) {
       for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
         expect({ host, mode, rows: productionTiers([worker], host, mode) }).toEqual({
           host,
           mode,
           rows: [{ command: worker, tier: null, table: undefined }],
         });
       }
     }
   });
  ```

- Task 16 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the owner-answer ask reason names an owner answer, not a production command" — taken over from Task 11; recorded `red` after the rewrite

  ```diff
   it("the owner-answer ask reason names an owner answer, not a production command", () => {
     // Claude Code asks in every mode; Cursor asks in a chat and a workflow run (it keeps the managed-run refusal)
     const cases: ["claude" | "cursor", GuardContextName][] = [
       ["claude", "chat"],
       ["claude", "workflow"],
       ["claude", "managed"],
       ["cursor", "chat"],
       ["cursor", "workflow"],
     ];
     for (const [host, mode] of cases) {
       const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-owner-reason-"));
       try {
         const { decision, raw } = hostCall(host, contextRepo(mode), state)(OWNER_APPLY);
         expect({ host, mode, decision }).toEqual({ host, mode, decision: "ask" });
         const doc = JSON.parse(raw) as {
           hookSpecificOutput?: { permissionDecisionReason?: string };
           user_message?: string;
           agent_message?: string;
         };
         const texts = [
           doc.hookSpecificOutput?.permissionDecisionReason,
           doc.user_message,
           doc.agent_message,
         ].filter((text) => text !== undefined);
         expect(texts.length, `${host} ${mode} carries a reason`).toBe(REASON_FIELDS[host]);
         for (const text of texts) {
           expect(typeof text, `${host} ${mode} reason`).toBe("string");
           expect(text, `${host} ${mode}`).not.toMatch(/production command/i);
           expect(text, `${host} ${mode}`).not.toContain("Git, CI & Merges");
           expect(text, `${host} ${mode}`).toMatch(/as the owner/i);
           expect(text, `${host} ${mode}`).toMatch(/only the owner/i);
           expect(text, `${host} ${mode}`).toContain(OWNER_APPLY);
         }
       } finally {
         fs.rmSync(state, { recursive: true, force: true });
       }
     }
     // the production ask keeps its own text
     const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-owner-reason-"));
     try {
       const { decision, raw } = hostCall(
         "claude",
         contextRepo("chat"),
         state,
       )("git push origin main");
       expect(decision).toBe("ask");
       expect(raw).toContain("this is a production command");
     } finally {
       fs.rmSync(state, { recursive: true, force: true });
     }
   });
  ```

