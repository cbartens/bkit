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
| 27 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" | taken-over | passed |
| 28 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` ""$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner" | taken-over | passed |
| 29 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the variable form of decisions apply --by=owner gets the same verdict on all five hosts" | taken-over | passed |
| 30 | `.bkit/core/engine/install/modules/index.integration.test.ts` "decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict" | taken-over | passed |
| 31 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 27 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" — taken over from Task 20; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity", () => {
     const hostRule = ownerAskHostRuleHosts();
     // Antigravity cannot prompt, so no verification lifts its refusal.
     expect(hostRule.has("antigravity")).toBe(false);
     // Cursor has no passing verification run, so its managed-run refusal stays
     expect(hostRule.has("cursor")).toBe(false);
     const repo = ownerAnswerRepo();
     const bkit = resolveBkitBinary(repo);
     const standard = [
       standardOwnerAnswer(bkit),
       standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A"),
       `cd "${repo}" && ${standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A")}`,
     ];
     const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
       classifyShell: Classify;
     };
     const verdictOf = (command: string, host: string, mode: GuardMode) =>
       ownerVerdictRow(classifyShell, repo, command, host, mode);
     for (const host of ALL_HOSTS) {
       for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
         const expected = expectedOwnerApply(host, mode, hostRule);
         // the standard form keeps the host's and mode's verdict
  -      for (const command of standard) {
  +      for (const fixture of standard) {
  +        const command = codexRetry(bkit, fixture, host);
           expect(verdictOf(command, host, mode)).toEqual({ host, mode, command, ...expected });
         }
         // the bare, `--by owner`, relative-path and cli.js forms are refused everywhere
         for (const command of OWNER_APPLY_FORMS) {
           expect(verdictOf(command, host, mode)).toEqual({
             host,
             mode,
             command,
             tier: "deny",
             table: "hard",
           });
         }
       }
     }
     const lone = standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A");
     // Cursor's managed-run verdict is the hard refusal; its chat verdict stays an ask
     expect(classifyShell(lone, "cursor", guardedCtx(repo, "managed"))).toMatchObject({
       tier: "deny",
       table: "hard",
     });
     expect(classifyShell(lone, "cursor", guardedCtx(repo, "chat"))).toMatchObject({
       tier: "ask",
       id: "decisions-apply-owner",
     });
     // the managed-run ask on Claude names the owner-apply row
     expect(classifyShell(lone, "claude", guardedCtx(repo, "managed"))).toMatchObject({
       tier: "ask",
       id: "decisions-apply-owner",
     });
     // the bare literal no longer asks on Claude in a managed run
     expect(classifyShell(OWNER_APPLY_LITERAL, "claude", guardedCtx(repo, "managed"))).toMatchObject({
       tier: "deny",
       table: "hard",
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

- Task 28 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` ""$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner" — taken over from Task 20; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it('"$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner', () => {
     const repo = ownerAnswerRepo();
     const bkit = resolveBkitBinary(repo);
     const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
       classifyShell: Classify;
     };
     // each variable form's retry: the resolved bkit path, --by=owner first, then its other flags
     const retries: Record<string, string> = {
       [OWNER_APPLY_VARIABLE_FORMS[0] as string]: standardOwnerAnswer(bkit),
       [OWNER_APPLY_VARIABLE_FORMS[1] as string]: standardOwnerAnswer(
         bkit,
         "--file=d.md --answer=Q1=A",
       ),
       [OWNER_APPLY_VARIABLE_FORMS[2] as string]: standardOwnerAnswer(
         bkit,
         "--file=d.md --answer=Q1=A",
       ),
     };
     for (const host of ALL_HOSTS) {
       for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
         const want = classifyShell(OWNER_APPLY_LITERAL, host, guardedCtx(repo, mode));
         // the literal bare form is not the standard form, so it is refused
         expect({ host, mode, tier: want?.tier, table: want?.table }).toEqual({
           host,
           mode,
           tier: "deny",
           table: "hard",
         });
         for (const command of OWNER_APPLY_VARIABLE_FORMS) {
           const verdict = classifyShell(command, host, guardedCtx(repo, mode));
           // the same verdict as the literal bare form: a hard refusal
           expect({ host, mode, command, tier: verdict?.tier, table: verdict?.table }).toEqual({
             host,
             mode,
             command,
             tier: want?.tier,
             table: want?.table,
           });
  -        expectRetryFix(verdict?.fix, retries[command] as string, `${host} ${mode} ${command}`);
  +        const retry = retries[command] as string;
  +        expectRetryFix(verdict?.fix, codexRetry(bkit, retry, host), `${host} ${mode} ${command}`);
         }
       }
     }
     // a variable program word without `decisions apply --by=owner` is not caught
     const uncaught = [
       '"$B" decisions apply --by=worker --file=d.md --answer=Q1=A',
       '"$B" decisions list --by=owner',
       '"$B" status --by=owner',
       '"$B" decisions apply --file=d.md --answer=Q1=A',
     ];
     for (const host of ALL_HOSTS) {
       for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
         for (const row of productionTiers(uncaught, host, mode)) {
           expect({ host, mode, command: row.command, tier: row.tier }).toEqual({
             host,
             mode,
             command: row.command,
             tier: null,
           });
         }
       }
     }
   });
  ```

- Task 29 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the variable form of decisions apply --by=owner gets the same verdict on all five hosts" — taken over from Task 20; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it(
     "the variable form of decisions apply --by=owner gets the same verdict on all five hosts",
     async () => {
       for (const mode of ["chat", "workflow", "managed"] as GuardContextName[]) {
         const repo = contextRepo(mode);
         const bkit = pinBkit(repo);
         for (const [, host] of OWNER_ASK_HOSTS) {
           const literal = await ownerApplyDecision(host, repo, OWNER_APPLY);
           // the bare literal is not the standard form: refused on every host
           expect({ mode, host, decision: literal }).toEqual({ mode, host, decision: "deny" });
           for (const command of OWNER_APPLY_VARIABLE) {
             const variable = await ownerApplyDecision(host, repo, command);
             // the same refusal on all five hosts
             expect({ mode, host, command, decision: variable }).toEqual({
               mode,
               host,
               command,
               decision: "deny",
             });
             expect({ mode, host, command, decision: variable }).toEqual({
               mode,
               host,
               command,
               decision: literal,
             });
           }
           // the standard form keeps the host's verdict for this mode
  -        const standard = standardOwnerApply(bkit);
  +        const standard = standardOwnerApply(bkit).replace(`"${bkit}"`, ownerPrograms(bkit)[host]);
           expect({
             mode,
             host,
             command: standard,
             decision: await ownerApplyDecision(host, repo, standard),
           }).toEqual({ mode, host, command: standard, decision: expectedOwnerApply(host, mode) });
         }
         // Claude's refusal of the variable form names the retry in the standard form
         const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-owner-var-"));
         try {
           const { raw } = hostCall("claude", repo, state)(OWNER_APPLY_VARIABLE[0] as string);
           const reason = String(
             (JSON.parse(raw) as { hookSpecificOutput?: { permissionDecisionReason?: string } })
               .hookSpecificOutput?.permissionDecisionReason,
           );
           expect(reason, mode).toContain(standardOwnerApply(bkit));
         } finally {
           fs.rmSync(state, { recursive: true, force: true });
         }
       }
     },
     localLimit(240_000),
   );
  ```

- Task 30 `.bkit/core/engine/install/modules/index.integration.test.ts` "decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict" — taken over from Task 22; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict", () => {
       const codexRules = buildCodexRules();
       const { repo, bkit } = ownerAnswerRepo();
       try {
  -      // the standard form: the installed Claude and OpenCode rows ask, the prompting hosts'
  -      // guard asks too, and outside a managed run the hooks of hosts that cannot prompt leave
  -      // the call to the host
  +      // The quoted-path standard form asks on Claude and OpenCode. Codex refuses it because
  +      // its standard form is npx bkit; Antigravity leaves it to the host outside a managed run.
         for (const cmd of [
           `"${bkit}" decisions apply --by=owner`,
           `"${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
           `cd "${repo}" && "${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
         ]) {
           expect({
             cmd,
             claude: claudeShellVerdict(cmd),
             opencode: opencodeVerdict("bash", cmd),
           }).toEqual({ cmd, claude: "ask", opencode: "ask" });
           expect({ cmd, hooks: ownerHookVerdicts(repo, cmd) }).toEqual({
             cmd,
  -          hooks: { claude: "ask", cursor: "ask", codex: "allow", antigravity: "allow" },
  +          hooks: { claude: "ask", cursor: "ask", codex: "deny", antigravity: "allow" },
           });
  -        // Codex prompt rules name only the bare form, so the standard form gets no rule prompt
  +        // Codex prompt rules name only npx bkit, so the quoted path gets no rule prompt.
           expect({ cmd, codex: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
             cmd,
             codex: "allow",
           });
         }
         // the bare, `--by owner`, absolute-path and cli.js forms: no Claude or OpenCode row asks,
         // and every host's guard refuses them
         for (const cmd of [...OWNER_APPLY_FLAG_FIRST, ...OWNER_APPLY_GLOB_ONLY]) {
           expect({
             cmd,
             claude: claudeShellVerdict(cmd),
             opencode: opencodeVerdict("bash", cmd),
           }).toEqual({ cmd, claude: "allow", opencode: "allow" });
           expect({ cmd, hooks: ownerHookVerdicts(repo, cmd) }).toEqual({
             cmd,
             hooks: { claude: "deny", cursor: "deny", codex: "deny", antigravity: "deny" },
           });
         }
       } finally {
         fs.rmSync(repo, { recursive: true, force: true });
       }
       for (const cmd of OWNER_APPLY_FLAG_FIRST) {
         expect({ cmd, host: "codex", v: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
           cmd,
           host: "codex",
  +        v: "allow",
  +      });
  +    }
  +    for (const cmd of [
  +      "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  +      "npx bkit decisions apply --by owner --file=d.md --answer=Q1=A",
  +    ]) {
  +      expect({ cmd, host: "codex", v: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
  +        cmd,
  +        host: "codex",
           v: "ask",
         });
       }
       for (const cmd of NOT_OWNER_APPLY) {
         expect({
           cmd,
           claude: claudeShellVerdict(cmd),
           opencode: opencodeVerdict("bash", cmd),
         }).toEqual({ cmd, claude: "allow", opencode: "allow" });
         expect({ cmd, codex: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
           cmd,
           codex: "allow",
         });
         expect({ cmd, hook: claudeHookVerdict(cmd) }).toEqual({ cmd, hook: "allow" });
       }
   
       // the ask rows are rendered on Claude, OpenCode and Codex and hook-only on Cursor
       expect(verifyShellPermissionParity()).toEqual([]);
       const hookOnlyDropped = verifyShellPermissionParity({
         dropHookOnly: { cursor: ["decisions-apply-owner"] },
       });
       expect(hookOnlyDropped.length).toBeGreaterThan(0);
       for (const line of hookOnlyDropped) {
         expect(line).toContain("cursor");
         expect(line).toContain("decisions-apply-owner");
       }
       for (const host of ["claude", "opencode", "codex"] as const) {
         const findings = verifyShellPermissionParity({
           dropRendered: { [host]: ["decisions-apply-owner"] },
         });
         expect({
           host,
           named: findings.some((line) => line.includes("decisions-apply-owner")),
         }).toEqual({ host, named: true });
       }
     });
  ```

- Task 31 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own" — taken over from Task 20; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own", () => {
     const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
       classifyShell: Classify;
     };
     const repo = ownerAnswerRepo();
     const standardCall = standardOwnerAnswer(resolveBkitBinary(repo), "--file=d.md --answer=Q1=A");
     for (const host of ALL_HOSTS) {
       for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
         for (const partner of OWNER_CHAIN_PARTNERS) {
           // the bare form and the standard form both keep the chained-command refusal
           const chained = [
             ...chainedWithOwnerAnswer(partner),
             ...chainedWithOwnerAnswer(partner, standardCall),
           ];
           for (const command of chained) {
             const verdict = classifyShell(command, host, guardedCtx(repo, mode));
             expect({ host, mode, command, tier: verdict?.tier, table: verdict?.table }).toEqual({
               host,
               mode,
               command,
               tier: "deny",
               table: "hard",
             });
             expect(verdict?.fix, `${host} ${mode} ${command}`).toMatch(OWNER_CHAIN_FIX);
           }
         }
       }
     }
     // a lone owner answer in the standard form keeps its verdict on each host
     const lone: Record<string, (string | undefined)[]> = {
       // chat, workflow, managed
       claude: ["ask", "ask", "ask"],
       cursor: ["ask", "ask", "deny"],
       codex: [undefined, undefined, "deny"],
       antigravity: [undefined, undefined, "deny"],
       opencode: [undefined, undefined, "deny"],
     };
     for (const host of ALL_HOSTS) {
       const tiers = (["chat", "workflow", "managed"] as GuardMode[]).map(
  -      (mode) => classifyShell(standardCall, host, guardedCtx(repo, mode))?.tier,
  +      (mode) =>
  +        classifyShell(
  +          codexRetry(resolveBkitBinary(repo), standardCall, host),
  +          host,
  +          guardedCtx(repo, mode),
  +        )?.tier,
       );
       expect({ host, tiers }).toEqual({ host, tiers: lone[host] });
     }
     // a lone bare owner answer is not the standard form, so it is refused on every host and mode
     for (const host of ALL_HOSTS) {
       const tiers = (["chat", "workflow", "managed"] as GuardMode[]).map(
         (mode) => classifyShell(OWNER_ANSWER_CALL, host, guardedCtx(repo, mode))?.tier,
       );
       expect({ host, tiers }).toEqual({ host, tiers: ["deny", "deny", "deny"] });
     }
   });
  ```

